"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackMarketEvent } from "@/lib/analytics";

export function MarketSwitcher({
  variant = "header",
  location = "header",
}: {
  variant?: "header" | "footer";
  location?: "header" | "footer";
}) {
  const pathname = usePathname() || "/";
  const nl = pathname === "/nl" || pathname.startsWith("/nl/");
  const from = nl ? "nl" : "uk";
  const footer = variant === "footer";
  return (
    <div
      className={footer ? "market-pill market-pill-footer" : "market-pill"}
      role="group"
      aria-label={nl ? "Markt" : "Market"}
    >
      <Link
        href="/"
        hrefLang="en-GB"
        aria-current={nl ? undefined : "page"}
        data-market-switch="uk"
        data-market-location={location}
        onClick={() => {
          try { localStorage.setItem("2shocks:market-choice", "uk"); localStorage.setItem("2shocks:market-banner-dismissed", "true"); } catch { /* Choice still applies for this visit. */ }
          trackMarketEvent("market_switch_click", { market: "uk", location, from });
        }}
      >
        {footer ? "United Kingdom" : "🇬🇧 UK"}
      </Link>
      <Link
        href="/nl"
        hrefLang="nl-NL"
        aria-current={nl ? "page" : undefined}
        data-market-switch="nl"
        data-market-location={location}
        onClick={() => {
          try { localStorage.setItem("2shocks:market-choice", "nl"); localStorage.setItem("2shocks:market-banner-dismissed", "true"); } catch { /* Choice still applies for this visit. */ }
          trackMarketEvent("market_switch_click", { market: "nl", location, from });
        }}
      >
        {footer ? "Nederland" : "🇳🇱 NL"}
      </Link>
    </div>
  );
}
