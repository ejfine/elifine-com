import { expect, type Locator, test } from "@playwright/test";
import { CONTACT_EMAIL, SCHEDULER_URL } from "./contact-details";

function namesAndAddresses(links: Locator): Promise<string[]> {
  return links.evaluateAll((elements) =>
    elements.map((element) => `${element.getAttribute("aria-label")}: ${element.getAttribute("href")}`),
  );
}

test.describe("When visiting the home page", () => {
  test("Then it has a description for search engines, and its heading matches the tab title", async ({ page }) => {
    await page.goto("/");

    const titleWithoutOwner = (await page.title()).replace(/ - Eli Fine$/, "");

    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
    await expect(page.getByTestId("home-hero").getByRole("heading", { level: 1 })).toHaveText(titleWithoutOwner);
  });

  test("Then the hero shows Eli's headshot", async ({ page }) => {
    await page.goto("/");

    const headshot = page.getByTestId("home-hero").getByRole("img", { name: "Eli Fine" });

    await expect(headshot).toBeVisible();
    await expect(headshot).not.toHaveJSProperty("naturalWidth", 0);
  });

  test("Then the hero links to the scheduler, a new email and everything the footer links to", async ({ page }) => {
    await page.goto("/");

    const hero = page.getByTestId("home-hero");
    const callLink = hero.getByRole("link", { name: "Book a call" });
    const emailLink = hero.getByRole("link", { name: "Email me" });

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
});
