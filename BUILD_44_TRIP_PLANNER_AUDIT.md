# Build 44 — Trip Planner Audit

Release: 1.22.0

## Scope
- Adds up to three optional intermediate metro stops to the existing station-to-station planner.
- Composes each consecutive segment using the existing graph router; every entered waypoint is mandatory.
- Rejects unknown and duplicate stops and invalid stop counts rather than silently skipping them.
- Preserves route legs, transfer events, station sequence, walk-transfer counts and per-segment route objects.
- Deep links preserve intermediate stops as repeated `via` query parameters.
- Fare information is shown per journey segment when intermediate stops exist; no combined fare is implied for journeys where a traveller may exit and re-enter.
- No journey duration or distance is invented.

## Validation
- Regression suite: 161/161 passing.
- Syntax checks: passing.
- Route-option audit: 75,076 station pairs, zero unreachable pairs, zero invalid options, zero duplicate options.
- Fare-safety audit: 7/7 passing.
- Network coverage audit: 274 canonical names, 15 line sequences, 103 aliases; operator totals reconciled.
- Official-source audit: 17 sources recorded; documented limitations retained.
- Station reconciliation: passing.
- Network status audit: passing.
- Security audit: 8/8 passing.
- Mobile smoke: 16/16 passing.
- Accessibility structural audit: 11/11 passing.
- Offline integrity audit: 10/10 passing.
- Release engineering audit: 7/7 passing.

## Known limitations
- Live train positions and verified end-to-end journey duration are not integrated.
- DMRC fare is not calculated where verified distance inputs are absent.
- Gate-level, platform-level and station amenity feeds remain unavailable in the local verified dataset.
- Dynamic stop fields use monotonic unique DOM IDs after removal/re-addition; the active stop count remains capped at three.
- A full combined `audit:release` orchestration was attempted but exceeded the execution time limit during the separate exhaustive route audit. Its component audits were run individually; the route-option audit covered all 75,076 station pairs and passed.
