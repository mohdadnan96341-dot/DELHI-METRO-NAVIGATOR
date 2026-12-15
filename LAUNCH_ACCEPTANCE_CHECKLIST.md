# Production launch acceptance checklist

## Hosting and HTTPS
- [ ] Owner has authorized the hosting provider and selected the final domain.
- [ ] HTTPS works and HTTP redirects to HTTPS.
- [ ] All same-origin app assets return HTTP 200.
- [ ] Security headers are present; service-worker and HTML are not stale-cached.
- [ ] CSP is tested against the exact deployed page and optional integrations.

## PWA
- [ ] Manifest parses and icons load.
- [ ] Service worker installs and activates with cache `delhi-metro-navigator-v1.16.0`.
- [ ] App opens offline after one successful online visit.
- [ ] Update from previous release removes obsolete prefixed caches.
- [ ] Hindi/English, route search, route reversal, line map and print/share are tested on Android Chrome.

## Android TWA / Play
- [ ] Permanent application ID selected and never changed after release.
- [ ] Owner-controlled signing key backed up securely.
- [ ] AAB built and signed.
- [ ] Digital Asset Links uses the real Play App Signing SHA-256 fingerprint.
- [ ] TWA association verified on the final origin.
- [ ] Play Console Data safety, privacy, content rating and listing completed by owner.
- [ ] Internal testing passed before production submission.

## Operational truth
- [ ] No unverified live status, duration, station facility, gate or platform claim.
- [ ] No journey distance shown in the UI.
- [ ] Ads remain disabled until publisher approval and compliant consent configuration.
