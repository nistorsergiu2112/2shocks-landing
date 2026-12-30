import Link from "next/link";
import type { Guide } from "@/data/guides";
import { siteUrl } from "@/data/site";
import { formatEditorialDate } from "@/data/editorial";
import { StoreBadges } from "@/components/StoreBadges";
import { Enquiry } from "@/components/Enquiry";
import { PartsEstimate } from "@/components/PartsEstimate";

export function RiderGuide({ guide, guides, nl = false }: { guide: Guide; guides: Guide[]; nl?: boolean }) {
  const { slug } = guide;
  const base = nl ? "/nl/gidsen" : "/guides";
  const home = nl ? "/nl" : "/";
  const url = `${siteUrl}${base}/${slug}`;
  const publisher = { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "2Shocks", url: `${siteUrl}/` };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: guide.title,
    description: guide.description,
    inLanguage: nl ? "nl-NL" : "en-GB",
    author: publisher,
    publisher,
    dateModified: guide.updatedAt,
    citation: guide.source?.url,
    articleSection: guide.sections.map(section => section.title),
  };
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "2Shocks", item: `${siteUrl}${home}` },
    ...(nl ? [] : [{ "@type": "ListItem", position: 2, name: "Rider guides", item: `${siteUrl}/guides` }]),
    { "@type": "ListItem", position: nl ? 2 : 3, name: guide.title, item: `${siteUrl}${base}/${slug}` },
  ] };
  return <main id="main-content" tabIndex={-1} className="legal-page guide-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, article]).replace(/</g, "\\u003c") }} />
    <header className="legal-hero"><nav aria-label={nl ? "Kruimelpad" : "Breadcrumb"}><Link href={home}>2Shocks</Link><span aria-hidden="true"> / </span><Link href={nl ? "/nl#gidsen" : "/guides"}>{nl ? "Motorgidsen" : "Rider guides"}</Link></nav><h1>{guide.title}</h1><p>{guide.description}</p><p className="guide-byline">{"2Shocks · "}{nl ? "Bijgewerkt" : "Updated"} <time dateTime={guide.updatedAt}>{formatEditorialDate(guide.updatedAt, nl ? "nl-NL" : "en-GB")}</time></p></header>
    <article className="legal-content">
      {guide.enquiry && <Enquiry nl={nl} />}
      {slug === "motorcycle-parts-cost" && <PartsEstimate />}
      {guide.source && <p><a href={guide.source.url}>{guide.source.label}</a></p>}
      {guide.download && <p><a href={guide.download.url} download>{guide.download.label}</a></p>}
      {guide.sections.map(section => <section key={section.title}>
      <h2>{section.title}</h2>
      {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      {section.checklist && <ul>{section.checklist.map(item => <li key={item}>{item}</li>)}</ul>}
      {section.table && <>
        {section.table.headers.length > 2 && <p className="guide-table-hint">On a small screen, scroll the table sideways.</p>}
        <div className="guide-table-scroll" role="region" aria-label={section.table.caption} tabIndex={0}>
          <table className="guide-table" data-columns={section.table.headers.length}>
            <caption>{section.table.caption}</caption>
            <thead><tr>{section.table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
            <tbody>{section.table.rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell || "\u00a0"}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </>}
      {section.links?.map(link => <p key={link.href}><Link href={link.href}>{link.label} →</Link></p>)}
    </section>)}
      <section className="guide-download">
        <h2>{nl ? "Het onderhoudsboekje van je motor, op je telefoon." : "Your motorbike’s service book, on your phone."}</h2>
        <p>{nl ? "Houd voor één actieve motor zonder te betalen je onderhoud, kilometerstanden en plannen bij." : "Start at no cost with one active motorcycle. Keep your service history, available MOT test records, mileage and maintenance plans together."}</p>
        <StoreBadges location="guide" locale={nl ? "nl" : "en"} />
        <p>{nl ? "Je hebt een account en internet nodig. Beschikbare gegevens verschillen per motor." : "An account and internet connection are required. Coverage varies by motorcycle."}</p>
      </section>
      <section><h2>{nl ? "Verder lezen" : "Keep exploring"}</h2>
        {guides.filter(item => item.slug !== slug).map(item => <p key={item.slug}><Link href={`${base}/${item.slug}`}>{item.title} →</Link></p>)}
        <p><Link href={home}>{nl ? "Bekijk de 2Shocks-app" : "Explore the 2Shocks motorcycle app"} →</Link></p>
      </section>
    </article>
  </main>;
}
