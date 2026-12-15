# Build 18 Final Audit — v0.18.0

## Changes
- Station labels in each line strip are now real keyboard-accessible buttons.
- Selecting a station on the network strip fills the Journey Planner: first selection sets origin, second sets destination, and a subsequent selection starts a new origin.
- Added visible hover/focus treatment and updated the PWA cache version.
- No distance display or unrelated feature was added.

## Verification
- `npm run check`: passed.
- `npm test`: 48 passed, 0 failed.
- Exhaustive route audit: 275 station names, 15 line sequences, 75,625 ordered station pairs; 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors.
- Coverage audit: 275 unique local names; reconciliation remains partial. Operator counts are not treated as globally deduplicated station names.
- Official source audit: 5 official/reference sources recorded; private Sarthi API not accessed.

## Remaining limitations
- The network display is a schematic line sequence, not a geographic interactive map.
- Full station-by-station official reconciliation remains incomplete.
- DMRC total fare, live train status and real-time journey duration are not calculated where verified inputs are unavailable.
- Ad slots remain disabled until a publisher account, consent flow and approved ad configuration are supplied.
