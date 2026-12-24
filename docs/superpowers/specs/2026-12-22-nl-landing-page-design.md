# Stage 3 — Dutch `/nl` landing page

Date: 2026-12-22  
Status: approved for implementation  
Scope: preview PR only. Production deployment settings stay unchanged.

## Goal

Add a Dutch (`nl-NL`) marketing landing at `/nl` that looks native to the existing 2Shocks site. Reuse the current visual system, components, sections and layout. Adapt copy, the registration plate, feature highlights and SEO for Dutch motorcycle riders. Leave `/`, `/privacy`, `/terms` and the other UK routes visually and functionally intact, apart from the shared `UK | NL` switcher and bidirectional `hreflang`.

Canonical host remains the production origin already used by the site: `https://www.2shocks.com`.

## Routing

| Path | Language | Role |
| --- | --- | --- |
| `/` | `en-GB` | Existing UK landing. Copy, sections and screens stay as they are. |
| `/nl` | `nl-NL` | New Dutch landing. Same section structure as `/`. |

Implementation:

- `app/nl/page.tsx` renders the Dutch landing from a localized copy/data module (`data/nl.ts`).
- Shared chrome (`Header`, `Footer`, store badges, hero screens, phone showcase, FAQ) accepts a market/locale so `/nl` can swap strings without forking the layout.
- `/nl` uses a nested layout that sets Dutch language semantics. Prefer a route-group root layout so `<html lang="nl">` is emitted for `/nl`. If a shared root `<html lang="en-GB">` is kept, the `/nl` page root must still carry `lang="nl"`.
- UK routes keep their current paths and English copy.

## Market switcher

A compact `UK | NL` control sits in the navbar (desktop and mobile) and in the footer.

- `UK` links to `/` with `hrefLang="en-GB"`.
- `NL` links to `/nl` with `hrefLang="nl-NL"`.
- The active market uses `aria-current="page"` and a visible current state.
- The control has an accessible name, for example `aria-label="Market"` on UK pages and `aria-label="Markt"` on `/nl`.
- Switching markets does not change UK page copy.

## Dutch positioning (`nl-NL`)

Write natural, biker-friendly Dutch. Do not translate the UK page line by line.

Hero and core hook:

- Enter a Dutch **kenteken** (example `18-MX-RB`) on a yellow plate with the EU/NL blue strip (`#003399`).
- Instant **exact-fit parts**: olie, filters, remblokken, kettingsets, banden.
- **Digitaal onderhoudsboekje** that builds a verifiable service history for resale on Marktplaats and Motoroccasion.

`/nl` replaces UK MOT / DVSA record copy with official Dutch vehicle-record highlights:

- Openstaande terugroepacties
- Stationair geluidsniveau (dB bij tpm) and Euro-emissieklasse (EU milieuzones and Tirol 95 dB touring rules)
- Vermogen (kW) and vermogen/gewicht (A1 / A2 / A rijbewijs check)
- WAM-verzekeringsstatus and importstatus

`/nl` must contain zero `MOT`, `DVSA` or `APK` marketing copy. Dutch motorcycles have no APK/MOT equivalent in this product story. UK rider-guide links that are MOT-specific stay off `/nl`.

Honesty constraints that already apply to the UK site still apply: coverage varies by motorcycle; parts suggestions are guidance; garage enquiries are not bookings; the iPhone App Store listing remains UK-only.

## CC0 legal compliance

Dutch open vehicle data is reused under Creative Commons Zero. The published bijsluiter forbids stating that the data comes from the vehicle authority and forbids using its logo or house style.

On `/nl`, and in any metadata, structured data, alt text or new copy added by this change:

- Never use the string `RDW`.
- Never use that authority’s branding.
- Use neutral Dutch wording such as “officiële Nederlandse voertuigdata” or “voertuigrecord”.

## SEO, `hreflang` and sitemap

Both `/` and `/nl` export Next.js `Metadata` with:

- Canonical URLs: `https://www.2shocks.com/` and `https://www.2shocks.com/nl`
- Bidirectional `alternates.languages`: `en-GB` → `/`, `nl-NL` → `/nl`, `x-default` → `/`
- Localized title, description, Open Graph and Twitter card
- `/nl` Open Graph locale `nl_NL`
- `/nl` JSON-LD with `inLanguage: "nl-NL"`

`app/sitemap.ts` includes `/nl` and, where the sitemap format supports it, `hreflang` alternates for the UK and NL landings.

`scripts/check-seo.mjs` is extended so the static export verifies `/nl` SEO, language alternates, and the absence of `RDW` on `/nl`.

## Out of scope

- Redesign of `2shocks.com`, `DESIGN.md`, fonts, colours, icons or the UK `/` layout
- Dutch translations of privacy, terms, guides or other legal pages
- Production domain, DNS, Vercel project or deployment-setting changes
- Claiming App Store availability outside the UK

## Verification

Vitest covers:

- `/nl` Dutch content, `18-MX-RB` EU/NL plate, and a `UK | NL` switcher linking to `/`
- Zero `RDW`, `DVSA` or `MOT` in `/nl` rendered copy and metadata
- `UK | NL` on `/` linking to `/nl` without altering UK content
- SEO metadata and `hreflang` (`en-GB`, `nl-NL`, `x-default`) on `/` and `/nl`

Required commands: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:seo`.
