import type { Page } from "@playwright/test";

// An icon is an empty element that a CSS rule draws a picture on, so until that rule is added it takes up space but
// shows nothing. Returns the class names of the icons still in that state.
export async function missingIcons({ page }: { page: Page }): Promise<string[]> {
  return page.locator(".iconify").evaluateAll((icons) =>
    icons
      .filter((icon) => {
        const { maskImage, backgroundImage } = getComputedStyle(icon);
        return maskImage === "none" && backgroundImage === "none";
      })
      .map((icon) => icon.className),
  );
}
