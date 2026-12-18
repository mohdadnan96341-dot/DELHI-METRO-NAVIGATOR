// Advertising integration: opt-in only; publisher credentials are configured at release time.
const AD_CONFIG = Object.freeze({
  enabled: false,
  provider: 'adsense',
  publisherId: '', // Replace with approved ca-pub-XXXXXXXXXXXXXXXX
  slots: { bottom: '' }, // Replace with approved numeric AdSense slot IDs
  testMode: true
});
const KEYS = { enabled: 'dmn-ads-enabled-v1', consent: 'dmn-ad-consent-v1' };
const $ = id => document.getElementById(id);
const validPublisher = id => /^ca-pub-[0-9]{16}$/.test(id);
const validSlot = id => /^[0-9]{6,}$/.test(id);
function read(key) { try { return localStorage.getItem(key) === 'true'; } catch { return false; } }
function status(message) { const el=$('adsStatus'); if(el) el.textContent=message; }
function hideSlots() { document.querySelectorAll('[data-ad-slot]').forEach(el => { el.hidden=true; el.replaceChildren(); }); document.body.classList.remove('has-bottom-ad'); }
function loadAds() {
  hideSlots();
  if (!AD_CONFIG.enabled || AD_CONFIG.testMode || !validPublisher(AD_CONFIG.publisherId)) {
    status('विज्ञापन विकल्प मौजूद है; प्रकाशक ID और स्वीकृत स्लॉट जोड़ने के बाद विज्ञापन चलेंगे।'); return;
  }
  if (!read(KEYS.enabled) || !read(KEYS.consent)) { status('विज्ञापन बंद हैं या सहमति नहीं मिली है।'); return; }
  if (!document.querySelector('script[data-dmn-ads]')) {
    const script=document.createElement('script'); script.async=true; script.crossOrigin='anonymous';
    script.dataset.dmnAds='true'; script.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CONFIG.publisherId}`;
    script.onload=renderSlots; script.onerror=()=>status('विज्ञापन सेवा अभी उपलब्ध नहीं है।'); document.head.append(script);
  } else renderSlots();
}
function renderSlots() {
  for (const [name,slot] of Object.entries(AD_CONFIG.slots)) {
    if (!validSlot(slot)) continue;
    const host=document.querySelector(`[data-ad-slot="${name}"]`); if(!host) continue;
    host.replaceChildren(); const label=document.createElement('span'); label.className='ad-label'; label.textContent='विज्ञापन'; host.append(label); const ins=document.createElement('ins'); ins.className='adsbygoogle';
    ins.dataset.adClient=AD_CONFIG.publisherId; ins.dataset.adSlot=slot;
    ins.dataset.adFormat='auto'; ins.dataset.fullWidthResponsive='true'; host.append(ins); host.hidden=false; document.body.classList.add('has-bottom-ad');
    try { (window.adsbygoogle=window.adsbygoogle||[]).push({}); } catch { host.hidden=true; host.replaceChildren(); }
  }
  status('विज्ञापन सेटिंग लागू हैं।');
}
function syncControls() {
  if($('adsEnabled')) $('adsEnabled').checked=read(KEYS.enabled);
  if($('adsConsent')) $('adsConsent').checked=read(KEYS.consent);
}
$('saveAdPreferences')?.addEventListener('click',()=>{
  const enabled=!!$('adsEnabled')?.checked, consent=!!$('adsConsent')?.checked;
  try { localStorage.setItem(KEYS.enabled,String(enabled)); localStorage.setItem(KEYS.consent,String(consent)); }
  catch { status('ब्राउज़र सेटिंग सेव नहीं कर सका।'); return; }
  loadAds();
});
syncControls(); if(navigator.onLine) loadAds(); window.addEventListener('online',loadAds); window.addEventListener('offline',hideSlots);
