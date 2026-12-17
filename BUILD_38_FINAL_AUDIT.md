# Build 38 Final Audit — v1.17.0

## Delivered
- Desktop dashboard reorganized into three functional areas: journey planner, searchable metro line/station network, and network overview.
- Responsive layout collapses to two columns on medium screens and one column on phones.
- Station autocomplete now returns every matching station rather than truncating to seven suggestions.
- A single Latin letter filters all station names beginning with that letter; multi-character searches prioritize prefix matches and then include partial matches.
- Station aliases are included in search and results are deduplicated by the canonical station directory.
- Suggestions show associated line names and support touch, mouse, ArrowUp/ArrowDown, Enter and Escape.
- Accessible combobox/listbox state is announced through ARIA attributes.
- PWA cache, manifest, footer and package versions synchronized to 1.17.0.

## Verification
- `npm run check`: PASS.
- `npm test`: 145/145 PASS.
- `npm run audit:routes`: 75,076 origin/destination pairs; 0 unreachable pairs; 0 non-adjacent rail segments; 0 direction errors; 0 route-part errors.
- `npm run audit:route-options`: 75,076 pairs; 0 unreachable; 0 invalid options; 0 duplicate options; PASS.
- `npm run audit:fare-safety`: 7/7 PASS.
- `npm run audit:lines`: operator line inventory and totals PASS.
- `npm run audit:coverage`: 274 canonical names, 15 line sequences, 305 station occurrences, 103 aliases; reconciliation PASS.
- `npm run audit:sources`: source inventory and documented limitations emitted.
- `npm run audit:stations`: PASS.
- `npm run audit:network-status`: PASS.
- `npm run audit:security`: 8/8 PASS.
- `npm run smoke:mobile`: 16/16 PASS.
- `npm run audit:preflight`: 21/21 PASS.
- `npm run audit:a11y`: 11/11 PASS.
- `npm run audit:offline`: 10/10 PASS.
- `npm run audit:release-engineering`: 7/7 PASS.

## Honest release limitations
- This is an installable Progressive Web App (PWA), not a signed Android APK. Chrome installation requires the site to be deployed over HTTPS.
- Live train locations, verified live journey duration, gate/platform data and full station facilities are not integrated.
- DMRC total fare is not guessed where verified route-distance inputs are unavailable.
- The route-options audit is exhaustive and passed separately; do not interpret local tests as a live DMRC service validation.
