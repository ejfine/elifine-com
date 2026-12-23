import { faker } from "@faker-js/faker";
import { expect, test } from "@playwright/test";

test("When visiting an address that does not exist, Then the tab title says so, and the site's header is still there to navigate with", async ({
  page,
}) => {
  await page.goto(`/${faker.string.uuid()}/`);

  await expect(page).toHaveTitle(/not found/i);
  await expect(page.getByTestId("header-nav")).toBeVisible();
});

test.describe("Given a small phone screen", () => {
  const phone = { width: 375, height: 667 };
  test.use({ viewport: phone });

  test("When visiting an address that is too long for one line and has nowhere to break, Then the page does not scroll sideways", async ({
    page,
  }) => {
    // at the heading's size, even 100 of the narrowest letter are wider than the phone
    const address = faker.string.alpha(100);

    await page.goto(`/${address}/`);

    await expect(page.getByText(address)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(phone.width);
  });
});
