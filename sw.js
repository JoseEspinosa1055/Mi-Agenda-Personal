const CACHE='agenda-v1';
const BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Primero la red, para recibir cambios; sin internet, la copia guardada
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok||r.type==='opaque'){const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
