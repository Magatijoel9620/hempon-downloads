# Patch README — Navigation Visual Correction

## Apply

Extract this patch at the repository root. It contains only:

- `assets/css/navigation.css`
- `docs/NAVIGATION_VISUAL_CORRECTION.md`
- `docs/PATCH_README_NAV_CORRECTION.md`

## Commands

```bash
unzip -o hempon-downloads-navigation-correction.zip -d .
git diff --check
git status --short
git diff -- assets/css/navigation.css
```

## Notes

This is a CSS-only correction to the navigation introduced in M3. Do not reapply the full M3 archive. Existing navigation markup and JavaScript are intentionally untouched. No commit or deployment is included.
