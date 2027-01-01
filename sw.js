const CACHE='edicola-v101';const PHOTOS='edicola-foto-v1';const ASSETS=['./','index.html','config.js','manifest.webmanifest','icona-edicola.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(Promise.all([caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k!==PHOTOS).map(k=>caches.delete(k)))),self.registration.pushManager.getSubscription().then(sub=>sub?sub.unsubscribe():null).catch(()=>null)]).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(url.hostname==='images.weserv.nl'){e.respondWith(caches.open(PHOTOS).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>fetch(e.request)));return}
 if(url.origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
