import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Home from "@/app/(uk)/page";
import NlHome from "@/app/(nl)/nl/page";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageBanner } from "@/components/LanguageBanner";
import { StoreBadges } from "@/components/StoreBadges";
import { nlLanding } from "@/data/nl";
import { trackMarketEvent } from "@/lib/analytics";

const navigation = vi.hoisted(() => ({ pathname: "/" }));
const analytics = vi.hoisted(() => ({ track: vi.fn() }));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));
vi.mock("@vercel/analytics", () => ({ track: analytics.track }));

beforeEach(() => {
  localStorage.clear();
  analytics.track.mockReset();
  Object.defineProperty(window.navigator, "languages", { configurable: true, value: ["en-GB"] });
});

afterEach(() => {
  cleanup();
  navigation.pathname = "/";
});

describe("country switcher pill", () => {
  it("renders a high-contrast UK and NL pill with real market links", () => {
    navigation.pathname = "/";
    render(<Header />);
    const uk = screen.getAllByRole("link", { name: /UK/ }).find(link => link.getAttribute("href") === "/");
    const nl = screen.getAllByRole("link", { name: /NL/ }).find(link => link.getAttribute("href") === "/nl");
    expect(uk).toHaveAttribute("aria-current", "page");
    expect(nl).not.toHaveAttribute("aria-current");
    expect(uk?.textContent).toMatch(/🇬🇧/);
    expect(nl?.textContent).toMatch(/🇳🇱/);
    expect(document.querySelector(".market-pill")).toBeTruthy();
  });

  it("keeps the flag pill in the mobile top bar outside the hamburger menu", () => {
    navigation.pathname = "/";
    render(<Header />);
    const topBarPill = document.querySelector(".header-inner > .market-pill, .header-actions .market-pill");
    expect(topBarPill).toBeTruthy();
    expect(document.querySelector(".mobile-nav .market-pill")).toBeNull();
  });

  it("repeats the switcher in the footer with country names and a momentum line", () => {
    navigation.pathname = "/";
    const { rerender } = render(<Footer />);
    expect(screen.getByRole("link", { name: /United Kingdom/ })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /Nederland/ })).toHaveAttribute("href", "/nl");
    expect(screen.getByText("UK and Netherlands · See your store for availability.")).toBeInTheDocument();

    navigation.pathname = "/nl";
    rerender(<Footer />);
    expect(screen.getByText("Nederland en het VK · Bekijk de beschikbaarheid in je store.")).toBeInTheDocument();
  });
});

describe("language banner", () => {
  it("offers the Dutch site on / when a browser language starts with nl", () => {
    navigation.pathname = "/";
    Object.defineProperty(window.navigator, "languages", { configurable: true, value: ["nl-NL", "en-GB"] });
    render(<LanguageBanner />);
    expect(screen.getByText("Rij je in Nederland? Bekijk 2Shocks NL")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ga naar NL" })).toHaveAttribute("href", "/nl");
    expect(screen.getByRole("button", { name: /dismiss|sluiten|×/i })).toBeInTheDocument();
  });

  it("offers the UK site on /nl when a browser language is en-GB", () => {
    navigation.pathname = "/nl";
    Object.defineProperty(window.navigator, "languages", { configurable: true, value: ["en-GB"] });
    render(<LanguageBanner />);
    expect(screen.getByText("Riding in the UK? View 2Shocks UK")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to UK" })).toHaveAttribute("href", "/");
  });

  it("does not auto-redirect and stays dismissed after localStorage persistence", () => {
    navigation.pathname = "/";
    Object.defineProperty(window.navigator, "languages", { configurable: true, value: ["nl"] });
    const { rerender } = render(<LanguageBanner />);
    fireEvent.click(screen.getByRole("button", { name: /dismiss|sluiten|×/i }));
    expect(screen.queryByText("Rij je in Nederland? Bekijk 2Shocks NL")).not.toBeInTheDocument();
    rerender(<LanguageBanner />);
    expect(screen.queryByText("Rij je in Nederland? Bekijk 2Shocks NL")).not.toBeInTheDocument();
    expect(localStorage.getItem("2shocks:market-banner-dismissed")).toBe("true");
  });
});

describe("hero availability and copy guardrails", () => {
  it("keeps local hero callouts and a non-clickable cross-market cue", () => {
    navigation.pathname = "/";
    const uk = render(<Home />);
    expect(screen.getByText("Built for UK motorbike riders")).toBeInTheDocument();
    const ukCue = screen.getByText("UK & Netherlands · Check your store for availability");
    expect(ukCue.closest("a")).toBeNull();
    uk.unmount();

    navigation.pathname = "/nl";
    render(<NlHome />);
    expect(screen.getByText("Voor Nederlandse motorrijders")).toBeInTheDocument();
    const nlCue = screen.getByText("De beschikbaarheid kan per store verschillen.");
    expect(nlCue.closest("a")).toBeNull();
    expect(screen.getByText(/bekijk onderdelensuggesties en houd je eigen onderhoudsgegevens/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Marktplaats/).length).toBeGreaterThan(0);
  });

  it("removes em dashes from Dutch copy and keeps RDW out of user-facing text", () => {
    expect(JSON.stringify(nlLanding)).not.toMatch(/—/);
    expect(JSON.stringify(nlLanding)).not.toMatch(/\bRDW\b/i);
    navigation.pathname = "/nl";
    const { container } = render(<><Header /><NlHome /><Footer /></>);
    expect(container.textContent).not.toMatch(/—/);
    expect(container.textContent).not.toMatch(/\bRDW\b/i);
  });

  it("shows Dutch store prices and downloads", () => {
    navigation.pathname = "/nl";
    render(<NlHome />);
    expect(screen.getByText(/€0/)).toBeInTheDocument();
    expect(screen.getByText("€4,79 per maand")).toBeInTheDocument();
    expect(screen.getByText("€4,99 per maand")).toBeInTheDocument();
    expect(document.querySelectorAll("[data-store-location]")).toHaveLength(8);
    expect(screen.queryByText(/€4\.79/)).not.toBeInTheDocument();
    expect(screen.queryByText(/£3\.99/)).not.toBeInTheDocument();
  });
});

describe("market analytics", () => {
  it("records store, switcher and banner events with market payloads", () => {
    trackMarketEvent("google_play_click", { page: "/", location: "hero", market: "uk" });
    trackMarketEvent("app_store_click", { page: "/nl", location: "hero", market: "nl" });
    trackMarketEvent("market_switch_click", { market: "nl", location: "header", from: "uk" });
    trackMarketEvent("language_banner_click", { market: "nl", destination: "/nl" });
    expect(analytics.track).toHaveBeenCalledWith("google_play_click", { page: "/", location: "hero", market: "uk" });
    expect(analytics.track).toHaveBeenCalledWith("app_store_click", { page: "/nl", location: "hero", market: "nl" });
    expect(analytics.track).toHaveBeenCalledWith("market_switch_click", { market: "nl", location: "header", from: "uk" });
    expect(analytics.track).toHaveBeenCalledWith("language_banner_click", { market: "nl", destination: "/nl" });
  });

  it("no-ops when analytics is unavailable", () => {
    analytics.track.mockImplementation(() => { throw new Error("blocked"); });
    expect(() => trackMarketEvent("market_switch_click", { market: "uk", location: "footer", from: "nl" })).not.toThrow();
  });

  it("marks App Store badges for measurement", () => {
    render(<StoreBadges location="hero" />);
    expect(screen.getByRole("link", { name: "Download on the App Store" })).toHaveAttribute("data-store-location", "hero");
    expect(screen.getByRole("link", { name: "Download on the App Store" })).toHaveAttribute("href", "https://apps.apple.com/app/2shocks-motorbike-maintenance/id6823775741");
  });
});
