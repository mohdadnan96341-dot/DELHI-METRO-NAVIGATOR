# Build 12 — official map access and network-count clarity

## Changes
- Added a direct link to DMRC's current official geographical network map page (updated 13 Dec 2026).
- Reworked the network summary to distinguish local unique station names from official operator-counted totals (DMRC 271, NMRC 21, HMRTC 11).
- Updated the app notice to clearly disclose that coverage reconciliation is still in progress and that this is an independent app.
- Updated dataset source references and PWA cache/version to 0.12.0.
- Kept distance out of the user interface. No unverified fare or journey duration is fabricated.

## Verification
- JavaScript syntax checks, regression tests, exhaustive route-pair audit and network coverage audit run for this release.
- The official DMRC map is opened from the official DMRC page; this app does not claim the static line-sequence view is a geographic map.

## Remaining data limitation
The local dataset still has 275 unique canonical station names and is not yet reconciled to the published operator counts. Official network totals are operator counts, not a unique global station-name total.

## Sources
- https://new.delhimetrorail.com/en/network_map (last updated 13 Dec 2026)
- https://delhimetrorail.com/pages/hi/present-network
- https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf
- https://delhimetrorail.com/fare
