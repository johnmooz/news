// Fabrique les pièces 3D d'un objet et les dessine par lots
import {THREE,PI,TAU,M,MAT,FEU,VERRE,BASSIN,finesse,enseigne} from './base.js';
import {CAT,DECO} from './catalogue.js';
import {eauForme} from './modeles.js';
export const DEF=k=>CAT[k]||DECO[k];
export const BULLE=BASSIN.clone();BULLE.color.set('#7fd6e6');BULLE.onBeforeCompile=BASSIN.onBeforeCompile;BULLE.customProgramCacheKey=()=>'bas';
const cache=new Map();
export const pieces=(k,fin=1)=>{const q=k+fin;let p=cache.get(q);if(p)return p;const d=DEF(k);finesse(fin);const m=new M();d.f(m);const g=m.geom();finesse(1);p=[];if(g.s)p.push([g.s,MAT,1]);if(g.f)p.push([g.f,FEU,1]);
  const aj=(g,mat,x=0,y=0,z=0,ry=0)=>{if(ry)g.rotateY(ry);g.translate(x,y,z);p.push([g,mat,0])};
  for(const e of d.eau||[]){if(e.f){aj(eauForme(e.f),BASSIN,0,e.y,0)}else{const c=new THREE.CircleGeometry(e.r,30);c.rotateX(-PI/2);aj(c,e.bulle?BULLE:BASSIN,e.x,e.y,e.z)}}
  for(const[r,x,y,z]of d.verre||[])aj(new THREE.SphereGeometry(r,fin<1?16:36,fin<1?10:22,0,TAU,0,PI*.62),VERRE,x,y+.2,z);
  if(d.verriere){const[w,h,l]=d.verriere,c=new THREE.CylinderGeometry(1,1,w,fin<1?16:36,1,true,0,PI);c.rotateZ(PI/2);c.rotateX(-PI/2);c.scale(1,h,l);let y0=1e9;c.computeBoundingBox();y0=c.boundingBox.min.y;aj(c,VERRE,0,-Math.min(0,y0)*0+.1,0)}
  for(const[x,y,z,w,h,ry]of d.vitre||[])aj(new THREE.PlaneGeometry(w,h),VERRE,x,y,z,ry);
  cache.set(q,p);return p};
// objet seul (vignettes, aperçu de pose)
export const seul=(k,fin=1,mat)=>{const g=new THREE.Group();for(const[a,b,o]of pieces(k,fin)){const q=new THREE.Mesh(a,mat&&b!==FEU?mat:b);q.userData.garde=true;q.castShadow=q.receiveShadow=!!o;g.add(q)}const d=DEF(k);const e=d.ens||d.ensd;if(e&&!mat){const q=enseigne(e[0],e[1],e[2],e[6]);q.position.set(e[3],e[4],e[5]);g.add(q)}return g};
// lots : un InstancedMesh par pièce et par finesse, près ou loin de la vue
const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),P=new THREE.Vector3(),S=new THREE.Vector3();
export class Lots{
  constructor(sc,ombre=true){this.sc=sc;this.t=new Map();this.ver=0;this.ombre=ombre;this.g=new THREE.Group();sc.add(this.g)}
  // liste : [{k,x,y,z,a,s,sy}]
  liste(l){this.par=new Map();for(const o of l){let t=this.par.get(o.k);if(!t)this.par.set(o.k,t=[]);if(!o.mat)o.mat=new THREE.Matrix4();o.mat.compose(P.set(o.x,o.y,o.z),Q.setFromEuler(E.set(0,o.a||0,0)),S.set(o.s||1,(o.s||1)*(o.sy??1),o.s||1));t.push(o)}for(const[k,t]of this.t)if(!this.par.has(k))for(const q of t.m)for(const r of q)r.count=0;this.vx=1e9}
  lot(k,n){let t=this.t.get(k);if(t&&t.n>=n)return t;if(t)for(const q of t.m)for(const r of q){this.g.remove(r);r.dispose()}n=Math.max(4,Math.ceil(n*1.5));t={n,m:[1,.5].map(f=>pieces(k,f).map(([g,mat,o])=>{const q=new THREE.InstancedMesh(g,mat,n);q.castShadow=!!o&&this.ombre;q.receiveShadow=true;q.count=0;q.frustumCulled=false;q.renderOrder=o?0:2;this.g.add(q);return q}))};this.t.set(k,t);return t}
  maj(x,y,z,dist=60,force){if(!this.par)return;if(!force&&Math.abs(x-this.vx)+Math.abs(y-this.vy)+Math.abs(z-this.vz)<5)return;this.vx=x;this.vy=y;this.vz=z;const d2=dist*dist;for(const[k,l]of this.par){const t=this.lot(k,l.length),c=[0,0];for(const o of l){const f=(o.x-x)**2+(o.y-y)**2*.6+(o.z-z)**2<d2?0:1,i=c[f]++;for(const q of t.m[f])q.setMatrixAt(i,o.mat)}for(const f of[0,1])for(const q of t.m[f]){q.count=c[f];q.instanceMatrix.needsUpdate=true}}}
  libere(){this.sc.remove(this.g);for(const t of this.t.values())for(const q of t.m)for(const r of q)r.dispose();this.t.clear()}
}
