# Build 20 — Final Audit

## Scope
- Added route sharing: uses the device share sheet where available, otherwise copies a shareable deep link when clipboard access is available.
- Added a print-friendly route action for saving/printing the selected itinerary.
- Route query parameters are now cleared when invalid station input or an unavailable route is submitted, preventing stale shared links.
- Preserved the existing official-source-first fare policy, bilingual UI, station network, and unobtrusive ads-off-by-default behavior.

## Source grounding
- DMRC's current official journey planner offers origin/destination planning, shortest route, minimum interchange, lowest fare, fare calculator, first/last train, station information and interactive map: https://new.delhimetrorail.com/en
- DMRC's official network map was last updated 13 Dec 2026: https://new.delhimetrorail.com/en/network_map
- Official Sarthi Play listing describes route, fare, platform, approximate travel time, station details and nearest metro features: https://play.google.com/store/apps/details?id=com.sraoss.dmrc

## Known limitations retained honestly
- No fabricated geographic coordinates, platform assignments, live train status, or exact journey duration.
- Full official station-by-station reconciliation remains open.
- DMRC full fare is not calculated where validated fare inputs are unavailable.
- Ads remain disabled pending publisher account, consent and approval configuration.

## Validation
See `BUILD_20_TEST_REPORT.txt`, `BUILD_20_ROUTE_AUDIT.json`, and `BUILD_20_COVERAGE_AUDIT.json`.
