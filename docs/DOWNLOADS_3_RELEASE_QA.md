# Hempon Downloads 3.0 — Release QA Checklist

## Automated source checks
Run from repository root:

```bash
python3 scripts/qa-downloads.py
```

## Browser and device matrix
- [ ] 320 × 568 small phone: no horizontal overflow; header and CTA usable.
- [ ] 360 × 800 and 375 × 667: catalogue filters, cards and product CTA stack correctly.
- [ ] 390 × 844 and 430 × 932: safe-area and mobile navigation remain usable.
- [ ] 768 × 1024 tablet: catalogue grid and product hero remain balanced.
- [ ] 1024 × 768 and 1440 × 900 desktop: floating navigation, card grid and footer align.
- [ ] Keyboard: skip link, navigation, filters, search, card links and forms are reachable with visible focus.
- [ ] Escape closes the mobile navigation; clicking a mobile navigation link closes it.
- [ ] Reduced-motion setting disables non-essential transitions and smooth scrolling.
- [ ] Search and all four catalogue filters work; empty state and live result count update.
- [ ] Product breadcrumbs and related-product links navigate to correct local routes.
- [ ] APK links resolve to the intended official GitHub asset; release-note links open the matching repository.
- [ ] Web app, portfolio, email, WhatsApp and website-service links work.
- [ ] Website enquiry prepares the expected WhatsApp message; no form values are sent to PostHog.
- [ ] PostHog events are checked in a test session; no click is interpreted as a completed download or installation.
- [ ] Canonical URLs, metadata, sitemap and robots.txt are checked on the deployed host.
- [ ] 404 page renders and links back to the catalogue.

## Deployment safeguards
- [ ] Compare all original destination URLs against the baseline before deployment.
- [ ] Deploy to staging/preview first if available.
- [ ] Test direct navigation to every route (not only links from the homepage).
- [ ] Confirm cache invalidation for the new `assets/css/downloads-3.css` and updated `assets/js/shared.js`.
- [ ] Verify production after deployment.

**Status note:** source-level checks do not prove live browser, external-service or deployment behaviour. Complete the manual checklist before marking the release fully verified.
