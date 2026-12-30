import Link from "next/link";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import { StoreBadges } from "@/components/StoreBadges";

export const metadata = pageMetadata("Motorcycle Ownership Guides", "Compare maintenance apps and spreadsheets, set MOT test reminders, check motorcycle history, shortlist parts and prepare for a garage visit.", "/guides");

export default function Guides() {
  return <main id="main-content" tabIndex={-1} className="legal-page guide-page">
    <header className="legal-hero"><p className="eyebrow">2Shocks / Rider guides</p><h1>Motorcycle maintenance guides</h1><p>Practical ways to keep your motorcycle’s records useful, from an MOT test to your next conversation with a garage.</p></header>
    <div className="legal-content">{guides.map(guide => <section key={guide.slug}><h2><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h2><p>{guide.description}</p><Link href={`/guides/${guide.slug}`}>Read the guide →</Link></section>)}<section><h2>A record you can build on</h2><p>2Shocks is available in the UK and the Netherlands on Google Play and the App Store. Start at no cost with one active motorcycle. An account and internet connection are required.</p><StoreBadges location="guide-index" /><p><Link href="/">Explore the 2Shocks app →</Link></p></section></div>
  </main>;
}
