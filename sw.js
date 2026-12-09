/* 희망 집계 웹앱: 화면은 늘 인터넷에서 새로 받고(업데이트 바로 반영), 인터넷이 끊겼을 때만 안내 화면을 보여 줘요. */
const C='hope-app-v2',OFF='offline.html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll([OFF,'icons/hope-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith(fetch(e.request).catch(()=>caches.match(OFF)))});
