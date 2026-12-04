import type { Metadata } from "next";
import { appStoreUrl, contact, googlePlayUrl, legalEntity, siteUrl } from "@/data/site";

export function pageMetadata(title: string, description: string, path: string, absolute = false): Metadata {
  const url = new URL(path, siteUrl).href;
  const socialTitle = absolute ? title : `${title} | 2Shocks`;
  const images = [{ url: `${siteUrl}/brand/social-preview-stores.png`, width: 1200, height: 630, alt: "2Shocks is your motorbike’s service book, on your phone. On Google Play and on the App Store for iPhone in the UK only. Built for UK riders." }];
  return {
    title: absolute ? { absolute: title } : title, description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_GB", siteName: "2Shocks", url, title: socialTitle, description, images },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  };
}

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "2Shocks", legalName: legalEntity.name, url: `${siteUrl}/`, logo: `${siteUrl}/brand/2shocks-symbol-512.png`, email: contact.email },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "2Shocks", alternateName: ["2shocks.com", "2 Shocks"], url: `${siteUrl}/`, inLanguage: "en-GB", publisher: { "@id": `${siteUrl}/#organization` } },
    { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, url: `${siteUrl}/`, name: "Motorbike Maintenance App UK & Service Log | 2Shocks", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#app` }, inLanguage: "en-GB" },
    { "@type": "MobileApplication", "@id": `${siteUrl}/#app`, name: "2Shocks", operatingSystem: "Android, iOS", downloadUrl: [googlePlayUrl, appStoreUrl], installUrl: [googlePlayUrl, appStoreUrl], applicationCategory: "UtilitiesApplication", url: `${siteUrl}/`, description: "Your motorbike’s service book, on your phone. Available on Google Play for Android and on the App Store for iPhone in the UK only. Keep private service history, available MOT records, mileage and maintenance plans together.", publisher: { "@id": `${siteUrl}/#organization` } },
  ],
};
