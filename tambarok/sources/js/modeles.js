// Chargement des sculptures (modeles.bin) : géométries partagées, squelettes, animations
import * as T from 'three';
export const G={};const OS={};
export async function charge(u,f){const r=await fetch(u);if(!r.ok&&r.status)throw Error('modèles '+r.status);const b=await r.arrayBuffer();const n=new DataView(b).getUint32(0,true),L=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n;
 for(const m of L){const g=new T.BufferGeometry(),q=new Uint16Array(b,o+m.o[0],m.nv*3),p=new Float32Array(m.nv*3);for(let i=0;i<m.nv*3;i++)p[i]=m.mn[i%3]+q[i]/65535*(m.mx[i%3]-m.mn[i%3]);
  const c=new Uint8Array(b,o+m.o[2],m.nv*4),c3=new Float32Array(m.nv*3),gl=new Uint8Array(m.nv);for(let i=0;i<m.nv;i++){for(let a=0;a<3;a++){const v=c[i*4+a]/255;c3[i*3+a]=v<=.04045?v/12.92:((v+.055)/1.055)**2.4}gl[i]=c[i*4+3]}
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(b,o+m.o[1],m.nv*3),3,true));g.setAttribute('color',new T.BufferAttribute(c3,3));g.setAttribute('brille',new T.BufferAttribute(gl,1,true));g.setAttribute('pose0',g.attributes.position);
  g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(b,o+m.o[3],m.nv*4),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(b,o+m.o[4],m.nv*4),4,true));
  g.setIndex(new T.BufferAttribute(m.l?new Uint32Array(b,o+m.o[5],m.ni):new Uint16Array(b,o+m.o[5],m.ni),1));g.computeBoundingSphere();g.boundingSphere.radius*=1.3;G[m.n]=g;OS[m.n]=m.os}f?.()}
/** Animal articulé : .o[nom] = os, avec position de repos dans .p0 */
export function bete(n,mat){const o={},L=OS[n].map(b=>{const k=new T.Bone();o[b.n]=k;const q=b.par?OS[n].find(x=>x.n===b.par).pos:[0,0,0];k.position.set(b.pos[0]-q[0],b.pos[1]-q[1],b.pos[2]-q[2]);k.p0=k.position.clone();if(b.par)o[b.par].add(k);return k});const m=new T.SkinnedMesh(G[n],mat);m.add(L[0]);m.bind(new T.Skeleton(L));m.castShadow=true;m.frustumCulled=false;m.o=o;m.esp=n;return m}
