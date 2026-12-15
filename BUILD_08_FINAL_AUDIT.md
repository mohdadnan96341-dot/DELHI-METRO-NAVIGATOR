# Delhi Metro Navigator — Build 08 Final Audit

Release: v0.8.0  
Date: 14 December 2026

## Delivered

- Added an optional intermediate station (via/waypoint) to the route planner.
- Added route composition for origin → required waypoint → destination, preserving waypoint order and combining rail segments and transfer instructions.
- Added stage-specific routing failure metadata so callers can distinguish origin-to-waypoint from waypoint-to-destination failure.
- Included the waypoint in shareable route URLs and recent-trip storage/replay.
- Validated waypoint text against canonical station names and Hindi/alternate aliases before routing; arbitrary input is not inserted into rendered route HTML.
- Suppressed direct-route alternative comparison on waypoint journeys to avoid offering a route that violates the required stop.
- Bumped package and service-worker cache to v0.8.0; added `npm run audit:release`.

## Validation

- Syntax checks: PASS.
- Automated suite: 56 passed, 0 failed.
- Exhaustive route audit: 275 stations, 75,625 ordered pairs, 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors.
- Coverage audit: 275 unique canonical names, 305 line-sequence occurrences, 97 aliases, 0 invalid alias targets. DMRC/NMRC/HMRTC counts are still reported separately.
- Security regression: CSP retained; no inline event handlers or style attributes; user-provided waypoint is resolved to a canonical station before use; no third-party scripts, trackers or new remote API calls.

## Data integrity and limitations

This release does not claim to have completed official station coverage reconciliation. The prior audit's discrepancy remains visible: official operator-counted station totals are not interchangeable with globally unique local station-name strings. No station records were invented to force totals to match.

No verified station-to-station distance matrix, end-to-end journey duration, live service status, platform, gate, GPS coordinates or accessibility feed is bundled. DMRC fares are not guessed without verified trip distance. The schematic network display is not a geographic map. No physical Android-device or field test was performed.

## Waypoint behavior note

A waypoint journey is composed from two independently optimized route segments. This guarantees the requested station is visited in order; it does not claim global optimality across all possible multi-stop path combinations. Direct-route alternatives are hidden for waypoint journeys.
