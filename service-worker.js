const CACHE='delhi-metro-navigator-v1.66.0-build99';
const CACHE_PREFIX='delhi-metro-navigator-';
const ASSETS=['./','./index.html','./privacy.html','./styles.css','./manifest.webmanifest','./icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./src/app.js','./src/compat.js','./src/ads.js','./src/data.js','./src/router.js','./src/route-guidance.js','./src/route-map.js','./data/network.ncr.json','./data/station-aliases.json','./data/station-reconciliation.json','./data/geospatial-sources.json','./data/geospatial-ingestion-status.json','./data/geospatial-coverage-inventory.json','./data/geo-source-verification.json','./data/geospatial-import-validation-policy.json','./data/transport-source-access-matrix.json','./data/transport-dataset-evidence.json','./data/dtc-source-freshness.json','./data/station-information-source-policy.json','./ADS_SETUP.md'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url); if(url.origin!==self.location.origin)return;
 const isNavigation=event.request.mode==='navigate';
 const isAppAsset=/\.(?:js|css|json|html|webmanifest)$/.test(url.pathname);
 if(isNavigation||isAppAsset){
  event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(()=>caches.match(event.request).then(cached=>cached||(isNavigation?caches.match('./index.html'):new Response('Offline',{status:503,statusText:'Offline'})))));
  return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(()=>new Response('Offline',{status:503,statusText:'Offline'}))));
});
