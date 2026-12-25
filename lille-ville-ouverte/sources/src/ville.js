// Chargement de la ville : grilles de hauteur, collisions, graphe des rues
import{lim,mel}from'./outils.js';
export let D,TY,PF,TOP,W,H,X0,Y0,blob;
export async function charger(){
 const r=await fetch('ville.bin').then(r=>r.arrayBuffer());let b=new Uint8Array(r);
 if(b[0]===0x1f&&b[1]===0x8b)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
 const n=new DataView(b.buffer).getUint32(0,true);D=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));blob=b.buffer.slice(4+n);
 const[o,w,h]=D.grille;W=w;H=h;TY=new Uint8Array(blob,o,w*h);PF=new Uint8Array(blob,o+w*h,w*h);TOP=new Uint8Array(blob,o+2*w*h,w*h);[X0,Y0]=D.ext;
 graphe();segments();return D}
// relief doux (sud plus haut, Citadelle et Vieux-Lille plus bas)
const G=[[100,-1500,700,4],[-1350,500,520,-2.4],[1500,-200,520,3],[-50,700,420,-1.6],[850,250,320,1.6],[-1100,-1100,420,1.5]];
export function relief(x,y){let h=0;for(const g of G){const a=x-g[0],b=y-g[1];h+=g[3]*Math.exp(-(a*a+b*b)/(2*g[2]*g[2]))}return h}
const idx=(x,y)=>{const i=Math.floor(x-X0),j=Math.floor(y-Y0);return i<0||j<0||i>=W||j>=H?-1:j*W+i};
// types : 1 chaussée 2 trottoir 3 herbe 4 dalle 5 bâti 6 eau 7 tranchée 8 rail 9 gravier 10 pavé 11 cour
export const type=(x,y)=>{const i=idx(x,y);return i<0?0:TY[i]};
const SUR=[0,0,.13,.13,.13,.13,0,0,.05,.12,0,.12];
export function sol(x,y,ref=1e3){ // hauteur du sol sous un point à l'altitude ref
 const i=idx(x,y),b=relief(x,y);if(i<0)return b;const t=TY[i];
 if(t===6||t===7){const bas=b-(t===7?profondeur(x,y):3.1);return TOP[i]&&ref>b-2.2?b+(t===6?.0:.0):bas}
 return b+SUR[t]}
function profondeur(x,y){const fx=x-X0-.5,fy=y-Y0-.5,i=Math.floor(fx),j=Math.floor(fy);let s=0,w=0;for(let a=0;a<2;a++)for(let c=0;c<2;c++){const k=lim(j+c,0,H-1)*W+lim(i+a,0,W-1);if(TY[k]===7){const q=(a?fx-i:1-fx+i)*(c?fy-j:1-fy+j)+1e-4;s+=PF[k]*q;w+=q}}return w?s/w*6.5/160:0}
// point dégagé le plus proche (hors bâtiments, eau, tranchée)
export function libre(x,y,r=.6){const bon=(a,b)=>{const t=type(a,b);if(!t||t===5||t===6||t===7||t===8||t===11)return 0;const c=cercle(a,b,r,relief(a,b)+.3);return c[4]===0};if(bon(x,y))return[x,y];for(let d=1;d<90;d+=1)for(let k=0;k<16;k++){const a=x+Math.cos(k*.3927+d)*d,b=y+Math.sin(k*.3927+d)*d;if(bon(a,b))return[a,b]}return[x,y]}
// ---- collisions : segments rangés par cases de 16 m
export const cases=new Map(),PAS=16;const cle=(i,j)=>i*4096+j;
export function ajouteSeg(ax,ay,bx,by,h0=-9,h1=99,k=0){const s=[ax,ay,bx,by,h0,h1,k,0],i0=Math.floor(Math.min(ax,bx)/PAS)+200,i1=Math.floor(Math.max(ax,bx)/PAS)+200,j0=Math.floor(Math.min(ay,by)/PAS)+200,j1=Math.floor(Math.max(ay,by)/PAS)+200;for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const c=cle(i,j);let l=cases.get(c);if(!l)cases.set(c,l=[]);l.push(s)}return s}
export const ajoutePoly=(p,h0,h1,k)=>{for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];ajouteSeg(a[0],a[1],b[0],b[1],h0,h1,k)}};
let marque=0;
export function proches(x,y,r,f){marque++;for(let i=Math.floor((x-r)/PAS)+200;i<=Math.floor((x+r)/PAS)+200;i++)for(let j=Math.floor((y-r)/PAS)+200;j<=Math.floor((y+r)/PAS)+200;j++){const l=cases.get(cle(i,j));if(l)for(const s of l)if(s[7]!==marque){s[7]=marque;f(s)}}}
// repousse un cercle hors des murs ; renvoie [x,y,nx,ny,force]
export function cercle(x,y,r,z=0){let nx=0,ny=0,f=0;const b=z-relief(x,y);for(let k=0;k<3;k++){let t=0;proches(x,y,r,s=>{if(b>s[5]||b+1.6<s[4])return;const ex=s[2]-s[0],ey=s[3]-s[1],l=ex*ex+ey*ey||1e-6,u=lim(((x-s[0])*ex+(y-s[1])*ey)/l,0,1),dx=x-s[0]-ex*u,dy=y-s[1]-ey*u,d=Math.hypot(dx,dy);if(d<r&&d>1e-5){const e=r-d;x+=dx/d*e;y+=dy/d*e;if(e>f){f=e;nx=dx/d;ny=dy/d}t=1}});if(!t)break}return[x,y,nx,ny,f]}
// lancer de rayon horizontal contre les murs : distance ou Infinity
export function rayon(x,y,dx,dy,max,z=0){let best=max;const n=Math.ceil(max/12);const vus=new Set();for(let i=0;i<=n;i++){const t=i*12;if(t-14>best)break;proches(x+dx*t,y+dy*t,9,s=>{if(vus.has(s))return;vus.add(s);if(z>s[5]+0||z<s[4])return;const ex=s[2]-s[0],ey=s[3]-s[1],q=dx*ey-dy*ex;if(Math.abs(q)<1e-9)return;const a=((s[0]-x)*ey-(s[1]-y)*ex)/q,b=((s[0]-x)*dy-(s[1]-y)*dx)/q;if(a>0&&a<best&&b>=0&&b<=1)best=a})}return best}
function segments(){
 for(const b of D.bats){const c=b[5];ajoutePoly(c,-9,b[1]*3+3,1)}
 for(const l of D.garde)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-.9,1.3,2);
 for(const l of D.mur)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-9,-1.9,2);
 for(const l of D.quai)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-9,-1.4,2);
 for(const l of D.bordpont)for(let i=1;i<l.length;i++)ajouteSeg(l[i-1][0],l[i-1][1],l[i][0],l[i][1],-.9,1.2,2);
 const[a,b,c,d]=D.ext,m=10;ajoutePoly([[a+m,b+m],[c-m,b+m],[c-m,d-m],[a+m,d-m]],-20,500,3)}
// ---- graphe
export let N,A;
function graphe(){N=D.noeuds.map((p,i)=>({i,x:p[0],y:p[1],a:[],feu:D.feux.includes(i)}));
 A=D.aretes.map((e,i)=>{const p=e[5],L=[0];for(let k=1;k<p.length;k++)L.push(L[k-1]+Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]));const o={i,n:e[0],w:e[1],f:e[2],a:e[3],b:e[4],p,L,l:L[L.length-1],z:e[6],voit:!e[2].includes('p')};N[o.a].a.push(o);N[o.b].a.push(o);return o})}
export function surArete(e,d){d=lim(d,0,e.l);const L=e.L;let k=1;while(k<L.length-1&&L[k]<d)k++;const u=(d-L[k-1])/(L[k]-L[k-1]||1),a=e.p[k-1],b=e.p[k];const l=L[k]-L[k-1]||1;return[mel(a[0],b[0],u),mel(a[1],b[1],u),(b[0]-a[0])/l,(b[1]-a[1])/l]}
export function rueProche(x,y,z=0,f){let m=1e9,r=null,D_=0;const b=z!==0&&z-relief(x,y)<-2.5;for(const e of A){if(f&&!f(e))continue;if(b!==(e.z>0)&&e.z!==2)continue;for(let k=1;k<e.p.length;k++){const a=e.p[k-1],c=e.p[k],ex=c[0]-a[0],ey=c[1]-a[1],l=ex*ex+ey*ey||1,u=lim(((x-a[0])*ex+(y-a[1])*ey)/l,0,1),d=Math.hypot(x-a[0]-ex*u,y-a[1]-ey*u);if(d<m){m=d;r=e;D_=e.L[k-1]+Math.sqrt(l)*u}}}return{e:r,d:m,t:D_}}
export function itineraire(x,y,tx,ty){const s=rueProche(x,y,0,e=>e.voit&&!e.z),g=rueProche(tx,ty,0,e=>e.voit&&!e.z);if(!s.e||!g.e)return[];const dist=new Map(),pre=new Map(),q=[];const pose=(n,d,p)=>{if(d<(dist.get(n)??1e9)){dist.set(n,d);pre.set(n,p);q.push([d+Math.hypot(N[n].x-tx,N[n].y-ty),n])}};pose(s.e.a,s.t,null);pose(s.e.b,s.e.l-s.t,null);const fait=new Set();let fin=null;while(q.length){let k=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[k][0])k=i;const n=q.splice(k,1)[0][1];if(fait.has(n))continue;fait.add(n);if(n===g.e.a||n===g.e.b){fin=n;break}for(const e of N[n].a)if(e.voit){const m=e.a===n?e.b:e.a;pose(m,dist.get(n)+e.l*(e.z?.6:1),[n,e])}}if(fin===null)return[];const r=[[tx,ty]];let n=fin;r.push([N[n].x,N[n].y]);while(pre.get(n)){const[m,e]=pre.get(n),p=e.a===m?e.p.slice().reverse():e.p;for(const c of p.slice(1))r.push(c);n=m}r.push([x,y]);return r.reverse()}
