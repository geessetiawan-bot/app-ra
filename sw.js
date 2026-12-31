// Simpan app di HP supaya tetap terbuka tanpa sinyal. Naikkan V setiap ada versi baru.
const V='appra-v3-1',F=['./','manrope.woff2','leaflet.js','leaflet.css','manifest.webmanifest','logo-192.png','logo-hp-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('appra-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.hostname==='tile.openstreetmap.org'){e.respondWith(ubin(r));return}
 if(u.origin!==location.origin&&!font)return;
 const net=()=>(font?fetch(r):fetch(r.url,{cache:'no-cache'})).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x});
 e.respondWith(font?caches.match(r).then(x=>x||net()):net().catch(()=>caches.match(r).then(x=>x||caches.match('./'))))});
// Potongan peta yang pernah dilihat disimpan (maks 250) supaya tetap tampil tanpa sinyal.
const ubin=async r=>{const c=await caches.open('peta-ubin'),a=await c.match(r);if(a)return a;const x=await fetch(r);if(x.ok){await c.put(r,x.clone());const k=await c.keys();if(k.length>250)await Promise.all(k.slice(0,k.length-250).map(y=>c.delete(y)))}return x};
