// Tirs, coups et réactions : dehors comme à l'intérieur des bâtiments
import{V,lim,angd,alea}from'./outils.js';import{rayon,cercle}from'./ville.js';import{S}from'./son.js';import{ARMES}from'./jeu.js';
const PI=Math.PI,hyp=Math.hypot;
export const COMBAT={
 // toutes les personnes que l'on peut toucher, là où se trouve le joueur
 cibles(){return this.int?(this.int.p.vus||[]).filter(v=>!v.parti&&!v.ko):this.foule.l.filter(g=>!g.ko&&!g.mort)},
 degage(x,y,h=1.35){const j=this.j,d=hyp(x-j.x,y-j.y);return d<.7||rayon(j.x,j.y,(x-j.x)/d,(y-j.y)/d,d,j.z+h)>=d-.45},
 touchee(g,d,o={}){if(!g||g.ko)return;const j=this.j,l=hyp(g.x-j.x,g.y-j.y)||1,ux=(g.x-j.x)/l,uy=(g.y-j.y)/l,f=o.f??3;g.kx=ux*f;g.ky=uy*f;g.vz=o.vz??1.4;this.marque=.16;
  for(let i=0;i<5;i++)this.fumee(g.x-ux*.2,g.y-uy*.2,(g.z||0)+(o.h??1.25),{s:.1,ds:.7,v:.35,vx:alea(-.8,.8)-ux,vy:alea(-.8,.8)-uy,vz:alea(0,1.2),c:[.85,.8,.74],o:.5});
  if(g.int)this.blesseInt(g,d);else this.foule.blesse(g,d,this,1)},
 blesseInt(v,d){v.pv-=d;v.recul=.5;this.crime(v.pv<=0?.9:.4,1);if(v.pv<=0){v.ko=.01;v.a0=v.o.m.rotation.y;v.p.arme(null)}S.cri(hyp(v.x-this.j.x,v.y-this.j.y),v.f);this.affoler()},
 // à l'intérieur : tout le monde file vers la sortie
 affoler(){if(!this.int)return;for(const v of this.int.p.vus)if(!v.ko&&!v.parti&&!v.q.an.fige&&!v.fuite){v.fuite=.01+Math.random()*.7;v.vit=alea(3.4,4.6)}},
 // un coup de poing ou de batte
 frapper(){const j=this.j,bt=this.e.arme==='batte';this.cd=bt?.52:.38;j.fr=.001;j.cote=!j.cote;S.vent();let b=null,m=bt?3:2.7;const regard=[j.a,this.cam.a];for(const g of this.cibles()){const d=hyp(g.x-j.x,g.y-j.y);if(d>=m||Math.abs((g.z||0)-j.z)>1.3)continue;const an=Math.atan2(g.y-j.y,g.x-j.x);if(d>.8&&Math.min(...regard.map(a=>Math.abs(angd(a,an))))>1.25)continue;if(!this.degage(g.x,g.y,.9))continue;m=d;b=g}
  if(b){j.a=Math.atan2(b.y-j.y,b.x-j.x);this.cible=b;this.imp=bt?.17:.13;this.elan=this.imp;return}
  this.cible=null;if(!this.int){let v=null,n=.95;for(const o of this.traf.l){const c=Math.cos(o.a),s=Math.sin(o.a),X=j.x+Math.cos(j.a)*.5-o.x,Y=j.y+Math.sin(j.a)*.5-o.y,f=Math.abs(X*c+Y*s)-o.t.L/2,l=Math.abs(X*s-Y*c)-o.t.W/2,d=Math.max(f,l);if(d<n&&Math.abs(o.z-j.z)<1.2){n=d;v=o}}if(v){this.cibleV=v;this.imp=.15}}},
 // le coup porte : un petit pas vers la cible garantit le contact
 impact(){const g=this.cible,j=this.j,bt=this.e.arme==='batte';this.cible=null;if(this.cibleV){const v=this.cibleV;this.cibleV=null;v.pv-=bt?9:2;S.choc(bt?6:2);this.derniere=v;if(v.mode==='ia')v.peur=8;for(let i=0;i<4;i++)this.fumee(j.x+Math.cos(j.a)*.9,j.y+Math.sin(j.a)*.9,j.z+1,{add:1,s:.08,ds:-.05,v:.3,vx:alea(-2,2),vy:alea(-2,2),vz:alea(0,2),g:8,c:[1,.8,.4],o:.9});this.crime(.15);return}
  if(!g||g.ko||hyp(g.x-j.x,g.y-j.y)>(bt?2.6:2.15))return;S.coup();if(!g.int){if(g.role==='passant')this.crime(.2);if(g.role==='police')this.crime(1,1);this.foule.panique(g.x,g.y,14)}this.touchee(g,(bt?46:23)*alea(.95,1.2),{f:bt?4.2:2.4,vz:bt?2:1})},
 elanCoup(dt){if(!(this.elan>0))return;this.elan-=dt;const g=this.cible,j=this.j;if(!g)return;const d=hyp(g.x-j.x,g.y-j.y);if(d>.95){const v=Math.min(9*dt,d-.9);j.x+=(g.x-j.x)/d*v;j.y+=(g.y-j.y)/d*v}j.a=Math.atan2(g.y-j.y,g.x-j.x)},
 // un tir : visée depuis la caméra, balle depuis l'arme, petite aide à la visée
 tirer(){const j=this.j,e=this.e,w=ARMES[e.arme];if(!(e.chg[e.arme]>0)){if(e.mun[e.arme]>0)this.recharger();else{S.vide();this.cd=.3;this.annonce('Plus de balles : il y en a à l\'armurerie.',2)}return}
  e.chg[e.arme]--;this.cd=w.cad;S.tir(0,e.arme==='mitraillette');if(w.lun)S.canon?.(.35);this.cam.p+=.008;this.tirVu=(this.tirVu||0)+1;if(this.int){if(this.tirVu%3===1)this.crime(.4,1);this.affoler()}else{if(this.tirVu%3===1)this.crime(.35);this.foule.panique(j.x,j.y,45)}
  const vise=this.k.vise||this.pad?.vise,c=this.R.c,d=V();c.updateMatrixWorld();c.getWorldDirection(d);const o=c.position,di=(w.auto?.014:w.lun?.0004:.004)*(j.v>2?1.8:1)*(vise?1:1.5);d.x+=alea(-di,di);d.y+=alea(-di,di);d.z+=alea(-di,di);d.normalize();
  const dh=hyp(d.x,d.z)||1e-6,ux=d.x/dh,uy=-d.z/dh,t0=(j.x-o.x)*ux+(j.y+o.z)*uy;let b=null,sc=1e9,tete=0,hb=1.2;
  for(const g of this.cibles()){const X=g.x-o.x,Y=g.y+o.z,t=X*ux+Y*uy;if(t<t0+.25||t-t0>w.por)continue;const lat=Math.abs(X*uy-Y*ux),h=o.y+d.y/dh*t-(g.z||0),bas=g.q?.an?.assis?1.35:1.85,dv=h<0?-h:h>bas?h-bas:0,ec=Math.max(0,lat-.36),tol=vise?.1+t*.02:.25+t*.06;if(ec>tol||dv>tol+.1||!this.degage(g.x,g.y))continue;const s=(ec+dv)*30+t;if(s<sc){sc=s;b=g;tete=lat<.17&&h>1.5&&h<1.9;hb=lim(h,.4,1.7)}}
  let best=Math.min(w.por,rayon(o.x,-o.z,ux,uy,w.por,o.y)/dh),veh=null,hitV=null;if(!b&&!this.int)for(const v of this.traf.l){const X=v.x-o.x,Y=v.y+o.z,t=X*ux+Y*uy;if(t<t0||t/dh>best+2)continue;const lat=Math.abs(X*uy-Y*ux),h=o.y+d.y/dh*t-v.z,q=Math.abs(Math.sin(v.a)*ux-Math.cos(v.a)*uy)*v.t.L/2+Math.abs(Math.cos(v.a)*ux+Math.sin(v.a)*uy)*v.t.W/2;if(lat<q&&h>-.15&&h<v.t.H+.15){const r=this.tirVeh(v,o,d,dh,ux,uy,w);if(!r||r.t/dh>best+1)continue;best=Math.max(.5,r.t/dh);veh=v;hitV=r}}
  if(d.y<-.01){const s=(j.z-o.y)/d.y;if(s>0&&s<best&&!b)best=s}
  const q=b?V(b.x,(b.z||0)+hb,-b.y):o.clone().addScaledVector(d,best);this.eclair(j.x+Math.cos(j.a)*.8+Math.sin(j.a)*.18,j.y+Math.sin(j.a)*.8-Math.cos(j.a)*.18,j.z+1.45,q.x,-q.z,q.y);
  if(b){S.impact?.();return this.touchee(b,w.d*alea(.95,1.2)*(tete?3:1),{h:hb,f:2.2,vz:.8})}
  if(veh&&hitV?.cond){this.derniere=veh;return this.toucheConducteur(veh,w.d)}if(veh&&hitV?.pneu&&this.creve(veh,hitV.pneu)){this.derniere=veh;this.marque=.16;this.crime(.2);return}if(veh){veh.pv-=w.d*.4;this.derniere=veh;S.choc(1.2);if(veh.mode==='ia')veh.peur=8;this.marque=.08}
  if(best<w.por)for(let i=0;i<6;i++)this.fumee(q.x,-q.z,q.y,{add:veh?1:0,s:.1,ds:.6,v:.5,vx:alea(-1.5,1.5),vy:alea(-1.5,1.5),vz:alea(0,2),c:veh?[1,.8,.4]:[.6,.55,.5],o:.7})},
 attaquer(){if(this.cd>0||this.rch>0||this.mort)return;return ARMES[this.e.arme].c?this.tirer():this.frapper()},
 // personnages d'un intérieur : chute, recul, fuite. Renvoie vrai si la pose est déjà faite
 vieInt(v,dt){const P=this.int.p;if(v.parti)return 1;if(v.ko){v.ko=Math.min(1,v.ko+dt*2.6);v.x+=(v.kx||0)*dt;v.y+=(v.ky||0)*dt;v.kx*=1-3.5*dt;v.ky*=1-3.5*dt;const c=cercle(v.x,v.y,.3,(v.z||0)+.3);v.x=c[0];v.y=c[1];v.p.anime(dt,0,{mort:1});const s=P.hau?P.hau(v.x-P.x,v.y,v.z+.5):0;v.z+=(s-v.z)*Math.min(1,dt*8);v.p.place(v.x,v.z,v.y,v.a0,v.ko);return 1}
  if(v.recul>0){v.recul-=dt;v.x+=(v.kx||0)*dt;v.y+=(v.ky||0)*dt;v.kx*=1-6*dt;v.ky*=1-6*dt;v.p.anime(dt,0,{recul:1});const a=Math.atan2(this.j.y-v.y,this.j.x-v.x);v.p.place(v.x,v.z,v.y,a);return 1}
  if(v.fuite){v.fuite-=dt;if(v.fuite>0){v.p.anime(dt,0,{leve:1});return 1}v.fuite=-1;const S_=P.sortiesVues?.(this)||[[0,.6]];v.but??=S_.reduce((b,s)=>hyp(s[0]+P.x-v.x,s[1]-v.y)<hyp(b[0]+P.x-v.x,b[1]-v.y)?s:b);const X=v.but[0]+P.x,Y=v.but[1],d=hyp(X-v.x,Y-v.y);v.tf=(v.tf||0)+dt;if(d<.9||v.tf>26){v.parti=1;v.p.m.visible=false;return 1}let a=Math.atan2(Y-v.y,X-v.x)+(v.dev||0);const x0=v.x,y0=v.y;v.x+=Math.cos(a)*v.vit*dt;v.y+=Math.sin(a)*v.vit*dt;const c=cercle(v.x,v.y,.3,v.z+.3);v.x=c[0];v.y=c[1];const av=hyp(v.x-x0,v.y-y0);if(av<v.vit*dt*.45){v.bl=(v.bl||0)+dt;if(v.bl>.15){v.dev=(v.dev>0||!v.dev&&Math.random()<.5?1:-1)*alea(1,1.7);v.td=.7}}else v.bl=0;if(v.td>0&&(v.td-=dt)<=0)v.dev=0;const s=P.hau?P.hau(v.x-P.x,v.y,v.z+.5):0;v.z+=(s-v.z)*Math.min(1,dt*10);v.ang=(v.ang??a)+angd(v.ang??a,a)*Math.min(1,dt*9);v.p.anime(dt,v.vit,{});v.p.place(v.x,v.z,v.y,v.ang);return 1}
  return 0}};
