# App visual layout patch

Apply this incremental patch from the repository root:

```bash
unzip -o hempon-downloads-app-visual-layout.zip -d .
git diff --check
git status --short
```

Then hard-refresh the site and inspect the five app pages (Farmora, Landlord Ledger, InvoiceEasy, FinAI and DevPilot) at desktop, tablet and mobile widths. The logo, capability chips and caption should now appear as separate vertically stacked elements with no overlap.

This patch changes only `assets/css/conversion.css` and adds these two documentation files. It does not commit, merge or deploy anything.
