// Chargement de la ville : grilles de hauteur, collisions, graphe des rues
import{lim,mel}from'./outils.js';
export let D,TY,T1,T2,RL,W,H,X0,Y0,blob;let RW,RH,RP;
export async function charger(){
 let b;{const r=await fetch('ville.bin');if(!r.ok)throw new Error('le plan de la ville ne se télécharge pas');const n=+r.headers.get('content-length')||0,cp=r.headers.get('content-encoding');if(!r.body||!n||cp||!window.__tele)b=new Uint8Array(await r.arrayBuffer());else{b=new Uint8Array(n);let k=0;const l=r.body.getReader();for(;;){const{done,value}=await l.read();if(done)break;if(k+value.length>b.length){const c=new Uint8Array((k+value.length)*1.3|0);c.set(b);b=c}b.set(value,k);k+=value.length;window.__tele(k,Math.max(n,k))}b=b.subarray(0,k)}}
 if(b[0]===0x1f&&b[1]===0x8b)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const n=new DataView(b.buffer,b.byteOffset).getUint32(0,true);D=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));blob=b.buffer.slice(b.byteOffset+4+n,b.byteOffset+b.length);
 const[o,w,h]=D.grille;W=w;H=h;TY=new Uint8Array(blob,o,w*h);T1=creux(D.top[0]);T2=creux(D.top[1]);[X0,Y0]=D.ext;
 const[ro,rw,rh,rp]=D.rel;RW=rw;RH=rh;RP=rp;RL=Float32Array.from(new Int16Array(blob.slice(ro,ro+rw*rh*2)),v=>v/100);
 graphe();segments();return D}
// relief IGN : grille de 10 m, deux triangles par case (les sols sont découpés sur les mêmes triangles)
export function relief(x,y){if(x>PX-200)return 0;let u=(x-X0)/RP,v=(y-Y0)/RP;u=u<0?0:u>RW-1.0001?RW-1.0001:u;v=v<0?0:v>RH-1.0001?RH-1.0001:v;const i=u|0,j=v|0,fx=u-i,fy=v-j,o=j*RW+i,a=RL[o],d=RL[o+RW+1];return fx>=fy?a+(RL[o+1]-a)*fx+(d-RL[o+1])*fy:a+(RL[o+RW]-a)*fy+(d-RL[o+RW])*fx}
// tabliers de ponts : blocs de 64 x 64 m, seulement là où il y a un pont
function creux(t){if(typeof t==='number'){const a=new Uint16Array(blob.slice(t,t+W*H*2));return k=>a[k]}const m=new Map();for(const k in t)m.set(+k,new Uint16Array(blob,t[k],4096));return k=>{const j=k/W|0,i=k-j*W,b=m.get((j>>6)*256+(i>>6));return b?b[(j&63)*64+(i&63)]:0}}
const idx=(x,y)=>{const i=Math.floor(x-X0),j=Math.floor(y-Y0);return i<0||j<0||i>=W||j>=H?-1:j*W+i};
// types : 1 chaussée 2 trottoir 3 herbe 4 dalle 5 bâti 6 eau 8 rail 9 sentier 10 pavé 11 cour
export const type=(x,y)=>{const i=idx(x,y);return i<0?0:TY[i]};
const SUR=[0,0,.175,.17,.175,.175,0,0,.05,.16,0,.16];
// intérieurs des bâtiments : pièces plates placées hors de la carte
export const PX=2400;
// altitude d'un tablier de pont (interpolée), ou null
function tablier(T,x,y){const k=idx(x,y);if(k<0||!T(k))return null;const fx=x-X0-.5,fy=y-Y0-.5,i=Math.floor(fx),j=Math.floor(fy);let s=0,w=0;for(let a=0;a<2;a++)for(let c=0;c<2;c++){const v=T(lim(j+c,0,H-1)*W+lim(i+a,0,W-1));if(v){const q=(a?fx-i:1-fx+i)*(c?fy-j:1-fy+j)+1e-4;s+=v*q;w+=q}}return s/w/100-30}
export function surPont(x,y,z){for(const T of[T2,T1]){const t=tablier(T,x,y);if(t!==null&&z>t-1)return true}return false}
export function sol(x,y,ref=1e3){const i=idx(x,y),b=relief(x,y);if(i<0)return b;let m=TY[i]===6?b-3.1:b+SUR[TY[i]];if(T1(i)){const t=tablier(T1,x,y);if(ref>t-1.1&&t>m)m=t}if(T2(i)){const t=tablier(T2,x,y);if(ref>t-1.1&&t>m)m=t}return m}
// toits : altitude du toit sous le point, si l'on est au-dessus (hélicoptère, jetpack, terrasses d'immeubles)
const EXTRA=[];export const ajouteToit=(p,z)=>EXTRA.push([p,z]);
let TI=null;const DEDANS=(p,x,y)=>{let d=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])d=!d;return d};
export function toitZ(x,y,z){if(x>PX-200||z<relief(x,y)+2)return-1e9;if(!TI){TI=new Map();D.bats.forEach(b=>{const p=b[5];let a=1e9,c=1e9,d=-1e9,e=-1e9;for(const q of p){a=Math.min(a,q[0]);d=Math.max(d,q[0]);c=Math.min(c,q[1]);e=Math.max(e,q[1])}for(let i=a>>5;i<=d>>5;i++)for(let j=c>>5;j<=e>>5;j++){const k=i*4096+j;let l=TI.get(k);if(!l)TI.set(k,l=[]);l.push(b)}})}let m=-1e9;for(const[p,h]of EXTRA)if(Math.abs(p[0][0]-x)<70&&Math.abs(p[0][1]-y)<70&&DEDANS(p,x,y)){const t=typeof h==='function'?h(x,y):h;if(z>t-1.1&&t>m)m=t}for(const b of TI.get((x>>5)*4096+(y>>5))||[]){const p=b[5],to=b[6];if(!DEDANS(p,x,y))continue;let base=1e9;for(const q of p)base=Math.min(base,relief(q[0],q[1]));let t=base-.15+b[1]-.25;if(to&&to[3]){const q=to[2];for(let i=0;i<q.length;i+=9){const x0=q[i],y0=q[i+1],x1=q[i+3],y1=q[i+4],x2=q[i+6],y2=q[i+7],dt=(y1-y2)*(x0-x2)+(x2-x1)*(y0-y2);if(Math.abs(dt)<1e-6)continue;const u=((y1-y2)*(x-x2)+(x2-x1)*(y-y2))/dt,v=((y2-y0)*(x-x2)+(x0-x2)*(y-y2))/dt;if(u>-.01&&v>-.01&&u+v<1.01){t=base-.15+b[1]+u*q[i+2]+v*q[i+5]+(1-u-v)*q[i+8];break}}}else if(!to&&p.length===4){const dp=Math.hypot(p[3][0]-p[0][0],p[3][1]-p[0][1])||1,q=((x-p[0][0])*(p[3][0]-p[0][0])+(y-p[0][1])*(p[3][1]-p[0][1]))/dp/dp;t+=.25+(b[0]>4&&b[0]<8?-.25:Math.min(dp*.42,5)*(1-Math.abs(2*lim(q,0,1)-1)))}if(z>t-1.1&&t>m)m=t}return m}
// point dégagé le plus proche (hors bâtiments, eau, tranchée)
export function libre(x,y,r=.6,hors){const bon=(a,b)=>{const t=type(a,b);if(!t||hors&&(t===1||t===10||type(a+r,b)===1||type(a-r,b)===1||type(a,b+r)===1||type(a,b-r)===1)||t===5||t===6||t===8||t===11)return 0;const c=cercle(a,b,r,relief(a,b)+.3);return c[4]===0};if(bon(x,y))return[x,y];for(let d=1;d<90;d+=1)for(let k=0;k<16;k++){const a=x+Math.cos(k*.3927+d)*d,b=y+Math.sin(k*.3927+d)*d;if(bon(a,b))return[a,b]}return[x,y]}
// endroit le plus dégagé autour d'un point (pour les bandes)
export function clairiere(x,y,R=110){let b=[x,y],m=-1;const ok=(a,c,r)=>{for(let k=0;k<12;k++){const t=type(a+Math.cos(k*.5236)*r,c+Math.sin(k*.5236)*r);if(!t||t===5||t===6||t===8)return false}return true};for(let i=-R;i<=R;i+=6)for(let j=-R;j<=R;j+=6){const a=x+i,c=y+j,t=type(a,c);if(![2,3,4,9,10].includes(t))continue;let r=0;while(r<16&&ok(a,c,r+2))r+=2;const s=r*(t===4?1.25:1)-Math.hypot(i,j)*.045;if(s>m&&r>3){m=s;b=[a,c]}}return b}
// ---- collisions : segments rangés par cases de 16 m
export const cases=new Map(),PAS=16;const cle=(i,j)=>i*4096+j;
export function ajouteSeg(ax,ay,bx,by,h0=-9,h1=99,k=0){const s=[ax,ay,bx,by,h0,h1,k,0],i0=Math.floor(Math.min(ax,bx)/PAS)+200,i1=Math.floor(Math.max(ax,bx)/PAS)+200,j0=Math.floor(Math.min(ay,by)/PAS)+200,j1=Math.floor(Math.max(ay,by)/PAS)+200;for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const c=cle(i,j);let l=cases.get(c);if(!l)cases.set(c,l=[]);l.push(s)}return s}
export const ajoutePoly=(p,h0,h1,k)=>p.map((a,i)=>{const b=p[(i+1)%p.length];return ajouteSeg(a[0],a[1],b[0],b[1],h0,h1,k)});
let marque=0;
export function proches(x,y,r,f){marque++;for(let i=Math.floor((x-r)/PAS)+200;i<=Math.floor((x+r)/PAS)+200;i++)for(let j=Math.floor((y-r)/PAS)+200;j<=Math.floor((y+r)/PAS)+200;j++){const l=cases.get(cle(i,j));if(l)for(const s of l)if(s[7]!==marque){s[7]=marque;f(s)}}}
// repousse un cercle hors des murs ; renvoie [x,y,nx,ny,force]
export function cercle(x,y,r,z=0){let nx=0,ny=0,f=0;const b=z-relief(x,y);for(let k=0;k<3;k++){let t=0;proches(x,y,r,s=>{if(b>s[5]||b+1.6<s[4])return;const ex=s[2]-s[0],ey=s[3]-s[1],l=ex*ex+ey*ey||1e-6,u=lim(((x-s[0])*ex+(y-s[1])*ey)/l,0,1),dx=x-s[0]-ex*u,dy=y-s[1]-ey*u,d=Math.hypot(dx,dy);if(d<r&&d>1e-5){const e=r-d;x+=dx/d*e;y+=dy/d*e;if(e>f){f=e;nx=dx/d;ny=dy/d}t=1}});if(!t)break}return[x,y,nx,ny,f]}
// lancer de rayon horizontal contre les murs : distance ou Infinity
export function rayon(x,y,dx,dy,max,z=0){let best=max;z-=relief(x,y);const n=Math.ceil(max/12);const vus=new Set();for(let i=0;i<=n;i++){const t=i*12;if(t-14>best)break;proches(x+dx*t,y+dy*t,9,s=>{if(vus.has(s))return;vus.add(s);if(z>s[5]+0||z<s[4])return;const ex=s[2]-s[0],ey=s[3]-s[1],q=dx*ey-dy*ex;if(Math.abs(q)<1e-9)return;const a=((s[0]-x)*ey-(s[1]-y)*ex)/q,b=((s[0]-x)*dy-(s[1]-y)*dx)/q;if(a>0&&a<best&&b>=0&&b<=1)best=a})}return best}
function segments(){
 for(const b of D.bats){const c=b[5];const to=b[6];let h=.55;if(to&&to[3])for(let i=2;i<to[2].length;i+=3)h=Math.max(h,to[2][i]*.6);else if(!to&&c.length===4)h=2;ajoutePoly(c,-9,b[1]+h,1)}
 for(const l of D.garde)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-.9,1.3,2);
 for(const[rl,l]of D.tabl)for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i],z=(a[2]+b[2])/2-relief((a[0]+b[0])/2,(a[1]+b[1])/2);ajouteSeg(a[0],a[1],b[0],b[1],z-.7,z+1.1,2)}
 for(const l of D.quai)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-9,-1.4,2);
 for(const l of D.bordpont)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-.9,1.2,2);
 const[a,b,c,d]=D.ext,m=10;ajoutePoly([[a+m,b+m],[c-m,b+m],[c-m,d-m],[a+m,d-m]],-20,500,3)}
// ---- graphe
export let N,A;
function graphe(){N=D.noeuds.map((p,i)=>({i,x:p[0],y:p[1],a:[],feu:D.feux.includes(i)}));
 A=D.aretes.map((e,i)=>{const p=e[5],L=[0];for(let k=1;k<p.length;k++)L.push(L[k-1]+Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]));const o={i,k:e[7]?1:0,zz:e[7]||null,n:e[0],w:e[1],f:e[2],a:e[3],b:e[4],p,L,l:L[L.length-1],z:e[6],u:e[2].includes('u'),voit:!/[pqx]/.test(e[2])};N[o.a].a.push(o);N[o.b].a.push(o);return o})}
export function surArete(e,d){d=lim(d,0,e.l);const L=e.L;let k=1;while(k<L.length-1&&L[k]<d)k++;const u=(d-L[k-1])/(L[k]-L[k-1]||1),a=e.p[k-1],b=e.p[k];const l=L[k]-L[k-1]||1;return[mel(a[0],b[0],u),mel(a[1],b[1],u),(b[0]-a[0])/l,(b[1]-a[1])/l]}
export const altArete=(e,d)=>{if(!e.zz){const p=surArete(e,d);return relief(p[0],p[1])}const L=e.L;let k=1;while(k<L.length-1&&L[k]<d)k++;const u=lim((d-L[k-1])/(L[k]-L[k-1]||1),0,1);return mel(e.zz[k-1],e.zz[k],u)};
export function rueProche(x,y,z,f){let m=1e9,r=null,D_=0;for(const e of A){if(f&&!f(e))continue;if(e.x0===undefined){e.x0=e.y0=1e9;e.x1=e.y1=-1e9;for(const p of e.p){e.x0=Math.min(e.x0,p[0]);e.x1=Math.max(e.x1,p[0]);e.y0=Math.min(e.y0,p[1]);e.y1=Math.max(e.y1,p[1])}}if(x<e.x0-m||x>e.x1+m||y<e.y0-m||y>e.y1+m)continue;for(let k=1;k<e.p.length;k++){const a=e.p[k-1],c=e.p[k],ex=c[0]-a[0],ey=c[1]-a[1],l=ex*ex+ey*ey||1,u=lim(((x-a[0])*ex+(y-a[1])*ey)/l,0,1),d=Math.hypot(x-a[0]-ex*u,y-a[1]-ey*u);if(d<m){if(z){const h=e.zz?mel(e.zz[k-1],e.zz[k],u):relief(a[0]+ex*u,a[1]+ey*u);if(Math.abs(h-z)>3)continue}m=d;r=e;D_=e.L[k-1]+Math.sqrt(l)*u}}}return{e:r,d:m,t:D_}}
// rue carrossable de surface la plus proche : [x,y]
export function surRue(x,y,w=5){const r=rueProche(x,y,0,e=>e.voit&&!e.z&&!e.k&&e.w>=w&&e.l>14),p=surArete(r.e,lim(r.t,6,r.e.l-6));return[p[0],p[1]]}
export function itineraire(x,y,tx,ty,z){const s=rueProche(x,y,z,e=>e.voit),g=rueProche(tx,ty,0,e=>e.voit);if(!s.e||!g.e)return[];const dist=new Map(),pre=new Map(),q=[];const co=(e,d,av)=>d*(e.z===1?.55:e.z===2?.75:e.w>=6?.9:1.1)*(e.u&&!av?6:1);const pose=(n,d,p)=>{if(d<(dist.get(n)??1e9)){dist.set(n,d);pre.set(n,p);q.push([d+Math.hypot(N[n].x-tx,N[n].y-ty)*.55,n])}};pose(s.e.a,co(s.e,s.t,0),null);pose(s.e.b,co(s.e,s.e.l-s.t,1),null);const fait=new Set();let fin=null,mf=1e9;while(q.length){let k=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[k][0])k=i;const[c,n]=q.splice(k,1)[0];if(c>=mf)break;if(fait.has(n))continue;fait.add(n);if(n===g.e.a||n===g.e.b){const f=dist.get(n)+(n===g.e.a?co(g.e,g.t,1):co(g.e,g.e.l-g.t,0));if(f<mf){mf=f;fin=n}}for(const e of N[n].a)if(e.voit){const av=e.a===n;pose(av?e.b:e.a,dist.get(n)+co(e,e.l,av),[n,e])}}if(fin===null)return[];
 const bout=(e,d0,d1)=>{const r=[],n=Math.max(1,Math.ceil(Math.abs(d1-d0)/12));for(let i=1;i<=n;i++){const p=surArete(e,mel(d0,d1,i/n));r.push([p[0],p[1]])}return r};const morceaux=[];let n=fin;while(pre.get(n)){const[m,e]=pre.get(n);morceaux.push(e.a===m?e.p.slice(1):e.p.slice().reverse().slice(1));n=m}const r=[[x,y]];if(s.e===g.e&&(!s.e.u||g.t>s.t))return r.concat(bout(s.e,s.t,g.t));r.push(...bout(s.e,s.t,n===s.e.a?0:s.e.l));for(const m of morceaux.reverse())r.push(...m);r.push(...bout(g.e,fin===g.e.a?0:g.e.l,g.t));return r}
