# M1 — Baseline audit and technical preparation

Audit source: user-supplied `hempon-downloads.tar.gz` snapshot, extracted and reviewed on 22 November 2026.

## 1. Project shape

- Static site: HTML, page-local CSS in `<style>` blocks, and page-local JavaScript.
- No package manifest, build pipeline, framework runtime, or shared CSS/JS files were present in the supplied snapshot.
- Main pages: `/`, `/farmora/`, `/landlord-ledger/`, `/invoice-easy/`, `/finai/`, `/devpilot/`, `/website-creation/`.
- Utility page: `/404.html`.
- The supplied archive contains Git metadata, but this audit patch deliberately excludes `.git` and does not alter repository history or branches.

## 2. Existing page and responsive baseline

| Page | Existing local responsive rules | Notes |
|---|---|---|
| `/` | 900px, 600px, reduced motion | Catalogue has its own styling and card system. |
| `/farmora/` | 720px, reduced motion | Shares older product-page styling with Landlord Ledger. |
| `/landlord-ledger/` | 720px, reduced motion | Shares older product-page styling with Farmora. |
| `/invoice-easy/` | 720px, reduced motion | Similar older product-page structure, with its own compressed CSS. |
| `/finai/` | 740px, 480px, reduced motion | Shares newer product-page styling with DevPilot. |
| `/devpilot/` | 740px, 480px, reduced motion | Shares newer product-page styling with FinAI. |
| `/website-creation/` | 760px, 500px, reduced motion | Separate service landing page and enquiry form. |
| `/404.html` | No breakpoint | Minimal standalone error page. |

The supplied pages already include responsive rules and reduced-motion rules in most page styles. The M1 shared stylesheet adds a consistent responsive navigation/footer baseline and a global reduced-motion safeguard without replacing page-specific layouts.

## 3. Shared component findings

- Every main page already has a header, navigation, and footer, but the navigation links and footer contents differ by page generation.
- Product-specific pages use a common `.nav`, `.brand`, `.nav-links`, `.button`, `.footer-inner`, and `.footer-links` vocabulary.
- The catalogue uses the same broad vocabulary but has additional catalogue-specific classes such as `.app-card`, `.card-actions`, `.tag`, and `.service-card`.
- Existing page styles are retained. M1 introduces shared tokens and conservative shared component refinements rather than replacing product-specific styles.
- A keyboard skip link and `#main-content` target have been added to every HTML page.

## 4. Product destinations and APK references found in source

| Product | APK URL in source | Web destination in source |
|---|---|---|
| Farmora | `https://github.com/Magatijoel9620/farmora-downloads/releases/latest/download/farmora.apk` | `https://farmora.hempongroup.co.ke/` |
| Landlord Ledger | `https://github.com/Magatijoel9620/landlord-ledger-downloads/releases/latest/download/landlord-ledger.apk` | `https://ledger.hempongroup.co.ke/` |
| InvoiceEasy | `https://github.com/Magatijoel9620/invoiceeasy-downloads/releases/latest/download/invoice-easy.apk` | No web-app CTA was present on its download page in the supplied snapshot. |
| FinAI | Not an APK page | `https://finai.hempongroup.co.ke/` |
| DevPilot | Not an APK page | `https://devpilot.hempongroup.co.ke/` |

Portfolio references found in source:

- Farmora: `https://portfolio.hempongroup.co.ke/projects/farmora`
- Landlord Ledger: `https://portfolio.hempongroup.co.ke/projects/landlord-ledger`
- InvoiceEasy: `https://portfolio.hempongroup.co.ke/projects/flutter-invoice-app`
- FinAI: `https://portfolio.hempongroup.co.ke/projects/fintrack-ai`
- DevPilot: `https://portfolio.hempongroup.co.ke/projects/building-devpilot-personal-productivity-app`

The local-link audit found no missing relative/root-relative destinations and no missing in-page hash targets in the supplied HTML. The three APK URLs and live application URLs were verified as present and consistently referenced in the source; live HTTP availability could not be confirmed by this audit environment because the external hosts rejected or restricted automated page retrieval. They must therefore be smoke-tested in a normal browser before deployment.

## 5. Analytics baseline

- PostHog initialization appears on all seven main pages.
- All seven use the same existing project key and `https://us.i.posthog.com` host.
- Automatic pageview capture remains enabled in the existing initialization.
- Existing custom events documented and found in source:
  - `downloads_page_viewed`
  - `app_page_opened`
  - `app_download_clicked`
- The download event records click intent. It does not establish that a file transfer completed or that an APK was installed.
- No live PostHog dashboard data was included in the source archive, so no conversion baseline or current conversion rate can be asserted.
- M1 preserves the PostHog setup and existing event implementation; it does not create a new project or change event semantics.

## 6. Form baseline

`/website-creation/` contains the `websiteForm` enquiry form with name, business, email, phone, project type, budget, timeline, details, and existing-website fields. M1 does not alter the form's submission behavior or destination.

## 7. Static validation performed on the M1 patch

- Parsed all eight HTML documents after modification.
- Confirmed each page has one `main#main-content` landmark and a skip link.
- Confirmed each page references the shared stylesheet and shared script.
- Checked local/root-relative links and in-page hash targets; no missing targets found.
- Checked duplicate IDs; none found.
- Checked PostHog initialization count and project-key consistency; seven initializations, one unique key.
- Ran `node --check` against `assets/js/shared.js` successfully.

Not performed: live browser rendering, Lighthouse, device emulation, live HTTP checks of third-party URLs, APK download completion, or PostHog dashboard inspection. These require the deployed environment or a local browser session and are part of release verification rather than claims made by this source-only audit.
