# Build 98 — Language Toggle और Search Recovery

## आधार
- Build 97 (v1.64.0) की ZIP को आधार बनाया गया।
- 274 अलग स्टेशन नाम, 15 लाइन/शाखा क्रम और route engine डेटा को नहीं बदला गया।

## पहचानी गई समस्या
- Build 97 में `languageBtn` के लिए click handler नहीं था; इसलिए हिन्दी/English बटन निष्क्रिय था।
- Search module पर निर्भर था। यदि ES-module initialization/browser compatibility में त्रुटि हो, तो custom station suggestions नहीं खुलते थे और कोई स्पष्ट fallback नहीं था।

## Build 98 में बदलाव
1. हिन्दी/English toggle handler जोड़ा; `data-hi` / `data-en` टेक्स्ट और मुख्य placeholders अपडेट होते हैं।
2. Classic JavaScript compatibility layer जोड़ी, जो ES-module app initialization न होने पर station JSON को `fetch()` से पढ़कर From/To autocomplete उपलब्ध कराती है।
3. Fallback तभी सक्रिय रहता है जब मुख्य app ने `data-app-ready=true` सेट न किया हो; सामान्य स्थिति में दोहरी autocomplete listeners नहीं चलते।
4. Service-worker cache version `1.65.0-build98` किया और `compat.js` को precache list में जोड़ा।
5. Release title/footer और manifest version अपडेट किए।

## स्थानीय सत्यापन
- `tests/build93-smoke.mjs` — PASS
- `tests/build94-exhaustive-routes.mjs` — PASS
- `tests/build96-regressions.mjs` — PASS (पुराने route regressions, Build 98 metadata सहित)
- `tests/build97-regressions.mjs` — PASS (पूर्व search और cache regressions)
- `tests/build98-regressions.mjs` — PASS
- JavaScript syntax checks — PASS

## शेष सत्यापन
- GitHub Pages पर Build 98 upload/deploy और वास्तविक Chrome/Android browser test अभी आवश्यक है।
- यदि main ES module fail हो, compatibility fallback search suggestions देगा; full route calculation still requires the main app module to initialize successfully.
