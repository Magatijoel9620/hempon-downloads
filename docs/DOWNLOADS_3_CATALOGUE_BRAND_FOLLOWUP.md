# Hempon Downloads 3.0 — Catalogue and Brand Asset Follow-up

## Scope
This follow-up is based on the latest user-supplied working tree. It preserves the existing static HTML/CSS/JavaScript architecture and existing product routes.

## Catalogue
- Added a custom software / tailored digital product enquiry panel directly after the catalogue coverage summary (5 products, 3 Android apps, 2 web apps).
- Added a companion "More tools are on the way" message to communicate that the catalogue will grow.
- The custom-solution action uses the existing Hempon WhatsApp contact path and existing `service_enquiry_start` analytics event.
- Existing website-creation services remain available as a separate catalogue card.

## Brand assets
- Header brand marks now use the transparent white HG monogram (`monogram.png` with `monogram.webp` source).
- Footer identity uses the supplied `footer.png` / `footer.webp` wordmark asset.
- DevPilot catalogue card and product page use the supplied `HG_backup.png` with an optimized WebP source.
- Added responsive sizing and dark-surface treatment without recolouring the supplied artwork.
- Existing OG/social preview artwork remains unchanged; the site favicon and structured-data logo now use the transparent monogram.

## Interaction polish
- Arrow glyphs on primary and secondary button links are now wrapped in a consistent animated icon span.
- Header and mobile CTA arrows receive matching directional feedback.
- Reduced-motion preferences disable the new transitions.

## Generated assets
- `monogram.webp` — optimized transparent header monogram.
- `footer.webp` — optimized transparent footer wordmark.
- `HG_backup.webp` — optimized DevPilot artwork derivative.

The original PNGs remain as fallbacks.

## Preservation
- No existing anchor destinations were removed from the seven HTML pages.
- Existing Android release URLs, web app destinations, portfolio links, email/WhatsApp paths and analytics identifiers are retained.
- No backend, framework migration or new external dependency was introduced.

## Verification
- `scripts/qa-downloads.py`: passed (7 HTML pages, doctype, unique IDs, shared assets and critical destinations).
- `node --check assets/js/shared.js`: passed.
- CSS syntax parsing: passed for all five shared stylesheets.
- ZIP integrity: checked after packaging.
- Browser visual QA and live deployment verification remain outstanding.
