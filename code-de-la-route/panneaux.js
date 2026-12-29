// Panneaux et voyants dessinés en SVG (200 x 200, sauf mention)
import { IC } from "./icones.js";
const R = "#c8102e", B = "#0b4ea2", N = "#111", J = "#ffd400", BL = "#fff", V = "#0a7a3b";
const ic = (n, x, y, s, c = N, extra = "") => `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 24}) ${extra}"><path d="${IC[n]}" fill="${c}"/></g>`;
const t = (s, x, y, z, c = N, p = "") => `<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${z}" text-anchor="middle" fill="${c}" ${p}>${s}</text>`;
const l = (d, w = 12, c = N, p = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${p}/>`;
const f = (d, c = N) => `<path d="${d}" fill="${c}"/>`;
const tri = (i, fond = BL) => `<path d="M100 16 190 172H10Z" fill="${R}" stroke="${R}" stroke-width="20" stroke-linejoin="round"/><path d="M100 41 169 160H31Z" fill="${fond}" stroke="${fond}" stroke-width="6" stroke-linejoin="round"/>${i}`;
const rond = (i, fond = BL) => `<circle cx="100" cy="100" r="96" fill="${BL}"/><circle cx="100" cy="100" r="94" fill="${R}"/><circle cx="100" cy="100" r="70" fill="${fond}"/>${i}`;
const barre = `<path d="M50 50 150 150" stroke="${R}" stroke-width="17"/>`;
const obl = i => `<circle cx="100" cy="100" r="96" fill="${BL}"/><circle cx="100" cy="100" r="91" fill="${B}"/>${i}`;
const fin = i => `<circle cx="100" cy="100" r="96" fill="${N}"/><circle cx="100" cy="100" r="92" fill="${BL}"/>${i}<path d="M36 146 146 36M45 155 155 45M54 164 164 54" stroke="${N}" stroke-width="5"/>`;
const car = (i, c = B, r = 14) => `<rect x="4" y="4" width="192" height="192" rx="${r}" fill="${BL}"/><rect x="9" y="9" width="182" height="182" rx="${r - 4}" fill="${c}"/>${i}`;
const los = c => `<path d="M100 5 195 100 100 195 5 100Z" fill="${BL}" stroke="#999" stroke-width="2" stroke-linejoin="round"/><path d="M100 38 162 100 100 162 38 100Z" fill="${c}"/>`;
const fl = (x, y, a, c, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0-52 30-14H10V48H-10V-14H-30Z" fill="${c}"/></g>`;
const deuxVoit = (g, d) => ic("car-back", 70, 102, 58, g) + ic("car-back", 130, 102, 58, d);

export const P = {
  // Danger
  A1a: tri(l("M88 150V122Q88 104 104 98L116 92", 13) + f("M108 74 132 86 116 108Z")),
  A1b: tri(l("M112 150V122Q112 104 96 98L84 92", 13) + f("M92 74 68 86 84 108Z")),
  A1c: tri(l("M88 152V134Q88 122 100 116T112 96V88", 12) + f("M96 90 112 66 128 90Z")),
  A2a: tri(f("M48 148Q50 132 74 126 88 122 100 134 112 122 126 126 150 132 152 148Z")),
  A2b: tri(f("M50 148Q70 146 80 126 100 108 120 126 130 146 150 148Z")),
  A3: tri(l("M78 150V126L88 108V82M122 150V126L112 108V82", 10)),
  A4: tri(ic("car-back", 100, 94, 46) + l("M84 118Q72 128 84 136T80 152M116 118Q104 128 116 136T112 152", 6)),
  A7: tri(l("M58 148V104M80 148V104M102 148V104M124 148V104M142 148V104", 8) + l("M52 114H148M52 136H148", 8)),
  A8: tri(ic("train-variant", 100, 114, 74)),
  A13a: tri(ic("walk", 84, 116, 62) + ic("walk", 118, 122, 50)),
  A13b: tri(ic("walk", 100, 104, 62) + f("M58 150 66 138H76L70 150ZM82 150 86 138H96L94 150ZM106 150 104 138H114L118 150ZM130 150 124 138H134L142 150Z")),
  A14: tri(f("M90 70H110L106 122H94Z") + `<circle cx="100" cy="140" r="10"/>`),
  A15a: tri(ic("cow", 100, 118, 78)),
  A15b: tri(`<g transform="translate(100 116) scale(.92)"><path d="M-40 34-28 4-36-6Q-30-16-8-14L10-20 20-40 14-54 20-56 25-44 30-60 36-58 31-42 40-36 38-28 28-26 22-4 34 6 28 30 22 28 26 10 8 4-14 6-26 12-32 36Z"/></g>`),
  A16: tri(f("M46 150V112L154 150Z") + t("10%", 116, 112, 30)),
  A17: tri(`<rect x="82" y="66" width="36" height="84" rx="8"/><circle cx="100" cy="82" r="10" fill="${R}"/><circle cx="100" cy="108" r="10" fill="#f59e0b"/><circle cx="100" cy="134" r="10" fill="#16a34a"/>`),
  A18: tri(fl(84, 114, 0, N, .62) + fl(116, 114, 180, N, .62)),
  A19: tri(f("M126 72 150 150H98L108 118Z") + `<circle cx="84" cy="106" r="7"/><circle cx="72" cy="126" r="8"/><circle cx="84" cy="144" r="7"/><circle cx="60" cy="146" r="6"/>`),
  A21: tri(ic("bike", 100, 116, 72)),
  A24: tri(l("M70 152V74", 7) + f("M72 74 128 84 134 104 72 100Z") + l("M88 78V102M106 80V104", 6, R)),
  // Intersections
  AB1: tri(l("M72 90 128 146M128 90 72 146", 17)),
  AB2: tri(f("M100 62 118 88H108V152H92V88H82Z") + l("M68 116H132", 10)),
  AB3a: `<path d="M100 184 190 28H10Z" fill="${R}" stroke="${R}" stroke-width="20" stroke-linejoin="round"/><path d="M100 159 169 40H31Z" fill="${BL}" stroke="${BL}" stroke-width="6" stroke-linejoin="round"/>`,
  AB4: `<path d="M60 4H140L196 60V140L140 196H60L4 140V60Z" fill="${BL}"/><path d="M63 11H137L189 63V137L137 189H63L11 137V63Z" fill="${R}"/>${t("STOP", 100, 121, 62, BL, 'textLength="150" lengthAdjust="spacingAndGlyphs"')}`,
  AB6: los(J),
  AB7: los(J) + `<path d="M40 140 140 40M50 150 150 50M60 160 160 60" stroke="${N}" stroke-width="5"/>`,
  AB25: tri('<g transform="translate(200 0) scale(-1 1)">' + [0, 120, 240].map(a => `<g transform="rotate(${a} 100 118)">${l("M76 112A25 25 0 0 1 108 94", 9)}<path d="M106 82 122 100 100 106Z"/></g>`).join("") + "</g>"),
  // Interdiction
  B0: rond(""),
  B1: `<circle cx="100" cy="100" r="96" fill="${BL}"/><circle cx="100" cy="100" r="93" fill="${R}"/><rect x="28" y="82" width="144" height="36" fill="${BL}"/>`,
  B2a: rond(l("M118 148V104Q118 90 104 90H84", 14) + f("M88 68 56 90 88 112Z") + barre),
  B2b: rond(l("M82 148V104Q82 90 96 90H116", 14) + f("M112 68 144 90 112 112Z") + barre),
  B2c: rond(l("M126 146V92A24 24 0 0 0 78 92V118", 14) + f("M56 112H100L78 144Z") + barre),
  B3: rond(deuxVoit(R, N)),
  B3a: rond(ic("truck", 74, 100, 62, R, "translate(24 0) scale(-1 1)") + ic("car-back", 130, 104, 52)),
  B6a1: `<circle cx="100" cy="100" r="96" fill="${BL}"/><circle cx="100" cy="100" r="93" fill="${R}"/><circle cx="100" cy="100" r="72" fill="${B}"/><path d="M50 50 150 150" stroke="${R}" stroke-width="20"/>`,
  B6d: `<circle cx="100" cy="100" r="96" fill="${BL}"/><circle cx="100" cy="100" r="93" fill="${R}"/><circle cx="100" cy="100" r="72" fill="${B}"/><path d="M50 50 150 150M150 50 50 150" stroke="${R}" stroke-width="20"/>`,
  B7b: rond(ic("car-back", 100, 122, 62) + ic("motorbike", 100, 74, 60)),
  B9a: rond(ic("walk", 100, 100, 104)),
  B9b: rond(ic("bike", 100, 100, 96)),
  B8: rond(ic("truck", 100, 100, 92)),
  B12: rond(t("3,5 m", 100, 114, 42) + f("M88 40H112L100 58ZM88 160H112L100 142Z")),
  B13: rond(t("5,5 t", 100, 117, 50)),
  B15: rond(fl(76, 100, 180, N, .95) + fl(124, 100, 0, R, .95)),
  B17: rond(ic("car-back", 100, 64, 40) + ic("car-back", 100, 140, 40) + t("70 m", 100, 111, 30)),
  B31: fin(""), B34: fin(deuxVoit("#777", "#777")),
  // Obligation
  B21d: obl(fl(100, 100, 90, BL, 1.35)), B21g: obl(fl(100, 100, -90, BL, 1.35)),
  B21td: obl(l("M76 160V112Q76 100 90 100H130", 17, BL) + f("M124 76 158 100 124 124Z", BL) + l("M76 160V66", 17, BL) + f("M50 72H102L76 38Z", BL)),
  B21a1: obl(fl(100, 100, 135, BL, 1.35)),
  B22a: obl(ic("bike", 100, 100, 112, BL)), B22b: obl(ic("walk", 100, 100, 116, BL)),
  B25: obl(t("30", 100, 132, 88, BL)),
  B26: obl(`<g fill="none" stroke="${BL}" stroke-width="9"><circle cx="100" cy="100" r="50"/><circle cx="100" cy="100" r="18"/></g><g fill="none" stroke="${BL}" stroke-width="5">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M100 38V64M88 36 112 62M112 36 88 62" transform="rotate(${a} 100 100)"/>`).join("")}</g>`),
  B27a: obl(t("BUS", 100, 119, 54, BL)),
  // Indication
  C1a: car(t("P", 100, 156, 160, BL)),
  C12: car(fl(100, 102, 0, BL, 1.5)),
  C13a: car(f("M86 176V74H114V176Z", BL) + `<rect x="46" y="40" width="108" height="34" fill="${R}"/>`),
  C18: car(fl(70, 102, 180, R, 1.25) + fl(130, 102, 0, BL, 1.5)),
  C20a: car(f("M100 30 172 156H28Z", BL) + ic("walk", 100, 104, 76) + f("M54 150 62 138H72L66 150ZM80 150 84 138H94L92 150ZM106 150 104 138H114L118 150ZM132 150 126 138H136L144 150Z")),
  C27: car(f("M24 140Q60 138 76 114 100 92 124 114 140 138 176 140V156H24Z", BL)),
  C107: car(ic("car", 100, 100, 150, BL)),
  C108: car(ic("car", 100, 100, 150, BL) + `<path d="M22 178 178 22" stroke="${R}" stroke-width="16"/>`),
  C207: car(l("M70 172 88 78M130 172 112 78", 13, BL) + l("M100 172V148M100 134V116M100 104V90", 6, BL) + l("M30 78H170", 13, BL) + l("M56 78V104M144 78V104", 9, BL) + f("M88 62H112L108 34H92Z", BL)),
  C208: car(l("M70 172 88 78M130 172 112 78", 13, BL) + l("M30 78H170", 13, BL) + f("M88 62H112L108 34H92Z", BL) + `<path d="M22 178 178 22" stroke="${R}" stroke-width="16"/>`),
  C113: car(ic("bike", 100, 100, 130, BL)),
  C6: car(ic("bus-side", 100, 100, 130, BL)),
  CE2a: car(ic("phone", 86, 100, 90, BL) + t("SOS", 146, 60, 36, BL)),
  CE15: car(ic("gas-station", 100, 100, 130, BL)),
  B52: car(ic("walk", 62, 84, 96, BL) + ic("human-child", 112, 96, 60, BL) + ic("car-side", 138, 150, 80, BL) + f("M150 60 176 42V92H124V78Z", BL)),
  B54: car(ic("human-male-child", 100, 96, 140, BL)),
  B30: `<rect x="4" y="4" width="192" height="192" rx="8" fill="${BL}" stroke="#444" stroke-width="3"/><g transform="translate(35 14) scale(.65)">${rond(t("30", 100, 131, 84))}</g>${t("ZONE", 100, 186, 44)}`,
  B51: `<rect x="4" y="4" width="192" height="192" rx="8" fill="${BL}" stroke="#444" stroke-width="3"/><g transform="translate(35 14) scale(.65)">${rond(t("30", 100, 131, 84))}</g>${t("ZONE", 100, 186, 44)}<path d="M20 180 180 20" stroke="${N}" stroke-width="10"/>`,
  EB10: `<rect x="2" y="50" width="196" height="100" rx="8" fill="${R}"/><rect x="12" y="60" width="176" height="80" rx="3" fill="${BL}"/>${t("VERLIN", 100, 115, 42)}`,
  EB20: `<rect x="2" y="50" width="196" height="100" rx="8" fill="${R}"/><rect x="12" y="60" width="176" height="80" rx="3" fill="${BL}"/>${t("VERLIN", 100, 115, 42)}<path d="M10 146 190 54" stroke="${R}" stroke-width="11"/>`,
  // Temporaire
  AK5: tri(ic("shovel", 122, 118, 50) + ic("walk", 84, 112, 70), J),
  AK14: tri(f("M90 70H110L106 122H94Z") + `<circle cx="100" cy="140" r="10"/>`, J),
  AK4: tri(ic("car-back", 100, 94, 46) + l("M84 118Q72 128 84 136T80 152M116 118Q104 128 116 136T112 152", 6), J),
  KD: `<path d="M4 62H150L196 100 150 138H4Z" fill="${N}"/><path d="M10 68H147L186 100 147 132H10Z" fill="${J}"/>${t("Déviation", 86, 112, 34)}`,
  // Divers
  G1: `<g transform="rotate(35 100 80)"><rect x="4" y="64" width="192" height="30" fill="${BL}" stroke="${R}" stroke-width="8"/></g><g transform="rotate(-35 100 80)"><rect x="4" y="64" width="192" height="30" fill="${BL}" stroke="${R}" stroke-width="8"/></g>`,
  DIR: `<path d="M4 40H160L196 100 160 160H4Z" fill="${BL}"/><path d="M12 48H156L187 100 156 152H12Z" fill="${V}"/>${t("LILLE", 88, 118, 50, BL)}`,
  DIRA: `<rect x="3" y="30" width="194" height="140" rx="8" fill="${BL}"/><rect x="9" y="36" width="182" height="128" rx="5" fill="${B}"/><rect x="20" y="46" width="56" height="34" rx="4" fill="${R}" stroke="${BL}" stroke-width="3"/>${t("A 25", 48, 71, 22, BL)}${t("PARIS", 100, 134, 50, BL)}`,
  RAD: car(`<path d="M40 150 60 70 120 90 110 160Z" fill="${BL}"/>` + l("M130 80Q150 100 140 130M150 66Q176 100 160 146", 8, BL)),
};
export const V_ = v => rond(t(v, 100, String(v).length > 2 ? 126 : 133, String(v).length > 2 ? 72 : 92));
export const F_ = v => fin(t(v, 100, 130, 80, "#777"));
// Panonceaux (200 x 70)
const pan = i => `<rect x="2" y="2" width="196" height="66" rx="5" fill="${BL}" stroke="#333" stroke-width="3"/>${i}`;
const PAN = {
  "d150": pan(t("150 m", 100, 49, 42)), "stop150": pan(t("STOP 150 m", 100, 46, 31)),
  "e800": pan(t("800 m", 100, 48, 36) + f("M20 12 30 28H23V58H17V28H10ZM180 12 190 28H183V58H177V28H170Z")),
  "pluie": pan(t("par temps", 100, 32, 24) + t("de pluie", 100, 58, 24)),
  "velo": pan(t("sauf", 62, 46, 32) + ic("bike", 142, 35, 56)),
  "hand": pan(ic("wheelchair-accessibility", 100, 35, 58)),
  "rappel": pan(t("RAPPEL", 100, 48, 38)),
  "livr": pan(t("sauf livraisons", 100, 45, 25)),
  "disque": pan(t("disque 1 h 30", 100, 46, 28)),
  "t35": pan(ic("truck", 60, 35, 54) + t("3,5 t", 140, 47, 34)),
  "gauche": pan(f("M30 35 60 15V28H170V42H60V55Z")),
  "camp": pan(t("PASSAGE", 100, 46, 34)),
};
const enc = s => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
const dessin = k => { if (/^V\d/.test(k)) return V_(k.slice(1)); if (/^F\d/.test(k)) return F_(k.slice(1)); if (!P[k]) throw Error("panneau inconnu " + k); return P[k]; };
/** "B14+pluie" : panneau + panonceau */
export function svgPanneau(code) {
  const [k, p] = code.split("+");
  if (p && !PAN[p]) throw Error("panonceau inconnu " + p);
  const h = p ? 278 : 200;
  return { h, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${p ? 368 : 512}" height="512" viewBox="0 0 200 ${h}">${dessin(k)}${p ? `<g transform="translate(0 206)">${PAN[p]}</g>` : ""}</svg>` };
}
export const urlPanneau = c => enc(svgPanneau(c).svg);
export const urlSvg = enc;

/* ---------- Illustrations plates (1280 x 720) ---------- */
const cadre = (i, fond = "#20262b") => `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="${fond}"/>${i}</svg>`;
const T = (s, x, y, z, c = "#fff", p = "") => t(s, x, y, z, c, p);
const O = "#ff9d1e", RV = "#ff3b30", VV = "#34d058", BV = "#3b9bff";
const compteur = (cx, max, val, un, pas) => { let g = `<circle cx="${cx}" cy="360" r="235" fill="#0a0d0f" stroke="#3c454c" stroke-width="10"/>`; for (let v = 0; v <= max; v += pas) { const a = (-220 + 260 * v / max) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); g += `<path d="M${cx + 214 * c} ${360 + 214 * s}L${cx + 190 * c} ${360 + 190 * s}" stroke="#cfd6da" stroke-width="5"/>` + T(v, cx + 160 * c, 370 + 160 * s, 27, "#cfd6da"); } const a = -220 + 260 * val / max; return g + `<g transform="rotate(${a} ${cx} 360)"><path d="M${cx - 30} 354H${cx + 178}V366H${cx - 30}Z" fill="#ff5a3c"/></g><circle cx="${cx}" cy="360" r="24" fill="#2a3136"/>` + T(un, cx, 470, 26, "#8d989f"); };
const tableau = (v, vit = 0, tr = 0) => cadre(`<path d="M40 720V300Q60 40 330 40H950Q1220 40 1240 300V720Z" fill="#14181b"/>${compteur(320, 220, vit, "km/h", 20)}${compteur(960, 6, tr, "x 1000 tr/min", 1)}<rect x="545" y="190" width="190" height="340" rx="18" fill="#070a0c" stroke="#3c454c" stroke-width="5"/>${v.map(([n, c], i) => ic(n, 640, 360 + (i - (v.length - 1) / 2) * 150, v.length > 1 ? 110 : 150, c)).join("")}`, "#0c0f11");
const boite = (niv, c, txt) => cadre(`<path d="M250 200 860 160 1030 250 420 300Z" fill="#f6f8f9"/><path d="M420 300 1030 250V540L420 610Z" fill="#fff"/><path d="M250 200 420 300V610L250 490Z" fill="#cdd6db"/><path d="M420 400 1030 345V385L420 445Z" fill="#7fa7bd"/><g transform="translate(740 415) skewY(-5)"><rect width="235" height="150" rx="6" fill="${c}"/><path d="M62 24 108 104H16Z" fill="#fff" stroke="#111" stroke-width="8" stroke-linejoin="round"/>${ic("car", 62, 78, 40)}${T("Niveau " + niv, 165, 48, 25, niv == 1 ? "#111" : "#fff")}<rect x="118" y="66" width="98" height="8" fill="${niv == 1 ? "#111" : "#fff"}"/><rect x="118" y="84" width="98" height="8" fill="${niv == 1 ? "#111" : "#fff"}"/><rect x="118" y="102" width="70" height="8" fill="${niv == 1 ? "#111" : "#fff"}"/></g>`, "#49606d");
const chrono = (haut, bas, c) => cadre(`<rect x="140" y="110" width="1000" height="500" rx="34" fill="#0d1215" stroke="#54616a" stroke-width="8"/>${T(haut, 640, 235, 54, "#b9c4ca")}${T(bas, 640, 460, 190, c)}`, "#2b3439");
const siege = (dos, ab) => cadre(`<path d="M0 610H1280V720H0Z" fill="#2c353b"/><path d="M820 600 930 210Q942 170 985 180T1015 235L960 600Z" fill="#5b6a74"/><path d="M560 560H960V620H560Q530 590 560 560Z" fill="#5b6a74"/><path d="M60 620V360Q90 300 220 300L290 330V430L200 460V620Z" fill="#3a454c"/>${ab ? `<circle cx="330" cy="370" r="88" fill="#f2f5f6" opacity=".93"/>` + T("AIRBAG", 330, 382, 34, "#c8102e") : ""}<g transform="translate(${dos ? 700 : 760} 545) ${dos ? "" : "scale(-1 1)"}"><path d="M-150-250Q-190-240-178-190L-120 0Q-100 28-60 24L110 10Q150 0 130-30L90-60-40-70-100-240Q-115-262-150-250Z" fill="#d6402f"/><circle cx="-62" cy="-190" r="44" fill="#e9b48e"/><path d="M-95-140-38-150 0-60 90-80 100-50-40-22Z" fill="#3278b8"/></g>`, "#90a3ad");
const pneu = (mm, etat) => cadre(`<path d="M150 720V300Q170 130 330 120H950Q1110 130 1130 300V720Z" fill="#17191b"/>${[0, 1, 2, 3].map(i => `<rect x="${300 + i * 200}" y="120" width="80" height="600" fill="${mm < 2 ? "#26292c" : "#000"}"/>`).join("")}${[200, 330, 460, 590].map(y => `<path d="M165 ${y} 300 ${y - 34}M380 ${y - 10} 500 ${y + 24}M580 ${y} 700 ${y + 24}M780 ${y + 20} 900 ${y - 10}M980 ${y - 20} 1118 ${y + 14}" stroke="${mm < 2 ? "#24272a" : "#000"}" stroke-width="${mm < 2 ? 5 : 11}"/>`).join("")}<rect x="500" y="386" width="80" height="26" fill="#6b7074"/><rect x="900" y="386" width="80" height="26" fill="#6b7074"/><path d="M540 372V230H640" stroke="#ffd400" stroke-width="7" fill="none"/><rect x="640" y="190" width="400" height="80" rx="8" fill="#ffd400"/>${t(etat, 840, 243, 32)}`, "#8997a0");
const conduc = `<path d="M560 520 640 250Q660 215 720 225T780 290L760 520Z" fill="#2f6fa8"/><circle cx="700" cy="160" r="62" fill="#e0a98a"/><path d="M640 150Q640 80 710 84T765 150Q730 120 640 150Z" fill="#3a2a20"/><path d="M650 290 470 380 430 350" stroke="#2f6fa8" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M560 500 420 520 360 640" stroke="#2b3238" stroke-width="66" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const tete = h => cadre(`<path d="M760 600 850 250Q865 190 905 200T940 260L900 600Z" fill="#59666f"/><path d="M480 560H900V640H480Q450 600 480 560Z" fill="#59666f"/><rect x="840" y="${h}" width="66" height="125" rx="24" fill="#6f7e88" transform="rotate(10 870 ${h + 60})"/><path d="M868 ${h + 120} 880 240" stroke="#aab" stroke-width="12"/><circle cx="352" cy="350" r="88" fill="none" stroke="#1b2024" stroke-width="20" transform="translate(140 60) scale(.6 1)"/><g transform="translate(60 0)">${conduc}</g><path d="M560 185H1000" stroke="#ffd400" stroke-width="5" stroke-dasharray="16 12" transform="translate(0 -${185 - 100})"/>`, "#93a6b1");
const EU = (v, sang) => chrono(v, sang, "#ffb020");
const verres = cadre(`<path d="M0 560H1280V720H0Z" fill="#7a5533"/><g stroke="#e6eef2" stroke-width="7" fill="none"><path d="M200 210H350L330 560H220Z"/><path d="M560 190Q545 360 640 380 735 360 720 190ZM640 380V540M580 552H700"/><path d="M980 380H1100L1085 560H995Z"/></g><path d="M207 280H343L327 553H224Z" fill="#e8a920"/><path d="M205 240H346V284H206Z" fill="#fff7e2"/><path d="M561 270Q565 360 640 374 715 360 719 270Z" fill="#8c1230"/><path d="M986 470H1094L1083 553H998Z" fill="#c67a22"/>${T("Bière 25 cl", 275, 640, 36)}${T("Vin 10 cl", 640, 640, 36)}${T("Whisky 3 cl", 1040, 640, 36)}`, "#38261a");
const remorque = cadre(`<path d="M0 540H1280V720H0Z" fill="#4a5157"/><g transform="translate(60 180) scale(27)"><path d="${IC["car-side"]}" transform="translate(-1 -3)" fill="#2b6cb0"/></g><path d="M640 470H760" stroke="#222" stroke-width="16"/><rect x="750" y="260" width="400" height="215" rx="10" fill="#d9dfe3" stroke="#59666f" stroke-width="8"/><circle cx="950" cy="490" r="56" fill="#1a1d20"/><circle cx="950" cy="490" r="24" fill="#9aa4ab"/>${t("PTAC 750 kg", 950, 385, 52)}`, "#a9c3d2");
const conso = cadre(`${[["Coffre de toit", 330, "#c8102e"], ["Galerie vide", 210, "#e07b1a"], ["Rien sur le toit", 60, "#1f8f4e"]].map(([n, w, c], i) => `${T(n, 300, 215 + i * 170, 42)}<rect x="530" y="${165 + i * 170}" width="${w * 1.7}" height="76" rx="6" fill="${c}"/>`).join("")}${T("Surconsommation", 640, 90, 46, "#cfd6da")}`);
const disque = cadre(`<rect x="340" y="40" width="600" height="640" rx="24" fill="${B}"/><rect x="400" y="290" width="480" height="330" rx="12" fill="#fff"/>${T("ZONE BLEUE", 640, 130, 70)}${T("Heure d’arrivée", 640, 220, 46)}${t("10 h 30", 640, 505, 130)}`, "#77858e");
const jauges = cadre(`<rect x="560" y="60" width="50" height="600" rx="20" fill="#c9ced2"/><rect x="560" y="430" width="50" height="230" fill="#6b4a12"/><path d="M540 260H630M540 480H630" stroke="#111" stroke-width="12"/>${T("MAX", 740, 274, 52)}${T("MINI", 740, 498, 52)}<path d="M640 430H880" stroke="#ffd400" stroke-width="6" stroke-dasharray="14 10"/>${T("niveau d’huile", 1040, 442, 38, "#ffd400")}`, "#3b454c");
const defib = cadre(`<rect x="420" y="110" width="440" height="500" rx="40" fill="#0a7a3b"/><path d="M640 480C480 370 480 230 570 220 620 215 640 260 640 270 640 260 660 215 710 220 800 230 800 370 640 480Z" fill="#fff"/><path d="M655 235 600 350H645L620 445 700 320H650Z" fill="#0a7a3b"/>${T("DAE", 640, 575, 74)}`, "#dfe6e2");
const etiquette = cadre(`${[["A", "#0a8a3f", 420], ["B", "#57b031", 500], ["C", "#c5d32e", 580], ["D", "#ffd500", 660], ["E", "#f7a51b", 740], ["F", "#ea6a1f", 820], ["G", "#d8232a", 900]].map(([n, c, w], i) => `<path d="M160 ${80 + i * 80}H${w}L${w + 34} ${113 + i * 80} ${w} ${146 + i * 80}H160Z" fill="${c}"/>${T(n, 200, 128 + i * 80, 44)}`).join("")}${T("g CO₂/km", 1090, 370, 46, "#cfd6da")}`);
const papiers = cadre(`<rect x="120" y="180" width="480" height="300" rx="22" fill="#f1c9d2"/><rect x="155" y="260" width="120" height="150" fill="#b98693"/>${t("PERMIS DE CONDUIRE", 360, 230, 32)}<path d="M310 280H560M310 325H520M310 370H550" stroke="#8b5563" stroke-width="12"/><rect x="680" y="120" width="460" height="500" rx="8" fill="#e9eee9"/>${t("CERTIFICAT", 910, 190, 40)}${t("D’IMMATRICULATION", 910, 236, 40)}<path d="M730 300H1090M730 350H1040M730 400H1090M730 450H980M730 500H1060" stroke="#9aa79c" stroke-width="12"/>`, "#5d6f64");
const crit = cadre([[1, "#7b3f98"], [2, "#f3c300"], [3, "#ee7d11"], [4, "#7d1a2d"], [5, "#6d6e71"]].map(([n, c], i) => `<circle cx="${190 + i * 225}" cy="360" r="98" fill="${c}" stroke="#fff" stroke-width="10"/>${T(n, 190 + i * 225, 410, 140)}`).join("") + T("Vignettes de qualité de l’air", 640, 150, 48), "#3e5a4b");
export const ILLU = {
  tableau: (o) => tableau(o.v, o.vit, o.tr), boite1: () => boite(1, "#ffd400"), boite2: () => boite(2, "#f08a1d"), boite3: () => boite(3, "#d22630"),
  chrono: o => chrono(o.a, o.b, o.c || "#ffb020"), siegeDos: () => siege(1, 1), siegeFace: () => siege(0, 0), pneuUse: () => pneu(1, "Témoin d’usure : 1,6 mm"), pneuNeuf: () => pneu(8, "Témoin d’usure"),
  teteHaut: () => tete(105), verres: () => verres, remorque: () => remorque, conso: () => conso, disque: () => disque, jauge: () => jauges, defib: () => defib, co2: () => etiquette, papiers: () => papiers, critair: () => crit,
  panneaux: o => cadre(o.p.map((k, i) => { const n = o.p.length, w = Math.min(420, 1120 / n); return `<g transform="translate(${640 + (i - (n - 1) / 2) * w - 170 * w / 420} ${360 - 170 * w / 420}) scale(${w / 420 * 1.7})">${dessin(k)}</g>${o.l ? T(o.l[i], 640 + (i - (n - 1) / 2) * w, 680, 44) : ""}`; }).join(""), "#7f9cb0"),
};
export const RV_ = { R: RV, O, V: VV, B: BV };
export const dessinIllu = o => ILLU[o.i](o);
