import { faker } from "@faker-js/faker";
import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, test } from "vitest";
import { nextTick } from "vue";
import ObfuscatedLink from "~/components/ObfuscatedLink.vue";

describe("Given an ObfuscatedLink mounted", () => {
  test("When the kind is the scheduling link, Then it opens in a new tab", async () => {
    expect.hasAssertions();
    const testId = faker.string.uuid();

    const wrapper = await mountSuspended(ObfuscatedLink, {
      props: { kind: "calendly" },
      attrs: { "data-testid": testId },
    });
    await nextTick();

    const link = wrapper.find(`[data-testid="${testId}"]`);

    expect(link.attributes("target")).toBe("_blank");
  });
});
