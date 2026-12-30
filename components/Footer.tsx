"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreBadges } from "./StoreBadges";
import { Brand } from "./Brand";
import { MarketSwitcher } from "./MarketSwitcher";
import { contact, legalEntity } from "@/data/site";

export function Footer() {
  const pathname = usePathname() || "/";
  const nl = pathname === "/nl" || pathname.startsWith("/nl/");
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand"><Brand href={nl ? "/nl" : "/"} /><p>{nl ? <>Het onderhoudsboekje van je motor,<br />op je telefoon.</> : <>Your motorbike’s service book,<br />on your phone.</>}</p>
          <StoreBadges location="footer" locale={nl ? "nl" : "en"} />
          <MarketSwitcher variant="footer" location="footer" />
          <p className="market-momentum">{nl ? "Beschikbaar in Nederland en het Verenigd Koninkrijk." : "Available in the UK and the Netherlands."}</p>
          <div className="footer-socials" aria-label="Social profiles">
            <span className="social-placeholder" role="img" aria-label="X (unavailable)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z" /></svg></span>
            <a className="social-link social-link-facebook" href="https://www.facebook.com/profile.php?id=61596372124536" target="_blank" rel="noopener noreferrer" aria-label="2Shocks on Facebook (opens in a new tab)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.3A23 23 0 0 0 15 2c-2.8 0-4.7 1.7-4.7 4.9v2.6H7V13h3.3v9H14Z" /></svg></a>
            <a className="social-link" href="https://www.instagram.com/2shocksapp/" target="_blank" rel="noopener noreferrer" aria-label="2Shocks on Instagram (opens in a new tab)"><svg className="social-icon-instagram" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="instagram-flash" cx="17.5" cy="6.5" r="1" /></svg></a>
            <span className="social-caption">Follow us</span>
          </div>
        </div>
        <div className="footer-links">
          <div><span>{nl ? "Zeg hallo" : "Say hello"}</span><a className="footer-email" href={`mailto:${contact.email}`}>{contact.email}</a><p>{nl ? <>Vragen over 2Shocks?<br />Mail ons gerust.</> : <>Questions about 2Shocks?<br />We’re an email away.</>}</p></div>
          <div><span>{nl ? "De details" : "The details"}</span>{nl ? <Link href="/nl#gidsen">Motorgidsen</Link> : <Link href="/guides">Rider guides</Link>}<Link href="/privacy">{nl ? "Websiteprivacy" : "Website privacy"}</Link><Link href="/app-privacy">{nl ? "App-privacy" : "App privacy"}</Link><Link href="/terms">{nl ? "Voorwaarden site" : "Website terms"}</Link><Link href="/app-terms">{nl ? "App-voorwaarden" : "App terms"}</Link><Link href="/delete-account">{nl ? "Account wissen" : "Account deletion"}</Link><Link href="/support">Support</Link></div>
        </div>
      </div>
      <div className="footer-company"><div><strong>{legalEntity.name}</strong><span>{nl ? `Geregistreerd in Engeland & Wales · Nr. ${legalEntity.companyNumber}` : `Registered in England & Wales · No. ${legalEntity.companyNumber}`}</span></div><p><span>{nl ? "Statutaire zetel" : "Registered office"}</span>{legalEntity.registeredOffice}</p></div>
      <div className="footer-base"><span>© {new Date().getFullYear()} 2Shocks</span><span>{nl ? "Voor motorrijders in Nederland en het Verenigd Koninkrijk." : "For riders in the UK and the Netherlands."}</span></div>
    </footer>
  );
}
