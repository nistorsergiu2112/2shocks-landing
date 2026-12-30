import assert from "node:assert/strict";
import { readFile, access, readdir } from "node:fs/promises";
import { extname } from "node:path";
import { JSDOM } from "jsdom";

// Check the actual exported HTML: these signals must work without JavaScript.
const origin = "https://www.2shocks.com";
const playUrl = "https://play.google.com/store/apps/details?id=com.twoshocks.app";
const appStoreUrl = "https://apps.apple.com/app/2shocks-motorbike-maintenance/id6823775741";
const sitemap = new JSDOM(await readFile("out/sitemap.xml", "utf8"), { contentType: "text/xml" });
const urls = [...sitemap.window.document.querySelectorAll("loc")].map(node => node.textContent);
assert.equal(urls.length, 21);
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
const exportedPages = (await readdir("out", { recursive: true })).filter(path => path.endsWith(".html") && !["404.html", "404/index.html", "_not-found.html", "nl/index.html"].includes(path));
assert.deepEqual(new Set(urls.map(url => new URL(url).pathname)), new Set(exportedPages.map(path => path === "index.html" ? "/" : `/${path.slice(0, -5)}`)), "Exported routes and sitemap must agree");

function landingAlternates(doc) {
  const links = [...doc.querySelectorAll('link[rel="alternate"][hreflang]')];
  return Object.fromEntries(links.map(link => [link.getAttribute("hreflang"), link.href]));
}

function visibleCopy(doc) {
  return [doc.title, doc.querySelector('meta[name="description"]')?.content, doc.body?.textContent, ...[...doc.querySelectorAll("[alt]")].map(node => node.getAttribute("alt")), ...[...doc.querySelectorAll('script[type="application/ld+json"]')].map(node => node.textContent)].join("\n");
}
const titles = new Set();
for (const url of urls) {
  assert.equal(new URL(url).origin, origin, `Wrong canonical host: ${url}`);
  const path = new URL(url).pathname;
  const file = path === "/" ? "out/index.html" : `out${path}.html`;
  const html = await readFile(file, "utf8");
  assert.doesNotMatch(html, /coming\s+soon/i, `Stale launch copy: ${url}`);
  const doc = new JSDOM(html).window.document;
  assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
  assert.equal(doc.querySelector('link[rel="canonical"]').href, url);
  assert.equal(new URL(doc.querySelector('meta[property="og:url"]').content).href, url);
  assert.ok(!/noindex/i.test(doc.querySelector('meta[name="robots"]').content));
  assert.equal(doc.querySelectorAll("h1").length, 1);
  assert.ok(doc.querySelector('meta[name="description"]').content.length > 50);
  assert.ok(!titles.has(doc.title), `Duplicate title: ${doc.title}`);
  titles.add(doc.title);
  const image = doc.querySelector('meta[property="og:image"]').content;
  assert.equal(new URL(image).origin, origin);
  assert.equal(doc.querySelector('meta[name="twitter:image"]')?.content, image);
  const socialAlt = doc.querySelector('meta[property="og:image:alt"]')?.content;
  assert.ok(socialAlt);
  assert.equal(doc.querySelector('meta[name="twitter:image:alt"]')?.content, socialAlt);
  const content = [...doc.querySelectorAll("body :not(script):not(style)")]
    .flatMap(el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent))
    .concat(doc.title, ...[...doc.querySelectorAll("meta[content], [alt], [aria-label], [title], script[type='application/ld+json']")]
      .map(el => el.content || el.alt || el.getAttribute("aria-label") || el.title || el.textContent))
    .join("\n");
  assert.doesNotMatch(content, /\b(?:free|gratis)\b|—|€4[.,]99|starting in the UK|UK.only|built for UK riders/i, url);
  assert.doesNotMatch(content, /\bMOT\b(?! tests?\b)/, url);
  if (path === "/nl" || path.startsWith("/nl/gidsen/")) {
    assert.match(image, /social-preview-nl\.png$/);
    assert.match(socialAlt, /kenteken/);
    assert.doesNotMatch(content, /\b(?:APK|MOT)\b/, url);
  }
  await access(`out${new URL(image).pathname}`);
  for (const script of doc.querySelectorAll('script[type="application/ld+json"]')) JSON.parse(script.textContent);
  if (path.startsWith("/guides/") || path.startsWith("/nl/gidsen/")) {
    const date = doc.querySelector(".guide-byline time");
    const article = [...doc.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap(script => JSON.parse(script.textContent)).find(node => node["@type"] === "Article");
    if (path.startsWith("/nl/gidsen/")) {
      const pair = landingAlternates(doc);
      assert.equal(pair["nl-NL"], url);
      assert.ok(urls.includes(pair["en-GB"]));
      const uk = new JSDOM(await readFile("out" + new URL(pair["en-GB"]).pathname + ".html", "utf8"));
      assert.deepEqual(landingAlternates(uk.window.document), pair);
    }
    assert.equal(article.inLanguage, doc.documentElement.lang);
    assert.equal(article.mainEntityOfPage, url);
    assert.equal(article.headline, doc.querySelector("h1").textContent);
    assert.equal(article.dateModified, date.dateTime);
    assert.equal(article.author.name, "2Shocks");
    const entry = [...sitemap.window.document.querySelectorAll("url")].find(node => node.querySelector("loc").textContent === url);
    assert.equal(date.dateTime, entry.querySelector("lastmod").textContent, `Guide/sitemap dates disagree: ${url}`);
    assert.ok(doc.querySelector('a[data-store-location="guide"]'), `Missing guide download: ${url}`);
    for (const table of doc.querySelectorAll("table")) {
      assert.ok(table.querySelector("caption"));
      assert.ok(table.querySelectorAll('th[scope="col"]').length >= 2);
    }
  }
  for (const link of doc.querySelectorAll(`a[href="${playUrl}"]`)) assert.ok(link.dataset.storeLocation, `Unmeasured store link on ${url}`);
  const downloadLocations = ["footer"];
  if (path === "/" || path === "/nl") downloadLocations.push("hero", "free-plan", "plus-plan", "closing");
  if (path === "/guides") downloadLocations.push("guide-index");
  if (path.startsWith("/guides/") || path.startsWith("/nl/gidsen/")) downloadLocations.push("guide");
  if (path === "/support") downloadLocations.push("support");
  for (const location of downloadLocations) {
    const playLink = doc.querySelector(`a[href="${playUrl}"][data-store-location="${location}"]`);
    assert.ok(playLink, `Missing Google Play badge at ${location} on ${url}`);
    const appStoreLink = playLink.parentElement.querySelector(`a[href="${appStoreUrl}"]`);
    assert.ok(appStoreLink, `Missing App Store badge at ${location} on ${url}`);
    assert.equal(appStoreLink.querySelector("img")?.alt, "Download on the App Store");
    assert.doesNotMatch(appStoreLink.textContent, /UK only|Alleen VK|alleen VK/i, `Stale App Store availability label at ${location} on ${url}`);
  }
  for (const location of ["header-desktop", "header-mobile"]) {
    const playLink = doc.querySelector(`a[href="${playUrl}"][data-store-location="${location}"]`);
    const appStoreLink = playLink?.parentElement.querySelector(`a[href="${appStoreUrl}"]`);
    assert.ok(appStoreLink, `Missing store links at ${location} on ${url}`);
    assert.doesNotMatch(appStoreLink.textContent, /UK only|Alleen VK|alleen VK/i, `Stale App Store header label at ${location} on ${url}`);
  }
  assert.doesNotMatch(html, /apps\.apple\.com\/gb\//, `Storefront-specific App Store URL on ${url}`);
  assert.doesNotMatch(visibleCopy(doc), /\bRDW\b/i, `RDW must not appear on ${url}`);
  if (path === "/" || path === "/nl") {
    const languages = landingAlternates(doc);
    assert.equal(languages["en-GB"], `${origin}/`);
    assert.equal(languages["nl-NL"], `${origin}/nl`);
    assert.equal(languages["x-default"], `${origin}/`);
    assert.ok(doc.querySelector('a[href="/"][hreflang="en-GB"]'), `Missing UK market switch on ${url}`);
    assert.ok(doc.querySelector('a[href="/nl"][hreflang="nl-NL"]'), `Missing NL market switch on ${url}`);
  }
  if (path === "/nl" || path.startsWith("/nl/gidsen/")) {
    assert.equal(doc.documentElement.lang, "nl-NL", "Missing Dutch html lang on /nl");
    assert.equal(doc.querySelector('meta[property="og:locale"]')?.content, "nl_NL");
    const copy = visibleCopy(doc);
    assert.doesNotMatch(copy, /\bRDW\b/i, "RDW must not appear on /nl");
    assert.doesNotMatch(copy, /\bDVSA\b/i, "DVSA must not appear on /nl");
    assert.doesNotMatch(copy, /\bMOT\b/, "MOT must not appear on /nl");
    assert.doesNotMatch(copy, /—/, "Em dashes must not appear on /nl");
    assert.ok(doc.querySelector(".market-pill"), "Missing market pill on /nl");
    if (path === "/nl") assert.ok(doc.querySelector("main").textContent.includes("Beschikbaar in Nederland en het Verenigd Koninkrijk."));
    if (path === "/nl") assert.ok(doc.querySelector("main").textContent.includes("00-XX-XX"));
    assert.ok(doc.querySelector("main").textContent.includes("kenteken"));
  }
  for (const link of doc.querySelectorAll('a[href^="/"]')) {
    const destination = new URL(link.href, origin);
    const target = destination.pathname;
    const targetFile = target === "/" ? "out/index.html" : extname(target) ? `out${target}` : `out${target}.html`;
    await access(targetFile);
    if (destination.hash && !extname(target)) {
      const targetDoc = target === path ? doc : new JSDOM(await readFile(targetFile, "utf8")).window.document;
      assert.ok(targetDoc.getElementById(decodeURIComponent(destination.hash.slice(1))), `Missing anchor: ${link.href}`);
    }
  }
  console.log(`PASS ${url}`);
}
const robots = await readFile("out/robots.txt", "utf8");
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert.ok(robots.includes("Allow: /"));
assert.ok(!robots.includes("Disallow: /"));
const home = new JSDOM(await readFile("out/index.html", "utf8")).window.document;
const graph = JSON.parse(home.querySelector('script[type="application/ld+json"]').textContent)["@graph"];
for (const type of ["Organization", "WebSite", "WebPage", "MobileApplication"]) assert.ok(graph.some(node => node["@type"] === type));
assert.ok(home.querySelector('a[href="/guides/motorcycle-mot-history"]'));
assert.ok(home.querySelector('a[href="/guides/motorcycle-service-history"]'));
assert.ok(home.querySelector('a[href="/guides/motorcycle-service-plan"]'));
assert.equal(home.title, "MOT test reminders and motorbike service log | 2Shocks");
assert.ok(home.querySelector("main").textContent.includes("Get MOT test reminders and check available DVSA MOT test history"));
assert.ok(home.querySelector("main").textContent.includes("UK motorcycle maintenance"));
assert.ok(home.querySelector("main").textContent.includes("Available in the UK and the Netherlands"));
assert.ok(home.querySelector(".market-pill"));
assert.equal(home.querySelectorAll('a[href*="testflight"], form').length, 0);
const app = graph.find(node => node["@type"] === "MobileApplication");
assert.deepEqual(app.downloadUrl, [playUrl, appStoreUrl]);
assert.deepEqual(app.installUrl, [playUrl, appStoreUrl]);
assert.equal(app.operatingSystem, "Android, iOS");
assert.ok(!app.aggregateRating && !app.review);
const nlHome = new JSDOM(await readFile("out/nl.html", "utf8")).window.document;
const nlGraph = JSON.parse(nlHome.querySelector('script[type="application/ld+json"]').textContent)["@graph"];
assert.ok(nlGraph.some(node => node.inLanguage === "nl-NL"));
const guideIndex = new JSDOM(await readFile("out/guides.html", "utf8")).window.document;
for (const url of urls.filter(url => /\/(guides|gidsen)\//.test(url))) {
  const path = new URL(url).pathname;
  if (path.startsWith("/guides/")) assert.equal(guideIndex.querySelectorAll(`main a[href="${path}"]`).length, 1, path);
  assert.ok((path.startsWith("/nl/") ? nlHome : home).querySelector(`main a[href="${path}"]`), path);
}
assert.equal(nlHome.title, "Motoronderdelen op kenteken en onderhoudsboekje | 2Shocks");
assert.ok(nlHome.querySelector("main").textContent.includes("digitaal onderhoudsboekje") || nlHome.querySelector("main").textContent.includes("onderhoudsboekje"));
console.log("PASS robots, structured data, social assets, internal links/anchors and Google Play and App Store links");
