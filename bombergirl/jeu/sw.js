// Garde BomberGirl sur l'appareil : jouable sans internet après une première visite. En ligne, la dernière version est toujours prise.
const C='bombergirl-v2',L=['./','index.html','manifest.webmanifest','lib/three.min.js','lib/three-extras.js','lib/peerjs.min.js','lib/fredoka.woff2','lib/pressstart.woff2','img/icone.png','img/icone-192.png','img/icone-180.png','img/icone-masque.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(L)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y));}return x;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));});
