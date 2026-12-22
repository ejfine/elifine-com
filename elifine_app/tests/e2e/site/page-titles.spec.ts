import { expect, test } from "@playwright/test";
import { PAGE_ROUTES } from "./routes";

test.describe("When visiting a page", () => {
  for (const route of PAGE_ROUTES) {
    test(`Then ${route} has a title that names the page and ends with the site owner's name`, async ({ page }) => {
      await page.goto(route);

      await expect(page).toHaveTitle(/\S - Eli Fine$/);
    });
  }
});
