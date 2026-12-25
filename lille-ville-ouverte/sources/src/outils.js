import * as T from 'three';
export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=c=>new T.Color(c);
export const lim=(v,a,b)=>v<a?a:v>b?b:v,mel=(a,b,t)=>a+(b-a)*t,liss=t=>{t=lim(t,0,1);return t*t*(3-2*t)};
export const angd=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d};
export const alea=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),choix=a=>a[Math.random()*a.length|0];
export function graine(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Constructeur de maillage : fusionne des formes en une seule géométrie colorée
export class Mail{
 constructor(){this.p=[];this.n=[];this.c=[];this.i=[];this.u=[]}
 geo(g,m,col='#fff',e){const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,b=this.p.length/3,v=V(),nm=new T.Matrix3().getNormalMatrix(m||new T.Matrix4()),k=C(col);
  for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);if(m)v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);this.c.push(k.r,k.g,k.b);this.u.push(U?U.getX(i):0,U?U.getY(i):0)}
  const flip=m&&m.determinant()<0;if(g.index)for(let i=0;i<g.index.count;i+=3){const a=b+g.index.getX(i),q=b+g.index.getX(i+1),r=b+g.index.getX(i+2);flip?this.i.push(a,r,q):this.i.push(a,q,r)}else for(let i=0;i<P.count;i+=3)flip?this.i.push(b+i,b+i+2,b+i+1):this.i.push(b+i,b+i+1,b+i+2);return this}
 boite(x,y,z,w,h,d,col,ry=0,rx=0,rz=0){return this.geo(B1,M4(x,y,z,rx,ry,rz,w,h,d),col)}
 cyl(x,y,z,r0,r1,h,col,seg=12,rx=0,ry=0,rz=0){return this.geo(new T.CylinderGeometry(r1,r0,h,seg),M4(x,y,z,rx,ry,rz),col)}
 boule(x,y,z,rx,ry,rz,col,s=12,t=8){return this.geo(new T.SphereGeometry(1,s,t),M4(x,y,z,0,0,0,rx,ry,rz),col)}
 quad(a,b,c,d,col='#fff',uv=[0,0,1,0,1,1,0,1]){const i=this.p.length/3,n=V().subVectors(b,a).cross(V().subVectors(d,a)).normalize(),k=C(col);for(const q of[a,b,c,d]){this.p.push(q.x,q.y,q.z);this.n.push(n.x,n.y,n.z);this.c.push(k.r,k.g,k.b)}this.u.push(...uv);this.i.push(i,i+1,i+2,i,i+2,i+3);return this}
 tri(a,b,c,col='#fff'){const i=this.p.length/3,n=V().subVectors(b,a).cross(V().subVectors(c,a)).normalize(),k=C(col);for(const q of[a,b,c]){this.p.push(q.x,q.y,q.z);this.n.push(n.x,n.y,n.z);this.c.push(k.r,k.g,k.b);this.u.push(q.x,q.y)}this.i.push(i,i+1,i+2);return this}
 fin(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('color',new T.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setIndex(this.i);return g}
}
export const B1=new T.BoxGeometry(1,1,1);
const _q=new T.Quaternion(),_e=new T.Euler();
export const M4=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(V(x,y,z),_q.setFromEuler(_e.set(rx,ry,rz,'YXZ')),V(sx,sy,sz));
export function toile(w,h=w){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]}
// bruit périodique rapide
export function bruitGrille(n,s){const r=graine(s),g=new Float32Array(n*n);for(let i=0;i<n*n;i++)g[i]=r();return(x,y)=>{x=((x%1)+1)%1*n;y=((y%1)+1)%1*n;const i=x|0,j=y|0,u=liss(x-i),v=liss(y-j),a=(i+1)%n,b=(j+1)%n;return mel(mel(g[j%n*n+i%n],g[j%n*n+a],u),mel(g[b*n+i%n],g[b*n+a],u),v)}}
