// Moteur des scènes 3D : une description courte -> une image ou une vidéo vue du conducteur.
// Repère : x vers la droite (axe de la chaussée = 0), d = distance devant (mètres), y = hauteur.
import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { svgPanneau, urlPanneau } from "./panneaux.js";

const W = 3.5, PI = Math.PI, TAU = PI * 2;
/* ---------- Virages et côtes : toute la scène est courbée dans le shader ---------- */
const BEND = { value: new THREE.Vector3(0, 0, 0) };
const courbe = v => `{ float dB = max(0.0, -${v}.z - uBend.z); ${v}.x += uBend.x * dB * dB; ${v}.y -= uBend.y * dB * dB; }`;
const C = THREE.ShaderChunk;
C.common += "\nuniform vec3 uBend;\n";
C.project_vertex = C.project_vertex.replace("mvPosition = modelViewMatrix * mvPosition;", `mvPosition = modelMatrix * mvPosition; ${courbe("mvPosition")} mvPosition = viewMatrix * mvPosition;`);
C.worldpos_vertex = C.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;", `worldPosition = modelMatrix * worldPosition; ${courbe("worldPosition")}`);
THREE.Material.prototype.onBeforeCompile = function (s) { s.uniforms.uBend = BEND; };

/* ---------- Outils ---------- */
let graine = 1;
const rnd = () => { graine = (graine + 0x6D2B79F5) | 0; let t = Math.imul(graine ^ graine >>> 15, 1 | graine); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const entre = (a, b) => a + rnd() * (b - a), pris = a => a[Math.floor(rnd() * a.length)];
const cache = new Map(), memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
function toile(w, h, f) { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
function texture(w, h, f, rep) { const t = new THREE.CanvasTexture(toile(w, h, f)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
const mat = (c, r = .8, m = 0, x = {}) => memo("m" + c + r + m + JSON.stringify(x), () => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...x }));
const lum = (c, i) => memo("l" + c + i, () => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: .4 }));
const mesh = (g, m, x = 0, y = 0, z = 0, p) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; if (p) p.add(o); return o; };
const boite = (w, h, l) => memo(`b${w},${h},${l}`, () => new THREE.BoxGeometry(w, h, l));
const cyl = (r, h, n = 14, r2 = r) => memo(`c${r},${h},${n},${r2}`, () => new THREE.CylinderGeometry(r2, r, h, n));
const caps = (r, h) => memo(`k${r},${h}`, () => new THREE.CapsuleGeometry(r, h, 4, 10));
const boule = (r, n = 14) => memo(`s${r},${n}`, () => new THREE.SphereGeometry(r, n, n));

/* ---------- Trajets : [[t, x, d], ...] interpolés sans à-coups ---------- */
function trajet(p) {
  if (!Array.isArray(p[0])) return { fixe: true, pos: () => [p[0], p[1]], cap: () => (p[2] || 0) * PI / 180, vit: () => 0 };
  const n = p.length, T = p.map(q => q[0]);
  const pente = k => {
    if (n < 2) return [0];
    const s = []; for (let i = 0; i < n - 1; i++) s.push((p[i + 1][k] - p[i][k]) / (T[i + 1] - T[i]));
    const m = [s[0]]; for (let i = 1; i < n - 1; i++) m.push(s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]));
    m.push(s[n - 2]); return m;
  };
  const M = { 1: pente(1), 2: pente(2) };
  const val = (t, k) => {
    if (t <= T[0]) return p[0][k] + M[k][0] * (t - T[0]); if (t >= T[n - 1]) return p[n - 1][k] + M[k][n - 1] * (t - T[n - 1]);
    let i = 0; while (t > T[i + 1]) i++;
    const h = T[i + 1] - T[i], u = (t - T[i]) / h, a = u * u, b = a * u;
    return (2 * b - 3 * a + 1) * p[i][k] + (b - 2 * a + u) * h * M[k][i] + (3 * a - 2 * b) * p[i + 1][k] + (b - a) * h * M[k][i + 1];
  };
  const pos = t => [val(t, 1), val(t, 2)];
  const cap = t => { for (const s of [1, -1]) for (let i = 0; i < 40; i++) { const u = t - s * i * .25, [x, d] = pos(u - .06), [X, D] = pos(u + .06); if (Math.hypot(X - x, D - d) > .02) return Math.atan2(X - x, D - d); } return 0; };
  return { pos, cap, vit: t => { const [x, d] = pos(t - .1), [X, D] = pos(t + .1); return Math.hypot(X - x, D - d) / .2; } };
}
const actif = (v, t) => v === true || v === 1 || (Array.isArray(v) && t >= v[0] && t <= (v[1] ?? 1e9));

/* ---------- Véhicules ---------- */
const VITRE = () => memo("vitre", () => new THREE.MeshStandardMaterial({ color: 0x0c1418, roughness: .08, metalness: .75, envMapIntensity: 1.3 }));
const peinture = c => memo("p" + c, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, metalness: .25, clearcoat: 1, clearcoatRoughness: .1 }));
const NOIR = () => mat(0x15181a, .7), CHROME = () => mat(0xb8c0c5, .3, .9), PNEU = () => mat(0x111214, .95);
function profil(pts, larg, bis = .07) {
  return memo("pr" + JSON.stringify(pts) + larg, () => {
    const s = new THREE.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: larg - 2 * bis, bevelEnabled: true, bevelSize: bis, bevelThickness: bis, bevelSegments: 3 });
    g.translate(0, 0, -(larg - 2 * bis) / 2); g.rotateY(PI / 2); // z de la forme : + vers l'avant
    return g;
  });
}
function roue(p, x, z, r = .33, l = .22) { const g = new THREE.Group(); g.position.set(x, r, z); const a = mesh(cyl(r, l, 22), PNEU(), 0, 0, 0, g), b = mesh(cyl(r * .62, l + .02, 14), CHROME(), 0, 0, 0, g), c = mesh(cyl(r * .3, l + .03, 8), NOIR(), 0, 0, 0, g); a.rotation.z = b.rotation.z = c.rotation.z = PI / 2; p.add(g); return g; }
const plaque = () => memo("plq", () => new THREE.MeshStandardMaterial({ map: texture(128, 28, (c, w, h) => { c.fillStyle = "#f4f4f0"; c.fillRect(0, 0, w, h); c.fillStyle = "#0b4ea2"; c.fillRect(0, 0, 11, h); c.fillRect(w - 11, 0, 11, h); c.fillStyle = "#111"; c.font = "bold 22px Arial"; c.textAlign = "center"; c.fillText("GV-419-LM", w / 2, 22); }), roughness: .5 }));
const halo = () => memo("halo", () => texture(64, 64, c => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(.25, "rgba(255,255,255,.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }));
function lampe(p, w, h, x, y, z, coul, dir, taille, eteint) { // dir : -1 avant, 1 arrière
  const m = mesh(boite(w, h, .06), lum(coul, .25), x, y, z, p); m.castShadow = false;
  const g = new THREE.Mesh(memo("ghalo", () => new THREE.PlaneGeometry(1, 1)), new THREE.MeshBasicMaterial({ map: halo(), color: coul, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false }));
  g.position.set(x, y, z + dir * .1); g.scale.setScalar(taille); g.visible = false; p.add(g);
  const nom = coul + "";
  return (on, fort = 1) => { m.material = on ? lum(+nom, 3.2 * fort) : eteint || lum(+nom, .22); g.visible = on; g.material.opacity = Math.min(1, .8 * fort); };
}
function feux(p, larg, zAv, zAr, yAv, yAr, tail = 1) {
  const x = larg / 2 - .2, av = [], ar = [], cg = [], cd = [];
  for (const s of [-1, 1]) {
    av.push(lampe(p, .34, .15, s * x, yAv, zAv, 0xfff3d6, -1, 1.1 * tail)); ar.push(lampe(p, .3, .17, s * x, yAr, zAr, 0xff1a12, 1, .75 * tail));
    const l = s < 0 ? cg : cd; l.push(lampe(p, .13, .12, s * (x + .1), yAv - .16, zAv + .02, 0xff9500, -1, .7 * tail), lampe(p, .16, .1, s * (x + .06), yAr - .16, zAr - .01, 0xff9500, 1, .8 * tail));
  }
  const f3 = lampe(p, .4, .05, 0, yAr + .55, zAr - .25, 0xff1a12, 1, .4);
  return { av, ar, cg, cd, f3 };
}
const GAB = {
  citadine: { L: 3.9, l: 1.74, corps: [[1.93, .3], [1.95, .62], [1.8, .8], [.95, .93], [-1.85, .98], [-1.93, .75], [-1.9, .3]], vitre: [[1, .92], [.32, 1.42], [-1.45, 1.42], [-1.86, .97]], toit: [.26, -1.46, 1.44] },
  berline: { L: 4.5, l: 1.8, corps: [[2.2, .3], [2.24, .6], [2.05, .76], [1.05, .9], [-1.5, .97], [-2.2, .95], [-2.24, .7], [-2.2, .3]], vitre: [[1.1, .9], [.3, 1.4], [-1.05, 1.4], [-1.85, .96]], toit: [.22, -1.08, 1.42] },
  suv: { L: 4.5, l: 1.86, corps: [[2.18, .38], [2.22, .8], [2.05, 1], [1.15, 1.1], [-2.12, 1.14], [-2.22, .9], [-2.18, .38]], vitre: [[1.2, 1.08], [.5, 1.62], [-1.75, 1.62], [-2.12, 1.13]], toit: [.45, -1.78, 1.65] },
};
function voiture(kind, coul) {
  const g = new THREE.Group(), G = GAB[kind], p = peinture(coul);
  mesh(profil(G.corps, G.l), p, 0, 0, 0, g); mesh(profil(G.vitre, G.l - .2, .05), VITRE(), 0, 0, 0, g);
  const [z0, z1, y] = G.toit; mesh(profil([[z0 + .05, y - .02], [z0 - .12, y + .035], [z1 + .15, y + .035], [z1 - .08, y - .02]], G.l - .26, .03), p, 0, 0, 0, g);
  const pil = (a, b) => { for (const s of [-1, 1]) { const dz = b[0] - a[0], dy = b[1] - a[1], m = mesh(boite(.07, .09, 1), p, s * (G.l / 2 - .1), (a[1] + b[1]) / 2, -(a[0] + b[0]) / 2, g); m.scale.z = Math.hypot(dz, dy); m.rotation.x = Math.atan2(dy, dz); } };
  const v = G.vitre; pil(v[0], v[1]); pil(v[2], v[3]); const mz = (v[1][0] + v[2][0]) / 2 + .1; pil([mz, v[0][1]], [mz - .06, v[1][1]]);
  const a = G.corps[1][0], y0 = G.corps[0][1];
  mesh(boite(G.l - .1, .22, .2), NOIR(), 0, y0 + .08, -a + .04, g); mesh(boite(G.l - .1, .22, .2), NOIR(), 0, y0 + .08, a - .04, g); mesh(boite(.8, .16, .06), NOIR(), 0, y0 + .33, -a - .02, g);
  mesh(boite(.5, .11, .02), plaque(), 0, y0 + .13, -a - .08, g).rotation.y = PI; mesh(boite(.5, .11, .02), plaque(), 0, y0 + .32, a + .08, g);
  for (const s of [-1, 1]) { mesh(boite(.2, .13, .1), p, s * (G.l / 2 + .08), v[0][1] + .1, -v[0][0] + .25, g); mesh(boite(.02, .5, .012), NOIR(), s * (G.l / 2 + .003), .7, -.1, g); mesh(boite(.02, .03, .16), CHROME(), s * (G.l / 2 + .01), .82, .15, g); }
  const e = G.L * .31, r = kind === "suv" ? .37 : .32;
  for (const s of [-1, 1]) for (const z of [-e, e]) { roue(g, s * (G.l / 2 - .1), z, r); const m = mesh(cyl(r + .06, .06, 20), NOIR(), s * (G.l / 2 - .02), r + .02, z, g); m.rotation.z = PI / 2; m.castShadow = false; }
  return { g, L: G.L, l: G.l, f: feux(g, G.l, -a - .06, a + .05, y0 + .4, y0 + .48), hp: v[0][1] };
}
function fourgon(coul, type) {
  const g = new THREE.Group(), p = peinture(coul), l = 1.98;
  mesh(profil([[2.6, .4], [2.62, .95], [2.4, 1.12], [1.85, 1.3], [1.2, 2.15], [1, 2.25], [-2.5, 2.3], [-2.6, 2.1], [-2.6, .4]], l), p, 0, 0, 0, g);
  mesh(profil([[1.93, 1.34], [1.36, 2.06], [1.28, 2.06], [1.8, 1.34]], l - .2, .04), VITRE(), 0, 0, -.06, g);
  for (const s of [-1, 1]) { mesh(boite(.03, .52, .8), VITRE(), s * l / 2, 1.62, -1, g); mesh(boite(.2, .32, .1), NOIR(), s * (l / 2 + .12), 1.45, -1.6, g); mesh(boite(.7, .6, .03), VITRE(), s * .46, 1.68, 2.66, g); }
  mesh(boite(l, .24, .16), NOIR(), 0, .45, -2.62, g); mesh(boite(l, .24, .16), NOIR(), 0, .45, 2.62, g); mesh(boite(.5, .11, .02), plaque(), 0, .75, 2.7, g);
  for (const s of [-1, 1]) for (const z of [-1.7, 1.6]) roue(g, s * .88, z, .36);
  const o = { g, L: 5.2, l, f: feux(g, l, -2.68, 2.68, .95, 1.1) };
  if (type) { for (const s of [-1, 1]) mesh(boite(.02, .2, 5), mat(type === "pompiers" ? 0xf5d000 : 0x1560bd, .5), s * (l / 2 + .01), 1.1, 0, g); o.gyro = [lampe(g, .36, .16, -.6, 2.42, -.9, 0x2a7dff, -1, 1.7), lampe(g, .36, .16, .6, 2.42, -.9, 0x2a7dff, -1, 1.7), lampe(g, .3, .14, -.7, 2.36, 2.5, 0x2a7dff, 1, 1.3), lampe(g, .3, .14, .7, 2.36, 2.5, 0x2a7dff, 1, 1.3)]; }
  return o;
}
function camion(coul) {
  const g = new THREE.Group(), p = peinture(coul), l = 2.5;
  mesh(profil([[7, .5], [7.05, 1.4], [6.9, 2.9], [6.5, 3.3], [4.9, 3.4], [4.9, .5]], l), p, 0, 0, 0, g); mesh(boite(2.2, .85, .06), VITRE(), 0, 2.25, -7.02, g);
  for (const s of [-1, 1]) { mesh(boite(.04, .7, .9), VITRE(), s * 1.25, 2.2, -6.1, g); mesh(boite(.12, .7, .22), NOIR(), s * 1.45, 2.2, -6.8, g); }
  const b = mesh(boite(2.54, 2.85, 11.2), mat(0xe8ebec, .6), 0, 2.55, 1.2, g); for (const s of [-1, 1]) { mesh(boite(.03, .5, 8), p, s * 1.28, 2.6, 1, g); mesh(boite(.03, .1, 11), mat(0xd01818, .4), s * 1.28, 1.2, 1.2, g); }
  mesh(boite(.04, 2.7, .03), mat(0x8a9399), 0, 2.55, 6.82, g); mesh(boite(2.5, .12, .05), mat(0xd01818, .4), 0, 1.25, 6.82, g); mesh(boite(2.3, .16, .1), NOIR(), 0, .55, 6.75, g); mesh(boite(.5, .11, .02), plaque(), 0, .8, 6.84, g);
  for (const s of [-1, 1]) { for (const z of [-6.2, -3.2, 3.2, 4.4, 5.6]) roue(g, s * 1.08, z, .5, .3); mesh(boite(.05, .5, 5), mat(0x59636a), s * 1.2, .75, 0, g); }
  return { g, L: 14, l, f: feux(g, l, -7.12, 6.85, .95, .9, 1.3) };
}
function autobus(coul, tram) {
  const g = new THREE.Group(), p = peinture(coul), L = tram ? 24 : 12, l = 2.5, h = L / 2;
  mesh(profil([[h, .35], [h + .03, 1.2], [h - .12, 2.95], [h - .4, 3.1], [-h + .2, 3.1], [-h, 2.9], [-h, .35]], l), p, 0, 0, 0, g);
  mesh(boite(2.2, 1.45, .05), VITRE(), 0, 1.95, -h - .02, g); mesh(boite(2, .9, .05), VITRE(), 0, 2.1, h + .08, g);
  for (const s of [-1, 1]) { mesh(boite(.04, 1.05, L - 1.2), VITRE(), s * 1.25, 1.95, .1, g); for (let z = -h + 1.6; z < h - 1; z += 2.6) mesh(boite(.05, 1.1, .1), p, s * 1.255, 1.95, z, g); if (!tram) for (const z of [-h + 2.6, h - 3]) roue(g, s * 1.08, z, .48, .3); }
  mesh(boite(1.7, .26, .04), lum(0xffa020, 1.4), 0, 2.86, -h - .02, g);
  if (tram) mesh(boite(2.3, .3, L - 1), NOIR(), 0, .25, 0, g); else mesh(boite(.5, .11, .02), plaque(), 0, .65, h + .1, g);
  return { g, L, l, f: feux(g, l, -h - .1, h + .08, .8, .95, 1.3) };
}
function tracteur() {
  const g = new THREE.Group(), v = peinture(0x2f7d32);
  mesh(boite(.9, .75, 1.9), v, 0, 1.25, -1.1, g); mesh(boite(1.45, 1.25, 1.4), VITRE(), 0, 2.05, .6, g); mesh(boite(1.6, .12, 1.6), v, 0, 2.75, .6, g); mesh(boite(1.5, .5, 1.4), NOIR(), 0, 1.15, .6, g); mesh(cyl(.05, 1), NOIR(), .3, 2, -1.5, g);
  for (const s of [-1, 1]) { roue(g, s * 1, .8, .82, .45); roue(g, s * .8, -1.6, .5, .3); }
  mesh(boite(1.9, 1.1, 3.2), mat(0x8a4b2a, .8), 0, 1.35, 3.8, g); for (const s of [-1, 1]) roue(g, s * .95, 4.2, .5, .3);
  return { g, L: 7.5, l: 2, f: feux(g, 1.9, -2.08, 5.42, 1.2, 1), gyro: [lampe(g, .16, .16, 0, 2.92, .6, 0xff9500, 1, 1.2)] };
}
/* ---------- Personnes ---------- */
const PEAU = [0xe6b48f, 0xc68a62, 0x8a5a3c, 0xf0c6a4], HABITS = [0xb5342b, 0x2b5d8c, 0x3d7a4e, 0xd9a22b, 0x6b4a86, 0x39434a, 0xe2e0d8];
function humain(o = {}) {
  const g = new THREE.Group(), corps = new THREE.Group(); g.add(corps);
  const h = mat(o.haut ?? pris(HABITS), .9), b = mat(o.bas ?? pris([0x24303c, 0x3a3f44, 0x4b5a6b, 0x6b5a44]), .9), p = mat(o.peau ?? pris(PEAU), .8);
  mesh(caps(.17, .38), h, 0, 1.18, 0, corps).scale.set(1.15, 1, .75); mesh(caps(.15, .1), b, 0, .9, 0, corps).scale.set(1.1, 1, .8); mesh(boule(.115), p, 0, 1.64, 0, corps); mesh(cyl(.05, .12), p, 0, 1.5, 0, corps);
  if (o.casque) mesh(boule(.15), peinture(o.casque), 0, 1.66, 0, corps); else mesh(boule(.12), mat(o.cheveux ?? pris([0x2a1c14, 0x5b3a22, 0x111111, 0xb08a4a])), 0, 1.675, .018, corps);
  if (o.gilet) { mesh(caps(.18, .34), mat(0xd8f000, .6, 0, { emissive: 0x5a6400 }), 0, 1.18, 0, corps).scale.set(1.17, 1, .8); mesh(cyl(.205, .05), mat(0xe8ecee, .3), 0, 1.1, 0, corps).scale.z = .72; }
  const membre = (m, x, y, r, L1, L2, bout) => { const a = new THREE.Group(); a.position.set(x, y, 0); corps.add(a); mesh(caps(r, L1), m, 0, -L1 / 2 - r / 2, 0, a); const k = new THREE.Group(); k.position.y = -L1 - r; a.add(k); mesh(caps(r * .85, L2), m, 0, -L2 / 2 - r / 2, 0, k); mesh(bout ? boite(.1, .08, .25) : boule(.05), bout ? NOIR() : p, 0, -L2 - r, bout ? -.05 : 0, k); a.k = k; return a; };
  const jg = membre(b, -.1, .88, .075, .32, .3, 1), jd = membre(b, .1, .88, .075, .32, .3, 1), bg = membre(h, -.25, 1.4, .05, .22, .22), bd = membre(h, .25, 1.4, .05, .22, .22);
  if (o.sac) mesh(boite(.3, .38, .16), mat(0xd6402f), 0, 1.22, .2, corps);
  if (o.canne) { const c = mesh(cyl(.014, 1.25), mat(0xffffff, .4), .28, .62, -.5, corps); c.rotation.x = .75; bd.rotation.x = .6; }
  if (o.taille) g.scale.setScalar(o.taille);
  return { g, corps, jg, jd, bg, bd };
}
function pieton(o) {
  const h = humain(o), pose = o.pose;
  if (pose === "couche") { h.corps.rotation.x = PI / 2; h.corps.position.y = .17; h.bg.rotation.z = -.5; h.jd.rotation.x = .3; }
  if (pose === "pls") { h.corps.rotation.set(PI / 2, 0, 0); h.corps.rotation.y = PI / 2; h.corps.position.y = .25; h.jd.rotation.x = 1.2; h.jd.k.rotation.x = -1.4; h.bd.rotation.x = 1.9; h.bd.k.rotation.x = 1.2; }
  if (pose === "genou") { h.corps.position.y = -.42; h.jg.k.rotation.x = -1.7; h.jd.k.rotation.x = -1.7; h.bg.rotation.x = h.bd.rotation.x = .7; h.corps.rotation.x = -.35; }
  if (pose === "massage") { h.corps.position.y = -.42; h.jg.k.rotation.x = h.jd.k.rotation.x = -1.7; h.bg.rotation.x = h.bd.rotation.x = 1.15; h.bg.rotation.z = .3; h.bd.rotation.z = -.3; h.corps.rotation.x = -.5; }
  if (pose === "leve") { h.bd.rotation.z = PI - .1; }
  if (pose === "tendus") { h.bd.rotation.z = PI / 2; h.bg.rotation.z = -PI / 2; }
  if (pose === "tel") { h.bd.rotation.x = 1; h.bd.k.rotation.x = 1.6; }
  return { g: h.g, L: .5, l: .5, anim: (t, v) => { if (pose === "massage") h.corps.position.y = -.42 + .04 * Math.sin(t * 11.5); if (pose && pose !== "tel") return; const a = Math.min(1, v / 1.2) * .55, s = Math.sin(t * Math.min(11, 3 + v * 3.4)); h.jg.rotation.x = a * s; h.jd.rotation.x = -a * s; h.jg.k.rotation.x = -Math.max(0, -a * s) * 1.3; h.jd.k.rotation.x = -Math.max(0, a * s) * 1.3; h.bg.rotation.x = -a * s; if (!o.canne && !pose) h.bd.rotation.x = a * s; } };
}
function deuxRoues(type, o) {
  const g = new THREE.Group(), R = [], moto = type === "moto", r = moto ? .32 : type === "trottinette" ? .12 : .34, e = moto ? .72 : type === "trottinette" ? .5 : .52;
  for (const z of [-e, e]) { const w = new THREE.Group(); w.position.set(0, r, z); const t = mesh(new THREE.TorusGeometry(r - (moto ? .06 : .02), moto ? .07 : .025, 8, 24), PNEU(), 0, 0, 0, w); t.rotation.y = PI / 2; if (!moto) for (let i = 0; i < 4; i++) mesh(boite(.012, r * 1.8, .012), CHROME(), 0, 0, 0, w).rotation.x = i * PI / 4; else mesh(cyl(.17, .06), CHROME(), 0, 0, 0, w).rotation.z = PI / 2; g.add(w); R.push(w); }
  const h = humain({ casque: moto ? (o.casque ?? 0xd6402f) : o.casque, ...o }); g.add(h.g);
  const barre = (a, b, m, ep = .03) => { const v = new THREE.Vector3(0, b[0] - a[0], b[1] - a[1]), k = mesh(boite(ep, 1, ep), m, 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, g); k.scale.y = v.length(); k.rotation.x = Math.atan2(v.z, v.y); };
  let f = null;
  if (moto) {
    const p = peinture(o.c ?? 0x1f4e9c); mesh(boite(.3, .3, .62), p, 0, .86, -.18, g); mesh(boite(.34, .36, .3), p, 0, .92, -.62, g); mesh(boite(.28, .1, .7), NOIR(), 0, .86, .45, g); mesh(boite(.32, .34, .5), mat(0x3a4146, .5, .6), 0, .5, 0, g); barre([.32, -.72], [1.05, -.5], CHROME(), .06); mesh(boite(.7, .04, .04), NOIR(), 0, 1.08, -.5, g); mesh(boite(.2, .13, .02), plaque(), 0, .62, .98, g); mesh(cyl(.05, .6), CHROME(), .2, .4, .5, g).rotation.x = PI / 2;
    h.g.position.set(0, -.02, .28); h.corps.rotation.x = -.18; for (const j of [h.jg, h.jd]) { j.rotation.x = 1.25; j.k.rotation.x = -1.5; } h.jg.rotation.z = -.2; h.jd.rotation.z = .2; for (const b of [h.bg, h.bd]) { b.rotation.x = 1.25; b.k.rotation.x = .1; }
    f = { av: [lampe(g, .2, .16, 0, .95, -.79, 0xfff3d6, -1, 1.1)], ar: [lampe(g, .2, .08, 0, .82, .84, 0xff1a12, 1, .7)], cg: [lampe(g, .08, .06, -.24, .85, .8, 0xff9500, 1, .55), lampe(g, .08, .06, -.3, .95, -.68, 0xff9500, -1, .5)], cd: [lampe(g, .08, .06, .24, .85, .8, 0xff9500, 1, .55), lampe(g, .08, .06, .3, .95, -.68, 0xff9500, -1, .5)] };
  } else if (type === "trottinette") {
    mesh(boite(.16, .04, 1), NOIR(), 0, .16, 0, g); barre([.16, -.48], [1.1, -.36], NOIR(), .04); mesh(boite(.45, .03, .03), NOIR(), 0, 1.1, -.36, g); h.g.position.set(0, .16, .12); h.bg.rotation.x = h.bd.rotation.x = .75; h.bg.k.rotation.x = h.bd.k.rotation.x = .4; h.jg.rotation.x = .12;
  } else {
    const p = peinture(o.c ?? 0xd6402f); barre([.34, .52], [.86, .2], p); barre([.34, .52], [.32, .08], p); barre([.32, .08], [.86, .2], p); barre([.32, .08], [.9, -.36], p, .04); barre([.84, .18], [.88, -.36], p); barre([.34, -.52], [1.02, -.34], p); mesh(boite(.5, .03, .03), NOIR(), 0, 1.04, -.38, g); mesh(boite(.14, .05, .24), NOIR(), 0, .96, .24, g);
    h.g.position.set(0, .12, .22); h.corps.rotation.x = -.42; h.corps.position.set(0, 0, .3); for (const b of [h.bg, h.bd]) { b.rotation.x = 1.35; b.k.rotation.x = .15; } if (o.bras) { const b = o.bras < 0 ? h.bg : h.bd; b.rotation.set(0, 0, o.bras * PI / 2); b.k.rotation.x = 0; }
    f = { av: [lampe(g, .06, .06, 0, .95, -.42, 0xfff3d6, -1, .5)], ar: [lampe(g, .06, .06, 0, .8, .34, 0xff1a12, 1, .45)], cg: [], cd: [] };
  }
  return { g, L: moto ? 2.1 : 1.8, l: .6, f, anim: (t, v, dist) => { R.forEach(w => { w.rotation.x = -dist / r; }); if (type === "velo") { const a = dist * .9; h.jg.rotation.x = 1.0 + .38 * Math.sin(a); h.jg.k.rotation.x = -1.15 + .5 * Math.cos(a); h.jd.rotation.x = 1.0 - .38 * Math.sin(a); h.jd.k.rotation.x = -1.15 - .5 * Math.cos(a); } } };
}
function creer(a) {
  const c = a.c ?? pris([0xb71c1c, 0x1f4e9c, 0xe9ecee, 0x2c3236, 0x8d989f, 0x7a1f2b, 0x2e6b57, 0xc9b27a]);
  switch (a.k) {
    case "citadine": case "berline": case "suv": return voiture(a.k, c);
    case "voiture": return voiture(pris(["citadine", "berline", "suv"]), c);
    case "fourgon": return fourgon(a.c ?? 0xf0f2f3);
    case "ambulance": return fourgon(0xf4f6f7, "ambulance"); case "pompiers": return fourgon(0xc01717, "pompiers");
    case "camion": return camion(a.c ?? 0x1f4e9c); case "bus": return autobus(a.c ?? 0xc8102e); case "tram": return autobus(a.c ?? 0xe9ecee, 1);
    case "tracteur": return tracteur(); case "moto": case "velo": case "trottinette": return deuxRoues(a.k, a);
    case "ballon": { const g = new THREE.Group(), b = mesh(boule(.13), mat(0xe03a2a, .5), 0, .13, 0, g); return { g, L: .2, l: .2, anim: (t, v, d) => { b.position.y = .13 + Math.abs(Math.sin(d * 1.6)) * .25; b.rotation.x = -d * 5; } }; }
    case "cone": { const g = new THREE.Group(); mesh(cyl(.17, .65, 16, .03), mat(0xff5a12, .6), 0, .35, 0, g); mesh(cyl(.125, .14, 16, .1), mat(0xffffff, .4), 0, .36, 0, g); mesh(boite(.4, .04, .4), mat(0xff5a12, .7), 0, .02, 0, g); return { g }; }
    case "triangle": { const g = new THREE.Group(), s = new THREE.Shape([[-.24, 0], [.24, 0], [0, .42]].map(q => new THREE.Vector2(...q))); s.holes.push(new THREE.Path([[-.14, .06], [0, .3], [.14, .06]].map(q => new THREE.Vector2(...q)))); mesh(new THREE.ShapeGeometry(s), mat(0xff1f10, .4, 0, { emissive: 0xb01008, side: THREE.DoubleSide }), 0, .06, 0, g); mesh(boite(.5, .03, .2), NOIR(), 0, .03, 0, g); return { g }; }
    case "barriere": { const g = new THREE.Group(); mesh(boite(2, .22, .05), memo("ray", () => new THREE.MeshStandardMaterial({ map: texture(256, 32, (x, w, h) => { x.fillStyle = "#fff"; x.fillRect(0, 0, w, h); x.fillStyle = "#d01818"; for (let i = -1; i < 9; i++) { x.beginPath(); x.moveTo(i * 32, h); x.lineTo(i * 32 + 16, h); x.lineTo(i * 32 + 32, 0); x.lineTo(i * 32 + 16, 0); x.fill(); } }) })), 0, .95, 0, g); for (const s of [-1, 1]) { mesh(boite(.06, 1.05, .06), mat(0x9aa4ab), s * .85, .52, 0, g); mesh(boite(.08, .06, .7), mat(0x9aa4ab), s * .85, .03, 0, g); } return { g }; }
    case "flaque": { const g = new THREE.Group(), m = mesh(new THREE.CircleGeometry(a.r || 1.2, 24), mat(a.c ?? 0x0a0c0e, .12, .3), 0, .03, 0, g); m.rotation.x = -PI / 2; m.scale.y = 1.7; m.castShadow = false; return { g }; }
    case "fumee": { const g = new THREE.Group(), B = [...Array(12)].map(() => { const m = new THREE.Mesh(memo("ghalo", () => new THREE.PlaneGeometry(1, 1)), new THREE.MeshBasicMaterial({ map: halo(), color: 0x6d7276, transparent: true, depthWrite: false, side: THREE.DoubleSide })); g.add(m); return m; }); return { g, anim: t => B.forEach((m, i) => { const u = ((t + 9) * .25 + i / 12) % 1; m.position.set(Math.sin(i * 7) * .4 + u * .8, u * 3.2, i * .02); m.scale.setScalar(.8 + u * 2.4); m.material.opacity = .8 * (1 - u) * Math.min(1, u * 6); }) }; }
    case "caisse": { const g = new THREE.Group(); mesh(boite(.8, .6, .7), mat(0xa9763f, .9), 0, .3, 0, g); return { g }; }
    default: return pieton(a);
  }
}

/* ---------- Décor ---------- */
const FACADES = [["#a8503c", "#8c3f2f", "#efe6d6"], ["#d8c7a3", "#c9b68f", "#ffffff"], ["#b9bfc0", "#a9b0b2", "#f3f3ee"], ["#c57f56", "#b36f48", "#f2e9da"], ["#e4ddd0", "#d6cdbd", "#7a8b8f"]];
const facade = (i, rdc) => memo("fac" + i + rdc, () => new THREE.MeshStandardMaterial({ roughness: .9, map: texture(256, 256, (c, w, h) => {
  const [m, j, e] = FACADES[i]; c.fillStyle = m; c.fillRect(0, 0, w, h);
  if (i % 3 === 0) { c.fillStyle = j; for (let y = 0; y < h; y += 8) { c.fillRect(0, y, w, 1.5); for (let x = (y / 8 % 2) * 8; x < w; x += 16) c.fillRect(x, y, 1.5, 8); } }
  c.fillStyle = j; c.fillRect(0, 0, w, 6);
  const V = (x, y, a, b) => { c.fillStyle = e; c.fillRect(x - 8, y - 8, a + 16, b + 16); const g = c.createLinearGradient(x, y, x + a, y + b); g.addColorStop(0, "#4d6472"); g.addColorStop(.5, "#22313a"); g.addColorStop(1, "#3a4d58"); c.fillStyle = g; c.fillRect(x, y, a, b); c.fillStyle = e; c.fillRect(x + a / 2 - 2, y, 4, b); c.fillRect(x, y + b * .45, a, 4); };
  if (!rdc) V(78, 58, 100, 140);
  else if (rdc === 1) { V(24, 50, 100, 120); c.fillStyle = e; c.fillRect(152, 36, 84, 220); c.fillStyle = ["#2e4a3b", "#5a2b22", "#26394d", "#443326", "#6a3a2a"][i]; c.fillRect(160, 44, 68, 212); }
  else { c.fillStyle = ["#23414f", "#6b2430", "#2e5140", "#3d3d42", "#8a5a1e"][i]; c.fillRect(0, 14, w, 242); c.fillStyle = "#1b272d"; c.fillRect(16, 74, 224, 160); c.fillStyle = "rgba(255,222,160,.55)"; c.fillRect(24, 82, 98, 140); c.fillRect(132, 82, 98, 140); c.fillStyle = "#fff"; c.font = "bold 34px Arial"; c.textAlign = "center"; c.fillText(["BOULANGERIE", "CAFÉ", "PRIMEUR", "PRESSE", "FLEURS"][i], 128, 56); }
}, true) }));
function immeubles(S, cote, x0, d0, d1, trous) {
  const lots = {}, aj = (k, g) => (lots[k] ||= []).push(g), toits = [];
  for (let d = d0; d < d1;) {
    const l = Math.round(entre(2, 4)) * 3.4, t = trous.find(q => d + l > q[0] && d < q[1]); if (t) { d = t[1]; continue; }
    const n = Math.round(entre(1, 3)), i = Math.floor(rnd() * 5), H = 3.2, prof = 11, zc = -(d + l / 2), xc = cote * (x0 + prof / 2);
    const mur = (y, h, k, nb) => { const g = new THREE.BoxGeometry(prof, h, l), u = g.attributes.uv; for (let q = 0; q < u.count; q++) u.setXY(q, u.getX(q) * (q < 8 ? l / 3.4 : 3), u.getY(q) * nb); g.translate(xc, y + h / 2, zc); aj(k, g); };
    mur(0, H, i + "|" + (rnd() < .35 ? 2 : 1), 1); mur(H, H * n, i + "|0", n);
    const h = H * (n + 1), s = new THREE.Shape([[-prof / 2 - .4, 0], [prof / 2 + .4, 0], [0, 3.4]].map(q => new THREE.Vector2(...q))), g = new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }); g.translate(xc, h, zc - l / 2); toits.push(g);
    if (rnd() < .7) { const c = new THREE.BoxGeometry(.7, 1.6, 1.1).toNonIndexed(); c.translate(xc - cote * 1.5, h + 3, zc); toits.push(c); }
    d += l + (rnd() < .12 ? 3 : 0);
  }
  for (const k in lots) { const [i, r] = k.split("|"); mesh(mergeGeometries(lots[k]), facade(+i, +r), 0, 0, 0, S); }
  if (toits.length) mesh(mergeGeometries(toits), mat(S.neige ? 0xeef2f5 : 0x4a4644, .9), 0, 0, 0, S);
}
function arbres(S, pos) {
  if (!pos.length) return;
  const feuille = () => memo("feu", () => { const L = []; let gr = graine; graine = 77; for (let i = 0; i < 7; i++) { const g = new THREE.IcosahedronGeometry(entre(.95, 1.45), 2), p = g.attributes.position; for (let q = 0; q < p.count; q++) { const x = p.getX(q), y = p.getY(q), z = p.getZ(q), k = 1 + .13 * Math.sin(x * 6 + i) * Math.cos(y * 7) + .1 * Math.sin(z * 9 + y * 4); p.setXYZ(q, x * k, y * k, z * k); } const nm = g.attributes.normal; for (let q = 0; q < p.count; q++) { const v = new THREE.Vector3(p.getX(q), p.getY(q), p.getZ(q)).normalize(); nm.setXYZ(q, v.x, v.y, v.z); } g.translate(entre(-1, 1), 3.6 + entre(-.7, 1.7), entre(-1, 1)); L.push(g); } graine = gr; return mergeGeometries(L); });
  const F = new THREE.InstancedMesh(feuille(), mat(0xffffff, .95), pos.length), T = new THREE.InstancedMesh(cyl(.17, 3.2, 8, .11), mat(0x5a4636, .95), pos.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), col = new THREE.Color();
  pos.forEach(([x, d, s], i) => { q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd() * TAU); m.compose(new THREE.Vector3(x, 0, -d), q, new THREE.Vector3(s, s * entre(.9, 1.2), s)); F.setMatrixAt(i, m); m.compose(new THREE.Vector3(x, 1.6 * s, -d), q, new THREE.Vector3(s, s, s)); T.setMatrixAt(i, m); F.setColorAt(i, S.neige ? col.setHSL(.55, .1, entre(.72, .85)) : col.setHSL(entre(.22, .3), entre(.32, .48), entre(.2, .32))); });
  for (const o of [F, T]) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; S.add(o); }
}
const bitume = () => memo("bit", () => texture(512, 512, (c, w, h) => { c.fillStyle = "#5d6164"; c.fillRect(0, 0, w, h); let gr = graine; graine = 5; for (let i = 0; i < 26000; i++) { const v = 70 + rnd() * 60; c.fillStyle = `rgba(${v},${v + 2},${v + 4},.5)`; c.fillRect(rnd() * w, rnd() * h, 1.6, 1.6); } c.strokeStyle = "rgba(40,42,44,.35)"; for (let i = 0; i < 5; i++) { c.beginPath(); let x = rnd() * w, y = rnd() * h; c.moveTo(x, y); for (let k = 0; k < 9; k++) c.lineTo(x += entre(-30, 30), y += entre(-34, 34)); c.stroke(); } graine = gr; }, true));
const herbe = () => memo("her", () => texture(512, 512, (c, w, h) => { c.fillStyle = "#64833f"; c.fillRect(0, 0, w, h); let gr = graine; graine = 9; for (let i = 0; i < 16000; i++) { c.fillStyle = `hsla(${entre(70, 105)},${entre(28, 45)}%,${entre(26, 46)}%,.5)`; c.fillRect(rnd() * w, rnd() * h, 2, entre(2, 6)); } graine = gr; }, true));
const dalle = () => memo("dal", () => texture(256, 256, (c, w, h) => { c.fillStyle = "#a9a7a1"; c.fillRect(0, 0, w, h); c.strokeStyle = "#8d8b86"; c.lineWidth = 2; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } }, true));
function sol(S, x0, x1, d0, d1, y, m, ech = 4) {
  const w = x1 - x0, L = d1 - d0; if (L <= .01) return; const g = new THREE.PlaneGeometry(w, L, Math.max(1, Math.round(w / 12)), Math.max(1, Math.round(L / 4))), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / ech, u.getY(i) * L / ech);
  g.rotateX(-PI / 2); const o = mesh(g, m, (x0 + x1) / 2, y, -(d0 + d1) / 2, S); o.castShadow = false; o.frustumCulled = false; return o;
}
function fleche(k) {
  return memo("fl" + k, () => texture(128, 384, (c) => { c.strokeStyle = c.fillStyle = "#f2f2ee"; c.lineWidth = 17; const tete = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -70); c.lineTo(34, 8); c.lineTo(-34, 8); c.fill(); c.restore(); };
    if (k === "velo") { c.lineWidth = 9; for (const x of [36, 92]) { c.beginPath(); c.arc(x, 230, 26, 0, TAU); c.stroke(); } c.beginPath(); c.moveTo(36, 230); c.lineTo(52, 180); c.lineTo(84, 180); c.lineTo(62, 230); c.lineTo(36, 230); c.moveTo(92, 230); c.lineTo(80, 165); c.lineTo(94, 160); c.stroke(); return; }
    if (k === "bus") { c.save(); c.scale(1, 3); c.font = "bold 58px Arial"; c.textAlign = "center"; c.fillText("BUS", 64, 88, 124); c.restore(); return; }
    c.beginPath(); c.moveTo(64, 384); c.lineTo(64, 200); c.stroke(); if (k.includes("t")) { c.beginPath(); c.moveTo(64, 220); c.lineTo(64, 80); c.stroke(); tete(64, 80, 0); }
    for (const [q, s] of [["g", -1], ["d", 1]]) if (k.includes(q)) { c.beginPath(); c.moveTo(64, 260); c.quadraticCurveTo(64, 200, 64 + s * 26, 180); c.stroke(); tete(64 + s * 20, 184, s * 1.05); } }));
}
const CIEL = { jour: ["#2f6cb5", "#5f9bd4", "#cfe3f0"], gris: ["#8b98a2", "#a9b4bb", "#bcc4c8"], nuit: ["#04070d", "#0a1220", "#141d2c"], soir: ["#41598c", "#b98f88", "#f0c492"] };
const ciel = k => memo("ciel" + k, () => { const t = texture(1024, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h / 2); CIEL[k].forEach((v, i) => g.addColorStop([0, .62, 1][i], v)); c.fillStyle = g; c.fillRect(0, 0, w, h); const b = c.createLinearGradient(0, h / 2, 0, h * .62); b.addColorStop(0, CIEL[k][2]); b.addColorStop(1, k === "nuit" ? "#0a0e12" : "#79806f"); c.fillStyle = b; c.fillRect(0, h / 2, w, h / 2); if (k === "jour" || k === "soir") { let gr = graine; graine = 31; for (let i = 0; i < 26; i++) { const x = rnd() * w, y = entre(90, 215), n = 6 + rnd() * 8; for (let j = 0; j < n; j++) { const r = entre(8, 24), X = x + (j - n / 2) * 11, Y = y + entre(-4, 4), q = c.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, "rgba(255,255,255,.32)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(X - r, Y - r, r * 2, r * 2); } } graine = gr; } if (k === "nuit") for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(255,255,255,${Math.random() * .7})`; c.fillRect(Math.random() * w, Math.random() * 200, 1, 1); } }); t.mapping = THREE.EquirectangularReflectionMapping; return t; });

/* ---------- Construction d'une scène ---------- */
function construire(s, gl, tex) {
  graine = 1; for (const c of s.id || "x") graine = (graine * 31 + c.charCodeAt(0)) % 2147483000 + 1;
  const S = new THREE.Scene(), ville = s.env === "ville", auto = s.env === "autoroute", L0 = s.L ?? (auto ? 0 : 1), R0 = s.R ?? (auto ? 2 : 1), xg = -L0 * W, xd = R0 * W, FIN = 620, DEB = -130, vis = s.brume;
  S.neige = !!s.neige; const nuit = !!s.nuit, gris = s.pluie || vis || s.neige, kc = nuit ? "nuit" : gris ? "gris" : s.soir ? "soir" : "jour";
  BEND.value.set((s.virage || 0) / 1000, (s.cote || 0) / 1000, s.vd ?? 12);
  const dome = new THREE.Mesh(boule(1, 40), new THREE.ShaderMaterial({ uniforms: { m: { value: ciel(kc) }, f: { value: new THREE.Vector4(0, 0, 0, 0) } }, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, vertexShader: "varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); }", fragmentShader: "uniform sampler2D m; uniform vec4 f; varying vec3 v; void main(){ vec3 d = normalize(v); vec3 c = texture2D(m, vec2(atan(d.x, -d.z) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5)).rgb; gl_FragColor = vec4(mix(c, f.rgb, f.a), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}" })); dome.frustumCulled = false; dome.renderOrder = -10; S.add(dome); S.environment = memo("env" + kc, () => { const p = new THREE.PMREMGenerator(gl), r = p.fromEquirectangular(ciel(kc === "soir" ? "gris" : kc)).texture; return r; });
  const fc = new THREE.Color(vis ? (nuit ? "#1a1e22" : "#b9c0c4") : CIEL[kc][2]); S.fog = new THREE.Fog(fc, vis ? vis * .12 : s.pluie ? 30 : 160, vis ? vis * 1.25 : s.pluie ? 340 : 640); if (vis) dome.material.uniforms.f.value.set(fc.r, fc.g, fc.b, 1);
  S.add(new THREE.HemisphereLight(nuit ? 0x5a6a88 : 0xdcebf7, nuit ? 0x14161a : 0x75735f, nuit ? (ville ? .75 : .28) : gris ? 1.5 : .85));
  const sun = new THREE.DirectionalLight(nuit ? 0x8fa6cc : s.soir ? 0xffb070 : 0xfff1d8, nuit ? .15 : gris ? .5 : 2.7); S.add(sun, sun.target);
  if (!gris && !nuit) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 160 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; }
  const mouille = s.pluie, mr = memo("route" + !!mouille + !!s.neige, () => new THREE.MeshStandardMaterial({ map: s.neige ? null : bitume(), color: s.neige ? 0xc9d2d8 : mouille ? 0x767b80 : 0xb9bbbb, roughness: mouille ? .32 : .92, metalness: mouille ? .12 : 0 })), mh = mat(s.neige ? 0xf2f6f8 : 0xd8dfcc, 1, 0, {}); if (!s.neige && !mh.map) { mh.map = herbe(); mh.needsUpdate = true; } const mt = mat(s.neige ? 0xe6ecef : 0xf4f2ec, .9); if (!s.neige && !mt.map) { mt.map = dalle(); mt.needsUpdate = true; }
  sol(S, -330, 330, DEB, FIN + 60, -.05, mh, 9);
  const X = (s.cross ? [].concat(s.cross) : []).map(c => ({ l: 1, r: 1, w: 7, ...c })), rp = s.rp && { r: 13, ...s.rp }, bau = auto || s.bau ? 3 : ville ? 0 : .6, trot = ville && !s.sansTrottoir;
  const pk = s.pk ? 2.2 : 0, bande = s.bande === "velo" ? 1.7 : s.bande === "bus" ? 3.5 : 0, ins = s.ins ? W : 0, xe = xd + bande + pk, routeFin = s.fin ?? FIN;
  sol(S, xg - (auto ? 1 : bau), xe + bau + (ins && !auto ? W : 0), DEB, routeFin, 0, mr); if (ins && auto) sol(S, xe + bau, xe + bau + 1.6, s.ins[0] - 40, s.ins[1] + 30, 0, mr);
  if (s.terre) sol(S, xg - .8, xe + .8, DEB, X[0].d - X[0].w / 2, .012, mat(0x94785a, 1));
  /* marquage */
  const M = [], q = (x, d, w, l, c = 0xf4f4ef, a = 0) => M.push([x, d, w, l, c, a]);
  const zones = [...X.map(c => [c.d - c.w / 2 - (c.stop ?? 0), c.d + c.w / 2]), ...(rp ? [[rp.d - rp.r - 5, rp.d + rp.r + 5]] : []), ...(s.pn ? [[s.pn.d - 4, s.pn.d + 4]] : [])], libre = d => !zones.some(z => d > z[0] && d < z[1]);
  const ligne = (x, type, a = DEB, b = Math.min(routeFin, 460), w = .14, c) => { const P = { c: [4, 4], d: [3, 13], dis: [3, 4.33], r: [3, 6.5], bau: [20, 33], t2: [3, 6.5], st: [1.2, 2.4] }[type] || [4, 4]; for (let d = Math.ceil(a / P[1]) * P[1]; d < b; d += P[1]) if (libre(d) && libre(d + P[0])) q(x, d + P[0] / 2, w, P[0] + (type === "c" ? .05 : 0), c); };
  const axe = s.axe ?? "d"; if (L0 && R0) { if (axe === "mc") { ligne(-.12, "d"); ligne(.12, "c"); } else if (axe === "md") { ligne(-.12, "c"); ligne(.12, "dis"); } else if (axe) (Array.isArray(axe) ? axe : [[axe]]).forEach(([k, a, b]) => ligne(0, k, a, b)); }
  for (let i = 1; i < R0; i++) ligne(i * W, s.voies || "d"); for (let i = 1; i < L0; i++) ligne(-i * W, "d");
  if (auto) { ligne(.15, "c", DEB, 460, .2); if (ins) { ligne(xd, "bau", DEB, s.ins[0]); ligne(xd, "t2", s.ins[0], s.ins[1], .3); ligne(xd, "bau", s.ins[1] + 8); } else ligne(xd, s.sansBau ? "c" : "bau", DEB, 460, .22); }
  else if (!ville && !s.terre) { ligne(xg + .1, "r", DEB, 460, .16); ligne(xe - .1, s.bau ? "bau" : "r", DEB, 460, .16); }
  if (bande) ligne(xd, s.bande === "bus" ? "bau" : "t2", DEB, 460, .2); if (pk) for (let d = -60; d < 220; d += 5.5) if (libre(d) && libre(d + 5)) { q(xd + bande + pk / 2, d, pk, .1); } if (pk) ligne(xd + bande, "st", -60, 220, .1);
  const barreStop = (x, d, w) => q(x, d, w, .5), dents = (x, d, w) => { for (let i = 0; i < w / 1; i++) q(x - w / 2 + .5 + i, d, .55, .5); };
  for (const p of [].concat(s.pp ?? [])) for (let x = xg + .5; x < xd + bande; x += 1) q(x, p, .5, 3);
  for (const c of X) {
    const a = c.d - c.w / 2, b = c.d + c.w / 2;
    if (c.l) sol(S, -170, xg, a, b, .004, mr); if (c.r) sol(S, xe + bau - .02, 170, a, b, .004, mr);
    if (c.m === "stop") barreStop(xd / 2, a - 1.2 - (c.sas || 0), xd - .3); if (c.m === "cedez") dents(xd / 2, a - 1.2, xd - .3); if (c.m === "feu") q(xd / 2, a - 2 - (c.sas || 0), xd - .3, .3);
    if (c.sas) { q(xd / 2, a - 2, xd - .3, .3); decal(S, "velo", xd / 2, a - 2 - c.sas / 2, 1.6, 4.6); }
    const T = (x, k) => { if (k === "stop") q(x, c.d + (x > 0 ? 1.75 : -1.75), .5, 3.2); if (k === "cedez") for (let i = 0; i < 3; i++) q(x, c.d + (x > 0 ? .7 : -2.7) + i, .5, .55); };
    if (c.r) { T(xe + 1.4, c.mr); for (let x = xe + 5; x < 90; x += 6) q(x, c.d, 3, .13); } if (c.l) { T(xg - 1.4, c.ml); for (let x = xg - 5; x > -90; x -= 6) q(x, c.d, 3, .13); }
  }
  for (const [x, d, k] of s.fl || []) decal(S, k, x, d, 1.5, 5);
  if (s.jaune) ligne(xe - .16, s.jaune, -60, 200, .16, 0xf2c200);
  if (rp) {
    const r1 = rp.r, r0 = r1 - 7, g = new THREE.RingGeometry(r0, r1 + .6, 64, 3); g.rotateX(-PI / 2); const o = mesh(g, mr, 0, .01, -rp.d, S); o.castShadow = false;
    mesh(cyl(r0, .4, 48), mh, 0, .2, -rp.d, S); mesh(cyl(r0 + .12, .22, 48), mat(0xc9c9c4), 0, .11, -rp.d, S); arbres(S, [[0, rp.d, .7], [-1.8, rp.d + 1.4, .5], [1.7, rp.d - 1, .45]]); sol(S, -170, -r0, rp.d - 3.5, rp.d + 3.5, .004, mr); sol(S, r0, 170, rp.d - 3.5, rp.d + 3.5, .004, mr);
    dents(xd / 2, rp.d - r1 - 1.3, xd - .2); for (let x = r1 + 5; x < 90; x += 6) { q(x, rp.d, 3, .13); q(-x, rp.d, 3, .13); }
  }
  { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .6, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), g = new THREE.PlaneGeometry(1, 1); g.rotateX(-PI / 2); const I = new THREE.InstancedMesh(g, m, Math.max(1, M.length)), k = new THREE.Matrix4(), c = new THREE.Color(); M.forEach(([x, d, w, l, col], i) => { k.makeScale(w, 1, l); k.setPosition(x, .022, -d); I.setMatrixAt(i, k); I.setColorAt(i, c.set(col)); }); I.receiveShadow = true; I.frustumCulled = false; if (M.length && !s.neige) S.add(I); }
  /* bords */
  const coupe = (a, b, z) => { let r = [[a, b]]; for (const [u, v] of z) r = r.flatMap(([p, k]) => v <= p || u >= k ? [[p, k]] : [[p, u], [v, k]].filter(e => e[1] - e[0] > .2)); return r; };
  const zd = [...X.filter(c => c.r).map(c => [c.d - c.w / 2 - .5, c.d + c.w / 2 + .5]), ...(rp ? [[rp.d - rp.r - 4, rp.d + rp.r + 4]] : [])], zg = [...X.filter(c => c.l).map(c => [c.d - c.w / 2 - .5, c.d + c.w / 2 + .5]), ...(rp ? [[rp.d - rp.r - 4, rp.d + rp.r + 4]] : [])];
  const arb = [];
  if (ville) {
    const lt = trot ? 3.2 : 1;
    for (const [cote, x0, z] of [[1, xe, zd], [-1, -xg, zg]]) {
      if (trot) for (const [a, b] of coupe(DEB, 320, z)) { const o = sol(S, cote > 0 ? x0 : -x0 - lt, cote > 0 ? x0 + lt : -x0, a, b, .14, mt, 2); for (let d = a; d < b; d += 8) { const l = Math.min(8, b - d); mesh(boite(.16, .16, 1), mat(0xc4c2bc), cote * (x0 + .06), .08, -(d + l / 2), S).scale.z = l; } }
      immeubles(S, cote, x0 + lt + (s.recul || 0), DEB, 330, z.map(([a, b]) => [a - 2.6, b + 2.6]));
      const mats = []; for (let d = -50; d < 240; d += 26) { const e = d + (cote > 0 ? 0 : 13); if (z.every(k => e < k[0] - 1 || e > k[1] + 1)) { const g = new THREE.Group(); mesh(cyl(.07, 6, 8, .05), mat(0x3b454c, .5, .5), 0, 3, 0, g); mesh(boite(1.3, .07, .09), mat(0x3b454c, .5, .5), -cote * .6, 6, 0, g); mesh(boite(.5, .09, .2), nuit ? lum(0xffd9a0, 5) : mat(0x59636a), -cote * 1.1, 5.95, 0, g); g.position.set(cote * (x0 + .7), .14, -e); S.add(g); if (nuit && e > -8 && e < 60) { const l = new THREE.PointLight(0xffd2a0, 45, 22, 1.7); l.position.set(cote * (x0 - .4), 5.7, -e); S.add(l); } } }
      if (!s.sansArbres) for (let d = -45; d < 260; d += 15) { const e = d + entre(-1, 1); if (z.every(k => e < k[0] - 8 || e > k[1] + 5) && !(s.pp && [].concat(s.pp).some(p => Math.abs(e - p) < 7 + (cote > 0 ? 6 : 0))) && !(cote > 0 && [...(s.pan || []).map(p => p[1]), ...[].concat(s.feu ?? []).map(f => f.d)].some(p => e > p - 32 && e < p + 5)) && rnd() < .55) arb.push([cote * (x0 + 2), e, entre(.62, .8)]); }
    }
    if (pk) for (let d = -50; d < 200; d += 5.5) if (libre(d) && libre(d + 5) && !(s.vide || []).some(v => d > v[0] - 5 && d < v[1]) && rnd() < .86 && !(s.pp && [].concat(s.pp).some(p => Math.abs(d + 2.5 - p) < 7))) { const v = creer({ k: "voiture" }); v.g.position.set(xd + bande + pk / 2, 0, -(d + 2.75)); S.add(v.g); }
  } else {
    if (auto) {
      const x1 = xe + bau + (ins ? 1.7 : .3); for (const [x, a] of [[x1, DEB], [-1.3, DEB], [-5.2, DEB]]) { for (let d = a; d < 440; d += 4) mesh(boite(.06, .28, 4.05), mat(0xa9b2b8, .4, .8), x, .68, -d - 2, S); for (let d = a; d < 200; d += 4) mesh(boite(.08, .7, .08), mat(0x7d868c, .5, .6), x + .06, .35, -d, S); }
      const g = -5.8 - (R0 * W + 4); sol(S, g, -5.6, DEB, FIN, 0, mr); const N = M.length; for (let i = 1; i < R0; i++) for (let d = DEB; d < 420; d += 13) { const o = mesh(memo("pl", () => { const k = new THREE.PlaneGeometry(1, 1); k.rotateX(-PI / 2); return k; }), mat(0xf4f4ef, .6), -5.8 - i * W - .5, .02, -d, S); o.scale.set(.14, 1, 3); }
      for (let d = 30; d < 420; d += entre(45, 90)) { const v = creer({ k: rnd() < .2 ? "camion" : "voiture" }); const X0 = -5.8 - .5 - W * (rnd() < .5 ? .5 : R0 - .5); v.g.rotation.y = PI; S.add(v.g); (S.face ||= []).push([v.g, X0, d, 31]); }
    } else for (const [cote, x, z] of [[1, xe + bau + .8, zd], [-1, -xg + bau + .8, zg]]) if (!s.sansDelineateur) for (let d = -40; d < 260; d += s.virage ? 10 : 26) if (z.every(k => d < k[0] || d > k[1])) { mesh(boite(.12, 1, .1), mat(0xf4f4f0, .6), cote * x, .5, -d, S); mesh(boite(.13, .16, .11), s.virage ? mat(0xd01818, .4) : mat(0x2b3338, .4), cote * x, .82, -d, S); }
    const pres = xe + bau + 5, dens = s.foret ? 420 : 150; for (let i = 0; i < dens; i++) { const cote = rnd() < .5 ? -1 : 1, d = entre(-70, 420), base = cote > 0 ? pres : (auto ? 24 + R0 * W : -xg + 5.5), x = cote * (base + (s.foret ? Math.pow(rnd(), 1.4) * 60 : (rnd() < .3 ? entre(0, 6) : entre(14, 120)))); if ((cote > 0 ? zd : zg).every(k => d < k[0] - (s.degage ?? 8) || d > k[1] + 4) && !(rp && Math.hypot(x, d - rp.d) < rp.r + 6) && !(s.pn && Math.abs(d - s.pn.d) < 9) && !(cote > 0 && x < pres + 7 && [...(s.pan || []).map(p => p[1]), ...[].concat(s.feu ?? []).map(f => f.d)].some(p => d > p - 45 && d < p + 6))) arb.push([x, d, entre(1.1, 2)]); }
    if (!s.foret) for (let i = 0; i < 7; i++) { const cote = i % 2 ? -1 : 1, g = new THREE.SphereGeometry(1, 28, 12, 0, TAU, 0, PI / 2), o = mesh(g, mat(s.neige ? 0xe9eff2 : [0x6f8c4a, 0x86994f, 0x5f7f45][i % 3], 1), cote * entre(130, 260), -3, -entre(180, 520), S); o.scale.set(entre(90, 160), entre(14, 34), entre(80, 150)); o.castShadow = false; }
    for (const [x, d, l] of s.champ || []) sol(S, x, x + l, d, d + 90, -.02, mat(0xb79c4c, 1));
  }
  arbres(S, arb);
  /* passage à niveau */
  const maj = [];
  if (s.pn) {
    const d = s.pn.d; for (const o of [-.72, .72]) mesh(boite(340, .1, .07), mat(0x9aa0a4, .3, .9), 0, .03, -d + o, S); for (let x = -90; x < 90; x += .7) if (x < xg - .6 || x > xe + .9) mesh(boite(.25, .08, 2.5), mat(0x5a4a3c), x, -.01, -d, S);
    for (const [x, c] of [[xe + 1.3, 1], [xg - 1.3, -1]]) {
      const dd = d - c * 4.2, g = new THREE.Group(); g.position.set(x, 0, -dd); if (c < 0) g.rotation.y = PI; S.add(g); mesh(cyl(.06, 3), mat(0xd9dde0), 0, 1.5, 0, g); mesh(boite(.62, .62, .1), NOIR(), 0, 2.35, .02, g); const f = lampe(g, .26, .26, 0, 2.35, .08, 0xff1a12, 1, 1.5, mat(0x3a1512, .5));
      const b = new THREE.Group(); b.position.set(-.35, 1, .1); g.add(b); const bras = mesh(boite(3.7, .11, .06), creer({ k: "barriere" }).g.children[0].material, -1.85, 0, 0, b); mesh(boite(.35, 1.1, .35), mat(0xd9dde0), -.35, .55, .1, g);
      maj.push(t => { const on = actif(s.pn.feu, t); f(on && Math.sin(t * 7) > 0); const [u, v] = s.pn.bar || [1e9, 1e9]; b.rotation.z = -PI / 2 * .95 * (1 - Math.min(1, Math.max(0, (t - u) / (v - u || 1)))); });
    }
  }
  /* feux tricolores */
  for (const F of [].concat(s.feu ?? [])) {
    const g = new THREE.Group(); g.position.set(F.x ?? xe + .9, trot ? .14 : 0, -F.d); if (F.ry) g.rotation.y = F.ry * PI / 180; S.add(g); mesh(cyl(.07, 2.6), mat(0x2b3338, .5), 0, 1.3, 0, g); mesh(boite(.34, 1.02, .24), NOIR(), 0, 3, 0, g);
    const L = [[0xff1a12, 3.32, "r"], [0xffa000, 3, "o"], [0x15d96b, 2.68, "v"]].map(([c, y, k]) => [k, lampe(g, .2, .2, 0, y, .13, c, 1, .8, mat(0x2a2422, .5))]); let fd = null; if (F.dir) { mesh(boite(.34, .34, .24), NOIR(), .36, 2.68, 0, g); const p = new THREE.Mesh(new THREE.PlaneGeometry(.26, .26), new THREE.MeshBasicMaterial({ map: texture(64, 64, c => { c.fillStyle = "#111"; c.fillRect(0, 0, 64, 64); c.fillStyle = "#ffa000"; c.fillRect(8, 25, 28, 14); c.beginPath(); c.moveTo(34, 8); c.lineTo(58, 32); c.lineTo(34, 56); c.fill(); }), toneMapped: false })); p.position.set(.36, 2.68, .14); g.add(p); fd = p; }
    maj.push(t => { let e = F.e; if (Array.isArray(e)) { e = e.filter(z => z[0] <= t).pop()[1]; } for (const [k, f] of L) f(e === "oc" ? k === "o" && Math.sin(t * 6) > -.1 : e === k); if (fd) fd.visible = Math.sin(t * 6) > -.2; });
  }
  /* panneaux */
  for (const [k, d, x, h, ta] of s.pan || []) {
    const T = tex[k], H = svgPanneau(k).h / 200, t = ta ?? (auto ? 1.5 : 1), px = x ?? xe + bau + (trot ? .55 : 1.1), py = (h ?? (ville ? 2.2 : 1.5)) + (trot ? .14 : 0), g = new THREE.Group(); g.position.set(px, 0, -d); S.add(g);
    mesh(cyl(.035, py + t * H, 10), mat(0x9aa4ab, .4, .7), 0, (py + t * H) / 2, -.03, g); const m = new THREE.Mesh(new THREE.PlaneGeometry(t, t * H), new THREE.MeshStandardMaterial({ map: T, alphaTest: .5, roughness: .55, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: T, emissiveIntensity: nuit ? .4 : .1 })); m.position.set(0, py + t * H / 2, .02); m.castShadow = true; g.add(m); const dos = new THREE.Mesh(m.geometry, new THREE.MeshStandardMaterial({ alphaMap: null, map: T, color: 0x777f85, alphaTest: .5, roughness: .6 })); dos.position.copy(m.position); dos.position.z = -.005; dos.rotation.y = PI; g.add(dos); m.material.side = THREE.FrontSide; if (s.panRot) g.rotation.y = s.panRot;
  }
  /* acteurs */
  const acteurs = (s.a || []).map((a, i) => {
    const o = creer(a), T = trajet(a.p); S.add(o.g); if (a.ry) o.g.rotation.y = a.ry; let porte;
    if (a.porte !== undefined) { porte = new THREE.Group(); porte.position.set(-o.l / 2, 0, -.75); o.g.add(porte); mesh(boite(.07, .62, 1), peinture(a.c ?? 0x888888), 0, .7, .5, porte); mesh(boite(.03, .4, .8), VITRE(), 0, 1.2, .5, porte); }
    return t => {
      const [x, d] = T.pos(t), v = T.vit(t); o.g.position.set(x, a.y || 0, -d); o.g.rotation.y = -T.cap(t); if (a.pen) o.g.rotation.z = a.pen; const dist = T.fixe ? 0 : (() => { const [X, D] = T.pos(0); return Math.hypot(x - X, d - D); })();
      o.anim?.(t, v, dist); if (porte) porte.rotation.y = -1.1 * Math.min(1, Math.max(0, (t - a.porte) / .8));
      if (o.f) { const cli = (t * 1.5) % 1 < .55, ph = a.ph ?? (nuit || s.pluie || vis || a.k === "moto"), fr = actif(a.fr, t); o.f.av.forEach(f => f(!!ph, nuit ? 1.1 : .75)); o.f.ar.forEach(f => f(fr || (ph && a.k !== "x"), fr ? 1.25 : .45)); if (a.panne) o.f.ar[0](false); o.f.f3?.(fr, .9); const c = Array.isArray(a.cl) ? (t >= a.cl[1] ? a.cl[0] : "") : a.cl; o.f.cg.forEach(f => f((c === "g" || c === "w") && cli)); o.f.cd.forEach(f => f((c === "d" || c === "w") && cli)); }
      if (o.gyro) o.gyro.forEach((f, i) => f(a.gyro !== 0 && Math.sin(t * 13 + i * PI) > 0, 1.2));
    };
  });
  /* pluie, neige */
  let pluie; if (s.pluie || s.neige) { const n = s.neige ? 1500 : 1300, p = new Float32Array(n * 6), g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); const base = [...Array(n)].map(() => [entre(-14, 14), rnd() * 9, entre(2.2, 34)]); pluie = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: s.neige ? 0xffffff : 0xcfdbe2, transparent: true, opacity: s.neige ? .85 : .34, fog: false })); pluie.frustumCulled = false; S.add(pluie); maj.push((t, cx, cd) => { base.forEach(([x, y, z], i) => { const Y = ((y - t * (s.neige ? 1.6 : 9)) % 9 + 9) % 9, l = s.neige ? .03 : .3; p.set([cx + x, Y, -cd - z, cx + x + (s.neige ? .03 : .03), Y + l, -cd - z], i * 6); }); g.attributes.position.needsUpdate = true; }); }
  const phare = nuit && !s.cam ? new THREE.SpotLight(0xfff0d0, s.plein ? 900 : 420, s.plein ? 170 : 75, s.plein ? .42 : .5, .7, 1.5) : null; if (phare) S.add(phare, phare.target);
  const x0 = s.x ?? xd - W / 2, ego = trajet(s.e ?? [x0, 0]);
  return { S, sun, ego, s, phare, nuit, maj: t => { const [x, d] = ego.pos(t); (S.face || []).forEach(([g, X0, D, v]) => g.position.set(X0, 0, -(((D - (s.dur ? t * v : 0) + 60) % 420 + 420) % 420 - 60))); acteurs.forEach(f => f(t)); maj.forEach(f => f(t, x, d)); } };
}
function decal(S, k, x, d, w, l) { const g = new THREE.PlaneGeometry(w, l); g.rotateX(-PI / 2); const o = mesh(g, new THREE.MeshStandardMaterial({ map: fleche(k), transparent: true, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, roughness: .6 }), x, .026, -d, S); o.castShadow = false; }

/* ---------- Habitacle (peint par-dessus la route) ---------- */
const LX = 1280, LY = 720, RETRO = [716, 20, 330, 92], GAUCHE = [24, 398, 196, 138];
function habitacle(c, e) {
  c.clearRect(0, 0, LX, LY); const n = e.nuit, rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  if (e.pluie) { c.fillStyle = "rgba(225,235,242,.3)"; for (const [x, y, r] of e.gouttes) { c.beginPath(); c.ellipse(x, y, r, r * 1.25, 0, 0, TAU); c.fill(); } const a = -.12 - 1.25 * (.5 + .5 * Math.sin(e.t * 3.2)); c.strokeStyle = "rgba(12,14,16,.95)"; c.lineWidth = 9; for (const X of [330, 830]) { c.beginPath(); c.moveTo(X, 600); c.lineTo(X + 470 * Math.cos(a), 600 + 470 * Math.sin(a) * .95); c.stroke(); } }
  c.fillStyle = n ? "#07090b" : "#1c2125"; c.beginPath(); c.moveTo(0, 0); c.lineTo(LX, 0); c.lineTo(LX, 26); c.quadraticCurveTo(640, 2, 0, 26); c.fill(); c.beginPath(); c.moveTo(0, 0); c.lineTo(66, 0); c.quadraticCurveTo(28, 250, 0, 470); c.fill(); c.beginPath(); c.moveTo(LX, 0); c.lineTo(LX - 34, 0); c.quadraticCurveTo(LX - 12, 240, LX, 440); c.fill();
  let g = c.createLinearGradient(0, 545, 0, LY); g.addColorStop(0, n ? "#14181b" : "#3a4248"); g.addColorStop(.16, n ? "#0b0d0f" : "#23292d"); g.addColorStop(1, n ? "#050607" : "#12161a"); c.fillStyle = g; c.beginPath(); c.moveTo(0, LY); c.lineTo(0, 560); c.bezierCurveTo(160, 540, 210, 528, 300, 528); c.bezierCurveTo(480, 526, 560, 552, 660, 562); c.bezierCurveTo(880, 574, 1090, 566, LX, 574); c.lineTo(LX, LY); c.fill();
  // rétroviseurs : cadres (les reflets sont dessinés par la 3D dessous)
  for (const [x, y, w, h, r] of [[...RETRO, 34], [...GAUCHE, 30]]) { c.save(); c.globalCompositeOperation = "destination-out"; rr(x, y, w, h, r); c.fill(); c.restore(); c.strokeStyle = n ? "#0b0e10" : "#14181b"; c.lineWidth = 19; rr(x, y, w, h, r); c.stroke(); }
  c.fillStyle = "#14181b"; c.fillRect(RETRO[0] + RETRO[2] / 2 - 11, 0, 22, 15);
  // combiné
  c.fillStyle = "#0a0d0f"; rr(212, 552, 316, 150, 26); c.fill(); c.fillStyle = "#fff"; c.textAlign = "center"; c.font = "bold 78px Arial"; c.fillText(Math.round(e.v), 370, 646); c.font = "22px Arial"; c.fillStyle = "#93a1a9"; c.fillText("km/h", 370, 676);
  const cli = (e.t * 1.5) % 1 < .55; for (const [s, x] of [["g", 268], ["d", 474]]) { const on = (e.cl === s || e.cl === "w") && (cli || e.fixe), q = s === "g" ? -1 : 1; c.fillStyle = on ? "#2ee66b" : "#222a2e"; c.beginPath(); c.moveTo(x + q * 24, 636); c.lineTo(x, 614); c.lineTo(x, 627); c.lineTo(x - q * 20, 627); c.lineTo(x - q * 20, 645); c.lineTo(x, 645); c.lineTo(x, 658); c.fill(); }
  if (e.ph) { c.fillStyle = e.ph === "route" ? "#3b9bff" : "#2ee66b"; c.font = "bold 19px Arial"; c.fillText(e.ph === "route" ? "ROUTE" : "CROIS.", 268, 690); }
  // volant
  c.strokeStyle = n ? "#0d1012" : "#0f1315"; c.lineWidth = 34; c.beginPath(); c.ellipse(370, 860, 320, 300, 0, PI * 1.08, PI * 1.92); c.stroke(); c.strokeStyle = n ? "#1a1f22" : "#2c3439"; c.lineWidth = 6; c.beginPath(); c.ellipse(370, 860, 330, 310, 0, PI * 1.1, PI * 1.9); c.stroke();
  // écran central
  c.fillStyle = "#0a0d0f"; rr(730, 588, 270, 122, 14); c.fill(); c.fillStyle = "#12303f"; rr(738, 596, 254, 114, 8); c.fill();
  if (e.gps) { c.strokeStyle = c.fillStyle = "#fff"; c.lineWidth = 15; c.lineJoin = "round"; const D = { gauche: -1, droite: 1 }[e.gps]; c.beginPath(); if (D) { c.moveTo(865 - D * 26, 702); c.lineTo(865 - D * 26, 646); c.lineTo(865 + D * 20, 646); c.stroke(); c.beginPath(); c.moveTo(865 + D * 54, 646); c.lineTo(865 + D * 16, 620); c.lineTo(865 + D * 16, 672); c.fill(); } else { c.moveTo(865, 702); c.lineTo(865, 640); c.stroke(); c.beginPath(); c.moveTo(865, 604); c.lineTo(838, 646); c.lineTo(892, 646); c.fill(); } }
  else { c.fillStyle = "#7fb2c9"; c.font = "bold 40px Arial"; c.fillText(e.nuit ? "22:40" : "10:25", 865, 668); }
  if (e.tel) { c.save(); c.translate(1090, 560); c.rotate(-.06); c.fillStyle = "#0b0d0e"; rr(-52, -92, 104, 196, 16); c.fill(); c.fillStyle = "#1d4d2f"; rr(-45, -80, 90, 170, 8); c.fill(); c.fillStyle = "#fff"; c.font = "bold 21px Arial"; c.fillText("Appel", 0, -34); c.fillText("Alex", 0, -8); c.fillStyle = "#34d058"; c.beginPath(); c.arc(0, 46, 24, 0, TAU); c.fill(); c.restore(); }
}

/* ---------- Lecteur ---------- */
const imgs = new Map();
const charger = k => { if (!imgs.has(k)) imgs.set(k, new Promise((ok, ko) => { const i = new Image(); i.onload = () => { const { h } = svgPanneau(k), t = new THREE.CanvasTexture(toile(h > 200 ? 368 : 512, 512, (c, w, H) => c.drawImage(i, 0, 0, w, H))); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; ok(t); }; i.onerror = ko; i.src = urlPanneau(k); })); return imgs.get(k); };
export class Lecteur {
  constructor(canvas) {
    this.cv = canvas; const gl = this.gl = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
    gl.outputColorSpace = THREE.SRGBColorSpace; gl.toneMapping = THREE.ACESFilmicToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; gl.shadowMap.autoUpdate = false; gl.autoClear = false;
    this.cam = new THREE.PerspectiveCamera(40, 16 / 9, .15, 900); this.arr = new THREE.PerspectiveCamera(17, 3.6, .5, 500); this.cote = new THREE.PerspectiveCamera(19, 1.42, .5, 500);
    this.ra = new THREE.WebGLRenderTarget(660, 184, { samples: 4, type: THREE.HalfFloatType }); this.rg = new THREE.WebGLRenderTarget(392, 276, { samples: 4, type: THREE.HalfFloatType });
    this.o = new THREE.OrthographicCamera(0, LX, 0, -LY, -1, 1); this.H = new THREE.Scene(); this.hc = toile(LX, LY, () => {}); this.hx = this.hc.getContext("2d"); this.ht = new THREE.CanvasTexture(this.hc); this.ht.colorSpace = THREE.SRGBColorSpace;
    const plan = (x, y, w, h, m, miroir) => { const g = new THREE.PlaneGeometry(w, h); if (miroir) { const u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setX(i, 1 - u.getX(i)); } const p = new THREE.Mesh(g, m); p.position.set(x + w / 2, -y - h / 2, 0); if (miroir) p.scale.set(1 - 8 / w, 1 - 8 / h, 1); this.H.add(p); return p; };
    plan(...RETRO, new THREE.MeshBasicMaterial({ map: this.ra.texture, depthTest: false }), 1).renderOrder = 1; plan(...GAUCHE, new THREE.MeshBasicMaterial({ map: this.rg.texture, depthTest: false }), 1).renderOrder = 1; plan(0, 0, LX, LY, new THREE.MeshBasicMaterial({ map: this.ht, transparent: true, depthTest: false, toneMapped: false })).renderOrder = 2;
    this.gouttes = [...Array(150)].map(() => [Math.random() * LX, Math.random() * 560, 1.5 + Math.random() * 3.5]); this.jeton = 0;
  }
  taille() { const w = Math.max(320, this.cv.clientWidth), r = Math.min(devicePixelRatio || 1, 2, 1600 / w); if (this._w !== w || this._r !== r) { this._w = w; this._r = r; this.gl.setPixelRatio(r); this.gl.setSize(w, w * 9 / 16, false); } }
  async ouvrir(s) {
    const j = ++this.jeton; cancelAnimationFrame(this.raf); const tex = {}; await Promise.all((s.pan || []).map(async p => { tex[p[0]] = await charger(p[0]); })); if (j !== this.jeton) return false;
    this.vider(); this.n = construire(s, this.gl, tex); this.dur = s.dur || 0; this.t = s.dur ? 0 : (s.t || 0); this.image(this.t); return true;
  }
  vider() { if (!this.n) return; const garde = new Set(cache.values()); this.n.S.traverse(o => { if (o.geometry && !garde.has(o.geometry)) o.geometry.dispose(); for (const m of [].concat(o.material || [])) if (!garde.has(m)) m.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.shadow?.map) o.shadow.map.dispose(); }); this.n = null; }
  image(t) {
    const n = this.n; if (!n) return; this.taille(); const { S, s, ego, sun } = n, gl = this.gl, cam = this.cam; n.maj(t);
    const [x, d] = ego.pos(t); BEND.value.z = d + (s.vd ?? 12); const a = ego.cap(t) + (s.regard || 0) * PI / 180, v = s.v ?? ego.vit(t) * 3.6; gl.toneMappingExposure = n.nuit ? 1.15 : .92; gl.shadowMap.needsUpdate = true; gl.setRenderTarget(null);
    const vise = s.cam ? [s.cam[3], s.cam[5]] : [x + Math.sin(a) * 26, d + Math.cos(a) * 26]; sun.target.position.set(vise[0], 0, -vise[1]); sun.position.set(vise[0] - 34, 62, -vise[1] + 38);
    if (s.cam) { const [X, Y, D, lx, ly, ld, f] = s.cam; cam.fov = f || 42; cam.position.set(X, Y, -D); cam.lookAt(lx, ly, -ld); }
    else { const px = x - .36 * Math.cos(a), pd = d + .36 * Math.sin(a), y = s.y ?? 1.28; cam.fov = 37; cam.position.set(px, y, -pd); cam.lookAt(px + Math.sin(a) * 20, y - .75, -(pd + Math.cos(a) * 20)); }
    cam.updateProjectionMatrix(); if (n.phare) { n.phare.position.set(x, .8, -d - 1.6); n.phare.target.position.set(x + Math.sin(a) * 30, s.plein ? .6 : -1.2, -d - Math.cos(a) * 30); }
    if (!s.cam) { // rétroviseurs
      const dir = (c, X, Y, D, ang, inc) => { c.position.set(X, Y, -D); c.lookAt(X - Math.sin(ang) * 20, Y - inc, -(D - Math.cos(ang) * 20)); }; dir(this.arr, x + .1, 1.35, d - 1.6, a, .7); dir(this.cote, x - .95, 1.05, d + .4, a + .13, 1.1);
      for (const [r, c] of [[this.ra, this.arr], [this.rg, this.cote]]) { gl.setRenderTarget(r); gl.clear(); gl.render(S, c); } gl.setRenderTarget(null);
    }
    gl.clear(); gl.render(S, cam);
    if (!s.cam) { habitacle(this.hx, { v, t, cl: Array.isArray(s.cl) ? (t >= s.cl[1] && t <= (s.cl[2] ?? 99) ? s.cl[0] : "") : s.cl, fixe: !s.dur, gps: s.gps, nuit: n.nuit, pluie: s.pluie, gouttes: this.gouttes, tel: s.tel, ph: s.ph ?? (n.nuit ? (s.plein ? "route" : "crois") : (s.pluie || s.brume || s.neige) ? "crois" : 0) }); this.ht.needsUpdate = true; gl.clearDepth(); BEND_OFF(() => gl.render(this.H, this.o)); }
  }
  /** Joue la vidéo une fois ; rend la main à la fin. */
  jouer(pendant) { const j = this.jeton; cancelAnimationFrame(this.raf); return new Promise(ok => { let t0 = null, dern = 0; const f = q => { if (j !== this.jeton) return ok(false); if (t0 === null) { t0 = q; dern = q; } if (q - dern > 400) t0 += q - dern - 16; dern = q; this.t = Math.min(this.dur, (q - t0) / 1000); this.image(this.t); pendant?.(this.t / this.dur); if (this.t < this.dur) this.raf = requestAnimationFrame(f); else ok(true); }; this.raf = requestAnimationFrame(f); }); }
  vignette(w = 320) { return toile(w, w * 9 / 16, (c, a, b) => c.drawImage(this.cv, 0, 0, a, b)).toDataURL("image/jpeg", .72); }
  stop() { this.jeton++; cancelAnimationFrame(this.raf); }
}
function BEND_OFF(f) { const v = BEND.value.clone(); BEND.value.set(0, 0, 0); f(); BEND.value.copy(v); }
