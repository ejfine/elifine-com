import { faker } from "@faker-js/faker";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, test } from "vitest";
import ObfuscatedLink from "~/components/ObfuscatedLink.vue";

describe("When an ObfuscatedLink is mounted", () => {
  test("with the scheduling link kind, Then it opens in a new tab", async () => {
    expect.hasAssertions();
    const testId = faker.string.uuid();

    const wrapper = await mountSuspended(ObfuscatedLink, {
      props: { kind: "calendly" },
      attrs: { "data-testid": testId },
    });

    const link = wrapper.find(`[data-testid="${testId}"]`);

    expect(link.attributes("target")).toBe("_blank");
  });
});
