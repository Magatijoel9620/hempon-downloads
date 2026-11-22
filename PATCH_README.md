# Hempon Downloads 2.0 — M1 Foundation patch

This ZIP contains only files added or modified for Milestone 1 (Phases 1–2). It is intended to be extracted into the root of the existing `hempon-downloads` repository.

## Included changes

### Added
- `assets/css/shared.css` — shared design tokens, navigation/footer refinements, focus states, skip-link styling, responsive safeguards, and reduced-motion support.
- `assets/js/shared.js` — progressive enhancements for current-page navigation state, safe external new-tab link attributes (`noopener`; existing referrer behavior retained), and a current copyright year.
- `M1_BASELINE_AUDIT.md` — source-derived baseline findings, destinations, analytics inventory, and validation scope.
- `PATCH_README.md` — this file.

### Modified
- `index.html`
- `farmora/index.html`
- `landlord-ledger/index.html`
- `invoice-easy/index.html`
- `finai/index.html`
- `devpilot/index.html`
- `website-creation/index.html`
- `404.html`

Each HTML page now loads the shared stylesheet and script, includes a keyboard-accessible "Skip to content" link, and exposes its main landmark as `#main-content`.

## Apply

From the repository root, extract the ZIP while preserving paths. For example:

```bash
unzip -o hempon-downloads-m1-foundation.zip -d .
```

Then inspect the patch:

```bash
git status --short
git diff --check
git diff --stat
```

## Important implementation notes

- Existing page-specific styles and scripts are retained.
- Existing product URLs, APK URLs, forms, and PostHog initialization/event logic are not intentionally changed.
- The shared JavaScript is defensive and does not require a framework or build step.
- Shared assets are referenced from the site root (`/assets/...`), matching the existing root-relative navigation and image references.
- No `.git` directory, dependencies, generated build output, or unrelated assets are included.

## Validation

Static HTML/link/ID checks and `node --check assets/js/shared.js` passed against the prepared patch. Live browser rendering, Lighthouse, external URL availability, actual APK downloads, and live analytics verification remain to be checked against the deployed or locally served site before release.
