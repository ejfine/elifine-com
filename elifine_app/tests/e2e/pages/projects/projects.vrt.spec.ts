import { vrtTest } from "../../fixtures";
import { waitForPageSettled } from "../../helpers/page-settled";
import { expectFullPageScreenshot } from "../../helpers/vrt";

vrtTest("When visiting the projects page, Then it matches the light and dark baselines", async ({ page }) => {
  await page.goto("/projects/");
  await waitForPageSettled({ page });

  await expectFullPageScreenshot(page, "projects-page.png");
});

vrtTest.describe("Given a small phone screen", () => {
  vrtTest.use({ viewport: { width: 375, height: 667 } });

  vrtTest("When visiting the projects page, Then it matches the light and dark mobile baselines", async ({ page }) => {
    await page.goto("/projects/");
    await waitForPageSettled({ page });

    await expectFullPageScreenshot(page, "projects-page-mobile.png");
  });
});
