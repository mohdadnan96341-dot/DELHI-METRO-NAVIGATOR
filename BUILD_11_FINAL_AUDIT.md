# Build 11 — route-map and monetization readiness

## Changes
- Replaced the flat horizontal selected-route chips with a line-coloured, station-by-station vertical route map, including explicit interchange cards and direction labels.
- Added two reserved non-blocking advertising placements.
- Added a fail-closed advertising configuration module. Ads remain disabled; no third-party advertising request is sent. Enabling requires approved publisher/slot IDs, a compliant consent flow, provider CSP changes and a published privacy notice.
- Added privacy notice template and ad setup instructions.
- Bumped PWA cache to v0.11.0 and precached the ads module.

## Verification
- Syntax checks: PASS.
- Unit/regression tests: 35 PASS / 0 FAIL.
- Exhaustive routing: 275 canonical stations, 75,625 ordered pairs, 0 unreachable pairs, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors.
- Network coverage audit: PARTIAL RECONCILIATION REQUIRED. Dataset has 275 unique canonical names across 15 line sequences; do not claim this is a complete current official network inventory.

## Limitations / release blockers
- Official network coverage still requires reconciliation against the latest operator source data.
- DMRC fare is not calculable for all routes without verified station-to-station fare inputs; app avoids guessed totals.
- Real-time arrivals, disruptions and live operating status are not implemented.
- Advertising is only prepared, not live. Publisher approval, IDs, consent management, privacy review and provider CSP integration remain necessary.
- This is a web/PWA ZIP. It has not been deployed to public hosting or Play Store. Owner-controlled hosting/developer credentials are required for publication.
