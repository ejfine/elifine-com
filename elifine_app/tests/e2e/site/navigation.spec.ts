import { expect, type Page, test } from "@playwright/test";
import { waitForPageSettled } from "../helpers/page-settled";
import { PAGE_ROUTES } from "./routes";

// Colors are compared as painted pixels, because the theme-color meta tag and the stylesheet can write the same color in
// different formats.
function paintedColors({ page }: { page: Page }) {
  return page.evaluate(() => {
    function paint(color: string) {
      const context = document.createElement("canvas").getContext("2d");
      if (context === null) {
        throw new Error("The browser gave no 2D canvas context to paint the color on");
      }
      context.fillStyle = color;
      context.fillRect(0, 0, 1, 1);
      return context.getImageData(0, 0, 1, 1).data.join(",");
    }
    const themeColor = document.querySelector('meta[name="theme-color"]')?.getAttribute("content");
    return {
      browserBar: themeColor ? paint(themeColor) : "not set",
      pageBackground: paint(getComputedStyle(document.body).backgroundColor),
    };
  });
}

async function expectBrowserBarToMatchPage({ page }: { page: Page }) {
  const { pageBackground } = await paintedColors({ page });
  await expect.poll(async () => (await paintedColors({ page })).browserBar).toBe(pageBackground);
}

test.describe("When visiting the home page", () => {
  test("Then the header navigation links to every page of the site", async ({ page }) => {
    await page.goto("/");

    const headerNav = page.getByTestId("header-nav");

    await expect(headerNav).toBeVisible();

    const linkedPaths = await headerNav
      .getByRole("link")
      .evaluateAll((links) =>
        links.map((link) => new URL(link.getAttribute("href") ?? "", document.baseURI).pathname.replace(/\/?$/, "/")),
      );

    expect(PAGE_ROUTES.filter((route) => !linkedPaths.includes(route))).toStrictEqual([]);
  });
});

test.describe("Given the visitor's system prefers light mode", () => {
  test.use({ colorScheme: "light" });

  test("When clicking the color-mode button in the header, Then the site switches to dark mode and the browser's bar color follows", async ({
    page,
  }) => {
    await page.goto("/");
    await waitForPageSettled({ page });

    const site = page.locator("html");
    const colorModeButton = page.getByTestId("header-nav").getByTestId("color-mode-button");

    await expect(site).toHaveClass(/\blight\b/);
    await expect(colorModeButton).toBeVisible();
    await expectBrowserBarToMatchPage({ page });

    await colorModeButton.click();

    await expect(site).toHaveClass(/\bdark\b/);
    await expectBrowserBarToMatchPage({ page });
  });
});
