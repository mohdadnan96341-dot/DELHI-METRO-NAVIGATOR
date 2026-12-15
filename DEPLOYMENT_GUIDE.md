# Production launch handoff — Delhi Metro Navigator 1.16.0

This package is a static Progressive Web App. It has no server runtime or database.

## Ready-to-deploy targets
- Cloudflare Pages: deploy the project root as static assets; no build command, output directory `.`.
- Netlify: deploy project root; publish directory `.`.
- GitHub Pages: workflow in `.github/workflows/deploy-pages.yml`; set Pages source to GitHub Actions after adding this project to an owner-controlled repository.

All providers require the owner to authorize the destination account. No credentials are stored in this package.

## Required launch verification
After deployment on the final HTTPS origin, verify `/`, `/privacy.html`, `/manifest.webmanifest`, `/service-worker.js`, `/icons/icon-192.png`, `/icons/icon-512.png`, `/data/network.ncr.json`, `/src/app.js`, and `/.well-known/assetlinks.json` (the last path is intentionally absent until Android signing is configured).
Run the post-deploy checklist in `LAUNCH_ACCEPTANCE_CHECKLIST.md`.

## Android / Google Play boundary
A web ZIP is not an APK/AAB. `android-twa/twa-manifest.template.json` is a non-buildable template: it deliberately contains placeholders for the permanent application ID, production origin and signing setup. Do not replace placeholders with guesses. The actual TWA/AAB must be built only after the owner selects the final domain and package ID and creates/controls the signing key. Publish `/.well-known/assetlinks.json` with the real Play App Signing SHA-256 fingerprint.

## Owner-controlled steps that cannot be performed from this workspace
- Authorize a hosting account and select a domain/subdomain.
- Own the permanent Android application ID and signing key.
- Accept Google Play legal declarations, pay any applicable fees, and submit the app.
Never send passwords, private keys, keystores or one-time codes in chat.

## Scope limitations
No live train feed, exact journey duration, complete verified station facilities/platform/gate data or GPS-nearest-station feature is claimed. DMRC fare is not invented without verified distance. The UI intentionally does not display journey distance.
