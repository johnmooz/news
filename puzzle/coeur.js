/* coeur.js — règles du puzzle, communes à l'écran et au casque VR.
   Unités : le plus grand côté de l'image vaut 1000. y vers le bas. */
export const NOMBRES = [6, 12, 24, 48, 70, 96, 150, 216, 300, 408, 504, 1000];

export function hasard(g) { return () => { g |= 0; g = g + 0x6D2B79F5 | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function melanger(a, r = Math.random) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* colonnes × lignes = exactement n, avec des pièces aussi carrées que possible */
export function grille(n, l, h) {
  let mieux = null;
  for (let c = 1; c <= n; c++) if (n % c === 0) {
    const e = Math.abs(Math.log((l / c) / (h / (n / c))));
    if (!mieux || e < mieux.e) mieux = { c, l: n / c, e };
  }
  return { cols: mieux.c, rows: mieux.l };
}

/* un bord à languette, de (0,0) à (L,0) : 3 courbes de Bézier (9 points) */
function languette(r, L, m) {
  const t = .1, j = () => (r() * 2 - 1) * .04, s = r() < .5 ? -1 : 1, a = j(), b = j(), c = j(), d = j(), e = j();
  const X = l => L / 2 + (l - .5) * m, Y = w => w * m * s;
  return [[.2 * L, Y(a)], [X(.5 + b + d), Y(-t + c)], [X(.5 - t + b), Y(t + c)], [X(.5 - 2 * t + b - d), Y(3 * t + c)], [X(.5 + 2 * t + b - d), Y(3 * t + c)], [X(.5 + t + b), Y(t + c)], [X(.5 + b + d), Y(-t + c)], [.8 * L, Y(e)], [L, 0]];
}

/* contours[i] = { depart:[x,y], seg:[ [p] ou [c1,c2,p] … ] } par rapport au centre de la pièce */
export function decouper(cols, rows, W, H, graine) {
  const r = hasard(graine), w = W / cols, h = H / rows, m = Math.min(w, h), hz = [], vt = [];
  for (let y = 0; y <= rows; y++) hz.push(Array.from({ length: cols }, (_, x) => y && y < rows ? languette(r, w, m).map(p => [x * w + p[0], y * h + p[1]]) : null));
  for (let x = 0; x <= cols; x++) vt.push(Array.from({ length: rows }, (_, y) => x && x < cols ? languette(r, h, m).map(p => [x * w + p[1], y * h + p[0]]) : null));
  const contours = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const cx = (x + .5) * w, cy = (y + .5) * h, R = p => [p[0] - cx, p[1] - cy], seg = [];
    const aller = (e, fin) => { if (!e) seg.push([R(fin)]); else for (let i = 0; i < 9; i += 3) seg.push([R(e[i]), R(e[i + 1]), R(e[i + 2])]); };
    const retour = (e, fin) => { if (!e) seg.push([R(fin)]); else { const q = [fin, ...e]; for (let i = 9; i > 0; i -= 3) seg.push([R(q[i - 1]), R(q[i - 2]), R(q[i - 3])]); } };
    aller(hz[y][x], [(x + 1) * w, y * h]); aller(vt[x + 1][y], [(x + 1) * w, (y + 1) * h]);
    retour(hz[y + 1][x], [x * w, (y + 1) * h]); retour(vt[x][y], [x * w, y * h]);
    contours.push({ depart: R([x * w, y * h]), seg });
  }
  return contours;
}
export function tracer(g, c, k = 1, dx = 0, dy = 0) {
  g.moveTo(c.depart[0] * k + dx, c.depart[1] * k + dy);
  for (const s of c.seg) s.length === 1 ? g.lineTo(s[0][0] * k + dx, s[0][1] * k + dy) : g.bezierCurveTo(s[0][0] * k + dx, s[0][1] * k + dy, s[1][0] * k + dx, s[1][1] * k + dy, s[2][0] * k + dx, s[2][1] * k + dy);
  g.closePath();
}
const tourne = (x, y, r) => r === 0 ? [x, y] : r === 1 ? [-y, x] : r === 2 ? [-x, -y] : [y, -x];

/* p[i] : { x, y, r (quarts de tour), bac, fixe, g (groupe) } */
export class Partie {
  constructor({ n, W, H, graine, tourner, sauve }) {
    Object.assign(this, { n, W, H, graine, tourner });
    const g = grille(n, W, H); this.cols = g.cols; this.rows = g.rows;
    this.w = W / g.cols; this.h = H / g.rows; this.m = Math.min(this.w, this.h); this.marge = this.m * .33;
    this.contours = decouper(g.cols, g.rows, W, H, graine);
    this.temps = sauve ? sauve.t : 0; this.fini = false; this.tenus = new Set();
    this.surFixe = () => { }; // appelé quand des pièces se fixent au plateau
    if (sauve) {
      this.p = sauve.p.map(q => ({ x: q[0], y: q[1], r: q[2], bac: q[3] === 1, fixe: q[3] === 2, g: q[4] }));
      this.bac = sauve.bac;
    } else {
      this.p = Array.from({ length: n }, (_, i) => ({ x: 0, y: 0, r: tourner ? Math.floor(Math.random() * 4) : 0, bac: true, fixe: false, g: i }));
      this.bac = melanger([...this.p.keys()]);
    }
    this.p.forEach((q, i) => { q.i = i; q.c = i % this.cols; q.l = Math.floor(i / this.cols); q.hx = (q.c + .5) * this.w; q.hy = (q.l + .5) * this.h; q.bord = !q.c || !q.l || q.c === this.cols - 1 || q.l === this.rows - 1; });
    this.groupes = new Map();
    for (const q of this.p) if (!q.fixe) { if (!this.groupes.has(q.g)) this.groupes.set(q.g, []); this.groupes.get(q.g).push(q.i); }
    this.ordre = [...this.groupes.keys()].filter(k => !this.p[this.groupes.get(k)[0]].bac);
    this.trier();
  }
  get poses() { return this.p.reduce((s, q) => s + (q.fixe ? 1 : 0), 0); }
  /* pièces assemblées : fixées ou accrochées à une autre */
  get assemblees() { return this.p.reduce((s, q) => s + (q.fixe || this.groupes.get(q.g).length > 1 ? 1 : 0), 0); }
  sauver() {
    const r = v => Math.round(v * 10) / 10;
    return { n: this.n, W: this.W, H: this.H, graine: this.graine, tourner: this.tourner, t: Math.round(this.temps), bac: this.bac, p: this.p.map(q => [r(q.x), r(q.y), q.r, q.fixe ? 2 : q.bac ? 1 : 0, q.g]) };
  }
  trier() { // les grands ensembles restent dessous
    const t = k => this.groupes.get(k).length;
    this.ordre = this.ordre.map((k, i) => [k, i]).sort((a, b) => t(b[0]) - t(a[0]) || a[1] - b[1]).map(a => a[0]);
  }
  voisins(q) { const v = []; if (q.c) v.push(q.i - 1); if (q.c < this.cols - 1) v.push(q.i + 1); if (q.l) v.push(q.i - this.cols); if (q.l < this.rows - 1) v.push(q.i + this.cols); return v; }

  /* pièce libre sous le point ; jeu = marge d'erreur du doigt */
  viser(x, y, dedans, jeu = 0) {
    let proche = -1, dist = jeu;
    for (let k = this.ordre.length - 1; k >= 0; k--) {
      const g = this.ordre[k]; if (this.tenus.has(g)) continue;
      for (const i of this.groupes.get(g)) {
        const q = this.p[i], dx = x - q.x, dy = y - q.y;
        if (Math.abs(dx) > this.w + this.h + jeu || Math.abs(dy) > this.w + this.h + jeu) continue;
        const [a, b] = tourne(dx, dy, (4 - q.r) % 4);
        if (dedans(i, a, b)) return i;
        const d = Math.hypot(Math.max(0, Math.abs(a) - this.w / 2), Math.max(0, Math.abs(b) - this.h / 2));
        if (jeu && d < dist) { dist = d; proche = i; }
      }
    }
    return proche;
  }
  sortirDuBac(i, x, y) {
    const q = this.p[i], k = this.bac.indexOf(i); if (k >= 0) this.bac.splice(k, 1);
    q.bac = false; q.x = x; q.y = y; if (!this.ordre.includes(q.g)) this.ordre.push(q.g); return k;
  }
  remettreAuBac(i, k = this.bac.length) {
    const q = this.p[i]; if (q.fixe || q.bac || this.groupes.get(q.g).length > 1) return false;
    q.bac = true; this.ordre = this.ordre.filter(o => o !== q.g); this.bac.splice(Math.max(0, Math.min(k, this.bac.length)), 0, i); return true;
  }
  ranger() { let n = 0; for (const k of [...this.ordre]) { const g = this.groupes.get(k); if (g.length === 1 && !this.tenus.has(k) && this.remettreAuBac(g[0])) n++; } return n; }
  prendre(i) { const g = this.p[i].g; this.tenus.add(g); this.ordre = this.ordre.filter(k => k !== g); this.ordre.push(g); return g; }
  deplacer(g, dx, dy) { for (const i of this.groupes.get(g)) { this.p[i].x += dx; this.p[i].y += dy; } }
  pivoter(i, sens = 1) {
    const a = this.p[i], s = sens > 0 ? 1 : 3;
    if (a.bac) { a.r = (a.r + s) % 4; return; }
    for (const k of this.groupes.get(a.g)) { const q = this.p[k], [x, y] = tourne(q.x - a.x, q.y - a.y, s); q.x = a.x + x; q.y = a.y + y; q.r = (q.r + s) % 4; }
  }
  /* lâche le groupe ; renvoie 0 rien, 1 accroché, 2 fixé au plateau */
  lacher(g, tol) {
    this.tenus.delete(g);
    let res = 0, encore = true;
    while (encore) {
      encore = false;
      const ids = this.groupes.get(g), a0 = this.p[ids[0]];
      if (a0.r === 0 && Math.hypot(a0.x - a0.hx, a0.y - a0.hy) < tol) { this.fixer(g); return this.verifier(2); }
      cherche: for (const i of ids) {
        const a = this.p[i];
        for (const j of this.voisins(a)) {
          const b = this.p[j]; if (b.bac || b.r !== a.r || (!b.fixe && (b.g === g || this.tenus.has(b.g)))) continue;
          const [ex, ey] = tourne(b.hx - a.hx, b.hy - a.hy, a.r), dx = b.x - a.x - ex, dy = b.y - a.y - ey;
          if (Math.hypot(dx, dy) > tol) continue;
          this.deplacer(g, dx, dy);
          if (b.fixe) { this.fixer(g); return this.verifier(2); }
          const autres = this.groupes.get(b.g), vieux = b.g;
          for (const k of autres) { this.p[k].g = g; ids.push(k); }
          this.groupes.delete(vieux); this.ordre = this.ordre.filter(k => k !== vieux);
          res = 1; encore = true; break cherche;
        }
      }
    }
    this.trier();
    return this.verifier(res);
  }
  fixer(g) {
    const ids = this.groupes.get(g);
    for (const i of ids) { const q = this.p[i]; q.x = q.hx; q.y = q.hy; q.r = 0; q.fixe = true; }
    this.groupes.delete(g); this.ordre = this.ordre.filter(k => k !== g); this.surFixe(ids);
  }
  verifier(res) {
    if (this.groupes.size === 1) { const [g, ids] = [...this.groupes][0]; if (ids.length === this.n) { this.fixer(g); res = 2; } }
    if (!this.groupes.size) this.fini = true;
    return res;
  }
  /* répartit les pièces du bac autour du plateau, dans le rectangle donné (table VR) */
  etaler(x0, y0, x1, y1, toutes) {
    if (toutes) this.ranger();
    const b = this.bac.length ? [...this.bac] : []; if (!b.length) return;
    const mx = this.w * .75, my = this.h * .75, pris = this.ordre.flatMap(k => this.groupes.get(k)).map(i => this.p[i]);
    let pas = Math.sqrt((x1 - x0) * (y1 - y0) / b.length) * 1.1, places;
    do {
      places = []; const nx = Math.max(1, Math.floor((x1 - x0) / pas)), ny = Math.max(1, Math.floor((y1 - y0) / pas));
      for (let a = 0; a < nx; a++) for (let c = 0; c < ny; c++) {
        const x = x0 + (a + .5) * (x1 - x0) / nx, y = y0 + (c + .5) * (y1 - y0) / ny;
        if (x > -mx && x < this.W + mx && y > -my && y < this.H + my) continue;
        if (pas > this.m * .6 && pris.some(q => Math.abs(q.x - x) < this.w && Math.abs(q.y - y) < this.h)) continue;
        places.push([x, y]);
      }
      pas *= .95;
    } while (places.length < b.length && pas > 1);
    melanger(places);
    b.forEach((i, k) => this.sortirDuBac(i, places[k % places.length][0] + (Math.random() - .5) * pas * .2, places[k % places.length][1] + (Math.random() - .5) * pas * .2));
    this.trier();
  }
}
