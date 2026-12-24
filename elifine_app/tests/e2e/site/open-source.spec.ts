import { expect, test } from "@playwright/test";
import { waitForPageSettled } from "../helpers/page-settled";

test.describe("When visiting the open source page", () => {
  for (const { owner, repo } of [
    { owner: "LabAutomationAndScreening", repo: "cloud-courier" },
    { owner: "LabAutomationAndScreening", repo: "pyalab" },
    { owner: "resilience-bio", repo: "robolint" },
  ]) {
    test(`Then the ${repo} card links to its GitHub repository and its LinkedIn post`, async ({ page }) => {
      await page.goto("/open-source/");

      const card = page.getByTestId(`tool-card-open-source/${repo}`);

      await expect(card.getByTestId("github-link")).toHaveAttribute("href", `https://github.com/${owner}/${repo}`);
      await expect(card.getByTestId("info-link")).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/posts\//);
    });
  }
});

test.describe("Given a visitor on the home page", () => {
  test("When following the header's link to the open source page, Then the tools show without downloading a database engine to look them up", async ({
    page,
  }) => {
    await page.goto("/");
    // before the page settles, the link would load the open source page from scratch, which never needs the database
    await waitForPageSettled({ page });
    const downloads: string[] = [];
    page.on("request", (request) => downloads.push(new URL(request.url()).pathname));

    await page.getByTestId("header-nav").getByRole("link", { name: "Open Source" }).click();

    await expect(page.getByTestId("tool-card-open-source/pyalab")).toBeVisible();
    expect(downloads.filter((path) => path.endsWith(".wasm"))).toStrictEqual([]);
  });
});
