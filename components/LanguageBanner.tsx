"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { trackMarketEvent } from "@/lib/analytics";

const dismissedKey = "2shocks:market-banner-dismissed";
const choiceKey = "2shocks:market-choice";
const bannerEvent = "2shocks:market-banner-change";

function languages() {
  return window.navigator.languages?.length ? [...window.navigator.languages] : [window.navigator.language];
}

function alreadySettled() {
  try {
    return localStorage.getItem(dismissedKey) === "true" || Boolean(localStorage.getItem(choiceKey));
  } catch {
    return false;
  }
}

function persist(choice?: "uk" | "nl") {
  try {
    localStorage.setItem(dismissedKey, "true");
    if (choice) localStorage.setItem(choiceKey, choice);
  } catch {
    // Banner dismissal still applies for this page view.
  }
  window.dispatchEvent(new Event(bannerEvent));
}

function bannerKind(pathname: string) {
  if (typeof window === "undefined" || alreadySettled()) return null;
  const langs = languages().map(value => value.toLowerCase());
  if (pathname === "/" && langs.some(value => value === "nl" || value.startsWith("nl-"))) return "nl";
  if ((pathname === "/nl" || pathname.startsWith("/nl/")) && langs.some(value => value === "en-gb")) return "uk";
  return null;
}

function subscribe(callback: () => void) {
  window.addEventListener(bannerEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(bannerEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

export function LanguageBanner() {
  const pathname = usePathname() || "/";
  const kind = useSyncExternalStore(subscribe, () => bannerKind(pathname), () => null);

  useEffect(() => {
    document.body.classList.toggle("has-market-banner", Boolean(kind));
    return () => document.body.classList.remove("has-market-banner");
  }, [kind]);

  if (!kind) return null;

  if (kind === "nl") {
    return (
      <div className="market-banner" role="region" aria-label="Language suggestion">
        <p>Rij je in Nederland? Bekijk 2Shocks NL</p>
        <Link
          href="/nl"
          hrefLang="nl-NL"
          onClick={() => {
            persist("nl");
            trackMarketEvent("language_banner_click", { market: "nl", destination: "/nl" });
          }}
        >
          Ga naar NL
        </Link>
        <button type="button" aria-label="Dismiss language suggestion" onClick={() => persist()}>×</button>
      </div>
    );
  }

  return (
    <div className="market-banner" role="region" aria-label="Language suggestion">
      <p>Riding in the UK? View 2Shocks UK</p>
      <Link
        href="/"
        hrefLang="en-GB"
        onClick={() => {
          persist("uk");
          trackMarketEvent("language_banner_click", { market: "uk", destination: "/" });
        }}
      >
        Go to UK
      </Link>
      <button type="button" aria-label="Dismiss language suggestion" onClick={() => persist()}>×</button>
    </div>
  );
}
