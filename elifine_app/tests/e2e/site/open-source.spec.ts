import { expect, test } from "@playwright/test";

test.describe("When visiting the open source page", () => {
  for (const repo of ["cloud-courier", "pyalab"]) {
    test(`Then the ${repo} card links to its GitHub repository and its LinkedIn post`, async ({ page }) => {
      await page.goto("/open-source/");

      const card = page.getByTestId(`tool-card-open-source/${repo}`);

      await expect(card.getByTestId("github-link")).toHaveAttribute(
        "href",
        `https://github.com/LabAutomationAndScreening/${repo}`,
      );
      await expect(card.getByTestId("info-link")).toHaveAttribute("href", /^https:\/\/www\.linkedin\.com\/posts\//);
    });
  }
});
