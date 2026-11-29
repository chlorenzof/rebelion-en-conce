// Guarda el juego en el teléfono para jugar sin internet
const C='conce-v6-10';
const FILES=['./','index.html','manifest.webmanifest','icono-180.png','icono-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.headers.get('range'))return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&!/\.mp4$/.test(e.request.url)){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n})))});
