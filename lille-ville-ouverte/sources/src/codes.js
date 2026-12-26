// Codes secrets : un mot au clavier (touche C) ou une suite de boutons à la manette (LB et RB maintenus)
import{V,lim,choix,C}from'./outils.js';import{type,relief,sol,rueProche,surArete,surPont,cercle,clairiere,D,A}from'./ville.js';import{S}from'./son.js';import{flotteOk}from'./engins.js';
const hyp=Math.hypot;const E=(mot,pad,ico,txt,f)=>({mot,pad,ico,txt,f});
const veh=id=>J=>J.appeler(id);
export const CODES=[
E('BOLIDE','↑↑→→A','🏎️','Voiture de sport',veh('supercar')),
E('LIANE','←→←→A','🚌','Bus classique',veh('bus')),
E('ACCORDEON','←→←→B','🪗','Bus accordéon',veh('busart')),
E('HORSGABARIT','↓↓←→X','🚚','Convoi exceptionnel',veh('convoi')),
E('ROUTIER','↓↓←→A','🚛','Camion avec sa remorque',veh('semi')),
E('MOUSSAILLON','↓←↓→A','🚤','Vedette rapide, posée sur l\'eau la plus proche',veh('vedette')),
E('BATELIER','↓←↓→B','🛳️','Péniche, posée sur le canal le plus proche',veh('peniche')),
E('GLISSE','→↓→↓A','🛹','Overboard',veh('gyro')),
E('FUSEE','↑↑↑↓B','🎒','Jetpack (refais le code pour l\'enlever)',J=>{J.jetp=J.jetp?0:1;if(J.veh&&J.jetp)J.sortirForce();return J.jetp?'Jetpack sur le dos : garde Espace appuyé (A à la manette) pour monter.':'Jetpack rangé.'}),
E('MOULINETTE','↑↓↑↓Y','🚁','Hélicoptère',veh('helico')),
E('COUCOU','↑→↑→A','🛩️','Avion à hélice',veh('avion')),
E('MURDUSON','↑→↑→B','✈️','Avion à réaction',veh('jet')),
E('MASTOC','←←↓↓B','🛡️','Char d\'assaut',veh('char')),
E('DRACHE','↓↓↓X','🌧️','Change la météo : averse ou soleil',J=>{const p=J.e.pluie>.4?0:1;J.pluieC=p;J.e.pluie=p;J.meteoB=J.t+240;return p?'Il drache sur Lille !':'Grand soleil.'}),
E('MINUIT','←→↓Y','🌙','Change l\'heure : jour ou nuit',J=>{const n=J.e.heure>=7&&J.e.heure<20;J.e.heure=n?23.5:12;J.R.envT=-99;return n?'Il est tard, d\'un coup.':'Midi pile.'}),
E('ZOUP','↑←↓→Y','🌀','Téléportation : choisis l\'endroit sur le plan',J=>{J.ui?.teleporter?.();return''}),
E('PETARD','A→A→X','🔫','Pistolet et 60 balles',J=>arme(J,'pistolet',60)),
E('RAFALE','A→A→B','⚙️','Mitraillette et 240 balles',J=>arme(J,'mitraillette',240)),
E('LONGUEVUE','A→A→Y','🎯','Fusil à lunette et 30 balles',J=>arme(J,'sniper',30)),
E('VITAMINE','X←X→A','❤️','Santé et protection au maximum',J=>{J.e.vie=100;J.e.armure=100;if(J.veh)J.veh.pv=100;return'Frais comme un gardon.'}),
E('INCOGNITO','X←X→B','🕶️','La police t\'oublie',J=>{J.alerte=0;J.calme=0;return'Personne ne t\'a vu.'})];
const arme=(J,id,n)=>{J.prendre(id,n);J.e.arme=id;J.e.chg[id]??=0;J.rch=0;J.recharger();return''};
export const JEU_CODES={
 code(mot){mot=mot.normalize('NFD').replace(/[^A-Za-z]/g,'').toUpperCase();return this.lancerCode(CODES.find(c=>c.mot===mot))},
 lancerCode(c){if(!c)return false;if(this.mort||this.fd)return true;S.ok();const t=c.f(this);if(t)this.annonce(t,4);this.e.codes=(this.e.codes||0)+1;return true},
 // fait apparaître un véhicule au plus près et met le joueur aux commandes
 appeler(id){if(this.int)return'Sors d\'abord dans la rue, puis refais le code.';if(this.tour||this.exo)this.sortirForce(),this.tour=this.exo=null;const k=this.iT(id),t=this.Tl[k],P=this.pos();let b=null;
  if(t.eau){for(const r of[1,.55])if(!b){const l=[];for(let x=D.ext[0]+20;x<D.ext[2];x+=14)for(let y=D.ext[1]+20;y<D.ext[3];y+=14)if(type(x,y)===6)l.push([x,y,hyp(x-P.x,y-P.y)]);l.sort((a,c)=>a[2]-c[2]);for(const[x,y]of l){if(surPont(x,y,99))continue;let q=null;for(let i=0;i<18&&!q;i++){const a=i*Math.PI/18;if(flotteOk(t,x,y,a)&&flotteOk(t,x+Math.cos(a)*t.L*r,y+Math.sin(a)*t.L*r,a)&&!this.traf.l.some(v=>v.t.eau&&hyp(v.x-x,v.y-y)<(v.t.L+t.L)/2+3))q=a}if(q!==null){b=[x,y,q];break}}}if(!b)return'Pas d\'eau assez large par ici.'}
  else{const vol=t.vol==='avion',lg=t.rem?30:vol?(id==='jet'?75:48):Math.max(14,t.L*1.6),wm=t.L>7||t.W>2.3||vol?6.5:4.5;const te=(w,l)=>{let q=null,m=1e9;for(const e of A){if(!e.voit||e.zz||e.k||e.w<w||e.l<l)continue;for(let d=t.rem?26:t.L*.6+2;d<e.l-Math.max(t.L,vol?(id==='jet'?58:36):6);d+=14){const p=surArete(e,d),f=hyp(p[0]-P.x,p[1]-P.y);if(f<m){m=f;q=[e,d,p]}}}return q};let q=null;if(t.vol==='helico'){const c=clairiere(P.x,P.y,90);let ok=1;for(let i=0;i<16;i++){const x=c[0]+Math.cos(i*.3927)*6,y=c[1]+Math.sin(i*.3927)*6;if([0,5,6,8].includes(type(x,y))||cercle(x,y,1,relief(x,y)+.3)[4]>.02)ok=0}if(ok)b=[c[0],c[1],this.cam.a]}if(!b){q=te(wm,lg);if(!q||hyp(q[2][0]-P.x,q[2][1]-P.y)>160)q=te(4.6,lg)||q||te(4,10);if(!q)return'Pas la place ici.';const[e,d,p]=q,c=Math.cos(this.cam.a)*p[2]+Math.sin(this.cam.a)*p[3],s=e.u||c>=0?1:-1,o=e.u?0:e.w*.24;b=[p[0]+p[3]*o*s,p[1]-p[2]*o*s,Math.atan2(p[3]*s,p[2]*s)]}}
  if(this.veh)this.sortirForce();this.jetp=0;const loin=hyp(b[0]-P.x,b[1]-P.y);if(loin>120){this.placer(b[0],b[1],b[2])}const v=new this.Auto(k,b[0],b[1],b[2],'gare');v.mien=v.dema=v.ouv=v.garde=1;this.traf.l=this.traf.l.filter(o=>o===v||hyp(o.x-v.x,o.y-v.y)>t.L/2+o.t.L/2+(t.rem?14:1.5)||o.t.eau!==t.eau);if(t.eau)v.flotte(.01,{});else v.z=sol(v.x,v.y,relief(v.x,v.y)+1);this.traf.l.push(v);this.monter(v,1);this.cam.a=b[2];this.cam.neuf=1;return t.nom+(loin>150?' : te voilà au bord de l\'eau.'.replace(t.eau?'':' : te voilà au bord de l\'eau.',''):' !')}};
