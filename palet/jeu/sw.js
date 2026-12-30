// Palet au bord : jeu disponible sans internet (sauf records et parties en ligne)
const V='palet-au-bord-2',F=['./','index.html','lib/three.min.js','lib/postfx.js','lib/peerjs.min.js','lib/baloo-600.woff2','lib/baloo-800.woff2','lib/nunito-400.woff2','lib/nunito-700.woff2','lib/nunito-800.woff2','manifest.webmanifest','img/icone-192.png','img/icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.includes('/palet/jeu/'))return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
