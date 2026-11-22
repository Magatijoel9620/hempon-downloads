# M3 patch — apply and verify

## Contents

This is an incremental patch for the approved M1/M2 working tree. It is not a complete project archive and does not contain `.git` history.

- Seven primary page updates: floating navigation, SEO metadata, structured data, analytics attributes and responsive image markup.
- `assets/css/navigation.css`
- `assets/css/optimisation.css`
- `assets/js/shared.js`
- Five WebP variants of existing PNG assets (PNG originals remain unchanged).
- `sitemap.xml`
- `robots.txt`
- `404.html` noindex metadata.
- `docs/M3_OPTIMISATION_REPORT.md`

All new M3 documentation is under `docs/`.

## Apply

Run from the repository root on the feature branch after confirming M2 is present and approved:

```bash
git branch --show-current
unzip -o hempon-downloads-m3-optimisation.zip -d .
git status --short
git diff --check
```

The expected branch is `feature/hempon-downloads-2.0-uplift`.

## Local verification

Serve the repository using the existing static hosting workflow, then inspect:

- `/`
- `/farmora/`
- `/landlord-ledger/`
- `/invoice-easy/`
- `/finai/`
- `/devpilot/`
- `/website-creation/`

Test 320px, 375px, 390px, 768px, 1024px and desktop widths. Check the menu, Escape, outside-click, navigation destinations, sticky state, catalogue filters/search, enquiry form and browser console.

The patch preserves the existing PostHog project and legacy events. It does not claim live analytics ingestion or completed APK downloads/installs.

## Deployment notes

Upload the patch contents preserving paths. Ensure `robots.txt` and `sitemap.xml` are served from the domain root. After deployment, submit `https://downloads.hempongroup.co.ke/sitemap.xml` to the site's search-engine webmaster tools if the property is configured.

Do not commit, merge or deploy until the local review is approved.
