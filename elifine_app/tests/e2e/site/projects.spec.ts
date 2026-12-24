import { expect, test } from "@playwright/test";
import { blockPageContent } from "../helpers/block-page-content";
import { waitForPageSettled } from "../helpers/page-settled";

test.describe("When visiting the projects page", () => {
  test("Then a project's card says what the project is and links to its video", async ({ page }) => {
    await page.goto("/projects/");

    // any project with a video would do
    const card = page.getByTestId("project-card-projects/human-cell-manufacturing-and-assay");

    await expect(card.getByTestId("project-link")).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=FbcqWsyUJ6w",
    );
    await expect(card.getByRole("heading", { level: 2 })).toHaveText(
      "Automated Human Cell Manufacturing & Assay System",
    );
    await expect(card).toContainText(
      "I designed, integrated, and programmed a workcell to screen compounds across cells from a cohort of different donors.",
    );
    await expect(card.getByRole("listitem").filter({ hasText: "16-hour" })).toBeVisible();
    await expect(card).toContainText("2017");
  });
});

test.describe("Given a visitor on the home page, and the projects page's content can't be downloaded", () => {
  test("When following the header's link to the projects page, Then the error page shows, under a title that doesn't blame the address", async ({
    page,
  }) => {
    await blockPageContent({ page, route: "/projects/" });
    await page.goto("/");
    // before the page settles, the link would load the projects page from scratch instead of only fetching its content
    await waitForPageSettled({ page });
    await expect(page.getByTestId("site-error")).toBeHidden();

    await page.getByTestId("header-nav").getByRole("link", { name: "Projects" }).click();

    await expect(page.getByTestId("site-error")).toBeVisible();
    await expect(page).toHaveTitle(/\S - Eli Fine$/);
    await expect(page).not.toHaveTitle(/not found/i);
  });
});
