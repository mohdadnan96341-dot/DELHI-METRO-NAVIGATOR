# Android / Google Play launch checklist — Build 36

## Current deliverable
- Installable PWA, offline shell, current static network data and store artwork.
- TWA configuration template under `android-twa/`.
- No APK or AAB is included. No signing key or certificate fingerprint has been fabricated.

## Mandatory sequence
1. Choose and control the final HTTPS domain.
2. Choose the permanent Android application ID (reverse-domain format).
3. Create and back up a signing key in a secure owner-controlled environment.
4. Configure the TWA template with the final origin and application ID.
5. Build a signed Android App Bundle using the current Android/TWA toolchain.
6. Publish Digital Asset Links at `/.well-known/assetlinks.json` using the Play App Signing certificate fingerprint.
7. Verify Android TWA association, deep links, back navigation, offline behavior and device layouts.
8. Complete Play Console identity, privacy, Data safety, content rating and store listing declarations.
9. Upload to internal testing; proceed to production only after device testing and Play review.

## Security
Never commit a keystore, passwords, service tokens, Play credentials or private signing material. Do not use a debug certificate fingerprint for production association.
