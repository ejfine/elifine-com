import { expect, test } from "@playwright/test";
import { StatusCodes } from "http-status-codes";
import { deployedBaseUrl } from "../target";
import { PRODUCTION_HOST } from "./routes";

test.describe("Given the suite is running against production", () => {
  test.skip(
    deployedBaseUrl === undefined || new URL(deployedBaseUrl).host !== PRODUCTION_HOST,
    "CloudFront compresses the files, and only production is known to be behind it",
  );

  // Not every script is expected to be compressed: CloudFront leaves files under 1,000 bytes as they are, and can skip
  // a larger one when an edge location is busy.
  test("When requesting every script the home page refers to, Then at least one comes back compressed with gzip", async ({
    request,
  }) => {
    const homePage = await request.get("/");
    expect(homePage.status()).toBe(StatusCodes.OK);
    const scriptPaths = [...new Set((await homePage.text()).match(/\/_nuxt\/[\w-]+\.js(?![\w-])/g))];
    expect(scriptPaths).not.toEqual([]);

    const scripts = await Promise.all(scriptPaths.map(async (scriptPath) => request.get(scriptPath)));

    const missingScripts = scripts.filter((script) => !script.ok()).map((script) => script.url());
    expect(missingScripts).toEqual([]);
    const contentEncodings = scripts.map((script) => script.headers()["content-encoding"]);

    expect(contentEncodings).toContain("gzip");
  });
});
