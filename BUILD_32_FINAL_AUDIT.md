# Build 32 — Final audit (Version 1.12.0)

**Scope:** Part 3 — mobile-first home, route planner interaction, station search, network map filtering and responsive design.

## Results

| Check | Result |
|---|---:|
| Syntax check | PASS |
| Automated regression tests | 124 PASS / 0 FAIL |
| Exhaustive routes | 75,076 pairs; zero route defects |
| Route option audit | 75,076 pairs; zero invalid/duplicate options |
| Fare safety | 7/7 PASS |
| Operator line inventory | PASS (271 + 21 + 11 = 303) |
| Local coverage | 274 names / 15 sequences / 305 occurrences / 103 aliases |
| Station reconciliation | PASS |
| Network status | PASS |
| Security | 8/8 PASS |
| Part 1 inventory | PASS |
| Mobile HTTP smoke | 16/16 PASS |

## UI/UX delivered

- Section navigation for route planner, station directory and network map.
- Live origin/destination suggestions with keyboard support.
- Clear route and query-string reset.
- Network map line/station search and station-to-planner selection.
- Responsive mobile spacing, touch targets, focus states and reduced-motion support.

## Known limitations (not hidden)

- No journey distance shown in the UI.
- No verified DMRC total fare without station-to-station rail distance.
- No live train tracking, actual journey-time estimate, gates, platforms or complete facilities feed.
- Proposed GMRL corridor remains excluded.
- Not an official DMRC/NMRC/HMRTC app; hosting, APK/AAB and Play Store release are not completed.

## Audit note

All component audits were executed individually. The monolithic `npm run audit:release` pipeline was not used as a single completion claim; the listed component checks and regression suite were run and passed separately.
