import { vrtTest } from "../../fixtures";
import { waitForPageSettled } from "../../helpers/page-settled";
import { expectElementScreenshot, expectFullPageScreenshot } from "../../helpers/vrt";

vrtTest("When visiting the home page, Then it matches the light and dark baselines", async ({ page }) => {
  await page.goto("/");
  await waitForPageSettled({ page });

  await expectFullPageScreenshot(page, "home-page.png");
});

// The full-page comparison tolerates more changed pixels than adding or removing a header link causes.
vrtTest("When visiting the home page, Then its header matches the light and dark baselines", async ({ page }) => {
  await page.goto("/");
  await waitForPageSettled({ page });

  await expectElementScreenshot(page.getByTestId("header-nav"), "home-header.png");
});

vrtTest.describe("Given a small phone screen", () => {
  vrtTest.use({ viewport: { width: 375, height: 667 } });

  vrtTest("When visiting the home page, Then it matches the light and dark mobile baselines", async ({ page }) => {
    await page.goto("/");
    await waitForPageSettled({ page });

    await expectFullPageScreenshot(page, "home-page-mobile.png");
  });
});
