import { expect, test } from "@playwright/test";

test("Dutch landing page explains availability and provides a direct privacy contact", async ({ page }) => {
  await page.goto("/nl");
  await expect(page.locator("main").getByText("Beschikbaar in Nederland en het Verenigd Koninkrijk.")).toBeVisible();
  await expect(page.locator('a[href*="apps.apple.com"], a[href*="play.google.com"]')).toHaveCount(14);
  for (const store of ["Google Play", "App Store"]) {
    await expect(page.locator("#plans p").filter({ hasText: store }).filter({ hasText: "€4,79 per maand" })).toHaveCount(1);
  }
  await expect(page.getByText(/Ons team werkt vanuit het Verenigd Koninkrijk en Roemenië/).getByRole("link")).toHaveAttribute("href", "mailto:info@2shocks.com");
  await expect(page.getByRole("link", { name: "Bron en bewerkingen" })).toHaveAttribute("href", "/support#nl-map");
  await expect(page.getByText(/CBS en Kadaster/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
