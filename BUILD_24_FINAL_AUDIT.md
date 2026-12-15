# Build 24 — Mobile-ready PWA release 1.9.0

## Scope
Focused release hardening for Android/iOS mobile install and runtime. No unrelated feature expansion.

## Changes
- PWA manifest: stable `id`, `scope`, `start_url`, standalone display, portrait orientation, language and travel/navigation categories.
- Mobile metadata: Android/iOS standalone app metadata and PNG icon declarations.
- Offline cache: version 1.9.0; caches station reconciliation data along with app shell and route datasets.
- Mobile ergonomics: safe-area insets, 44px input/select targets, touch handling, reduced-motion preference and narrow-screen station actions.
- Install UX hides the install control once the app is already running standalone.
- Added repeatable HTTP mobile smoke test and Android install guide in Hindi.

## Verification
- Syntax checks: PASS.
- Regression tests: 89 PASS / 0 FAIL.
- Exhaustive route pairs: 75,625; unreachable 0; non-adjacent rail segments 0; direction errors 0; route-part errors 0.
- Network coverage and station reconciliation: PASS WITH OPEN RECONCILIATION. DMRC row-by-row station reconciliation is not certified complete.
- Network status checks: 9/9 PASS.
- Security checks: 8/8 PASS.
- Mobile HTTP smoke: 16/16 PASS.
- PWA manifest/icon/offline-cache checks: PASS.

## Release boundaries
- This is a static installable PWA source package, not an APK/AAB.
- HTTPS hosting is required for public Android installation. No hosting/domain account authorization was available, so no public deployment is claimed.
- Google Play publication requires a signed Android TWA/AAB, permanent package ID, signing certificate, Digital Asset Links and owner-controlled Play Console review.
- Live train positions, real-time duration, full verified gate/platform/facility data and complete DMRC station-by-station reconciliation remain unavailable.
- DMRC total fare is not guessed where verified distance is missing.
