import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Home, { metadata as ukMetadata } from "@/app/(uk)/page";
import NlHome, { metadata as nlMetadata } from "@/app/(nl)/nl/page";
import sitemap from "@/app/sitemap";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { nlLanding } from "@/data/nl";
import { homeSchema, nlHomeSchema } from "@/lib/seo";
import { siteUrl } from "@/data/site";

const navigation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/navigation", () => ({
  usePathname: () => navigation.pathname,
}));

afterEach(() => {
  cleanup();
  navigation.pathname = "/";
});

const forbiddenNl = [/\bRDW\b/i, /\bDVSA\b/i, /\bMOT\b/];

function collectText(value: unknown): string {
  return JSON.stringify(value);
}

function expectNoForbiddenNlCopy(text: string) {
  for (const pattern of forbiddenNl) {
    expect(text, `Forbidden token ${pattern} in NL copy`).not.toMatch(pattern);
  }
}

describe("Dutch /nl landing", () => {
  it("renders Dutch rider copy, the EU/NL kenteken plate and a UK switcher", () => {
    navigation.pathname = "/nl";
    render(
      <>
        <Header />
        <NlHome />
        <Footer />
      </>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/onderhoudsboekje/i);
    expect(screen.getAllByText(/kenteken/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText("18-MX-RB").length).toBeGreaterThan(0);
    expect(document.querySelector("[data-plate='nl']")).toHaveTextContent("18-MX-RB");
    expect(screen.getAllByText(/olie/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/filters/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/remblokken/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/kettingsets/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/banden/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Marktplaats/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Motoroccasion/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Openstaande terugroepacties/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Stationair geluidsniveau/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Euro-emissieklasse/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Vermogen \(kW\)/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/WAM-verzekeringsstatus/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/importstatus/i).length).toBeGreaterThan(0);

    const ukSwitch = screen.getAllByRole("link", { name: /UK/ }).find(link => link.getAttribute("href") === "/");
    expect(ukSwitch).toHaveAttribute("href", "/");
    expect(ukSwitch).toHaveAttribute("hrefLang", "en-GB");
    expect(screen.getAllByRole("link", { name: /NL/ }).some(link => link.getAttribute("aria-current") === "page")).toBe(true);
    expect(document.body.textContent).toMatch(/app-interface is momenteel in het Engels/i);
    expect(screen.queryByText(/Alleen VK|alleen VK|UK only/i)).not.toBeInTheDocument();
  });

  it("keeps RDW, DVSA and MOT out of /nl copy, metadata and structured data", () => {
    navigation.pathname = "/nl";
    const { container } = render(
      <>
        <Header />
        <NlHome />
        <Footer />
      </>,
    );

    expectNoForbiddenNlCopy(container.textContent ?? "");
    expectNoForbiddenNlCopy(collectText(nlMetadata));
    expectNoForbiddenNlCopy(collectText(nlHomeSchema));
    expectNoForbiddenNlCopy(collectText(nlLanding));
    expect(container.querySelector("[alt*='MOT'], [alt*='RDW'], [alt*='DVSA']")).toBeNull();
  });
});

describe("UK landing market switcher", () => {
  it("adds a UK | NL switcher that links to /nl without changing UK copy", () => {
    navigation.pathname = "/";
    render(
      <>
        <Header />
        <Home />
        <Footer />
      </>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Your motorbike’s service book,");
    expect(screen.getByText("2Shocks is a motorbike maintenance app for UK riders.", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("AB12 XYZ")).toBeInTheDocument();

    const nlSwitch = screen.getAllByRole("link", { name: /NL/ }).find(link => link.getAttribute("href") === "/nl");
    expect(nlSwitch).toHaveAttribute("href", "/nl");
    expect(nlSwitch).toHaveAttribute("hrefLang", "nl-NL");
    expect(screen.getAllByRole("link", { name: /UK/ }).some(link => link.getAttribute("aria-current") === "page")).toBe(true);
    expect(screen.getAllByRole("group", { name: "Market" }).length).toBeGreaterThan(0);
  });
});

describe("hreflang and localized metadata", () => {
  it("declares bidirectional language alternates on the UK homepage", () => {
    expect(ukMetadata.alternates?.canonical).toBe(`${siteUrl}/`);
    expect(ukMetadata.alternates?.languages).toMatchObject({
      "en-GB": `${siteUrl}/`,
      "nl-NL": `${siteUrl}/nl`,
      "x-default": `${siteUrl}/`,
    });
    expect(ukMetadata.openGraph?.locale).toBe("en_GB");
    expect(homeSchema["@graph"].some(node => node.inLanguage === "en-GB")).toBe(true);
  });

  it("declares Dutch metadata, Open Graph locale and hreflang on /nl", () => {
    expect(JSON.stringify(nlMetadata.title)).toMatch(/onderhoud|motor/i);
    expect(nlMetadata.description?.length).toBeGreaterThan(50);
    expect(nlMetadata.alternates?.canonical).toBe(`${siteUrl}/nl`);
    expect(nlMetadata.alternates?.languages).toMatchObject({
      "en-GB": `${siteUrl}/`,
      "nl-NL": `${siteUrl}/nl`,
      "x-default": `${siteUrl}/`,
    });
    expect(nlMetadata.openGraph?.locale).toBe("nl_NL");
    expect(nlHomeSchema["@graph"].some(node => node.inLanguage === "nl-NL")).toBe(true);
  });

  it("lists /nl in the sitemap with language alternates", () => {
    const entries = sitemap();
    const nl = entries.find(entry => entry.url === `${siteUrl}/nl`);
    const uk = entries.find(entry => entry.url === `${siteUrl}/`);
    expect(nl).toBeTruthy();
    expect(uk?.alternates?.languages).toMatchObject({
      "en-GB": `${siteUrl}/`,
      "nl-NL": `${siteUrl}/nl`,
      "x-default": `${siteUrl}/`,
    });
    expect(nl?.alternates?.languages).toMatchObject({
      "en-GB": `${siteUrl}/`,
      "nl-NL": `${siteUrl}/nl`,
      "x-default": `${siteUrl}/`,
    });
  });
});
