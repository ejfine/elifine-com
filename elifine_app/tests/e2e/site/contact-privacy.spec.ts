import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { deployedBaseUrl } from "../target";
import { CONTACT_EMAIL, SCHEDULER_LINK } from "./contact-details";
import { PAGE_ROUTES } from "./routes";

const FORBIDDEN_IN_PAGE_SOURCE = [
  { name: "email address", value: CONTACT_EMAIL },
  { name: "scheduler link", value: SCHEDULER_LINK },
];

// Returns names, because a failing assertion prints them into the CI log of this public repository.
function namesOfLeakedDetails(source: string): string[] {
  const lowerCaseSource = source.toLowerCase();
  return FORBIDDEN_IN_PAGE_SOURCE.filter(({ value }) => lowerCaseSource.includes(value)).map(({ name }) => name);
}

const localBuildDir = fileURLToPath(new URL("../../../.output/public", import.meta.url));

function builtSiteDir(): string | undefined {
  if (deployedBaseUrl === undefined) {
    return localBuildDir;
  }
  return process.env.EXPECTED_STATIC_ASSETS_DIR;
}

test.describe("When fetching the raw HTML of a page", () => {
  for (const route of PAGE_ROUTES) {
    test(`Then ${route} does not contain contact details in its source`, async ({ request }) => {
      const response = await request.get(route);

      const html = await response.text();

      expect(response.ok()).toBe(true);
      expect(namesOfLeakedDetails(html)).toEqual([]);
    });
  }
});

test("When reading every file of the built site, Then none contains contact details", async () => {
  const dir = builtSiteDir();
  if (dir === undefined) {
    test.skip(true, "Set EXPECTED_STATIC_ASSETS_DIR to scan the build artifact of a deployed site");
    return;
  }
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  const filePaths = entries.filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));

  const leaks = await Promise.all(
    filePaths.map(async (filePath) => {
      const content = await readFile(filePath, "latin1");
      return namesOfLeakedDetails(content).map((name) => `${path.relative(dir, filePath)}: ${name}`);
    }),
  );

  expect(filePaths).not.toEqual([]);
  expect(leaks.flat()).toEqual([]);
});
