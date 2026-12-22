import { expect, test } from "@playwright/test";
import { PAGE_ROUTES } from "./routes";

test.describe("When visiting a page", () => {
  for (const route of PAGE_ROUTES) {
    test(`Then ${route} has a title with a name before the site owner's`, async ({ page }) => {
      await page.goto(route);

      await expect(page).toHaveTitle(/\S - Eli Fine$/);
    });
  }
});
