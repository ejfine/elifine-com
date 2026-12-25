import { faker } from "@faker-js/faker";
import { mockNuxtImport, mountSuspended } from "@nuxt/test-utils/runtime";
import { renderToString } from "@vue/test-utils";
import { describe, expect, test, vi } from "vitest";
import ObfuscatedLink from "~/components/ObfuscatedLink.vue";
import type { copyToClipboard } from "~/utils/clipboard";
import type { ContactKind, ContactLink, contactLink } from "~/utils/contact";
import { CONTACT_DETAILS } from "~/utils/contact-details";

const { contactLinkMock, copyToClipboardMock } = vi.hoisted(() => ({
  contactLinkMock: vi.fn<typeof contactLink>(),
  copyToClipboardMock: vi.fn<typeof copyToClipboard>(),
}));
// eslint-disable-next-line vitest/require-hook -- mockNuxtImport compiles to a hoisted vi.mock and must run at module scope
mockNuxtImport("contactLink", () => contactLinkMock);
// eslint-disable-next-line vitest/require-hook -- mockNuxtImport compiles to a hoisted vi.mock and must run at module scope
mockNuxtImport("copyToClipboard", () => copyToClipboardMock);

function randomContactKind(): ContactKind {
  return faker.helpers.arrayElement<ContactKind>(["email", "scheduler"]);
}

function randomContactLink(): ContactLink {
  return { href: faker.internet.url(), text: faker.lorem.words(), opensInNewTab: faker.datatype.boolean() };
}

function stubContactLink(link: ContactLink): void {
  contactLinkMock.mockReset().mockReturnValue(link);
}

async function mountObfuscatedLink({
  attrs,
  ...props
}: {
  kind: ContactKind;
  copyable?: boolean;
  attrs?: { label: string };
}) {
  const testId = faker.string.uuid();
  const wrapper = await mountSuspended(ObfuscatedLink, { props, attrs: { ...attrs, "data-testid": testId } });
  return {
    link: wrapper.find(`[data-testid="${testId}"]`),
    copyButton: wrapper.find(`[data-testid="copy-${props.kind}"]`),
  };
}

async function renderPlaceholderOnServer({ kind, attrs }: { kind: ContactKind; attrs: { label: string } }) {
  const container = document.createElement("div");
  container.innerHTML = await renderToString(ObfuscatedLink, { props: { kind }, attrs });
  return container.querySelector(`[data-testid="contact-placeholder-${kind}"]`);
}

describe("ObfuscatedLink", () => {
  test("When rendered on the server with a label, Then the placeholder shows that label", async () => {
    expect.hasAssertions();
    const label = faker.lorem.sentence();

    const placeholder = await renderPlaceholderOnServer({ kind: randomContactKind(), attrs: { label } });

    expect(placeholder?.textContent).toBe(label);
  });

  test("When mounted, Then it builds its link from its kind and the site's contact details", async () => {
    expect.hasAssertions();
    const kind = randomContactKind();
    stubContactLink(randomContactLink());

    await mountObfuscatedLink({ kind });

    expect(contactLinkMock).toHaveBeenCalledTimes(1);
    const passed = contactLinkMock.mock.calls[0]?.[0];
    // compared outside the matcher, which would print the contact details into this public repository's CI log on failure
    const passesEmail = passed?.details.email === CONTACT_DETAILS.email;
    const passesSchedulerUrl = passed?.details.schedulerUrl === CONTACT_DETAILS.schedulerUrl;

    expect(passed?.kind).toBe(kind);
    expect(passesEmail, "It passes the site's email address").toBe(true);
    expect(passesSchedulerUrl, "It passes the site's scheduler link").toBe(true);
  });

  test("Given contactLink returns a link that opens in a new tab, When mounted, Then the link shows its text and goes to its href in a new tab", async () => {
    expect.hasAssertions();
    const contact = { ...randomContactLink(), opensInNewTab: true };
    stubContactLink(contact);

    const { link } = await mountObfuscatedLink({ kind: randomContactKind() });

    expect(link.attributes("target")).toBe("_blank");
    expect(link.attributes("href")).toBe(contact.href);
    expect(link.text()).toBe(contact.text);
  });

  test("Given contactLink returns a link that stays in the same tab, When mounted, Then the link has no target", async () => {
    expect.hasAssertions();
    stubContactLink({ ...randomContactLink(), opensInNewTab: false });

    const { link } = await mountObfuscatedLink({ kind: randomContactKind() });

    expect(link.attributes("href")).toBeDefined();
    expect(link.attributes("target")).toBeUndefined();
  });

  test("When mounted with a label, Then the link shows that label instead of the text from contactLink", async () => {
    expect.hasAssertions();
    const label = faker.lorem.sentence();
    stubContactLink(randomContactLink());

    const { link } = await mountObfuscatedLink({ kind: randomContactKind(), attrs: { label } });

    expect(link.text()).toBe(label);
  });

  test("When mounted as copyable, Then a copy button named after the link text is shown", async () => {
    expect.hasAssertions();
    const contact = randomContactLink();
    stubContactLink(contact);

    const { copyButton } = await mountObfuscatedLink({ kind: randomContactKind(), copyable: true });

    expect(copyButton.exists()).toBe(true);
    expect(copyButton.attributes("aria-label")).toBe(`Copy ${contact.text}`);
  });

  test("When mounted without copyable, Then no copy button is shown", async () => {
    expect.hasAssertions();
    stubContactLink(randomContactLink());

    const { link, copyButton } = await mountObfuscatedLink({ kind: randomContactKind() });

    expect(link.exists()).toBe(true);
    expect(copyButton.exists()).toBe(false);
  });

  test("Given mounted as copyable, When the copy button is clicked, Then the link text is copied with a confirmation naming it", async () => {
    expect.hasAssertions();
    const contact = randomContactLink();
    stubContactLink(contact);
    copyToClipboardMock.mockReset();
    const { copyButton } = await mountObfuscatedLink({ kind: randomContactKind(), copyable: true });

    await copyButton.trigger("click");

    expect(copyToClipboardMock).toHaveBeenCalledExactlyOnceWith(contact.text, `Copied ${contact.text}`);
  });
});
