import { faker } from "@faker-js/faker";
import { describe, expect, test } from "vitest";
import { type ContactDetails, contactLink } from "~/utils/contact";

function randomContactDetails(): ContactDetails {
  return { email: faker.internet.email(), schedulerUrl: faker.internet.url() };
}

describe("contactLink", () => {
  test("When called with the email kind, Then it is a mailto link labelled with the email address that opens in the same tab", () => {
    expect.hasAssertions();
    const details = randomContactDetails();

    const link = contactLink({ kind: "email", details });

    expect(link.href).toBe(`mailto:${details.email}`);
    expect(link.text).toBe(details.email);
    expect(link.opensInNewTab).toBe(false);
  });

  test("When called with the scheduler kind, Then it links to the scheduler in a new tab", () => {
    expect.hasAssertions();
    const details = randomContactDetails();

    const link = contactLink({ kind: "scheduler", details });

    expect(link.href).toBe(details.schedulerUrl);
    expect(link.opensInNewTab).toBe(true);
  });
});
