import type { Page } from "@playwright/test";
import type { PAGE_ROUTES } from "../site/routes";

// Makes one page's content impossible to load for a visitor who follows a link to it. Every page fetches its own saved
// data, so the block covers that page alone: otherwise the page the visitor starts from would show the error too.
export async function blockPageContent({
  page,
  route: pageRoute,
}: {
  page: Page;
  route: (typeof PAGE_ROUTES)[number];
}): Promise<void> {
  await page.route(
    (url) => url.pathname === `${pageRoute}_payload.json`,
    (route) => route.abort(),
  );
  // without a page's saved data, Nuxt Content looks its content up in a database it runs in the browser
  await page.route(/\.wasm$/, (route) => route.abort());
}
