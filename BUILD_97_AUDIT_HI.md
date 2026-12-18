# Build 97 — Search और Mobile Home सुधार

## आधार
- Build 96 (v1.63.0) की ZIP को आधार बनाया गया।
- स्टेशन/लाइन डेटा नहीं बदला गया: 274 अलग स्टेशन नाम और 15 लाइन/शाखा क्रम बरकरार।

## Build 97 में बदलाव
1. **Mobile touch search:** From/To स्टेशन सुझावों के चयन के लिए `pointerdown` handling जोड़ी गई, ताकि Android पर सुझाव दबाने के बाद blur/click क्रम से चयन न टूटे। Keyboard selection भी बरकरार है।
2. **Cache refresh fix:** Service worker अब navigation, HTML, JavaScript, CSS और JSON के लिए network-first रणनीति अपनाता है। पुरानी cached app files के कारण पुराना UI/पुराना search code दिखने की समस्या घटती है। Offline होने पर cached fallback उपलब्ध है।
3. **Explore-first home:** Explore कार्ड पहले स्क्रीन पर लाए गए। केवल चार मुख्य विकल्प रखे: Route, Fare, Stations & Interchanges, Metro Map। अनावश्यक अतिरिक्त कार्ड और user-facing ad configuration panel हटाए गए।
4. **Compact card layout:** मोबाइल स्क्रीन के लिए दो-कॉलम कार्ड और touch-friendly search suggestion styling।
5. **Release version:** 1.64.0 / Build 97; service-worker cache key भी बदली गई।

## परीक्षण
- `node tests/build93-smoke.mjs` — PASS
- `node tests/build94-exhaustive-routes.mjs` — PASS: 75,076 ordered origin/destination pairs
- `node tests/build96-regressions.mjs` — PASS: Build 96 route regression set retained on Build 97
- `node tests/build97-regressions.mjs` — PASS: 274 stations, 5 search queries, route smoke, Explore-first layout, touch handler, network-first cache strategy
- JavaScript syntax checks — PASS

## शेष सत्यापन
- GitHub Pages पर Build 97 अपलोड और Android Chrome पर वास्तविक device test अभी बाकी है।
- लाइव fare, train running status, exact duration, gate/platform और full geographic coordinates को बिना सत्यापित स्रोत के नहीं दिखाया जाता।
- विज्ञापन अभी disabled हैं; स्वीकृत publisher ID, ad slot और consent setup के बिना कोई ad load नहीं होगा।
