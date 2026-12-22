"use client";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { appStoreUrl, googlePlayUrl } from "@/data/site";
import { Brand } from "./Brand";
import { MarketSwitcher } from "./MarketSwitcher";

const ukLinks = [
  ["How it works", "/#how-it-works"],
  ["Features", "/#features"],
  ["Free & Plus", "/#plans"],
  ["Website privacy", "/privacy"],
  ["App privacy", "/app-privacy"],
  ["Website terms", "/terms"],
  ["App terms", "/app-terms"],
  ["Account deletion", "/delete-account"],
  ["Support", "/support"],
];

const nlLinks = [
  ["Hoe het werkt", "/nl#how-it-works"],
  ["Functies", "/nl#features"],
  ["Free & Plus", "/nl#plans"],
  ["Websiteprivacy", "/privacy"],
  ["App-privacy", "/app-privacy"],
  ["Websitevoorwaarden", "/terms"],
  ["App-voorwaarden", "/app-terms"],
  ["Account verwijderen", "/delete-account"],
  ["Ondersteuning", "/support"],
];

export function Header() {
  const menu = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname() || "/";
  const nl = pathname === "/nl" || pathname.startsWith("/nl/");
  const links = nl ? nlLinks : ukLinks;
  const home = nl ? "/nl" : "/";
  const sectionHrefs = nl ? ["/nl#how-it-works", "/nl#features", "/nl#plans", "/support"] : ["/#how-it-works", "/#features", "/#plans", "/support"];
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand href={home} />
        <nav className="desktop-nav" aria-label={nl ? "Hoofdnavigatie" : "Primary navigation"}>
          {links.filter(([, href]) => sectionHrefs.includes(href)).map(([label, href]) => <a href={href} key={href}>{label}</a>)}
          <MarketSwitcher />
          <a className="nav-contact" href={googlePlayUrl} data-store-location="header-desktop">{nl ? "Downloaden via Google Play" : "Get it on Google Play"}</a>
          <a className="nav-contact" href={appStoreUrl} data-store-location="header-desktop" data-store="app-store">{nl ? "App Store (alleen VK)" : "App Store (UK only)"}</a>
        </nav>
        <div className="header-actions">
          <MarketSwitcher />
          <details className="mobile-nav" ref={menu} onKeyDown={(event) => { if (event.key === "Escape" && menu.current) { menu.current.open = false; menu.current.querySelector("summary")?.focus(); } }}>
            <summary aria-label={nl ? "Navigatie openen" : "Open navigation"}><span /><span /></summary>
            <nav aria-label={nl ? "Mobiele navigatie" : "Mobile navigation"} onClick={() => { if (menu.current) menu.current.open = false; }}>
              {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
              <a href={googlePlayUrl} data-store-location="header-mobile">{nl ? "Downloaden via Google Play" : "Get it on Google Play"}</a>
              <a href={appStoreUrl} data-store-location="header-mobile" data-store="app-store">{nl ? "App Store (alleen VK)" : "App Store (UK only)"}</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
