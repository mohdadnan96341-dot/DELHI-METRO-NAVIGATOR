# Delhi Metro Navigator — Build 93 Audit (1.60.0)

## Critical production defect fixed
Build 92 treated `navigator.onLine === false` as a hard application lock. `syncConnectionState()` hid the route result and `styles.css` hid every main section except the offline warning. This is unsafe for a static GitHub Pages/PWA app: all station/network/route data is bundled locally, and some embedded/mobile browser contexts can report offline incorrectly.

Build 93 changes this behavior: offline state is now informational only. Core station search, directory, schematic network and local route calculations remain visible and usable. Only external links/online services require connectivity. Bottom ads remain hidden offline.

## Live deployment mismatch found
The published GitHub Pages URL was checked on 18 December 2026. Its footer identifies the live site as `Final 1.16.0`, while the Library Build 92 archive used as source identifies itself as `1.59.0` / Build 92. The deployed site is therefore not serving the latest archived source. Upload this Build 93 payload to the repository root and wait for Pages to redeploy before expecting the fix to appear online.

## Build identity
- Version: 1.60.0
- Build: 93
- Cache: `delhi-metro-navigator-v1.60.0-build93-offline-safe` (forces old service-worker cache retirement)
- Existing station/network dataset retained unchanged.

## Verification performed
- JavaScript syntax check: all `src/*.js` and service worker passed `node --check`.
- JSON syntax check: manifest and all data JSON files passed.
- HTML ID check: 75 unique IDs, no duplicates.
- Service-worker precache audit: every listed local asset exists.
- Data integrity smoke test: 15 line/branch sequences; 274 unique station names.
- Search smoke tests: `rajiv`, `rajiv chowk`, reversed word order `chowk rajiv`, `kashmiri gate`, `kashmere`, `dwarka sec 21`, `hauz khaz`, and Hindi `राजीव चौक` all return results.
- Route smoke test: Rajiv Chowk → Kashmere Gate resolves and returns a valid route.
- Interchange route options: Rajiv Chowk → Mandi House returns valid option(s).
- Regression guard verifies offline CSS no longer hides all main sections and app logic does not clear route UI when offline.

## Important remaining data limitations (not fabricated)
- DMRC fare requires verified route-distance inputs; those are not present for the sample route, so the app reports fare unavailable rather than inventing a price.
- Verified, current station-to-station travel-time timetable data is not bundled; the app does not fabricate a duration or claim live train status.
- Station coordinates are incomplete/unverified; the network display is schematic, not a geographically accurate map.
- DTC bus route database/live bus tracking is not included; related panels clearly disclose this limitation.
- External operator links and online map searches require internet.

## Browser test limitation
A headless Chromium session was attempted in this execution environment but did not start successfully (environmental DBus/Chromium process issue). Therefore this audit does not claim a successful real-device or browser-interaction test. The published URL was inspected and confirmed to be on an older app version. The app must still be checked on the Android browser after the Build 93 upload and Pages deployment.

## Upload
Extract ZIP and upload the contents directly to the repository root. Do not put them inside an extra folder. Replace the matching runtime files and keep repository-specific `.github` configuration/documentation. Commit to `main`, wait for Pages deployment, then reload the site with a cache-busting refresh.
