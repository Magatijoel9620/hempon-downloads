# App-page visual layout correction

## Problem
The app-page capability chips were absolutely positioned near the bottom of each hero visual panel while the app icon remained centred in the same panel. On some pages and viewport sizes, the logo overlapped the capability labels.

## Correction
The shared app-page visual panels now use a vertical flex layout. The app icon, capability chips and caption each occupy their own space in normal document flow. Capability chips wrap and remain centred; the app icon scales down slightly to preserve separation. A compact mobile rule reduces panel height and spacing without returning any element to absolute positioning.

## Pages covered
- Farmora
- Landlord Ledger
- InvoiceEasy
- FinAI
- DevPilot

## Scope and preservation
Only `assets/css/conversion.css` changes. No HTML, image assets, logos, destinations, analytics events, download links, application behaviour or page copy are changed. Existing product-specific logo assets remain in use.

## Verification
The selectors target the five app-page `data-page` values and override the previous absolute positioning for `.visual-label` and `.product-capabilities`. Please verify the rendered result at desktop, tablet and narrow mobile widths after applying the patch; a browser-rendered screenshot check was not available in the preparation environment.
