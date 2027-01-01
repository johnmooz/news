// Jojo Camping : jeu disponible sans internet (sauf records)
const V='jojo-camping-2',F=['./','index.html','style.css','jeu.js','manifest.webmanifest','img/vignettes.webp','img/icone-192.png','img/icone-512.png','lib/baloo-800.woff2','lib/nunito-700.woff2','lib/nunito-800.woff2','img/site-lac.webp','img/site-sud.webp','img/site-montagne.webp','img/site-landes.webp','img/site-vague.webp','../../scores.js','../../quitter-vr.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('jojo-camping')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&u.pathname.includes('/camping/jeu/')){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
