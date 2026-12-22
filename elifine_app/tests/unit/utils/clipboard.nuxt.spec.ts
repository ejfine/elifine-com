import { faker } from "@faker-js/faker";
import { mockNuxtImport } from "@nuxt/test-utils/runtime";
import { flushPromises } from "@vue/test-utils";
import { describe, expect, test, vi } from "vitest";
import { copyToClipboard } from "~/utils/clipboard";

const { addToastMock } = vi.hoisted(() => ({ addToastMock: vi.fn() }));
// eslint-disable-next-line vitest/require-hook -- mockNuxtImport compiles to a hoisted vi.mock and must run at module scope
mockNuxtImport("useToast", () => () => ({ add: addToastMock }));

function stubClipboardWrite(write: () => Promise<void>) {
  addToastMock.mockReset();
  return vi.spyOn(navigator.clipboard, "writeText").mockReset().mockImplementation(write);
}

describe("copyToClipboard", () => {
  test("Given the clipboard write succeeds, When called, Then the text is written and a success toast shows the message", async () => {
    expect.hasAssertions();
    const text = faker.lorem.sentence();
    const message = faker.lorem.sentence();
    const writeTextSpy = stubClipboardWrite(() => Promise.resolve());

    copyToClipboard(text, message);
    await flushPromises();

    expect(writeTextSpy).toHaveBeenCalledExactlyOnceWith(text);
    expect(addToastMock).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ title: message, color: "success" }));
  });

  test("Given the clipboard write is rejected, When called, Then the only toast shown is an error", async () => {
    expect.hasAssertions();
    stubClipboardWrite(() => Promise.reject(new Error(faker.lorem.sentence())));

    copyToClipboard(faker.lorem.sentence(), faker.lorem.sentence());
    await flushPromises();

    expect(addToastMock).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ color: "error" }));
  });
});
