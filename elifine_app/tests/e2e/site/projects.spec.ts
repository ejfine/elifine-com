import { expect, test } from "@playwright/test";

test.describe("When visiting the projects page", () => {
  test("Then a project's card says what the project is and links to its video", async ({ page }) => {
    await page.goto("/projects/");

    // any project with a video would do
    const card = page.getByTestId("project-card-projects/human-cell-manufacturing-and-assay");
    const photo = card.getByRole("img", { name: /\S/ });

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
    await expect(photo).toBeVisible();
    await expect(photo).not.toHaveJSProperty("naturalWidth", 0);
  });
});
