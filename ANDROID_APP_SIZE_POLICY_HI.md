# Android ऐप का आकार — गुणवत्ता नीति

हमारा पसंदीदा लक्ष्य Google Play से इंस्टॉल होने वाले ऐप के device-specific डाउनलोड के लिए 15 MB या कम है। यह लक्ष्य है, अभी मापा हुआ आकार नहीं।

- CI में unsigned release AAB बनाया जाएगा और उसकी container file size रिपोर्ट होगी।
- AAB फ़ाइल का आकार Google Play द्वारा किसी खास डिवाइस को दिए जाने वाले डाउनलोड आकार के बराबर नहीं है। इसलिए AAB के container size पर 35 MB hard-fail gate नहीं लगाया जाएगा।
- Debug APK का आकार Play Store के optimized download आकार के बराबर नहीं माना जाएगा।
- सही device-specific अनुमान Play Console / App Bundle Explorer या bundletool के device-spec आधारित size report से सत्यापित होगा।
- APK पर अलग hard-limit जाँच उपलब्ध है, लेकिन debug APK को अंतिम Play download size नहीं माना जाएगा।
- ऐप छोटा करने के लिए station data, route logic, offline essentials, accessibility या सुरक्षा नहीं हटाई जाएगी।
- Release AAB इस CI में unsigned होगा; Play Store release के लिए सुरक्षित signing configuration और upload key अलग से आवश्यक है।
