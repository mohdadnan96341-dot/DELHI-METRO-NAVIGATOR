# Delhi Metro Navigator — Build 94 Audit (1.61.0)

## Build 94 में क्या सुधारा गया
- Build 93 के सभी runtime assets और offline-safe behavior बरकरार रखे गए।
- PWA manifest, footer और service-worker cache को 1.61.0 / Build 94 पर अपडेट किया गया, ताकि पुराने Build 93 cache से भ्रम न रहे।
- नेटवर्क सेक्शन में DMRC के आधिकारिक भौगोलिक नेटवर्क मैप का स्पष्ट, अलग लिंक जोड़ा गया। ऐप का अपना इंटरैक्टिव नेटवर्क अभी भी स्कीमैटिक है; उसे भौगोलिक नक्शा बताकर प्रस्तुत नहीं किया गया।
- सभी ordered origin-destination pairs पर route regression test जोड़ा गया।

## विस्तृत परीक्षण
- 274 canonical station names; 15 operational line/branch sequences.
- 75,076 ordered origin-destination pairs (274 × 274) — सभी के लिए route/valid documented walkway resolution मिला।
- अधिकतम मिला route 70 station-count; अधिकतम 3 interchanges.
- 8 Hindi/Roman spelling and word-order search regression queries passed.
- DMRC fare test confirms no total fare is fabricated when verified station-to-station distance is absent.
- Original Build 93 smoke test retained.
- JavaScript syntax, JSON syntax, HTML ID uniqueness and service-worker precache existence are checked below.

## डेटा/सुविधा सीमाएँ जिन्हें ईमानदारी से दिखाना जरूरी है
- DMRC का प्रकाशित किराया दूरी-आधारित है; app में प्रत्येक route segment की verified track distance नहीं है, इसलिए app DMRC fare total नहीं गढ़ता। आधिकारिक fare page: https://delhimetrorail.com/fare
- NMRC Aqua Line fare bands मौजूद हैं; inter-operator route में अलग टिकट/किराया लागू हो सकता है।
- Actual journey duration, live train position, disruptions, first/last train, platform, gate and station accessibility data को live/verified रूप में ऐप में उपलब्ध नहीं बताया गया है।
- ऐप का local map line-order schematic है। सभी 274 stations के लिए complete verified coordinates नहीं हैं; इसलिए नकली geographic positions नहीं दिखाई जातीं। DMRC official map: https://new.delhimetrorail.com/en/network_map (last updated 14 Dec 2026 per DMRC page).
- DTC full verified route/stop dataset and live GPS tracking are not included. DTC panels link to external sources and disclose the limitation.
- This is an independent journey aid, not an official DMRC/NMRC/HMRTC application.

## Verification boundary
- Automated data and route-graph tests pass.
- This environment has not completed a real Android-device/browser end-to-end session.
- Live GitHub Pages deployment has not been changed by this ZIP. Build 94 must be uploaded and the Pages deployment checked before claiming the live site is fixed.

## Upload
Extract this ZIP and upload its contents to the repository root (not the ZIP itself). Preserve `src/`, `data/`, `icons/`, and `tests/` folders. Keep repository-specific `.github` workflows/settings. Commit, wait for GitHub Pages deployment, then reload the site and confirm the footer says `Final 1.61.0 · Build 94`.
