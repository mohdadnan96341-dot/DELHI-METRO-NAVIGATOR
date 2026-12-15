# Build 25 Final Audit — 1.9.1

## Online-only access behavior
- Online: route planner, station directory, line map and station details are available.
- Offline: station/route UI is hidden and a reconnect screen is shown; the cached app shell can still open.
- Reconnection: the UI restores automatically.
- Ad script: only attempted while online; ad slots are hidden offline.

## Verification
- JavaScript syntax checks: PASS.
- Regression tests: 92 PASS, 0 FAIL.
- Exhaustive ordered route pairs: 75,625; unreachable pairs 0; non-adjacent rail segments 0; direction errors 0; route-part errors 0.
- Security checks: 8/8 PASS.
- Mobile HTTP smoke: 16/16 PASS.
- Station reconciliation remains partial; see reports/BUILD_25_STATION_RECONCILIATION.json.

## Advertising limitation
AdSense remains disabled pending the owner's approved publisher ID, ad slot IDs, and consent configuration. A network connection alone does not guarantee an ad impression or revenue. Ads never block route functionality when unavailable.

## Release limitations
This is an installable PWA package. HTTPS hosting is still required; this build has not been deployed, and no signed Android APK/AAB or Play Store submission is claimed. No live train status feed is integrated.
