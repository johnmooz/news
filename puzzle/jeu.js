/* jeu.js — accueil, partie à l'écran (doigt, souris) ; le casque est dans vr.js, chargé seulement si besoin */
import { NOMBRES, Partie, grille, decouper, tracer, melanger } from "./coeur.js";
const $ = s => document.querySelector(s), ici = f => new URL(f, import.meta.url).href;
const IMAGES = [
  ["photos", "vallee", "La vallée", "#8a3b2a"], ["photos", "arche", "L'arche en mer", "#2f5d8a"], ["photos", "canyon", "Le canyon", "#a8451f"], ["photos", "raton", "Le raton laveur", "#4f6b35"],
  ["photos", "plage", "La plage vue du ciel", "#1d7f9c"], ["photos", "dahlia", "Le dahlia", "#a32f78"], ["photos", "ponton", "Le ponton", "#8a4a5e"], ["photos", "aurore", "L'aurore boréale", "#156b4d"],
  ["photos", "sommets", "Les sommets", "#6b5a4a"], ["photos", "lac", "Le lac", "#3c7a2f"], ["photos", "fougeres", "Les fougères", "#1f5a30"], ["photos", "etoiles", "Sous les étoiles", "#33506b"], ["photos", "immeuble", "La tour", "#b0788e"],
  ["dessins", "ballons", "Les montgolfières", "#c23b36"], ["dessins", "mer", "Sous la mer", "#146a9c"], ["dessins", "chateau", "Le dragon du château", "#7a3f8a"], ["dessins", "ferme", "La ferme", "#b3322b"],
  ["dessins", "port", "Le port", "#c96a2a"], ["dessins", "espace", "Dans l'espace", "#4a2a8c"], ["dessins", "foret", "La forêt d'automne", "#b5561f"], ["dessins", "neige", "Le village sous la neige", "#30407f"],
  ["motifs", "boutons", "Les boutons", "#a82f5e"], ["motifs", "carreaux", "Les carreaux", "#0f4c81"], ["motifs", "mandala", "Le mandala", "#5c1a5e"], ["motifs", "vitrail", "Le vitrail", "#7b3f9c"], ["motifs", "vagues", "Les vagues", "#087e8b"], ["motifs", "origami", "Les pliages", "#264b9b"]
].map(([cat, id, nom, c]) => ({ cat, id, nom, c, src: ici(`img/${id}.webp`), min: ici(`min/${id}.webp`) }));
const ONGLETS = [["photos", "Photos"], ["dessins", "Dessins"], ["motifs", "Motifs"], ["perso", "Mes images"]];

const lire = (k, d) => { try { const v = JSON.parse(localStorage.getItem("puzzle-" + k)); return v ?? d; } catch (e) { return d; } };
const ecrire = (k, v) => { try { v === null ? localStorage.removeItem("puzzle-" + k) : localStorage.setItem("puzzle-" + k, JSON.stringify(v)); } catch (e) { } };
const opt = Object.assign({ onglet: "photos", image: "vallee", n: 3, tourner: false, son: true, nom: "" }, lire("options", {}));
const garderOpt = () => ecrire("options", opt);
const duree = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), z = String(s % 60).padStart(2, "0"); return h ? `${h} h ${String(m).padStart(2, "0")}` : m ? `${m} min ${z}` : `${s} s`; };
let tBulle; function bulle(t) { const b = $("#bulle"); b.textContent = t; b.hidden = false; clearTimeout(tBulle); tBulle = setTimeout(() => b.hidden = true, 3200); }

/* ---------- images importées, gardées sur l'appareil ---------- */
let perso = [];
const base = (() => { let p; return () => p ||= new Promise((ok, non) => { const r = indexedDB.open("puzzle", 1); r.onupgradeneeded = () => r.result.createObjectStore("images", { keyPath: "id" }); r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error); }); })();
async function stock(mode, f) { const b = await base(); return new Promise((ok, non) => { const t = b.transaction("images", mode), r = f(t.objectStore("images")); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => non(t.error); }); }
const dePerso = o => { const u = URL.createObjectURL(new Blob([o.octets], { type: "image/jpeg" })); return { cat: "perso", id: o.id, nom: "Mon image", c: "#1a3a33", src: u, min: u }; };
async function chargerPerso() { try { perso = (await stock("readonly", s => s.getAll())).sort((a, b) => b.id.localeCompare(a.id)).map(dePerso); } catch (e) { perso = []; } }
function chargerImage(src) { return new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => non(new Error("image")); i.src = src; }); }
async function importer(fichiers) {
  let fait = 0;
  for (const f of fichiers) {
    const u = URL.createObjectURL(f);
    try {
      const i = await chargerImage(u); let l = i.naturalWidth, h = i.naturalHeight; if (!l || !h) throw 0;
      const L = Math.min(l, h * 2.2), H = Math.min(h, l * 2.2), k = Math.min(3, Math.max(1500, Math.min(1920, Math.max(L, H))) / Math.max(L, H)); // très longues : on garde le milieu
      const c = document.createElement("canvas"); c.width = Math.round(L * k); c.height = Math.round(H * k);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = "high"; g.drawImage(i, (l - L) / 2, (h - H) / 2, L, H, 0, 0, c.width, c.height);
      const blob = await new Promise(r => c.toBlob(r, "image/jpeg", .88)); if (!blob) throw 0;
      const o = { id: "p" + Date.now().toString(36) + (fait++), octets: await blob.arrayBuffer() };
      try { await stock("readwrite", s => s.put(o)); } catch (e) { bulle("Image prête, mais ton navigateur ne la gardera pas pour la prochaine fois."); }
      perso.unshift(dePerso(o)); opt.image = o.id;
    } catch (e) { bulle("Cette image n'a pas pu être ouverte. Essaie une photo JPG ou PNG."); }
    finally { URL.revokeObjectURL(u); }
  }
  if (fait) { opt.onglet = "perso"; garderOpt(); peindreAccueil(); }
}
const trouver = id => IMAGES.find(i => i.id === id) || perso.find(i => i.id === id);

/* ---------- accueil ---------- */
function titre() {
  const cs = ["#ff6b35", "#ffc53d", "#3fa7d6", "#ee4266", "#7bc950", "#9b6bdf"], k = 100, ct = decouper(6, 1, 600, 100, 29);
  $("#titre").innerHTML = `<svg viewBox="-4 -4 608 108" aria-hidden="true">${ct.map((c, i) => `<path transform="translate(${i * k + 50} 50)" fill="${cs[i]}" stroke="#1f443c" stroke-width="3" d="M${c.depart}${c.seg.map(s => s.length === 1 ? "L" + s[0] : "C" + s.join(" ")).join("")}Z"/>`).join("")}${[..."PUZZLE"].map((l, i) => `<text x="${i * k + 50}" y="79" text-anchor="middle" fill="#fff" font-size="74" font-weight="800" font-family="Grandstander,system-ui,sans-serif">${l}</text>`).join("")}</svg>`;
}
function boite(i) {
  const b = document.createElement("button"); b.className = "boite"; b.style.setProperty("--c", i.c); b.setAttribute("aria-pressed", i.id === opt.image);
  const m = new Image(); m.src = i.min; m.alt = ""; m.loading = "lazy"; const s = document.createElement("span"); s.textContent = i.nom; b.append(m, s);
  b.onclick = () => { opt.image = i.id; garderOpt(); document.querySelectorAll(".boite").forEach(x => x.setAttribute("aria-pressed", x === b)); peindreReglage(); };
  if (i.cat !== "perso") return b;
  const d = document.createElement("div"), x = document.createElement("button"); d.className = "cadre boite-perso"; x.className = "x"; x.textContent = "✕"; x.setAttribute("aria-label", "Supprimer cette image");
  x.style.cssText = "position:absolute;right:6px;top:6px;width:38px;height:38px;border-radius:50%;background:#0b1f1acc;color:#fff";
  x.onclick = async () => { if (x.dataset.sur !== "1") { x.dataset.sur = "1"; x.textContent = "Supprimer ?"; x.style.width = "auto"; x.style.padding = "0 12px"; setTimeout(() => { x.dataset.sur = ""; x.textContent = "✕"; x.style.width = "38px"; x.style.padding = "0"; }, 3000); return; }
    try { await stock("readwrite", s => s.delete(i.id)); } catch (e) { } perso = perso.filter(p => p !== i); const s = lire("partie", null); if (s && s.image === i.id) ecrire("partie", null); if (opt.image === i.id) opt.image = perso[0]?.id || "vallee"; peindreAccueil(); };
  d.append(b, x); return d;
}
function peindreAccueil() {
  if (!trouver(opt.image)) opt.image = "vallee";
  $("#onglets").replaceChildren(...ONGLETS.map(([id, t]) => { const b = document.createElement("button"); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", id === opt.onglet); b.textContent = t; b.onclick = () => { opt.onglet = id; garderOpt(); peindreAccueil(); }; return b; }));
  const G = $("#galerie"), liste = opt.onglet === "perso" ? perso : IMAGES.filter(i => i.cat === opt.onglet);
  const a = document.createElement("button"); a.className = "ajout"; a.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 16v4h16v-4M12 15V4M7 9l5-5 5 5"/></svg>Importer mon image'; a.onclick = () => $("#fichier").click();
  G.replaceChildren(...(opt.onglet === "perso" ? [a, ...liste.map(boite)] : [...liste.map(boite), a]));
  $("#credits").innerHTML = opt.onglet === "photos" ? `Photos libres : Unsplash, Brendon Porter (CC BY-SA 4.0). <a href="${ici("LICENCES.txt")}">Crédits</a>` : opt.onglet === "perso" ? "Tes images restent sur cet appareil, elles ne sont envoyées nulle part." : "";
  const s = lire("partie", null), im = s && trouver(s.image), R = $("#reprendre"); R.hidden = !im;
  if (im) { R.querySelector("img").src = im.min; R.querySelector("small").textContent = `${im.nom}, ${s.p.filter(q => q[3] === 2).length} / ${s.n} pièces, ${duree(s.t)}`; }
  peindreReglage();
}
let imgApercu = null, cleApercu = "";
async function peindreReglage() {
  const n = NOMBRES[opt.n], im = trouver(opt.image); $("#curseur").value = opt.n; $("#tourner").checked = opt.tourner; $("#moins").disabled = !opt.n; $("#plus").disabled = opt.n === NOMBRES.length - 1;
  $("#nb").innerHTML = `${n} pièces<small id="sous"></small>`;
  if (cleApercu !== im.id) { cleApercu = im.id; try { const i = await chargerImage(im.min); if (cleApercu !== im.id) return; imgApercu = i; } catch (e) { return; } }
  if (!imgApercu || trouver(opt.image) !== im) return;
  const c = $("#apercu"), L = 360, H = Math.round(L * imgApercu.naturalHeight / imgApercu.naturalWidth), g = c.getContext("2d"), q = grille(NOMBRES[opt.n], L, H); c.width = L; c.height = H; g.drawImage(imgApercu, 0, 0, L, H);
  const w = L / q.cols, h = H / q.rows; g.beginPath(); decouper(q.cols, q.rows, L, H, 7).forEach((o, i) => tracer(g, o, 1, (i % q.cols + .5) * w, (Math.floor(i / q.cols) + .5) * h));
  g.lineWidth = Math.min(2.4, Math.max(.7, w / 20)); g.strokeStyle = "#ffffffd0"; g.stroke();
  majRecord();
}
const modeRec = (n, t) => `${n} pièces${t ? " à tourner" : ""}`;
let recs = null;
function majRecord() {
  const s = $("#sous"); if (!s) return; const n = NOMBRES[opt.n], r = recs && recs.find(r => r.jeu === "puzzle" && r.mode === modeRec(n, opt.tourner) && r.scores.length);
  s.textContent = r ? `Record : ${r.scores[0].joueur}, ${duree(r.scores[0].score)}` : n < 24 ? "Pour les petits" : n >= 504 ? "Pour les patients" : "Pas encore de record";
}
function chargerRecs() { if (window.HighScore) HighScore.tousLesRecords().then(l => { recs = l; majRecord(); }).catch(() => { }); }
const regler = v => { opt.n = Math.max(0, Math.min(NOMBRES.length - 1, v)); garderOpt(); peindreReglage(); };
$("#curseur").oninput = e => regler(+e.target.value); $("#moins").onclick = () => regler(opt.n - 1); $("#plus").onclick = () => regler(opt.n + 1);
$("#tourner").onchange = e => { opt.tourner = e.target.checked; garderOpt(); majRecord(); };
$("#fichier").onchange = e => { const f = [...e.target.files]; e.target.value = ""; if (f.length) importer(f); };
addEventListener("dragover", e => { e.preventDefault(); if (!P) document.body.classList.add("depose"); });
addEventListener("dragleave", e => { if (!e.relatedTarget) document.body.classList.remove("depose"); });
addEventListener("drop", e => { e.preventDefault(); document.body.classList.remove("depose"); const f = [...e.dataTransfer.files].filter(f => f.type.startsWith("image/")); if (!P && f.length) importer(f); });

/* ---------- sons ---------- */
let AC;
function son(t) {
  if (!opt.son) return; try { AC ||= new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== "running") AC.resume(); } catch (e) { return; }
  const t0 = AC.currentTime, note = (f, d, q, v, type = "triangle") => { const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0 + d); g.gain.setValueAtTime(0, t0 + d); g.gain.linearRampToValueAtTime(v, t0 + d + .006); g.gain.exponentialRampToValueAtTime(.0008, t0 + d + q); o.connect(g).connect(AC.destination); o.start(t0 + d); o.stop(t0 + d + q + .02); };
  const clac = (v, f) => { const b = AC.createBuffer(1, AC.sampleRate * .05, AC.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.exp(-i / 260); const s = AC.createBufferSource(), p = AC.createBiquadFilter(), g = AC.createGain(); p.type = "bandpass"; p.frequency.value = f; g.gain.value = v; s.buffer = b; s.connect(p).connect(g).connect(AC.destination); s.start(t0); };
  if (t === "prendre") clac(.25, 1500); else if (t === "poser") clac(.3, 700); else if (t === "tourner") clac(.25, 2600);
  else if (t === "clic") { clac(.9, 1900); note(720, 0, .09, .14); } else if (t === "fixe") { clac(.9, 1500); note(523, 0, .16, .14); note(784, .05, .2, .12); }
  else if (t === "fin") [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(f, i * .13, .5, .16));
}

/* ---------- partie ---------- */
let P = null, image = null, info = null, S = null, V = null; // partie, image dessinée, fiche image, feuilles de pièces, vue
let enVR = false, vr = null, lancement = false;
async function ouvrir(id, sauve) {
  if (lancement) return; lancement = true;
  const im = trouver(id);
  try {
    const i = await chargerImage(im.src), W0 = i.naturalWidth, H0 = i.naturalHeight, k = 1000 / Math.max(W0, H0);
    info = im; image = i;
    P = new Partie(sauve ? { ...sauve, sauve } : { n: NOMBRES[opt.n], W: W0 * k, H: H0 * k, graine: Math.floor(Math.random() * 1e9), tourner: opt.tourner });
    preparer(); P.surFixe = ids => { ids.forEach(coller); eclats.push({ ids, t: performance.now() }); };
    document.body.classList.add("joue"); $("#accueil").hidden = $("#reglage").hidden = true; $("#jeu").hidden = false; $("#voile").hidden = true; $("#modele").hidden = true; $("#modele img").src = im.src;
    fantome = false; bords = false; defile = 0; vit = 0; doigts.clear(); geste = null; $("#bFantome").setAttribute("aria-pressed", false); $("#bBords").setAttribute("aria-pressed", false);
    V = null; mesurer(); dernier = performance.now(); compteur(); garder(); demander();
    return true;
  } catch (e) { console.error(e); P = null; bulle("L'image n'a pas pu se charger. Vérifie ta connexion."); }
  finally { lancement = false; }
}
function quitter() {
  if (P && !P.fini) garder(); P = null; S = null; image = null; geste = null; confettis = null;
  document.body.classList.remove("joue"); $("#accueil").hidden = $("#reglage").hidden = false; $("#jeu").hidden = true; $("#voile").hidden = true; peindreAccueil(); chargerRecs();
}
function garder() { if (P && !P.fini) ecrire("partie", { image: info.id, ...P.sauver() }); }

/* chaque pièce est découpée une fois pour toutes dans de grandes feuilles */
function preparer() {
  const k = image.naturalWidth / P.W, bw = Math.ceil((P.w + 2 * P.marge) * k) + 2, bh = Math.ceil((P.h + 2 * P.marge) * k) + 2, T = 2048;
  const nx = Math.max(1, Math.floor(T / bw)), ny = Math.max(1, Math.floor(T / bh)), par = nx * ny, ko = .25;
  S = { k, ko, bw, bh, feuilles: [], ombres: [], ou: [], chemins: [] };
  for (let f = 0; f * par < P.n; f++) {
    const reste = Math.min(par, P.n - f * par), c = document.createElement("canvas"), o = document.createElement("canvas");
    c.width = Math.min(nx, reste) * bw; c.height = Math.ceil(reste / nx) * bh; o.width = Math.ceil(c.width * ko); o.height = Math.ceil(c.height * ko);
    const g = c.getContext("2d"), go = o.getContext("2d"), e = Math.max(1.1, Math.min(3.4, P.m * k * .02)); go.fillStyle = "#04140f"; g.lineJoin = "round";
    for (let a = 0; a < reste; a++) {
      const i = f * par + a, q = P.p[i], X = a % nx * bw + bw / 2, Y = Math.floor(a / nx) * bh + bh / 2, ct = P.contours[i], ch = new Path2D(); tracer(ch, ct, k); S.chemins[i] = new Path2D(); tracer(S.chemins[i], ct);
      g.save(); g.beginPath(); g.rect(X - bw / 2, Y - bh / 2, bw, bh); g.clip(); g.translate(X, Y); g.save(); g.clip(ch);
      const sx = Math.max(0, q.hx * k - bw / 2), sy = Math.max(0, q.hy * k - bh / 2), ex = Math.min(image.naturalWidth, q.hx * k + bw / 2), ey = Math.min(image.naturalHeight, q.hy * k + bh / 2);
      g.drawImage(image, sx, sy, ex - sx, ey - sy, sx - q.hx * k, sy - q.hy * k, ex - sx, ey - sy);
      g.lineWidth = e * 2; g.translate(e * .55, e * .55); g.strokeStyle = "rgba(255,255,255,.42)"; g.stroke(ch); g.translate(-e * 1.1, -e * 1.1); g.strokeStyle = "rgba(0,0,0,.34)"; g.stroke(ch); g.restore();
      g.lineWidth = Math.max(.6, e * .35); g.strokeStyle = "rgba(20,15,10,.55)"; g.stroke(ch); g.restore();
      go.save(); go.translate(X * ko, Y * ko); go.beginPath(); tracer(go, ct, k * ko); go.fill(); go.restore();
      S.ou[i] = [f, X - bw / 2, Y - bh / 2];
    }
    S.feuilles.push(c); S.ombres.push(o);
  }
  const pl = S.plateau = document.createElement("canvas"); pl.width = Math.round(P.W * k); pl.height = Math.round(P.H * k); S.gp = pl.getContext("2d");
  for (const q of P.p) if (q.fixe) coller(q.i);
}
function coller(i) { const [f, x, y] = S.ou[i], q = P.p[i]; S.gp.drawImage(S.feuilles[f], x, y, S.bw, S.bh, q.hx * S.k - S.bw / 2, q.hy * S.k - S.bh / 2, S.bw, S.bh); }

/* ---------- vue et bac ---------- */
const T = $("#toile"), G = T.getContext("2d"), sonde = document.createElement("div"); sonde.style.cssText = "position:fixed;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)"; document.body.append(sonde);
let D = 1, bacR, zone, cell, rangs, fantome = false, bords = false, defile = 0, vit = 0, geste = null, sale = true, eclats = [], confettis = null; const doigts = new Map();
const feutre = document.createElement("canvas"); { feutre.width = feutre.height = 128; const g = feutre.getContext("2d"), d = g.createImageData(128, 128); for (let i = 0; i < d.data.length; i += 4) { const b = Math.random() * 26 - 13; d.data[i] = 47 + b; d.data[i + 1] = 97 + b; d.data[i + 2] = 86 + b; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); }
function mesurer() {
  if (!P) return; const c = getComputedStyle(sonde), sf = { h: parseFloat(c.paddingTop) || 0, d: parseFloat(c.paddingRight) || 0, b: parseFloat(c.paddingBottom) || 0, g: parseFloat(c.paddingLeft) || 0 }, W = innerWidth, H = innerHeight, o = $("#outils");
  D = Math.min(2, devicePixelRatio || 1); T.width = Math.round(W * D); T.height = Math.round(H * D);
  const cote = W > H, haut = 56 + sf.h; o.style.cssText = "";
  if (cote) { const l = Math.max(170, Math.min(340, W * .25)); bacR = { x: W - l - sf.d, y: haut, l: l + sf.d, h: H - haut, utile: l, cote }; o.style.cssText = `left:${bacR.x}px;top:${haut}px;width:${l}px;padding-top:8px`; const oh = o.offsetHeight + 8; bacR.y0 = bacR.y + oh; bacR.long = H - bacR.y0 - sf.b; zone = { x: sf.g, y: haut, l: bacR.x - sf.g, h: H - haut - sf.b }; }
  else { const h = Math.max(150, Math.min(330, H * .25)); bacR = { x: 0, y: H - h - sf.b - 42, l: W, h: h + sf.b + 42, utile: h, y0: H - h - sf.b, long: W, cote }; o.style.cssText = `left:0;right:0;top:${bacR.y + 5}px;justify-content:center`; zone = { x: 0, y: haut, l: W, h: bacR.y - haut }; }
  const vise = (P.n <= 24 ? 110 : P.n <= 96 ? 84 : 68) * (Math.min(W, H) > 700 ? 1.2 : 1); rangs = Math.max(1, Math.round((bacR.utile - 8) / vise)); cell = (bacR.utile - 8) / rangs;
  if (!V || V.auto) recentrer(); else borner(); sale = true;
}
function recentrer() { const a = 14, s = Math.min((zone.l - 2 * a) / P.W, (zone.h - 2 * a) / P.H); V = { s, x: zone.x + (zone.l - P.W * s) / 2, y: zone.y + (zone.h - P.H * s) / 2, min: s * .45, auto: true }; sale = true; }
function borner() { const m = 60; V.x = Math.min(zone.x + zone.l - m, Math.max(zone.x + m - P.W * V.s, V.x)); V.y = Math.min(zone.y + zone.h - m, Math.max(zone.y + m - P.H * V.s, V.y)); }
function zoomer(k, cx, cy) { const s = Math.max(V.min, Math.min(Math.max(4, 150 / P.m), V.s * k)); k = s / V.s; V.x = cx - (cx - V.x) * k; V.y = cy - (cy - V.y) * k; V.s = s; V.auto = false; borner(); sale = true; }
const monde = (x, y) => [(x - V.x) / V.s, (y - V.y) / V.s], listeBac = () => bords ? P.bac.filter(i => P.p[i].bord) : P.bac;
const echBac = () => cell * .94 / (Math.max(P.w, P.h) + 2 * P.marge * .82), maxDefile = n => Math.max(0, Math.ceil(n / rangs) * cell + 12 - bacR.long);
function posBac(k) { const a = Math.floor(k / rangs), b = k % rangs, n = 8 + (a + .5) * cell - defile, t = 4 + (b + .5) * cell; return bacR.cote ? [bacR.x + t, bacR.y0 + n] : [n, bacR.y0 + t]; }
function auBac(x, y) { const L = listeBac(), n = (bacR.cote ? y - bacR.y0 : x) + defile - 8, t = (bacR.cote ? x - bacR.x : y - bacR.y0) - 4, b = Math.floor(t / cell); if (n < 0 || b < 0 || b >= rangs) return [-1, 0]; const k = Math.floor(n / cell) * rangs + b; return [k < L.length ? L[k] : -1, k]; }
const dansBac = (x, y) => bacR.cote ? x >= bacR.x : y >= bacR.y;

/* ---------- dessin ---------- */
function piece(i, x, y, s, ombre) {
  const [f, a, b] = S.ou[i], q = P.p[i], z = s / S.k * D, r = q.r, c = r === 0 ? z : r === 2 ? -z : 0, d = r === 1 ? z : r === 3 ? -z : 0;
  G.setTransform(c, d, -d, c, x * D, y * D);
  if (ombre) G.drawImage(S.ombres[f], a * S.ko, b * S.ko, S.bw * S.ko, S.bh * S.ko, -S.bw / 2, -S.bh / 2, S.bw, S.bh); else G.drawImage(S.feuilles[f], a, b, S.bw, S.bh, -S.bw / 2, -S.bh / 2, S.bw, S.bh);
}
function dessiner(t) {
  const W = innerWidth, H = innerHeight, base = () => G.setTransform(D, 0, 0, D, 0, 0); let suite = false;
  base(); G.globalAlpha = 1; G.imageSmoothingQuality = "medium"; G.fillStyle = G.createPattern(feutre, "repeat"); G.fillRect(0, 0, W, H);
  const X = V.x, Y = V.y, L = P.W * V.s, A = P.H * V.s;
  G.fillStyle = "#e9dcc0"; G.fillRect(X - 5, Y - 5, L + 10, A + 10); G.fillStyle = "#1c3d35"; G.fillRect(X, Y, L, A);
  if (fantome) { G.globalAlpha = .26; G.drawImage(image, X, Y, L, A); G.globalAlpha = 1; }
  G.drawImage(S.plateau, X, Y, L, A);
  eclats = eclats.filter(e => t - e.t < 420);
  for (const e of eclats) { suite = true; G.globalAlpha = .55 * (1 - (t - e.t) / 420); G.fillStyle = "#fff"; for (const i of e.ids) { const q = P.p[i]; G.setTransform(V.s * D, 0, 0, V.s * D, (X + q.x * V.s) * D, (Y + q.y * V.s) * D); G.fill(S.chemins[i]); } G.globalAlpha = 1; base(); }
  const pas = (P.w + P.h) * V.s, vu = (x, y) => x > -pas && y > -pas && x < W + pas && y < H + pas, tenu = geste && geste.type === "piece" ? geste.g : -1;
  const groupe = (g, dx, dy, s, haut) => { const ids = P.groupes.get(g); if (!ids) return; const o = haut ? Math.min(9, 3 + P.m * V.s * .07) : Math.min(2.6, .8 + P.m * V.s * .02); const p = ids.map(i => [i, X + P.p[i].x * V.s + dx, Y + P.p[i].y * V.s + dy]).filter(a => vu(a[1], a[2])); G.globalAlpha = haut ? .34 : .5; for (const a of p) piece(a[0], a[1] + o * .7, a[2] + o, s, true); G.globalAlpha = 1; for (const a of p) piece(a[0], a[1], a[2], s); };
  G.save(); base(); G.beginPath(); G.rect(0, 0, bacR.cote ? bacR.x : W, bacR.cote ? H : bacR.y); G.clip();
  for (const g of P.ordre) if (g !== tenu) groupe(g, 0, 0, V.s);
  G.restore(); base();
  // le bac
  G.fillStyle = "#1a3a33"; G.fillRect(bacR.x, bacR.y, bacR.l, bacR.h); G.fillStyle = "#0b1f1a55"; bacR.cote ? G.fillRect(bacR.x, bacR.y, 4, bacR.h) : G.fillRect(0, bacR.y, W, 4);
  const B = listeBac(), mx = maxDefile(B.length); if (!geste || geste.type !== "bac") { if (Math.abs(vit) > .02) { defile += vit * 16; vit *= .94; suite = true; } } defile = Math.max(0, Math.min(mx, defile));
  const eb = echBac(), k0 = Math.max(0, Math.floor((defile - 8) / cell) * rangs), k1 = Math.min(B.length, k0 + (Math.ceil(bacR.long / cell) + 2) * rangs);
  G.save(); G.beginPath(); G.rect(bacR.x, bacR.cote ? bacR.y0 : bacR.y, bacR.l, bacR.h); G.clip();
  for (let k = k0; k < k1; k++) { const [x, y] = posBac(k); G.globalAlpha = .5; piece(B[k], x + 1.5, y + 2.5, eb, true); G.globalAlpha = 1; piece(B[k], x, y, eb); }
  G.restore(); base();
  if (mx > 0) { const l = bacR.long - 16, q = Math.max(30, l * bacR.long / (mx + bacR.long)), u = 8 + (l - q) * defile / mx; G.fillStyle = "#ffffff70"; bacR.cote ? G.fillRect(bacR.x + bacR.utile - 4, bacR.y0 + u, 3, q) : G.fillRect(u, bacR.y0 + bacR.utile - 3, q, 3); }
  if (!B.length && !P.fini) { G.fillStyle = "#cfe0d9"; G.font = "600 15px system-ui,sans-serif"; G.textAlign = "center"; const t2 = P.bac.length ? "Plus de bords dans le bac" : "Le bac est vide"; G.fillText(t2, bacR.x + bacR.utile * (bacR.cote ? .5 : 0) + (bacR.cote ? 0 : W / 2), bacR.y0 + 40); }
  if (tenu >= 0) { // pièce au bout du doigt : elle grandit en sortant du bac et se décale pour rester visible
    const e = geste, a = e.k; e.k += (1 - e.k) * .28; if (1 - e.k > .01) suite = true; const s = e.s0 + (V.s - e.s0) * a; e.dy = -e.leve * a; groupe(e.g, 0, e.dy, e.solo ? s : V.s, true); base();
  }
  if (confettis) { suite = true; let vie = false; for (const c of confettis) { c.v += .13; c.y += c.v; c.x += c.u; c.a += c.w; if (c.y < H + 20) vie = true; G.setTransform(D * Math.cos(c.a), D * Math.sin(c.a), -D * Math.sin(c.a) * Math.cos(c.a * 1.7), D * Math.cos(c.a) * Math.cos(c.a * 1.7), c.x * D, c.y * D); G.fillStyle = c.c; G.fillRect(-5, -8, 10, 16); } base(); if (!vie) confettis = null; }
  return suite;
}
let dernier = 0, dit = "", boucle = 0;
function compteur() { const a = P.poses, t = `${a} / ${P.n}`; $("#compte").textContent = t; const s = Math.floor(P.temps); $("#temps").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
function demander() { if (!boucle) boucle = requestAnimationFrame(tour); }
function tour(t) {
  boucle = 0; if (!P || enVR) return;
  temps(t); if (sale && V) { sale = false; if (dessiner(t)) sale = true; }
  demander();
}
function temps(t) { const d = (t - dernier) / 1000; dernier = t; if (!P.fini && d > 0 && d < 1 && !document.hidden) { P.temps += d; const s = Math.floor(P.temps); if (dit !== s) { dit = s; compteur(); } } }

/* ---------- gestes ---------- */
const tolerance = () => Math.max(P.m * .2, Math.min(P.m * .42, 15 / V.s));
const dedans = (i, a, b) => { G.save(); G.setTransform(1, 0, 0, 1, 0, 0); const r = G.isPointInPath(S.chemins[i], a, b); G.restore(); return r; };
function attraper(i, d, duBac) {
  const [x, y] = monde(d.x, d.y); let k = -1, s0 = V.s;
  if (duBac) { const c = posBac(Math.max(0, listeBac().indexOf(i))), e = echBac(), z = Math.min(1, V.s / e); s0 = e; const [px, py] = monde(d.x + (c[0] - geste.x) * z, d.y + (c[1] - geste.y) * z); k = P.sortirDuBac(i, px, py); }
  const g = P.prendre(i), solo = P.groupes.get(g).length === 1, t = P.m * V.s;
  geste = { type: "piece", id: d.id, i, g, solo, x, y, k: duBac ? 0 : solo ? 0 : 1, s0, leve: d.doigt && solo ? Math.max(0, 58 - t * .5) : 0, dy: 0, duBac, rang: k, bouge: duBac, t: performance.now(), x0: P.p[i].x, y0: P.p[i].y };
  son("prendre"); sale = true;
}
function lacher(annule) {
  const e = geste; geste = null; if (!e || !P) return; sale = true; const q = P.p[e.i], ds = e.dy / V.s;
  if (annule) { P.deplacer(e.g, e.x0 - q.x, e.y0 - q.y); P.tenus.delete(e.g); if (e.duBac) P.remettreAuBac(e.i, e.rang); else P.trier(); return; }
  if (!e.bouge) { P.tenus.delete(e.g); if (P.tourner && performance.now() - e.t < 320) { P.pivoter(e.i); son("tourner"); } apres(P.lacher(e.g, tolerance())); return; }
  P.deplacer(e.g, 0, ds); const sx = V.x + q.x * V.s, sy = V.y + q.y * V.s;
  if (e.solo && dansBac(sx, sy)) { P.tenus.delete(e.g); const L = listeBac(), k = auBac(sx, sy)[1]; const cible = L[k]; if (P.remettreAuBac(e.i, cible === undefined ? P.bac.length : P.bac.indexOf(cible))) { son("poser"); garder(); return; } }
  // jamais perdu hors de la vue
  const mx = zone.x + 20, Mx = zone.x + zone.l - 20, my = zone.y + 10, My = zone.y + zone.h - 20; P.deplacer(e.g, (Math.max(mx, Math.min(Mx, sx)) - sx) / V.s, (Math.max(my, Math.min(My, sy)) - sy) / V.s);
  apres(P.lacher(e.g, tolerance()));
}
function apres(r) { son(r === 2 ? "fixe" : r === 1 ? "clic" : "poser"); if (r && navigator.vibrate) try { navigator.vibrate(12); } catch (e) { } compteur(); garder(); sale = true; if (P.fini) gagner(); }
T.addEventListener("pointerdown", e => {
  if (!P || P.fini) return; e.preventDefault(); try { T.setPointerCapture(e.pointerId); } catch (x) { }
  const d = { id: e.pointerId, x: e.clientX, y: e.clientY, doigt: e.pointerType !== "mouse" }; doigts.set(d.id, d); vit = 0;
  if (doigts.size === 2) { if (geste && geste.type === "piece") { if (performance.now() - geste.t > 260 || geste.duBac) return; lacher(true); } if (geste && geste.type === "bac") return; geste = { type: "pince" }; return; }
  if (doigts.size > 2) return;
  if (dansBac(d.x, d.y)) { const [i] = auBac(d.x, d.y); geste = { type: "bac", id: d.id, i, x: d.x, y: d.y, d0: defile, t: performance.now(), dt: performance.now() }; if (i >= 0) geste.min = setTimeout(() => { if (geste && geste.type === "bac" && !geste.gliss) attraper(i, d, true); }, d.doigt ? 260 : 180); return; }
  const [x, y] = monde(d.x, d.y), i = P.viser(x, y, dedans, (d.doigt ? 16 : 4) / V.s);
  if (i >= 0) attraper(i, d); else geste = { type: "vue", id: d.id };
});
T.addEventListener("pointermove", e => {
  const d = doigts.get(e.pointerId); if (!d || !geste || !P) return; const ax = d.x, ay = d.y;
  if (geste.type === "pince" && doigts.size >= 2) { const [a, b] = [...doigts.values()], l0 = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2; d.x = e.clientX; d.y = e.clientY; const l1 = Math.hypot(a.x - b.x, a.y - b.y); V.x += (a.x + b.x) / 2 - cx; V.y += (a.y + b.y) / 2 - cy; zoomer(l1 / Math.max(20, l0), (a.x + b.x) / 2, (a.y + b.y) / 2); return; }
  d.x = e.clientX; d.y = e.clientY; if (geste.id !== d.id) return;
  if (geste.type === "vue") { V.x += d.x - ax; V.y += d.y - ay; V.auto = false; borner(); sale = true; }
  else if (geste.type === "bac") {
    const dx = d.x - geste.x, dy = d.y - geste.y, long = bacR.cote ? dy : dx, sort = bacR.cote ? -dx : -dy;
    if (!geste.gliss && geste.i >= 0 && (sort > 9 && sort > Math.abs(long) * .75 || !d.doigt && Math.hypot(dx, dy) > 4)) { clearTimeout(geste.min); attraper(geste.i, d, true); return; }
    if (geste.gliss || Math.abs(long) > 8) { geste.gliss = true; clearTimeout(geste.min); defile = geste.d0 - long; const t = performance.now(), v = -(bacR.cote ? d.y - ay : d.x - ax) / Math.max(4, t - geste.dt); vit = vit * .5 + v * .5; geste.dt = t; sale = true; }
  } else if (geste.type === "piece") { const [x, y] = monde(d.x, d.y); if (!geste.bouge) { if (Math.hypot(x - geste.x, y - geste.y) * V.s < 6) return; geste.bouge = true; } P.deplacer(geste.g, x - geste.x, y - geste.y); geste.x = x; geste.y = y; sale = true; }
});
function fin(e) {
  const d = doigts.get(e.pointerId); if (!d) return; doigts.delete(e.pointerId); if (!geste || !P) return;
  if (geste.type === "pince") { const r = [...doigts.values()][0]; geste = r ? { type: "vue", id: r.id } : null; return; }
  if (geste.id !== d.id) return;
  if (geste.type === "piece") { lacher(e.type === "pointercancel"); return; }
  if (geste.type === "bac") { clearTimeout(geste.min); if (!geste.gliss && geste.i >= 0 && P.tourner) { P.pivoter(geste.i); son("tourner"); garder(); } if (performance.now() - geste.dt > 80) vit = 0; }
  geste = null; sale = true;
}
T.addEventListener("pointerup", fin); T.addEventListener("pointercancel", fin); T.addEventListener("contextmenu", e => e.preventDefault());
T.addEventListener("touchstart", e => e.preventDefault(), { passive: false }); // iPhone : ni loupe ni double-tap
T.addEventListener("wheel", e => { if (!P) return; e.preventDefault(); if (dansBac(e.clientX, e.clientY)) { defile += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; sale = true; } else zoomer(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0014)), e.clientX, e.clientY); }, { passive: false });
addEventListener("gesturestart", e => { if (P) e.preventDefault(); });
addEventListener("resize", () => { if (P && !enVR) { mesurer(); setTimeout(mesurer, 250); } });
document.addEventListener("visibilitychange", () => { if (document.hidden) garder(); dernier = performance.now(); sale = true; }); addEventListener("pagehide", garder);
addEventListener("keydown", e => { if (!P) return; if (e.key === "Escape") { if (!$("#modele").hidden) $("#modele").hidden = true; else if ($("#voile").hidden) quitter(); } if ((e.key === "r" || e.key === "R") && geste && geste.type === "piece" && P.tourner) { P.pivoter(geste.i); son("tourner"); sale = true; } });
$("#retour").onclick = quitter; $("#bCentre").onclick = recentrer;
$("#bFantome").onclick = () => { fantome = !fantome; $("#bFantome").setAttribute("aria-pressed", fantome); sale = true; };
$("#bModele").onclick = () => { $("#modele").hidden = false; }; $("#modele").onclick = () => { $("#modele").hidden = true; };
$("#bSon").onclick = () => { opt.son = !opt.son; garderOpt(); $("#bSon").setAttribute("aria-pressed", opt.son); son("poser"); };
$("#bBords").onclick = () => { bords = !bords; defile = 0; $("#bBords").setAttribute("aria-pressed", bords); sale = true; };
$("#bRanger").onclick = () => { if (geste) return; const n = P.ranger(); bulle(n ? `${n} pièce${n > 1 ? "s" : ""} remise${n > 1 ? "s" : ""} dans le bac` : "Aucune pièce seule à ranger"); if (n) son("poser"); garder(); sale = true; };

/* ---------- fin de partie ---------- */
function gagner(muet) {
  ecrire("partie", null); geste = null; if (!muet) son("fin");
  if (enVR) return;
  recentrer(); const cs = ["#ff6b35", "#ffc53d", "#3fa7d6", "#ee4266", "#7bc950", "#fff"];
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) confettis = Array.from({ length: 150 }, () => ({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .7, u: Math.random() * 2 - 1, v: 1 + Math.random() * 3, a: Math.random() * 6, w: Math.random() * .2 - .1, c: cs[Math.floor(Math.random() * 6)] }));
  setTimeout(() => { if (P && P.fini) carteFin(); }, muet ? 0 : 1300);
}
function carteFin() {
  const F = $("#fin"), n = P.n, t = Math.round(P.temps), rot = P.tourner, rec = n >= 24 && window.HighScore;
  F.innerHTML = `<h2>Puzzle terminé !</h2><p>${n} pièces en</p><p class="duree">${duree(t)}</p>${rec ? '<form><input maxlength="20" placeholder="Ton nom" aria-label="Ton nom" autocomplete="nickname"><button class="sec">Garder mon temps</button></form><div id="tops"></div>' : ""}<button class="fort" id="autre">Un autre puzzle</button><button class="sec" id="voir">Admirer l'image</button>`;
  $("#voile").hidden = false; $("#autre").onclick = quitter; $("#voir").onclick = () => { $("#voile").hidden = true; bulle("Touche la flèche en haut à gauche pour revenir au choix des images."); };
  if (!rec) return; const f = F.querySelector("form"), i = f.querySelector("input"); i.value = opt.nom;
  const tops = () => { const l = HighScore.top5(), T = $("#tops"); if (!T) return; T.innerHTML = l.length ? "<table></table>" : ""; l.forEach((s, k) => { const r = T.firstChild.insertRow(); r.insertCell().textContent = `${k + 1}. ${s.joueur}`; r.insertCell().textContent = duree(s.score); }); };
  const envoye = P.envoye; if (envoye) f.hidden = true; HighScore.setMode(modeRec(n, rot)).then(tops);
  const partie = P; f.onsubmit = async e => { e.preventDefault(); const nom = i.value.trim(); if (!nom) { i.focus(); return; } opt.nom = nom; garderOpt(); const b = f.querySelector("button"); b.disabled = true; b.textContent = "Envoi…"; const r = await HighScore.envoyer(nom, t, { mode: modeRec(n, rot), remarque: `${duree(t)} · ${info ? info.nom : ""}` }); partie.envoye = true; recs = null; f.hidden = true; tops(); bulle(r === 1 ? "Nouveau record !" : r ? `${r}e meilleur temps !` : "Pas dans les 5 meilleurs temps cette fois."); };
}

/* ---------- casque ---------- */
async function lancerVR(mode) {
  if (!P && !await ouvrir(opt.image)) return;
  try { vr ||= await (await import("./vr.js")).creer(pont); enVR = true; await vr.entrer(mode); }
  catch (e) { console.error(e); enVR = false; bulle("Le mode casque n'a pas pu démarrer. Réessaie avec le bouton VR."); dernier = performance.now(); sale = true; demander(); }
}
const pont = {
  get P() { return P; }, get image() { return image; }, get info() { return info; }, get fantome() { return fantome; }, son, temps, duree,
  basculerFantome() { fantome = !fantome; $("#bFantome").setAttribute("aria-pressed", fantome); },
  apres(r) { apres(r); },
  async suivant() { const l = info.cat === "perso" ? perso : IMAGES.filter(i => i.cat === info.cat), k = l.findIndex(i => i.id === info.id); opt.image = l[(k + 1) % l.length].id; opt.n = Math.max(0, NOMBRES.indexOf(P.n)); opt.tourner = P.tourner; garderOpt(); P = null; return ouvrir(opt.image); },
  sorti() { enVR = false; if (!P) return; P.tenus.clear(); P.ranger(); V = null; mesurer(); dernier = performance.now(); compteur(); garder(); sale = true; demander(); if (P.fini) gagner(true); }
};
if (navigator.xr && navigator.xr.isSessionSupported) {
  navigator.xr.isSessionSupported("immersive-vr").then(o => { if (o) { $("#goVR").hidden = $("#bVR").hidden = false; import("./vr.js").catch(() => { }); } }).catch(() => { });
  navigator.xr.isSessionSupported("immersive-ar").then(o => { if (o) $("#goAR").hidden = false; }).catch(() => { });
}
$("#goVR").onclick = () => { P = null; lancerVR("immersive-vr"); }; $("#goAR").onclick = () => { P = null; lancerVR("immersive-ar"); }; $("#bVR").onclick = () => lancerVR("immersive-vr");
$("#go").onclick = () => { son("poser"); ouvrir(opt.image); };
$("#reprendre").onclick = () => { const s = lire("partie", null); if (s) ouvrir(s.image, s); };

/* ---------- démarrage ---------- */
$("#curseur").max = NOMBRES.length - 1; $("#bSon").setAttribute("aria-pressed", opt.son); titre();
if (window.HighScore) HighScore.init({ jeu: "puzzle", mode: modeRec(24, false), titre: "Puzzle", page: "puzzle.html", unite: " s", plusGrandEstMieux: false, position: "aucun" });
peindreAccueil(); chargerPerso().then(peindreAccueil); chargerRecs();
window.__puzzle = { get P() { return P; }, get V() { return V; }, get vr() { return vr; }, ouvrir, opt, get bac() { return { bacR, posBac, zone }; }, lancerVR };
