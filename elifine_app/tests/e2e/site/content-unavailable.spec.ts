import { expect, test } from "@playwright/test";
import { blockPageContent } from "../helpers/block-page-content";
import { waitForPageSettled } from "../helpers/page-settled";
import { ARBITRARY_SUBPAGE_ROUTE, PAGE_ROUTES } from "./routes";

for (const route of PAGE_ROUTES) {
  test.describe(`Given a visitor on another page, and the content of ${route} can't be downloaded`, () => {
    test("When following the header's link to it, Then the error page shows, under a title that doesn't blame the address", async ({
      page,
    }) => {
      await blockPageContent({ page, route });
      await page.goto(route === "/" ? ARBITRARY_SUBPAGE_ROUTE : "/");
      // before the page settles, the link would load the other page from scratch instead of only fetching its content
      await waitForPageSettled({ page });
      await expect(page.getByTestId("site-error")).toBeHidden();

      const linkAddress = route === "/" ? route : route.replace(/\/$/, "");
      await page.getByTestId("header-nav").locator(`a[href="${linkAddress}"]`).click();

      await expect(page.getByTestId("site-error")).toBeVisible();
      await expect(page).toHaveTitle(/\S - Eli Fine$/);
      await expect(page).not.toHaveTitle(/not found/i);
    });
  });
}
