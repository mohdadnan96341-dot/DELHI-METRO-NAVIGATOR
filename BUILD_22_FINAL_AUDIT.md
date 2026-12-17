# Build 22 — Integrated network confidence and journey guidance

## Delivered
- Updated release to 1.7.0.
- Added current DMRC combined network headline (416 km / 303 stations) as a separate, dated source frame.
- Retained the GNCTD FY 2026-27 operator breakdown as a planning snapshot, not a current live operator split.
- Added official GMRL project classification: 27 stations / 28.5 km sanctioned or proposed corridor is separate from the existing Rapid Metro and excluded from passenger routing.
- Clarified that local 275 distinct names and 305 line-sequence occurrences are app data metrics, not an official complete inventory.
- Added route summary context showing metro sections and operators while continuing to avoid unverified duration estimates.
- Added network-status audit for graph integrity, alias validity, line sequence integrity, operator coverage, current source frame, and planned-project exclusion.
- Preserved consent-gated advertising, privacy policy, PWA offline shell, and official operator links.

## External source findings
- DMRC current public present-network page: 416 km / 303 stations including Aqua Line and Rapid Metro Gurugram.
- NMRC Present Network: Aqua Line comprises 21 stations.
- GMRL: separate 28.5 km corridor with 27 proposed stations; not added to operational routes.
- GNCTD FY 2026-27 planning report: dated operator breakdown 271 + 21 + 11 = 303.

## Known limitations
- DMRC station-by-station reconciliation remains open; no guessed stations were inserted.
- Exact DMRC station-to-station distance matrix is not verified, so total DMRC fare may remain unavailable.
- Live train location/status feed, exact real-time duration, platform/gate/facility dataset and GPS-nearest-station are not integrated.
- Website deployment and Play Store submission still require owner-controlled domain, signing assets and Play Console access.

## Validation
See `reports/BUILD_22_NETWORK_STATUS_AUDIT.json`, `reports/BUILD_22_ROUTE_AUDIT.json`, `reports/BUILD_22_COVERAGE_AUDIT.json`, and `reports/BUILD_22_SECURITY_AUDIT.json`.
