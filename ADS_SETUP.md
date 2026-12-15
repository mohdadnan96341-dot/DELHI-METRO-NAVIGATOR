# Advertising setup — Build 26 (1.9.2)

## Placement
- One responsive banner is reserved as a fixed bottom placement while the app is online and an ad is actually returned by the network.
- The banner respects Android safe-area insets and reserves page space so route controls are not covered.
- The banner is hidden while offline. If no ad is returned, the app remains usable and no empty banner is forced onto the screen.
- The app does not run a home-made five-second interstitial timer. For a website/PWA, configure Google AdSense Auto ads' Vignette format (where the account is eligible and the format is enabled) to let Google control full-screen interstitial frequency and close behavior. Do not promise an ad on every launch.

## Before enabling
1. Obtain Google AdSense approval for the deployed HTTPS site.
2. Set the approved publisher ID and numeric bottom ad slot ID in `src/ads.js`.
3. Complete a compliant consent-management setup for the regions served, and ensure consent is respected before advertising storage/personalization.
4. Update the Content Security Policy only with the provider's documented domains.
5. Publish and verify the privacy policy and ads.txt as required by the provider.
6. Test on real Android devices: no overlay on station search, route details, keyboard, or navigation; verify no ad is requested when offline or consent is absent.

Ads remain disabled by default (`enabled: false`, `testMode: true`). The credentials are intentionally blank. Do not turn them on until the owner has supplied approved IDs and completed the steps above. This is a web/PWA integration, not an AdMob native Android SDK integration.
