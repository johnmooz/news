// Petites fonctions partagées et constructeur de géométrie.
import * as T from 'three';
export const PI = Math.PI, V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const lim = (v, a, b) => v < a ? a : v > b ? b : v, mel = (a, b, t) => a + (b - a) * t, liss = (a, b, x) => { const t = lim((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const graine = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const alea = (a, b) => a + Math.random() * (b - a), choix = l => l[Math.random() * l.length | 0];
export const angD = (a, b) => { let d = (b - a) % (2 * PI); return d > PI ? d - 2 * PI : d < -PI ? d + 2 * PI : d; };
export const toile = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const _e = new T.Euler(), _q = new T.Quaternion();
export const M4 = (x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) => new T.Matrix4().compose(V(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), V(sx, sy, sz));

/* Bati : des faces rangées par matière et par bloc de terrain ; UV en mètres, teinte par sommet. */
export class Bati {
  constructor(bloc = 0) { this.bloc = bloc; this.g = new Map(); this.teinte = [1, 1, 1]; this.M = null; }
  seau(m, x, z) { const k = this.bloc ? m + '|' + Math.floor(x / this.bloc) + '|' + Math.floor(z / this.bloc) : m; let s = this.g.get(k); if (!s) this.g.set(k, s = { m, p: [], n: [], u: [], c: [], i: [] }); return s; }
  /* a,b,c,d dans le sens trigonométrique vu de l'extérieur. uv : rien = mètres le long des côtés */
  quad(m, a, b, c, d, uv, ao) {
    if (this.M) [a, b, c, d] = [a, b, c, d].map(p => p.clone().applyMatrix4(this.M));
    const e = b.clone().sub(a), f = d.clone().sub(a), n = e.clone().cross(f); if (n.lengthSq() < 1e-12) n.copy(c).sub(a).cross(f); n.normalize(); const s = this.seau(m, (a.x + c.x) / 2, (a.z + c.z) / 2), k = s.p.length / 3, t = this.teinte;
    if (!uv) { if (Math.abs(n.y) > .75) uv = [a, b, c, d].map(p => [p.x, -p.z]); else { const h = Math.hypot(n.x, n.z) || 1, tx = n.z / h, tz = -n.x / h; uv = [a, b, c, d].map(p => [p.x * tx + p.z * tz, p.y / Math.max(.35, h)]); } }
    [a, b, c, d].forEach((p, i) => { s.p.push(p.x, p.y, p.z); s.n.push(n.x, n.y, n.z); s.u.push(uv[i][0], uv[i][1]); const o = ao ? ao[i] : 1; s.c.push(t[0] * o, t[1] * o, t[2] * o); }); s.i.push(k, k + 1, k + 2, k, k + 2, k + 3); return this;
  }
  boite(m, x0, y0, z0, x1, y1, z1, f = 'hbnseo', ao = 0) {
    const p = (x, y, z) => V(x, y, z), A = ao ? [1 - ao, 1 - ao, 1, 1] : null;
    if (f.includes('s')) this.quad(m, p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1), null, A); if (f.includes('n')) this.quad(m, p(x1, y0, z0), p(x0, y0, z0), p(x0, y1, z0), p(x1, y1, z0), null, A);
    if (f.includes('e')) this.quad(m, p(x1, y0, z1), p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), null, A); if (f.includes('o')) this.quad(m, p(x0, y0, z0), p(x0, y0, z1), p(x0, y1, z1), p(x0, y1, z0), null, A);
    if (f.includes('h')) this.quad(m, p(x0, y1, z1), p(x1, y1, z1), p(x1, y1, z0), p(x0, y1, z0)); if (f.includes('b')) this.quad(m, p(x0, y0, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1)); return this;
  }
  /* boîte centrée, tournée */
  bloc_(m, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) { const a = this.M, M = M4(x, y, z, ry, rx, rz); this.M = a ? a.clone().multiply(M) : M; this.boite(m, -w / 2, -h / 2, -d / 2, w / 2, h / 2, d / 2); this.M = a; return this; }
  geo(m, g, M, e = 1) { // géométrie three quelconque
    const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, w = this.M ? (M ? this.M.clone().multiply(M) : this.M) : M, v = V(), nm = w ? new T.Matrix3().getNormalMatrix(w) : null; v.fromBufferAttribute(P, 0); if (w) v.applyMatrix4(w); const s = this.seau(m, v.x, v.z), k = s.p.length / 3, t = this.teinte;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); if (w) v.applyMatrix4(w); s.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i); if (nm) v.applyMatrix3(nm).normalize(); s.n.push(v.x, v.y, v.z); s.u.push((U ? U.getX(i) : 0) * e, (U ? U.getY(i) : 0) * e); s.c.push(...t); }
    const fl = w && w.determinant() < 0; if (g.index) for (let i = 0; i < g.index.count; i += 3) { const a = g.index.getX(i), b = g.index.getX(i + 1), c = g.index.getX(i + 2); fl ? s.i.push(k + a, k + c, k + b) : s.i.push(k + a, k + b, k + c); } else for (let i = 0; i < P.count; i += 3) s.i.push(k + i, k + i + 1, k + i + 2); return this;
  }
  cyl(m, x, y, z, r0, r1, h, n = 12, ry = 0, rx = 0, rz = 0) { return this.geo(m, new T.CylinderGeometry(r1, r0, h, n), M4(x, y, z, ry, rx, rz), Math.max(1, r0 * 6)); }
  boule(m, x, y, z, rx, ry = rx, rz = rx, s = 14, t = 10) { return this.geo(m, new T.SphereGeometry(1, s, t), M4(x, y, z, 0, 0, 0, rx, ry, rz)); }
  tube(m, a, b, r, n = 6, r2 = r) { const d = b.clone().sub(a), l = d.length(); return this.geo(m, new T.CylinderGeometry(r2, r, l, n), new T.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1)), Math.max(1, l)); }
  /* profil tourné autour de l'axe y : [[r,y]…] */
  tour(m, x, y, z, pr, n = 16, e = 2) { return this.geo(m, new T.LatheGeometry(pr.map(p => new T.Vector2(p[0], p[1])), n), M4(x, y, z), e); }
  geometrie(s, ech = 1) { const g = new T.BufferGeometry(), n = s.p.length / 3; g.setAttribute('position', new T.Float32BufferAttribute(s.p, 3)); const N = new Int8Array(n * 4), C = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { N[i * 4 + k] = Math.round(s.n[i * 3 + k] * 127); C[i * 4 + k] = lim(Math.round(s.c[i * 3 + k] * 170), 0, 255); } C[i * 4 + 3] = 255; } g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('color', new T.BufferAttribute(C, 4, true)); for (let i = 0; i < s.u.length; i++) s.u[i] *= ech; g.setAttribute('uv', new T.Float32BufferAttribute(s.u, 2)); g.setIndex(s.i); g.computeBoundingSphere(); return g; }
}
