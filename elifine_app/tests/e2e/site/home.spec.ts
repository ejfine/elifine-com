import { expect, test } from "@playwright/test";
import { CONTACT_EMAIL, SCHEDULER_URL } from "./contact-details";

test("When visiting the home page, Then the hero's heading says what the tab title says, and the hero links to the scheduler and to a new email", async ({
  page,
}) => {
  await page.goto("/");

  const titleWithoutOwner = (await page.title()).replace(/ - Eli Fine$/, "");
  const hero = page.getByTestId("home-hero");
  const callLink = hero.getByRole("link", { name: "Book a call" });
  const emailLink = hero.getByRole("link", { name: "Email me" });

  await expect(hero.getByRole("heading", { level: 1 })).toHaveText(titleWithoutOwner);
  await expect(callLink).toBeVisible();
  await expect(emailLink).toBeVisible();
  // compared outside the matcher, which would print the contact details into this public repository's CI log on failure
  expect((await callLink.getAttribute("href")) === SCHEDULER_URL, "Book a call opens the scheduler").toBe(true);
  expect((await emailLink.getAttribute("href")) === `mailto:${CONTACT_EMAIL}`, "Email me addresses Eli").toBe(true);
});
