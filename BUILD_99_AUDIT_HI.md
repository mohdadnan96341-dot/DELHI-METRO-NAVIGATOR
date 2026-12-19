# Build 99 — भाषा और Search की अंतिम मरम्मत (Build 98 correction)

## Build 98 की अतिरिक्त जाँच में मिली गलती
- Build 98 में नया भाषा Handler जोड़ने के बावजूद पुराना Handler भी बचा हुआ था। एक क्लिक पर दोनों Handler चल सकते थे।
- पुराना Handler सभी `[data-hi]` elements को `textContent` से बदलता था; जिनमें English value नहीं थी, उनका टेक्स्ट मिट सकता था।
- Compatibility fallback में suggestion चुनने पर pointer और click दोनों घटनाओं से दोहरा selection हो सकता था।

## Build 99 में सुधार
1. पुराने duplicate/destructive language Handler को हटाया।
2. एकमात्र main language Handler को app initialization के अंत में register किया; app ready flag उसके तुरंत बाद set होता है।
3. Hindi/English text केवल उन्हीं elements में बदला जाता है जिनमें दोनों `data-hi` और `data-en` मौजूद हैं; nested icons/markup सुरक्षित रहते हैं।
4. खुले station details panel को language switch पर refresh किया।
5. Fallback language/search केवल तब चलता है जब main app initialize न हुआ हो।
6. Fallback station JSON load होने तक loading state दिखाता है; load failure पर स्पष्ट संदेश देता है।
7. Fallback suggestions single click activation से चुने जाते हैं।
8. Service-worker cache version `1.66.0-build99` किया।

## स्थानीय सत्यापन
- Build 93 smoke: PASS
- Build 94 exhaustive route audit: 75,076 ordered station pairs PASS
- Build 96 route regressions: PASS
- Build 97 search/UI regressions: PASS
- Build 98 language/fallback regressions (updated release guards): PASS
- Build 99 focused regression: PASS
- JavaScript syntax checks: PASS
- Chromium/Playwright fallback browser test: PASS — language toggle, station data fetch, suggestions display and selection.
- 274 station names and route smoke: PASS

## सीमाएँ
- इस environment में स्थानीय HTTP/file browser navigation administrator policy से blocked रही; इसलिए पूर्ण ES-module app का end-to-end browser launch यहाँ सत्यापित नहीं हो सका।
- GitHub Pages पर अपलोड/deployment और user के Chrome/Android में वास्तविक परीक्षण अभी बाकी है। Live site को अभी working घोषित नहीं किया गया है।
- आधिकारिक fare data उपलब्ध न होने पर fare अनुमान नहीं गढ़ा जाता।
