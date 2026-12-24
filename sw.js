// Simpan app di HP supaya tetap terbuka tanpa sinyal. Naikkan V setiap ada versi baru.
const V='appra-v2-8',F=['./','manifest.webmanifest','logo-192.png','logo-hp-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('appra-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
 const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x});
 e.respondWith(font?caches.match(r).then(x=>x||net()):net().catch(()=>caches.match(r).then(x=>x||caches.match('./'))))});
