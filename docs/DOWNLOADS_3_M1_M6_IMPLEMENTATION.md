# Hempon Downloads 3.0 — M1–M6 Implementation Notes

## Design direction
Evolved dark/glass Hempon identity with a product-studio finish. The existing floating glass navigation remains; lime/mint is introduced as a stronger accent while each product keeps its existing identity colour.

## M1 — Visual foundation
- Added `assets/css/downloads-3.css`, loaded after the existing shared, conversion, navigation and optimisation stylesheets.
- Added shared surface, border, typography, focus, motion and button tokens.
- Retained the static HTML/CSS/JS architecture and no new runtime dependencies.

## M2 — Catalogue
- Added a compact catalogue overview and truthful collection counts (five software products, three Android apps, two web apps).
- Improved search/filter container, active filter state, card hierarchy, mobile catalogue layout and live result count.
- Preserved all card routes, app access links, portfolio links and service CTA.

## M3 — Product pages
- Added breadcrumbs to product and web-app detail pages.
- Added related-product navigation to all five app pages.
- Kept app-specific descriptions, capabilities, product accents, support pathways and access choices.

## M4 — Release trust
- Android product pages now link directly to their official GitHub Releases page for release notes and previous versions.
- Existing `latest/download` APK links are unchanged.
- No version, date, file-size or Android minimum is invented; GitHub remains the source of truth for metadata.

## M5 — Analytics and conversion
- Existing PostHog key, host, event names and privacy boundaries are retained.
- Added release-notes and related-product intent events, plus a `site_version` property on the new funnel page event.
- Catalogue result count is announced politely to assistive technology.
- No form values, names, emails or phone numbers are sent to analytics. Click events are intent, not completed download/install.

## M6 — QA and release readiness
- Added `scripts/qa-downloads.py` for reproducible HTML/source checks.
- Responsive rules cover small phones, standard mobile, tablet and desktop; reduced-motion preferences are respected.
- Manual browser QA remains required for real-device rendering, touch/keyboard behaviour, external GitHub responses, PostHog delivery and production deployment.

## Preserved destinations
- Farmora APK and web app.
- Landlord Ledger APK and web app.
- InvoiceEasy APK.
- FinAI and DevPilot web apps.
- Product portfolio pages, main Hempon website, website creation service, WhatsApp support and public email destinations.
