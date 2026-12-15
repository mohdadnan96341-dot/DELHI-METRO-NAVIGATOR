# Delhi Metro Navigator — Build 07 Final Audit

Release: v0.7.0  
Audit date: 14 December 2026

## Delivered in this milestone

- Added an alternate route comparison: for the same origin/destination, compare the fewest-interchanges objective with the fewest-rail-stops objective. The alternate is shown only when the line/station path differs.
- Added a one-tap switch to the alternative route without re-entering stations.
- Added a print-friendly journey sheet; browser Print / Save as PDF hides planner and directory chrome and preserves route legs and transfer instructions.
- Added direct official travel-information links for DMRC Journey Planner, NMRC, HMRTC and DMRC station contacts.
- Added a repeatable operator-wise network coverage audit (`npm run audit:coverage`) with JSON output.
- Updated package version and service-worker cache to v0.7.0.

## Data reconciliation findings — intentionally not papered over

The Government of NCT of Delhi 2026–27 MRTS report records a 416.488 km network and 303 operator-counted stations: DMRC 271, NMRC 21 and HMRTC 11. DMRC's current network map page is marked updated 13 December 2026. DMRC's public site describes the rounded 416 km / 303-station total as including Aqua Line and Rapid Metro.

The bundled local dataset currently contains:

- 275 unique canonical station-name strings across operators.
- 305 station occurrences across 15 line/branch sequences.
- DMRC: 244 unique canonical strings and 273 sequence occurrences across 13 sequences.
- NMRC: 21 unique canonical strings / 21 occurrences.
- HMRTC: 11 unique canonical strings / 11 occurrences.
- 97 Hindi/alternate aliases; zero alias targets outside the canonical station list.
- One same-name cross-operator overlap: Sikanderpur (DMRC/HMRTC), modelled as a transfer point.

These local counts are not directly interchangeable with the official operator counts. The current DMRC unique-name count is 27 below the official 271 figure; this is an unresolved coverage/name-reconciliation gap, not evidence that exactly 27 physical stations are missing. The app does not claim full official coverage or invent station records to force totals to match. Corridor length figures also differ between source snapshots and must not be used as journey distance.

## Automated validation

- `npm run check`: PASS.
- `npm test`: 50 passed, 0 failed.
- Exhaustive route audit: 275 stations; 75,625 ordered pairs; 0 unreachable pairs; 0 non-adjacent rail segments; 0 direction errors; 0 route-part errors.
- Coverage audit: generated successfully; 0 invalid alias targets; operator overlap explicitly reported.
- HTTP smoke test: 11/11 endpoints returned HTTP 200.

## Security / privacy

- Content Security Policy retained; no inline event handlers or style attributes introduced.
- User input remains escaped before dynamic HTML rendering.
- No new third-party runtime scripts, trackers, analytics, or network API calls were added.
- Print action is user initiated; route storage remains local to the browser/device.
- External official links open with `rel="noopener"`.

## Remaining limitations

- Official DMRC station-name coverage still needs line-by-line reconciliation against the current official network map/contact directory.
- No verified station-to-station track-distance matrix; DMRC journey fare is not guessed.
- No live timetable, train frequency, service disruption, journey duration, platform, gate, GPS, elevator/escalator or accessibility feed.
- No geographically scaled map; station coordinates have not been verified.
- No physical Android-device or real-world field test was performed in this build.

## Sources checked

- DMRC current network map (page states last updated 13 Dec 2026): https://new.delhimetrorail.com/en/network_map
- Government of NCT of Delhi, Schemes/Programmes/Projects 2026–27, Volume I, MRTS network tables: https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf
- DMRC current passenger site / journey planner: https://new.delhimetrorail.com/en
- DMRC station contacts: https://delhimetrorail.com/contact-us
