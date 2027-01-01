// Sculpteur : formes lisses (distance signée) → maillage, couleurs, occlusion et articulations
import fs from 'fs';
const H=(x,y,z)=>{let n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)};
export const bruit=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let f=x-i,g=y-j,h=z-k;f=f*f*(3-2*f);g=g*g*(3-2*g);h=h*h*(3-2*h);const L=(a,b,t)=>a+(b-a)*t;
 return L(L(L(H(i,j,k),H(i+1,j,k),f),L(H(i,j+1,k),H(i+1,j+1,k),f),g),L(L(H(i,j,k+1),H(i+1,j,k+1),f),L(H(i,j+1,k+1),H(i+1,j+1,k+1),f),g),h)*2-1};
const hex=c=>[parseInt(c.slice(1,3),16)/255,parseInt(c.slice(3,5),16)/255,parseInt(c.slice(5,7),16)/255];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],len=a=>Math.hypot(a[0],a[1],a[2]);
const rotM=([x,y,z])=>{const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z);return[[cy*cz,-cy*sz,sy],[cx*sz+cz*sx*sy,cx*cz-sx*sy*sz,-cy*sx],[sx*sz-cx*cz*sy,cz*sx+cx*sy*sz,cx*cy]]};
export class Forme{constructor(n,o={}){this.n=n;this.p=[];this.os=[];this.yeux=[];this.o={res:80,k:.06,...o}}
 // os : nom, parent, position
 b(n,par,pos){this.os.push({n,par,pos});return this}
 add(q){this.p.push(q);return this}
 // capsule conique
 c(b,a,z,ra,rb,col,k,o={}){return this.add({t:'c',b,a,z,ra,rb:rb??ra,col:hex(col),k:k??this.o.k,...o})}
 e(b,c,r,col,k,o={}){if(typeof r==='number')r=[r,r,r];const q={t:'e',b,c,r,col:hex(col),k:k??this.o.k,...o};if(o.rot)q.M=rotM(o.rot);return this.add(q)}
 // des deux côtés
 m(f){const n=this.p.length,y=this.yeux.length;f(this);const L=this.p.slice(n);for(const q of L){const r={...q,b:q.b.replace(/G$/,'D')};if(q.a){r.a=[-q.a[0],q.a[1],q.a[2]];r.z=[-q.z[0],q.z[1],q.z[2]]}else{r.c=[-q.c[0],q.c[1],q.c[2]];if(q.rot){r.rot=[q.rot[0],-q.rot[1],-q.rot[2]];r.M=rotM(r.rot)}}this.p.push(r)}for(const q of this.yeux.slice(y))this.yeux.push({...q,b:q.b.replace(/G$/,'D'),c:[-q.c[0],q.c[1],q.c[2]],d:[-q.d[0],q.d[1],q.d[2]]});return this}
 oeil(b,c,r,iris,d=[1,.1,.4],o={}){this.yeux.push({b,c,r,iris:hex(iris),d,...o});return this}
 dp(q,p){if(q.t==='c'){const ba=sub(q.z,q.a),l2=dot(ba,ba),rr=q.ra-q.rb,a2=l2-rr*rr,il=1/l2,pa=sub(p,q.a),y=dot(pa,ba),z=y-l2,w=[pa[0]*l2-ba[0]*y,pa[1]*l2-ba[1]*y,pa[2]*l2-ba[2]*y],x2=dot(w,w),y2=y*y*l2,z2=z*z*l2,k=Math.sign(rr)*rr*rr*x2;if(Math.sign(z)*a2*z2>k)return Math.sqrt(x2+z2)*il-q.rb;if(Math.sign(y)*a2*y2<k)return Math.sqrt(x2+y2)*il-q.ra;return(Math.sqrt(Math.max(0,x2*a2*il))+y*rr)*il-q.ra}
  let d=sub(p,q.c);if(q.M){const M=q.M;d=[M[0][0]*d[0]+M[1][0]*d[1]+M[2][0]*d[2],M[0][1]*d[0]+M[1][1]*d[1]+M[2][1]*d[2],M[0][2]*d[0]+M[1][2]*d[1]+M[2][2]*d[2]]}
  if(q.box){const a=[Math.abs(d[0])-q.r[0],Math.abs(d[1])-q.r[1],Math.abs(d[2])-q.r[2]];return Math.hypot(Math.max(a[0],0),Math.max(a[1],0),Math.max(a[2],0))+Math.min(Math.max(...a),0)-q.box}
  const k0=Math.hypot(d[0]/q.r[0],d[1]/q.r[1],d[2]/q.r[2]),k1=Math.hypot(d[0]/q.r[0]**2,d[1]/q.r[1]**2,d[2]/q.r[2]**2);return k1<1e-9?-Math.min(...q.r):k0*(k0-1)/k1}
 f(p,full){let d=1e9,col=null;const w=full?{}:0;for(const q of this.p){const e=this.dp(q,p);if(q.moins){const h=Math.max(q.k-Math.abs(d+e),0)/q.k;if(full&&-e>d-q.k*.5&&q.col)col=mix(col,q.col,Math.min(1,Math.max(0,.5+.5*(-e-d)/(q.k*.5))));d=Math.max(d,-e)+h*h*q.k*.25;continue}
   if(full){const t=Math.min(1,Math.max(0,.5+.5*(d-e)/(q.ck??q.k)));col=col?mix(col,q.col,t):q.col.slice();w[q.b]=Math.min(w[q.b]??1e9,e)}
   const h=Math.max(q.k-Math.abs(d-e),0)/q.k;d=Math.min(d,e)-h*h*q.k*.25}
  if(this.o.grain)d+=this.o.grain(p,bruit);return full?{d,col,w}:d}
 maille(){this.p=[...this.p.filter(q=>!q.tard),...this.p.filter(q=>q.tard)];const P=this.p,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of P){if(q.moins)continue;const pts=q.a?[[q.a,q.ra],[q.z,q.rb]]:[[q.c,Math.max(...q.r)+(q.box||0)]];for(const[c,r]of pts)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],c[i]-r);hi[i]=Math.max(hi[i],c[i]+r)}}
  const ext=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]),s=ext/this.o.res;for(let i=0;i<3;i++){lo[i]-=s*2.5;hi[i]+=s*2.5}const N=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[nx,ny,nz]=N,V=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)V[id(i,j,k)]=this.f([lo[0]+i*s,lo[1]+j*s,lo[2]+k*s]);
  const vi=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[];const co=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=co.map(c=>V[id(i+c[0],j+c[1],k+c[2])]);let n=0,x=0,y=0,z=0;for(const[a,b]of ed){if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);x+=co[a][0]+(co[b][0]-co[a][0])*t;y+=co[a][1]+(co[b][1]-co[a][1])*t;z+=co[a][2]+(co[b][2]-co[a][2])*t;n++}if(n){vi[id(i,j,k)]=pos.length;pos.push([lo[0]+(i+x/n)*s,lo[1]+(j+y/n)*s,lo[2]+(k+z/n)*s])}}
  const Q=(a,b,c,d,r)=>{if(a<0||b<0||c<0||d<0)return;r?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=V[id(i,j,k)]<0;if(a!==V[id(i+1,j,k)]<0)Q(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],a);if(a!==V[id(i,j+1,k)]<0)Q(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],a);if(a!==V[id(i,j,k+1)]<0)Q(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],a)}
  // finition : recaler sur la surface, normales, couleurs, occlusion, os
  const B=this.os.length?this.os:[{n:'r',par:null,pos:[0,0,0]}],bi=n=>Math.max(0,B.findIndex(b=>b.n===n)),nor=[],cl=[],gl=[],si=[],sw=[];const e=s*.35,G=p=>{const g=[0,1,2].map(i=>{const a=p.slice(),b=p.slice();a[i]+=e;b[i]-=e;return this.f(a)-this.f(b)}),l=len(g)||1;return g.map(v=>v/l)};
  pos.forEach((p,i)=>{for(let q=0;q<2;q++){const d=this.f(p),g=G(p);for(let a=0;a<3;a++)p[a]-=g[a]*d*.8}const g=G(p);nor.push(g);const r=this.f(p,1);let ao=0;for(const[h,w]of[[.012,1],[.035,1],[.09,1]]){const u=h*ext;ao+=w*Math.max(0,(u-this.f([p[0]+g[0]*u,p[1]+g[1]*u,p[2]+g[2]*u]))/u)}ao=Math.max(.32,1-ao*.4);let c=this.o.teinte?this.o.teinte(p,r.col,g,bruit):r.col;cl.push(c.map(v=>v*ao));gl.push(this.o.brille?this.o.brille(p,c):0);
   const W=Object.entries(r.w).map(([n,d])=>[bi(n),Math.exp(-Math.max(0,d-r.d)/(this.o.sk??ext*.018))]).sort((a,b)=>b[1]-a[1]).slice(0,3);const t=W.reduce((a,w)=>a+w[1],0);while(W.length<4)W.push([0,0]);si.push(W.map(w=>w[0]));sw.push(W.map(w=>w[1]/t))});
  for(const y of this.yeux){const nu=14,nv=10,o=pos.length,d=y.d.map(v=>v/len(y.d));let u=[d[1]*0-d[2]*1,0,d[0]];u=[d[2],0,-d[0]];const lu=Math.hypot(...u)||1;u=u.map(v=>v/lu);const w=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const th=(j/nv)**1.15*Math.PI,ph=i/nu*Math.PI*2,ct=Math.cos(th),st=Math.sin(th),n=[0,1,2].map(a=>d[a]*ct+(u[a]*Math.cos(ph)+w[a]*Math.sin(ph))*st);pos.push(n.map((v,a)=>y.c[a]+v*y.r));nor.push(n);const g=th/Math.PI,iris=y.irisT??.27,pu=y.pup??.15;cl.push(g<pu?[.02,.02,.03]:g<iris?y.iris.map(v=>v*(.55+.8*(g-pu)/(iris-pu))):g<iris+.02?[.05,.04,.03]:y.blanc?hex(y.blanc):[.93,.91,.86]);gl.push(1);si.push([bi(y.b),0,0,0]);sw.push([1,0,0,0])}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+nu+1;idx.push(a,b,a+1,a+1,b,b+1)}}
  const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const p of pos)for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],p[i]);mx[i]=Math.max(mx[i],p[i])}
  const n=pos.length,A=new Uint16Array(n*3),Nn=new Int8Array(n*3),C=new Uint8Array(n*4),S=new Uint8Array(n*4),Wt=new Uint8Array(n*4);for(let i=0;i<n;i++){for(let a=0;a<3;a++){A[i*3+a]=Math.round((pos[i][a]-mn[a])/(mx[a]-mn[a]||1)*65535);Nn[i*3+a]=Math.round(nor[i][a]*127);C[i*4+a]=Math.max(0,Math.min(255,Math.round(cl[i][a]*255)))}C[i*4+3]=Math.round(gl[i]*255);for(let a=0;a<4;a++){S[i*4+a]=si[i][a];Wt[i*4+a]=Math.round(sw[i][a]*255)}}
  return{n:this.n,mn,mx,nv:n,ni:idx.length,os:B,A,N:Nn,C,S,W:Wt,I:n>65535?new Uint32Array(idx):new Uint16Array(idx)}}}
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
export const mixe=mix,coul=hex;
export const ecrire=(L,out)=>{const parts=[];let off=0;const add=b=>{const u=Buffer.from(b.buffer,b.byteOffset,b.byteLength);const pad=(4-u.length%4)%4,o=off;parts.push(u,Buffer.alloc(pad));off+=u.length+pad;return o};const T=L.map(m=>({n:m.n,mn:m.mn,mx:m.mx,nv:m.nv,ni:m.ni,os:m.os,l:m.I.BYTES_PER_ELEMENT===4?1:0,o:[add(m.A),add(m.N),add(m.C),add(m.S),add(m.W),add(m.I)]}));let j=Buffer.from(JSON.stringify(T));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const h=Buffer.alloc(4);h.writeUInt32LE(j.length);fs.writeFileSync(out,Buffer.concat([h,j,...parts]));return fs.statSync(out).size};
