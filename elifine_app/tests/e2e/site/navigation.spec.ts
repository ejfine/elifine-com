import { expect, test } from "@playwright/test";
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
