# PostHog analytics — Hempon Group Downloads

PostHog is initialized on the main downloads page and every standalone page:
`/`, `/farmora/`, `/invoice-easy/`, `/landlord-ledger/`, `/finai/`, `/devpilot/`, and `/website-creation/`.

All pages use the existing Hempon Group Downloads PostHog project and its existing
US Cloud API host. No new project or API key is required.

## Events

- `downloads_page_viewed`: page/app context, path, and page title.
- `app_page_opened`: clicks from app cards to their product pages (where the main page uses `data-app`).
- `app_download_clicked`: clicks on APK download links, including app, platform, destination URL, and source page.

PostHog's automatic pageview capture remains enabled by the existing initialization
configuration. The custom page event is additional context, not a replacement.
A click event indicates intent to download; it does not confirm that a download
completed or that an APK was installed.

## Deployment

Upload the contents of this folder to the existing downloads site, preserving the
current directory structure. The PostHog project key is embedded in the client-side
HTML as required for browser analytics; do not put private API or personal API keys
in frontend code.
