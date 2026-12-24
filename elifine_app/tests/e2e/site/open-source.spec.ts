import { expect, test } from "@playwright/test";
import { blockPageContent } from "../helpers/block-page-content";
import { waitForPageSettled } from "../helpers/page-settled";

test.describe("When visiting the open source page", () => {
  for (const repo of ["cloud-courier", "pyalab"]) {
    test(`Then the ${repo} card links to its GitHub repository and its LinkedIn post`, async ({ page }) => {
      await page.goto("/open-source/");

      const card = page.getByTestId(`tool-card-open-source/${repo}`);

      await expect(card.getByTestId("github-link")).toHaveAttribute(
        "href",
        `https://github.com/LabAutomationAndScreening/${repo}`,
      );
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

test.describe("Given a visitor on the home page, and the open source page's content can't be downloaded", () => {
  test("When following the header's link to the open source page, Then the error page shows, under a title that doesn't blame the address", async ({
    page,
  }) => {
    await blockPageContent({ page, route: "/open-source/" });
    await page.goto("/");
    // before the page settles, the link would load the open source page from scratch instead of only fetching its content
    await waitForPageSettled({ page });
    await expect(page.getByTestId("site-error")).toBeHidden();

    await page.getByTestId("header-nav").getByRole("link", { name: "Open Source" }).click();

    await expect(page.getByTestId("site-error")).toBeVisible();
    await expect(page).toHaveTitle(/\S - Eli Fine$/);
    await expect(page).not.toHaveTitle(/not found/i);
  });
});
