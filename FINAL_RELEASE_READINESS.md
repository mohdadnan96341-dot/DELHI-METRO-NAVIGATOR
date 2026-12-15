# Delhi Metro Navigator 1.8.0 — Release readiness

## Ready in the source package
- Hindi/English station-to-station route planner for the bundled 275-name local dataset.
- 15 line/branch sequences, 305 line-sequence occurrences, 97 aliases.
- DMRC, NMRC Aqua and existing HMRTC Rapid Metro kept as separate operators.
- Explicit Aqua Sector 51 ↔ DMRC Sector 52 walking transfer.
- Route direction, interchange guidance, route sharing and print/PDF handoff.
- NMRC Aqua fare bands and Rapid Metro fare handling; DMRC total withheld without verified route distance.
- Consent-gated optional ads, privacy page, offline PWA shell and installable manifest.
- Current official combined DMRC public headline and dated GNCTD planning breakdown clearly distinguished.
- Separate proposed GMRL 27-station corridor excluded from operational routing.

## Audit status
- Regression tests: 78 PASS / 0 FAIL.
- Exhaustive route pairs: 75,625; unreachable 0; non-adjacent segments 0; direction errors 0; route-part errors 0.
- Network status checks: 9/9 PASS, with DMRC reconciliation intentionally still open.
- Security checks: 8/8 PASS.
- ZIP integrity and HTTP smoke are recorded in the Build 22 release report.

## Still not complete / external blockers
- DMRC station-by-station reconciliation remains partial. Local 275 names are not certified as full official coverage.
- No official real-time train-position or live disruption feed is integrated.
- Exact station-to-station DMRC distance matrix, journey duration, complete gates/platforms/facilities and GPS-nearest-station are not bundled.
- Real ads require approved publisher account, consent review, and publisher/slot IDs.
- Public deployment requires owner-controlled HTTPS hosting/domain.
- Play Store submission requires package ID, signing assets, Digital Asset Links and owner Play Console access. This ZIP is not an APK/AAB and is not published.
