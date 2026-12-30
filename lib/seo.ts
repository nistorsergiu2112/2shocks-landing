import type { Metadata } from "next";
import { appStoreUrl, contact, googlePlayUrl, legalEntity, siteUrl } from "@/data/site";

export const marketLanguages = {
  "en-GB": `${siteUrl}/`,
  "nl-NL": `${siteUrl}/nl`,
  "x-default": `${siteUrl}/`,
} as const;

const guidePairs = [
  ["/guides/motorcycle-service-quote", "/nl/gidsen/offerte-motoronderhoud"],
  ["/guides/motorcycle-service-history", "/nl/gidsen/digitaal-onderhoudsboekje-motor"],
  ["/guides/motorcycle-parts-by-registration", "/nl/gidsen/motoronderdelen-op-kenteken"],
];

export function pageMetadata(title: string, description: string, path: string, absolute = false, locale: "en_GB" | "nl_NL" = "en_GB"): Metadata {
  const url = new URL(path, siteUrl).href;
  const socialTitle = absolute ? title : `${title} | 2Shocks`;
  const nl = locale === "nl_NL";
  const images = [{
    url: `${siteUrl}/brand/${nl ? "social-preview-nl" : "social-preview-stores"}.png`,
    width: 1200,
    height: 630,
    alt: nl
      ? "2Shocks voor Android en iPhone. Vind passende onderdelen op kenteken en houd je digitale onderhoudsboekje bij."
      : "2Shocks for Android and iPhone. MOT test reminders and DVSA MOT test history for UK bikes. Available in the UK and the Netherlands.",
  }];
  const pair = guidePairs.find(paths => paths.includes(path));
  const languages = pair ? { "en-GB": siteUrl + pair[0], "nl-NL": siteUrl + pair[1] }
    : path === "/" || path === "/nl" ? marketLanguages : undefined;
  return {
    title: absolute ? { absolute: title } : title, description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: { type: "website", locale, siteName: "2Shocks", url, title: socialTitle, description, images },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  };
}

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "2Shocks", legalName: legalEntity.name, url: `${siteUrl}/`, logo: `${siteUrl}/brand/2shocks-symbol-512.png`, email: contact.email },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "2Shocks", alternateName: ["2shocks.com", "2 Shocks"], url: `${siteUrl}/`, inLanguage: ["en-GB", "nl-NL"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: `${siteUrl}/`, name: "MOT test reminders and motorbike service log | 2Shocks", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#app` }, inLanguage: "en-GB" },
    { "@type": "MobileApplication", "@id": `${siteUrl}/#app`, name: "2Shocks", operatingSystem: "Android, iOS", downloadUrl: [googlePlayUrl, appStoreUrl], installUrl: [googlePlayUrl, appStoreUrl], applicationCategory: "UtilitiesApplication",
      featureList: ["Motorcycle service history", "MOT test reminders", "Parts matching", "Garage sheets"],
      offers: { "@type": "Offer", name: "2Shocks Standard", price: "0", priceCurrency: "GBP", url: `${siteUrl}/#plans` },
      url: `${siteUrl}/`, description: "Your motorbike’s service book, on your phone. Available on Google Play for Android and on the App Store for iPhone in the UK and the Netherlands. Keep private service history, available MOT test records, mileage and maintenance plans together.", publisher: { "@id": `${siteUrl}/#organization` } },
  ],
};

export const nlHomeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "2Shocks", legalName: legalEntity.name, url: `${siteUrl}/`, logo: `${siteUrl}/brand/2shocks-symbol-512.png`, email: contact.email },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "2Shocks", alternateName: ["2shocks.com", "2 Shocks"], url: `${siteUrl}/`, inLanguage: ["en-GB", "nl-NL"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${siteUrl}/nl#webpage`, url: `${siteUrl}/nl`, name: "Motoronderdelen op kenteken en onderhoudsboekje | 2Shocks", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#app` }, inLanguage: "nl-NL" },
    { "@type": "MobileApplication", "@id": `${siteUrl}/#app`, name: "2Shocks", operatingSystem: "Android, iOS", downloadUrl: [googlePlayUrl, appStoreUrl], installUrl: [googlePlayUrl, appStoreUrl], applicationCategory: "UtilitiesApplication",
      featureList: ["Digitaal onderhoudsboekje", "Onderdelensuggesties", "Onderhoudsplannen"],
      offers: { "@type": "Offer", name: "2Shocks Standard", price: "0", priceCurrency: "EUR", url: `${siteUrl}/nl#plans` },
      url: `${siteUrl}/nl`, inLanguage: "en", description: "Het digitale onderhoudsboekje van je motor, op je telefoon. Bekijk onderdelensuggesties en beschikbare Nederlandse voertuigdata en houd je eigen onderhoud bij. Voor Android en iPhone.", publisher: { "@id": `${siteUrl}/#organization` } },
  ],
};
