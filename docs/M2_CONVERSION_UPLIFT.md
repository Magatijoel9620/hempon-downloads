# M2 — Conversion uplift implementation notes

Date: 22 November 2026  
Scope: Phases 3–6 — catalogue, Android product pages, web application pages, and website-creation enquiry page.

## Phase 3 — Main catalogue
- Repositioned the hero around product discovery and practical user needs.
- Added accessible search and platform filters (All, Android, Web apps, Services).
- Added platform metadata to each product card so filters operate on explicit categories.
- Improved card hierarchy, action prominence, hover/focus treatment, and the website-services card placement.
- Added an empty-search state.

## Phase 4 — Android download pages
- Updated Farmora, Landlord Ledger and InvoiceEasy download CTA language.
- Added consistent official-release panels and Android installation steps.
- Kept each existing GitHub Releases `latest/download` APK URL unchanged.
- Added support and product-information pathways.
- Did not invent version numbers, release dates or file sizes; the linked GitHub release remains the source for any available metadata.
- InvoiceEasy is still presented as Android-only because no web application destination was present in the audited source.

## Phase 5 — Web application pages
- Refined FinAI and DevPilot primary app-access CTAs.
- Added capability labels to all five product-page hero previews based on the existing page content. These are visual summaries, not screenshots of the live products.
- Added browser-access and conditional PWA installation guidance.
- Kept the existing live app and portfolio destinations unchanged.

## Phase 6 — Website creation
- Added a three-step project-start explanation.
- Added a direct WhatsApp discussion CTA, a more prominent portfolio callout and a clearer project-start pathway.
- Improved enquiry-form heading and submission CTA.
- Preserved the existing form fields, validation requirements, WhatsApp recipient and client-side message preparation. No server-side form submission was introduced.

## Shared implementation
- Added `assets/css/conversion.css`, loaded after the M1 shared foundation.
- Extended `assets/js/shared.js` with progressive-enhancement catalogue search and filtering.
- Added `data-page` attributes to the seven primary pages for scoped styling.
- Added no framework, package dependency, backend service or external image dependency.

## Analytics
Existing PostHog initialization and custom event semantics are preserved. This milestone does not claim a completed download or installation based on a click. Expanded funnel instrumentation remains scheduled for the analytics phase.

## Verification boundaries
Static checks should confirm HTML structure, local links, duplicate IDs, CSS/JS syntax, preserved external destinations, and unchanged form behavior. Real browser/device rendering, external URL availability, APK download completion, PWA install eligibility and live PostHog behavior must be smoke-tested in the user's browser/deployment environment.
