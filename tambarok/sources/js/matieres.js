// Matières : grain de peau en relief, révélation du monde en cercle, vent dans les plantes
import * as T from 'three';
export const U={rev:{value:999},rc:{value:new T.Vector3()},rcol:{value:new T.Color('#ffb347')},t:{value:0},vent:{value:1}};
const BR=`float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
/** ajoute au matériau : rev (révélation), grain (relief), br (brillance par sommet), vent */
export const F={rv:0};export function habille(m,o={}){if(F.rv&&!o.inv)o={...o,rv:1};const av=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{av?.call(m,s,r);s.uniforms.uRev=U.rev;s.uniforms.uRc=U.rc;s.uniforms.uRcol=U.rcol;s.uniforms.uT=U.t;s.uniforms.uVent=U.vent;s.uniforms.uGr={value:o.grain||0};s.uniforms.uGf={value:o.freq||30};
  s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
uniform float uT,uVent;varying vec3 vMo;${o.grain?'attribute vec3 pose0;varying vec3 vP0;':''}${o.br?'attribute float brille;varying float vBr;':''}`).replace('#include <begin_vertex>',`#include <begin_vertex>
${o.grain?'vP0=pose0;':''}${o.br?'vBr=brille;':''}${o.vent?`{vec4 wq=vec4(0.,0.,0.,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
wq=modelMatrix*wq;float hv=max(0.,position.y)*${(+o.vent).toFixed(3)};float a=sin(uT*1.7+wq.x*.35+wq.z*.28)+.5*sin(uT*3.9+wq.x*1.3+position.x*2.);transformed.x+=a*hv*hv*uVent;transformed.z+=a*.6*hv*hv*uVent;}`:''}`).replace('#include <project_vertex>',`#include <project_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vMo=(modelMatrix*q).xyz;}`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform float uRev,uGr,uGf,uT;uniform vec3 uRc,uRcol;varying vec3 vMo;${o.grain?'varying vec3 vP0;':''}${o.br?'varying float vBr;':''}${BR}`).replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
float eR=0.;${o.inv||o.rv?'{':'if(false){'}float dR=length(vMo-uRc)+(nn(vMo*.9+uT*.2)-.5)*min(7.,uRev*.35+.4);${o.inv?'if(dR<uRev&&uRev>.01)discard;eR=uRev>.01?pow(smoothstep(.45,0.,dR-uRev),2.):0.;':'if(uRev<900.){if(dR>uRev)discard;eR=pow(smoothstep(.55+uRev*.02,0.,uRev-dR),2.);}'}}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
${o.grain?`{vec3 pp=vP0*uGf;float e=.35,a=nn(pp)+.5*nn(pp*2.3);vec3 dg=vec3(nn(pp+vec3(e,0,0))+.5*nn((pp+vec3(e,0,0))*2.3)-a,nn(pp+vec3(0,e,0))+.5*nn((pp+vec3(0,e,0))*2.3)-a,nn(pp+vec3(0,0,e))+.5*nn((pp+vec3(0,0,e))*2.3)-a);float att=clamp(1.-length(vViewPosition)*.05,0.,1.)${o.br?'*(1.-vBr)':''};normal=normalize(normal-dg*uGr*att);}`:''}`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
${o.br?'roughnessFactor=mix(roughnessFactor,.06,vBr);':''}`).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance+=uRcol*eR*1.9;${o.lis?`{float fr=pow(1.-max(0.,dot(normalize(vViewPosition),normal)),3.);totalEmissiveRadiance+=diffuseColor.rgb*fr*${(+o.lis).toFixed(2)};}`:''}`)};
 const k=JSON.stringify(o);m.customProgramCacheKey=()=>'tb'+k;return m}
const C=new Map();const memo=(k,f)=>{if(!C.has(k))C.set(k,f());return C.get(k)};
export const peau=(r=.78)=>memo('peau'+r+F.rv,()=>habille(new T.MeshStandardMaterial({vertexColors:true,roughness:r}),{grain:.55,freq:38,br:1,lis:.35}));
export const email=()=>memo('email'+F.rv,()=>habille(new T.MeshPhysicalMaterial({vertexColors:true,roughness:.28,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),{br:1}));
export const mat=(c,o={},h={})=>habille(new T.MeshStandardMaterial({color:c,roughness:.8,...o}),h);
/** matière de la pièce : se dissout quand le monde apparaît */
export const matP=(c,o={},h={})=>mat(c,o,{...h,inv:1});
/** eau : vagues calculées, reflets du ciel */
export const eau=(c='#1f7f86',o={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:o.r??.07,metalness:0,transparent:true,opacity:o.op??.9,envMapIntensity:o.env??1.5});habille(m,{eau:1,inv:o.inv});const av=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{av(s,r);s.uniforms.uFl={value:new T.Vector2(...(o.flux||[.3,.9]))};s.fragmentShader=s.fragmentShader.replace('uniform float uRev','uniform vec2 uFl;uniform float uRev').replace('#include <normal_fragment_maps>',`{vec2 w=vMo.xz*${(o.f||1).toFixed(2)};vec3 a=vec3(w+uFl*uT,uT*.35),b=vec3(w*2.7-uFl.yx*uT*.7,uT*.6);float e=.18;float h0=nn(a)+.45*nn(b),hx=nn(a+vec3(e,0,0))+.45*nn(b+vec3(e*2.7,0,0)),hy=nn(a+vec3(0,e,0))+.45*nn(b+vec3(0,e*2.7,0));float at=1./(1.+length(vViewPosition)*.05);vec3 nw=normalize(vec3(-(hx-h0)*2.1*at,1.,-(hy-h0)*2.1*at));normal=normalize((viewMatrix*vec4(nw,0.)).xyz);diffuseColor.rgb*=.8+.5*h0;}`)};const k='eau'+JSON.stringify(o);m.customProgramCacheKey=()=>k;return m};
/** lumière pure (lanternes, lave, motifs) */
export const lueur=(c,i=2,inv)=>habille(new T.MeshStandardMaterial({color:'#000',emissive:c,emissiveIntensity:i,roughness:1}),inv?{inv:1}:{});
