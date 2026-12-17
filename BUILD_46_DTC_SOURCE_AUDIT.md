# Build 46 — DTC source integrity and search hardening

- Version: 1.22.0
- Added strict route normalization and input validation (Unicode NFKC, bounded length, route character allowlist).
- Added official DTC Services & Time Table deep-link.
- Route search remains explicitly scoped to dtc.delhi.gov.in.
- Stop lookup uses an encoded Google Maps query and rejects control characters.
- Added a clear source-freshness disclosure: DTC website lists Dec-2026 timetables; OTD public static page reports 20-Jun-2024.
- No stale GTFS feed was silently embedded as current. No live GPS, complete route-stop sequence, fare or ETA is claimed.
- Source references: https://dtc.delhi.gov.in/dtc/services-and-time-table and https://otd.delhi.gov.in/data/static/
