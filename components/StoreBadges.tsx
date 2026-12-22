import Image from "next/image";
import { appStoreUrl, googlePlayUrl } from "@/data/site";
import type { StoreLocation } from "@/data/store-locations";

export function StoreBadges({ location = "footer", locale = "en" }: { location?: StoreLocation; locale?: "en" | "nl" }) {
  const nl = locale === "nl";
  return <div className="store-badges" aria-label={nl ? "Beschikbaarheid van de mobiele app" : "Mobile app availability"}>
    <a className="app-store-badge" href={appStoreUrl} data-store-location={location} data-store="app-store">
      <Image src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" width={120} height={40} />
      <span>{nl ? "Alleen VK" : "UK only"}</span>
    </a>
    <a className="google-play-badge" href={googlePlayUrl} data-store-location={location}>
      <Image src="/brand/google-play-badge.png" alt={nl ? "Downloaden via Google Play" : "Get it on Google Play"} width={478} height={142} />
    </a>
  </div>;
}
