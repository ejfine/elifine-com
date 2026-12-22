import { faker } from "@faker-js/faker";
import { describe, expect, test } from "vitest";
import { unreverse } from "~/utils/contact-details";

describe("unreverse", () => {
  test("When called with a reversed string, Then it returns the original string", () => {
    expect.hasAssertions();
    const original = faker.lorem.sentence();

    const result = unreverse([...original].reverse().join(""));

    expect(result).toBe(original);
  });
});
