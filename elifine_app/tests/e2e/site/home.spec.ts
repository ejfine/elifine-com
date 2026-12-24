import { expect, type Locator, type Page, test } from "@playwright/test";
import { StatusCodes } from "http-status-codes";
import { blockPageContent } from "../helpers/block-page-content";
import { waitForPageSettled } from "../helpers/page-settled";
import { CONTACT_EMAIL, SCHEDULER_URL } from "./contact-details";
import { ARBITRARY_SUBPAGE_ROUTE } from "./routes";

function namesAndAddresses(links: Locator): Promise<string[]> {
  return links.evaluateAll((elements) =>
    elements.map((element) => `${element.getAttribute("aria-label")}: ${element.getAttribute("href")}`),
  );
}

function blankImages(images: Locator): Promise<(string | null)[]> {
  return images.evaluateAll((elements) =>
    elements
      .filter((element) => !(element instanceof HTMLImageElement) || element.naturalWidth === 0)
      .map((element) => element.getAttribute("src")),
  );
}

test.describe("When visiting the home page", () => {
  test("Then it has a description for search engines, and its heading matches the tab title", async ({ page }) => {
    await page.goto("/");

    const titleWithoutOwner = (await page.title()).replace(/ - Eli Fine$/, "");

    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
    await expect(page.getByTestId("home-hero").getByRole("heading", { level: 1 })).toHaveText(titleWithoutOwner);
  });

  test("Then the hero shows Eli's headshot and credentials", async ({ page }) => {
    await page.goto("/");

    const hero = page.getByTestId("home-hero");
    const headshot = hero.getByRole("img", { name: "Eli Fine" });

    await expect(headshot).toBeVisible();
    await expect(headshot).not.toHaveJSProperty("naturalWidth", 0);
    await expect(hero.getByTestId("hero-credentials")).toHaveText(/\S/);
  });

  test("Then the hero and the footer both link to a new email, and the hero also links to the scheduler and everything else in the footer", async ({
    page,
  }) => {
    await page.goto("/");

    const hero = page.getByTestId("home-hero");
    const callLink = hero.getByRole("link", { name: "Book a call" });
    const emailLink = hero.getByRole("link", { name: "Email me" });
    const footer = page.getByRole("contentinfo");
    const footerEmailLink = footer.getByRole("link", { name: "Email Eli Fine" });

    await expect(callLink).toBeVisible();
    await expect(emailLink).toBeVisible();
    await expect(footerEmailLink).toBeVisible();
    // compared outside the matcher, which would print the contact details into this public repository's CI log on failure
    expect((await callLink.getAttribute("href")) === SCHEDULER_URL, "Book a call opens the scheduler").toBe(true);
    expect((await emailLink.getAttribute("href")) === `mailto:${CONTACT_EMAIL}`, "Email me addresses Eli").toBe(true);
    expect(
      (await footerEmailLink.getAttribute("href")) === `mailto:${CONTACT_EMAIL}`,
      "The footer's email link addresses Eli",
    ).toBe(true);

    const otherFooterLinks = await namesAndAddresses(
      footer.getByRole("link").and(page.locator(':not([href^="mailto:"])')),
    );
    expect(otherFooterLinks).not.toEqual([]);
    const heroLinks = await namesAndAddresses(hero.getByRole("link"));

    expect(otherFooterLinks.filter((footerLink) => !heroLinks.includes(footerLink))).toEqual([]);
  });

  test("Then a past employer in the experience section links to its own site in a new tab", async ({ page }) => {
    await page.goto("/");

    // any employer whose site is still up would do
    const employerLink = page.getByTestId("home-experience").getByRole("link", { name: "Resilience" });

    await expect(employerLink).toHaveAttribute("href", "https://resilience.com");
    await expect(employerLink).toHaveAttribute("target", "_blank");
  });

  test("Then a past employer that has no site shows in the experience section as plain text", async ({ page }) => {
    await page.goto("/");

    // any employer listed without a site would do
    const mentions = page.getByTestId("home-experience").getByText("Coyne Scientific");

    await expect(mentions).not.toHaveCount(0);
    await expect(mentions.and(page.locator("a, button"))).toHaveCount(0);
  });

  test("Then every role in the experience section shows its employer's logo", async ({ page }) => {
    await page.goto("/");

    const experience = page.getByTestId("home-experience");
    const roles = experience.getByRole("listitem");
    const logos = experience.getByTestId("employer-logo").locator("img").filter({ visible: true });

    await expect(roles).not.toHaveCount(0);
    await expect(logos).toHaveCount(await roles.count());
    await expect.poll(() => blankImages(logos)).toEqual([]);
  });

  test("Then an employer whose logo is black shows a different version of it in dark mode", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");

    // any employer whose own logo is black would do
    const role = page.getByTestId("home-experience").getByRole("listitem").filter({ hasText: "Resilience" });
    const visibleLogo = role.locator("img").filter({ visible: true });

    await expect(visibleLogo).toHaveAttribute("src", /\S/);
    const lightModeSource = (await visibleLogo.getAttribute("src")) ?? "";

    await page.emulateMedia({ colorScheme: "dark" });

    await expect(visibleLogo).not.toHaveAttribute("src", lightModeSource);
  });

  test("Then a testimonial shows the client's words with their name and where they work", async ({ page }) => {
    await page.goto("/");

    // any client would do
    const testimonial = page
      .getByTestId("home-testimonials")
      .getByTestId("testimonial")
      .filter({ hasText: "Matthew Porteus" });

    await expect(testimonial).toContainText(
      "In our collaboration, Eli has been very productive and very rigorous in his work.",
    );
    await expect(testimonial).toContainText("Stanford University");
  });

  test("Then every testimonial shows a photo of the client", async ({ page }) => {
    await page.goto("/");

    const testimonials = page.getByTestId("home-testimonials").getByTestId("testimonial");
    const photos = testimonials.getByRole("img");

    await expect(testimonials).not.toHaveCount(0);
    await expect(photos).toHaveCount(await testimonials.count());
    await expect.poll(() => blankImages(photos)).toEqual([]);
  });
});

test("When picking the last dot under the testimonials, Then the last testimonial takes the place of the first", async ({
  page,
}) => {
  await page.goto("/");
  const section = page.getByTestId("home-testimonials");
  const testimonials = section.getByTestId("testimonial");
  const dots = section.getByRole("tab");
  await testimonials.first().scrollIntoViewIfNeeded();

  await expect(testimonials.first()).toBeInViewport();
  await expect(testimonials.last()).not.toBeInViewport();
  await expect(dots).toHaveCount(await testimonials.count());

  await dots.last().click();

  await expect(testimonials.last()).toBeInViewport();
  await expect(testimonials.first()).not.toBeInViewport();
});

test.describe("When leaving the testimonials alone for 15 seconds", () => {
  async function leaveTestimonialsAlone(page: Page, { reducedMotion }: { reducedMotion: "no-preference" | "reduce" }) {
    const testimonials = page.getByTestId("home-testimonials").getByTestId("testimonial");
    await page.emulateMedia({ reducedMotion });
    await page.clock.install();
    await page.goto("/");
    await waitForPageSettled({ page });
    await testimonials.first().scrollIntoViewIfNeeded();
    await expect(testimonials.first()).toBeInViewport();
    await expect(testimonials.nth(1)).not.toBeInViewport();

    await page.clock.runFor("00:15");

    return testimonials;
  }

  test("Then the second one takes the place of the first", async ({ page }) => {
    const testimonials = await leaveTestimonialsAlone(page, { reducedMotion: "no-preference" });

    await expect(testimonials.nth(1)).toBeInViewport();
    await expect(testimonials.first()).not.toBeInViewport();
  });

  test("Then the first one is still showing, for a visitor who has turned off animations", async ({ page }) => {
    const testimonials = await leaveTestimonialsAlone(page, { reducedMotion: "reduce" });
    // a slide that has started to move needs a moment to arrive
    await page.clock.runFor("00:02");

    await expect(testimonials.first()).toBeInViewport({ ratio: 1 });
    await expect(testimonials.nth(1)).not.toBeInViewport();
  });
});

// can probably go with stopMoving in Testimonials.vue once the site is on Nuxt UI 5
test("When picking the last dot under the testimonials and leaving them alone for 15 seconds, Then the last testimonial is still showing", async ({
  page,
}) => {
  const section = page.getByTestId("home-testimonials");
  const testimonials = section.getByTestId("testimonial");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto("/");
  await waitForPageSettled({ page });
  await testimonials.first().scrollIntoViewIfNeeded();

  await section.getByRole("tab").last().click();
  await expect(testimonials.last()).toBeInViewport({ ratio: 1 });
  await page.clock.runFor("00:15");
  // a slide that has started to move needs a moment to arrive
  await page.clock.runFor("00:02");

  await expect(testimonials.last()).toBeInViewport({ ratio: 1 });
  await expect(testimonials.first()).not.toBeInViewport();
});

test("When requesting the scheduler that the site links to, Then it is live", async ({ request }) => {
  const response = await request.get(SCHEDULER_URL);

  expect(response.status()).toBe(StatusCodes.OK);
});

test.describe("Given JavaScript is disabled", () => {
  test.use({ javaScriptEnabled: false });

  test("When visiting the home page, Then each contact link shows as a disabled placeholder, with a visible label in the hero, and an icon and an accessible name in the footer", async ({
    page,
  }) => {
    await page.goto("/");

    const hero = page.getByTestId("home-hero");
    const heroSchedulerPlaceholder = hero.getByTestId("contact-placeholder-scheduler");
    const heroEmailPlaceholder = hero.getByTestId("contact-placeholder-email");
    const footerEmailPlaceholder = page.getByRole("contentinfo").getByTestId("contact-placeholder-email");

    await expect(heroSchedulerPlaceholder).toBeDisabled();
    await expect(heroEmailPlaceholder).toBeDisabled();
    await expect(footerEmailPlaceholder).toBeDisabled();
    await expect(heroSchedulerPlaceholder).toHaveText(/\S/);
    await expect(heroEmailPlaceholder).toHaveText(/\S/);
    await expect(footerEmailPlaceholder).toHaveAccessibleName(/\S/);
    await expect(footerEmailPlaceholder.locator('[data-slot="leadingIcon"]')).toBeVisible();
  });
});

test.describe("Given a visitor on another page, and the home page's content can't be downloaded", () => {
  test("When following the header's link to the home page, Then the error page shows, under a title that doesn't blame the address", async ({
    page,
  }) => {
    await blockPageContent({ page, route: "/" });
    await page.goto(ARBITRARY_SUBPAGE_ROUTE);
    // before the page settles, the link would load the home page from scratch instead of only fetching its content
    await waitForPageSettled({ page });
    await expect(page.getByTestId("site-error")).toBeHidden();

    await page.getByTestId("header-nav").getByRole("link", { name: "Home" }).click();

    await expect(page.getByTestId("site-error")).toBeVisible();
    await expect(page).toHaveTitle(/\S - Eli Fine$/);
    await expect(page).not.toHaveTitle(/not found/i);
  });
});
