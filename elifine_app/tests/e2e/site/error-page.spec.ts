import { faker } from "@faker-js/faker";
import { expect, test } from "@playwright/test";

test("When visiting an address that does not exist, Then the site's header is still there to navigate with", async ({
  page,
}) => {
  await page.goto(`/${faker.string.uuid()}/`);

  await expect(page.getByTestId("header-nav")).toBeVisible();
});
