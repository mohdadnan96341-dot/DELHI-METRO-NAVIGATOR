# Build 45 — DTC discovery feature audit

## Scope
- Replaced the two DTC homepage shortcuts with in-app route and stop discovery forms.
- Bus route input is validated and searched with a query constrained to `site:dtc.delhi.gov.in`.
- Bus stop / area input is validated and opened as a Google Maps search.
- External navigation uses HTTPS, `noopener,noreferrer`; input length and character constraints are enforced.
- Hindi/English status messages and accessible live status region are included.

## Data integrity limitation
No verified, machine-readable DTC route/stop timetable dataset was present in Build 44. This build deliberately does not invent route stops, frequencies, fares, first/last bus times, or live service status. Search results and Maps are external discovery aids; operator confirmation is required.

## Validation
- `node --check src/dtc.js`: PASS
- `node --test tests/dtc.test.js`: 2/2 PASS
- `npm run check`: PASS
- `npm test`: 163/163 PASS
