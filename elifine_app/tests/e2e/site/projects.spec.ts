import { expect, test } from "@playwright/test";

test.describe("When visiting the projects page", () => {
  test("Then a project's card links to its video", async ({ page }) => {
    await page.goto("/projects/");

    // any project with a video would do
    const card = page.getByTestId("project-card-projects/human-cell-manufacturing-and-assay");

    await expect(card.getByTestId("project-link")).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=FbcqWsyUJ6w",
    );
  });
});
