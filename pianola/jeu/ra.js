/* Pianola en réalité augmentée (version B) : casque Quest ou autre casque WebXR.
   On touche la première et la dernière touche du vrai piano, puis les notes tombent dessus.
   Le moteur (son, attente des notes, USB, micro) reste celui d'app.js, lu par window.__pianola. */
{
const P=window.__pianola,$=i=>document.getElementById(i),V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const HAUT=.52,PROF=.15;                       // hauteur de chute et longueur visible des touches, en mètres
let R,scene,cam,ses=null,piano,chute,panneau,ctx,tex,etape='',pts=[],ww=.0235,incl=.22,vuePan='jeu',page=0,themeI=0,dess='',curseurs=[],mains=[],ctl=[],stable=[],rayon;
const geo={},mats={},notes=[],lampes=[],etiq=new Map(),barres=[];
const lo=21,hi=108,X=p=>(P.wpos(p)-P.wpos(lo)+(P.NOIR[p%12]?P.DEC[p%12]:0))*ww;

const lib=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='lib/three.min.js';s.onload=ok;s.onerror=ko;document.head.append(s)});
lib.then(()=>{$('cR').hidden=false}).catch(()=>{});
$('cR').onclick=async()=>{P.audio();try{await entrer()}catch(e){console.error(e);$('cps').textContent='La réalité augmentée n’a pas pu démarrer : '+(e.message||e)}};

async function entrer(){
  const s=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['local-floor'],optionalFeatures:['hand-tracking']});
  if(!R)monter();ses=s;R.xr.setReferenceSpaceType('local-floor');await R.xr.setSession(s);
  window.__ra={scene,cam,R,chanson(){vuePan='jeu';dess=''},etat:()=>({etape,pts:pts.length,ww,notes:notes.filter(n=>n.visible).length,lampes:lampes.filter(l=>l.visible).length,piano}),clic:id=>agir(id),pan:()=>panneau};
  $('choix').hidden=true;etape='gauche';pts=[];piano.visible=false;stable=[];
  s.addEventListener('end',()=>{ses=null;window.__ra=null;P.pause();if(!$('player').hidden)$('choix').hidden=false});
  R.setAnimationLoop(image)}

function monter(){
  R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(1);R.setClearColor(0,0);R.xr.enabled=true;
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(70,1,.02,20);rayon=new THREE.Raycaster();
  geo.b=new THREE.BoxGeometry(1,1,1);geo.p=new THREE.PlaneGeometry(1,1);
  const M=(c,o={})=>new THREE.MeshBasicMaterial({color:c,transparent:true,...o});
  mats.n=[0,1,2].map(h=>[0,1].map(n=>M(P.COL[h][n],{opacity:h===2?.35:.94})));mats.eteint=[0,1].map(h=>M(P.COL[h][0],{opacity:.28}));
  mats.feutre=M('#d22a4d');mats.barre=M('#fbf4e6',{opacity:.35});mats.fond=M('#25050e',{opacity:.38,side:THREE.DoubleSide,depthWrite:false});mats.pt=M('#f2b632');
  piano=new THREE.Group();piano.matrixAutoUpdate=false;scene.add(piano);chute=new THREE.Group();piano.add(chute);
  for(let i=0;i<260;i++){const m=new THREE.Mesh(geo.b,mats.n[0][0]);m.visible=false;const e=new THREE.Mesh(geo.p,mats.pt);e.visible=false;m.userData.e=e;chute.add(m,e);notes.push(m)}
  for(let i=0;i<24;i++){const m=new THREE.Mesh(geo.p,M('#fff'));m.rotation.x=-Math.PI/2;m.visible=false;const e=new THREE.Mesh(geo.p,mats.pt);e.rotation.x=-Math.PI/2+.5;e.visible=false;m.userData.e=e;piano.add(m,e);lampes.push(m)}
  for(let i=0;i<14;i++){const m=new THREE.Mesh(geo.b,mats.barre);m.visible=false;chute.add(m);barres.push(m)}
  const c=document.createElement('canvas');c.width=1280;c.height=560;ctx=c.getContext('2d');tex=new THREE.CanvasTexture(c);
  panneau=new THREE.Mesh(geo.p,new THREE.MeshBasicMaterial({map:tex,transparent:true}));panneau.scale.set(.64,.28,1);scene.add(panneau);
  for(let i=0;i<2;i++){const k=R.xr.getController(i);scene.add(k);ctl.push(k);k.addEventListener('connected',e=>{k.userData.src=e.data});k.addEventListener('disconnected',()=>{k.userData.src=null});k.addEventListener('selectstart',()=>choisir(k,i));
    const h=R.xr.getHand(i);scene.add(h);mains.push(h);
    const d=new THREE.Mesh(new THREE.SphereGeometry(.006,16,12),mats.pt);d.visible=false;scene.add(d);curseurs.push(d)}
  const q=new THREE.Mesh(new THREE.SphereGeometry(.008,16,12),mats.pt);q.visible=false;scene.add(q);monter.repere=q}

/* texte d'une touche (numéro, nom), une seule image par touche */
function etiquette(p){const k=p+'|'+P.prefs.num+P.prefs.noms;if(etiq.has(k))return etiq.get(k);
  const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');x.textAlign='center';x.fillStyle='#2a0c14';const L=[];if(P.prefs.num)L.push(P.numero(p));if(P.prefs.noms!=='non')L.push(P.nom(p));
  L.forEach((t,i)=>{x.font='700 '+(i||!P.prefs.num?46:58)+'px Figtree,sans-serif';x.fillText(t,64,L.length===1?84:i?52:112,124)});
  const m=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false});etiq.set(k,m);return m}

/* ── Réglage de la position ── */
function pointer(i){const s=ctl[i].userData.src;if(!s)return null;
  if(s.hand){const j=mains[i].joints&&mains[i].joints['index-finger-tip'];return j&&j.visible!==false&&j.position.lengthSq()>0?mains[i].localToWorld(j.position.clone()):null}
  return ctl[i].getWorldPosition(V3(0,0,0))}
function poser(p){
  if(etape==='gauche'){pts=[p.clone()];etape='droite';stable=[];return}
  if(etape!=='droite')return;const d=p.clone().sub(pts[0]);d.y=0;const L=d.length();
  if(L<.75||L>1.6){erreur='Distance de '+Math.round(L*100)+' cm : ce n’est pas la dernière touche. Recommence.';etape='gauche';pts=[];stable=[];return}
  pts.push(p.clone());placer()}
let erreur='';
function placer(){
  const a=pts[0],b=pts[1],y=(a.y+b.y)/2,x=V3(b.x-a.x,0,b.z-a.z);ww=x.length()/(P.wpos(hi)-P.wpos(lo));x.normalize();
  let o=V3(a.x,y,a.z),h=R.xr.getCamera(cam).getWorldPosition?V3(0,0,0).setFromMatrixPosition(R.xr.getCamera(cam).matrixWorld):V3(0,1.2,0);
  let z=V3(0,0,0).crossVectors(x,V3(0,1,0)).normalize(); // vers le joueur
  if(z.dot(h.clone().sub(o))<0){z.negate();x.negate();o=V3(b.x,y,b.z)} // touches montrées dans l'autre sens
  piano.matrix.makeBasis(x,V3(0,1,0),z);piano.matrix.setPosition(o);piano.userData={x,z};
  piano.visible=true;etape='pret';erreur='';vuePan=P.s.S?'jeu':'liste';dess='';batir()}
const milieu=()=>X(hi)/2;
function batir(){for(const m of[chute.userData.f,chute.userData.r,chute.userData.t])if(m)chute.remove(m);
  const L=X(hi)+ww;const bande=L*96/2496;chute.position.set(0,.026+bande,-PROF+.02);chute.rotation.x=-incl;
  const f=new THREE.Mesh(geo.p,mats.fond);f.scale.set(L,HAUT,1);f.position.set(milieu(),HAUT/2,-.006);f.renderOrder=-2;
  const r=new THREE.Mesh(geo.b,mats.feutre);r.scale.set(L,.005,.006);r.position.set(milieu(),-.004,0);
  // rangée de repères : numéro et nom de chaque touche blanche
  const c=document.createElement('canvas');c.width=2496;c.height=96;const x=c.getContext('2d');x.fillStyle='#25050ecc';x.fillRect(0,0,2496,96);x.textAlign='center';let i=0;
  for(let p=lo;p<=hi;p++)if(!P.NOIR[p%12]){x.fillStyle=p===60?'#f2b632':'#fbf4e6';if(P.prefs.num){x.font='700 32px Figtree,sans-serif';x.fillText(P.numero(p),i*48+24,40,46)}if(P.prefs.noms!=='non'){x.font='500 24px Figtree,sans-serif';x.fillText(P.nom(p),i*48+24,80,46)}i++}
  const t=new THREE.Mesh(geo.p,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));t.scale.set(L,bande,1);t.position.set(milieu(),-bande/2-.007,0);
  chute.add(f,r,t);Object.assign(chute.userData,{f,r,t});
}
function bouger(dx,dy,dz,dl=0){const u=piano.userData,o=V3(0,0,0).setFromMatrixPosition(piano.matrix);o.addScaledVector(u.x,dx).addScaledVector(u.z,dz);o.y+=dy;if(dl){const v=ww;ww+=dl/(P.wpos(hi)-P.wpos(lo));o.addScaledVector(u.x,-(ww-v)*25.5)}piano.matrix.setPosition(o);batir()}

/* ── Panneau de commande ── */
const themes=()=>[['tubes','Grands classiques'],...Object.entries(P.TH).filter(([k])=>k!=='tubes').map(([k,v])=>[k,v[0]]),...P.dossiers().map(d=>[d,P.libelle(d)]),...(P.mines().length?[['*','Mes imports']]:[])];
const liste=()=>{const[k]=themes()[themeI]||themes()[0];return k==='*'?P.mines():[...P.mines(),...P.LIB].filter(s=>s.th.includes(k))};
let zones=[];
function dessinerPanneau(){
  const s=P.s,L=vuePan==='liste'?liste():[],cl=[etape,erreur,vuePan,page,themeI,s.playing,s.wait,s.mode,P.version(),s.mains.join(),s.S&&Math.floor(Math.max(0,s.pos)),P.cur()?.id,P.vitesse,s.score.ok,s.score.ko,P.piano.n,P.piano.vu,P.micro.on,P.micro.vu,Math.round((stable.t||0)*20),erreur].join('|');
  if(cl===dess)return;dess=cl;zones=[];const c=ctx;c.clearRect(0,0,1280,560);c.fillStyle='#fbf4e6';c.beginPath();c.roundRect?c.roundRect(0,0,1280,560,36):c.rect(0,0,1280,560);c.fill();c.textBaseline='middle';
  const T=(t,x,y,f,w,a='left',col='#2a0c14')=>{c.fillStyle=col;c.font=f;c.textAlign=a;c.fillText(t,x,y,w)};
  const B=(id,t,x,y,w,h,on,col='#e9d9bf')=>{c.fillStyle=on?'#f2b632':col;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,18):c.rect(x,y,w,h);c.fill();T(t,x+w/2,y+h/2+2,'600 34px Figtree,sans-serif',w-16,'center');zones.push([id,x,y,w,h])};
  if(etape==='gauche'||etape==='droite'){
    T('Plaçons les notes sur ton piano',640,70,'700 48px Figtree,sans-serif',1200,'center');
    T(etape==='gauche'?'1. La touche blanche tout à GAUCHE':'2. La touche blanche tout à DROITE',640,170,'700 56px Figtree,sans-serif',1220,'center','#b3203f');
    T('Main : pose le bout de l’index au milieu de la touche et ne bouge plus.',640,270,'500 38px Figtree,sans-serif',1220,'center');T('Manette : pose la bille jaune sur la touche, puis appuie sur la gâchette.',640,330,'500 38px Figtree,sans-serif',1220,'center');
    c.fillStyle='#e9d9bf';c.fillRect(240,400,800,30);c.fillStyle='#6fc7bd';c.fillRect(240,400,800*Math.min(1,stable.t||0),30);if(erreur)T(erreur,640,490,'600 34px Figtree,sans-serif',1220,'center','#b3203f')}
  else if(vuePan==='jeu'){
    T(P.cur()?.t||'Choisis un morceau',40,58,'700 44px Figtree,sans-serif',860);T(s.S?`${Math.floor(Math.max(0,s.pos)/60)}:${String(Math.floor(Math.max(0,s.pos)%60)).padStart(2,'0')}`:'',1240,58,'600 36px Figtree,sans-serif',200,'right');
    B('play',s.playing?'Pause':'Jouer',40,110,230,110,true);B('debut','Début',290,110,180,110);B('moins','−',490,110,110,110);T(P.vitesse+' %',665,165,'700 38px Figtree,sans-serif',120,'center');B('plus','+',730,110,110,110);B('liste','Morceaux',860,110,380,110);
    B('mode',s.mode==='P'?'La musique m’attend':'Le morceau joue seul',40,240,430,100,s.mode==='P');B('g','Gauche',490,240,230,100,false,s.mains[1]?'#6fc7bd':'#e9d9bf');B('d','Droite',740,240,230,100,s.mains[0]);B('regler','Régler',990,240,250,100);
    const u=P.piano.n?'Piano relié'+(P.piano.vu?', dernière note '+P.nom(P.piano.vu)+' '+P.numero(P.piano.vu):''):P.micro.on?'Le micro écoute ton piano':'Pour que la musique t’attende :';T(u,40,400,'500 34px Figtree,sans-serif',P.piano.n||P.micro.on?800:540);
    if(!P.piano.n&&!P.micro.on){B('micro','Activer le micro',600,360,340,80);B('usb','Piano en USB',960,360,280,80)}
    if(s.mode==='P'&&s.score.ok)T(`${s.score.ok} bonnes notes, ${s.score.ko} à côté`,40,490,'600 34px Figtree,sans-serif',500);if(s.S)B('ver',P.NOMSV[P.version()],570,450,400,90);B('quitter','Quitter',990,450,250,90)}
  else if(vuePan==='liste'){const[,n]=themes()[themeI]||['',''];const pg=Math.max(1,Math.ceil(L.length/5));page=Math.min(page,pg-1);
    B('t-','‹',40,20,100,80);T(n,640,60,'700 42px Figtree,sans-serif',900,'center');B('t+','›',1140,20,100,80);
    L.slice(page*5,page*5+5).forEach((x,i)=>{const y=115+i*68;c.fillStyle=i%2?'#f5e8d0':'#fff';c.fillRect(40,y,1200,64);T(x.t,60,y+34,'600 32px Figtree,sans-serif',740);T(x.c,1220,y+34,'500 28px Figtree,sans-serif',380,'right','#74525a');zones.push(['s:'+x.id,40,y,1200,64])});
    B('p-','Précédents',40,470,260,76);T(`${page+1} / ${pg}`,640,508,'600 32px Figtree,sans-serif',200,'center');B('p+','Suivants',740,470,240,76);B('jeu','Retour',1000,470,240,76)}
  else{T('Ajuster la position',40,58,'700 44px Figtree,sans-serif',900);
    B('x-','← Gauche',40,110,280,95);B('x+','Droite →',340,110,280,95);B('y+','Monter',660,110,280,95);B('y-','Descendre',960,110,280,95);
    B('z-','Éloigner',40,225,280,95);B('z+','Rapprocher',340,225,280,95);B('l-','Rétrécir',660,225,280,95);B('l+','Élargir',960,225,280,95);
    B('i','Incliner les notes',40,340,580,95);B('recal','Montrer à nouveau les touches',660,340,580,95);B('jeu','C’est bon',400,455,480,90,true)}
  tex.needsUpdate=true}
function agir(id){const s=P.s;dess='';
  if(id.startsWith('s:')){P.ouvrir(id.slice(2));vuePan='jeu';return}
  ({play:()=>{if(!s.S){vuePan='liste';return}$('choix').hidden=true;s.playing?P.pause():P.jouer()},debut:()=>s.S&&P.aller(0),moins:()=>s.S&&P.vit(-.1),plus:()=>s.S&&P.vit(.1),liste:()=>{vuePan='liste'},jeu:()=>{vuePan='jeu'},regler:()=>{vuePan='regler'},
    mode:()=>P.mod(s.mode==='P'?'E':'P'),ver:()=>P.changeV((P.version()+1)%3),g:()=>P.main(1),d:()=>P.main(0),micro:()=>P.micro.demarre().then(()=>{if(P.micro.on)P.mod('P')}),usb:()=>P.piano.connecte(true).then(()=>{if(P.piano.n)P.mod('P')}),quitter:()=>ses&&ses.end(),
    't-':()=>{themeI=(themeI+themes().length-1)%themes().length;page=0},'t+':()=>{themeI=(themeI+1)%themes().length;page=0},'p-':()=>{page=Math.max(0,page-1)},'p+':()=>{page++},
    'x-':()=>bouger(-.004,0,0),'x+':()=>bouger(.004,0,0),'y+':()=>bouger(0,.004,0),'y-':()=>bouger(0,-.004,0),'z-':()=>bouger(0,0,-.005),'z+':()=>bouger(0,0,.005),'l-':()=>bouger(0,0,0,-.004),'l+':()=>bouger(0,0,0,.004),
    i:()=>{incl=incl>.9?0:incl+.22;batir()},recal:()=>{etape='gauche';pts=[];stable=[];piano.visible=false}}[id]||(()=>{}))()}
function viser(k){const m=new THREE.Matrix4().extractRotation(k.matrixWorld);rayon.ray.origin.setFromMatrixPosition(k.matrixWorld);rayon.ray.direction.set(0,0,-1).applyMatrix4(m);const h=rayon.intersectObject(panneau)[0];return h&&h.distance<3?h:null}
function choisir(k,i){
  if(etape==='gauche'||etape==='droite'){if(k.userData.src&&!k.userData.src.hand){const p=pointer(i);if(p)poser(p)}return}
  const h=viser(k);if(!h)return;const x=h.uv.x*1280,y=(1-h.uv.y)*560,z=zones.find(z=>x>=z[1]&&x<=z[1]+z[3]&&y>=z[2]&&y<=z[2]+z[4]);if(z)agir(z[0])}

/* ── Chaque image ── */
const tmp={a:null};
function image(t,f){
  P.vitesse=Math.round(parseInt($('sp').textContent)||100);
  const c=R.xr.getCamera(cam),tete=V3(0,0,0).setFromMatrixPosition(c.matrixWorld);
  if(etape!=='pret'){ // consigne devant le regard, doigt immobile = touche montrée
    const d=V3(0,0,-1).transformDirection(c.matrixWorld);d.y=0;d.normalize();const v=tete.clone().addScaledVector(d,.95);v.y=tete.y+.02;if(!tmp.a||tmp.a.distanceTo(v)>.45)tmp.a=v;panneau.position.lerp(tmp.a,.12);panneau.lookAt(tete);
    let vu=null;for(let i=0;i<2;i++){const p=pointer(i);if(p&&ctl[i].userData.src?.hand&&(!vu||p.y<vu.y))vu=p;else if(p&&!vu)vu=p}
    const q=monter.repere;q.visible=!!vu;if(vu)q.position.copy(vu);
    const main=ctl.some(k=>k.userData.src?.hand);
    if(vu&&main){if(!stable.p||stable.p.distanceTo(vu)>.012){stable.p=vu.clone();stable.d=t;stable.t=0}else{stable.t=(t-stable.d)/1600;
        if(stable.t>=1&&!(etape==='droite'&&vu.distanceTo(pts[0])<.3)){poser(stable.p);stable=[]}}}else stable.t=0}
  else{monter.repere.visible=false;const p=chute.localToWorld(V3(milieu(),HAUT+.18,.03));panneau.position.copy(p);panneau.lookAt(tete);defiler(t)}
  for(let i=0;i<2;i++){const h=etape==='pret'&&ctl[i].userData.src?viser(ctl[i]):null;curseurs[i].visible=!!h;if(h)curseurs[i].position.copy(h.point)}
  dessinerPanneau();R.render(scene,cam)}
function defiler(t){
  const s=P.s,S=s.S,tr=P.prefs.transp,duree=P.prefs.haut;let k=0,l=0,b=0;const on=new Map();
  if(S){const pos=s.pos,v=HAUT/duree;let i=0,j=S.notes.length,q=pos-S.maxd-.01;while(i<j){const m=i+j>>1;S.notes[m].t<q?i=m+1:j=m}
    for(;i<S.notes.length&&k<notes.length;i++){const n=S.notes[i];if(n.t>pos+duree)break;if(n.t+n.d<=pos)continue;const p=n.p+tr;if(p<lo||p>hi)continue;
      const y0=Math.max(0,(n.t-pos)*v),y1=Math.min(HAUT,(n.t+n.d-pos)*v-.002),h=Math.max(.004,y1-y0),N=P.NOIR[p%12],w=ww*(N?.52:.86),m=notes[k++],e=m.userData.e,eteint=n.h<2&&!s.mains[n.h];
      m.visible=true;m.material=eteint?mats.eteint[n.h]:mats.n[n.h][N];m.scale.set(w,h,.006);m.position.set(X(p),y0+h/2,N?.004:0);
      e.visible=n.h<2&&!eteint&&h>.022;if(e.visible){const z=Math.min(ww*.95,h);e.material=etiquette(p);e.scale.set(z,z,1);e.position.set(X(p),y0+z/2,N?.0085:.0045)}
      if(n.t<=pos&&!eteint&&s.playing)on.set(p,P.COL[n.h][0])}
    for(const x of S.beats){if(b>=barres.length)break;if(x.bar&&x.t>pos&&x.t<pos+duree){const m=barres[b++];m.visible=true;m.scale.set(X(hi)+ww,.0012,.001);m.position.set(milieu(),(x.t-pos)*v,-.003)}}
    if(s.mode==='P'&&s.playing&&s.gi<s.gates.length&&(s.wait||s.gates[s.gi].t-pos<.05))for(const[p,h]of s.gates[s.gi].need)if(!s.gates[s.gi].hit.has(p))on.set(p,P.COL[h][0]+'!')}
  for(const p in P.press)on.set(+p,P.press[p]);
  for(const[p,c]of on){if(l>=lampes.length)break;const m=lampes[l++],N=P.NOIR[p%12],e=m.userData.e,att=c.endsWith('!');m.visible=true;m.material.color.set(c.replace('!',''));m.material.opacity=att?.5+.4*Math.sin(t/160):.7;
    m.scale.set(ww*(N?.5:.92),N?.085:.055,1);m.position.set(X(p),N?.014:.003,N?-PROF+.065:0);e.visible=att;if(att){e.material=etiquette(p);e.scale.set(ww*1.1,ww*1.1,1);e.position.set(X(p),N?.02:.008,N?-PROF+.09:.004)}}
  for(;k<notes.length;k++){notes[k].visible=false;notes[k].userData.e.visible=false}for(;l<lampes.length;l++){lampes[l].visible=false;lampes[l].userData.e.visible=false}for(;b<barres.length;b++)barres[b].visible=false}
}
