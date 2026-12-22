const C='claufin-1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('claufin-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Com internet pega a versão nova; sem internet (ou lenta) abre a que está guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
const hit=()=>caches.match(e.request,{ignoreSearch:true});
e.respondWith(Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]).catch(()=>hit().then(r=>r||net)))});
