import { expect, test } from "@playwright/test";
import { requestShareImage } from "../helpers/share-image";
import { PAGE_ROUTES, PRODUCTION_HOST } from "./routes";

test.describe("When a site that previews links reads a page", () => {
  for (const route of PAGE_ROUTES) {
    test(`Then ${route} names a share image at its full production address, and the image is there`, async ({
      page,
    }) => {
      const { address, response } = await requestShareImage({ page, route });

      expect(address.host).toBe(PRODUCTION_HOST);
      expect(response.ok()).toBe(true);
      expect(response.headers()["content-type"]).toBe("image/png");
    });
  }
});
