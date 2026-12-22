import { vrtTest } from "../../fixtures";
import { waitForPageSettled } from "../../helpers/page-settled";
import { expectFullPageScreenshot } from "../../helpers/vrt";

// any address without a page would do; it is fixed because the page shows it, so it is part of the baselines
const MISSING_ADDRESS = "/does-not-exist/";

vrtTest(
  "When visiting an address that does not exist, Then it matches the light and dark baselines",
  async ({ page }) => {
    await page.goto(MISSING_ADDRESS);
    await waitForPageSettled({ page });

    await expectFullPageScreenshot(page, "error-page.png");
  },
);

vrtTest.describe("Given a small phone screen", () => {
  vrtTest.use({ viewport: { width: 375, height: 667 } });

  vrtTest(
    "When visiting an address that does not exist, Then it matches the light and dark mobile baselines",
    async ({ page }) => {
      await page.goto(MISSING_ADDRESS);
      await waitForPageSettled({ page });

      await expectFullPageScreenshot(page, "error-page-mobile.png");
    },
  );
});
