# Delhi Metro Navigator — Build 05 Final Audit

Release: v0.5.0  
Audit date: 14 December 2026

## Implemented
- Added the Government of NCT of Delhi 2026-27 MRTS network snapshot: 416.488 km and 303 operator-counted stations, broken down as DMRC 374.466 km / 271 stations, NMRC 29.168 km / 21 stations, HMRTC 12.854 km / 11 stations.
- Explicitly documented that the official 303 is the sum of operator counts (271+21+11), not a count of globally unique station names. Local data has 305 line-sequence occurrences and 275 globally unique canonical names; these metrics are not interchangeable.
- Added DMRC's official distance-based fare slabs: weekday ₹11/21/32/43/54/64 and Sunday/national holiday ₹11/11/21/32/43/54 for the published distance bands.
- Added HMRTC Rapid Metro's published ₹20 single-journey flat fare.
- Fare engine now calculates operator components separately. Aqua Line retains NMRC station-count fare bands. Rapid Metro calculates ₹20. DMRC requires verified route distance; it is deliberately not estimated from station count or corridor length.
- Mixed-operator routes show only known fare components and explicitly mark the result partial. No unsupported total is displayed.
- Updated fare UI, source links, dataset version and service-worker cache to v0.5.0.

## Unresolved and deliberately not guessed
- No authoritative public station-to-station track-distance matrix was verified. DMRC exact fare for journeys is therefore not yet calculated.
- Duration remains unavailable; corridor length is never presented as a trip distance.
- Official 303 operator-counted stations and local 275 globally unique canonical names / 305 sequence occurrences use different counting units. Pink/Magenta branch and interchange counting remains under reconciliation. No phantom station is added to force a match.
- No live timetable, disruption, GPS, gate, platform or accessibility feed.
- No real Android-device field test has been completed.

## Official sources
- GNCTD 2026-27 Volume I, MRTS section, pages 51-52: https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf
- DMRC fare page: https://delhimetrorail.com/fare
- DMRC present network: https://delhimetrorail.com/pages/hi/present-network
- NMRC fare table: https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table

## Validation
- `npm run check`: passed.
- `npm test`: 40 passed, 0 failed.
- Exhaustive route audit: 75,625 ordered station pairs; 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors.
- Local HTTP smoke: 10/10 precached assets returned HTTP 200.
- Static security checks: CSP present; no inline script/event-handler/style-attribute regressions; HTML escaping helper present; service-worker cache v0.5.0; all 15 line CSS colour classes present.
- JSON parsing: network and station-alias datasets passed.
- Android physical-device/browser field test: not performed; build is not travel-certified.
