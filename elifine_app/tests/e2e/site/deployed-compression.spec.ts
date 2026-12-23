import { expect, test } from "@playwright/test";
import { deployedBaseUrl } from "../target";

test.describe("Given the suite is running against a deployed site", () => {
  test.skip(deployedBaseUrl === undefined, "CloudFront compresses the files, and the local static server doesn't");

  // Not every script is expected to be compressed: CloudFront leaves files under 1,000 bytes as they are, and can skip
  // a larger one when an edge location is busy.
  test("When requesting every script the home page refers to, Then at least one comes back compressed with gzip", async ({
    request,
  }) => {
    const homePage = await request.get("/");
    const scriptPaths = [...new Set((await homePage.text()).match(/\/_nuxt\/[\w-]+\.js/g))];
    expect(scriptPaths).not.toEqual([]);

    const scripts = await Promise.all(scriptPaths.map(async (scriptPath) => request.get(scriptPath)));

    const contentEncodings = scripts.map((script) => script.headers()["content-encoding"]);

    expect(contentEncodings).toContain("gzip");
  });
});
