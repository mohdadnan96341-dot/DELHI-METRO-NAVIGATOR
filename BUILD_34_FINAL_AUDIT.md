# Build 34 — Final audit (1.14.0)

## New Part 4 scope
Accessibility structure and offline/PWA integrity hardening.

## Results
- `npm run check`: PASS
- `npm test`: 132 PASS / 0 FAIL (126 previous + 6 Build 34 checks)
- Accessibility structure audit: 11/11 PASS
- Offline integrity audit: 10/10 PASS
- Production preflight: 21/21 PASS
- Part 1 station inventory: PASS (274 canonical names, 15 sequences, 305 occurrences, 103 aliases; operator totals DMRC 271 + NMRC 21 + HMRTC 11 = 303)
- Exhaustive route audit: 75,076 ordered station pairs; 0 unreachable, 0 non-adjacent rail segments, 0 direction errors, 0 route-part errors
- Route options audit: 75,076 pairs; 0 invalid options, 0 duplicate options
- Fare safety: 7/7 PASS
- Line inventory, coverage, official-source, station reconciliation and network status audits: PASS
- Security audit: 8/8 PASS
- Mobile HTTP smoke: 16/16 PASS

## Scope limits
No hosting, DNS/domain, Android signing or Play Console access was supplied. No live train position, verified real-time duration, full station facilities, or distance-based DMRC fare is fabricated. The app continues to display no journey distance. It is an independent app, not an official operator product.

## Reproduction
Run `npm run check`, `npm test`, `npm run audit:a11y`, `npm run audit:offline`, `npm run audit:preflight`, and the route/network/security/mobile audit commands listed in `package.json`.
