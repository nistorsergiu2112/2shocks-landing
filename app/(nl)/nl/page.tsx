import { nlGuides } from "@/data/nl-guides";
import { StoreBadges } from "@/components/StoreBadges";
import { HeroScreens } from "@/components/HeroScreens";
import Link from "next/link";
import { nlHomeSchema, pageMetadata } from "@/lib/seo";
import { FAQ } from "@/components/FAQ";
import { BackToTop } from "@/components/BackToTop";
import { BoltMark } from "@/components/Brand";
import { PhoneShowcase } from "@/components/PhoneShowcase";
import { contact } from "@/data/site";
import { nlFeatures, nlHeroPhones, nlLanding, nlPlate } from "@/data/nl";
import s from "../../home.module.css";

export const metadata = pageMetadata(
  "Motoronderdelen op kenteken en onderhoudsboekje | 2Shocks",
  "Vind passende motoronderdelen op kenteken en houd je onderhoud digitaal bij. Download 2Shocks in Nederland en het Verenigd Koninkrijk voor Android of iPhone.",
  "/nl",
  true,
  "nl_NL",
);

export default function DutchHome() {
  return <main id="main-content" tabIndex={-1} className={s.home}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(nlHomeSchema).replace(/</g, "\\u003c") }} />
    <section className={s.hero}>
      <div className={s.heroInner}>
      <div className={s.heroCopy}>
      <p className={s.launch}><strong><i aria-hidden="true" />{nlLanding.launchPrimary}</strong><span>{nlLanding.launchSecondary}</span></p>
      <h1>Onderdelen op<br />kenteken.<br /><span>Digitaal logboek.</span></h1>
      <p className={s.lede}>{nlLanding.lede}</p>
      <div className={s.heroActions}><StoreBadges locale="nl" location="hero" /><a className={s.secondaryLink} href="#features">{nlLanding.explore} <span aria-hidden="true">↓</span></a></div>
      <p className={s.marketAvailability}>Beschikbaar in Nederland en het Verenigd Koninkrijk.</p>
      <p className={s.heroNote}><strong>{nlLanding.freeNote}</strong><span><a href="#plans">{nlLanding.comparePlans}</a></span></p>
      </div>
      <HeroScreens phones={nlHeroPhones} locale="nl" />
      </div>
    </section>

    <section id="how-it-works" className={`${s.section} ${s.intro}`}>
      <div className={s.sectionTop}><p className={s.kicker}>{nlLanding.howKicker}</p></div>
      <h2>{nlLanding.howTitle}<br /><span>{nlLanding.howTitleMuted}</span></h2>
      <p className={s.mobileIntro}>{nlLanding.mobileIntro}</p>
      <div className={`${s.steps} ${s.desktopDetail}`}>
        <article><div className={s.stepVisual}><span className={s.nlPlate} data-plate="nl" aria-label="Fictief kenteken"><span className={s.nlPlateStrip} aria-hidden="true">NL</span><span className={s.nlPlateValue}>{nlPlate}</span></span></div><span className={s.stepNumber}>{nlLanding.steps[0].number}</span><h3>{nlLanding.steps[0].title}</h3><p>{nlLanding.steps[0].body}</p></article>
        <article><div className={s.stepVisual}><div className={s.identity}><small>{nlLanding.recordLabel}</small><strong>Honda CBR1000RR</strong><span>{nlLanding.recordMeta}</span></div></div><span className={s.stepNumber}>{nlLanding.steps[1].number}</span><h3>{nlLanding.steps[1].title}</h3><p>{nlLanding.steps[1].body}</p></article>
        <article><div className={s.stepVisual}><div className={s.passportSymbol}><BoltMark compact={false} /><span>{nlLanding.nextService}<br /><strong>{nlLanding.nextServiceStrong}</strong></span></div></div><span className={s.stepNumber}>{nlLanding.steps[2].number}</span><h3>{nlLanding.steps[2].title}</h3><p>{nlLanding.steps[2].body}</p></article>
      </div>
    </section>

    <section id="features" className={`${s.section} ${s.explore}`}>
      <div className={s.sectionTop}><p className={s.kicker}>{nlLanding.featuresKicker}</p></div>
      <h2>{nlLanding.featuresTitle}<br /><span>{nlLanding.featuresTitleMuted}</span></h2>
      <div className={s.mobileFeatures} aria-label={nlLanding.mobileFeaturesLabel}>
        {nlLanding.mobileFeatures.map(([title, body]) => <details key={title}><summary>{title}</summary><p>{body}</p></details>)}
      </div>
      <div className={s.desktopDetail}>
      <PhoneShowcase
        features={nlFeatures}
        labels={["Voertuigrecord", "Onderhoudshistorie", "Jouw verzameling"]}
        compactLabels={["Record", "Historie", "Collectie"]}
        tabListLabel="Bekijk de app"
        previewLabel="Bekijk voorbeeld op ware grootte"
        locale="nl"
      />
      <p className={s.demoNote}>{nlLanding.demoNote}</p>
      <div className={s.facts}>
        {nlLanding.facts.map(([label, title, body]) => <article key={label}><span>{label}</span><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      </div>
    </section>

    <section id="parts-estimates" className={`${s.section} ${s.desktopDetail}`}>
      <p className={s.kicker}>{nlLanding.partsKicker}</p>
      <h2>{nlLanding.partsTitle}<br /><span>{nlLanding.partsTitleMuted}</span></h2>
      <p className={s.description}>{nlLanding.partsDescription}</p>
      <ul className={s.workshopBenefits}>
        {nlLanding.partsBenefits.map(([title, body]) => <li key={title}><strong>{title}</strong><span>{body}</span></li>)}
      </ul>
      <p className={s.coverageNote}>{nlLanding.coverageNote}</p>
    </section>

    <section className={`${s.section} ${s.matchingSection} ${s.desktopDetail}`} id="parts-matching">
      <div className={s.sectionTop}><p className={s.kicker}>{nlLanding.matchingKicker}</p></div>
      <h2>{nlLanding.matchingTitle}<br /><span>{nlLanding.matchingTitleMuted}</span></h2>
      <p className={s.description}>{nlLanding.matchingDescription}</p>
      <div className={s.matchingSteps}>
        {nlLanding.matchingSteps.map(([label, title, body]) => <article key={label}><span>{label}</span><h3>{title}</h3><p>{body}</p></article>)}
      </div>
      <p className={s.coverageNote}>{nlLanding.matchingNote}</p>
    </section>

    <section className={`${s.darkSection} ${s.desktopDetail}`}>
      <div className={s.darkInner}>
        <div className={s.sectionTop}><p className={s.kicker}>{nlLanding.plansGarageKicker}</p></div>
        <div className={s.partsLayout}>
          <div><h2>{nlLanding.plansGarageTitle}<br /><span>{nlLanding.plansGarageTitleMuted}</span></h2><p className={s.description}>{nlLanding.plansGarageDescription}</p><ul className={s.checkList}>{nlLanding.plansGarageChecks.map(item => <li key={item}>{item}</li>)}</ul><p className={s.caution}>{nlLanding.plansGarageCaution}</p></div>
          <div className={s.plan} aria-label="Illustratief voorbeeld van een onderhoudsplan">
            <div className={s.planHeader}><BoltMark /><span>{nlLanding.planExample}</span><span>HONDA</span></div>
            <h3>{nlLanding.planTitle}<br />{nlLanding.planTitleMuted}</h3>
            {nlLanding.planRows.map(([title, detail], index) => <div className={s.planRow} key={title}><span className={s.planIcon}>{String(index + 1).padStart(2, "0")}</span><div><strong>{title}</strong><small>{detail}</small></div></div>)}
            <p className={s.planFooter}>{nlLanding.planFooter}</p>
            <small className={s.illustration}>{nlLanding.planIllustration}</small>
          </div>
        </div>
      </div>
    </section>

    <section id="plans" className={`${s.section} ${s.plans}`}>
      <div className={s.sectionTop}><p className={s.kicker}>{nlLanding.plansKicker}</p></div>
      <h2>{nlLanding.plansTitle}<br /><span>{nlLanding.plansTitleMuted}</span></h2>
      <p className={s.description}>{nlLanding.plansDescription} <Link href="/app-privacy">{nlLanding.privacyLink}</Link></p>
      <div className={s.planOptions}>
        <article className={s.freePlan}><p className={s.kicker}>{nlLanding.freePlanKicker}</p><h3>{nlLanding.freePlanTitle}</h3><p className={s.price}>€0 <span>{nlLanding.freePlanPriceSuffix}</span></p><ul className={s.mobilePlanBenefits}>{nlLanding.freePlanMobile.map(item => <li key={item}>{item}</li>)}</ul><ul className={s.desktopDetail}>{nlLanding.freePlanDesktop.map(item => <li key={item}>{item}</li>)}</ul><StoreBadges locale="nl" location="free-plan" /></article>
        <article className={s.plusPlan}><p className={s.kicker}>{nlLanding.plusPlanKicker}</p><h3>{nlLanding.plusPlanTitle}</h3><div className={s.storePrices}>
          <p>Google Play <strong>€4,79 per maand</strong></p>
          <p>App Store <strong>€4,79 per maand</strong></p>
        </div><ul>{nlLanding.plusPlanItems.map(item => <li key={item}>{item}</li>)}</ul><StoreBadges locale="nl" location="plus-plan" /><p className={s.planNote}>{nlLanding.plusPlanNote} <Link href="/app-terms#subscriptions">{nlLanding.subscriptionLink}</Link>.</p></article>
      </div>
    </section>

    <section className={`${s.section} ${s.intro}`} id="gidsen">
      <p className={s.kicker}>Motorgidsen</p>
      <h2>Van de laatste beurt<br /><span>naar je volgende afspraak.</span></h2>
      <div className={`${s.facts} ${s.guideLinks}`}>
        {nlGuides.map(guide => <article key={guide.slug}><h3><Link href={`/nl/gidsen/${guide.slug}`}>{guide.title}</Link></h3><p>{guide.description}</p><Link className={s.inlineLink} href={`/nl/gidsen/${guide.slug}`}>Lees de gids <span aria-hidden="true">↗</span></Link></article>)}
      </div>
    </section>

    <section id="questions" className={`${s.section} ${s.faq}`}>
      <div><p className={s.kicker}>{nlLanding.faqKicker}</p><h2>{nlLanding.faqTitle}<br /><span>{nlLanding.faqTitleMuted}</span></h2><a className={s.inlineLink} href={`mailto:${contact.email}`}>{nlLanding.faqAsk} <span aria-hidden="true">↗</span></a></div>
      <FAQ questions={nlLanding.questions.map(question => [...question])} />
    </section>

    <section className={s.closing} id="launch">
      <div className={s.closingSymbol}><BoltMark compact={false} /></div><p className={s.kicker}>{nlLanding.closingKicker}</p><h2>{nlLanding.closingTitle}<br />{nlLanding.closingTitleMuted}</h2><p>{nlLanding.closingBody}<br />{nlLanding.closingBodyMuted}</p><StoreBadges locale="nl" location="closing" />

      <p className={s.launchHelp}>De zoekgrens voor garages is gebaseerd op CBS Gebiedsindelingen 2025 van CBS en Kadaster. 2Shocks heeft de gebieden samengevoegd, de kustgrens verruimd en de kaart vereenvoudigd en afgerond. <a href="https://creativecommons.org/licenses/by/4.0/deed.nl">CC BY 4.0</a> · <Link href="/support#nl-map">Bron en bewerkingen</Link></p>
      <p className={s.launchHelp}>2 SHOCKS LTD is geregistreerd in het Verenigd Koninkrijk. Ons team werkt vanuit het Verenigd Koninkrijk en Roemenië. We hebben geen aparte EU-vertegenwoordiger voor gegevensbescherming aangesteld. Mail voor privacyvragen naar <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      <p className={s.launchHelp}>{nlLanding.launchHelp}</p>
      <p className={s.launchFallback}>{nlLanding.launchFallback} <a href={`mailto:${contact.email}`}>{contact.email}</a>. <a href="/privacy">{nlLanding.privacyPolicy}</a></p>
    </section>
    <BackToTop label="Terug naar boven" />
  </main>;
}
