import { expect, test } from "@playwright/test";
import { StatusCodes } from "http-status-codes";
import { CONTACT_EMAIL, SCHEDULER_URL } from "./contact-details";

// TODO: when these tests fail, Playwright prints the whole email address and scheduler URL (locators, expected values)
// into the CI log of this public repository; report the field that failed instead of its value.

test.describe("When visiting the contact page", () => {
  test("Then the email address is shown as a mailto link", async ({ page }) => {
    await page.goto("/contact/");

    await expect(page.getByRole("main").locator(`a[href="mailto:${CONTACT_EMAIL}"]`)).toHaveText(CONTACT_EMAIL);
  });

  test("Then the scheduling link has a visible label and points at a live scheduler page", async ({
    page,
    request,
  }) => {
    await page.goto("/contact/");
    await expect(page.locator(`a[href="${SCHEDULER_URL}"]`)).toHaveText(/\S/);

    const response = await request.get(SCHEDULER_URL);

    expect(response.status()).toBe(StatusCodes.OK);
  });

  test("Then copying the email address puts it on the clipboard and confirms with a toast", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/contact/");

    await page.getByRole("button", { name: `Copy ${CONTACT_EMAIL}` }).click();

    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());

    expect(clipboardText).toBe(CONTACT_EMAIL);
    await expect(
      page
        .getByRole("region", { name: /notifications/i })
        .getByRole("listitem")
        .filter({ hasText: CONTACT_EMAIL }),
    ).toBeVisible();
  });
});

test.describe("Given JavaScript is disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("When visiting the contact page, Then each contact link shows as a disabled placeholder with a visible label, keeping the scheduling link's icon", async ({
    page,
  }) => {
    await page.goto("/contact/");

    const emailPlaceholder = page.getByRole("main").getByTestId("contact-placeholder-email");
    const schedulerPlaceholder = page.getByTestId("contact-placeholder-scheduler");

    await expect(emailPlaceholder).toBeDisabled();
    await expect(schedulerPlaceholder).toBeDisabled();
    await expect(emailPlaceholder).toHaveText(/\S/);
    await expect(schedulerPlaceholder).toHaveText(/\S/);
    await expect(schedulerPlaceholder.locator('[data-slot="leadingIcon"]')).toBeVisible();
  });
});
