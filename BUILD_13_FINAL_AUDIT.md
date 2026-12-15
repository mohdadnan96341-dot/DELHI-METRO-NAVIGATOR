# Build 13 — complete station directory and coverage discrepancy audit

## Changes
- Removed the arbitrary 100-result cap from the station directory. All matching stations are now shown; the previous cap could hide valid stations from the directory when the search box was empty.
- Added a live result count in Hindi and English.
- Preserved station selection actions, alias matching, route planner, map route sequence, fare safeguards, and fail-closed ad slots.
- Updated PWA cache and visible release version to v0.13.0.

## Verification
- JavaScript syntax checks: PASS.
- Regression suite: see BUILD_13_TEST_REPORT.txt.
- Exhaustive route audit: see BUILD_13_ROUTE_AUDIT.json.
- Coverage reconciliation: see BUILD_13_NETWORK_AUDIT.json.

## Important data finding
- The current local graph contains 273 DMRC station occurrences over 13 line sequences and 244 unique DMRC canonical names.
- The official Delhi Planning 2026-27 network table reports 271 DMRC operator-counted stations. The local occurrence count exceeds the published operator count by 2, while unique canonical names are not directly comparable to operator-counted stations.
- This is a real reconciliation discrepancy, not evidence that 2 specific stations are missing or extra. No station has been silently added or deleted to force the totals to match.
- The integrated dataset currently contains 275 unique names across DMRC, NMRC and HMRTC; it is not certified as a complete official inventory.

## Source references
- DMRC present network: https://delhimetrorail.com/pages/hi/present-network
- DMRC current network map: https://new.delhimetrorail.com/en/network_map
- Government of NCT of Delhi, Planning 2026-27, MRTS network table: https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf
