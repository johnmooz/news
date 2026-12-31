/* vr.js — la table de puzzle dans le casque (WebXR, three.js). Partage la même partie que l'écran. */
import * as T from "./three.module.min.js";
const K = .92 / 1000, TX = 1.12, TZ = .66, EP = .0045; // mètres par unité, demi-table, épaisseur d'une pièce
export async function creer(J) {
  const R = new T.WebGLRenderer({ antialias: true, alpha: true }); R.xr.enabled = true; R.setClearColor(0, 0); R.setSize(64, 64, false); R.toneMapping = T.NoToneMapping;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, .03, 60), lieu = new T.Group(), table = new T.Group(), plan = new T.Group(), salle = new T.Group();
  sc.add(lieu, salle); lieu.add(table); table.add(plan); sc.add(new T.HemisphereLight(0xfff6e6, 0x4a5a60, 2.1)); const so = new T.DirectionalLight(0xfff1d8, 1.6); so.position.set(-2, 4, 2); sc.add(so);
  plan.rotation.x = .3; // table inclinée vers le joueur
  const toile = (l, h) => { const c = document.createElement("canvas"); c.width = l; c.height = h; return c; }, tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };

  /* ----- décor ----- */
  { const g = new T.SphereGeometry(28, 32, 20), c = [], p = g.attributes.position, h = new T.Color("#33596e"), m = new T.Color("#f0c9a0"), b = new T.Color("#7b6a63"), z = new T.Color(); for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 28; y > 0 ? z.copy(m).lerp(h, Math.min(1, Math.pow(y * 1.5, .7))) : z.copy(m).lerp(b, Math.min(1, -y * 5)); c.push(z.r, z.g, z.b); } g.setAttribute("color", new T.Float32BufferAttribute(c, 3)); salle.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide })));
    const s = toile(1024, 1024), q = s.getContext("2d"); for (let y = 0; y < 8; y++) for (let x = -1; x < 3; x++) { const l = 44 + Math.random() * 8; q.fillStyle = `hsl(${24 + Math.random() * 6} 38% ${l}%)`; const X = x * 512 + (y % 2) * 256; q.fillRect(X, y * 128, 510, 126); q.strokeStyle = "#0000001a"; q.lineWidth = 2; for (let k = 0; k < 7; k++) { const Y = y * 128 + 10 + k * 17 + Math.random() * 6; q.beginPath(); q.moveTo(X, Y); q.bezierCurveTo(X + 170, Y + 8, X + 340, Y - 8, X + 510, Y); q.stroke(); } }
    const ts = tex(s); ts.wrapS = ts.wrapT = T.RepeatWrapping; ts.repeat.set(5, 5); const sol = new T.Mesh(new T.CircleGeometry(7, 48), new T.MeshStandardMaterial({ map: ts, roughness: .8 })); sol.rotation.x = -Math.PI / 2; salle.add(sol);
    const col = new T.Mesh(new T.TorusGeometry(7, .09, 8, 64), new T.MeshStandardMaterial({ color: "#8a5a3a" })); col.rotation.x = Math.PI / 2; col.position.y = .95; salle.add(col); const pot = new T.InstancedMesh(new T.CylinderGeometry(.035, .035, .95, 8), col.material, 48), o = new T.Object3D(); for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; o.position.set(Math.cos(a) * 7, .475, Math.sin(a) * 7); o.updateMatrix(); pot.setMatrixAt(i, o.matrix); } salle.add(pot);
    const lam = new T.InstancedMesh(new T.SphereGeometry(.07, 12, 8), new T.MeshBasicMaterial({ color: "#ffe2a0" }), 36); for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2; o.position.set(Math.cos(a) * 6.6, 3 + Math.sin(a * 9) * .22, Math.sin(a) * 6.6); o.updateMatrix(); lam.setMatrixAt(i, o.matrix); } salle.add(lam); }
  { const bois = new T.MeshStandardMaterial({ color: "#a06a42", roughness: .55 }), pl = new T.Mesh(new T.BoxGeometry(2 * TX + .12, .045, 2 * TZ + .12), bois); pl.position.y = -.0265; plan.add(pl);
    const f = toile(256, 256), g = f.getContext("2d"), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const b = Math.random() * 24 - 12; d.data[i] = 47 + b; d.data[i + 1] = 97 + b; d.data[i + 2] = 86 + b; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); const tf = tex(f); tf.wrapS = tf.wrapT = T.RepeatWrapping; tf.repeat.set(8, 5);
    const ta = new T.Mesh(new T.PlaneGeometry(2 * TX, 2 * TZ), new T.MeshStandardMaterial({ map: tf, roughness: 1 })); ta.rotation.x = -Math.PI / 2; ta.position.y = -.002; plan.add(ta);
    const pied = new T.Mesh(new T.CylinderGeometry(.06, .09, 1.2, 16), bois); pied.position.y = -.63; table.add(pied); }

  /* ----- pièces : un seul objet, chaque pièce lit sa place dans une petite texture ----- */
  const etat = new T.DataTexture(new Float32Array(32 * 32 * 4), 32, 32, T.RGBAFormat, T.FloatType), D = etat.image.data;
  const U = { image: { value: null }, etat: { value: etat }, k: { value: K }, vise: { value: new T.Vector2(-1, -1) }, ombre: { value: 0 } };
  const vs = `attribute float num;attribute vec3 cote;uniform sampler2D etat;uniform float k,ombre;uniform vec2 vise;varying vec2 vu;varying float lum,flanc,vif;
    void main(){int i=int(num+.5);vec4 e=texelFetch(etat,ivec2(i%32,i/32),0);float c=cos(e.w),s=sin(e.w);mat2 m=mat2(c,s,-s,c);vec2 p=m*position.xy+e.xy;vu=uv;flanc=cote.z;
    vec2 n=m*cote.xy;lum=flanc>.5?.5+.28*dot(n,normalize(vec2(-.6,-.8))):1.;vif=(abs(num-vise.x)<.5||abs(num-vise.y)<.5)?1.:0.;
    vec3 q=vec3(p.x*k,e.z+position.z,p.y*k);if(ombre>.5){q.y=.0004;q.x+=.002+e.z*.35;q.z+=.003+e.z*.45;}gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`;
  const mat = new T.ShaderMaterial({ uniforms: U, vertexShader: vs, side: T.DoubleSide, fragmentShader: `uniform sampler2D image;varying vec2 vu;varying float lum,flanc,vif;void main(){vec3 c=flanc>.5?vec3(.62,.52,.4)*lum:texture2D(image,vu).rgb;c+=vif*vec3(.16,.13,.05);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}` });
  const matO = new T.ShaderMaterial({ uniforms: { ...U, ombre: { value: 1 } }, vertexShader: vs, side: T.DoubleSide, transparent: true, depthFunc: T.LessDepth, fragmentShader: `void main(){gl_FragColor=vec4(.01,.04,.03,.42);}` });
  let pieces = null, ombres = null, texP = null, texI = null, laPartie = null;
  const pose = new T.Group(); plan.add(pose);
  const fondP = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ color: "#1f443c" })), fant = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ transparent: true, opacity: .3, depthWrite: false })); for (const m of [fondP, fant]) { m.rotation.x = -Math.PI / 2; pose.add(m); } fondP.position.y = -.0014; fant.position.y = -.0006;
  const cadre = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial()), bordC = new T.Mesh(new T.BoxGeometry(1, 1, .02), new T.MeshStandardMaterial({ color: "#f7f3ea" })), chev = new T.Group(); chev.add(cadre, bordC); bordC.position.z = -.012; table.add(chev);

  function charger() {
    const P = laPartie = J.P, im = J.image, L = Math.min(2048, im.naturalWidth), c = toile(L, Math.round(L * P.H / P.W)), g = c.getContext("2d"), k = L / P.W; g.drawImage(im, 0, 0, c.width, c.height);
    if (texI) { texI.dispose(); texP.dispose(); } const c2 = toile(Math.round(L / 2), Math.round(c.height / 2)); c2.getContext("2d").drawImage(im, 0, 0, c2.width, c2.height); texI = tex(c2);
    const e = Math.max(1, Math.min(4, P.m * k * .024)); g.lineWidth = e; // relief des bords
    const formes = (o, s) => { g.strokeStyle = s; g.beginPath(); P.contours.forEach((ct, i) => { const q = P.p[i]; g.moveTo((q.hx + ct.depart[0]) * k + o, (q.hy + ct.depart[1]) * k + o); for (const z of ct.seg) z.length === 1 ? g.lineTo((q.hx + z[0][0]) * k + o, (q.hy + z[0][1]) * k + o) : g.bezierCurveTo(...z.flatMap(a => [(q.hx + a[0]) * k + o, (q.hy + a[1]) * k + o])); }); g.stroke(); };
    formes(e * .7, "rgba(255,255,255,.34)"); formes(-e * .5, "rgba(0,0,0,.4)"); texP = tex(c); texP.flipY = true; U.image.value = texP;
    const pas = P.n > 400 ? 3 : P.n > 150 ? 4 : 7, pos = [], uv = [], cote = [], num = [], idx = [];
    const som = (x, y, z, q, n) => { pos.push(x, y, z); uv.push((q.hx + x) / P.W, 1 - (q.hy + y) / P.H); cote.push(n ? n[0] : 0, n ? n[1] : 0, n ? 1 : 0); num.push(q.i); return pos.length / 3 - 1; };
    P.contours.forEach((ct, i) => {
      const q = P.p[i], pts = []; let a = ct.depart; pts.push(a);
      for (const s of ct.seg) { if (s.length === 1) pts.push(s[0]); else for (let t = 1; t <= pas; t++) { const u = t / pas, v = 1 - u; pts.push([0, 1].map(d => v * v * v * a[d] + 3 * v * v * u * s[0][d] + 3 * v * u * u * s[1][d] + u * u * u * s[2][d])); } a = s[s.length - 1]; }
      pts.pop(); const v2 = pts.map(p => new T.Vector2(p[0], p[1])), tri = T.ShapeUtils.triangulateShape(v2, []), b = pts.map(p => som(p[0], p[1], EP, q)); for (const t of tri) idx.push(b[t[0]], b[t[1]], b[t[2]]);
      pts.forEach((p, j) => { const r = pts[(j + 1) % pts.length], dx = r[0] - p[0], dy = r[1] - p[1], l = Math.hypot(dx, dy) || 1, n = [dy / l, -dx / l], A = som(p[0], p[1], EP, q, n), B = som(r[0], r[1], EP, q, n), C = som(p[0], p[1], 0, q, n), E = som(r[0], r[1], 0, q, n); idx.push(A, B, C, B, E, C); });
    });
    if (pieces) { plan.remove(pieces, ombres); pieces.geometry.dispose(); }
    const geo = new T.BufferGeometry(); geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); geo.setAttribute("cote", new T.Float32BufferAttribute(cote, 3)); geo.setAttribute("num", new T.Float32BufferAttribute(num, 1)); geo.setIndex(idx);
    pieces = new T.Mesh(geo, mat); ombres = new T.Mesh(geo, matO); for (const m of [pieces, ombres]) { m.frustumCulled = false; m.position.set(-P.W * K / 2, 0, -P.H * K / 2); plan.add(m); } ombres.renderOrder = -1;
    fondP.scale.set(P.W * K + .008, P.H * K + .008, 1); fant.scale.set(P.W * K, P.H * K, 1); fant.material.map = texI; fant.material.needsUpdate = true; cadre.material.map = texI; cadre.material.needsUpdate = true;
    const ch = Math.min(.62 / P.W, .5 / P.H); cadre.scale.set(P.W * ch, P.H * ch, 1); bordC.scale.set(P.W * ch + .03, P.H * ch + .03, 1); chev.position.set(-.42, .3 + P.H * ch / 2, -TZ - .06); chev.rotation.set(-.12, .12, 0);
    P.p.forEach((q, i) => { D[i * 4 + 2] = 0; D[i * 4 + 3] = q.r * Math.PI / 2; }); etaler(); confettis.visible = false;
  }
  const bornes = () => { const P = laPartie, m = P.m * .75; return [P.W / 2 - TX / K + m, P.H / 2 - TZ / K + m, P.W / 2 + TX / K - m, P.H / 2 + TZ / K - m]; };
  function etaler(tout) { laPartie.etaler(...bornes(), tout); }
  function majPieces(dt) {
    const P = laPartie, v = 1 - Math.exp(-dt * 16), rang = new Map(); P.ordre.forEach((g, k) => rang.set(g, k)); const pasZ = Math.min(.00012, .012 / P.n);
    for (const q of P.p) { const o = q.i * 4; D[o] = q.x; D[o + 1] = q.y; const tenu = P.tenus.has(q.g) && !q.fixe, z = tenu ? .035 : q.fixe ? 0 : .0006 + (rang.get(q.g) || 0) * pasZ; D[o + 2] += (z - D[o + 2]) * v; if (Math.abs(z - D[o + 2]) < 2e-5) D[o + 2] = z; let a = q.r * Math.PI / 2 - D[o + 3]; a = Math.atan2(Math.sin(a), Math.cos(a)); D[o + 3] += Math.abs(a) < .01 ? a : a * v; }
    etat.needsUpdate = true;
  }

  /* ----- panneau ----- */
  const cp = toile(700, 560), gp = cp.getContext("2d"), tp = tex(cp), PW = .6, PH = .48, pann = new T.Mesh(new T.PlaneGeometry(PW, PH), new T.MeshBasicMaterial({ map: tp, transparent: true })); pann.position.set(.44, .3 + PH / 2, -TZ - .04); pann.rotation.set(-.12, -.16, 0); table.add(pann);
  let clePan = "", boutons = [], visePan = -1;
  const f1 = (t, x, y, s, c, a = "center") => { gp.font = `800 ${s}px Grandstander,system-ui,sans-serif`; gp.fillStyle = c; gp.textAlign = a; gp.textBaseline = "middle"; gp.fillText(t, x, y); }, f2 = (t, x, y, s, c) => { gp.font = `600 ${s}px system-ui,sans-serif`; gp.fillStyle = c; gp.textAlign = "center"; gp.textBaseline = "middle"; gp.fillText(t, x, y, 650); };
  const rond = (x, y, l, h, r, c) => { gp.beginPath(); gp.moveTo(x + r, y); gp.arcTo(x + l, y, x + l, y + h, r); gp.arcTo(x + l, y + h, x, y + h, r); gp.arcTo(x, y + h, x, y, r); gp.arcTo(x, y, x + l, y, r); gp.fillStyle = c; gp.fill(); };
  function panneau() {
    const P = laPartie, n = P.poses, mn = P.fini ? J.duree(P.temps) : (P.temps < 60 ? "moins d'une minute" : J.duree(Math.floor(P.temps / 60) * 60).replace(" 00", "")), cle = [n, mn, P.fini, J.fantome, visePan, occupe].join("|"); if (cle === clePan) return; clePan = cle;
    gp.clearRect(0, 0, 700, 560); rond(4, 4, 692, 552, 44, "#ffffff"); const b = (id, t, x, y, l, h, c, k) => { rond(x, y, l, h, 26, visePan === id ? "#16312b" : c); f1(t, x + l / 2, y + h / 2 + 5, 40, visePan === id ? "#fff" : k); boutons.push([id, x, y, l, h]); }; boutons = [];
    if (P.fini) { f1("Puzzle terminé !", 350, 100, 68, "#c9430f"); f2(`${P.n} pièces en ${mn}`, 350, 190, 42, "#16312b"); b(3, occupe ? "Un instant…" : "Image suivante", 60, 270, 580, 110, "#ff6b35", "#16312b"); b(2, "Sortir", 60, 404, 580, 100, "#e6eeea", "#16312b"); }
    else { f1(`${n} / ${P.n}`, 350, 88, 88, "#16312b"); f2(mn, 350, 164, 36, "#4c675f"); b(0, J.fantome ? "Cacher le fantôme" : "Image fantôme", 40, 208, 620, 88, J.fantome ? "#ffc53d" : "#e6eeea", "#16312b"); b(1, "Étaler", 40, 310, 300, 88, "#e6eeea", "#16312b"); b(2, "Sortir", 360, 310, 300, 88, "#e6eeea", "#16312b"); f2("Gâchette ou pincement : attraper", 350, 440, 30, "#4c675f"); f2(P.tourner ? "Stick gauche-droite ou geste bref : tourner la pièce" : "Stick haut-bas : hauteur de la table", 350, 480, 30, "#4c675f"); f2("Poignée serrée : monter ou baisser la table", 350, 520, 30, "#4c675f"); }
    tp.needsUpdate = true;
  }
  let occupe = false, pasT = .016;
  async function appuyer(id) {
    J.son("clic"); if (id === 0) J.basculerFantome(); else if (id === 1) { etaler(true); } else if (id === 2) R.xr.getSession()?.end();
    else if (id === 3 && !occupe) { occupe = true; if (await J.suivant()) charger(); occupe = false; }
  }

  /* ----- mains et manettes ----- */
  const M = [0, 1].map(i => {
    const c = R.xr.getController(i), g = new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3(0, 0, -1)]), l = new T.Line(g, new T.LineBasicMaterial({ color: "#fff1c9", transparent: true, opacity: .75 })), pt = new T.Mesh(new T.RingGeometry(.005, .008, 20), new T.MeshBasicMaterial({ color: "#ffffff", depthTest: false, transparent: true })); pt.rotation.x = -Math.PI / 2; pt.renderOrder = 9; plan.add(pt);
    const corps = new T.Mesh(new T.CapsuleGeometry(.014, .07, 4, 10), new T.MeshStandardMaterial({ color: "#2b3a38" })); corps.rotation.x = Math.PI / 2; corps.position.z = .04; c.add(l, corps); lieu.parent.add(c);
    const m = { i, c, l, pt, corps, prise: null, src: null, x: 0, y: 0, ok: false, pan: -1, sq: null, stick: false };
    c.addEventListener("connected", e => { m.src = e.data; corps.visible = !e.data.hand; }); c.addEventListener("disconnected", () => { m.src = null; relacher(m); });
    c.addEventListener("selectstart", () => prendre(m)); c.addEventListener("selectend", () => relacher(m));
    c.addEventListener("squeezestart", () => { m.sq = c.getWorldPosition(new T.Vector3()).y - lieu.position.y; }); c.addEventListener("squeezeend", () => { m.sq = null; }); return m;
  });
  const o = new T.Vector3(), d = new T.Vector3(), inv = new T.Matrix4(), v = new T.Vector3();
  function pointer(m) {
    m.ok = false; m.pan = -1; m.c.updateWorldMatrix(true, false); o.setFromMatrixPosition(m.c.matrixWorld); d.set(0, 0, -1).transformDirection(m.c.matrixWorld);
    if (!m.src || !laPartie) { m.c.visible = false; m.pt.visible = false; return; } m.c.visible = true; let long = 1.2;
    // panneau
    pann.updateWorldMatrix(true, false); inv.copy(pann.matrixWorld).invert(); const po = o.clone().applyMatrix4(inv), pd = d.clone().transformDirection(inv); if (!m.prise && pd.z < 0) { const t = -po.z / pd.z, x = po.x + pd.x * t, y = po.y + pd.y * t; if (t > 0 && Math.abs(x) < PW / 2 && Math.abs(y) < PH / 2) { const X = (x / PW + .5) * 700, Y = (.5 - y / PH) * 560, b = boutons.find(b => X > b[1] && X < b[1] + b[3] && Y > b[2] && Y < b[2] + b[4]); m.pan = b ? b[0] : 99; long = t; } }
    plan.updateWorldMatrix(true, false); inv.copy(plan.matrixWorld).invert(); const lo = o.clone().applyMatrix4(inv), ld = d.clone().transformDirection(inv); let x, z, ok = false;
    if (m.pan < 0) { const pres = Math.abs(lo.y) < .075 && Math.abs(lo.x) < TX && Math.abs(lo.z) < TZ; if (pres) { v.copy(lo).addScaledVector(ld, .045); x = v.x; z = v.z; ok = true; long = .05; } else if (ld.y < -.02 && lo.y > 0) { const t = lo.y / -ld.y; x = lo.x + ld.x * t; z = lo.z + ld.z * t; ok = t < 5; long = t; } }
    if (ok && !m.prise && (Math.abs(x) > TX + .1 || Math.abs(z) > TZ + .1)) ok = false;
    if (ok) { const X = x / K + laPartie.W / 2, Y = z / K + laPartie.H / 2, l = m.lisse ? 1 - Math.exp(-pasT * 42) : 1; m.x += (X - m.x) * l; m.y += (Y - m.y) * l; m.lisse = true; } else m.lisse = false;
    m.ok = ok; m.l.scale.z = Math.max(.01, long); m.pt.visible = ok && !m.prise; m.pt.position.set((m.x - laPartie.W / 2) * K, .012, (m.y - laPartie.H / 2) * K);
  }
  const touche = (i, a, b) => { const P = laPartie; return Math.abs(a) < P.w / 2 && Math.abs(b) < P.h / 2; };
  const viser = m => laPartie.viser(m.x, m.y, touche, .012 / K);
  const vibre = (m, f, t) => { try { m.src.gamepad.hapticActuators[0].pulse(f, t); } catch (e) { } };
  function prendre(m) {
    if (!laPartie || laPartie !== J.P) return; if (m.pan >= 0) { if (m.pan < 99) appuyer(m.pan); return; } if (!m.ok || laPartie.fini || m.prise) return; const i = viser(m); if (i < 0) return;
    m.prise = { i, g: laPartie.prendre(i), x: m.x, y: m.y, t: performance.now(), b: 0 }; J.son("prendre"); vibre(m, .3, 20);
  }
  function relacher(m) {
    const p = m.prise; m.prise = null; if (!p || laPartie !== J.P) return; const P = laPartie; if (P.p[p.i].fixe) return; p.g = P.p[p.i].g;
    if (P.tourner && p.b < P.m * .25 && performance.now() - p.t < 300) { P.pivoter(p.i); J.son("tourner"); }
    const r = P.lacher(p.g, P.m * .32); if (r) vibre(m, .8, 45); J.apres(r); if (P.fini) feter();
  }
  function bouger(m) {
    const p = m.prise; if (!p || !m.ok) return; const P = laPartie, q = P.p[p.i], [x0, y0, x1, y1] = bornes(); let dx = m.x - p.x, dy = m.y - p.y; p.x = m.x; p.y = m.y; p.b += Math.hypot(dx, dy);
    P.deplacer(p.g, dx, dy); const cx = Math.max(x0, Math.min(x1, q.x)) - q.x, cy = Math.max(y0, Math.min(y1, q.y)) - q.y; if (cx || cy) { P.deplacer(p.g, cx, cy); p.x += cx; p.y += cy; }
  }
  const NC = 160, confettis = new T.InstancedMesh(new T.PlaneGeometry(.02, .03), new T.MeshBasicMaterial({ side: T.DoubleSide }), NC), conf = [], ob = new T.Object3D(); confettis.frustumCulled = false; confettis.visible = false; table.add(confettis); { const cs = ["#ff6b35", "#ffc53d", "#3fa7d6", "#ee4266", "#7bc950", "#ffffff"]; for (let i = 0; i < NC; i++) confettis.setColorAt(i, new T.Color(cs[i % 6])); }
  function feter() { conf.length = 0; for (let i = 0; i < NC; i++) conf.push({ x: Math.random() * 2.4 - 1.2, y: 1.2 + Math.random() * 1.4, z: Math.random() * 1.4 - .7, a: Math.random() * 6, w: 1 + Math.random() * 3 }); confettis.visible = true; }

  /* ----- boucle ----- */
  let dernier = 0, place = false; pasT = .016;
  function placer() { // la table se met devant le joueur, à sa hauteur, assis ou debout
    const x = R.xr.getCamera(); x.updateMatrixWorld?.(); const p = new T.Vector3().setFromMatrixPosition(x.matrixWorld), q = new T.Vector3(0, 0, -1).transformDirection(x.matrixWorld); if (!p.lengthSq() && !q.z) return; q.y = 0; if (q.lengthSq() < .05) q.set(0, 0, -1); q.normalize();
    lieu.rotation.y = Math.atan2(-q.x, -q.z); lieu.position.set(p.x + q.x * .82, Math.max(.45, p.y - .62), p.z + q.z * .82); salle.position.set(p.x, sol, p.z); place = true;
  }
  let sol = 0;
  function image(t, f) {
    const dt = Math.min(.05, (t - dernier) / 1000 || .016); dernier = t; pasT = dt; if (!laPartie || !J.P) { R.render(sc, cam); return; }
    if (!place && f && f.getViewerPose(R.xr.getReferenceSpace())) { if (attente-- <= 0) placer(); }
    J.temps(performance.now()); visePan = -1; const vu = [-1, -1];
    for (const m of M) {
      const g = m.src && m.src.gamepad; if (g && g.axes.length >= 4) { const ax = g.axes[2], ay = g.axes[3]; if (Math.abs(ax) > .7) { if (!m.stick) { m.stick = true; if (m.prise && laPartie.tourner) { laPartie.pivoter(m.prise.i, ax); J.son("tourner"); } } } else if (Math.abs(ax) < .3) m.stick = false; if (!m.prise && Math.abs(ay) > .4 && Math.abs(ax) < .5) lieu.position.y = Math.max(sol + .35, Math.min(sol + 1.6, lieu.position.y - ay * dt * .35)); }
      if (m.sq !== null) { const y = m.c.getWorldPosition(v).y - m.sq; lieu.position.y = Math.max(sol + .35, Math.min(sol + 1.6, y)); }
      pointer(m); if (m.prise && laPartie.p[m.prise.i].fixe) m.prise = null; bouger(m); if (m.pan >= 0 && m.pan < 99) visePan = m.pan; vu[m.i] = m.prise ? m.prise.i : m.ok && !laPartie.fini ? viser(m) : -1;
    }
    U.vise.value.set(vu[0], vu[1]); fant.visible = J.fantome; majPieces(dt); panneau();
    if (confettis.visible) { let vie = false; conf.forEach((c, i) => { c.y -= dt * .55; c.a += dt * c.w; if (c.y > -.8) vie = true; ob.position.set(c.x + Math.sin(c.a) * .05, c.y, c.z); ob.rotation.set(c.a, c.a * 1.3, 0); ob.updateMatrix(); confettis.setMatrixAt(i, ob.matrix); }); confettis.instanceMatrix.needsUpdate = true; if (!vie) confettis.visible = false; }
    R.render(sc, cam);
  }
  let attente = 0;
  async function entrer(mode) {
    let espace = "local-floor", s = await navigator.xr.requestSession(mode, { optionalFeatures: ["local-floor", "hand-tracking"] });
    try { await s.requestReferenceSpace("local-floor"); } catch (e) { espace = "local"; } sol = espace === "local" ? -1.5 : 0;
    s.addEventListener("end", () => { M.forEach(m => { m.prise = null; m.sq = null; }); R.setAnimationLoop(null); laPartie = null; J.sorti(); });
    R.xr.setReferenceSpaceType(espace); salle.visible = mode === "immersive-vr"; place = false; attente = 3; lieu.position.set(0, .9, -.8); await R.xr.setSession(s); try { await document.fonts.load("40px Grandstander"); } catch (e) { } clePan = ""; charger(); R.setAnimationLoop(image);
  }
  return { entrer, M, R, sc, lieu, plan, table, get place() { return place; }, K };
}
