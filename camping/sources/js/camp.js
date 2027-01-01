// Le camping : terrain, constructions, réservations, tarifs, personnel, année, météo, finances
import {THREE,T4,PI,clamp,lerp,lisse,alea,R,pris,euros,U} from './base.js';
import {Terrain,PAYS,ROUTE} from './terrain.js';
import {CAT,DECO,ARBRES,CHEMIN} from './catalogue.js';
import {DEF} from './objets.js';
import {style,tenue} from './gens.js';
import {EVTS} from './evenements.js';
export const N=48,PI0=24; // colonne du portail
export const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],LM=[31,28,31,30,31,30,31,31,30,31,30,31],JS=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
export const DEBM=LM.reduce((a,l,i)=>(a.push((a[i]||0)+l),a),[0]);
export const mois=j=>{j=((j%365)+365)%365;let m=0;while(j>=DEBM[m+1])m++;return m};
export const date=(a,an=1)=>{const j=((a%365)+365)%365,m=mois(j);return`${j-DEBM[m]+1}${j===DEBM[m]?'er':''} ${MOIS[m]}`};
export const dateC=a=>{const j=((a%365)+365)%365,m=mois(j);return`${j-DEBM[m]+1}/${String(m+1).padStart(2,'0')}`};
export const dow=a=>(((a+4)%7)+7)%7; // 1er janvier 2027 : vendredi
const interp=(t,j)=>{j=((j%365)+365)%365;const x=(j-15)/30.417+12,i=Math.floor(x)%12,u=x-Math.floor(x);return lerp(t[i],t[(i+1)%12],u)};
export const PROFILS={famille:{n:'Famille',p:.42,w:{bain:3,enfants:3,repas:1.4,ados:1.2,soiree:1,courses:1,sport:1,couvert:.6}},couple:{n:'Couple',p:.2,w:{detente:2.6,repas:2,bain:1.6,boire:1.2,courses:1,sport:.6}},amis:{n:'Groupe d’amis',p:.13,w:{soiree:3,boire:2,sport:2,bain:1.8,repas:1.3,sensation:1.4}},seniors:{n:'Retraités',p:.15,w:{detente:3,courses:1.8,repas:1.6,couvert:.8,bain:.8,boire:.8}},sportifs:{n:'Sportifs',p:.1,w:{sport:3,sensation:2,bain:1.5,repas:1.3,courses:1,detente:.8}}};
export const PART={bain:.5,enfants:.2,ados:.18,sport:.22,soiree:.35,detente:.25,repas:.42,boire:.35,courses:.65,gouter:.25,linge:.3,sensation:.12,couvert:.3,neige:.5,douche:1};
export const BESOINS={bain:'baignade',enfants:'jeux pour enfants',ados:'activités pour ados',sport:'sport',soiree:'soirées',detente:'détente',repas:'restauration',boire:'bar',courses:'épicerie',sensation:'sensations fortes',couvert:'activités à l’abri',neige:'ski'};
export const EMPL={accueil:{n:'Réceptionniste',s:62,txt:'Enregistre 14 arrivées et départs par jour.',c:['#2f6b57','#2b3a4a']},menage:{n:'Agent de ménage',s:56,txt:'7 locations par jour, sanitaires compris.',c:['#6fb0c4','#e8ecef']},tech:{n:'Agent technique',s:68,txt:'Répare les pannes et entretient les locations.',c:['#d98a2b','#2f4a6a']},vert:{n:'Jardinier',s:58,txt:'Tond, taille et ramasse les déchets.',c:['#4f8a3a','#6a5a3a']},anim:{n:'Animateur',s:60,txt:'Mini-club, tournois et soirées.',c:['#e2574c','#f2bd35']},bain:{n:'Surveillant de baignade',s:72,txt:'Surveille deux bassins. Évite les accidents.',c:['#f2c230','#c93a2c']},vente:{n:'Vendeur',s:57,txt:'Tient l’épicerie.',c:['#c9762a','#3a3f45']},cuisine:{n:'Cuisinier serveur',s:70,txt:'Tient un snack, un bar ou un restaurant.',c:['#f6f6f2','#26292c']},nuit:{n:'Gardien de nuit',s:69,txt:'Ronde de nuit : calme et sécurité.',c:['#20283c','#15181f']},com:{n:'Chargé de réservations',s:74,txt:'Relance tout seul les devis et les impayés.',c:['#5a4a8a','#2b2f3a']}};
const NOMS=['Martin','Bernard','Dubois','Thomas','Robert','Petit','Durand','Leroy','Moreau','Simon','Laurent','Lefebvre','Garcia','Roux','Fournier','Girard','Bonnet','Dupont','Lambert','Fontaine','Rousseau','Vincent','Muller','Faure','Mercier','Blanc','Guérin','Boyer','Garnier','Chevalier','Benali','Diallo','Nguyen','Lopez','Delattre','Lemaire','Carpentier','Vasseur'],ETR=[['Pays-Bas',['De Vries','Jansen','Bakker','Visser','Smit']],['Allemagne',['Schmidt','Becker','Hoffmann','Wagner','Klein']],['Belgique',['Peeters','Maes','Janssens','Claes','Lambrecht']],['Royaume-Uni',['Smith','Taylor','Wilson','Evans','Walker']],['Suisse',['Keller','Meier','Favre','Rochat']],['Italie',['Rossi','Ferrari','Greco','Conti']],['Espagne',['Ruiz','Navarro','Torres','Molina']]];
const PRE=['Léa','Hugo','Manon','Karim','Inès','Théo','Camille','Yanis','Sarah','Lucas','Nadia','Bruno','Chloé','Antoine','Fatou','Marius','Julie','Kevin','Élodie','Samuel','Agathe','Mehdi','Clara','Victor'];
export const METEO={soleil:'Soleil',nuages:'Nuageux',pluie:'Pluie',orage:'Orage',neige:'Neige',canicule:'Canicule'};
export const CRIT=[
 {t:'Un accueil ouvert',ob:1,f:C=>C.a('accueil')},
 {t:'Sanitaires suffisants pour tous les emplacements',ob:1,f:C=>C.capSan()>=C.nbSansSan()},
 {t:'Propreté du camping au-dessus de 65 %',ob:1,f:C=>C.prop>65},
 {t:'Un point de tri pour 40 hébergements',ob:2,f:C=>C.nb('tri')*40>=C.hebs.length&&C.nb('tri')>0},
 {t:'Éclairage : 6 lampes ou bornes',f:C=>C.dec.filter(d=>DECO[d.e].lum).length>=6},
 {t:'20 arbres et un camping fleuri (10 massifs)',f:C=>C.dec.filter(d=>ARBRES.includes(d.e)).length>=20&&C.dec.filter(d=>/fleur|lavande|hort|laur|jardin|tourne/.test(d.e)).length>=10},
 {t:'Laverie et bac à vaisselle',f:C=>C.a('laverie')},
 {t:'Aire de jeux pour enfants',f:C=>C.a('jeux')||C.a('gonfl')},
 {t:'Un hébergement ou un sanitaire accessible PMR',ob:3,f:C=>C.a('mhpmr')||C.a('sang')},
 {t:'Wifi dans le camping',ob:3,f:C=>C.a('wifi')},
 {t:'Une piscine ou un bassin',ob:4,f:C=>C.sert('bain')>=40},
 {t:'Épicerie ou dépôt de pain',f:C=>C.a('epicerie')},
 {t:'Un snack ou un restaurant',ob:4,f:C=>C.a('snack')||C.a('resto')},
 {t:'Réserve incendie',ob:3,f:C=>C.a('citerne')},
 {t:'Poste de sécurité et de secours',ob:4,f:C=>C.a('securite')},
 {t:'Un terrain de sport',f:C=>['multi','tennis','padel','volley'].some(k=>C.a(k))},
 {t:'Animations : un animateur et une salle ou une scène',ob:4,f:C=>C.emp.some(e=>e.t==='anim')&&(C.a('scene')||C.a('chapit')||C.a('miniclub'))},
 {t:'Un service écologique (vélos ou recharge électrique)',f:C=>C.a('velos')||C.a('recharge')},
 {t:'Un tiers de locations équipées',f:C=>C.hebs.filter(h=>CAT[h.k].loc).length>=C.hebs.length/3},
 {t:'Une piscine couverte ou un espace bien-être',ob:5,f:C=>C.a('couverte')||C.a('spa')},
 {t:'Un restaurant',ob:5,f:C=>C.a('resto')},
 {t:'Note des clients d’au moins 4 sur 5',ob:5,f:C=>C.note>=4},
];
const SEUIL=[0,5,8,12,16,20];
let NID=1;
export class Camp{
  constructor(sc,o){this.sc=sc;this.o=o;this.pays=o.pays;this.P=PAYS[o.pays];this.nom=o.nom||'Camping des Cigales';this.mode=o.mode||'libre';this.sable=this.mode==='sable';this.argent=o.argent??40000;this.n=N;this.graine=o.graine??(1+(R()*9|0));
    this.ter=new Terrain(sc,o.pays,N,this.graine);this.occ=new Int32Array(N*N);this.obj=new Map();this.dec=[];this.hebs=[];this.emp=[];this.verO=1;this.verC=1;
    this.ter.verrou=(i,j)=>{for(const[a,b]of[[i-1,j-1],[i,j-1],[i-1,j],[i,j]])if(a>=0&&b>=0&&a<N&&b<N&&this.occ[b*N+a])return true;return j>=N-1&&Math.abs(i-PI0)<3};
    this.j=o.jour??60;this.h=9;this.ouv=[...this.P.ouv];this.res=[];this.devis=[];this.avis=[];this.fichier=120;this.promos=[];this.boosts=[];this.mails=[];this.etoiles=0;this.note=3.4;this.noteN=0;this.prop=90;this.vert=80;this.pret=0;this.panneElec=0;this.hiv=false;this.debrou=false;this.visiteurs=0;this.gelA=0;
    this.tar={};for(const k in CAT)if(CAT[k].r){const r=CAT[k].r*this.P.prix;this.tar[k]=[.7,.9,1.2].map(f=>Math.round(r*f))}
    this.reg={fact:'deux',sem:10,min:2,elec:4,veh:3,animal:3,pers:5,menage:0,visite:6,acompte:30,resto:100,caution:1};
    this.auto={dern:{on:false,p:20,j:10},tot:{on:false,p:10},long:{on:false,p:12},fid:{on:false,p:8}};
    this.ic={};this.hist=[];this.moisC={};this.compte={sejours:0,nuits:0,refus:{},arr:0,bestJour:0};this.fil=[];this.evt=null;this.evtJ=0;this.stat=[];
    this.ter.fixe(PI0,N-1,this.P.base+.55);this.prev=[];for(let k=0;k<7;k++)this.prev.push(this.tireMeteo(this.j+k));this.met=this.prev[0];this.evenement=()=>{};this.majAcces()}
  // ---------------------------------------------------------- temps
  get jan(){return((this.j%365)+365)%365} get an(){return Math.floor(this.j/365)+1}
  freq(j){return interp(this.P.freq,j)} temp(j){return interp(this.P.climat,j)}
  saison(j){const f=this.freq(j),m=Math.max(...this.P.freq);return f>m*.66?2:f>m*.27?1:0}
  estOuv(j){const[a,b]=this.ouv,d=((j%365)+365)%365;return a<=b?d>=a&&d<=b:d>=a||d<=b}
  get ouvert(){return this.estOuv(this.j)&&this.a('accueil')}
  avantOuv(){for(let k=0;k<366;k++)if(this.estOuv(this.j+k))return k;return 0} avantFerm(){for(let k=this.avantOuv();k<400;k++)if(!this.estOuv(this.j+k))return k;return 200}
  procJ(d){let k=this.j;while(((k%365)+365)%365!==((d%365)+365)%365)k++;return k-this.j>330?this.j+1:k}
  jSaison(s){for(let k=0;k<365;k++){const j=this.j+k;if(this.saison(j)===s&&this.estOuv(j)&&this.saison(j+4)===s)return j}for(let k=0;k<365;k++)if(this.saison(this.j+k)===s)return this.j+k;return this.j}
  nbOuv(){let n=0;for(let k=0;k<365;k++)if(this.estOuv(k))n++;return n}
  plafond(){return Math.max(30000,Math.round((this.hebs.length*3500+25000)/5000)*5000)}
  cHiv(){return 90+this.hebs.length*14} cDeb(){return 220+this.dec.filter(d=>DECO[d.e].o).length*4} cNet(){return Math.round(40+(100-this.prop)*11)} cReno(){return Math.round(this.hebs.reduce((s,h)=>s+CAT[h.k].p*.003*(100-h.etat),0))}
  tireMeteo(j){const m=mois(j),t=this.P.climat[m]+(R()-.5)*8,p=this.P.pluie[m]/100;let k=R()<p?(t<1?'neige':t>21&&R()<.45?'orage':'pluie'):R()<.3?'nuages':'soleil';const c=Math.round(t+(k==='soleil'?2:k==='nuages'?0:-3));if(k==='soleil'&&c>=32)k='canicule';return{k,t:c}}
  // ---------------------------------------------------------- grille
  k(i,j){return j*N+i} dans(i,j){return i>=0&&j>=0&&i<N&&j<N}
  taille(k,r){const[w,d]=CAT[k].t;return r%2?[d,w]:[w,d]}
  estChemin(i,j){return this.dans(i,j)&&!!CHEMIN[this.ter.sol[j*N+i]]&&!this.occ[j*N+i]}
  peut(k,i,j,r){const d=CAT[k],[w,l]=this.taille(k,r);let a=1e9,b=-1e9,eau=0,bord=0;if(d.uniq&&this.nb(k,1))return{ok:0,r:'Un seul suffit'};
    for(let y=j;y<j+l;y++)for(let x=i;x<i+w;x++){if(!this.dans(x,y))return{ok:0,r:'Hors du terrain'};if(this.occ[y*N+x])return{ok:0,r:'Place déjà prise'};if(CHEMIN[this.ter.sol[y*N+x]]&&!this.libreTerre?.(x,y))return{ok:0,r:'Un chemin passe ici'};if(this.ter.eau[y*N+x]>-90)eau++}
    if(d.eauB){for(let y=j-1;y<=j+l;y++)for(let x=i-1;x<=i+w;x++)if(this.dans(x,y)&&this.ter.eau[y*N+x]>-90)bord++;if(!bord)return{ok:0,r:'À poser au bord de l’eau'}}else if(eau)return{ok:0,r:'Il y a de l’eau'};
    const fx=[];for(let y=j;y<=j+l;y++)for(let x=i;x<=i+w;x++){const h=this.ter.hc(x,y);a=Math.min(a,h);b=Math.max(b,h);if(this.ter.verrou(x,y))fx.push(h)}if(b-a>(d.eauB?6:4))return{ok:0,r:'Terrain trop en pente : aplanis-le'};
    let y0=d.eauB?this.ter.P.mer>-40?this.ter.P.mer+.1:b:this.moy(i,j,w,l);if(fx.length){const m=fx.reduce((s,v)=>s+v,0)/fx.length;if(fx.some(v=>Math.abs(v-m)>.45))return{ok:0,r:'Les voisins sont à des hauteurs différentes'};if(!d.eauB)y0=m}
    let vol=0;for(let y=j;y<=j+l;y++)for(let x=i;x<=i+w;x++)vol+=Math.abs(this.ter.hc(x,y)-y0);const t=d.eauB?0:Math.round(vol*14);const arb=this.dec.filter(q=>this.dansRect(q,i,j,w,l)).length;
    const c=d.p+t;if(!this.sable&&c>this.argent)return{ok:0,r:`Il faut ${euros(c)}`,c};if(d.hiv&&this.pays!=='montagne')return{ok:0,r:'Seulement à la montagne'};return{ok:1,c,t,y:y0,arb}}
  moy(i,j,w,l){let s=0,n=0;for(let y=j;y<=j+l;y++)for(let x=i;x<=i+w;x++){s+=this.ter.hc(x,y);n++}return s/n}
  dansRect(q,i,j,w,l){const x=this.ter.mx(i),z=this.ter.mx(j);return q.x>x-.3&&q.x<x+w*T4+.3&&q.z>z-.3&&q.z<z+l*T4+.3}
  pose(k,i,j,r,o={}){const d=CAT[k],p=o.force?{ok:1,c:0,y:o.y??this.moy(i,j,...this.taille(k,r))}:this.peut(k,i,j,r);if(!p.ok)return null;const[w,l]=this.taille(k,r);if(!o.gratuit)this.paye(p.c,'travaux');
    if(!d.eauB){for(let y=j;y<=j+l;y++)for(let x=i;x<=i+w;x++){if(x>0&&y>0&&x<N&&y<=N-1&&!this.ter.verrou(x,y))this.ter.h[y*(N+1)+x]=p.y}this.ter.majH(i-1,j-1,i+w+1,j+l+1)}
    const avant=this.dec.length;this.dec=this.dec.filter(q=>!this.dansRect(q,i,j,w,l));
    const id=o.id||NID++;NID=Math.max(NID,id+1);const q={id,k,i,j,r,w,l,x:this.ter.mx(i+w/2),z:this.ter.mx(j+l/2),y:p.y,a:r*PI/2,etat:o.etat??100,sale:0,panne:0,ch:o.instant||this.sable||o.gratuit?0:d.j,ferme:0,sy:1};if(d.c==='heb'){this.hebs.push(q);q.num=o.num??1+Math.max(0,...this.hebs.map(h=>h.num||0))}
    for(let y=j;y<j+l;y++)for(let x=i;x<i+w;x++){this.occ[y*N+x]=id;if(!['parking','vidange','recharge','lagon','volley','jeux','petanque'].includes(k))this.ter.couv[y*N+x]=d.empl?0:1;else this.ter.couv[y*N+x]=1}this.obj.set(id,q);this.ter.majSol();this.change();return q}
  retire(q){if(q.k==='accueil'&&this.res.some(r=>r.s==='la'))return'Des clients sont encore là';if(q.num&&this.res.some(r=>r.u===q.id&&r.s==='la'))return'Cet hébergement est occupé';if(q.num)for(const r of this.res)if(r.u===q.id&&r.s==='ok'){const u=this.trouve(r.k,r.d,r.f,q.id);if(u)r.u=u.id;else{r.s='annulee';this.paye(r.paye,'locations');this.info(`Séjour ${r.nom} annulé et remboursé`,'mal')}}
    for(let y=q.j;y<q.j+q.l;y++)for(let x=q.i;x<q.i+q.w;x++){this.occ[y*N+x]=0;this.ter.couv[y*N+x]=0}this.obj.delete(q.id);this.hebs=this.hebs.filter(h=>h!==q);q.mort=1;this.ter.majSol();if(!this.sable)this.gagne(Math.round(CAT[q.k].p*.4*q.etat/100),'travaux');this.change();return''}
  deplace(q,i,j,r){for(let y=q.j;y<q.j+q.l;y++)for(let x=q.i;x<q.i+q.w;x++)this.occ[y*N+x]=0;const u=CAT[q.k].uniq;CAT[q.k].uniq=0;const p=this.peut(q.k,i,j,r);CAT[q.k].uniq=u;for(let y=q.j;y<q.j+q.l;y++)for(let x=q.i;x<q.i+q.w;x++)this.occ[y*N+x]=q.id;return p}
  peint(i,j,s){if(!this.dans(i,j)||this.occ[j*N+i])return 0;if(this.ter.sol[j*N+i]===s||this.ter.eau[j*N+i]>-90&&s!==2)return 0;const pr={11:6,12:14,7:18,14:16,1:2,2:4,0:3}[s]||3;if(!this.sable&&this.argent<pr)return-1;this.paye(pr,'travaux');this.ter.sol[j*N+i]=s;if(CHEMIN[s]){this.dec=this.dec.filter(q=>DECO[q.e].bord||!this.dansRect(q,i+.1,j+.1,.8,.8));
      // pente adoucie le long des chemins
      }this.ter.majSol();this.change();return 1}
  ajDec(e,x,z,a=0,s=1,gratuit){const d=DECO[e];if(!gratuit){if(!this.sable&&this.argent<d.p)return null;this.paye(d.p,'travaux')}const q={e,x,z,a,s,y:this.ter.haut(x,z)};this.dec.push(q);this.verO++;return q}
  change(){this.verO++;this.verC++;this.champs=new Map();this.majAcces();for(const q of this.dec)q.y=this.ter.haut(q.x,q.z)}
  majAcces(){const a=this.acc=new Uint8Array(N*N),f=[];for(let i=PI0-1;i<=PI0+1;i++)if(this.estChemin(i,N-1)){a[(N-1)*N+i]=1;f.push(i,N-1)}while(f.length){const j=f.pop(),i=f.pop();for(const[x,y]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]])if(this.estChemin(x,y)&&!a[y*N+x]){a[y*N+x]=1;f.push(x,y)}}for(const q of this.obj.values())q.lie=this.bords(q).some(([i,j])=>a[j*N+i])}
  bords(q){const o=[];for(let x=q.i;x<q.i+q.w;x++)o.push([x,q.j-1],[x,q.j+q.l]);for(let y=q.j;y<q.j+q.l;y++)o.push([q.i-1,y],[q.i+q.w,y]);return o.filter(([i,j])=>this.dans(i,j)&&!this.occ[j*N+i])}
  // champ de distance vers un objet ; auto : voitures sur les chemins
  champ(q,auto){const c=q==='sortie'?'s'+!!auto:q.id+(auto?'v':'p');let f=this.champs.get(c);if(f)return f;f=new Float32Array(N*N).fill(1e9);const T=q==='sortie'?[[PI0,N-1]]:this.bords(q);const P=[];for(const[i,j]of T){const on=this.estChemin(i,j);if(auto&&!on&&T.some(([a,b])=>this.estChemin(a,b)))continue;if(this.ter.eau[j*N+i]>-90)continue;f[j*N+i]=0;P.push(j*N+i)}const co=k=>this.occ[k]?1e9:this.ter.eau[k]>-90?1e9:CHEMIN[this.ter.sol[k]]?1:auto?9:2.6;
    while(P.length){let b=0;if(P.length>1)for(let a=1;a<Math.min(P.length,40);a++)if(f[P[a]]<f[P[b]])b=a;const k=P[b];P[b]=P[P.length-1];P.pop();const i=k%N,j=k/N|0;for(const[x,y]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]])if(this.dans(x,y)){const m=y*N+x,v=f[k]+co(m);if(v<f[m]-1e-4&&v<1e8){f[m]=v;P.push(m)}}}this.champs.set(c,f);return f}
  // ---------------------------------------------------------- équipements
  nb(k,tous){let n=0;for(const q of this.obj.values())if(q.k===k&&(tous||!q.ch&&!q.ferme))n++;return n} a(k){return this.nb(k)>0}
  actif(q){return!q.ch&&!q.ferme&&!q.panne}
  sert(b){let s=0;for(const q of this.obj.values()){const d=CAT[q.k];if(d.s&&d.s[b]&&this.actif(q))s+=d.s[b]*(d.emp&&!this.tenu(d.emp)?.4:1)*(b==='bain'&&!CAT[q.k].ch&&this.met.t<17?.15:1)}return s}
  tenu(t){const n=this.pres(t);let m=0;for(const q of this.obj.values())if(CAT[q.k].emp===t&&!q.ch)m++;return n>=Math.ceil(m/(t==='anim'?2:1)*.5)&&n>0}
  capSan(){let s=0;for(const q of this.obj.values())if(CAT[q.k].san&&!q.ch)s+=CAT[q.k].san;return s}
  nbSansSan(){return this.hebs.filter(h=>!CAT[h.k].own).length}
  kw(){let s=0;for(const q of this.obj.values()){const d=CAT[q.k];if(d.e&&!q.ch)s+=d.e*(d.c==='heb'?(this.occupee(q)?1:.05):this.ouvert?.85:.15)}return s*(this.temp(this.j)<6?1.35:1)}
  kwMax(){let s=0;for(const q of this.obj.values())if(CAT[q.k].e)s+=CAT[q.k].e;return s} kva(){return 36+this.nb('transfo')*60}
  attrait(pr){const w=PROFILS[pr].w;let s=0,t=0;for(const b in w){t+=w[b];s+=w[b]*Math.min(1,this.sert2(b)/ (b==='couvert'?1:18))}return s/t}
  sert2(b){let s=0;for(const q of this.obj.values()){const d=CAT[q.k];if(d.s&&d.s[b]&&!q.ch)s+=d.s[b]}return s}
  ombre(q){let n=0;for(const d of this.dec)if(DECO[d.e].o&&Math.hypot(d.x-q.x,d.z-q.z)<11)n++;return Math.min(1,n/3)}
  beau(q){let n=0;for(const d of this.dec)if(Math.hypot(d.x-q.x,d.z-q.z)<15)n+=DECO[d.e].b||0;return clamp(n/16,-1,1)}
  // ---------------------------------------------------------- argent
  ecrit(v,c){this.moisC[c]=(this.moisC[c]||0)+v;this.jourC=(this.jourC||0)+v}
  gagne(v,c){if(!v)return;this.argent+=v;this.ecrit(v,c)} paye(v,c){if(!v)return;if(!this.sable||c==='locations')this.argent-=v;this.ecrit(-v,c)}
  info(t,k='',q){this.fil.unshift({t,k,j:this.j,q});if(this.fil.length>60)this.fil.pop();this.evenement('info',{t,k,q})}
  // ---------------------------------------------------------- tarifs
  prixNuit(k,j){return this.tar[k][this.saison(j)]}
  remise(k,d,f,ctx={}){let p=ctx.p||0,t=ctx.p?[ctx.n||'offre']:[];const av=d-this.j;for(const q of this.promos)if((!q.k||q.k===k)&&d>=q.de&&d<=q.a&&q.p>p){p=q.p;t=[q.n]}const A=this.auto;if(A.dern.on&&av<=A.dern.j&&A.dern.p>p){p=A.dern.p;t=['dernière minute']}if(A.tot.on&&av>90&&A.tot.p>p){p=A.tot.p;t=['réservation tôt']}let c=0;if(f-d>=7){c=this.reg.fact==='nuit'?0:this.reg.sem;if(A.long.on&&f-d>=12)c=Math.max(c,A.long.p)}if(ctx.fid&&A.fid.on)c+=A.fid.p;return{p:Math.min(75,p+c),t:t[0]}}
  prix(k,d,f,ctx={}){const R0=this.remise(k,d,f,ctx),D=CAT[k],g=this.reg;let n=0;for(let j=d;j<f;j++)n+=this.prixNuit(k,j);const nu=f-d;const br=n;n=Math.round(n*(1-R0.p/100));let sup=0;const pe=ctx.pers||2;if(D.empl&&D.elec)sup+=g.elec*nu;if(D.empl)sup+=g.veh*nu+Math.max(0,pe-2)*g.pers*nu;if(ctx.animal)sup+=g.animal*nu;if(D.loc)sup+=g.menage;return{tot:n+sup,base:br,loc:n,sup,p:R0.p,t:R0.t}}
  ref(k,d,f,pr,pers){const D=CAT[k];let n=0;for(let j=d;j<f;j++){const s=this.freq(j)/Math.max(...this.P.freq);n+=D.r*this.P.prix*(.66+.62*Math.pow(clamp(s,0,1),.8))}const q=.74+.065*this.etoiles+.15*(this.note-3.2)+.34*this.attrait(pr);if(f-d>=7)n*=.93;let sup=0;const nu=f-d;if(D.empl)sup+=(D.elec?4:0)*nu+3*nu+Math.max(0,pers-2)*5*nu;return n*q+sup}
  // ---------------------------------------------------------- réservations
  dispo(k,j){const D=CAT[k];return D.ch||D.empl===2||this.temp(j)>=6.5}
  libre(u,d,f,sauf){if(u.ch>d-this.j&&u.ch>0||u.ferme||!u.lie)return false;const l=this.parU?.get(u.id);if(l)for(const r of l)if(r!==sauf&&r.d<f&&r.f>d)return false;return true}
  indexe(){this.parU=new Map();for(const r of this.res)if(r.s==='ok'||r.s==='la'){let l=this.parU.get(r.u);if(!l)this.parU.set(r.u,l=[]);l.push(r)}}
  trouve(k,d,f,sauf){let b=null,bs=1e9;for(const u of this.hebs){if(u.k!==k||u.id===sauf||!this.libre(u,d,f))continue;let g=60;for(const r of this.parU.get(u.id)||[]){if(r.f<=d)g=Math.min(g,d-r.f);if(r.d>=f)g=Math.min(g,r.d-f)}if(g<bs){bs=g;b=u}}return b}
  occupee(q){const l=this.parU?.get(q.id);return l&&l.find(r=>r.s==='la')}
  demande(ctx={}){const C=this.compte;let d;for(let e=0;e<14;e++){let a;if(ctx.de!==undefined)a=ctx.de+(R()*(ctx.a-ctx.de+1)|0);else{const u=R();a=u<.34?1+R()*14:u<.7?14+R()*46:60+R()*110}d=Math.max(this.j+1,this.j+(ctx.de!==undefined?a-this.j:Math.floor(a)));if(!this.estOuv(d)){d=null;continue}const f=this.freq(d)/Math.max(...this.P.freq),we=dow(d)===5?1:dow(d)===4?.75:.5;if(R()<(.04+f)*we*1.3)break;d=null}if(d==null)return;
    let u=R(),pr='famille';for(const k in PROFILS){u-=PROFILS[k].p;if(u<0){pr=k;break}}const ete=this.freq(d)>.7*Math.max(...this.P.freq);if(pr==='famille'&&!ete&&R()<.5)pr=pris(['couple','seniors','sportifs']);const et=R()<.34?pris(ETR):null;const pers=pr==='famille'?3+(R()*3|0):pr==='amis'?3+(R()*4|0):2;
    const ty=[...new Set(this.hebs.filter(h=>!h.ferme&&h.lie).map(h=>h.k))];if(!ty.length)return;const passe=this.pays==='vague'&&R()<.6||R()<.25;let nu=passe?1+(R()*3|0):dow(d)===5||ete?(R()<.3?14:7):2+(R()*5|0);if(CAT.nu&&R()<.0)nu=3;let f=d+nu;while(f>d+1&&!this.estOuv(f-1))f--;nu=f-d;if(nu<this.reg.min)nu=this.reg.min,f=d+nu;if(this.reg.fact==='semaine'&&nu<7){if(R()<.55){this.refus('veut moins d’une semaine');return}nu=7;f=d+7}
    const bu=R();const poss=ty.filter(k=>CAT[k].cap>=pers&&this.dispo(k,d)&&(pr!=='seniors'||k!=='cabane'));if(!poss.length){this.refus(pers>4?'trop petit pour le groupe':'pas chauffé à cette saison');return}poss.sort((a,b)=>CAT[a].r-CAT[b].r);let k=ctx.k&&poss.includes(ctx.k)?ctx.k:poss[Math.min(poss.length-1,bu*poss.length|0)];
    if(R()<.1){const veut=pris(['mh2','chalet','conf','cabane','camcar','lodge']);if(!ty.includes(veut)){this.refus('cherchait : '+CAT[veut].n.toLowerCase());return}}
    let un=this.trouve(k,d,f);if(!un)for(const q of poss)if(Math.abs(CAT[q].r-CAT[k].r)<CAT[k].r*.45&&(un=this.trouve(q,d,f))){k=q;break}if(!un){this.refus('complet');return}
    const ani=R()<.17,fid=R()<Math.min(.3,C.sejours/400);const cx={pers,animal:ani,fid,p:ctx.p,n:ctx.n};const p=this.prix(k,d,f,cx),ref=this.ref(k,d,f,pr,pers);const ra=p.tot/ref,P=1/(1+Math.exp((ra-1.14)*6.5));const r={id:NID++,nom:et?pris(et[1]):pris(NOMS),pays:et?et[0]:'France',pr,pers,k,u:un.id,d,f,prix:p.tot,base:p.base,rem:p.p,ani,fid,sat:62,s:'ok',paye:0,ass:R()<.3,ve:CAT[k].empl===2?'campingcar':CAT[k].empl?(k==='nu'?(R()<.75?'tente':'caravane'):R()<.45?'tente':R()<.6?'caravane':'campingcar'):'voiture',ha:13.5+R()*5.5,hd:8+R()*2.8,ra,cv:R()*7|0,vu:{}};
    const x=R();if(x<P)this.confirme(r);else if(x<P+.34){r.s='devis';r.lim=this.j+9+(R()*6|0);r.rel=0;this.devis.push(r)}else this.refus(ra>1.05?'trop cher':'a choisi un autre camping')}
  refus(t){const c=this.compte.refus;c[t]=(c[t]||0)+1}
  confirme(r){r.s='ok';r.jr=this.j;this.res.push(r);let l=this.parU.get(r.u);if(!l)this.parU.set(r.u,l=[]);l.push(r);const a=Math.round(r.prix*this.reg.acompte/100);r.paye=a;this.gagne(a,'locations');r.imp=this.reg.acompte<100&&R()<.07?1:0;this.fichier++;this.evenement('resa',r)}
  relance(r,p=0){r.rel=(r.rel||0)+1;if(r.s==='devis'){if(r.relJ===this.j)return 0;r.relJ=this.j;const u=this.obj.get(r.u);if(!u||!this.libre(u,r.d,r.f)){const v=this.trouve(r.k,r.d,r.f);if(!v)return-1;r.u=v.id}const c=this.prix(r.k,r.d,r.f,{pers:r.pers,animal:r.ani,fid:r.fid,p:Math.max(p,r.rem),n:'relance'});const ra=c.tot/this.ref(r.k,r.d,r.f,r.pr,r.pers);const P=(1/(1+Math.exp((ra-1.16)*6.5)))*.62/Math.sqrt(r.rel);if(R()<P){r.prix=c.tot;r.rem=c.p;this.devis=this.devis.filter(q=>q!==r);this.confirme(r);return 1}if(r.rel>=3){this.devis=this.devis.filter(q=>q!==r);return-1}return 0}if(r.imp){if(R()<.82){r.imp=0;const s=r.prix-r.paye;r.paye=r.prix;this.gagne(s,'locations');return 1}}return 0}
  annule(r,parClient=1){r.s='annulee';const l=this.parU.get(r.u);if(l)l.splice(l.indexOf(r),1);if(!parClient||r.ass){this.paye(r.paye,'locations')}this.info(`${r.nom} annule son séjour du ${dateC(r.d)}${parClient&&!r.ass?`, tu gardes ${euros(r.paye)}`:''}`,'mal')}
  offre(r,p){if(r.s!=='ok')return;const v=Math.round(r.prix*p/100);r.prix-=v;r.rem=Math.min(90,r.rem+p);if(r.paye>r.prix){this.paye(r.paye-r.prix,'locations');r.paye=r.prix}r.bonus=(r.bonus||0)+p*.45}
  bouge(r,u){if(!this.libre(u,r.d,r.f,r))return false;const l=this.parU.get(r.u);l.splice(l.indexOf(r),1);r.u=u.id;r.k=u.k;let m=this.parU.get(u.id);if(!m)this.parU.set(u.id,m=[]);m.push(r);return true}
  // ---------------------------------------------------------- campagnes
  campagne(c){const{cible,p,de,a,n}=c;const nb={clients:Math.max(60,this.fichier),news:420+this.fichier*.5,ce:260,reseaux:1500,etranger:900,radio:2600}[cible],cout={clients:15,news:45,ce:60,reseaux:180,etranger:240,radio:520}[cible],t={clients:.05,news:.022,ce:.03,reseaux:.0085,etranger:.012,radio:.007}[cible];if(!this.sable&&this.argent<cout)return null;this.paye(cout,'publicité');const rec=this.mails.filter(m=>this.j-m.j<21&&m.cible===cible).length;const fat=Math.pow(.55,rec);const q=nb*t*(1+p*.045)*fat*(.7+.12*this.note);this.boosts.push({n:q,t:10,j0:this.j,cible,p,de,a,nom:n});const m={j:this.j,cible,p,de,a,n,nb:Math.round(nb),ouv:Math.round(nb*(.24+R()*.16)*Math.sqrt(fat)),dem:0,cout,fat};this.mails.unshift(m);this.boosts[this.boosts.length-1].m=m;return m}
  // places libres des prochains jours
  restes(nj=14){let l=0,t=0;for(let d=1;d<=nj;d++){const j=this.j+d;if(!this.estOuv(j))continue;for(const u of this.hebs){if(!this.dispo(u.k,j))continue;t++;if(this.libre(u,j,j+1))l++}}return{l,t}}
  occ0(j){let n=0,t=0;for(const u of this.hebs){if(u.ch)continue;t++;if(!this.libre(u,j,j+1)&&u.lie)n++}return t?n/t:0}
  // ---------------------------------------------------------- personnel
  embauche(t,annee){const e={id:NID++,t,nom:pris(PRE),an:!!annee,jours:[1,1,1,1,1,0,0],moral:80,s:EMPL[t].s,st:tenue(style(),...EMPL[t].c)};if(['accueil','menage','cuisine','bain','anim'].includes(t)){const k=this.emp.filter(x=>x.t===t).length%3;e.jours=[[1,0,0,1,1,1,1],[1,1,1,0,0,1,1],[0,1,1,1,1,1,0]][k]}if(t==='nuit')e.jours=[0,0,1,1,1,1,1];this.emp.push(e);this.verE=(this.verE||0)+1;return e}
  travaille(e,j=this.j){return!!e.jours[dow(j)]&&(e.an||this.estOuv(j))}
  pres(t){return this.emp.reduce((s,e)=>s+(e.t===t&&this.travaille(e)?.6+e.moral/200:0),0)}
  // ---------------------------------------------------------- classement
  classement(){const r=CRIT.map(c=>({t:c.t,ob:c.ob,ok:!!c.f(this)}));const n=r.filter(c=>c.ok).length;let e=0;for(let s=1;s<=5;s++)if(n>=SEUIL[s]&&r.every(c=>c.ok||!c.ob||c.ob>s))e=s;else break;return{r,n,e,seuil:SEUIL}}
  visite(){const c=this.classement();this.paye(650,'administratif');this.etoiles=c.e;this.evenement('classe',c.e);return c.e}
  // ---------------------------------------------------------- une journée
  maj(dh,muet){let r=dh;while(r>0){const q=Math.min(r,.5);r-=q;const h0=this.h;this.h+=q;this.heure(h0,this.h,muet);if(this.h>=24){this.h-=24;this.nuit(muet)}}}
  heure(h0,h1,muet){for(const r of this.res){if(r.s==='ok'&&r.d<=this.j&&r.ha<=h1&&r.ha>=(r.d<this.j?0:h0-.5))this.arrive(r,muet);else if(r.s==='la'&&r.f<=this.j&&r.hd<=h1)this.part(r,muet)}}
  arrive(r,muet){const u=this.obj.get(r.u);if(!u||!this.ouvert){if(!u||!this.estOuv(this.j))return this.annule(r,0)}if(r.imp&&R()<.45){r.s='annulee';const l=this.parU.get(r.u);l.splice(l.indexOf(r),1);this.info(`${r.nom} n’est pas venu et n’avait pas payé le solde`,'mal');return}r.s='la';this.gagne(r.prix-r.paye,'locations');r.paye=r.prix;r.imp=0;this.ajArr=(this.ajArr||0)+1;this.compte.arr++;if(u.sale){r.sat-=16;r.vu.sale=1;u.sale=0}if(u.panne){r.sat-=8}r.sat+=r.bonus||0;this.evenement('arrive',{r,muet})}
  part(r,muet){r.s='fini';const u=this.obj.get(r.u);if(u&&CAT[u.k].loc)u.sale=1;const l=this.parU.get(r.u);if(l)l.splice(l.indexOf(r),1);this.ajArr=(this.ajArr||0)+.6;this.compte.sejours++;this.compte.nuits+=r.f-r.d;r.et=clamp(Math.round((r.sat/100*4.6+.5+(R()-.5)*.7)*2)/2,1,5);if(R()<.72)this.noter(r);if(r.sat>80)this.fichier++;this.evenement('part',{r,muet})}
  noter(r){const a={nom:r.nom,pays:r.pays,et:r.et,j:this.j,k:r.k,t:this.texte(r)};this.avis.unshift(a);if(this.avis.length>80)this.avis.pop();const l=this.avis.slice(0,40);this.note=(l.reduce((s,x)=>s+x.et,0)+3.4*4)/(l.length+4)}
  texte(r){const v=r.vu,b=[],m=[];if(v.sale)m.push('hébergement pas nettoyé à l’arrivée');if(v.san)m.push('pas assez de sanitaires');if(v.prop)m.push('le camping est sale');if(v.bruit)m.push('beaucoup trop de bruit la nuit');if(v.panne)m.push('panne jamais réparée');if(v.chaud)m.push('on étouffe, il manque de l’ombre et de l’eau');if(v.chantier)m.push('des travaux pendant nos vacances');if(v.elec)m.push('coupures de courant');if(v.attente)m.push('longue attente à l’accueil');if(v.cher)m.push('cher pour ce que c’est');if(v.pluie)m.push('rien à faire quand il pleut');if(v.manque)m.push(`il manque : ${BESOINS[v.manque]||v.manque}`);if(v.bain)b.push('les enfants ont adoré la baignade');if(v.beau)b.push('cadre magnifique et fleuri');if(v.calme)b.push('très calme');if(v.anim)b.push('équipe d’animation au top');if(v.resto)b.push('on a très bien mangé');if(v.net)b.push('tout était impeccable');const c=(l,n)=>l.slice(0,n).join(', ');let t=r.et>=4?c(b,2)||'très bon séjour':r.et>=3?(c(b,1)?c(b,1)+', mais ':'')+(c(m,1)||'séjour correct'):c(m,2)||'séjour décevant';return t[0].toUpperCase()+t.slice(1)+'.'}
  nuit(muet){ // bilan de la journée écoulée puis nouveau jour
    const ouv=this.ouvert,la=this.res.filter(r=>r.s==='la'),pers=la.reduce((s,r)=>s+r.pers,0)+(this.visiteurs||0),m=this.met,ab=[...this.obj.values()];this.pers=pers;
    // personnel et moral
    for(const e of this.emp){if(this.travaille(e))this.paye(e.s,'salaires');const n=e.jours.reduce((a,b)=>a+b,0);e.moral=clamp(e.moral+(n>5?-.7:n<5?.35:.12)+(this.argent<0?-.5:0),15,100);if(e.moral<22&&R()<.05){this.info(`${e.nom} (${EMPL[e.t].n.toLowerCase()}) démissionne, trop fatigué`,'mal');e.parti=1}}if(this.emp.some(e=>e.parti)){this.emp=this.emp.filter(e=>!e.parti);this.verE++}
    // accueil
    const capA=5+this.pres('accueil')*14,att=Math.max(0,(this.ajArr||0)-capA);this.ajArr=0;
    // ménage
    let cap=2+this.pres('menage')*7-(this.menF||0);this.menF=0;for(const q of ab)if(CAT[q.k].san&&ouv)cap-=CAT[q.k].san>20?2:1;const sales=this.hebs.filter(h=>h.sale).sort((a,b)=>this.proch(a)-this.proch(b));const capS=cap;for(const q of sales){if(cap<1)break;q.sale=0;cap--}this.capM=capS;
    // pannes et usure
    const atel=this.a('technique')?2:1;let rep=Math.max(0,(.35+this.pres('tech')*1.7)*atel-(this.tecF||0));this.tecF=0;for(const q of ab){if(q.ch)continue;const d=CAT[q.k],us=d.c==='heb'?(this.occupee(q)?.11:.025):d.c==='decor'?0:ouv?.09:.03;q.etat=Math.max(0,q.etat-us);if(!q.panne&&d.p>1500&&(ouv||d.ch)&&R()<.0022*(1+(100-q.etat)/22))this.casse(q)}for(const q of ab.filter(q=>q.panne).sort((a,b)=>b.panne-a.panne)){if(rep>=1||rep>0&&R()<rep){q.panne=0;rep--;this.paye(25,'entretien')}else q.panne++}if(rep>0)for(const q of ab.sort((a,b)=>a.etat-b.etat).slice(0,Math.ceil(rep*2)))q.etat=Math.min(100,q.etat+.9);
    // propreté et espaces verts
    const tri=this.nb('tri')*40,sous=Math.max(0,this.hebs.length-tri)*.06;this.prop=clamp(this.prop-(ouv?(pers*.062+sous*(pers>0?1:0))*(.45+this.prop/160):.15)+this.pres('menage')*1.1+this.pres('vert')*1.8+.5+Math.max(0,capS-sales.length)*.25,0,100);const pousse=m.t>8?clamp((m.t-6)/14,0,1)*(1.1+this.hebs.length*.022):.1;this.vert=clamp(this.vert-pousse+this.pres('vert')*3.4+.45,0,100);
    // services payants
    let aff=0;if(ouv&&pers)for(const q of ab){const d=CAT[q.k];if(!d.g||!this.actif(q))continue;const b=Object.keys(d.s||{detente:1})[0],c=d.s?d.s[b]:12,tot=this.sert2(b)||1;let us=Math.min(1,pers*(PART[b]||.2)/tot);if(q.k==='ski')us=this.temp(this.j)<4?Math.min(1,pers*.45/60):0;if(d.emp&&!this.tenu(d.emp))us*=.35;if(q.k==='glacier')us*=clamp((m.t-14)/12,0,1.3);if(d.c==='resto'&&d.emp!=='vente'){const pr=this.reg.resto/100;us*=clamp(1.75-pr*.75,0,1.3)*pr}const v=d.g*2.5*us*(.85+R()*.3);q.gain=(q.gain||0)+v;aff+=v;this.gagne(v,d.c==='resto'?'restauration':'loisirs')}
    // visiteurs à la journée
    this.visiteurs=0;if(ouv){const at=this.sert2('bain')*.35+this.sert2('enfants')*.15+this.sert2('soiree')*.06;const v=Math.min(at*this.freq(this.j)*clamp(1.9-this.reg.visite*.14,0,1.6)*(m.k==='pluie'||m.k==='orage'?.25:1)*(.6+R()*.5),6+this.nb('parking')*42);this.visiteurs=Math.round(v);this.gagne(this.visiteurs*this.reg.visite,'visiteurs')}
    // charges
    let co=8+this.hebs.length*.8;for(const q of ab)if(!q.ch)co+=(CAT[q.k].k||0)*(ouv?1:.25);this.paye(co,'entretien');const kw=this.kw();this.paye(kw*(ouv?.95:.5)+(this.temp(this.j)<5&&ouv?la.length*1.6:0),'énergie');if(this.pret)this.paye(this.pret*.05/365,'banque');
    const pan=kw>this.kva();this.coup=pan;
    // satisfaction
    if(la.length)this.satisfait(la,pers,att,m,pan);
    // accident de baignade
    const nbB=ab.filter(q=>CAT[q.k].nage&&!q.ch).length;this.sansBain=nbB>0&&this.pres('bain')<Math.ceil(nbB/2)*.6;
    // chantiers
    for(const q of ab)if(q.ch>0){q.ch=Math.max(0,q.ch-1);if(!q.ch){this.info(`${CAT[q.k].n}${q.num?' n° '+q.num:''} : chantier terminé`,'ok',q);this.verO++}}
    // gel
    if(!ouv&&!this.hiv&&m.t<-1&&this.pays!=='x'&&R()<.05){const q=pris(this.hebs.filter(h=>CAT[h.k].own).concat(ab.filter(q=>CAT[q.k].san)));if(q){this.casse(q);this.info(`Canalisation gelée : ${CAT[q.k].n.toLowerCase()}. L’hivernage l’aurait évité`,'mal',q)}}
    this.occJ=this.hebs.length?la.length/this.hebs.length:0;this.stat.push({j:this.j,o:this.occJ,a:this.argent,n:this.note,b:this.jourC||0});if(this.stat.length>730)this.stat.shift();this.compte.bestJour=Math.max(this.compte.bestJour,la.length);const bj=this.jourC||0;this.jourC=0;
    // jour suivant
    const m0=mois(this.j),o0=this.estOuv(this.j);this.j++;this.prev.shift();this.prev.push(this.tireMeteo(this.j+6));this.met=this.prev[0];if(mois(this.j)!==m0){const re=Object.entries(this.moisC).reduce((s,[k,v])=>s+(k==='travaux'?0:v),0);if(re>400)this.paye(Math.round(re*.25),'impôts');this.hist.push({j:this.j-1,m:m0,c:this.moisC});if(this.hist.length>36)this.hist.shift();this.moisC={};this.evenement('mois',this.hist[this.hist.length-1])}
    const o1=this.estOuv(this.j);if(o1&&!o0){this.info(this.a('accueil')?'Le camping ouvre ses portes':'La saison commence, mais il n’y a pas d’accueil','ok');this.evenement('ouvre')}if(!o1&&o0){for(const r of this.res)if(r.s==='la')this.part(r,1);this.hiv=false;this.debrou=false;this.info('Fermeture du camping. Pense à l’hivernage, aux travaux et aux relances par mail','');this.evenement('ferme')}
    this.promos=this.promos.filter(p=>p.a>=this.j);this.res=this.res.filter(r=>r.s==='ok'||r.s==='la'||r.s==='fini'&&this.j-r.f<12);this.marche();this.indexe();if(!this.evt&&!muet&&this.j>this.evtJ)this.hasard();this.verD=(this.verD||0)+1;this.evenement('jour',{b:bj,muet})}
  proch(u){let b=999;for(const r of this.parU.get(u.id)||[])if(r.d>=this.j)b=Math.min(b,r.d-this.j);return b}
  casse(q){if(q.panne)return;q.panne=1;this.info(`Panne : ${CAT[q.k].n.toLowerCase()}${q.num?' n° '+q.num:''}`,'mal',q)}
  satisfait(la,pers,att,m,pan){const san=this.capSan()*3.2,sansS=la.filter(r=>!CAT[r.k].own).reduce((s,r)=>s+r.pers,0),cs=sansS?Math.min(1.2,san/sansS):1.2;const cov={};for(const b in PART)cov[b]=Math.min(1,this.sert(b)/(Math.max(6,pers*PART[b])));const pluie=m.k==='pluie'||m.k==='orage'||m.k==='neige'&&this.pays!=='montagne';if(pluie)for(const b of['bain','enfants','sport','ados'])cov[b]*=.45;if(this.pays==='lac'||this.pays==='sud'||this.pays==='landes')cov.bain=Math.min(1,cov.bain+(m.t>20&&!pluie?.35:0));
    const chant=[...this.obj.values()].filter(q=>q.ch>0);const br=[...this.obj.values()].filter(q=>CAT[q.k].bruit&&!q.ch);const calm=this.pres('nuit')>0||this.a('securite');
    for(const r of la){const u=this.obj.get(r.u);if(!u)continue;const D=CAT[r.k],v=r.vu;let s=54;if(!D.own){s+=cs<1?(cs-1)*34:4;if(cs<.8)v.san=1}s+=(this.prop-68)*.3;if(this.prop<50)v.prop=1;if(this.prop>88)v.net=1;s+=(this.vert-60)*.07;const w=PROFILS[r.pr].w;let a=0,t=0,pire=0;for(const b in w){const c=b==='couvert'?(pluie?cov.couvert:1):cov[b]??0;a+=w[b]*c;t+=w[b];const mq=w[b]*(1-c);if(mq>pire&&w[b]>=1.4){pire=mq;v.manque=b}}if(pire<.9)delete v.manque;s+=(a/t)*30-7;if(cov.bain>.8&&w.bain>1.4)v.bain=1;if(cov.repas>.8)v.resto=1;if(this.pres('anim')>0){s+=3;v.anim=1}
      const be=this.beau(u);s+=be*7;if(be>.7)v.beau=1;if(m.k==='canicule'){const o=this.ombre(u);if(o<.5&&cov.bain<.7&&!/mh3|tiny/.test(r.k)){s-=11;v.chaud=1}}if(pluie){s-=D.empl?9:3;if(cov.couvert<.3)v.pluie=1}if(u.panne){s-=13;v.panne=1}if(pan){s-=12;v.elec=1}if(u.etat<55)s-=(55-u.etat)*.3;if(att>3&&r.d===this.j){s-=Math.min(14,att*1.6);v.attente=1}for(const q of chant)if(Math.hypot(q.x-u.x,q.z-u.z)<42){s-=5;v.chantier=1;break}let bruit=0;for(const q of br)if(Math.hypot(q.x-u.x,q.z-u.z)<30)bruit=Math.max(bruit,CAT[q.k].bruit);if(bruit){s-=bruit*(calm?5:13);if(!calm||bruit>.9)v.bruit=1}else if(Math.abs(u.j-(N-1))>8)v.calme=1;if(r.ra>1.12){s-=(r.ra-1.12)*36;v.cher=1}else s+=Math.min(6,(1.0-r.ra)*12);if(this.a('wifi'))s+=1.5;if(this.pays==='montagne'&&this.temp(this.j)<4)s+=this.a('ski')?5:-3;s+=this.etoiles?-(this.etoiles-2)*.8:0;s=clamp(s,2,100);r.sat=lerp(r.sat,s,r.d===this.j?.5:.28);r.hu=s}
    this.satM=la.reduce((s,r)=>s+r.sat,0)/la.length}
  // demandes du jour
  marche(){if(!this.hebs.some(h=>h.lie))return;this.indexe();const u=this.hebs.length,m=mois(this.j);const info=[1.35,1.4,1.35,1.3,1.2,1.25,1.2,.95,.6,.5,.55,.8][m];const pre=this.a('accueil')?1:.25;const la=(1+.105*u)*info*pre*(.55+.11*this.etoiles)*(.5+.19*(this.note-.8))*(.75+.5*Math.min(1,this.compte.sejours/120));let n=la;while(n>0){if(R()<n)this.demande();n--}
    for(const b of this.boosts){const q=b.n/b.t*(.6+R()*.8);let k=q;while(k>0){if(R()<k){const a=this.res.length+this.devis.length;this.demande({de:Math.max(this.j+1,b.de),a:Math.max(this.j+2,b.a),p:b.p,n:b.nom});if(this.res.length+this.devis.length>a&&b.m)b.m.dem++}k--}}this.boosts=this.boosts.filter(b=>this.j-b.j0<b.t);
    for(const p of this.promos){const av=p.a-this.j;if(av<1)continue;let k=(.12+.035*u)*(p.p/20)*Math.min(1,av/5);while(k>0){if(R()<k)this.demande({de:Math.max(this.j+1,p.de),a:p.a,k:p.k,n:p.n});k--}}
    for(const r of[...this.devis])if(r.lim<this.j||r.d<=this.j)this.devis.splice(this.devis.indexOf(r),1);for(const r of this.res)if(r.s==='ok'&&R()<.00055*(this.met.k==='pluie'&&r.d-this.j<6?3:1))this.annule(r);if(this.pres('com')>0){let k=6;for(const r of[...this.devis])if(k-->0&&R()<.6)this.relance(r);for(const r of this.res)if(r.imp&&r.s==='ok'&&R()<.5)this.relance(r)}}
  hasard(){if(R()>.05)return;const l=EVTS.filter(e=>(!e.si||e.si(this))&&this.j-(this['ev_'+e.id]||-999)>(e.rep||60));if(!l.length)return;let t=l.reduce((s,e)=>s+(e.w||1),0)*R();for(const e of l){t-=e.w||1;if(t<0){this['ev_'+e.id]=this.j;this.evtJ=this.j+5;const q=e.cible?e.cible(this):null;if(e.cible&&!q)return;this.evt={id:e.id,q,t:typeof e.txt==='function'?e.txt(this,q):e.txt};this.evenement('evt',this.evt);return}}}
  // saute des jours sans affichage
  saute(n){this.muet=1;for(let k=0;k<n;k++){for(let h=this.h;h<24;h+=.5)this.heure(h,h+.5,1);this.h=0;this.nuit(1)}this.h=8;this.muet=0;this.evenement('saut')}
  // ---------------------------------------------------------- nature de départ
  nature(dens=1){const a=alea(this.graine*91+7),P=this.P;const nb=Math.round(95*P.dens*dens);for(let k=0;k<nb;k++){const x=(a()-.5)*184,z=(a()-.5)*184,i=this.ter.ti(x),j=this.ter.ti(z);if(!this.dans(i,j)||this.occ[j*N+i]||CHEMIN[this.ter.sol[j*N+i]]||this.ter.nivEau(x,z)>this.ter.haut(x,z)-.5)continue;if(this.ter.sol[j*N+i]===2&&P.plage&&a()<.85)continue;const bo=Math.max(Math.abs(x),Math.abs(z));if(bo<62&&a()<.45*(2-Math.min(1,dens)))continue;this.ajDec(P.arb[a()*P.arb.length|0],x,z,a()*6.28,.8+a()*.45,1)}
    if(this.pays==='vague'){for(let k=0;k<26;k++){const x=(a()-.5)*170,z=(a()-.5)*150,i=this.ter.ti(x),j=this.ter.ti(z);if(!this.occ[j*N+i]&&!CHEMIN[this.ter.sol[j*N+i]]&&Math.abs(x-2)>7)this.ajDec('gravats',x,z,a()*6.28,.7+a()*.7,1)}for(let k=0;k<40;k++){const x=(a()-.5)*180,z=(a()-.5)*180,i=this.ter.ti(x),j=this.ter.ti(z);if(!this.occ[j*N+i]&&!CHEMIN[this.ter.sol[j*N+i]])this.ajDec('buisson',x,z,a()*6.28,.6+a()*.7,1)}}this.verO++}
  entreeC(prof=7,s=11){for(let j=N-1;j>=N-prof;j--)for(const i of[PI0-1,PI0])this.ter.sol[j*N+i]=s;for(let j=N-3;j<=N;j++)for(let i=PI0-3;i<=PI0+3;i++)this.ter.h[j*(N+1)+i]=lerp(this.ter.h[j*(N+1)+i],this.P.base+.55,[.5,.8,1,1][j-N+3]);this.ter.majH();this.ter.majSol();this.change()}
  // ---------------------------------------------------------- sauvegarde
  donnees(){const o={v:1,o:{...this.o,graine:this.graine,nom:this.nom},h:Array.from(this.ter.h,v=>Math.round(v*100)),sol:Array.from(this.ter.sol).join(','),eau:Array.from(this.ter.eau,v=>v<-90?0:Math.round(v*100)),obj:[...this.obj.values()].map(q=>[q.id,q.k,q.i,q.j,q.r,Math.round(q.y*100),Math.round(q.etat),q.sale,q.panne,q.ch,q.ferme,q.num||0,Math.round(q.gain||0)]),dec:this.dec.map(d=>[d.e,Math.round(d.x*100),Math.round(d.z*100),Math.round(d.a*100),Math.round(d.s*100)])};for(const k of['j','argent','ouv','res','devis','avis','fichier','promos','mails','etoiles','note','prop','vert','pret','hiv','debrou','tar','reg','auto','hist','moisC','compte','emp','stat','satM','prev','miss','faits'])o[k]=this[k];o.h0=this.h;o.boosts=this.boosts.map(b=>({...b,m:null}));o.stat=this.stat.slice(-365);return o}
  static charge(sc,d){const C=new Camp(sc,{...d.o,jour:d.j});C.ter.h.set(d.h.map(v=>v/100));d.sol.split(',').forEach((v,k)=>C.ter.sol[k]=+v);d.eau.forEach((v,k)=>C.ter.eau[k]=v?v/100:-99);for(const[id,k,i,j,r,y,etat,sale,panne,ch,ferme,num,gain]of d.obj)if(CAT[k]){const q=C.pose(k,i,j,r,{force:1,gratuit:1,id,y:y/100,num:num||undefined});Object.assign(q,{etat,sale,panne,ch,ferme,gain})}C.ter.h.set(d.h.map(v=>v/100));C.dec=d.dec.filter(x=>DECO[x[0]]).map(([e,x,z,a,s])=>({e,x:x/100,z:z/100,a:a/100,s:s/100,y:0}));for(const k in d)if(!['v','o','h','sol','eau','obj','dec','h0'].includes(k)&&d[k]!==undefined)C[k]=d[k];C.h=d.h0;C.met=C.prev[0];const mx=Math.max(0,...C.res.map(r=>r.id),...C.devis.map(r=>r.id),...C.emp.map(e=>e.id),...[...C.obj.keys()]);NID=Math.max(NID,mx+1);C.ter.majH();C.ter.meshEau();C.ter.majSol();C.change();C.indexe();return C}
  libere(){this.ter.libere()}
}
