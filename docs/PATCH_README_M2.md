# Hempon Downloads 2.0 — M2 Conversion uplift

This is an incremental patch for Milestone 2 (Phases 3–6). Extract it into the repository root. Existing files are overwritten only where listed below.

## Files added
- `assets/css/conversion.css` — scoped M2 catalogue, product-page, download, web-access and service-page styling.
- `docs/M2_CONVERSION_UPLIFT.md` — implementation notes and verification boundaries.
- `docs/PATCH_README_M2.md` — this file.

## Files modified
- `index.html` — catalogue positioning, discovery controls, explicit platform metadata and website-services placement.
- `farmora/index.html` — Android download information and installation guidance.
- `landlord-ledger/index.html` — Android download information and installation guidance.
- `invoice-easy/index.html` — Android download information and installation guidance.
- `finai/index.html` — stronger web-app access and conditional PWA guidance.
- `devpilot/index.html` — stronger web-app access and conditional PWA guidance.
- `website-creation/index.html` — service proposition, project-start steps and enquiry conversion refinements.
- `assets/js/shared.js` — accessible catalogue search/filter behavior.

## Apply
```bash
unzip -o hempon-downloads-m2-conversion.zip -d .
git status --short
git diff --check
```

## Important
- Existing product routes, GitHub APK URLs, live application URLs, portfolio URLs, WhatsApp number and email destinations are retained.
- No release version, date or file size is invented.
- The website enquiry form still prepares a WhatsApp message; it does not submit to a database.
- The PWA guidance is conditional on browser/device support.
- M2 preserves the existing PostHog initialization and events.
- Review the local pages at desktop and mobile widths before committing.
