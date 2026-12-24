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

vrtTest.describe("Given the site's scripts have not loaded yet", () => {
  for (const colorScheme of ["light", "dark"] as const) {
    vrtTest(
      `When visiting the home page in ${colorScheme} mode, Then the contact links in the footer and the hero match their loading baselines`,
      async ({ page }) => {
        // Turning JavaScript off would also stop the inline script that applies dark mode.
        await page.route(/\/_nuxt\/.*\.js$/, (route) => route.abort());
        await page.emulateMedia({ colorScheme });

        await page.goto("/");

        // The hero comes first: scrolling back up from the footer would leave its links under the floating header.
        await expectElementScreenshot(page.getByTestId("hero-contact-links"), "home-hero-contact-links-loading.png", {
          colorSchemes: [colorScheme],
        });
        // On the whole footer, text appearing next to this icon changes too few pixels to fail the comparison.
        await expectElementScreenshot(
          page.getByRole("contentinfo").getByTestId("contact-placeholder-email"),
          "home-footer-email-link-loading.png",
          { colorSchemes: [colorScheme] },
        );
      },
    );
  }
});

vrtTest.describe("Given a small phone screen", () => {
  vrtTest.use({ viewport: { width: 375, height: 667 } });

  vrtTest("When visiting the home page, Then it matches the light and dark mobile baselines", async ({ page }) => {
    await page.goto("/");
    await waitForPageSettled({ page });

    await expectFullPageScreenshot(page, "home-page-mobile.png");
  });
});
