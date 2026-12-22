import type { Metadata } from "next";
import { appStoreUrl, contact, googlePlayUrl, legalEntity, siteUrl } from "@/data/site";

export const marketLanguages = {
  "en-GB": `${siteUrl}/`,
  "nl-NL": `${siteUrl}/nl`,
  "x-default": `${siteUrl}/`,
} as const;

export function pageMetadata(title: string, description: string, path: string, absolute = false, locale: "en_GB" | "nl_NL" = "en_GB"): Metadata {
  const url = new URL(path, siteUrl).href;
  const socialTitle = absolute ? title : `${title} | 2Shocks`;
  const nl = locale === "nl_NL";
  const images = [{
    url: `${siteUrl}/brand/social-preview-stores.png`,
    width: 1200,
    height: 630,
    alt: nl
      ? "2Shocks is het onderhoudsboekje van je motor, op je telefoon. Op Google Play en in de App Store voor iPhone. Gemaakt voor Nederlandse motorrijders."
      : "2Shocks is your motorbike’s service book, on your phone. On Google Play and on the App Store for iPhone. Built for UK riders.",
  }];
  const languages = path === "/" || path === "/nl" ? marketLanguages : undefined;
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
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "2Shocks", alternateName: ["2shocks.com", "2 Shocks"], url: `${siteUrl}/`, inLanguage: "en-GB", publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: `${siteUrl}/`, name: "Motorbike Maintenance App UK & Service Log | 2Shocks", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#app` }, inLanguage: "en-GB" },
    { "@type": "MobileApplication", "@id": `${siteUrl}/#app`, name: "2Shocks", operatingSystem: "Android, iOS", downloadUrl: [googlePlayUrl, appStoreUrl], installUrl: [googlePlayUrl, appStoreUrl], applicationCategory: "UtilitiesApplication", url: `${siteUrl}/`, description: "Your motorbike’s service book, on your phone. Available on Google Play for Android and on the App Store for iPhone in the UK and the Netherlands. Keep private service history, available MOT test records, mileage and maintenance plans together.", publisher: { "@id": `${siteUrl}/#organization` } },
  ],
};

export const nlHomeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "2Shocks", legalName: legalEntity.name, url: `${siteUrl}/`, logo: `${siteUrl}/brand/2shocks-symbol-512.png`, email: contact.email },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "2Shocks", alternateName: ["2shocks.com", "2 Shocks"], url: `${siteUrl}/`, inLanguage: ["en-GB", "nl-NL"], publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${siteUrl}/nl#webpage`, url: `${siteUrl}/nl`, name: "Onderhoudsboekje, kenteken en passende onderdelen | 2Shocks", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#app` }, inLanguage: "nl-NL" },
    { "@type": "MobileApplication", "@id": `${siteUrl}/#app`, name: "2Shocks", operatingSystem: "Android, iOS", downloadUrl: [googlePlayUrl, appStoreUrl], installUrl: [googlePlayUrl, appStoreUrl], applicationCategory: "UtilitiesApplication", url: `${siteUrl}/nl`, inLanguage: "nl-NL", description: "Het digitale onderhoudsboekje van je motor, op je telefoon. Vul je kenteken in voor exact passende olie, filters, remblokken, kettingsets en banden, plus officiële Nederlandse voertuigdata. Beschikbaar op Google Play voor Android en in de App Store voor iPhone in Nederland en het Verenigd Koninkrijk.", publisher: { "@id": `${siteUrl}/#organization` } },
  ],
};
