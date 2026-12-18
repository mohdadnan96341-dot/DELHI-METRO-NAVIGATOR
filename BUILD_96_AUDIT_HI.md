# Build 96 — सुधार और परीक्षण रिपोर्ट

## आधार
- Build 95 Core Only ZIP से काम शुरू किया गया।
- ऐप का दायरा वही रखा: स्टेशन सर्च, मेट्रो रूट, इंटरचेंज और लाइन/स्टेशन डायरेक्टरी।
- स्टेशन डेटा में कोई नया स्टेशन/लाइन/किराया/समय नहीं जोड़ा गया।

## किए गए सुधार
1. **Multi-stop waypoint transfer:** अब `findRouteThrough()` हर अनिवार्य waypoint पर पिछले सेगमेंट की अंतिम लाइन और अगले सेगमेंट की शुरुआती/transfer-origin लाइन का मिलान करता है। लाइन बदलने पर उसी waypoint पर transfer part जोड़ा जाता है।
2. **Via API consistency:** `findRouteVia()` अब उसी सुरक्षित multi-stop composition logic का उपयोग करता है।
3. **Branch vs interchange classification:** स्टेशन डायरेक्टरी अब केवल अलग network IDs को interchange मानती है। एक ही network की शाखाओं का junction गलत तरीके से अलग-अलग लाइन इंटरचेंज नहीं दिखता।
4. **Guidance:** branch change और वास्तविक network interchange के लिए अलग हिन्दी/अंग्रेज़ी निर्देश।
5. **Release metadata:** title/footer/manifest/service worker cache version Build 96 / 1.63.0 पर एकसमान।
6. **Regression tests:** waypoint पर line handoff, transfer guidance, branch/interchange classification और release metadata की जाँच।

## परीक्षण परिणाम
- `node tests/build93-smoke.mjs` — PASS
- `node tests/build94-exhaustive-routes.mjs` — PASS (75,076 ordered origin/destination pairs)
- `node tests/build96-regressions.mjs` — PASS
- JavaScript syntax checks — PASS

## सीमाएँ / अभी बाकी सत्यापन
- वास्तविक Android Chrome / installed PWA पर परीक्षण इस ZIP से नहीं किया जा सकता; अपलोड के बाद डिवाइस पर जाँचना होगा।
- GitHub Pages live deployment अभी सत्यापित नहीं है।
- वास्तविक भौगोलिक मैप, लाइव ट्रेन, सत्यापित यात्रा समय और DMRC दूरी-आधारित किराया डेटा के अभाव में उपलब्ध नहीं बताए जाते।
- ऐप अभी स्वतंत्र सहायक है, DMRC/NMRC/HMRTC का आधिकारिक ऐप नहीं।
