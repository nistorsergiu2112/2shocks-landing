import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import AxeBuilder from "@axe-core/playwright";
import { nlGuides } from "../data/nl-guides";

for (const [market, url] of [["uk", "/guides/motorcycle-service-quote"], ["nl", "/nl/gidsen/offerte-motoronderhoud"]]) {
  test(market + " garage draft works without sending the rider's entries", async ({ page }) => {
    await page.goto(url);
    const sheet = page.locator("#draft");
    const buttons = sheet.getByRole("button");
    const fields = sheet.getByRole("textbox");
    await expect(buttons.nth(1)).toBeDisabled();
    await buttons.first().click();
    await expect(buttons.nth(1)).toBeEnabled();
    const leaked: string[] = [];
    page.on("request", r => { if ((r.url() + r.postData()).includes("privateRiderField")) leaked.push(r.url()); });
    await fields.nth(3).fill("privateRiderField");
    const event = page.waitForEvent("download");
    await buttons.nth(1).click();
    const file = await event;
    expect(file.suggestedFilename()).toBe(market === "nl" ? "2shocks-aanvraag.txt" : "2shocks-enquiry.txt");
    const content = await readFile(await file.path(), "utf8");
    expect(content).toContain("privateRiderField");
    expect(content).toContain(market === "nl" ? "arbeidsloon" : "labour");
    await page.emulateMedia({ media: "print" });
    await expect(fields.first()).toBeHidden();
    await expect(sheet.locator("[data-preview]").filter({ hasText: "privateRiderField" })).toBeVisible();
    await expect(page.locator(".guide-download")).toBeHidden();
    await page.emulateMedia({ media: "screen" });
    await buttons.last().click();
    await expect(fields.first()).toHaveValue("");
    await expect(buttons.nth(1)).toBeDisabled();
    expect(leaked).toEqual([]);
  });
}
test("Dutch guides are linked, readable and accessible", async ({page}) => {
  await page.goto("/nl");
  for (const {slug} of nlGuides) await expect(page.locator(`#gidsen h3 a[href="/nl/gidsen/${slug}"]`)).toBeVisible();
  for (const {slug} of nlGuides) {
    await page.goto("/nl/gidsen/" + slug);
    await expect(page.locator("html")).toHaveAttribute("lang","nl-NL");
    await expect(page.locator("time")).toHaveText("30 december 2026");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const result = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
    expect(result.violations).toEqual([]);
  }
});
test("parts estimate rounds packs and distinguishes missing prices", async ({page}) => {
  await page.goto("/guides/motorcycle-parts-cost");
  const fields = page.locator("main input");
  const result = page.locator("main output");
  await expect(result).toHaveText("3 bottles + 1 filter · £45.00");
  await fields.nth(0).fill("2,1");
  await fields.nth(1).fill("0.7");
  await expect(result).toHaveText("3 bottles + 1 filter · £45.00");
  await fields.nth(3).fill("");
  await expect(result).toHaveText("3 bottles · Oil only, filter unpriced · £36.00");
  await fields.nth(1).fill("0");
  await expect(result).toContainText("positive volumes");
  await page.getByText("Restore example").click();
  await fields.nth(2).fill("-3");
  await expect(result).toContainText("Enter the bottle price");
});

test("Dutch guide headings and enquiry fields fit very narrow phones", async ({page}) => {
  await page.setViewportSize({width:320,height:760});
  for (const {slug} of nlGuides) {
    await page.goto("/nl/gidsen/" + slug);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  }
});
