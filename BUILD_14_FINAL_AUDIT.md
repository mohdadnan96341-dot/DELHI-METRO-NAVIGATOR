# Build 14 — fare transparency and release audit cleanup

## Changes
- Added a direct link to the current official DMRC journey/fare calculator, alongside the DMRC published fare table and NMRC fare table.
- Kept fare output fail-closed: DMRC total is not invented where verified route distance is unavailable in the local data.
- Retained NMRC's published station-band fare calculation and Rapid Metro flat fare handling as separately modelled operators.
- Updated package, visible footer, and service-worker cache to v0.14.0.
- Corrected stale test naming and added regression tests for official fare links, no fabricated DMRC totals, and no visible distance field.

## Verification
- `npm run check`
- `npm test`
- `npm run audit:routes`
- `npm run audit:coverage`

## Remaining limitations
- DMRC fare calculator is linked, not reverse-engineered. A local exact DMRC fare requires an officially sourced route-distance matrix or authorized fare API.
- Official station coverage reconciliation remains partial. Do not treat operator-counted station occurrences as unique station-name totals.
- The in-app network view is a line-sequence schematic; the official geographical DMRC map remains linked externally.
- Live train status and precise real-time journey duration are not provided.
