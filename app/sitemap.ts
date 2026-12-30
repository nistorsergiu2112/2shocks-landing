import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { nlGuides } from "@/data/nl-guides";
import { guides } from "@/data/guides";
import { editorialDates } from "@/data/editorial";
import { marketLanguages } from "@/lib/seo";

export const dynamic = "force-static";

const landingAlternates = { languages: { ...marketLanguages } };

export default function sitemap(): MetadataRoute.Sitemap {
  // Editorial dates: update only when the page content changes, not on every build.
  return [
    { url: `${siteUrl}/`, lastModified: editorialDates.home, alternates: landingAlternates },
    { url: `${siteUrl}/nl`, lastModified: editorialDates.nlHome, alternates: landingAlternates },
    { url: `${siteUrl}/guides`, lastModified: editorialDates.guideIndex },
    ...nlGuides.map(({ slug, updatedAt }) => ({ url: `${siteUrl}/nl/gidsen/${slug}`, lastModified: updatedAt })),
    ...guides.map(({ slug, updatedAt }) => ({ url: `${siteUrl}/guides/${slug}`, lastModified: updatedAt })),
    ...["terms", "privacy", "app-terms", "app-privacy", "support"].map(path => ({ url: `${siteUrl}/${path}`, lastModified: editorialDates.policies })),
    { url: `${siteUrl}/delete-account`, lastModified: editorialDates.accountDeletion },
  ];
}
