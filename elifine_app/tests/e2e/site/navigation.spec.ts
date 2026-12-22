import { expect, test } from "@playwright/test";
import { waitForPageSettled } from "../helpers/page-settled";
import { PAGE_ROUTES } from "./routes";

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

  test("When clicking the color-mode button in the header, Then the site switches to dark mode", async ({ page }) => {
    await page.goto("/");
    await waitForPageSettled({ page });

    const site = page.locator("html");
    const colorModeButton = page.getByTestId("header-nav").getByTestId("color-mode-button");

    await expect(site).toHaveClass(/\blight\b/);
    await expect(colorModeButton).toBeVisible();

    await colorModeButton.click();

    await expect(site).toHaveClass(/\bdark\b/);
  });
});
