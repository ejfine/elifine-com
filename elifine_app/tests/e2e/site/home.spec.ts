import { expect, type Locator, test } from "@playwright/test";
import { CONTACT_EMAIL, SCHEDULER_URL } from "./contact-details";

function namesAndAddresses(links: Locator): Promise<string[]> {
  return links.evaluateAll((elements) =>
    elements.map((element) => `${element.getAttribute("aria-label")}: ${element.getAttribute("href")}`),
  );
}

test("When visiting the home page, Then the page has a description for search engines, and the hero shows Eli's headshot and a heading that matches the tab title, and links to the scheduler, a new email and everything the footer links to", async ({
  page,
}) => {
  await page.goto("/");

  const titleWithoutOwner = (await page.title()).replace(/ - Eli Fine$/, "");
  const hero = page.getByTestId("home-hero");
  const headshot = hero.getByRole("img", { name: "Eli Fine" });
  const callLink = hero.getByRole("link", { name: "Book a call" });
  const emailLink = hero.getByRole("link", { name: "Email me" });

  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
  await expect(headshot).toBeVisible();
  await expect(headshot).not.toHaveJSProperty("naturalWidth", 0);
  await expect(hero.getByRole("heading", { level: 1 })).toHaveText(titleWithoutOwner);
  await expect(callLink).toBeVisible();
  await expect(emailLink).toBeVisible();
  // compared outside the matcher, which would print the contact details into this public repository's CI log on failure
  expect((await callLink.getAttribute("href")) === SCHEDULER_URL, "Book a call opens the scheduler").toBe(true);
  expect((await emailLink.getAttribute("href")) === `mailto:${CONTACT_EMAIL}`, "Email me addresses Eli").toBe(true);

  const footerLinks = await namesAndAddresses(page.getByRole("contentinfo").getByRole("link"));
  expect(footerLinks).not.toEqual([]);
  const heroLinks = await namesAndAddresses(hero.getByRole("link"));

  expect(footerLinks.filter((footerLink) => !heroLinks.includes(footerLink))).toEqual([]);
});
