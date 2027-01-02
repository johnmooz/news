// Matières PBR : couleur, relief et rugosité photographiés, pluie, flaques et reflets au sol.
import * as T from 'three';
import { toile } from './outils.js';
export const G = { t: { value: 0 }, pluie: { value: 1 }, refl: { value: null }, mRefl: { value: new T.Matrix4() }, kRefl: { value: 1 }, det: { value: null }, eclair: { value: 0 }, aniso: 8 };
const L = new T.TextureLoader(), TX = {}; let att = [];
export const charge = () => { const a = att; att = []; return Promise.all(a); };
export function image(u, srgb = true, rep = true) { if (TX[u]) return TX[u]; let ok; att.push(new Promise(r => ok = r)); const t = TX[u] = L.load(u, ok, undefined, () => { console.warn('image absente', u); ok(); }); if (srgb) t.colorSpace = T.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = G.aniso; return t; }
// id : [texture, taille d'un carreau en mètres, teinte, rugosité, métal, force du relief, sol]
export const CAT = {
  asphalte: ['asphalt_02', 4, '#8c8f94', 1, 0, 1.1, 1], trottoir: ['concrete_tiles_02', 1.9, '#b3b5b6', 1, 0, 1, 1], bordure: ['concrete_wall_008', 2, '#a9a79f', .9, 0, 1, 1], paves: ['cobblestone_floor_08', 2.6, '#a8abb0', .9, 0, 1.3, 1], pavesM: ['cobblestone_floor_04', 2.6, '#a3a69a', 1, 0, 1.3, 1], terre: ['sol_foret', 2.6, '#a89e92', 1, 0, 1.2, 1], herbe: ['leafy_grass', 2.6, '#76805a', 1, 0, 1, 1], gravier: ['ballast', 1.1, '#9c9a94', 1, 0, 1, 1], dalle: ['large_grey_tiles', 2.4, '#a7abb0', .7, 0, 1, 1], betonSol: ['concrete_floor_worn_001', 3, '#b9b5ac', .8, 0, 1, 1],
  brique: ['red_brick_03', 2, '#c9b8b0'], brique2: ['factory_brick', 2.2, '#b9aaa0'], pierre: ['sandstone_blocks_05', 2.6, '#b5b0a4', 1, 0, 1.2], pierreL: ['marble_01', 2.8, '#a9a293', 1, 0, 1], moellon: ['stone_wall', 2.4, '#a29f98', 1, 0, 1.2], enduit: ['plastered_wall', 3, '#b6ac9a'], enduitG: ['grey_plaster', 3, '#b9b9b2'], enduitS: ['white_plaster_02', 3, '#c9c2b2'], beton: ['concrete_wall_008', 3, '#a8a8a2'], ardoise: ['roof_slates_02', 2.4, '#5d646e', .8], tuiles: ['clay_roof_tiles_02', 2, '#8a6456'],
  bois: ['dark_wood', 1.6, '#8c7f74', .9], planches: ['brown_planks_03', 1.6, '#b5a898'], planchesB: ['weathered_brown_planks', 2, '#a8978a'], volet: ['wood_shutter', 1.2, '#8f9a92'], voletR: ['wood_shutter', 1.2, '#96685c'], voletB: ['wood_shutter', 1.2, '#6d7f92'], parquet: ['herringbone_parquet', 1.8, '#9c8a74', .8, 0, 1, 1], caisse: ['plywood', 1.4, '#c2ab8c'], noyer: ['walnut_veneer', 1.6, '#93735c', .6], table: ['wood_table_worn', 1.2, '#b5aaa0', .8],
  tole: ['corrugated_iron_02', 2.2, '#aab2b8', .7, .5], rouille: ['rusty_metal_02', 2, '#8c7c70', 1, .4], fer: ['metal_plate_02', 1.4, '#3c4046', .55, .8, .6], ferN: ['white_stucco', 1, '#17181b', .42, .6, .4], acier: ['metal_plate_02', 1.6, '#8d949a', .5, .9, .5], vert: ['green_metal_rust', 1.6, '#9aa89c', .7, .3], conteneur: ['box_profile_metal_sheet', 2.4, '#b98f84', .7, .3],
  blanc: ['white_stucco', 2, '#c9c9c4', .7], noir: ['white_stucco', 2, '#1c1d20', .5], rouge: ['white_stucco', 2, '#7c1c17', .42, .1], jaune: ['white_stucco', 2, '#b8862a', .5], creme: ['white_stucco', 2, '#c7b996', .7], bleu: ['white_stucco', 2, '#1f3a5f', .5], vertF: ['white_stucco', 2, '#1f3b30', .42, .1], caoutchouc: ['white_stucco', .5, '#131315', .9], tissu: ['dirty_carpet', .6, '#4c4a52'], tissuR: ['dirty_carpet', .6, '#5d1f22'], toile: ['hessian_230', .6, '#97907c'], papier: ['papier_damas', 1.1, '#8a6a5c'], carrelage: ['long_white_tiles', 1.6, '#c2c2ba', .5], damier: ['floor_tiles_06', 2.4, '#a8a49c', .6, 0, 1, 1], tombe: ['grey_plaster', 1.6, '#8b8f8a'], ecorce: ['bark_brown_02', 1.1, '#7a736c', 1, 0, 1.3],
  miroir: ['white_stucco', 4, '#aab4bc', .05, .95, 0], laiton: ['white_stucco', 1, '#a8803a', .3, 1, .2] };
// éclairantes : couleur, force
const LUM = { lampe: ['#ffd9a0', 9], neonR: ['#ff2a1c', 7], neonV: ['#2cff74', 6], neonB: ['#58b4ff', 6], feuR: ['#ff1a0c', 6], ampoule: ['#ffe2b4', 6], ecran: ['#7fd0ff', 1.6], braise: ['#ff6a1c', 3] };
const cache = new Map();
/* branche la rugosité, le relief, la pluie et les reflets sur un MeshStandardMaterial */
export function brancher(m, o = {}) {
  const sol = !!o.sol, dehors = o.dehors !== false; m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT: G.t, uPl: G.pluie, tRe: G.refl, uMR: G.mRefl, uKR: G.kRefl, tDet: G.det, uEc: G.eclair }, o.u || {});
    if (o.vert) s.vertexShader = o.vert(s.vertexShader);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform float uT,uPl,uKR,uEc; uniform sampler2D tDet,tRe; uniform mat4 uMR; ${o.decl || ''}`)
      .replace('#include <map_fragment>', `#include <map_fragment>
vec3 vOe=(vec4(vViewPosition,0.)*viewMatrix).xyz, wP=cameraPosition-vOe; float dOe=length(vOe); vec3 nPl=normalize(cross(dFdx(wP),dFdy(wP))); float eau=0.,humide=0.;
#ifdef DEHORS
{ vec3 a=abs(nPl); vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy; vec4 gr=texture2D(tDet,q*.071),gg=texture2D(tDet,q*.33+.4); diffuseColor.rgb*=.80+.42*gr.b*(.6+.8*gg.b); humide=uPl;
if(a.y<.5){ float co=texture2D(tDet,vec2(q.x*.9,q.y*.045+.1)).b; diffuseColor.rgb*=1.-.38*smoothstep(.45,.75,co)*uPl; diffuseColor.rgb*=.62+.38*smoothstep(.0,1.1,wP.y); }
else { diffuseColor.rgb*=1.-.35*uPl; }
}
#endif
#ifdef SOL
{ float f=texture2D(tDet,wP.xz*.031).b*.65+texture2D(tDet,wP.zx*.11+.37).b*.35; eau=uPl*smoothstep(.49,.56,f)*smoothstep(.6,.95,nPl.y); diffuseColor.rgb*=1.-.45*eau; }
#endif
${o.couleur || ''}`)
      .replace('float roughnessFactor = roughness;', '').replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness*${m.normalMap ? 'texture2D(normalMap,vNormalMapUv).b' : '1.'}; roughnessFactor=mix(roughnessFactor,roughnessFactor*.48+.08,humide); roughnessFactor=clamp(mix(roughnessFactor,.05,eau),.045,1.); ${o.rugo || ''}`)
      .replace('#include <normal_fragment_maps>', m.normalMap ? `{ vec3 mN; mN.xy=(texture2D(normalMap,vNormalMapUv).xy*2.-1.)*normalScale*(1.-.93*eau);
#ifdef SOL
if(eau>.2&&dOe<16.){ vec2 rp=wP.xz*2.6,ce=floor(rp); vec2 on=vec2(0.); for(int i=0;i<2;i++){ vec2 h=fract(sin(vec2(dot(ce+float(i)*7.3,vec2(127.1,311.7)),dot(ce+float(i)*3.1,vec2(269.5,183.3))))*43758.5); float te=fract(uT*1.3+h.x); vec2 d=fract(rp)-.5-(h-.5)*.5; float r=length(d); on+=normalize(d+1e-4)*sin((r-te*.5)*46.)*smoothstep(.07,.0,abs(r-te*.5))*(1.-te); } mN.xy+=on*.22*eau*smoothstep(16.,6.,dOe); }
#endif
mN.z=sqrt(max(.04,1.-dot(mN.xy,mN.xy))); normal=normalize(tbn*mN); }` : '#include <normal_fragment_maps>')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${o.emis || ''}`)
      .replace('#include <opaque_fragment>', `
#ifdef SOL
{ vec3 nW=inverseTransformDirection(normal,viewMatrix),vd=vOe/dOe; vec4 pr=uMR*vec4(wP.x,0.,wP.z,1.); vec2 uv=pr.xy/pr.w+nW.xz*vec2(.16,.05); float nv=max(dot(nW,vd),0.),ro=roughnessFactor,F=.02+.98*pow(1.-nv,5.); F*=mix(1.,.55,smoothstep(.05,.5,ro)); float l=ro*9.; vec3 r=textureLod(tRe,uv,l).rgb; if(ro>.1){ r=r*.4+(textureLod(tRe,uv+vec2(0.,.02+ro*.06),l).rgb+textureLod(tRe,uv-vec2(0.,.01+ro*.03),l).rgb)*.3; }
outgoingLight+=min(r,vec3(20.))*F*uKR*mix(smoothstep(.75,.2,ro),1.,eau)*1.25; }
#endif
${o.fin || ''}
#include <opaque_fragment>`);
  };
  m.defines = { ...m.defines, ...(sol ? { SOL: 1 } : {}), ...(dehors ? { DEHORS: 1 } : {}) }; m.customProgramCacheKey = () => 'sv' + sol + dehors + !!m.normalMap + (o.cle || ''); return m;
}
export function matiere(id) { // « !id » : à l'intérieur, sans pluie
  if (cache.has(id)) return cache.get(id); const ded = id[0] === '!', k = ded ? id.slice(1) : id; let m;
  if (LUM[k]) m = new T.MeshBasicMaterial({ color: new T.Color(LUM[k][0]).multiplyScalar(LUM[k][1]) });
  else if (k === 'vitre') m = new T.MeshStandardMaterial({ color: '#0a0f14', roughness: .07, metalness: .25, envMapIntensity: 2.2 });
  else if (k === 'verre') m = new T.MeshStandardMaterial({ color: '#9fb4bc', roughness: .05, metalness: 0, transparent: true, opacity: .16, envMapIntensity: 2, depthWrite: false, side: T.DoubleSide });
  else if (k[0] === '@') m = brancher(new T.MeshStandardMaterial({ map: dessin(k), alphaTest: .4, side: T.DoubleSide, roughness: .8, color: '#ffffff' }), { dehors: false });
  else { const c = CAT[k]; if (!c) throw Error('matière inconnue ' + id); m = brancher(new T.MeshStandardMaterial({ map: image(`tex/${c[0]}_c.webp`), normalMap: image(`tex/${c[0]}_n.webp`, false), color: new T.Color(c[2]).multiplyScalar(1.5), vertexColors: true, roughness: c[3] ?? 1, metalness: c[4] ?? 0, normalScale: new T.Vector2(c[5] ?? 1, c[5] ?? 1) }), { sol: c[6] && !ded, dehors: !ded }); }
  m.userData.id = id; cache.set(id, m); return m;
}
export const echelle = id => { const c = CAT[id.replace('!', '')]; return c ? 1 / c[1] : 1; };
// dessins à la volée : enseignes, affiches, rideaux, feuillages
const peints = {}; export const peindre = (n, t) => { peints[n] = t; };
function dessin(n) { if (peints[n]) return peints[n]; const f = DESSINS[n]; if (!f) throw Error('dessin ' + n); const [c, q] = toile(512); f(q); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return peints[n] = t; }
const al = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const DESSINS = {
  '@feuille'(q) { const r = al(5); for (let i = 0; i < 7; i++) { q.save(); q.translate(90 + (i % 3) * 165, 90 + (i / 3 | 0) * 165); q.rotate(r() * 6); q.fillStyle = `hsl(${18 + r() * 26},${40 + r() * 22}%,${16 + r() * 14}%)`; q.beginPath(); q.moveTo(0, -66); for (let k = 0; k < 10; k++) { const a = -1.57 + k * .628 + .3, d = k % 2 ? 62 : 34; q.lineTo(Math.cos(a) * d, Math.sin(a) * d); } q.fill(); q.strokeStyle = 'rgba(0,0,0,.4)'; q.lineWidth = 3; q.beginPath(); q.moveTo(0, -60); q.lineTo(0, 70); q.stroke(); q.restore(); } },
  '@brin'(q) { const r = al(9); for (let i = 0; i < 70; i++) { const x = 30 + r() * 452, h = 160 + r() * 330, d = (r() - .5) * 190; q.fillStyle = `hsl(${62 + r() * 36},${20 + r() * 18}%,${12 + r() * 15}%)`; q.beginPath(); q.moveTo(x - 6, 512); q.quadraticCurveTo(x + d * .25, 512 - h * .6, x + d, 512 - h); q.quadraticCurveTo(x + d * .3 + 5, 512 - h * .55, x + 7, 512); q.fill(); } },
  '@lierre'(q) { const r = al(3); for (let i = 0; i < 240; i++) { const x = r() * 512, y = r() * 512, s = 12 + r() * 20; if (Math.hypot(x - 256, y - 256) > 250) continue; q.save(); q.translate(x, y); q.rotate(r() * 6); q.fillStyle = `hsl(${88 + r() * 30},${26 + r() * 16}%,${9 + r() * 13}%)`; q.beginPath(); q.moveTo(0, -s); q.quadraticCurveTo(s, -s * .7, s * .8, 0); q.quadraticCurveTo(s * .4, s, 0, s * 1.1); q.quadraticCurveTo(-s * .4, s, -s * .8, 0); q.quadraticCurveTo(-s, -s * .7, 0, -s); q.fill(); q.restore(); } },
  '@papier'(q) { const r = al(8); q.fillStyle = '#b9b3a2'; q.beginPath(); q.moveTo(40, 30); for (let i = 1; i < 12; i++) q.lineTo(40 + i * 36, 22 + r() * 22); for (let i = 0; i < 12; i++) q.lineTo(462 + r() * 20, 30 + i * 40); for (let i = 12; i > 0; i--) q.lineTo(30 + i * 36, 470 + r() * 24); q.fill(); q.fillStyle = '#26241f'; q.font = '900 54px Georgia'; q.fillText('LA DÉPÊCHE', 76, 104); q.font = 'bold 34px Georgia'; q.fillText('QUARANTAINE', 76, 162); for (let y = 190; y < 450; y += 14) { q.fillStyle = 'rgba(40,38,34,.65)'; q.fillRect(74, y, 170 - r() * 40, 5); q.fillRect(270, y, 170 - r() * 40, 5); } q.fillStyle = 'rgba(90,70,40,.25)'; for (let i = 0; i < 9; i++) { q.beginPath(); q.arc(r() * 512, r() * 512, 20 + r() * 60, 0, 7); q.fill(); } },
  '@avis'(q) { q.fillStyle = '#c9bd9c'; q.fillRect(70, 16, 372, 480); q.fillStyle = '#7e130f'; q.fillRect(70, 16, 372, 92); q.fillStyle = '#efe6cf'; q.font = '900 54px Arial'; q.textAlign = 'center'; q.fillText('DANGER', 256, 82); q.fillStyle = '#1e1b17'; q.font = 'bold 33px Arial'; ['COUVRE-FEU TOTAL', 'RESTEZ CHEZ VOUS', 'N’OUVREZ', 'À PERSONNE'].forEach((t, i) => q.fillText(t, 256, 166 + i * 48)); q.font = '24px Arial'; q.fillText('Mairie de Sombreval', 256, 400); q.fillStyle = 'rgba(70,40,20,.28)'; q.fillRect(70, 300, 372, 60); },
};
