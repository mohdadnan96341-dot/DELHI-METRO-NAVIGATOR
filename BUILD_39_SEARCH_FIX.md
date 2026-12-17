# Build 39 — Station Search Reliability Fix

## Changes
- Removed the competing native HTML datalist from the route-planner inputs.
- Made the custom station suggestion list render in normal document flow directly below the input, avoiding overlay/clipping issues.
- Added a visible match heading/count to the suggestions panel.
- Kept one-character prefix matching and multi-character substring matching against the station directory and aliases.
- Bumped the service-worker cache key so a deployed Build 39 replaces the previous cached application shell.

## Verification
- JavaScript syntax checks passed.
- Automated test suite: 146 passed, 0 failed.
- Browser automation attempt was blocked by the execution environment's localhost navigation policy; no live-browser pass is claimed.

## Deployment note
Upload the complete contents of this ZIP to the existing GitHub repository, replacing the previous files, then wait for Pages deployment and hard-refresh the site. The service-worker cache key is changed to force the new app shell to install.
