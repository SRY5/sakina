const CACHE='nabd-v2-static-1';
const files=['./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nabd-v2-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 // Cache icons/manifest only. Never cache authenticated application pages, clinical records, SDK or API requests.
 if(e.request.method!=='GET'||u.origin!==location.origin||!files.some(p=>new URL(p,self.registration.scope).pathname===u.pathname))return;
 e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
