import { track } from "@vercel/analytics";

const preferenceKey = "2shocks:website-statistics-disabled";

export type Market = "uk" | "nl";

export function currentMarket(pathname = typeof window === "undefined" ? "/" : window.location.pathname): Market {
  return pathname === "/nl" || pathname.startsWith("/nl/") ? "nl" : "uk";
}

function statisticsDisabled() {
  try {
    return window.localStorage.getItem(preferenceKey) === "true";
  } catch {
    return false;
  }
}

export function trackMarketEvent(name: string, data: Record<string, string>) {
  if (typeof window === "undefined" || statisticsDisabled()) return;
  try {
    track(name, data);
  } catch {
    // Store and market links must still work if analytics is blocked.
  }
  const scope = window as unknown as {
    va?: (type: string, value: unknown) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  };
  try {
    scope.va?.("event", { name, data });
    scope.gtag?.("event", name, data);
    scope.dataLayer?.push({ event: name, ...data });
  } catch {
    // Optional analytics bridges must never block navigation.
  }
}
