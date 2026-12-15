# Build 31 — Part 2 Final Audit

**Release:** 1.11.0  
**Scope:** Route engine, route choices, transfer semantics, operator fare safety, mobile smoke and regression.

## Results
- Regression suite: **119 PASS / 0 FAIL**.
- Syntax checks: PASS.
- Exhaustive route pairs: **75,076**; unreachable 0; non-adjacent rail segments 0; direction errors 0; route-part errors 0.
- Route-option audit: **75,076** pairs; unreachable 0; invalid options 0; duplicate options 0; maximum two distinct options.
- Fare safety: **7/7 PASS**.
- Security: **8/8 PASS**.
- Mobile HTTP smoke: **16/16 PASS**.
- Operator line inventory: DMRC 271 + NMRC 21 + HMRTC 11 = 303 operator-counted station entries; local canonical names remain 274 after deduplication.

## Part 2 deliverables
1. Binary min-heap-backed lexicographic route search.
2. Up to two distinct choices: fewest interchanges and fewest stations.
3. Full station-by-station route leg display, direction terminals, same-station interchanges and explicit walking transfer instructions.
4. Fare handling: official NMRC station-count fare bands, official HMRTC ₹20 flat fare, DMRC distance-based fare only when verified distance is present.
5. Mixed operator route fare clearly marked as separate operator components, not one integrated ticket total.
6. Hindi/English route choice labels and mobile-friendly controls.

## Official fare sources
- DMRC fare calculator and current fare: https://new.delhimetrorail.com/en and https://delhimetrorail.com/fare
- DMRC ticket/fare FAQ: https://delhimetrorail.com/faq-tickets-fare
- NMRC fare table: https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table
- NMRC train timetable: https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Train-Timings

## Honest limitations
- Verified station-to-station rail distance matrix is not included. DMRC total fare therefore remains unavailable in-app; the official DMRC calculator is linked instead.
- Different operators may require separate tickets; app does not claim an integrated cross-operator fare.
- Exact trip duration, live train position, disruption status, and platform/gate feeds are not included.
- No journey distance is displayed in the user interface.
