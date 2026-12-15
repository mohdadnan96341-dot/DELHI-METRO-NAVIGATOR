# Build 19 Final Audit — v0.19.0

## Changes
- Added a direct Google Play link to the official Delhi Metro Sarthi app in the official information section.
- Kept the independent app's own journey planner and data separate from DMRC's proprietary app; no private Sarthi endpoint or database is used.
- Corrected stale release metadata: package version, visible footer, README and service-worker cache now all identify Build 19 / v0.19.0.
- Kept distance hidden and retained fail-closed advertising slots.

## Verification
- Syntax check: passed.
- Automated tests: 50 passed, 0 failed.
- Exhaustive route audit: 275 station names, 15 line sequences, 75,625 ordered pairs; 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors.
- Coverage audit: 275 local canonical names, 305 station occurrences, 97 aliases; official reconciliation remains partial.
- Official source audit: 5 sources recorded; no private Sarthi API access.

## Known limitations
- Network map in the app remains schematic; official geographical map opens externally.
- Station-by-station official reconciliation is incomplete.
- DMRC total fare is not locally calculated when verified fare inputs are unavailable; official Journey Planner link remains available.
- Live train status and real-time journey duration are not integrated.
- Ad slots remain disabled until publisher IDs, consent management and ad-network approval are configured.

## Official references checked for this release
- DMRC website and Journey Planner: https://new.delhimetrorail.com/en
- DMRC geographical network map: https://new.delhimetrorail.com/en/network_map
- Delhi Metro Sarthi Google Play listing: https://play.google.com/store/apps/details?id=com.sraoss.dmrc
