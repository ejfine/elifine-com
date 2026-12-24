import { type APIResponse, expect, type Page } from "@playwright/test";

export async function requestShareImage({
  page,
  route,
}: {
  page: Page;
  route: string;
}): Promise<{ address: URL; response: APIResponse }> {
  await page.goto(route);
  const imageMeta = page.locator('meta[property="og:image"]');
  await expect(imageMeta).toHaveAttribute("content", /^https:/);
  const address = new URL((await imageMeta.getAttribute("content")) ?? "");
  // from the site under test, because production doesn't have this build's images until it is deployed
  const response = await page.request.get(`${address.pathname}${address.search}`);
  return { address, response };
}
