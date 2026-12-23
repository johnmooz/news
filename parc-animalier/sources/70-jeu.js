/* ===== Simulation du parc ===== */
const JOUR=170,OUV=.86;
const POSTES={
 soigneur:{nom:'Soigneur',sal:70,txt:'Nourrit les animaux et nettoie leurs enclos.',c:['#4f8a3d','#5b5238','#c9a24a']},
 veto:{nom:'Vétérinaire',sal:130,txt:'Soigne les malades et rattrape les animaux évadés.',c:['#f4f7f6','#4f8fa8',0]},
 nettoyeur:{nom:'Agent d’entretien',sal:55,txt:'Ramasse les déchets et vide les poubelles.',c:['#f28c1e','#3f4a4f','#f28c1e'],outil:1},
 policier:{nom:'Policier',sal:90,txt:'Arrête les voleurs et les vandales.',c:['#23427a','#1c2536','#1c2f5a']},
 reparateur:{nom:'Réparateur',sal:75,txt:'Entretient les barrières et le mobilier.',c:['#d9b92c','#2f4a6d','#f2cf2e']},
 animateur:{nom:'Animateur',sal:60,txt:'Amuse les visiteurs et améliore leur humeur.',c:['#e2447a','#5a3fa0','#f5c52a']}};
const PREN={m:['Simba','Oscar','Rocky','Balou','Filou','Max','Titan','Félix','Gaston','Hector','Milo','Orion','Pacha','Ramsès','Sultan','Tao','Ulysse','Zeus','Congo','Django','Figaro','Jumbo','Nestor','Rufus'],f:['Nala','Bella','Kira','Luna','Zoé','Maya','Perle','Fiona','Gaïa','Indira','Java','Kenya','Lola','Mila','Naya','Olga','Princesse','Ruby','Safari','Tina','Uma','Vanille','Yuna','Zelda']};
const EQ={m:['Hugo','Karim','Louis','Marc','Théo','Yanis','Paul','Antoine'],f:['Léa','Inès','Camille','Sofia','Julie','Manon','Aïcha','Claire']};
const DIFF={facile:{nom:'Facile',vis:1.25,cout:.8,maladie:.5,dette:120000},normal:{nom:'Normal',vis:1,cout:1,maladie:1,dette:80000},difficile:{nom:'Difficile',vis:.8,cout:1.25,maladie:1.6,dette:50000}};
const OBJECTIFS=[
 {t:'Prolonge le chemin de l’entrée de 10 cases',f:g=>g.nbChem()>=24,r:300},
 {t:'Ferme un premier enclos',f:g=>g.m.enclos.length>0,r:300},
 {t:'Accueille ton premier animal',f:g=>g.an.length>0,r:500},
 {t:'Embauche un soigneur',f:g=>g.st.some(s=>s.t=='soigneur'),r:300},
 {t:'Ouvre un stand de nourriture',f:g=>g.m.obj.some(o=>OBJ[o.k].cat=='food'),r:400},
 {t:'Installe un banc et une poubelle',f:g=>g.m.obj.some(o=>o.k=='banc')&&g.m.obj.some(o=>o.k=='poubelle'),r:300},
 {t:'Ouvre une boutique de souvenirs',f:g=>g.m.obj.some(o=>OBJ[o.k].boutique),r:600},
 {t:'Reçois 100 visiteurs au total',f:g=>g.s.visites>=100,r:1000},
 {t:'Possède 5 espèces différentes',f:g=>g.nbEsp()>=5,r:2000},
 {t:'Ouvre une attraction sur rails',f:g=>g.m.lignes.some(l=>l.pret),r:2500},
 {t:'Fais naître un petit dans le parc',f:g=>g.s.naissances>0,r:2500},
 {t:'Accueille un animal marin',f:g=>g.an.some(a=>ESP[a.e].eau=='aqua'),r:4000},
 {t:'Atteins 4 étoiles de réputation',f:g=>g.s.rep>=4,r:5000},
 {t:'Possède 15 espèces différentes',f:g=>g.nbEsp()>=15,r:12000},
 {t:'Reçois 5 000 visiteurs au total',f:g=>g.s.visites>=5000,r:20000},
 {t:'Possède 30 espèces : le plus grand parc du monde !',f:g=>g.nbEsp()>=30,r:50000}];

const libe=a=>{const n=ESP[a.e].noms[(a.ad?0:2)+(a.m?0:1)].toLowerCase();return/^petite?$/.test(n)?n+' '+ESP[a.e].nom.toLowerCase():n};
class Jeu{
  constructor(cfg,sauve){this.cfg=cfg;this.an=[];this.vi=[];this.st=[];this.dechets=[];this.msgs=[];this.vit=1;this.tick=0;this.uid=1;this.ui=null;this.ver=1;
    this.s={argent:cfg.argent,jour:1,t:0,prix:cfg.prix,ouvert:true,rep:2.5,visites:0,naissances:0,obj:0,abos:0,prets:[],hist:[],fin:{},hier:{},rouge:0,avis:{},...(sauve?.s||{})};
    this.m=new Monde({...cfg,...(sauve?{sols:sauve.m.sols,objets:1}:{})});this.sauve0=sauve}
  demarrer(q){const S=this.sauve0;if(S)this.m.charger(S.m);this.m.construire(q);this.foule=new Foule(this.m.sc,460);this.part=new Particules(this.m.sc);this.gDechet();
    if(S){this.dechets=S.dechets||[];this.uid=S.uid||1;for(const a of S.an)if(ESP[a.e])this.ajAnimal(a);for(const s of S.st)this.ajStaff(s.t,s)}this.recalc();this.sauve0=null}
  sauver(){return{v:1,date:Date.now(),cfg:{...this.cfg,sols:undefined,objets:undefined},s:this.s,uid:this.uid,m:this.m.sauver(),dechets:this.dechets.slice(0,150),an:this.an.map(a=>({uid:a.uid,e:a.e,m:a.m,ad:a.ad,nom:a.nom,age:a.age,sante:a.sante,bon:a.bon,x:+a.x.toFixed(2),z:+a.z.toFixed(2),h:+a.h.toFixed(2),malade:a.malade,gest:a.gest,evade:a.evade})),st:this.st.map(s=>({t:s.t,nom:s.nom,f:s.fem,x:s.x,z:s.z}))}}
  get diff(){return DIFF[this.cfg.diff]||DIFF.normal}
  heure(){const t=this.s.t;return t<OUV?8+12*t/OUV:(20+12*(t-OUV)/(1-OUV))%24}
  nuit(){const h=this.heure();return h>=18.5&&h<21?smooth(18.5,21,h):h>=21||h<5.5?1:h<8?1-smooth(5.5,8,h):0}
  gagner(n,cat,x,z){this.s.argent+=n;this.s.fin[cat]=(this.s.fin[cat]||0)+n;if(x!==undefined&&this.ui)this.ui.bulle('+'+fmt(n),x,z,n>0)}
  payer(n,cat,force){if(this.s.argent<n&&!force&&!this.cfg.infini){this.info('Pas assez d’argent : il faut '+fmt(n),'non');return false}if(!this.cfg.infini)this.s.argent-=n;this.s.fin[cat]=(this.s.fin[cat]||0)-n;return true}
  info(t,type='',cible){const last=this.msgs[0];if(last&&last.t==t&&this.tick-last.tk<20)return;this.msgs.unshift({t,type,j:this.s.jour,h:this.heure(),cible,tk:this.tick});this.msgs.length=Math.min(this.msgs.length,40);this.ui?.message(t,type,cible)}
  nbChem(){let n=0;for(const v of this.m.Pth)if(v)n++;return n}
  nbEsp(){return new Set(this.an.map(a=>a.e)).size}
  recalc(){this.ver++;for(const o of this.m.obj)o.acc=undefined;for(const a of this.an){if(a.evade)continue;const s=this.m.ci(a.z)*this.m.N+this.m.ci(a.x);const e=this.m.E[s];if(e>=0)a.enc=e;a.ch=null}for(const e of this.m.enclos){const l=this.an.filter(a=>a.enc==e.id&&!a.evade);e.esp=l[0]?.e;e.n=l.length;e.ferme=l.length>0&&l.every(a=>ESP[a.e].doux)&&e.visite!==false}this.recalcAttr()}
  enc(id){return this.m.enclos.find(e=>e.id==id)}
  acces(o){if(o.acc!==undefined)return o.acc;const m=this.m,N=m.N,C=m.cases(o.k,o.i,o.j,o.r),D=OBJ[o.k],dir=[[0,1],[1,0],[0,-1],[-1,0]][(o.r+(D.obs?2:0))%4],L=[];
    if(!D.plein&&m.Pth[o.j*N+o.i])return o.acc=o.j*N+o.i;
    for(const[i,j]of C)for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]]){const x=i+a,y=j+b;if(m.ok(x,y)&&m.Pth[y*N+x]&&m.E[y*N+x]==-1&&!C.some(c=>c[0]==x&&c[1]==y)&&!(D.obs&&(a==-dir[0]&&b==-dir[1]))&&!(D.rail&&!(a==dir[0]&&b==dir[1])))L.push([a==dir[0]&&b==dir[1]?0:1,y*N+x])}
    L.sort((p,q)=>p[0]-q[0]);return o.acc=L.length?L.filter(l=>l[0]==L[0][0])[L.filter(l=>l[0]==L[0][0]).length>>1][1]:-1}

  /* ---------- Animaux ---------- */
  prixAnimal(e,ad){return Math.round(ESP[e].prix*(ad?1:.6)/10)*10}
  verif(e,x,z,moi){const M=this.m,i=M.ci(x),j=M.ci(z),E=ESP[e];if(!M.ok(i,j))return 0;const id=M.E[j*M.N+i],en=this.enc(id);if(id<0||!en){this.info('Place l’animal à l’intérieur d’un enclos fermé.','non');return 0}
    const w=M.eau(i,j);if(E.eau=='aqua'&&!w){this.info(E.nom+' : à placer dans l’eau, au milieu d’un bassin entouré de barrières.','non');return 0}if(!E.eau&&w){this.info(E.nom+' : à placer sur la terre ferme.','non');return 0}
    if(M.bloque(i,j)){this.info('Il y a déjà quelque chose ici.','non');return 0}
    if(!this.barOk(en,e)){const l=[...E.b].map(c=>BARR[LET[c]].nom.toLowerCase()).join(', ');this.info(`Clôture inadaptée pour ${E.nom.toLowerCase()}. Il faut : ${l}${E.b=='O'?' (sur tout le tour)':''}.`,'non');return 0}
    const aut=this.an.find(a=>a!==moi&&a.enc==en.id&&a.e!=e&&!a.evade&&(ESP[a.e].danger>=2||E.danger>=2));if(aut){this.info(`${E.nom} et ${ESP[aut.e].nom.toLowerCase()} ne peuvent pas vivre ensemble !`,'non');return 0}
    return en}
  placer(e,m,ad,x,z,gratuit){const M=this.m,E=ESP[e],en=this.verif(e,x,z);if(!en)return 0;
    if(!gratuit&&!this.payer(this.prixAnimal(e,ad),'animaux'))return 0;
    const a=this.ajAnimal({uid:this.uid++,e,m,ad,x,z,h:rand(TAU),nom:pick(PREN[m?'m':'f']),age:ad?rand(8,18):0,sante:100,bon:70,malade:0});if(!en.esp)en.esp=e;this.recalc();if(en.ferme&&!en.ditF&&!M.Pth[en.gate?.out]){en.ditF=1;this.info('Mini-ferme : amène un chemin jusqu’au portique rouge pour que les visiteurs entrent caresser les animaux.','bien')}M.majBarrieres();this.son?.animal(E.son);return a}
  barOk(en,e){const E=ESP[e];if(E.b=='O')return this.m.volOk(en);return Object.keys(en.types).every(t=>E.b.includes(BARR[t].l)||(t=='voliere'&&this.m.volOk(en)&&E.b.includes('O')))}
  ajAnimal(a){a.corps=new Corps(a.e,a.m,a.ad);a.g=a.corps.g;this.m.sc.add(a.g);a.etat='';a.tm=rand(2);a.y=0;a.v=0;a.alt=0;a.enc=-1;a.saut=rand(5,25);this.an.push(a);const s=this.m.ci(a.z)*this.m.N+this.m.ci(a.x);if(!a.evade)a.enc=this.m.E[s]??-1;return a}
  deplacer(a,x,z){const en=this.verif(a.e,x,z,a);if(!en)return false;const av=a.enc,li=a.evade;a.x=x;a.z=z;a.evade=false;a.enc=en.id;a.ch=null;a.etat='';a.tm=1.5;a.alt=0;this.recalc();this.m.majBarrieres();if(av!=en.id||li)this.info(`${a.nom} est maintenant dans ${en.nom}.`,'bien',a);this.son?.jouer('pose');return true}
  oter(a){this.m.sc.remove(a.g);this.an.splice(this.an.indexOf(a),1);this.recalc();this.m.majBarrieres()}
  vendre(a){const p=Math.round(this.prixAnimal(a.e,a.ad)*.55*(a.sante/100));this.gagner(p,'animaux',a.x,a.z);this.info(`${a.nom} (${libe(a)}) rejoint un autre parc : +${fmt(p)}`);this.oter(a)}
  chemEnc(e,a,cible){const M=this.m,N=M.N,E=ESP[a.e],from=M.ci(a.z)*N+M.ci(a.x);if(from==cible)return[cible];const ok=s=>e.set.has(s)&&(E.eau=='aqua'?M.T[((s/N|0)+MARGE)*M.NE+s%N+MARGE]==EAU:(E.eau||!M.eau(s%N,s/N|0)))&&!M.bloque(s%N,s/N|0);const pr=new Map([[from,-1]]),q=[from];for(let h=0;h<q.length&&h<900;h++){const c=q[h];if(c==cible){const r=[];let k=c;while(k!=-1&&k!=from){r.unshift(k);k=pr.get(k)}return r}const i=c%N,j=c/N|0;for(const[x,y]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){const s=y*N+x;if(!M.ok(x,y)||pr.has(s)||!ok(s)||M.mur(i,j,x,y))continue;pr.set(s,c);q.push(s)}}return null}
  etatEnc(e){const L=this.an.filter(a=>a.enc==e.id&&!a.evade);if(!L.length)return null;const E=ESP[L[0].e],aq=E.eau=='aqua',n=L.reduce((s,a)=>s+(a.ad?1:.5),0),esp=(aq?e.eau:E.eau?e.libre.length+e.eau:e.libre.length)/(E.esp*(.5+.5*n)),t=e.cells.length-e.eau;
    const sol=aq?1:t?clamp(((e.sols[SOL[E.biome]]||0)/t)*1.15,0,1):0,soc=clamp(L.filter(a=>a.e==L[0].e).length/E.min,0,1),man=e.food>8?1:0,pro=1-clamp((e.sale-25)/75,0,1),eau=E.eau=='semi'?clamp(e.eau/(E.esp*.25),0,1):1;
    const conf=clamp((e.deco/(1+e.cells.length/16))*.5+e.jeux*.3+e.abri*.3+(aq?.5:0),0,1);
    return{esp:clamp(esp,0,1),sol,soc,man,pro,eau,conf,total:100*(.24*clamp(esp,0,1)+.18*(sol*.8+.2)*(eau*.6+.4)+.14*soc+.18*man+.12*pro+.14*conf),L}}
  majAnimal(a,dt){if(a.porte){a.g.position.set(a.x,a.y=1.1,a.z);a.g.rotation.set(0,a.h,0);a.corps.anim(dt,1.2,'',0,0);return}const M=this.m,N=M.N,E=ESP[a.e],plan=a.corps.m.meta.plan,sc=a.corps.m.scale,grand=a.corps.m.size*sc;
    const e=a.evade?null:this.enc(a.enc);a.tm-=dt;let want=0,etat=a.etat;
    if(a.evade){ // animal évadé
      if(!a.ch||!a.ch.length){const i=M.ci(a.x),j=M.ci(a.z),o=[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].filter(([x,y])=>M.ok(x,y)&&M.E[y*N+x]==-1&&(!M.eau(x,y)||M.Pth[y*N+x])&&!M.bloque(x,y)&&!M.mur(i,j,x,y));a.ch=o.length?[(([x,y])=>y*N+x)(pick(o))]:null}want=E.vit*.8;etat=''}
    else if(e){
      if(a.tm<=0){const h=this.heure(),nuit=h>=20.5||h<7;const r=Math.random();
        if(a.malade||(nuit&&r<.8&&plan!='fish')||(r<.1&&plan!='fish')){a.etat='dort';a.tm=rand(9,22);a.ch=null}
        else if(r<.32&&E.eau!='aqua'&&!(a.corps.sw>.5)){a.etat='mange';a.tm=rand(4,10);a.ch=null}
        else if(r<.86||plan=='fish'){let L=E.eau=='aqua'?e.libreEau:E.eau&&e.libreEau.length?(Math.random()<(E.biome=='neige'||E.id=='canard'||E.id=='cygne'?.55:.35)?e.libreEau:e.libre):e.libre;if(!L.length)L=e.libre;
          let c=null,bs=-1;for(let k=0;k<(grand>2.2?6:2)&&L.length;k++){const s=pick(L);let v=Math.random();const i=s%N,j=s/N|0;for(const[x,y]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]])if(!M.mur(i,j,x,y)&&(E.eau!='aqua'||M.eau(clamp(x,0,N-1),clamp(y,0,N-1))))v+=grand>2.2?1:.25;if(v>bs){bs=v;c=s}}
          a.etat='';a.ch=c!=null?this.chemEnc(e,a,c):null;a.v=E.vit*(Math.random()<.16?1.9:rand(.55,.85))*(a.ad?1:1.1);a.tm=a.ch?rand(8,16):rand(1,3);a.altC=E.b=='O'&&Math.random()<.65?rand(1.6,3.6):0}
        else{a.etat='';a.ch=null;a.tm=rand(2,6);if(Math.random()<.35){a.corps.cri=1.4;this.cri(a,E)}}}
      etat=a.etat;if(a.ch&&a.ch.length)want=a.v||E.vit*.7}
    if(a.corps.lie>.35)want=0;
    let tourne=0;
    if(want&&a.ch&&a.ch.length){const s=a.ch[0],k=grand>2?.25:.9,tx=M.x(s%N)+(hash2(s,a.uid,1)-.5)*k,tz=M.z(s/N|0)+(hash2(s,a.uid,2)-.5)*k,dx=tx-a.x,dz=tz-a.z,d=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);let da=((ang-a.h+Math.PI*3)%TAU)-Math.PI;const tr=(plan=='fish'?1.3:2.4)*dt*(want>2?1.5:1);tourne=clamp(da,-tr,tr);a.h+=tourne;const v=want*Math.max(.12,Math.cos(clamp(da,-1.5,1.5)));a.vr=(a.vr||0)+(v-(a.vr||0))*Math.min(1,dt*3);
      // reste dans l'enclos même en tournant large
      const sx=Math.sin(a.h),cz=Math.cos(a.h),blend=clamp(1.25-Math.abs(da),.0,1);a.x+=(sx*blend+dx/(d||1)*(1-blend))*a.vr*dt;a.z+=(cz*blend+dz/(d||1)*(1-blend))*a.vr*dt;if(d<(plan=='fish'?1.3:.75)){a.ch.shift();if(!a.ch.length&&!a.evade&&a.tm>3)a.tm=rand(.3,3)}}
    else a.vr=(a.vr||0)*(1-Math.min(1,dt*4));
    // hauteur, nage, vol, saut
    const h=M.haut(a.x,a.z);let y=Math.max(h,0),nage=0;const surP=M.ok(M.ci(a.x),M.ci(a.z))&&M.Pth[M.ci(a.z)*N+M.ci(a.x)];if(surP)y=.09;
    if(plan=='fish'||plan=='turtle'){const R=(a.corps.m.meta.R||.2)*sc;a.pf??=rand(1);if(Math.random()<dt*.1)a.pf=Math.random();const top=NIV-R*.55,bas=Math.max(h+R*1.05,top-1.6);y=lerp(bas,top,.35+.65*a.pf);a.saut-=dt;if(a.corps.m.meta.jump&&a.saut<0&&h<-2.6&&a.vr>.8&&a.ad){a.saut=rand(16,42);a.js=1e-3;this.part.jet(a.x,NIV,a.z,26*sc,4.5)}
      if(a.js){a.js+=dt/(1.15+R*.7);if(a.js>=1){a.js=0;this.part.jet(a.x,NIV,a.z,44,5.5);this.son?.plouf(a.x,a.z);for(const v of this.vi)if(Math.hypot(v.x-a.x,v.z-a.z)<18)v.joie=Math.min(100,v.joie+6)}else y+=Math.sin(Math.PI*a.js)*(1.6+R*2.3)}}
    else if(h<NIV-.22&&E.eau&&!surP){nage=1;y=NIV+.02}else if(h<0)y=h;
    a.alt+=((E.b=='O'&&want?a.altC||0:0)-a.alt)*Math.min(1,dt*1.2);if(a.alt>.05)y+=a.alt;a.corps.fl=clamp(a.alt*2,0,1);if(a.alt>.4)nage=0;
    a.y+=(y-a.y)*(a.js?1:Math.min(1,dt*7));a.g.position.set(a.x,a.y,a.z);a.g.rotation.set(a.js?-Math.cos(Math.PI*a.js)*.95:0,a.h,0,'YXZ');
    a.nage=nage;a.corps.anim(dt,a.vr,a.evade?'':etat,nage,dt>0?tourne/dt*.5:0)}
  cri(a,E){this.son?.animal(E.son,a.x,a.z)}
  tuerie(){}
  majEtats(dt){ // toutes les secondes de jeu
    const M=this.m,d=dt/JOUR;
    for(const e of M.enclos){const st=this.etatEnc(e);e.st=st;if(!st){e.n=0;continue}e.n=st.L.length;e.food=Math.max(0,e.food-d*118);e.sale=Math.min(100,e.sale+d*(16+7*st.L.length));
      for(const a of st.L){const E=ESP[a.e];a.bon+=(st.total*(a.malade?.6:1)-a.bon)*Math.min(1,dt*.05);if(e.food<=0){a.sante-=d*42}else if(!a.malade)a.sante=Math.min(100,a.sante+d*30);
        const cl=M.obj.some(o=>o.k=='clinique')?.55:1;if(!a.malade&&Math.random()<d*.045*this.diff.maladie*cl*(1+e.sale/45)*(a.bon<45?2:1)){a.malade=1;this.info(`${a.nom} (${libe(a)}) est malade. Il faut un vétérinaire !`,'alerte',a)}
        if(a.malade)a.sante-=d*24;a.age+=d;if(!a.ad&&a.age>=6){a.ad=true;const{x,z,h}=a;M.sc.remove(a.g);a.corps=new Corps(a.e,a.m,true);a.g=a.corps.g;M.sc.add(a.g);this.info(`${a.nom} est devenu${a.m?'':'e'} adulte.`,'bien',a)}
        if(a.sante<=0){this.info(`${a.nom} (${libe(a)}) est mort${a.m?'':'e'}, faute de soins. Le parc en souffre.`,'alerte');this.s.rep=Math.max(0,this.s.rep-.35);this.oter(a);break}
        if(a.gest>0){a.gest-=d;if(a.gest<=0){a.gest=0;const m=Math.random()<.5,b=this.ajAnimal({uid:this.uid++,e:a.e,m,ad:false,x:a.x,z:a.z,h:a.h,nom:pick(PREN[m?'m':'f']),age:0,sante:100,bon:80,malade:0});this.recalc();this.s.naissances++;this.info(`Naissance ! ${b.nom}, ${E.noms[m?2:3].toLowerCase()}, vient de naître.`,'bien',b);this.s.rep=Math.min(5,this.s.rep+.06);this.part.jet(a.x,1.2,a.z,18,3,'#ff7a9c',3,1.6);this.son?.jouer('naissance')}}
        else if(e.repro!==false&&!a.m&&a.ad&&a.bon>62&&!a.malade&&st.esp>=.75&&st.L.some(b=>b.m&&b.ad&&b.e==a.e&&!b.malade)&&Math.random()<d*.16)a.gest=2}
      // évasions
      const E=ESP[st.L[0].e],mauvais=!this.barOk(e,st.L[0].e),use=e.bords.some(k=>(M.F.get(k)?.hp??100)<14);if((mauvais||use)&&E.eau!='aqua'&&Math.random()<d*(mauvais?1.2:.9)){const a=pick(st.L);this.evasion(a,e)}}
    for(const[k,f]of M.F){f.hp=Math.max(4,f.hp-d*BARR[f.t].use*2.6)}
    if((this.tick%20)==0)M.majBarrieres()}
  evasion(a,e){const M=this.m,g=e.gate;if(!g)return;const N=M.N;a.anc=e.id;a.evade=true;a.enc=-1;a.x=M.x(g.out%N);a.z=M.z(g.out/N|0);a.ch=null;a.etat='';this.recalc();this.info(`Évasion ! ${a.nom} (${libe(a)}) est en liberté dans le parc !`,'alerte',a);this.son?.jouer('alarme')}
  ramener(a,gratuit){const M=this.m,E=ESP[a.e],aq=E.eau=='aqua',pl=e=>aq?e.libreEau:e.libre.length?e.libre:E.eau?e.libreEau:[],L=M.enclos.filter(e=>pl(e).length&&!this.an.some(q=>q!==a&&!q.evade&&q.enc==e.id&&q.e!=a.e&&(ESP[q.e].danger>=2||E.danger>=2)));
    const note=e=>(this.barOk(e,a.e)?100:0)+(e.id===a.anc?60:0)+(e.esp==a.e?40:0)+(e.esp?0:10);L.sort((p,q)=>note(q)-note(p));const e=L[0];if(!e){if(!gratuit||this.tick%30==0)this.info(`Aucun enclos libre pour ${a.nom} : construis-en un, puis fais glisser l’animal dedans.`,'non');return false}if(!gratuit&&!this.payer(400,'soins'))return false;
    for(const k of e.bords){const f=M.F.get(k);if(f&&f.hp<70)f.hp=100}const s=pick(pl(e));a.evade=false;a.x=M.x(s%M.N);a.z=M.z(s/M.N|0);a.enc=e.id;a.ch=null;a.etat='';a.tm=2;this.recalc();M.majBarrieres();this.info(`${a.nom} est de retour dans ${e.nom}.${this.barOk(e,a.e)?'':' Attention, sa clôture ne lui convient pas : il risque de ressortir.'}`,this.barOk(e,a.e)?'bien':'alerte',a);return true}

  /* ---------- Visiteurs ---------- */
  attrait(){const c={};let t=0;for(const a of this.an){if(a.evade)continue;const k=c[a.e]=(c[a.e]||0)+1,q=(.35+.65*a.bon/100)*(a.malade?.5:1);t+=ESP[a.e].attrait*q*(k==1?1:k<8?.14:.03)*(a.ad?1:1.35)}let b=0;for(const o of this.m.obj)b+=OBJ[o.k].beau||0;return t+Math.min(60,b*.3)}
  prixJuste(){return 4+this.attrait()*.075}
  cible(){const a=this.attrait(),p=this.s.prix/this.prixJuste(),f=p<=1?1+.25*(1-p):Math.max(0,1-(p-1)*.85),h=this.heure();if(!this.s.ouvert||h<8||h>=18.6)return 0;return Math.min(this.maxV||320,Math.min(70,(this.s.abos||0)*.22)*(h>17?.5:1)+(this.an.length?5:1)+a*.34*f*(.35+.26*this.s.rep)*this.diff.vis*(h<9.5?.6:h>17?.6:1))}
  arrive(){const M=this.m,N=M.N,L=allure(),enf=Math.random()<.32;L.enfant=enf;const v={x:this.x0(),z:M.z(N-1)+7,h:Math.PI,s:enf?rand(.62,.8):rand(.96,1.08),l:L,ph:rand(6),w:1,etat:'entre',faim:rand(10,45),soif:rand(10,45),wc:rand(0,35),fat:rand(0,25),argent:Math.round(rand(18,90)*(enf?.6:1)),joie:64,vus:new Set,t:0,off:rand(-.85,.85),vit:rand(1.15,1.65)*(enf?.95:1),c:M.ej*N+M.ei,tm:0,abo:Math.random()<Math.min(.5,(this.s.abos||0)*.22/(this.vi.length+20)),voleur:!enf&&Math.random()<(M.obj.some(o=>o.k=='police')?.007:.016)&&this.s.jour>2};this.vi.push(v);return v}
  x0(){return this.m.x(this.m.ei)-1.5+rand(-1.2,1.2)}
  avis(k,v,d){v.joie=clamp(v.joie+d,0,100);const A=this.s.avis;A[k]=(A[k]||0)+1}
  choisir(v){const M=this.m,N=M.N;v.tm=0;v.obj=null;v.e=null;const C=(o)=>{const a=this.acces(o);if(a<0)return 65535;return M.champ(a,0)[v.c]};
    const proche=f=>{let b=null,bd=60000;for(const o of M.obj){if(!f(OBJ[o.k],o))continue;const d=C(o);if(d<bd){bd=d;b=o}}return b};
    const va=(o,but)=>{v.obj=o;v.but=but;v.dest=this.acces(o);v.f=M.champ(v.dest,0);v.fv=this.ver;v.etat='marche'};
    if(v.t>v.duree0||v.joie<18||this.heure()>=19||!this.s.ouvert)return this.sortir(v);
    if(v.dechet){const o=proche((D,o)=>D.bin&&(o.plein||0)<100&&C(o)<14);if(o)return va(o,'jette');v.dechet=0;this.jeter(v)}
    if(v.wc>72){const o=proche(D=>D.wc);if(o)return va(o,'wc');v.wc=40;this.avis('Il n’y a pas de toilettes !',v,-14)}
    if(v.soif>70){const o=proche(D=>D.soif>0);if(o&&!v.radin)return va(o,'achat');if(!o){v.soif=45;this.avis('J’ai soif, il manque une buvette.',v,-9)}}
    if(v.faim>70){const o=proche(D=>D.faim>20);if(o&&!v.radin)return va(o,'achat');if(!o){v.faim=45;this.avis('J’ai faim, il faudrait un stand de nourriture.',v,-9)}}
    if(v.fat>72){const o=proche((D,o)=>D.assis&&!o.casse&&(o.occ||0)<D.assis);if(o)return va(o,'assis');v.fat=50;this.avis('Je suis fatigué, il manque des bancs.',v,-7)}
    if(v.t>12&&Math.random()<.42){const L=M.obj.filter(o=>(OBJ[o.k].boutique||OBJ[o.k].joie||(OBJ[o.k].rail&&o.ligne?.pret&&o.ouvert!==false)||(OBJ[o.k].abo&&!v.abo&&v.vus.size>1))&&!(v.ach?.has(o))&&C(o)<60000);if(L.length)return va(pick(L),'achat')}
    const L=M.enclos.filter(e=>e.n&&!v.vus.has(e.id)),R=[];for(const e of L){const op=[];if(e.vues.length)op.push(['voir',e.vues[(e.vues.length*(Math.random()*5|0)/5)|0],1]);if(e.ferme&&e.gate&&M.Pth[e.gate.out]&&(e.occF||0)<14)op.push(['ferme',e.gate.out,1.5]);for(const o of e.obs||[])if((o.occ||0)<10&&this.acces(o)>=0)op.push(['obs',this.acces(o),1.6,o]);
      const ok=op.map(q=>[...q,M.champ(q[1],0)]).filter(q=>q[q.length-1][v.c]<60000);if(!ok.length)continue;let w=ok.reduce((t,q)=>t+q[2],0)*Math.random();const c=ok.find(q=>(w-=q[2])<=0)||ok[0],f=c[c.length-1];R.push([f[v.c]*(.6+Math.random()),e,c,f])}
    if(R.length){R.sort((a,b)=>a[0]-b[0]);const[,e,c,f]=R[0];v.e=e;v.but=c[0];v.obj=c[0]=='obs'?c[3]:null;v.dest=c[1];v.f=f;v.fv=this.ver;v.etat='marche';return}
    if(!v.vus.size&&v.t>14&&!v.dit){v.dit=1;this.avis(this.an.length?'Je ne trouve pas les animaux : aucun chemin n’y mène.':'Il n’y a aucun animal à voir !',v,-28)}
    if(v.vus.size>0&&v.t>35&&Math.random()<.5){if(v.vus.size>3)v.joie=Math.min(100,v.joie+6);return this.sortir(v)}
    // promenade
    let s=null;for(let k=0;k<12;k++){const i=(v.c%N)+Math.floor(rand(-9,10)),j=(v.c/N|0)+Math.floor(rand(-9,10));if(M.ok(i,j)&&M.Pth[j*N+i]&&M.champ(j*N+i,0)[v.c]<60000){s=j*N+i;break}}if(s==null)return this.sortir(v);v.but='flane';v.dest=s;v.f=M.champ(s,0);v.fv=this.ver;v.etat='marche'}
  sortir(v){const M=this.m;v.but='sortie';v.dest=M.ej*M.N+M.ei;v.f=M.champ(v.dest,0);v.fv=this.ver;v.etat='marche'}
  jeter(v){if(this.dechets.length<260){this.dechets.push({x:v.x+rand(-.6,.6),z:v.z+rand(-.6,.6),r:rand(TAU),k:Math.random()*3|0});this.dSale=1}}
  pas(q,dt){ // déplacement sur la grille en suivant q.f
    const M=this.m,N=M.N;if(q.nx===undefined){const f=q.f,c=q.c;if(!f||f[c]==0)return true;if(f[c]>=65535)return null;const i=c%N,j=c/N|0,L=[];let mn=f[c];for(const[a,b]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){if(!M.ok(a,b)||M.mur(i,j,a,b))continue;const w=f[b*N+a];if(w>=f[c]||w>mn)continue;if(w<mn){mn=w;L.length=0}L.push([a,b])}if(!L.length)return null;let n=pick(L);if(q.dir){const m=L.find(l=>l[0]-i==q.dir[0]&&l[1]-j==q.dir[1]);if(m&&Math.random()<.75)n=m}q.dir=[n[0]-i,n[1]-j];q.nc=n[1]*N+n[0];if(M.rail.has(q.nc)&&this.trainPres(q.nc)){q.nx=undefined;return false}const o=q.off||0;q.nx=M.x(n[0])+(q.dir[1]?o:0)+(q.dir[0]?o*.35:0);q.nz=M.z(n[1])+(q.dir[0]?o:0)+(q.dir[1]?o*.35:0)}
    if(this.vers(q,q.nx,q.nz,dt)){q.c=q.nc;q.nx=undefined}return false}
  vers(q,x,z,dt,v=q.vit){const dx=x-q.x,dz=z-q.z,d=Math.hypot(dx,dz);if(d<v*dt+.06){q.x=x;q.z=z;return true}const a=Math.atan2(dx,dz),da=((a-q.h+Math.PI*3)%TAU)-Math.PI;q.h+=clamp(da,-7*dt,7*dt);q.x+=dx/d*v*dt;q.z+=dz/d*v*dt;q.w=v/1.4;q.ph+=dt*v*3.9;return false}
  majVisiteur(v,dt){const M=this.m,N=M.N,d=dt;v.t+=dt;v.w*=.6;v.bras=0;v.la=0;v.lx=0;v.duree0??=rand(75,135);v.faim+=d*.75;v.soif+=d*.95;v.wc+=d*.5;if(v.etat!='assis')v.fat+=d*.62;if(v.mainT>0&&(v.mainT-=dt)<=0){v.main=null;v.dechet=1}
    if(v.etat=='entre'){if(this.vers(v,this.m.x(M.ei)-1.5+v.off,M.z(N-1)+.9,dt)){if(v.abo){v.joie+=6;this.s.visites++;v.c=M.ej*N+(v.x<this.m.x(M.ei)-1.5?M.ei-1:M.ei);if(!M.Pth[v.c])v.c=M.ej*N+M.ei;v.etat='choix';return}if(this.s.prix>v.argent*1.0||this.s.prix>this.prixJuste()*2.3){this.avis('L’entrée est trop chère !',v,-30);v.etat='demitour';return}this.gagner(this.s.prix,'entrées',v.x,v.z);v.argent-=this.s.prix;v.joie+=this.s.prix<this.prixJuste()*.8?6:this.s.prix>this.prixJuste()*1.3?-10:0;this.s.visites++;v.c=M.ej*N+(v.x<this.m.x(M.ei)-1.5?M.ei-1:M.ei);if(!M.Pth[v.c])v.c=M.ej*N+M.ei;v.etat='choix'}return}
    if(v.etat=='demitour'||v.etat=='dehors'){if(this.vers(v,v.x*.6,M.z(N-1)+15,dt))v.fini=1;return}
    if(this.attrV(v,dt))return;
    // animal en liberté
    if(this.evades?.length)for(const a of this.evades)if(ESP[a.e].danger&&Math.hypot(a.x-v.x,a.z-v.z)<9){if(!v.peur){v.peur=1;this.avis('Au secours, un animal s’est échappé !',v,-30);this.sortir(v)}}
    if(!M.Pth[v.c]){v.fini=1;return}
    if(v.etat=='choix')this.choisir(v);
    if(v.fv!=this.ver&&v.etat=='marche'){v.nx=undefined;if(!M.Pth[v.dest]){v.etat='choix';return}v.f=M.champ(v.dest,0);v.fv=this.ver}
    if(v.etat=='marche'){const sv=v.vit;if(v.peur)v.vit=2.7;const r=this.pas(v,dt);v.vit=sv;if(r===null){v.etat=v.but=='sortie'?'dehors':'choix';v.nx=undefined;return}if(!r)return;
      if(v.but=='sortie'){v.etat='dehors';const n=v.joie;this.s.rep=clamp(this.s.rep+(clamp(n/18.5,0,5)-this.s.rep)*.014,0,5);if(n>82)this.avis('Quelle belle journée au parc !',v,0);return}
      if(v.but=='voir'){v.etat='voit';v.tm=rand(5,11);v.vus.add(v.e.id);const e=v.e;if(this.enc(e.id)!=e||!e.n){v.etat='choix';return}let bx=0,bz=0,bd=1e9;for(const a of this.an)if(a.enc==e.id){const q=Math.hypot(a.x-v.x,a.z-v.z);if(q<bd){bd=q;v.an=a}}const A=v.an;if(A){v.joie=clamp(v.joie+(ESP[A.e].attrait*.055+3)*(.3+A.bon/100)+(A.ad?0:4),0,100);if(A.bon<38)this.avis(`Les animaux ont l’air malheureux (${ESP[A.e].nom.toLowerCase()}).`,v,-9);if(A.bon>78&&Math.random()<.3)this.avis('Les animaux sont magnifiques et heureux !',v,2);if(e.sale>70)this.avis('Un enclos est très sale…',v,-7);if(M.obj.some(o=>o.k=='panneau'&&Math.abs(o.i-v.c%N)<4&&Math.abs(o.j-(v.c/N|0))<4))v.joie=Math.min(100,v.joie+3)}return}
      if(v.but=='flane'){v.etat='choix';let n=0;for(const q of this.dechets)if(Math.hypot(q.x-v.x,q.z-v.z)<5)n++;if(n>5)this.avis('Il y a des déchets partout !',v,-8);return}
      if(v.but=='ferme')return this.entreFerme(v);
      const o=v.obj;if(!M.obj.includes(o)){v.etat='choix';return}const D=OBJ[o.k];
      if(v.but=='jette'){o.plein=(o.plein||0)+7;v.dechet=0;v.etat='choix';return}
      if(v.but=='wc'){v.etat='caisse';v.tm=rand(2.5,4);v.wc=0;v.joie+=3;return}
      if(v.but=='assis'){if((o.occ||0)>=D.assis||o.casse){v.fat=55;v.etat='choix';return}v.place=o.occ||0;o.occ=(o.occ||0)+1;v.etat='assis';v.tm=rand(7,12);const[x,z]=M.centre(o),a=o.r*Math.PI/2;let lx,lz,h=a;if(D.manger){lx=v.place%2?.5:-.5;lz=v.place<2?.78:-.78;h=a+(v.place<2?Math.PI:0)}else{lx=v.place?.42:-.42;lz=.08}v.px=v.x;v.pz=v.z;v.x=x+Math.cos(a)*lx+Math.sin(a)*lz;v.z=z-Math.sin(a)*lx+Math.cos(a)*lz;v.h=h;return}
      if(v.but=='obs')return this.monteObs(v,o);if(v.but=='achat'&&D.rail)return this.prendRail(v,o);if(v.but=='achat'&&D.abo)return this.prendAbo(v,o);
      if(v.but=='achat'){v.etat='caisse';const p=o.prix??D.vente,ref=D.vente;v.ach=v.ach||new Set;v.ach.add(o);if(p>v.argent){v.radin=v.argent<4;if(D.faim||D.soif){v.faim=Math.min(v.faim,50);v.soif=Math.min(v.soif,50)}v.tm=.5;return}
        const env=D.faim||D.soif?1.5:(D.envie||.5)*(o.theme?(this.an.some(a=>a.e==o.theme)?1.15+ESP[o.theme].attrait/160:.5):.8);if(Math.random()>env*clamp(1.75-.75*p/ref,0,1.25)){if(p>ref*1.45)this.avis('Les prix des boutiques sont trop élevés.',v,-6);v.tm=1;if(D.faim)v.faim=52;if(D.soif)v.soif=52;return}
        v.tm=rand(2,3.5);v.argent-=p;o.ventes=(o.ventes||0)+1;o.caj=(o.caj||0)+p;this.gagner(p,D.cat=='food'?'restauration':'boutiques',v.x,v.z);this.payer(D.cout*this.diff.cout,'marchandises',true);v.joie=Math.min(100,v.joie+(D.joie?14:6));
        if(D.faim||D.soif){v.faim=Math.max(0,v.faim-D.faim);v.soif=Math.max(0,v.soif-D.soif);if(D.repos)v.fat-=D.repos;else{v.main=pick([col('#f8b7c8'),col('#fff3cf'),col('#d9563f'),col('#8d5a3a')]);v.mainT=rand(7,12)}}
        if(o.k=='casquette')v.l.casq=pick(PALC.haut);if(o.k=='ballon')v.l.ballon=pick(PALC.haut);if(o.k=='tshirt')v.l.haut=pick(PALC.haut)}return}
    if((v.tm-=dt)<=0){if(v.etat=='assis'){v.obj.occ=Math.max(0,(v.obj.occ||1)-1);v.fat=0;v.joie=Math.min(100,v.joie+4);if(v.px!==undefined){v.x=v.px;v.z=v.pz}}v.etat='choix';v.nx=undefined;
        if(v.voleur&&v.t>18&&Math.random()<.45){const r=Math.random();if(r<.6){const g=Math.round(rand(20,90));this.payer(g,'vols',true);this.info(`Un voleur a dérobé ${fmt(g)} dans le parc !`,'alerte',v)}else{const L=M.obj.filter(o=>OBJ[o.k].assis&&!o.casse);if(L.length){pick(L).casse=1;this.info('Un vandale a cassé un banc !','alerte',v)}}v.cri=1;v.l.haut=col('#1c1c22');v.duree0=v.t+25}}
    else if(v.etat=='voit'&&v.an){const a=v.an,q=Math.atan2(a.x-v.x,a.z-v.z),da=((q-v.h+Math.PI*3)%TAU)-Math.PI;v.h+=clamp(da,-4*dt,4*dt);v.lx=clamp((a.y-1)*-.06,-.3,.3);if(v.tm%5<1.4&&hash2(v.off*999|0,1)<.6)v.bras=1}
    else if(v.etat=='caisse'){const[x,z]=M.centre(v.obj);const da=((Math.atan2(x-v.x,z-v.z)-v.h+Math.PI*3)%TAU)-Math.PI;v.h+=clamp(da,-5*dt,5*dt)}}

  /* ---------- Personnel ---------- */
  ajStaff(t,s){const M=this.m,P=POSTES[t],f=s?.f??Math.random()<.5,L=allure();L.haut=col(P.c[0]);L.bas=col(P.c[1]);L.casq=P.c[2]?col(P.c[2]):0;L.short=L.jupe=false;L.chl=f;L.manchel=true;L.outil=P.outil;L.gros=1;const q={t,nom:s?.nom||pick(EQ[f?'f':'m']),fem:f,l:L,s:f?.99:1.05,ph:0,w:0,h:0,x:s?.x??M.x(M.ei),z:s?.z??M.z(M.ej-1),off:rand(-.6,.6),vit:t=='policier'?2.1:1.8,tm:0,etat:'libre'};q.c=this.casePro(q);this.st.push(q);return q}
  casePro(q){const M=this.m,N=M.N;let i=clamp(M.ci(q.x),0,N-1),j=clamp(M.ci(q.z),0,N-1);if(M.E[j*N+i]==-1&&!M.bloque(i,j)&&(!M.eau(i,j)||M.Pth[j*N+i]))return j*N+i;let b=M.ej*N+M.ei,bd=1e9;for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const a=i+x,c=j+y,s=c*N+a;if(!M.ok(a,c)||M.E[s]!=-1||M.bloque(a,c)||(M.eau(a,c)&&!M.Pth[s]))continue;const d=x*x+y*y;if(d<bd){bd=d;b=s}}q.x=M.x(b%N);q.z=M.z(b/N|0);return b}
  embaucher(t){if(this.st.length>=60)return this.info('Ton équipe est au complet.','non');if(!this.payer(Math.round(POSTES[t].sal*.5),'salaires'))return;const s=this.ajStaff(t);this.info(`${s.nom} rejoint l’équipe (${POSTES[t].nom.toLowerCase()}).`,'bien',s);this.son?.jouer('ok');return s}
  licencier(s){this.lacher(s);this.st.splice(this.st.indexOf(s),1);this.info(`${s.nom} a quitté le parc.`)}
  lacher(s){if(s.verrou){s.verrou.pris=null;s.verrou=null}s.tache=null;s.etat='libre';s.nx=undefined;s.f=null;s.bras=0}
  prendre(s,cible,cell,tache){const f=this.m.champ(cell,1);if(f[s.c]>=65535)return false;s.f=f;s.dest=cell;s.fv=this.ver;s.tache=tache;s.cible=cible;s.etat='va';s.nx=undefined;if(cible&&typeof cible=='object'){cible.pris=s;s.verrou=cible}return true}
  chercher(s){const M=this.m,N=M.N,libre=o=>!o.pris||!this.st.includes(o.pris),D=(x,z)=>Math.hypot(x-s.x,z-s.z);let b=null,bd=1e9;const essai=(o,x,z,cell,t,p=0)=>{const d=D(x,z)+p;if(d<bd&&libre(o)&&cell!=null&&cell>=0){bd=d;b=[o,cell,t]}};
    if(s.t=='soigneur')for(const e of M.enclos){if(!e.n||(e.food>58&&e.sale<32))continue;if(!e.gate){if(Math.random()<.02)this.info(`${e.nom} : le soigneur ne peut pas y accéder (barrière entourée d’eau ou d’obstacles).`,'alerte');continue}essai(e,M.x(e.gate.out%N),M.z(e.gate.out/N|0),e.gate.out,'enclos',e.food-60)}
    if(s.t=='veto'){for(const a of this.an){if(a.evade){essai(a,a.x,a.z,this.casePro({x:a.x,z:a.z}),'capture',-500)}else if(a.malade){const e=this.enc(a.enc);if(e?.gate)essai(a,a.x,a.z,e.gate.out,'soin',a.sante-100)}}}
    if(s.t=='nettoyeur'){for(const q of this.dechets)if(D(q.x,q.z)<bd)essai(q,q.x,q.z,this.casePro({x:q.x,z:q.z}),'dechet');for(const o of M.obj)if(OBJ[o.k].bin&&(o.plein||0)>45){const[x,z]=M.centre(o),a=M.Pth[o.j*N+o.i]?o.j*N+o.i:this.acces(o);essai(o,x,z,a<0?this.casePro({x,z}):a,'vider',-8)}}
    if(s.t=='policier')for(const v of this.vi)if(v.cri&&!v.fini)essai(v,v.x,v.z,v.c,'arrete',-500);
    if(s.t=='reparateur'){for(const o of M.obj)if(o.casse){const[x,z]=M.centre(o);essai(o,x,z,M.Pth[o.j*N+o.i]?o.j*N+o.i:this.acces(o)<0?this.casePro({x,z}):this.acces(o),'repare',-20)}for(const[k,f]of M.F)if(f.hp<62){const[i,j,d]=k.split(',').map(Number),c=[[i,j],d?[i-1,j]:[i,j-1]].find(([a,b])=>M.ok(a,b)&&M.E[b*N+a]==-1&&!M.bloque(a,b)&&(!M.eau(a,b)||M.Pth[b*N+a]));if(c)essai(f,M.x(c[0]),M.z(c[1]),c[1]*N+c[0],'barriere',f.hp*.5)}}
    if(s.t=='animateur'&&this.vi.length&&Math.random()<.7){const v=pick(this.vi);if(M.Pth[v.c]&&v.etat!='entre'&&this.prendre(s,null,v.c,'anime'))return}
    if(b&&this.prendre(s,b[0],b[1],b[2]))return;
    // ronde
    if(s.tm>0)return;for(let k=0;k<14;k++){const i=(s.c%N)+Math.floor(rand(-10,11)),j=(s.c/N|0)+Math.floor(rand(-10,11));if(M.ok(i,j)&&M.Pth[j*N+i]&&this.prendre(s,null,j*N+i,'ronde'))return}s.tm=2}
  majStaff(s,dt){const M=this.m,N=M.N;s.w*=.6;s.bras=0;s.tm-=dt;
    if(s.etat=='libre'){if((s.tk=(s.tk||0)-dt)>0)return;s.tk=.5;if(s.fv!=this.ver){s.c=this.casePro(s);s.fv=this.ver}this.chercher(s);return}
    if(s.fv!=this.ver&&s.etat=='va'){s.fv=this.ver;s.c=this.casePro(s);s.nx=undefined;s.f=M.champ(s.dest,1);if(s.f[s.c]>=65535)return this.lacher(s)}
    if(s.etat=='va'){if(s.tache=='arrete'||s.tache=='capture'){const v=s.cible;if(v.fini||(s.tache=='capture'&&!v.evade))return this.lacher(s);if(Math.hypot(v.x-s.x,v.z-s.z)<2.2){if(s.tache=='arrete'){v.fini=1;v.cri=0;this.gagner(150,'amendes',v.x,v.z);this.info(`${s.nom} a arrêté le voleur !`,'bien',s)}else{this.ramener(v,true)}s.c=this.casePro(s);return this.lacher(s)}if((s.rt=(s.rt||0)-dt)<0){s.rt=1;const c=s.tache=='arrete'?v.c:this.casePro({x:v.x,z:v.z});s.dest=c;s.f=M.champ(c,1)}}
      const sv=s.vit;if(s.tache=='arrete'||s.tache=='capture')s.vit=3.4;const r=this.pas(s,dt);s.vit=sv;if(r===null)return this.lacher(s);if(!r)return;
      const o=s.cible;if(s.tache=='ronde'){s.tm=rand(.5,3);return this.lacher(s)}if(s.tache=='anime'){s.etat='travail';s.tm=6;return}
      if(s.tache=='enclos'||s.tache=='soin'){const e=s.tache=='enclos'?o:this.enc(o.enc);if(!e||!e.gate)return this.lacher(s);s.e=e;s.etat='entre';return}
      s.etat='travail';s.tm=s.tache=='dechet'?1:s.tache=='vider'?2:3.5;return}
    if(s.etat=='entre'){const e=s.e,g=e.gate;if(!g||(s.tache=='soin'&&!s.cible.malade))return s.etat='sort';const E=ESP[e.esp],aq=M.eau(g.in%N,g.in/N|0);if(!s.dedans){if(aq){s.etat='travail';s.tm=4;return}if(this.vers(s,M.x(g.in%N),M.z(g.in/N|0),dt))s.dedans=1;return}
      let x,z;if(s.tache=='soin'){x=s.cible.x;z=s.cible.z;s.cible.etat='dort';s.cible.tm=4;s.cible.ch=null;if(Math.hypot(x-s.x,z-s.z)<1.6+s.cible.corps.m.size*.25){s.etat='travail';s.tm=M.obj.some(o=>o.k=='clinique')?3:6;return}}else{const q=e.auge??g.in;x=M.x(q%N);z=M.z(q/N|0)+1}if(this.vers(s,x,z,dt)){s.etat='travail';s.tm=4}return}
    if(s.etat=='sort'){const g=s.e?.gate;if(!g||!s.dedans){s.dedans=0;s.c=this.casePro(s);return this.lacher(s)}if(s.dedans==1){if(this.vers(s,M.x(g.in%N),M.z(g.in/N|0),dt))s.dedans=2;return}if(this.vers(s,M.x(g.out%N),M.z(g.out/N|0),dt)){s.dedans=0;s.c=g.out;this.lacher(s)}return}
    if(s.etat=='travail'){s.bras=2;if(s.tache=='anime'){s.bras=1;for(const v of this.vi)if(Math.hypot(v.x-s.x,v.z-s.z)<6)v.joie=Math.min(100,v.joie+dt*1.6)}if(s.tm>0)return;const o=s.cible;
      if(s.tache=='enclos'){const c=this.an.filter(a=>a.enc==o.id).reduce((t,a)=>t+ESP[a.e].food*(a.ad?1:.5),0)*(100-o.food)/100*this.diff.cout;this.payer(c,'nourriture',true);o.food=100;o.sale=Math.max(0,o.sale-85);s.etat='sort';return}
      if(s.tache=='soin'){if(o.malade){o.malade=0;o.sante=Math.max(60,o.sante);this.payer(60*this.diff.cout,'soins',true);this.info(`${s.nom} a soigné ${o.nom}.`,'bien',o)}s.etat='sort';return}
      if(s.tache=='dechet'){let k=0;this.dechets=this.dechets.filter(q=>!(Math.hypot(q.x-s.x,q.z-s.z)<2.3&&k++<6));this.dSale=1}
      if(s.tache=='vider')o.plein=0;if(s.tache=='repare'){o.casse=0;this.payer(20,'réparations',true)}
      if(s.tache=='barriere'){let c=0;for(const[k,f]of M.F){const[x,z]=M.posArete(k);if(Math.hypot(x-s.x,z-s.z)<10&&f.hp<90){c+=(100-f.hp)/100*BARR[f.t].prix*.35;f.hp=100}}this.payer(c*this.diff.cout,'réparations',true);M.majBarrieres()}
      this.lacher(s)}}

  /* ---------- Boucle ---------- */
  gDechet(){const g=toGeo(mergeParts([cy(.07,.055,.16,0,.07,0,'#e8e2d4',9,[1.4,0,.3]),bx(.2,.015,.16,.16,.02,.05,'#e8b04a',[0,.5,0]),bx(.12,.05,.09,-.13,.03,-.06,'#cf4a3a',[0,.9,0])]));this.mD=new THREE.InstancedMesh(g,matObj(),300);this.mD.frustumCulled=false;this.mD.receiveShadow=true;this.mD.count=0;this.m.sc.add(this.mD);this.dSale=1;const cr=toGeo(mergeParts([sp(.13,0,.06,0,'#5d4427',[1,.6,1]),sp(.09,.05,.14,.02,'#6b4f2e',[1,.7,1]),sp(.08,.17,.04,.08,'#5d4427',[1,.6,1])]));this.mC=new THREE.InstancedMesh(cr,matObj(),400);this.mC.frustumCulled=false;this.mC.count=0;this.m.sc.add(this.mC)}
  visuDechets(){const M=this.m,N=M.N;if(this.dSale){this.dSale=0;const n=Math.min(300,this.dechets.length);for(let i=0;i<n;i++){const q=this.dechets[i],c=M.ci(q.z)*N+M.ci(q.x);this.mD.setMatrixAt(i,_m.compose(_v.set(q.x,M.Pth[c]?.09:.02,q.z),_q.setFromEuler(_e.set(0,q.r,0)),_s.set(1.2,1.2,1.2)))}this.mD.count=n;this.mD.instanceMatrix.needsUpdate=true}
    if(this.tick%8==0){let k=0;for(const e of M.enclos)if(e.n&&e.libre.length&&ESP[e.esp]?.eau!='aqua'){const n=Math.min(24,Math.floor(e.sale/7*Math.sqrt(e.n)));for(let i=0;i<n&&k<400;i++){const s=e.libre[Math.floor(hash2(i,e.id,3)*e.libre.length)];const z=ESP[e.esp].attrait>50?1.5:1;this.mC.setMatrixAt(k++,_m.compose(_v.set(M.x(s%N)+(hash2(i,e.id,4)-.5)*2.4,.0,M.z(s/N|0)+(hash2(i,e.id,5)-.5)*2.4),_q.identity(),_s.set(z,z,z)))}}this.mC.count=k;this.mC.instanceMatrix.needsUpdate=true}}
  avancer(dt){ // dt en secondes de jeu, petit pas
    const S=this.s;S.t+=dt/JOUR;if(S.t>=1){S.t-=1;this.nouveauJour()}
    this.evades=this.an.filter(a=>a.evade);
    const c=this.cible();this.vi.length<c&&(this.tv=(this.tv||0)+dt*(.35+c*.035))>1&&(this.tv=0,this.arrive());
    for(const v of this.vi)this.majVisiteur(v,dt);if(this.vi.some(v=>v.fini)){for(const v of this.vi)if(v.fini&&v.etat=='assis')v.obj.occ=Math.max(0,(v.obj.occ||1)-1);this.vi=this.vi.filter(v=>!v.fini)}
    this.majLignes(dt);for(const s of this.st)this.majStaff(s,dt);for(const a of this.an.slice())this.majAnimal(a,dt);
    this.ts=(this.ts||0)+dt;if(this.ts>=1){this.tick++;this.majEtats(this.ts);this.ts=0;this.visuDechets();const O=OBJECTIFS[S.obj];if(O&&!this.demo&&O.f(this)){S.obj++;this.gagner(O.r,'objectifs');this.info(`Objectif atteint : ${O.t.toLowerCase()} ! Prime de ${fmt(O.r)}.`,'bien');this.son?.jouer('objectif')}}}
  nouveauJour(){const S=this.s,F=S.fin;let sal=0;for(const s of this.st)sal+=POSTES[s.t].sal;if(sal)this.payer(sal*this.diff.cout,'salaires',true);this.renouvelle();let en=0;for(const o of this.m.obj)en+=OBJ[o.k].entretien||0;if(en)this.payer(en*this.diff.cout,'entretien',true);
    for(const p of S.prets){this.payer(p.mens,'prêts',true);p.reste-=p.mens;p.jours--}const fini=S.prets.filter(p=>p.jours<=0);if(fini.length)this.info('Un prêt est entièrement remboursé !','bien');S.prets=S.prets.filter(p=>p.jours>0);
    const tot=Object.values(F).reduce((a,b)=>a+b,0);S.hist.push({j:S.jour,b:Math.round(tot),v:this.vj||0,a:Math.round(S.argent),r:S.rep});if(S.hist.length>60)S.hist.shift();S.hier=F;S.fin={};for(const o of this.m.obj){o.hier=o.caj||0;o.caj=0}for(const k in S.avis){S.avis[k]=Math.floor(S.avis[k]*.35);if(!S.avis[k])delete S.avis[k]}S.jour++;
    if(!this.demo){this.info(`Jour ${S.jour} — bilan d’hier : ${tot>=0?'+':''}${fmt(tot)}`,tot>=0?'bien':'alerte');if(S.argent<0&&!this.cfg.infini){S.rouge++;if(S.rouge>=5){this.ui?.faillite();return}this.info(`Attention, ton compte est à découvert ! Faillite dans ${5-S.rouge} jour${5-S.rouge>1?'s':''}.`,'alerte')}else S.rouge=0;this.ui?.autoSauve()}}
  dette(){return this.s.prets.reduce((t,p)=>t+p.reste,0)}
  taux(m,j){return .03+j*.0035+m/1e6*(this.cfg.diff=='difficile'?1.6:1)}
  emprunter(m,j){if(this.dette()+m>this.diff.dette)return this.info(`La banque refuse : ta dette ne peut pas dépasser ${fmt(this.diff.dette)}.`,'non');const t=this.taux(m,j),tot=Math.round(m*(1+t));this.s.prets.push({m,taux:t,mens:Math.round(tot/j),reste:tot,jours:j});this.gagner(m,'prêts');this.info(`La banque te prête ${fmt(m)} à ${(t*100).toFixed(1).replace('.',',')} %.`,'bien');this.son?.jouer('caisse')}
  rembourser(p){if(!this.payer(p.reste,'prêts'))return;this.s.prets.splice(this.s.prets.indexOf(p),1);this.info('Prêt remboursé par anticipation.','bien')}
  dessinerGens(T){const F=this.foule,M=this.m,N=M.N;F.debut();const f=q=>{const i=M.ci(q.x),j=M.ci(q.z),P=!M.ok(i,j)||M.Pth[j*N+i];q.y=(q.yy||0)+(P?.085:Math.max(0,M.haut(q.x,q.z)));q.t2=T;F.un({x:q.x,y:q.y,z:q.z,h:q.h,s:q.s,ph:q.ph,w:q.w,assis:q.etat=='assis',l:q.l,bras:q.bras,main:q.main,la:q.la,lx:q.lx,t:T})};this.dessinerRails(f,T);for(const v of this.vi)if(v.etat!='tour')if(v.etat!='caisse'||!OBJ[v.obj?.k]?.wc)f(v);for(const s of this.st)f(s);F.fin()}

  /* ---------- Construction ---------- */
  chemin(cells,t){const M=this.m,N=M.N,C=CHEM[t];const L=cells.filter(([i,j])=>M.ok(i,j)&&M.Pth[j*N+i]!=t&&!M.bati(i,j)&&(!M.eau(i,j)||C.eau));if(!L.length){this.info(cells.some(([i,j])=>M.ok(i,j)&&M.eau(i,j))&&!C.eau?'Au-dessus de l’eau, utilise le ponton en bois.':'Impossible de tracer un chemin ici.','non');return}if(!this.payer(L.length*C.prix,'construction'))return;let o=0;for(const[i,j]of L){const q=M.O.get(j*N+i);if(q&&OBJ[q.k].nat){M.retirer(q);o=1}M.Pth[j*N+i]=t;M.salir(i,j)}M.majEnclos();M.majChemins();if(o)M.majObjets('nature');this.recalc();return L.length}
  barriere(keys,t){const M=this.m,N=M.N;const val=k=>{const[i,j,d]=k.split(',').map(Number),a=[i,j],b=d?[i-1,j]:[i,j-1];if(!M.ok(...a)&&!M.ok(...b))return false;const P=q=>M.ok(...q)&&M.Pth[q[1]*N+q[0]];if(P(a)&&P(b))return null;const oa=M.ok(...a)&&M.O.get(a[1]*N+a[0]),ob=M.ok(...b)&&M.O.get(b[1]*N+b[0]);if(oa&&oa==ob)return null;return true};
    const V=keys.map(k=>[k,val(k)]);if(V.some(v=>v[1]===null)){this.info('La barrière couperait un chemin ou un bâtiment.','non');return}const L=V.filter(v=>v[1]&&M.F.get(v[0])?.t!=t).map(v=>v[0]);if(!L.length)return;const old=new Map(L.map(k=>[k,M.F.get(k)]));for(const k of L)M.F.set(k,{t,hp:100});
    // un remplacement ne doit pas être refusé, un prix négatif non plus
    if(!this.payer(L.length*BARR[t].prix,'construction')){for(const[k,f]of old)f?M.F.set(k,f):M.F.delete(k);return}
    const nb=M.enclos.length;if(M.lignes.length)M.majRails();M.majEnclos();this.recalc();M.majBarrieres();if(M.enclos.length>nb)this.ui?.nouvelEnclos(M.enclos.find(e=>e.bords.includes(L[0]))||M.enclos[M.enclos.length-1]);return L.length}
  objet(k,i,j,r){const M=this.m,N=M.N,D=OBJ[k],w=this.libre(k,i,j,r);if(w!==true){this.info(w,'non');return}if(!this.payer(D.prix,D.nat?'végétation':'construction'))return;const C=M.cases(k,i,j,r);for(const[a,b]of C){const q=M.O.get(b*N+a);if(q)M.retirer(q);M.salir(a,b)}const o=M.poser(k,i,j,r);if(D.rail)this.nouvelleLigne(o);if(D.boutique){const c={};for(const a of this.an)c[a.e]=ESP[a.e].attrait;const b=Object.keys(c).sort((x,y)=>c[y]-c[x])[0];if(b)o.theme=b}M.majEnclos();M.majObjets(D.nat?'nature':undefined);this.recalc();if(D.front&&this.acces(o)<0)this.info(`${D.nom} : relie sa façade à un chemin pour que les visiteurs y viennent.`,'alerte');return o}
  libre(k,i,j,r){const M=this.m,N=M.N,D=OBJ[k],C=M.cases(k,i,j,r);for(const[a,b]of C){if(!M.ok(a,b))return'En dehors du parc.';const s=b*N+a;if(M.rail.has(s))return'Des rails passent ici.';if(M.eau(a,b)&&!M.Pth[s]&&!D.obs)return'Impossible sur l’eau.';if(M.Pth[s]&&(D.plein||!D.bord))return'Un chemin passe ici.';const q=M.O.get(s);if(q&&!(OBJ[q.k].nat&&!D.nat))return'L’emplacement est occupé.';if(D.cat=='enc'&&M.E[s]<0)return'À placer dans un enclos.';if((D.front||D.obs)&&M.E[s]>=0)return'Pas à l’intérieur d’un enclos.'}
    if(D.obs&&!this.obsOk(k,i,j,r))return'À poser à l’extérieur, juste contre la barrière d’un enclos.';for(const[a,b]of C)for(const[c,d]of C)if(Math.abs(a-c)+Math.abs(b-d)==1&&M.mur(a,b,c,d))return'Une barrière traverse l’emplacement.';if(D.plein&&this.an.some(q=>C.some(([a,b])=>M.ci(q.x)==a&&M.ci(q.z)==b)))return'Un animal se trouve ici.';return true}
  terrain(cells,t){const M=this.m,N=M.N;const L=cells.filter(([i,j])=>{if(!M.ok(i,j)||M.t(i,j)==t)return false;const s=j*N+i;if((t==EAU||M.eau(i,j))&&(M.Pth[s]||M.rail.has(s)||M.bati(i,j)||(M.O.get(s)&&!OBJ[M.O.get(s).k].nat)||(j>N-9&&Math.abs(i-M.ei+.5)<4)))return false;if((t==EAU||M.eau(i,j))&&this.an.some(a=>M.ci(a.x)==i&&M.ci(a.z)==j))return false;return true});if(!L.length)return;const p=SOLS[t].prix,combl=L.filter(([i,j])=>M.eau(i,j)).length;if(!this.payer(L.length*p+combl*40,'terrain'))return;let a=1e9,b=1e9,c=0,d=0;let na=0;for(const[i,j]of L){const q=t==EAU&&M.O.get(j*N+i);if(q){M.retirer(q);na=1}M.setT(i,j,t);a=Math.min(a,i);b=Math.min(b,j);c=Math.max(c,i);d=Math.max(d,j);M.salir(i,j)}
    M.majRelief(a+MARGE-1,b+MARGE-1,c+MARGE+2,d+MARGE+2);M.peindre(Math.max(0,a+MARGE-2),Math.max(0,b+MARGE-2),Math.min(M.NE,c+MARGE+3),Math.min(M.NE,d+MARGE+3));M.majEau();M.majEnclos();if(na)M.majObjets('nature');this.recalc();return L.length}
  detruire1(what){const M=this.m,N=M.N;if(what.arete){const f=M.F.get(what.arete);if(!f)return;M.F.delete(what.arete);const{o}=M.zones();const ouvre=this.an.some(a=>!a.evade&&o[M.ci(a.z)*N+M.ci(a.x)]==9999);if(ouvre){M.F.set(what.arete,f);this.info('Des animaux s’échapperaient ! Vends-les ou déplace-les d’abord.','non');return}this.gagner(BARR[f.t].prix*.4,'construction');if(M.lignes.length)M.majRails();M.majEnclos();this.recalc();M.majBarrieres();return 1}
    if(what.rail!=null)return this.couperRail(what.rail);
    if(what.obj){const o=what.obj,D=OBJ[o.k];if(D.rail)this.oterLigne(o);if(D.obs)for(const v of this.vi)if(v.obj==o)this.lacherV(v);M.retirer(o);this.gagner(D.prix*(D.nat?0:.5),'construction');for(const[a,b]of M.cases(o.k,o.i,o.j,o.r))M.salir(a,b);for(const v of this.vi)if(v.obj==o&&v.etat!='marche'){v.etat='choix';v.nx=undefined;if(v.px!==undefined){v.x=v.px;v.z=v.pz}}M.majEnclos();M.majObjets(D.nat?'nature':undefined);this.recalc();return 1}
    if(what.case!=null){const s=what.case,j=s/N|0,i=s%N;if(j>=N-2&&Math.abs(i-M.ei+.5)<1.5){this.info('L’entrée du parc ne peut pas être détruite.','non');return}const c=M.Pth[s];if(!c)return;M.Pth[s]=0;const q=M.O.get(s);if(q&&!M.eau(i,j)){}else if(q)M.retirer(q);this.gagner(CHEM[c].prix*.4,'construction');M.salir(i,j);M.majEnclos();M.majChemins();M.majObjets('objets');this.recalc();return 1}}
}
/* Rectangle d'arêtes autour de cases */
function perimetre(a,b,c,d){const L=[];const i0=Math.min(a,c),i1=Math.max(a,c),j0=Math.min(b,d),j1=Math.max(b,d);for(let i=i0;i<=i1;i++)L.push(`${i},${j0},0`,`${i},${j1+1},0`);for(let j=j0;j<=j1;j++)L.push(`${i0},${j},1`,`${i1+1},${j},1`);return L}
/* Parc de démonstration (fond du menu) */
function decorDemo(g){const M=g.m,ei=M.ei,ej=M.ej;g.demo=1;g.cfg.infini=1;g.s.argent=1e6;const lig=(a,b,c,d,t=2)=>{const L=[];for(let j=Math.min(b,d);j<=Math.max(b,d);j++)for(let i=Math.min(a,c);i<=Math.max(a,c);i++)L.push([i,j]);g.chemin(L,t)};
  lig(ei-1,ej-7,ei,ej-22);lig(ei-14,ej-13,ei+12,ej-12);
  const en=(a,b,c,d,t,sol,esp,deco=[])=>{const L=[];for(let j=b;j<=d;j++)for(let i=a;i<=c;i++){const o=M.O.get(j*M.N+i);if(o)M.retirer(o);L.push([i,j])}if(sol!=null)g.terrain(L,SOL[sol]);g.barriere(perimetre(a,b,c,d),t);for(const[k,i,j]of deco)g.objet(k,a+i,b+j,0);for(const[e,m,ad]of esp)for(let q=0;q<30;q++){const x=M.x(Math.floor(rand(a+1,c))),z=M.z(Math.floor(rand(b+1,d)));if(!M.bloque(M.ci(x),M.ci(z))&&(ESP[e].eau!='aqua'||M.eau(M.ci(x),M.ci(z)))){g.placer(e,m,ad,x,z,1);break}}};
  en(ei-11,ej-20,ei-3,ej-15,'acier','savane',[['lion',true,true],['lion',false,true],['lion',true,false],['lion',false,true]],[['acacia',1,1],['rocher',6,1],['rocher',2,4]]);
  en(ei+2,ej-23,ei+13,ej-16,'bois','savane',[['girafe',true,true],['girafe',false,true],['girafe',false,false],['zebre',true,true],['zebre',false,true],['zebre',false,true]],[['acacia',2,1],['acacia',9,2]]);
  en(ei-12,ej-10,ei-3,ej-3,'mur','savane',[['elephant',true,true],['elephant',false,true],['elephant',true,false]],[['acacia',1,1],['rocher',8,6]]);
  en(ei+3,ej-9,ei+9,ej-3,'verre','neige',[['pingouin',true,true],['pingouin',false,true],['pingouin',true,true],['pingouin',false,true],['pingouin',true,false]],[['sapinneige',5,0]]);{const L=[];for(let j=ej-8;j<=ej-5;j++)for(let i=ei+4;i<=ei+6;i++)L.push([i,j]);g.terrain(L,EAU)}
  g.objet('burger',ei+10,ej-11,2);g.objet('peluche',ei+5,ej-15+0,0);g.objet('fontaine',ei-15,ej-11,0);for(const i of[-10,-6,4,8])g.objet('lampadaire',ei+i,ej-13,0);for(const i of[-8,-4,6,10])g.objet('banc',ei+i,ej-13,0);g.objet('poubelle',ei+2,ej-13,0);for(const j of[8,16,20])g.objet('lampadaire',ei,ej-j,3);
  for(const t of['soigneur','nettoyeur','animateur'])g.ajStaff(t);for(const e of M.enclos){e.food=100;e.sale=0}}
