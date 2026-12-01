# Hempon Downloads 3.0 — M0 Source Audit

**Baseline:** uploaded repository snapshot at `6d87660` (Hempon Downloads 2.0 merge).

## Architecture and scope
- Static, multi-page HTML/CSS/JavaScript site; no build framework or backend is required for this uplift.
- Primary routes: `/`, `/farmora/`, `/landlord-ledger/`, `/invoice-easy/`, `/finai/`, `/devpilot/`, `/website-creation/`, plus `404.html`.
- Shared assets live in `assets/css/` and `assets/js/shared.js`; existing PostHog bootstrap and event names are retained.
- Existing APK destinations use the official Hempon Group GitHub Releases `latest/download` endpoints. Web-app destinations and portfolio paths are preserved.

## Baseline risks and findings
1. The catalogue `index.html` contained three duplicate HTML doctype declarations. M0 cleanup retains one valid doctype.
2. Product pages share the same global navigation and CSS foundations but product-specific content is maintained in individual HTML files.
3. Release metadata (version, release date, file size, Android minimum) is not consistently available in the source. The uplift therefore links to the official release page and does not invent these values.
4. Analytics includes legacy intent events and newer funnel events. A click is treated as intent, never as proof of a completed download or installation.
5. The website enquiry page prepares a WhatsApp hand-off; analytics must not collect form values or personal contact details.
6. The supplied Git working tree includes existing local changes to `HG.png`, `HG.webp`, `HG_backup.png`, and documentation moved into `docs/`. These are retained.

## Implementation boundaries
- Preserve the static architecture, product-specific accent colours, existing route structure, APK URLs, web-app URLs, portfolio links, WhatsApp number, email address, PostHog project key and existing event names.
- Do not introduce a backend, external dependency, build tool or unverified release facts.
- Keep product pages and the website-creation service page distinct.
- Add shared enhancements progressively; the site remains navigable if JavaScript fails.

## M0 outcome
Baseline recorded. M1–M6 are implemented as additive HTML/CSS/JS enhancements, with source-level QA and a manual live-browser checklist documented separately.
