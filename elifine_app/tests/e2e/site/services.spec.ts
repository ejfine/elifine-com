import { expect, test } from "@playwright/test";
import { CONTACT_EMAIL, SCHEDULER_URL } from "./contact-details";

test.describe("When visiting the services page", () => {
  test("Then a service is listed under its category's heading, with a description", async ({ page }) => {
    await page.goto("/services/");

    // any category, and any service in it, would do
    const category = page.getByTestId("service-category-lab-automation");
    const service = category.getByRole("listitem").filter({
      has: page.getByRole("heading", { level: 3, name: "Liquid Handling Robotics" }),
    });

    await expect(category.getByRole("heading", { level: 2 })).toHaveText("Lab Automation & Robotics");
    await expect(service.getByRole("paragraph")).toHaveText(/\S/);
  });

  test("Then the hero links to the scheduler, a new email, and the projects page", async ({ page }) => {
    await page.goto("/services/");

    const hero = page.getByTestId("services-hero");
    const callLink = hero.getByRole("link", { name: "Book a call" });
    const emailLink = hero.getByRole("link", { name: "Email me" });

    await expect(callLink).toBeVisible();
    await expect(emailLink).toBeVisible();
    // compared outside the matcher, which would print the contact details into this public repository's CI log on failure
    expect((await callLink.getAttribute("href")) === SCHEDULER_URL, "Book a call opens the scheduler").toBe(true);
    expect((await emailLink.getAttribute("href")) === `mailto:${CONTACT_EMAIL}`, "Email me addresses Eli").toBe(true);
    await expect(hero.getByRole("link", { name: "View projects" })).toHaveAttribute("href", "/projects");
  });
});
