# Build 23 — Station directory usability

## Delivered
- Operator filter: DMRC, NMRC, HMRTC.
- Line filter populated from the actual route dataset.
- Combined search across canonical station names, line names and known aliases.
- Station detail panel with dataset-backed operator, line membership and interchange status.
- Mobile responsive controls and explicit disclosure that gate/platform/facility data is not verified.

## Validation
- Syntax check: pass.
- Regression suite: see `reports/BUILD_23_FULL_AUDIT_OUTPUT.txt`.
- Exhaustive ordered station-pair route audit: see `reports/BUILD_23_ROUTE_AUDIT.json`.
- Network coverage and official-source audits: see `reports/BUILD_23_COVERAGE_AUDIT.json` and `reports/BUILD_23_OFFICIAL_SOURCE_AUDIT.json`.
- Security audit: see `reports/BUILD_23_SECURITY_AUDIT.json`.

## Known limits retained honestly
- DMRC station-by-station reconciliation remains partial.
- No verified live train feed, real-time journey duration, or complete gates/platform/facilities dataset is bundled.
- No distance is displayed in the journey UI.
- Ads remain consent-gated and disabled until publisher configuration exists.
