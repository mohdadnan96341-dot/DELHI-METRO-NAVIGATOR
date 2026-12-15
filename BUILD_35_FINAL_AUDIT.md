# Build 35 Final Audit — Version 1.15.0

## Delivered
- GitHub Actions quality-gate workflow for pushes, pull requests and manual runs.
- Read-only repository permission (`contents: read`); workflow performs validation only and does not deploy.
- Local release-engineering audit with SHA-256 inventory of critical release files.
- Version synchronization across package metadata, PWA manifest, visible footer and service-worker cache.
- Mobile smoke and security audit scripts now report the current package version rather than stale historic build labels.

## Verified locally
- Syntax check: PASS.
- Regression suite: 136 PASS / 0 FAIL.
- Release engineering: 7/7 PASS.
- Accessibility structural audit: 11/11 PASS.
- Offline integrity audit: 10/10 PASS.
- Production preflight: 21/21 PASS.
- Security audit: 8/8 PASS.
- Mobile HTTP smoke: 16/16 PASS.
- Exhaustive routes: 75,076 origin/destination pairs; 0 unreachable; 0 non-adjacent rail segments; 0 direction errors; 0 route-part errors.
- Route options: 75,076 pairs; 0 invalid options; 0 duplicate options.
- Fare safety: 7/7 PASS.
- Line inventory: PASS; DMRC 271 + NMRC 21 + HMRTC 11 = 303 operator-counted entries.
- Coverage: 274 canonical names, 15 line sequences, 305 occurrences, 103 aliases.
- Official-source, station reconciliation, network status and Part 1 inventory audits: PASS.

## CI execution boundary
The GitHub Actions workflow is included in the package, but no GitHub repository was connected in this session. Therefore the hosted workflow itself has not executed; its component commands were executed locally as listed above.

## Product and deployment boundaries
- No domain or hosting account was connected; no live deployment has occurred.
- No Android signing key, AAB/APK, Play Console submission or publication was performed.
- No live train position, guaranteed journey duration, complete gate/platform/facility feed is integrated.
- DMRC fare is not guessed without verified station-to-station distance; no journey distance is displayed.
- Cross-operator fares are not presented as a single integrated ticket.
- This is an independent route-planning PWA, not an official operator app.
