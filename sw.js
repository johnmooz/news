/* sw.js — Appli « Mes jeux » (portail ajouté à l'écran d'accueil)
   - en ligne : toujours la dernière version des pages
   - hors connexion : les pages déjà ouvertes une fois dans l'appli
   - ajoute appli.js (bouton de retour au portail) aux pages, sans modifier les fichiers
   Installé seulement quand le portail est ouvert comme une appli (voir index.html). */
const CACHE = "mes-jeux-v1";
const ACCUEIL = new URL("index.html", self.registration.scope).href;
const DEPART = ["index.html", "appli.js", "manifest.webmanifest", "icones/icone-192.png"];
const DEPART_CDN = [
  "https://cdn.tailwindcss.com/",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-solid-900.woff2",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/webfonts/fa-brands-400.woff2"
];
const CDN = ["cdn.tailwindcss.com", "cdnjs.cloudflare.com", "cdn.jsdelivr.net", "unpkg.com", "fonts.googleapis.com", "fonts.gstatic.com"];
const MAX = 15 * 1024 * 1024;   // pas de fichier de plus de 15 Mo en réserve
const ATTENTE = 5000;           // réseau très lent : on sert la copie gardée

const cle = u => { const x = new URL(u); x.search = ""; x.hash = ""; if (x.pathname.endsWith("/")) x.pathname += "index.html"; return x.href; };

async function garder(k, rep) {
  if (!(rep.ok || rep.type === "opaque") || rep.status === 206) return;
  if (Number(rep.headers.get("content-length")) > MAX) return;
  try { await (await caches.open(CACHE)).put(k, rep); } catch (e) { /* plus de place : tant pis */ }
}

async function chercherCdn(url) {
  try { return await fetch(url, { mode: "cors", credentials: "omit" }); }
  catch (e) { return fetch(url, { mode: "no-cors", credentials: "omit" }); }
}

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(DEPART.map(u => new Request(u, { cache: "no-cache" })));
    await Promise.all(DEPART_CDN.map(u => chercherCdn(u).then(r => garder(u, r)).catch(() => {})));
  })());
});

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith("mes-jeux-") && n !== CACHE) await caches.delete(n);
  await self.clients.claim();
})()));

async function avecRetour(rep, url) {
  if (cle(url) === ACCUEIL || !rep.ok || !(rep.headers.get("content-type") || "").includes("text/html")) return rep;
  const h = new Headers(rep.headers);
  h.delete("content-length"); h.delete("content-encoding");
  const src = new URL("appli.js", self.registration.scope).href;
  return new Response(await rep.text() + '\n<script src="' + src + '"></script>', { status: rep.status, statusText: rep.statusText, headers: h });
}

const horsLigne = () => new Response('<!DOCTYPE html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Hors connexion</title>' +
  '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#020617;color:#f1f5f9;font:18px/1.5 system-ui;text-align:center}main{padding:24px;max-width:420px}a{display:inline-block;margin-top:12px;padding:14px 22px;border-radius:14px;background:#6366f1;color:#fff;font-weight:700;text-decoration:none}</style>' +
  '<main><h1>Pas de connexion</h1><p>Cette page n’a pas encore été ouverte dans l’appli. Ouvre-la une fois avec Internet pour la retrouver ici hors connexion.</p><a href="' + ACCUEIL + '">Retour au portail</a></main></html>',
  { status: 503, headers: { "content-type": "text/html; charset=utf-8" } });

async function duSite(e) {
  const req = e.request, page = req.mode === "navigate", k = cle(req.url);
  const reseau = fetch(req).then(rep => {
    if (rep.ok) e.waitUntil(garder(k, rep.clone()));
    return rep;
  });
  let rep;
  try {
    const copie = page && await caches.match(k);
    rep = copie ? await Promise.race([reseau, new Promise(r => setTimeout(r, ATTENTE, copie))]) : await reseau;
  } catch (err) {
    rep = await caches.match(k);
    if (!rep) { if (page) return horsLigne(); throw err; }
  }
  reseau.catch(() => {});
  return page && req.destination === "document" ? avecRetour(rep, req.url) : rep;
}

async function duCdn(e) {
  const url = e.request.url, copie = await caches.match(url);
  const frais = chercherCdn(url).then(async rep => { await garder(url, rep.clone()); return rep; });
  if (copie) { e.waitUntil(frais.catch(() => {})); return copie; }
  return frais;
}

self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range")) return;
  if (r.url.startsWith(self.registration.scope)) {
    if (!/\.(zip|apk|exe|mp4|webm|mov)$/i.test(u.pathname)) e.respondWith(duSite(e));
  } else if (CDN.includes(u.hostname) && !r.integrity) e.respondWith(duCdn(e));
});
