// Passages du métro : on marche dedans pour changer de quai, de ligne ou rejoindre sa direction
import * as T from 'three';
import{Mail,V,toile,graine}from'./outils.js';import{ajouteSeg}from'./ville.js';import{Ecran,TEINTE,NOML}from'./metro.js';import{LIGNES}from'./reseau.js';
const PI=Math.PI;let IM=null;
// couloir carrelé en perspective, peint une fois pour toutes
function couloir(){if(IM)return IM;const[c,g]=toile(512,512),r=graine(5),X=(u,k)=>256+(u-256)*k,Y=(v,k)=>250+(v-250)*k,K=.3,q=(p,f)=>{g.fillStyle=f;g.beginPath();p.forEach((z,i)=>i?g.lineTo(...z):g.moveTo(...z));g.fill()},P=(u,v,k)=>[X(u,k),Y(v,k)];
 const gr=(a,b,x0,y0,x1,y1)=>{const l=g.createLinearGradient(x0,y0,x1,y1);l.addColorStop(0,a);l.addColorStop(1,b);return l};q([P(0,512,1),P(512,512,1),P(512,512,K),P(0,512,K)],gr('#b9b4aa','#8f8b84',0,512,0,320));q([P(0,0,1),P(512,0,1),P(512,0,K),P(0,0,K)],gr('#cfd2d2','#9da1a2',0,0,0,170));q([P(0,0,1),P(0,512,1),P(0,512,K),P(0,0,K)],gr('#e9e4d8','#b3ada0',0,0,180,0));q([P(512,0,1),P(512,512,1),P(512,512,K),P(512,0,K)],gr('#e9e4d8','#b3ada0',512,0,332,0));
 g.strokeStyle='#8a847855';g.lineWidth=1.2;for(let i=0;i<=14;i++){const k=K+(1-K)*Math.pow(i/14,1.8);for(const u of[0,512]){g.beginPath();g.moveTo(...P(u,0,k));g.lineTo(...P(u,512,k));g.stroke()}g.beginPath();g.moveTo(...P(0,512,k));g.lineTo(...P(512,512,k));g.stroke()}for(let i=1;i<10;i++)for(const u of[0,512]){g.beginPath();g.moveTo(...P(u,i*51,1));g.lineTo(...P(u,i*51,K));g.stroke()}
 for(let i=0;i<4;i++){const a=K+(1-K)*Math.pow((i+.15)/4,1.6),b=K+(1-K)*Math.pow((i+.75)/4,1.6);q([P(200,0,a),P(312,0,a),P(312,0,b),P(200,0,b)],'#fffdf2')}const x0=X(0,K),x1=X(512,K),y0=Y(0,K),y1=Y(512,K);g.fillStyle='#3c4146';g.fillRect(x0,y0,x1-x0,y1-y0);for(let i=0;i<9;i++){g.fillStyle=`rgb(${120+i*11},${122+i*11},${124+i*11})`;g.fillRect(x0,y1-(9-i)*8+0,x1-x0,8)}g.fillStyle='#ffe9b0';g.fillRect(x0+30,y0+12,x1-x0-60,9);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return IM=t}
export function passage(p,{x,y,a,w=3.6,z=0,prof=1.7,h=2.55}){const c=Math.cos(a),s=Math.sin(a),g=new T.Group(),m=new Mail(),B=(o,u,b,e,l,ht,co)=>m.boite(x+c*o-s*u,z+b+ht/2,-(y+s*o+c*u),e,ht,l,co,a);
 for(const k of[-1,1]){B(prof/2,k*(w/2+.12),0,prof,.24,h,'#d9d4c8');B(prof-.04,k*(w/2+.12),0,.1,.3,h,'#3a3f44')}B(prof/2,0,h,prof,w+.48,.8,'#2b3035');B(prof/2,0,h-.05,prof-.1,w,.05,'#fff6e0');
 const f=new T.Mesh(m.fin(),new T.MeshStandardMaterial({vertexColors:true,roughness:.5}));f.receiveShadow=true;g.add(f);
 const im=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:couloir(),emissive:'#fff',emissiveMap:couloir(),emissiveIntensity:.55,roughness:.7}));im.position.set(x+c*.05,z+h/2,-(y+s*.05));im.rotation.y=a+PI/2;g.add(im);
 const bd=new T.Mesh(new T.PlaneGeometry(w,prof),new T.MeshBasicMaterial({color:'#e8b800',transparent:true,opacity:.42,depthWrite:false}));bd.rotation.set(-PI/2,0,a+PI/2);bd.position.set(x+c*prof/2,z+.02,-(y+s*prof/2));g.add(bd);p.g.add(g);
 const vieux=p.dec;p.dec=g;const e=new Ecran(p,x+c*(prof+.0),y+s*(prof+.0),z+h+.38,w+.4,.78,a,.95);p.dec=vieux;e.m.userData.propre=1;
 const S=[-1,1].map(k=>[ajouteSeg(p.x+x-s*k*w/2,y+c*k*w/2,p.x+x+c*prof-s*k*w/2,y+s*prof+c*k*w/2,-9,5,1),ajouteSeg(p.x+x-s*k*(w/2+.24),y+c*k*(w/2+.24),p.x+x+c*prof-s*k*(w/2+.24),y+s*prof+c*k*(w/2+.24),-9,5,1),ajouteSeg(p.x+x+c*prof-s*k*w/2,y+s*prof+c*k*w/2,p.x+x+c*prof-s*k*(w/2+.24),y+s*prof+c*k*(w/2+.24),-9,5,1)]).flat();
 const act={x:x+c*prof,y:y+s*prof,r:1.5,txt:'',f:J=>q.f?.(J)},q={g,act,on:1,f:null,regler(o){q.on=!!o;g.visible=q.on;for(const v of S){v[4]=q.on?-9:9e8;v[5]=q.on?5:-9e8}act.r=q.on?1.5:-9;if(!o)return;q.f=o.f;act.txt='E · '+o.txt;e.ecrire(o.titre,'#ffffff',o.fond);bd.material.color.set(o.sol)},dans(J){if(!q.on)return false;const dx=J.j.x-p.x-x,dy=J.j.y-y,o=dx*c+dy*s,u=-dx*s+dy*c;return o>-.4&&o<prof-.45&&Math.abs(u)<w/2}};p.act.push(act);(p.pass??=[]).push(q);return q}
// franchir un passage suffit : pas besoin d'appuyer sur une touche
export function franchir(p,J){if(J.fd||J.tour||J.mort||!p.pass)return;for(const q of p.pass)if(q.dans(J)){if(p.passe)return;p.passe=1;q.f?.(J);return}p.passe=0}
const foncer=l=>l==='1'?'#6a5410':TEINTE[l];
export const directions=(lignes,st)=>{const o=[];for(const l of lignes){const L=LIGNES[l],i=L.findIndex(q=>q[0]===st),n=L.length-1;if(i<0)continue;if(i<n)o.push({l,d:1,t:L[n][0]});if(i>0)o.push({l,d:-1,t:L[0][0]})}return o};
export const reglage=(o,f)=>({titre:NOML[o.l]+'\n'+o.t,txt:NOML[o.l]+', direction '+o.t,fond:foncer(o.l),sol:TEINTE[o.l],f});
