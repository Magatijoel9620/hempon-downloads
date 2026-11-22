# M3 — Navigation, measurement, mobile UX, SEO and accessibility

**Date:** 22 November 2026  
**Scope:** Phases 7–9, including the requested premium floating glass-pill navigation trial.

## 1. Navigation uplift

The seven primary pages now share one responsive navigation component and stylesheet. The original HG brand assets and page-specific brand-link destinations are retained. The navigation uses a restrained translucent dark capsule, a subtle border, backdrop blur, and a more opaque scrolled state.

### Desktop and tablet

- Desktop pill: brand on the left, route-relevant links centred, contextual action on the right.
- The navigation switches to its mobile disclosure pattern at 860px to avoid cramped tablet layouts.
- A current-page indicator is applied to matching local routes and relevant same-page anchors.
- The existing announcement bars, hero content and page-specific product accents remain in place.

### Mobile

- Compact floating pill with the existing HG brand and a 44px menu trigger.
- An overlay panel contains the same destinations and contextual action.
- Menu state is exposed with `aria-expanded` and `aria-controls`.
- The menu closes on navigation, Escape, outside click, and when returning to desktop width; Escape restores focus to the trigger.
- The panel has a bounded scroll area for short screens and landscape orientation.

### Contextual navigation actions

| Page | Primary action | Destination |
|---|---|---|
| Catalogue | Website services | `/website-creation/` |
| Farmora | Download Farmora APK | Existing Farmora GitHub latest-release APK |
| Landlord Ledger | Download Landlord Ledger APK | Existing Landlord Ledger GitHub latest-release APK |
| InvoiceEasy | Download InvoiceEasy APK | Existing InvoiceEasy GitHub latest-release APK |
| FinAI | Open FinAI | Existing live FinAI application |
| DevPilot | Open DevPilot | Existing live DevPilot application |
| Website creation | Start an enquiry | Existing `#enquiry` section |

The catalogue and product-page links retain their original destinations. The downloads-site navigation uses its actual routes rather than importing routes from the separate Hempon Group corporate website.

## 2. Analytics and conversion instrumentation

The existing PostHog project, API host, public project key, automatic pageview configuration and legacy custom events are retained. Existing event names are not renamed or removed:

- `downloads_page_viewed`
- `app_page_opened`
- `app_download_clicked`

New funnel events are emitted by the shared progressive-enhancement script:

- `downloads_funnel_page_viewed`
- `downloads_navigation_clicked`
- `downloads_primary_cta_clicked`
- `downloads_product_discovered`
- `downloads_access_clicked` (`android_download` or `web_app`)
- `downloads_catalogue_filter_selected`
- `downloads_catalogue_search_used`
- `downloads_catalogue_search_submitted`
- `downloads_support_contact_clicked`
- `downloads_portfolio_details_opened`
- `downloads_service_enquiry_started`
- `downloads_website_enquiry_started`
- `downloads_website_enquiry_prepared`
- `downloads_installation_guide_viewed`
- `downloads_web_access_guidance_viewed`
- `downloads_pwa_install_available`
- `downloads_pwa_installed`

Analytics deliberately avoids collecting enquiry form values, names, phone numbers, email addresses or raw catalogue search terms. Search events contain query length and visible result count only. The enquiry event describes a prepared WhatsApp hand-off, not a message confirmed as sent. APK and web-app click events represent intent, not confirmed download, installation or account activation. The PWA installed event is only available in browsers that emit the native `appinstalled` event.

## 3. Mobile-first and responsive refinements

- Shared touch-target minimums are applied to primary buttons, catalogue filters, support links and enquiry controls.
- Product-card, hero and form layouts receive narrow-screen refinements.
- Product-page hero imagery is eager-loaded; below-the-fold product imagery is lazy-loaded.
- Intrinsic image dimensions and asynchronous decoding reduce layout shift and decode contention.
- Sticky navigation anchor offsets prevent section headings from being hidden beneath the pill.
- Reduced-motion preferences are respected by the navigation and shared refinement styles.

## 4. Image delivery

WebP variants are provided for the existing five PNG brand/product assets. Each image is served through a `<picture>` element with a WebP source and the original PNG as the fallback. Existing PNG files remain unchanged. The WebP files were generated locally at quality 90 with alpha retained where present; the browser selects WebP where supported.

| Asset | PNG | WebP | WebP reduction |
|---|---:|---:|---:|
| HG logo | 264.6 KiB | 23.1 KiB | 91.3% |
| InvoiceEasy logo | 127.6 KiB | 31.7 KiB | 75.2% |
| Farmora icon | 157.1 KiB | 14.0 KiB | 91.1% |
| FinAI logo | 393.7 KiB | 37.2 KiB | 90.6% |
| Landlord Ledger icon | 274.9 KiB | 32.8 KiB | 88.0% |

Across these five images, WebP transfer payload is approximately 88.6% smaller than the equivalent PNG set. The PNGs remain available as fallbacks, so this is a format-selection saving rather than deletion of the original assets.

## 5. SEO and structured data

- Canonical URLs are present on all seven indexable pages.
- Open Graph and Twitter summary-card metadata is completed using existing brand/product artwork.
- Each page has a page-appropriate JSON-LD object: `WebSite`, `SoftwareApplication`, or `Service`.
- `sitemap.xml` lists the seven canonical pages.
- `robots.txt` permits normal crawling and points to the sitemap.
- `404.html` is marked `noindex,follow` and is not included in the sitemap.
- PostHog's existing API host receives preconnect and DNS-prefetch hints.

No pricing, ratings, download counts, release dates, app-store listings or unverified product claims were added to structured data.

## 6. Files changed

- Seven primary HTML pages: shared navigation markup, metadata, JSON-LD, analytics attributes and image delivery markup.
- `assets/css/navigation.css`: floating pill, scrolled state, tablet/mobile navigation, focus and reduced-motion styling.
- `assets/css/optimisation.css`: mobile-first, touch-target, scroll-offset, image and accessibility refinements.
- `assets/js/shared.js`: navigation interactions and additive funnel instrumentation; M1/M2 catalogue behaviour retained.
- Five new `.webp` assets; source PNG assets remain available as fallbacks.
- `sitemap.xml`, `robots.txt`, and 404 noindex metadata.

## 7. Verification and boundaries

Automated local browser checks were run against all seven primary pages at 320, 375, 390, 768, 860, 861, 1024 and 1440 CSS pixels (56 page/viewport combinations). The checks covered horizontal overflow, desktop/mobile breakpoint visibility, mobile menu opening, Escape closing and focus restoration, menu-link closing, the scrolled header state, and reduced-motion/short-landscape edge cases. Static checks covered HTML parsing, duplicate IDs, internal links and hash targets, local image references and dimensions, canonical metadata, JSON-LD parsing, CSS parsing and JavaScript syntax.

The test browser used local HTML content and stubbed analytics rather than the deployed domain. Live PostHog ingestion, external destination availability, actual GitHub APK transfer, real PWA installation eligibility, Lighthouse scores, search-engine indexing and social-platform preview rendering still require deployment/browser smoke testing.
