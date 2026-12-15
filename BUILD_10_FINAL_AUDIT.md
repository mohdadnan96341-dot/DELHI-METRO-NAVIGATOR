# Build 10 — Final cleanup and regression audit

## Scope retained
- Station search and directory
- Origin and destination selection
- Ordered station-to-station route
- Line name, line colour, direction and interchange instructions
- Route path visualisation and fare where official rules are calculable

## Removed as out of scope
- Mandatory waypoint
- Route preference selector and alternate-route comparison
- Favourites and recent-trip storage
- Print/PDF and route-share buttons
- Distance display or distance estimation
- Unrelated quick-action/operator shortcut panels

## Verified
- Syntax checks: PASS
- Automated tests: 34 PASS / 0 FAIL
- Exhaustive routing: 275 stations, 75,625 ordered pairs, 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors
- Alias audit: 97 aliases, 0 invalid targets
- HTTP smoke: to be recorded in BUILD_10_HTTP_SMOKE.txt

## Known limitations retained honestly
- Dataset reconciliation is partial: 275 unique canonical names, 305 line-sequence occurrences; this is not asserted as complete current network coverage.
- Map is a schematic line/station map with a selected station path, not a geographically scaled map.
- DMRC fare is distance-based; with distance intentionally omitted and no verified route-distance data, a DMRC total is not guessed. Mixed operator journeys show partial fare only.
- Live service state, actual train arrival times and real-time disruptions are not supplied.
