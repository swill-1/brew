const V='brew-v3',CORE=['./','index.html','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const net=()=>fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque'))caches.open(V).then(c=>c.put(q,r.clone()));return r});
 if(q.mode==='navigate'){e.respondWith(net().catch(()=>caches.match(q).then(h=>h||caches.match('index.html'))));return}
 e.respondWith(caches.match(q).then(h=>h||net().catch(()=>h)))});
