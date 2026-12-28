# Netherlands release review

This is a release working record, not legal approval. The Dutch website branch
is a pre-launch preview without Dutch downloads or a confirmed Plus price.
Restore download links and update the status only after verifying both stores. The mobile and backend changes are merged;
the backend boundary correction is deployed.

## Follow-up after the store submissions

- Google Play reported the UK update published on 27 December. Android 21
  and iOS 22 predate the four mobile fixes. Do not rely on either build for
  Dutch launch testing.
- Railway reported success for backend 9f36d95. Neon production recorded
  20261227230000_exact_kilometre_readings as finished and all three integer
  columns exist. Existing readings were not backfilled.
- Production builds Android 22 and iOS 23 were requested from 2269298.
  Test a fresh 1,000 km entry after reopening the bike, plan and record,
  coastal searches including Vlissingen, Dutch service history and Back
  navigation. Confirm actual search results on production. Verify the
  published support credit for CBS and Kadaster before Dutch distribution.

## Verified on 26–27 December 2026

- Apple identifies 2 SHOCKS LTD as a trader for the app. The live app is
  available in the United Kingdom only. Its approved monthly subscription is
  enabled for all territories, but the Netherlands starting price is €4.99.
  A proposed Netherlands-only decrease to €4.79 was prepared, not confirmed.
- Google Play production targets the United Kingdom only; the monthly Plus
  base plan lists €4.79 for the Netherlands. The organisation's trader status
  has not been declared. Google asks for consent to publish company details
  and certification that services comply with local law; each app also needs
  its own trader status and a terms link where applicable.
- Play also flags a fine-location permission declaration, with an account
  deadline of 28 January 2027. The app requests foreground location on the
  garage-search screen, using balanced accuracy and a last-known fallback;
  it does not establish a need for persistent precise access. Google's
  minimum-scope guidance specifically discusses nearby search and coarse or
  transactional location: https://support.google.com/googleplay/android-developer/answer/17033915
  Assess the permitted approach and test the resulting location flow before
  declaring or changing permissions. Do not invent a justification.
- Google Cloud project `shocks-garage-discovery` reports a full pay-as-you-go
  account. Verify separately that the production Places key belongs to this
  project and that garage search succeeds.
- Railway's production API lists `GOOGLE_PLACES_API_KEY` but does not list
  `RDW_APP_TOKEN`. The application code permits requests without the latter;
  Socrata documents lower shared-IP throttling limits without an app token:
  https://dev.socrata.com/docs/app-tokens. Confirm production lookup volume,
  token configuration and monitoring before relying on Dutch lookups.
- Neon production records 32 completed Prisma migrations, including the two
  country-code migrations and the rider-mileage migration. This does not
  establish successful production lookup, purchase or deletion flows.
- RevenueCat's default monthly offering maps both the Apple monthly product
  and the Play `rider_plus:monthly` product. End-to-end store purchases,
  restores, expiry and backend entitlement synchronisation remain unverified.
- The mobile release source enables the in-app deletion request and status
  flow for the exact production API, Clerk and authentication configuration
  in the production EAS profile. The October legal pre-review's email-only
  observation describes an earlier build. Configuration and source do not
  establish that requests, provider erasure or completion notices work in
  production; verify those with disposable data and provider records.
- Production-profile candidate builds were started as Android version code 21
  (`f89a59c0-1274-4695-963b-9e3f3fca3c07`) and iOS build 22
  (`aac98661-dc4e-4f90-9a4a-90b7837dc04c`), both version 1.1.0. They were
  uploaded from the staged mobile release worktree while Git signing was
  awaiting the owner's key; EAS therefore labels them with the prior commit.
  An EAS archive inspection matched the staged version, flag, boundary and
  paywall source. Verify completed artifacts and do not submit an unverified
  binary. Non-interactive Apple account authentication was unavailable for
  provisioning-profile validation; EAS used the existing distribution
  certificate and profile, and the subsequent upload succeeded.
- The iOS build finished. Inspection of the IPA confirms version 1.1.0 (22),
  the production API, a compiled `isNlEnabled()` returning true, the new
  renewal wording and all revised boundary coordinate values. EAS upload
  submission `f1638597-2914-485f-b2d2-beab0b9b9c00` reports FINISHED; Apple
  processing succeeded and its internal state is READY_FOR_BETA_TESTING.
  Assignment to a TestFlight group is not yet confirmed.
- App Store Connect shows iOS 1.1.0 build 22 as Waiting for Review, submitted
  27 December 2026, with English and Dutch descriptions and release notes.
  Manual release is selected. The owner confirmed the existing review account
  is dedicated and its sign-in has been verified; the remaining production
  flows and first-time Apple sign-in still require testing.
- A direct public vehicle-data lookup for the provided `97-MT-NR` returned a
  BMW R 1300 GS classified as a motorcycle. This does not verify the app's
  authenticated production lookup or matching behaviour.
- Android version 1.1.0 (21) finished. Its Hermes bytecode returns true from
  `isNlEnabled`, and its JS bundle contains the production API address and the
  subscription renewal wording. `jarsigner -verify` reports the archive is
  verified, with self-signed-certificate and archive-order warnings; this does
  not establish successful device testing. Google Play accepted the bundle and
  version 21 (1.1.0), with English and Dutch release notes, is in review.
  Play warns there is no deobfuscation file. The owner chose automatic
  publishing, so a full rollout to the currently targeted UK may follow
  approval. English and Dutch listing text is saved as a separate draft.
- Backend PR #6 was merged as `4a23ca9b` and deployed as Railway deployment
  `f4fdbf45-5a38-491e-addc-5f61f33e842f`. A Railway verifier received HTTP
  200 from the production health endpoint; this does not verify an
  authenticated garage search. Mobile PR #5 was merged as `a931b4a`.
- The mobile typecheck, lint and 159 tests pass; the backend boundary suite
  passes 42 tests and the backend build includes the revised boundary. The
  website's 31 unit tests, build and SEO checks pass. After correcting badge
  selectors and a duplicate analytics event, the complete website browser
  suite passed: 75 passed, three skipped across desktop and mobile layouts.

## Open before Netherlands launch

1. On 28 December 2026 the co-founder confirmed ongoing development and
   operation of 2Shocks from Romania, where the co-founder normally lives.
   No paid appointment is planned. Assess the stable Romanian activity and
   its relationship to each processing operation under Article 3(1). Record
   the evidence and obtain a qualified review before relying on this basis.
   For activities covered only by Article 3(2), assess Article 27 separately.
   If a mandate is required, arrange it in writing and publish the appointed
   contact before commencing the affected processing. See EDPB pp. 5–7:
   https://www.edpb.europa.eu/system/files/documents/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf
2. Obtain qualified review of the Dutch consumer and privacy notices and the
   actual store checkout/receipt, including cancellation, withdrawal and
   immediate-performance requirements. Verify provider agreements,
   international transfers, retention and deletion operations; publishing
   optimistic copy cannot settle those facts. The prior detailed audit is
   `docs/TERMS-REVIEW-2026-10-26.md` and `docs/LEGAL-PRE-REVIEW-2026-10-20.md`.
3. After the above is resolved, complete the Play trader declaration and
   app-specific requirements with accurate contact details and certification.
4. Validate a signed candidate on iOS and Android: first-time Apple sign-in,
   Dutch registration, a real open recall and export warning, UK saved mileage,
   service plans in km, the same registration in both countries, garage
   searches, purchases/restores and notification and deletion paths. Do not
   use a real rider account or a live paid purchase as a disposable test.
5. Test the deployed backend's matching Netherlands boundary end to end.
   Enable the Netherlands in each store only in coordination with the approved
   NL-capable build, since doing so now would expose the UK-only live build.
   Verify Apple price and store listings, and release the landing page when
   availability and the legal checks are complete.

No audit or automated test can guarantee the absence of legal gaps. Do not
mark this record complete without current evidence for each item.
