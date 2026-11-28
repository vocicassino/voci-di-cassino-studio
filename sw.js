const cacheName='vdc-studio-shell-v1';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.add('./'))));
self.addEventListener('activate',event=>event.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('vdc-studio-shell-')&&key!==cacheName).map(key=>caches.delete(key))))])));
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||!event.request.url.startsWith(self.registration.scope))return;
 event.respondWith(fetch(event.request).catch(async()=>await caches.match('./')||Response.error()));
});