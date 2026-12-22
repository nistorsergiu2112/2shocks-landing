"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function MarketSwitcher({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname() || "/";
  const nl = pathname === "/nl" || pathname.startsWith("/nl/");
  return (
    <div className={compact ? "market-switch market-switch-compact" : "market-switch"} role="group" aria-label={nl ? "Markt" : "Market"}>
      <Link href="/" hrefLang="en-GB" aria-current={nl ? undefined : "page"}>UK</Link>
      <span aria-hidden="true">|</span>
      <Link href="/nl" hrefLang="nl-NL" aria-current={nl ? "page" : undefined}>NL</Link>
    </div>
  );
}
