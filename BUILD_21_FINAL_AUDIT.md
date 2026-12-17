# Build 21 — Station reconciliation ledger and count clarity

## Delivered
- Added a structured station reconciliation ledger (`data/station-reconciliation.json`) with official operator totals, local inventory metrics, source evidence, open discrepancies and a strict admission policy for new stations.
- Added a visible app panel that distinctly displays **303 official operator-counted stations** and **275 distinct station names currently in the app**. It explicitly explains these are different counting units.
- Added a dedicated automated audit and regression tests.
- Added DMRC current train-frequency, NMRC station-list, HMRTC route-map and GNCTD 2026-27 network references.
- Preserved existing route data; no unverified or under-construction stations were inserted.

## Findings
- Official GNCTD operator totals: DMRC 271 + NMRC 21 + HMRTC 11 = 303.
- Local app data: 275 unique canonical names, 15 line sequences, 305 station occurrences and 97 aliases.
- NMRC: 21 local station entries match the official NMRC station list count.
- HMRTC: 11 local entries match the published operator count; exact station order remains subject to further primary-source verification.
- DMRC: local sequences contain 273 station occurrences and 244 unique names across 13 sequences. These metrics do not reconcile to the official 271 operator count. The difference is recorded as OPEN; no guessed 27-station list or phantom stations were added.
- DMRC's published train-frequency table lists service sections for the Magenta Majlis Park–Deepali Chowk extension and Pink Maujpur–Shiv Vihar extension. This is evidence of corridor operation, not a complete inventory.

## Validation
- Syntax checks: PASS.
- Regression tests: **73 PASS / 0 FAIL**.
- Exhaustive route audit: **75,625 ordered pairs**, 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors.
- Coverage audit: no invalid alias targets; reconciliation remains partial.
- Official-source audit: 12 source references, 5 disclosed limitations.
- Build 21 station audit: **8/8 checks PASS**, status `PASS_WITH_OPEN_RECONCILIATION`.

`PASS_WITH_OPEN_RECONCILIATION` means the ledger is internally consistent while the DMRC station-by-station inventory remains explicitly unresolved; it does not mean official coverage is complete.

## Official references
- GNCTD 2026-27 MRTS network table: https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf
- DMRC train frequency / service sections: https://delhimetrorail.com/train-frequency
- NMRC station list: https://www.nmrcnoida.com/StationList
- HMRTC route maps: https://hmrtc.org.in/RouteMaps.aspx
