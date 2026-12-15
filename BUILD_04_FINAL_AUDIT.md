# Delhi Metro Navigator — Build 04 Final Audit

Release: v0.4.0  
Audit date: 13 December 2026

## Implemented in this milestone
- Integrated NMRC Aqua Line as a separate operator/network, with 21 stations and 29.707 km official corridor length.
- Integrated HMRTC Rapid Metro Gurugram as a separate operator/network, with 11 stations and approximately 11.6 km network length.
- Added the explicit Noida Sector 51 (Aqua) ↔ Noida Sector 52 (DMRC Blue) pedestrian transfer. It is not modelled as one station/platform.
- Added the Sikanderpur interchange between Rapid Metro and DMRC Yellow Line.
- Added 34 new Hindi/alternate station aliases (97 total).
- Route engine now models same-station interchange and walking transfer as different transitions.
- Route results include operator, line name/colour, direction hint, ordered station-by-station steps and transfer instructions.
- Added NMRC's official single-journey station-count fare table, with weekday and Sunday/national-holiday selection.
- Mixed-operator route shows only the verified Aqua Line fare portion and does not invent a total.
- DMRC/Rapid-only fares remain unavailable in-app; official operator planner links are shown.
- Route-specific distance/time remain unfilled until authoritative per-segment data is available. Corridor length is not misrepresented as trip distance.
- Updated PWA cache version and renamed data file to network.ncr.json.

## Network snapshot
- 15 line/corridor sequences.
- 305 line-station occurrences.
- 275 unique canonical station names.
- 97 Hindi/alternate aliases; all 97 resolve to an existing canonical station.
- 27 interchange entries, including the Sector 51–52 pedestrian link.
- 3 operators represented: DMRC, NMRC, HMRTC.

## Verification
- `npm run check`: passed.
- `npm test`: 33 passed, 0 failed.
- `npm run audit:routes`: 75,625 ordered origin/destination pairs checked.
  - Unreachable pairs: 0.
  - Non-adjacent rail segments: 0.
  - Direction errors: 0.
  - Route-part structure errors: 0.
- JSON parsing: all JSON files passed.
- Alias integrity: 97/97 valid targets.
- CSP static checks: passed.
- Local HTTP smoke: 9/9 assets returned HTTP 200.
- ZIP integrity (`unzip -t`): passed.
- Extracted ZIP retest: `npm test` 33/33 passed, `npm run check` passed, and exhaustive route audit repeated with zero route errors.

## Data sources
- DMRC Present Network: https://delhimetrorail.com/pages/hi/present-network
- DMRC Journey Planner: https://new.delhimetrorail.com/en
- DMRC public-transport connectivity: https://backend.delhimetrorail.com/documents/10785/PROMOTING-PUBLIC-TRANSPORT-FOR-BETTER-URBA-_MOBILITY.pdf
- NMRC Station List: https://www.nmrcnoida.com/StationList
- NMRC Present Network: https://www.nmrcnoida.com/Projects/Present-Network
- NMRC Fare Table: https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table
- NMRC Journey Planner: https://www.nmrcnoida.com/Passenger-Information/Journey-Planner-and-Fares
- HMRTC Rapid Metro Sikanderpur–Sector 56: https://hmrtc.org.in/Sikanderpur1.aspx
- HMRTC Rapid Metro Sikanderpur–NH-8: https://hmrtc.org.in/Sikanderpur.aspx
- HMRTC Rapid Metro network document: https://hmrtc.org.in/ReadWriteData/Tenders/HMRTCPB202203R1.pdf
- HMRTC route maps: https://hmrtc.org.in/RouteMaps.aspx
- HMRTC existing network route/DPR: https://hmrtc.org.in/readwritedata/revisedfinaldpr_gurgaonmetro_oct19.pdf

## Important unresolved limits — do not call this travel-certified
1. DMRC Present Network reports 416 km and 303 stations including Aqua and Rapid Metro, while this package has 275 canonical station names. The figures are not reconciled under an identical counting method; local coverage is not certified complete.
2. Exact station-to-station track distances and trip duration are not bundled. No estimates are presented as verified values.
3. Only NMRC Aqua fare bands are calculated. DMRC and Rapid Metro full fare rules are not implemented.
4. No live train timetable, headway, first/last train, service disruption, platform/gate, GPS or accessibility feed.
5. Walking transfer time and current accessibility status at Sector 51–52 are not asserted.
6. Map remains schematic, not geographic.
7. No real Android device/browser field test has been performed. A headless Chromium interaction test was attempted but blocked by the execution environment with ERR_BLOCKED_BY_ADMINISTRATOR; only static HTTP smoke is verified.
8. This is an independent prototype, not an official DMRC/NMRC/HMRTC application.
