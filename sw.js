const CACHE='edicola-v55';
const ASSETS=['./','index.html','config.js','manifest.webmanifest','icona-edicola.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(Promise.all([
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))),
  // Pulizia notifiche gol rimosse (26/12/2026): cancella eventuale subscription esistente.
  self.registration.pushManager.getSubscription().then(sub=>sub?sub.unsubscribe():null).catch(()=>null)
]).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r;}).catch(()=>caches.match(e.request)));
});
