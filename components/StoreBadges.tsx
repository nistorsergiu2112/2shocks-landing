import Image from "next/image";
import { appStoreUrl, googlePlayUrl } from "@/data/site";
import type { StoreLocation } from "@/data/store-locations";

export function StoreBadges({ location = "footer" }: { location?: StoreLocation }) {
  return <div className="store-badges" aria-label="Mobile app availability">
    <a className="app-store-badge" href={appStoreUrl}>
      <Image src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" width={120} height={40} />
      <span>UK only</span>
    </a>
    <a className="google-play-badge" href={googlePlayUrl} data-store-location={location}>
      <Image src="/brand/google-play-badge.png" alt="Get it on Google Play" width={478} height={142} />
    </a>
  </div>;
}
