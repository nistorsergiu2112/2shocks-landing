import Link from "next/link";
import { guides } from "@/data/guides";
import { pageMetadata } from "@/lib/seo";
import { StoreBadges } from "@/components/StoreBadges";

export const metadata = pageMetadata("Motorcycle maintenance guides and tools", "Download a service log, check a used bike’s paperwork, calculate oil and filter costs or draft a motorcycle garage enquiry.", "/guides");

const topics = [
  { title: "Check a bike before buying", slugs: ["used-motorcycle-service-records", "motorcycle-mot-history"] },
  { title: "Keep a service book", slugs: ["motorcycle-service-history", "motorcycle-maintenance-app", "motorcycle-mot-reminders"] },
  { title: "Prepare for a garage visit", slugs: ["motorcycle-service-plan", "motorcycle-parts-by-registration", "motorcycle-parts-cost", "motorcycle-service-quote"] },
];

export default function Guides() {
  return <main id="main-content" tabIndex={-1} className="legal-page guide-page">
    <header className="legal-hero">
      <p className="eyebrow">2Shocks / Rider guides</p>
      <h1>Motorcycle maintenance guides and tools</h1>
      <p>Start with the paperwork, record the work you’ve done or prepare a question for the garage. You can use these tools without an account.</p>
    </header>
    <div className="legal-content">
      {topics.map(({ title, slugs }) => <section key={title}>
        <h2>{title}</h2>
        {slugs.map(slug => {
          const guide = guides.find(item => item.slug === slug);
          if (!guide) throw new Error("Missing guide " + slug);
          return <div key={slug}>
            <h3><Link href={`/guides/${slug}`}>{guide.title} →</Link></h3>
            <p>{guide.description}</p>
          </div>;
        })}
      </section>)}
      <section>
        <h2>A record you can build on</h2>
        <p>2Shocks is available in the UK and the Netherlands on Google Play and the App Store. Start at no cost with one active motorcycle. An account and internet connection are required for the app.</p>
        <StoreBadges location="guide-index" />
        <p><Link href="/">Explore the 2Shocks app →</Link></p>
      </section>
    </div>
  </main>;
}
