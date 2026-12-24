import { expect, test } from "@playwright/test";
import { requestShareImage } from "../../helpers/share-image";
import { ARBITRARY_SUBPAGE_ROUTE } from "../../site/routes";

test("When requesting the home page's share image, Then it matches the baseline", async ({ page }) => {
  const { response } = await requestShareImage({ page, route: "/" });

  expect(await response.body()).toMatchSnapshot("share-image-home.png", { maxDiffPixelRatio: 0.01 });
});

test("When requesting another page's share image, Then it matches the baseline", async ({ page }) => {
  const { response } = await requestShareImage({ page, route: ARBITRARY_SUBPAGE_ROUTE });

  expect(await response.body()).toMatchSnapshot("share-image-subpage.png", { maxDiffPixelRatio: 0.01 });
});
