import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
/* ================= OUTILS ================= */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u);};
const now=()=>performance.now()/1000;
const fr=(v,d=2)=>Number(v).toFixed(d).replace('.',',');

/* ================= PERSONNAGES ================= */
// V = vitesse, F = force, S = saut (détente), E = endurance, T = technique (sur 10)
const CHARS=[
 {nom:'Max « l’Éclair »',sexe:'h',taille:1.86,carrure:1.08,peau:'#c68642',cheveux:'#1b1b1b',coupe:'court',maillot:'#e53935',short:'#1a237e',V:10,F:6,S:6,E:5,T:6,perso:'Sprinteur explosif et un peu frimeur. Imbattable sur 100 m.'},
 {nom:'Léa « la Fusée »',sexe:'f',taille:1.70,carrure:.86,peau:'#f1c27d',cheveux:'#e0a526',coupe:'queue',maillot:'#ff7043',short:'#263238',V:9,F:3,S:7,E:8,T:7,perso:'Mince et vive, elle ne lâche rien dans le dernier virage du 400 m.'},
 {nom:'Bruno « le Costaud »',sexe:'h',taille:1.90,carrure:1.42,peau:'#e0ac69',cheveux:'#5d4037',coupe:'rase',maillot:'#2e7d32',short:'#111111',V:4,F:10,S:3,E:5,T:7,perso:'Une montagne de muscles, calme et puissant. Le roi des lancers.'},
 {nom:'Inès « la Girafe »',sexe:'f',taille:1.94,carrure:.9,peau:'#8d5524',cheveux:'#141414',coupe:'chignon',maillot:'#8e24aa',short:'#f5f5f5',V:7,F:4,S:10,E:6,T:7,perso:'Très grande et légère, elle survole la barre du saut en hauteur.'},
 {nom:'Tom « la Perche »',sexe:'h',taille:1.91,carrure:.9,peau:'#ffdbac',cheveux:'#c0392b',coupe:'court',maillot:'#0288d1',short:'#0d47a1',V:7,F:5,S:8,E:6,T:10,perso:'Grand, mince et perfectionniste : la technique avant tout.'},
 {nom:'Nadia « Marathon »',sexe:'f',taille:1.65,carrure:.8,peau:'#c68642',cheveux:'#3e2723',coupe:'queue',maillot:'#fdd835',short:'#1b5e20',V:6,F:3,S:5,E:10,T:8,perso:'Infatigable, elle gère sa course comme une horloge suisse.'},
 {nom:'Gus « le Petit Malin »',sexe:'h',taille:1.62,carrure:.95,peau:'#f1c27d',cheveux:'#212121',coupe:'herisse',maillot:'#00897b',short:'#004d40',V:8,F:4,S:6,E:7,T:9,perso:'Petit mais rusé : il a toujours le bon timing.'},
 {nom:'Olga « la Lanceuse »',sexe:'f',taille:1.81,carrure:1.32,peau:'#ffe0bd',cheveux:'#f2f2f2',coupe:'tresse',maillot:'#1565c0',short:'#b71c1c',V:5,F:9,S:5,E:6,T:7,perso:'La force tranquille venue du froid. Le disque est son meilleur ami.'},
 {nom:'Sam « l’Équilibré »',sexe:'h',taille:1.81,carrure:1.1,peau:'#8d5524',cheveux:'#111111',coupe:'afro',maillot:'#f4511e',short:'#3e2723',V:7,F:7,S:7,E:7,T:7,perso:'Bon partout, excellent nulle part : le décathlonien parfait.'},
 {nom:'Jade « Ninja »',sexe:'f',taille:1.68,carrure:.92,peau:'#f3d2b3',cheveux:'#101010',coupe:'carre',maillot:'#212121',short:'#c62828',V:8,F:5,S:8,E:6,T:8,perso:'Souple et silencieuse, elle bondit comme un ressort.'},
 {nom:'Hugo « Grand Gaillard »',sexe:'h',taille:2.01,carrure:1.25,peau:'#ffe0bd',cheveux:'#8d6e63',coupe:'court',maillot:'#5e35b1',short:'#212121',V:6,F:8,S:7,E:5,T:5,perso:'Deux mètres de bonne humeur. Un peu pataud mais costaud.'},
 {nom:'Papy « Turbo »',sexe:'h',taille:1.72,carrure:1.05,peau:'#ffdbac',cheveux:'#e0e0e0',coupe:'chauve',maillot:'#6d4c41',short:'#795548',V:5,F:6,S:5,E:6,T:10,perso:'70 ans, moustache et malice : l’expérience compense tout !'}
];
const shortName=c=>c.nom.replace(/\s*«.*$/,'');

/* ================= ÉPREUVES ================= */
// pts = barème décathlon [A,B,C,unité] (triple saut : barème adapté)
const EV={
 '100':{nom:'100 m',ic:'⚡',kind:'run',dist:100,unit:' s',lower:true,pts:[25.4347,18,1.81,'t']},
 'longueur':{nom:'Saut en longueur',ic:'🦘',kind:'runup',sub:'lj',unit:' m',pts:[0.14354,220,1.4,'cm']},
 'poids':{nom:'Lancer du poids',ic:'⚫',kind:'spin',sub:'shot',unit:' m',pts:[51.39,1.5,1.05,'m']},
 'hauteur':{nom:'Saut en hauteur',ic:'📏',kind:'height',sub:'hj',unit:' m',pts:[0.8465,75,1.42,'cm']},
 '400':{nom:'400 m',ic:'🏟️',kind:'run',dist:400,unit:' s',lower:true,pts:[1.53775,82,1.81,'t']},
 '110h':{nom:'110 m haies',ic:'🚧',kind:'run',dist:110,haies:true,unit:' s',lower:true,pts:[5.74352,28.5,1.92,'t']},
 'disque':{nom:'Lancer du disque',ic:'🥏',kind:'spin',sub:'discus',unit:' m',pts:[12.91,4,1.1,'m']},
 'perche':{nom:'Saut à la perche',ic:'🎋',kind:'height',sub:'pv',unit:' m',pts:[0.2797,100,1.35,'cm']},
 'javelot':{nom:'Lancer du javelot',ic:'🗡️',kind:'runup',sub:'jav',unit:' m',pts:[10.14,7,1.08,'m']},
 'triple':{nom:'Triple saut',ic:'👣',kind:'runup',sub:'tj',unit:' m',pts:[0.0552,500,1.4,'cm']}
};
const ORDER=['100','longueur','poids','hauteur','400','110h','disque','perche','javelot','triple'];
function points(id,perf){
 if(perf==null||!(perf>0))return 0;
 const [A,B,C,k]=EV[id].pts;const x=k==='t'?B-perf:k==='cm'?perf*100-B:perf-B;
 return x>0?Math.floor(A*Math.pow(x,C)):0;
}
function fmtPerf(id,v){
 if(id==='deca')return v==null?'—':Math.round(v).toLocaleString('fr-FR')+' pts';
 if(v==null)return '—';if(!(v>0))return id&&EV[id].lower?'Abandon':'Aucune marque';
 return fr(v)+EV[id].unit;
}
const recName=id=>id==='deca'?'Décathlon':EV[id].nom;
const better=(id,a,b)=>{if(!(a>0))return false;if(!(b>0))return true;return EV[id].lower?a<b:a>b;};

/* ================= RECORDS EN LIGNE (scores.js) ================= */
const HS=window.HighScore||null;
let RECS={},recState='load';
if(HS)HS.init({jeu:'athletisme',titre:'Athlétisme',page:'athletisme/',mode:'100 m',unite:' s',plusGrandEstMieux:false,decimales:2,position:'aucun'});
async function loadRecords(){
 if(!HS){recState='off';renderRecTab();return;}
 try{const all=await HS.tousLesRecords();RECS={};(all||[]).filter(r=>r&&r.jeu==='athletisme').forEach(r=>RECS[r.mode||'']=r);recState='ok';}
 catch(e){recState='err';}
 renderRecTab();
}
function recOf(id){const r=RECS[recName(id)];return r&&r.scores&&r.scores[0]||null;}
let recQ=Promise.resolve();
function submitRecord(id,perf,remarque){
 recQ=recQ.then(async()=>{
  if(!HS||!(perf>0))return;
  const deca=id==='deca';
  try{
   await HS.regler({mode:recName(id),unite:deca?' pts':EV[id].unit,plusGrandEstMieux:deca?true:!EV[id].lower,decimales:deca?0:2});
   const rang=await HS.envoyer(myName,deca?Math.round(perf):+perf.toFixed(2),recName(id),remarque);
   RECS[recName(id)]={jeu:'athletisme',mode:recName(id),scores:HS.top5()};
   renderRecTab();updateRecLine();
   if(rang===1)celebrate(true,id,perf);else if(rang>1)celebrate(false,id,perf,rang);
  }catch(e){console.warn(e);}
 });
 return recQ;
}

/* ================= SONS & MUSIQUES (Web Audio) ================= */
let AC=null,master,musG,sfxG,noiseBuf,crowdG=null;
let musicOn=ls('ath_music')!=='0',soundOn=ls('ath_sound')!=='0';
function auInit(){
 if(AC){if(AC.state==='suspended')AC.resume();return;}
 try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
 master=AC.createGain();master.gain.value=.9;master.connect(AC.destination);
 musG=AC.createGain();musG.gain.value=musicOn?.2:0;musG.connect(master);
 sfxG=AC.createGain();sfxG.gain.value=soundOn?.9:0;sfxG.connect(master);
 noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 crowdStart();if(curTune)musicStart(curTune,true);
}
const T0=()=>AC?AC.currentTime:0;
function noise(t,dur,o={}){
 if(!AC)return null;const{type='bandpass',f=1000,q=1,g=.5,a=.002,out=sfxG}=o;
 const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
 const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;
 const gn=AC.createGain();gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+a);gn.gain.exponentialRampToValueAtTime(.0008,t+dur);
 s.connect(fl);fl.connect(gn);gn.connect(out);s.start(t,Math.random()*1.5);s.stop(t+dur+.05);return fl;
}
function tone(t,f,dur,o={}){
 if(!AC)return;const{type='sine',g=.3,a=.005,out=sfxG,f2=null}=o;
 const os=AC.createOscillator();os.type=type;os.frequency.setValueAtTime(f,t);if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+dur);
 const gn=AC.createGain();gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(g,t+a);gn.gain.exponentialRampToValueAtTime(.0008,t+dur);
 os.connect(gn);gn.connect(out);os.start(t);os.stop(t+dur+.05);
}
const SFX={
 gun(){const t=T0();noise(t,.35,{type:'highpass',f:900,g:1});noise(t,.7,{type:'lowpass',f:320,g:.9});tone(t,130,.3,{g:.6,f2:40});},
 beep(f=880,d=.16){tone(T0(),f,d,{type:'square',g:.1});},
 step(){noise(T0(),.06,{f:2400,q:.8,g:.1});},
 whoosh(){const t=T0();const fl=noise(t,.55,{f:350,q:1.5,g:.35,a:.12});if(fl)fl.frequency.exponentialRampToValueAtTime(2600,t+.5);},
 thud(){const t=T0();noise(t,.35,{type:'lowpass',f:500,g:.8});tone(t,95,.3,{g:.45,f2:45});},
 sand(){noise(T0(),.6,{type:'lowpass',f:1400,g:.7,a:.01});},
 mat(){const t=T0();noise(t,.4,{type:'lowpass',f:260,g:.9});tone(t,70,.3,{g:.4,f2:40});},
 clang(){const t=T0();[523,1250,2010,2890].forEach((f,i)=>tone(t+i*.02,f,1.2-i*.2,{type:'triangle',g:.16}));noise(t,.15,{f:3200,g:.3});tone(t+.35,300,.4,{type:'triangle',g:.12});},
 knock(){const t=T0();tone(t,190,.16,{type:'square',g:.22,f2:90});noise(t,.14,{f:900,g:.45});},
 buzz(){tone(T0(),110,.55,{type:'sawtooth',g:.22});tone(T0(),116,.55,{type:'sawtooth',g:.18});},
 whistle(){tone(T0(),2300,.4,{g:.14});},
 ok(){const t=T0();tone(t,660,.12,{type:'square',g:.08});tone(t+.1,990,.2,{type:'square',g:.08});},
 clap(dur=3,dens=45,g=.28){
  if(!AC)return;const t=T0(),n=Math.floor(dur*dens);
  for(let i=0;i<n;i++){const u=Math.random(),tt=t+u*dur,fade=u<.6?1:1-(u-.6)/.4;noise(tt,.04+Math.random()*.05,{f:800+Math.random()*2200,q:1.3,g:g*fade*(.45+Math.random()*.55),a:.001});}
  noise(t,dur,{type:'lowpass',f:900,g:g*.5,a:.25});
 },
 cheer(dur=2.6,g=.4){if(!AC)return;const t=T0();const fl=noise(t,dur,{f:650,q:.8,g,a:.35});if(fl){fl.frequency.setValueAtTime(500,t);fl.frequency.linearRampToValueAtTime(900,t+dur*.4);}},
 fanfare(){
  if(!AC)return;const t=T0();
  [[0,523],[.14,659],[.28,784],[.42,1047],[.7,784],[.84,1047]].forEach(([d,f])=>{tone(t+d,f,.45,{type:'sawtooth',g:.08,out:sfxG});tone(t+d,f*1.004,.45,{type:'square',g:.035});});
  [1047,1319,1568].forEach(f=>tone(t+1.0,f,1.4,{type:'sawtooth',g:.07}));
 }
};
function crowdStart(){
 if(!AC||crowdG)return;const s=AC.createBufferSource();s.buffer=noiseBuf;s.loop=true;
 const fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=520;fl.Q.value=.6;
 crowdG=AC.createGain();crowdG.gain.value=.05;s.connect(fl);fl.connect(crowdG);crowdG.connect(sfxG);s.start();
}
function crowd(v){if(crowdG)crowdG.gain.setTargetAtTime(v,T0(),.35);}

const TUNES={
 menu:{bpm:124,chords:[[48,52,55],[45,48,52],[41,45,48],[43,47,50]],
  mel:[72,0,76,79,81,0,79,76, 72,0,76,0,74,72,69,0, 69,0,72,77,76,0,74,72, 71,0,74,0,79,0,0,0]},
 event:{bpm:138,chords:[[45,48,52],[41,45,48],[43,47,50],[40,44,47]],
  mel:[69,0,0,72,0,0,76,0, 77,0,76,0,72,0,74,0, 65,0,0,69,0,0,72,0, 71,0,72,0,74,0,76,0]},
 podium:{bpm:100,chords:[[48,52,55],[53,57,60],[43,47,50],[48,52,55]],
  mel:[72,0,72,74,76,0,72,0, 77,0,76,74,72,0,0,0, 74,0,74,76,77,0,74,0, 72,0,79,0,84,0,0,0]}
};
let curTune=null,seqTimer=null,seqStep=0,seqNext=0;
const mtof=m=>440*Math.pow(2,(m-69)/12);
function musicStart(name,force){
 if(curTune===name&&seqTimer&&!force)return;curTune=name;
 if(seqTimer){clearInterval(seqTimer);seqTimer=null;}
 if(!AC)return;seqStep=0;seqNext=AC.currentTime+.1;seqTimer=setInterval(seqTick,50);
 if(musG)musG.gain.setTargetAtTime(musicOn?(name==='event'?.11:.2):0,T0(),.3);
}
function seqTick(){
 const tu=TUNES[curTune];if(!tu||!AC)return;const sd=60/tu.bpm/2;
 while(seqNext<AC.currentTime+.25){
  const st=seqStep%32,ch=tu.chords[Math.floor(st/8)],t=seqNext;
  if(st%2===0)tone(t,mtof(ch[0]-12+(st%4===2?12:0)),sd*1.6,{type:'triangle',g:.34,out:musG});
  if(st%4===2)ch.forEach(n=>tone(t,mtof(n+12),sd*.9,{type:'square',g:.03,out:musG}));
  const m=tu.mel[st];if(m){tone(t,mtof(m),sd*1.7,{type:'square',g:.06,out:musG});tone(t,mtof(m+12),sd*1.2,{g:.03,out:musG});}
  if(st%4===0)tone(t,150,.18,{g:.55,f2:45,out:musG});
  if(st%8===4)noise(t,.14,{f:1800,q:.7,g:.3,out:musG});
  noise(t,.03,{type:'highpass',f:7000,g:.1,out:musG});
  seqNext+=sd;seqStep++;
 }
}

/* ================= RENDU HD : MOTEUR ================= */
const APP=new URLSearchParams(location.search).get('app')||'';
const IS_PC=!!window.ATH_PC||APP==='win';
const MOBILE=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
const QP={
 basse:{pr:1,sh:0,bloom:false,crowd:.18,screen:false,outline:false,label:'Légère',probe:0,god:0,cones:0,flare:0,grain:0,chairs:0},
 moyenne:{pr:1.5,sh:1024,bloom:true,crowd:.4,screen:true,outline:false,label:'Moyenne',probe:-1,god:0,cones:1,flare:0,grain:0,chairs:0},
 haute:{pr:2,sh:2048,bloom:true,crowd:.75,screen:true,outline:false,label:'Haute',probe:90,god:40,cones:1,flare:1,grain:0,chairs:1},
 ultra:{pr:2,sh:4096,bloom:true,crowd:1,screen:true,outline:false,label:'Ultra (AAA)',probe:24,god:72,cones:1,flare:1,grain:1,chairs:1}
};
const AMBS={
 jour:{label:'☀️ Jour',el:50,az:150,exp:.62,sun:3.6,sunC:0xfff1d6,hemi:.45,bloom:.22,fog:0xbfe6ff,flood:0,top:0x2a6ad8,hor:0xb9daf3,bot:0x9fbf8c,sky:0xfff3c0,clouds:0xffffff},
 soir:{label:'🌇 Coucher de soleil',el:7,az:245,exp:.6,sun:3.0,sunC:0xffa860,hemi:.35,bloom:.45,fog:0xf6b38a,flood:.5,top:0x3b3f9a,hor:0xffa06a,bot:0x8a6a7a,sky:0xffc070,clouds:0xffc0a8},
 nuit:{label:'🌙 Nuit (projecteurs)',el:-10,az:200,exp:.9,sun:2.6,sunC:0xeef4ff,hemi:.25,bloom:.5,fog:0x0c1630,flood:1,top:0x03081c,hor:0x16285a,bot:0x0a1020,sky:0xdfe8ff,clouds:0x2a3560}
};
const TEXS=(IS_PC||!MOBILE)?1024:512;
let QUAL=ls('athhd_q');if(!QP[QUAL])QUAL=IS_PC?'ultra':(APP==='quest'||APP==='android'||MOBILE)?'moyenne':'haute';
let AMB=ls('athhd_amb');if(!AMBS[AMB])AMB='jour';

const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,QP[QUAL].pr));renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.xr.enabled=true;
document.body.prepend(renderer.domElement);
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xc8dff0,220,900);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,6000);
const rig=new THREE.Group();rig.add(camera);scene.add(rig);
const hemi=new THREE.HemisphereLight(0xdfefff,0x3d5a2e,.55);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff3e0,3);sun.castShadow=true;
sun.shadow.camera.left=-34;sun.shadow.camera.right=34;sun.shadow.camera.top=34;sun.shadow.camera.bottom=-34;
sun.shadow.camera.near=1;sun.shadow.camera.far=420;sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;
scene.add(sun);scene.add(sun.target);
const sunDir=new THREE.Vector3(0,1,0);

// post-traitement (lueur des projecteurs, anticrénelage)
const rt=new THREE.WebGLRenderTarget(innerWidth,innerHeight,{type:THREE.HalfFloatType,samples:4});
const composer=new EffectComposer(renderer,rt);
composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.2,.55,.92);composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},sat:{value:1.08},con:{value:1.04},vig:{value:.22}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D tDiffuse;uniform float sat,con,vig;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(l),c.rgb,sat);c.rgb=(c.rgb-.5)*con+.5;float d=distance(vUv,vec2(.5));c.rgb*=1.-vig*smoothstep(.42,.9,d);gl_FragColor=c;}'});
composer.addPass(grade);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight);});

/* ---------- matériaux & textures procédurales ---------- */
const M=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75,metalness:0},o));
const GRAD=(()=>{const t=new THREE.DataTexture(new Uint8Array([105,175,235,255]),4,1,THREE.RedFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t;})();
const TM=(c,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.45,metalness:0},o));if(o.side)m.side=o.side;return m;};
const OUTLINE=new THREE.MeshBasicMaterial({color:0x221433,side:THREE.BackSide});
OUTLINE.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed+=normalize(normal)*.011;');};
const OUTS=[];
function addOutlines(root){root.traverse(m=>{if(m.isMesh&&!m.userData.noOut&&!m.userData.isOut&&m.geometry.attributes.position.count>24){const o=new THREE.Mesh(m.geometry,OUTLINE);o.userData.isOut=true;o.visible=QP[QUAL].outline;m.add(o);OUTS.push(o);}});}
function canvasTex(w,h,draw,rep){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
 if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}
 t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;
}
// texture + normal map à partir d'un dessin en niveaux (bruit)
function noiseMaps(size,paint,amp=2,rep=[1,1],rough=null){
 const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');paint(g,size);
 const src=g.getImageData(0,0,size,size).data;
 const n=document.createElement('canvas');n.width=n.height=size;const ng=n.getContext('2d');const out=ng.createImageData(size,size);
 const L=(x,y)=>{x=(x+size)%size;y=(y+size)%size;const i=(y*size+x)*4;return(src[i]+src[i+1]+src[i+2])/765;};
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const dx=(L(x+1,y)-L(x-1,y))*amp,dy=(L(x,y+1)-L(x,y-1))*amp,l=Math.hypot(dx,dy,1),i=(y*size+x)*4;
  out.data[i]=(-dx/l*.5+.5)*255;out.data[i+1]=(dy/l*.5+.5)*255;out.data[i+2]=(1/l*.5+.5)*255;out.data[i+3]=255;}
 ng.putImageData(out,0,0);
 // rugosité (vert) et occlusion (rouge) tirées du relief : creux = plus mat et plus sombres
 const r=document.createElement('canvas');r.width=r.height=size;const rg=r.getContext('2d');const ro=rg.createImageData(size,size);const[r0,r1]=rough||[.6,1];
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const h=L(x,y),cav=clamp(((L(x-2,y)+L(x+2,y)+L(x,y-2)+L(x,y+2))/4-h)*amp*2.2,0,1),i=(y*size+x)*4;
  ro.data[i]=(1-cav*.85)*255;ro.data[i+1]=clamp(r1-(r1-r0)*h+cav*.15,0,1)*255;ro.data[i+2]=0;ro.data[i+3]=255;}
 rg.putImageData(ro,0,0);
 const map=new THREE.CanvasTexture(c),nm=new THREE.CanvasTexture(n),orm=new THREE.CanvasTexture(r);map.colorSpace=THREE.SRGBColorSpace;
 [map,nm,orm].forEach(t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=renderer.capabilities.getMaxAnisotropy();});
 return{map,normalMap:nm,roughnessMap:orm,aoMap:orm};
}
function speckle(g,s,base,n,vari,size=1){
 g.fillStyle=base;g.fillRect(0,0,s,s);
 for(let i=0;i<n;i++){const v=(Math.random()-.5)*vari;g.fillStyle=v>0?`rgba(255,255,255,${v})`:`rgba(0,0,0,${-v})`;g.fillRect(Math.random()*s,Math.random()*s,size,size);}
}
// piste en résine EPDM : granulés rouges de tailles variées, quelques granulés noirs
const tTrack=noiseMaps(TEXS/2,(g,s)=>{speckle(g,s,'#c24a2c',s*s*.5,.3,1.2);
 for(let i=0;i<s*s*.06;i++){const v=Math.random();g.fillStyle=v<.08?'rgba(40,20,18,.55)':v<.55?'rgba(120,30,18,.35)':'rgba(240,130,100,.28)';const r=rnd(.6,1.8);g.beginPath();g.arc(Math.random()*s,Math.random()*s,r,0,7);g.fill();}},3,[1,6],[.72,1]);
const tGrass=noiseMaps(TEXS,(g,s)=>{
 g.fillStyle='#3d8f2e';g.fillRect(0,0,s,s);g.fillStyle='#47a136';for(let i=0;i<4;i+=2)g.fillRect(i*s/4,0,s/4,s);
 for(let i=0;i<s*s*.25;i++){const v=Math.random();g.fillStyle=v<.5?'rgba(20,90,15,.18)':'rgba(200,255,140,.15)';g.save();g.translate(Math.random()*s,Math.random()*s);g.rotate(rnd(-.5,.5));g.fillRect(0,0,1,rnd(2,4.5));g.restore();}
 for(let i=0;i<30;i++){const x=Math.random()*s,y=Math.random()*s,r=rnd(20,70),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(90,70,20,.07)');gr.addColorStop(1,'rgba(90,70,20,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);}
},2,[.05,.05],[.8,1]);
const tSand=noiseMaps(256,(g,s)=>{speckle(g,s,'#e3c98a',30000,.35,1.2);g.strokeStyle='rgba(120,90,40,.18)';for(let y=0;y<s;y+=9){g.beginPath();g.moveTo(0,y);for(let x=0;x<=s;x+=16)g.lineTo(x,y+Math.sin(x*.2)*1.5);g.stroke();}},4,[3,1]);
const tConcrete=noiseMaps(256,(g,s)=>{speckle(g,s,'#9da3a8',20000,.25,1.5);
 for(let i=0;i<14;i++){const x=Math.random()*s,y=Math.random()*s,r=rnd(10,50),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(60,55,50,.12)');gr.addColorStop(1,'rgba(60,55,50,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);}
 g.strokeStyle='rgba(40,40,40,.35)';g.lineWidth=1.5;g.beginPath();g.moveTo(0,s-1);g.lineTo(s,s-1);g.moveTo(s-1,0);g.lineTo(s-1,s);g.stroke();},2.5,[1,1],[.75,.98]);
// métal brossé (aluminium des bordures, poteaux)
const tMetal=noiseMaps(256,(g,s)=>{g.fillStyle='#b4bac2';g.fillRect(0,0,s,s);for(let i=0;i<2500;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'0,0,0'},${rnd(.03,.1)})`;g.fillRect(0,Math.random()*s,s,rnd(.5,1.5));}},1,[2,2],[.22,.42]);

const matTrack=new THREE.MeshStandardMaterial({color:0xffffff,map:tTrack.map,normalMap:tTrack.normalMap,normalScale:new THREE.Vector2(1.4,1.4),roughnessMap:tTrack.roughnessMap,aoMap:tTrack.aoMap,aoMapIntensity:.8,roughness:1,side:THREE.DoubleSide});
const matWhite=M(0xf5f5f5,{roughness:.6,side:THREE.DoubleSide});
const matSand=new THREE.MeshStandardMaterial({color:0xffffff,map:tSand.map,normalMap:tSand.normalMap,roughnessMap:tSand.roughnessMap,aoMap:tSand.aoMap,roughness:1});
const matBlueMat=M(0x2f6bff,{roughness:.6}),matGrey=new THREE.MeshStandardMaterial({color:0xffffff,map:tMetal.map,normalMap:tMetal.normalMap,normalScale:new THREE.Vector2(.3,.3),roughnessMap:tMetal.roughnessMap,roughness:1,metalness:.9}),matDark=M(0x23272e,{roughness:.6});
const matConcrete=new THREE.MeshStandardMaterial({color:0xffffff,map:tConcrete.map,normalMap:tConcrete.normalMap,roughnessMap:tConcrete.roughnessMap,aoMap:tConcrete.aoMap,roughness:1,side:THREE.DoubleSide});

/* ---------- géométrie de la piste ---------- */
const LS=84.39,RR=(400-2*LS)/(2*Math.PI),LW=1.22,NL=8,TW=NL*LW;
const laneD=l=>.61+l*LW;
function cl(s){
 s=((s%400)+400)%400;const a=Math.PI*RR;
 if(s<a){const t=s/RR;return{x:LS/2+RR*Math.sin(t),z:-RR+RR*Math.cos(t),tx:Math.cos(t),tz:-Math.sin(t),nx:Math.sin(t),nz:Math.cos(t)};}
 s-=a;if(s<LS)return{x:LS/2-s,z:-2*RR,tx:-1,tz:0,nx:0,nz:-1};
 s-=LS;if(s<a){const p=s/RR;return{x:-LS/2-RR*Math.sin(p),z:-RR-RR*Math.cos(p),tx:-Math.cos(p),tz:Math.sin(p),nx:-Math.sin(p),nz:-Math.cos(p)};}
 s-=a;return{x:-LS/2+s,z:0,tx:1,tz:0,nx:0,nz:1};
}
const straight=s=>({x:s,z:0,tx:1,tz:0,nx:0,nz:1});
function strip(fn,s0,s1,d0,d1,steps,mat,y0=0,y1=y0,urep=1,parent=scene){
 const pos=[],uv=[],idx=[];
 for(let i=0;i<=steps;i++){
  const s=s0+(s1-s0)*i/steps,c=fn(s);
  pos.push(c.x+c.nx*d0,y0,c.z+c.nz*d0,c.x+c.nx*d1,y1,c.z+c.nz*d1);
  uv.push(i/steps*urep,0,i/steps*urep,1);
  if(i<steps){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.Mesh(g,mat);m.receiveShadow=true;parent.add(m);return m;
}
function box(w,h,d,mat,x,y,z,parent=scene){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
function cyl(r,h,mat,x,y,z,parent=scene,seg=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,seg),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}

const Z_LJ=-2*RR-TW-3.2,Z_PV=-2*RR-TW-9.5,Z_JAV=-RR,ZHJ=-57.5,XHJ=-55;
const CIRC={x:-25,z:-16};
const LJ_BOARD=11,TJ_BOARD=0,PIT0=12,PIT1=25,PV_BOX=20,JAV_FOUL=-36;
const officials=[];
let boardTex=null,clockTex=null,ledTex=null,crowdMesh=null,crowdMat=null,flashPts=null,stars=null,tvRT=null,tvScreen=null,floodPanels=[],chairMesh=null;
const tvCam=new THREE.PerspectiveCamera(28,16/9,.5,1500);
const CROWD={cheer:0,base:.08};

(function buildStadium(){
 // sol extérieur
 const gr=new THREE.Mesh(new THREE.PlaneGeometry(1400,1400),new THREE.MeshStandardMaterial({color:0x8a9aa0,map:tGrass.map,roughness:1}));
 gr.rotation.x=-Math.PI/2;gr.position.y=-.06;gr.receiveShadow=true;scene.add(gr);
 // pelouse centrale
 const sh=new THREE.Shape();sh.moveTo(-LS/2,0);sh.lineTo(LS/2,0);sh.absarc(LS/2,RR,RR,-Math.PI/2,Math.PI/2,false);sh.lineTo(-LS/2,2*RR);sh.absarc(-LS/2,RR,RR,Math.PI/2,Math.PI*1.5,false);
 const inf=new THREE.Mesh(new THREE.ShapeGeometry(sh,64),new THREE.MeshStandardMaterial({color:0xffffff,map:tGrass.map,normalMap:tGrass.normalMap,roughnessMap:tGrass.roughnessMap,aoMap:tGrass.aoMap,roughness:1}));
 inf.rotation.x=-Math.PI/2;inf.position.y=.004;inf.receiveShadow=true;scene.add(inf);
 // piste, prolongement 100 m, lignes
 strip(cl,0,400,-.3,TW+.8,320,matTrack,.01,.01,200);
 strip(straight,-LS/2-32,-LS/2+.5,-.3,TW+.8,6,matTrack,.014,.014,16);
 strip(cl,0,400,TW+.8,TW+15,320,new THREE.MeshStandardMaterial({color:0xb8c4b0,map:tGrass.map,normalMap:tGrass.normalMap,roughness:.95}),.006,.006,40);
 const lineMat=M(0xffffff,{roughness:.35,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 for(let k=0;k<=NL;k++){strip(cl,0,400,k*LW-.025,k*LW+.025,320,lineMat,.02);strip(straight,-LS/2-32,-LS/2,k*LW-.025,k*LW+.025,2,lineMat,.024);}
 // bordure intérieure en aluminium
 strip(cl,0,400,-.42,-.3,320,matGrey,.08);strip(cl,0,400,-.42,-.42,320,matGrey,0,.08);strip(cl,0,400,-.3,-.3,320,matGrey,0,.08);
 // ligne d'arrivée (avec damier) + départs
 const fin=canvasTex(64,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#111';for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16)if(((x+y)/16)%2)g.fillRect(x,y,16,16);});
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(.5,TW),new THREE.MeshStandardMaterial({map:fin,roughness:.6,polygonOffset:true,polygonOffsetFactor:-3}));
 fl.rotation.x=-Math.PI/2;fl.position.set(LS/2+.25,.025,TW/2);fl.receiveShadow=true;scene.add(fl);
 box(.08,.01,TW,lineMat,LS/2-100,.025,TW/2).castShadow=false;box(.08,.01,TW,M(0xffd600),LS/2-110,.025,TW/2).castShadow=false;
 for(let l=0;l<NL;l++){const t=canvasTex(128,128,g=>{g.fillStyle='#fff';g.font='bold 100px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(l+1,64,70);});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.6}));p.rotation.set(-Math.PI/2,0,Math.PI/2);p.position.set(LS/2+1.4,.03,laneD(l));scene.add(p);
  const q=p.clone();q.position.x=LS/2-100-1.2;q.rotation.z=-Math.PI/2;scene.add(q);}
 // poteau de photo-finish + chronomètre géant
 cyl(.06,4,matGrey,LS/2+.2,2,TW+1.6);box(.35,.35,.35,matDark,LS/2+.2,4.1,TW+1.6);
 clockTex=canvasTex(512,128,()=>{});
 const ck=new THREE.Mesh(new THREE.PlaneGeometry(4,1),new THREE.MeshBasicMaterial({map:clockTex,toneMapped:false}));
 ck.position.set(LS/2+6,2.4,-3.2);ck.rotation.y=-.35;scene.add(ck);box(4.2,1.2,.2,matDark,LS/2+6.05,2.4,-3.3).rotation.y=-.35;cyl(.08,1.8,matGrey,LS/2+6,.9,-3.4);
 // tribunes à gradins (2 étages) + spectateurs instanciés
 const seatTex=canvasTex(256,64,(g,w,h)=>{g.fillStyle='#5a616b';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle=['#ff4757','#ffa502','#ffd32a','#2ed573','#1e90ff','#a55eea','#ff6b81'][Math.floor(x/16)%7];g.fillRect(x+2,8,12,40);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+2,40,12,8);}},[1,1]);
 seatTex.wrapS=THREE.RepeatWrapping;
 const seatMat=new THREE.MeshStandardMaterial({map:seatTex,roughness:.6,side:THREE.DoubleSide});
 const rows=[];
 const tier=(d0,y0,n,dd,dy)=>{for(let r=0;r<n;r++){const d=d0+r*dd,y=y0+r*dy;
   strip(cl,0,400,d,d+dd,200,seatMat,y+dy,y+dy,(400+2*Math.PI*d)/1.2);
   strip(cl,0,400,d,d,200,matConcrete,y,y+dy,40);rows.push([d+dd*.45,y+dy]);}};
 tier(TW+17,.9,18,.85,.48);
 const d1=TW+17+18*.85;strip(cl,0,400,d1,d1+3.5,200,matConcrete,.9+18*.48,.9+18*.48,60);
 const vipTex=canvasTex(256,64,(g,w,h)=>{g.fillStyle='#1c2430';g.fillRect(0,0,w,h);for(let x=4;x<w;x+=32){const gr=g.createLinearGradient(0,8,0,56);gr.addColorStop(0,'#ffe9b8');gr.addColorStop(1,'#c98a3c');g.fillStyle=gr;g.fillRect(x,10,26,44);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x+2,12,8,40);}},[1,1]);vipTex.wrapS=THREE.RepeatWrapping;
 strip(cl,0,400,d1+3.5,d1+3.5,200,new THREE.MeshStandardMaterial({map:vipTex,emissive:0xffffff,emissiveMap:vipTex,emissiveIntensity:.25,roughness:.15,metalness:.3,side:THREE.DoubleSide}),.9+18*.48,.9+18*.48+3.2,90);
 tier(d1+3.5,.9+18*.48+3.2,16,.85,.56);
 const dTop=d1+3.5+16*.85,yTop=.9+18*.48+3.2+16*.56;
 for(let s0=6;s0<400;s0+=22){strip(cl,s0,s0+1.3,TW+17,d1,1,matConcrete,1.0,.9+18*.48+.02,1);strip(cl,s0,s0+1.3,d1+3.5,dTop,1,matConcrete,.9+18*.48+3.3,yTop+.05,1);}
 strip(cl,0,400,dTop,dTop,200,matConcrete,0,yTop+2.5,60); // mur arrière / façade
 strip(cl,0,400,TW+16.2,TW+16.2,200,matConcrete,0,1.38,60); // muret avant
 // panneaux LED autour de la piste (défilants)
 ledTex=canvasTex(1024,64,(g,w,h)=>{const ads=[['ATHLÉTISME','#ffd600','#0d47a1'],['DÉCATHLON','#fff','#c62828'],['NEW WORLD RECORD','#111','#ffd600'],['ALLEZ !','#fff','#2e7d32'],['10 ÉPREUVES','#fff','#6a1b9a'],['RECORD !','#ffd600','#111']];
  let x=0;ads.forEach(([t,fc,bc])=>{const ww=w/ads.length;g.fillStyle=bc;g.fillRect(x,0,ww,h);g.fillStyle=fc;g.font='bold 34px Impact,Arial';g.textAlign='center';g.fillText(t,x+ww/2,45);x+=ww;});},[1,1]);
 ledTex.wrapS=THREE.RepeatWrapping;ledTex.repeat.set(-1,1);
 strip(cl,0,400,TW+15,TW+15,240,new THREE.MeshStandardMaterial({map:ledTex,emissive:0xffffff,emissiveMap:ledTex,emissiveIntensity:.55,roughness:.4,side:THREE.DoubleSide}),.05,1.05,46);
 strip(cl,0,400,TW+15,TW+15.15,240,matDark,1.05,1.05);
 // toits sur les deux lignes droites + rampes de projecteurs
 const roofMat=M(0xf4f6fb,{roughness:.6,metalness:.05,side:THREE.DoubleSide,emissive:0x7a8296,emissiveIntensity:.55});
 const pr=Math.PI*RR;
 [[pr-6,pr+LS+6],[2*pr+LS-6,400+6]].forEach(([s0,s1])=>{
  strip(cl,s0,s1,TW+30,dTop+1,40,roofMat,yTop+7,yTop+4);
  strip(cl,s0,s1,TW+30,TW+30,40,roofMat,yTop+6.2,yTop+7);
  for(let s=s0+4;s<s1-2;s+=12){const c=cl(s);const x=c.x+c.nx*(dTop+.5),z=c.z+c.nz*(dTop+.5);cyl(.35,yTop+4.5,matGrey,x,(yTop+4.5)/2,z);}
  for(let s=s0+3;s<s1-2;s+=7){const c=cl(s);const p=new THREE.Mesh(new THREE.BoxGeometry(2.4,.3,1.1),new THREE.MeshStandardMaterial({color:0x222222,emissive:0xfff6e0,emissiveIntensity:0}));
   p.position.set(c.x+c.nx*(TW+31),yTop+6.6,c.z+c.nz*(TW+31));p.rotation.y=Math.atan2(c.tx,c.tz);scene.add(p);floodPanels.push(p);}
 });
 // tours d'éclairage dans les virages
 [[LS/2+RR+TW+44,-RR+30],[LS/2+RR+TW+44,-RR-30],[-LS/2-RR-TW-44,-RR+30],[-LS/2-RR-TW-44,-RR-30]].forEach(([x,z])=>{
  cyl(.7,yTop+22,matGrey,x,(yTop+22)/2,z);
  const lp=new THREE.Mesh(new THREE.BoxGeometry(9,5,.6),new THREE.MeshStandardMaterial({color:0x333333,emissive:0xfff6e0,emissiveIntensity:0}));
  lp.position.set(x,yTop+23,z);lp.lookAt(0,0,-RR);scene.add(lp);floodPanels.push(lp);
 });
 // spectateurs (instanciés, animés dans le shader)
 // spectateur : buste, jambes assises, tête, deux bras articulés (animés dans le shader)
 const P=(g,k)=>{g=g.toNonIndexed();g.setAttribute('part',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count).fill(k),1));g.deleteAttribute('uv');return g;};
 const torso=new THREE.CylinderGeometry(.16,.2,.46,8);torso.translate(0,.44,0);
 const sh2=new THREE.SphereGeometry(.2,8,4,0,Math.PI*2,0,Math.PI/2);sh2.scale(1.05,.35,.8);sh2.translate(0,.66,0);
 const legs=new THREE.BoxGeometry(.34,.18,.44);legs.translate(0,.13,.14);
 const shins=new THREE.BoxGeometry(.3,.34,.14);shins.translate(0,-.05,.34);
 const head=new THREE.IcosahedronGeometry(.115,1);head.scale(.92,1.05,.98);head.translate(0,.82,.02);
 const armL=new THREE.CylinderGeometry(.05,.045,.44,6);armL.translate(-.225,.43,0);
 const armR=armL.clone();armR.translate(.45,0,0);
 const pg=mergeGeometries([P(torso,0),P(sh2,0),P(legs,0),P(shins,0),P(head,1),P(armL,2),P(armR,3)]);
 const pos=[];rows.forEach(([d,y])=>{const per=400+2*Math.PI*d,n=Math.floor(per/.62);for(let i=0;i<n;i++){if(Math.random()<.18)continue;pos.push([i/n*400+rnd(-.08,.08),d,y]);}});
 pos.sort(()=>Math.random()-.5);
 const N=pos.length;
 crowdMat=new THREE.MeshStandardMaterial({roughness:.8});
 crowdMat.onBeforeCompile=sh=>{
  sh.uniforms.uTime={value:0};sh.uniforms.uCheer={value:0};crowdMat.userData.sh=sh;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float part;attribute float aPhase;attribute vec3 aSkin;varying float vPart;varying vec3 vSkin;varying float vY;varying float vHand;uniform float uTime;uniform float uCheer;')
   .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nfloat sd=part>2.5?1.:-1.;float isArm=step(1.5,part);float jmp=max(0.,sin(uTime*(7.+aPhase*4.)+aPhase*50.));float up=isArm*clamp(uCheer*1.6-aPhase*.5,0.,1.)*(2.5+.4*sin(uTime*9.+aPhase*40.));float ca=cos(up*sd),sa=sin(up*sd);objectNormal.xy=mat2(ca,sa,-sa,ca)*objectNormal.xy;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvPart=part;vSkin=aSkin;vY=position.y;vHand=isArm*step(position.y,.27);vec2 pv=vec2(.225*sd,.64);transformed.xy=mat2(ca,sa,-sa,ca)*(transformed.xy-pv)*isArm+pv*isArm+transformed.xy*(1.-isArm);transformed.y+=uCheer*jmp*.28+sin(uTime*1.3+aPhase*30.)*.015;transformed.x+=sin(uTime*.9+aPhase*20.)*.02;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vPart;varying vec3 vSkin;varying float vY;varying float vHand;')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat hd=1.-step(.5,abs(vPart-1.));diffuseColor.rgb=mix(diffuseColor.rgb,vSkin,max(hd,vHand));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.16),step(vY,.24)*(1.-hd)*(1.-step(1.5,vPart)));diffuseColor.rgb=mix(diffuseColor.rgb,vSkin*.22,step(.86,vY)*hd);');
 };
 crowdMesh=new THREE.InstancedMesh(pg,crowdMat,N);
 const ph=new Float32Array(N),sk=new Float32Array(N*3),skins=[[.95,.78,.62],[.78,.55,.38],[.55,.36,.22],[.98,.86,.74],[.4,.26,.16]];
 const cols=[0xe53935,0xfdd835,0x1e88e5,0xffffff,0x43a047,0xfb8c00,0x8e24aa,0xec407a,0x222222,0x90caf9,0x00acc1,0xd84315];
 const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),col=new THREE.Color();
 pos.forEach(([s,d,y],i)=>{const c=cl(s);q.setFromAxisAngle(new THREE.Vector3(0,1,0),Math.atan2(-c.nx,-c.nz));
  const sc=rnd(.9,1.1);m4.compose(new THREE.Vector3(c.x+c.nx*d,y,c.z+c.nz*d),q,new THREE.Vector3(sc,sc,sc));crowdMesh.setMatrixAt(i,m4);
  col.setHex(cols[Math.random()*cols.length|0]);crowdMesh.setColorAt(i,col);ph[i]=Math.random();const k=skins[Math.random()*skins.length|0];sk.set(k,i*3);});
 pg.setAttribute('aPhase',new THREE.InstancedBufferAttribute(ph,1));pg.setAttribute('aSkin',new THREE.InstancedBufferAttribute(sk,3));
 crowdMesh.frustumCulled=false;scene.add(crowdMesh);crowdMesh.userData.max=N;
 // sièges individuels (une instance par place, même les places vides)
 {const seat=mergeGeometries([new THREE.BoxGeometry(.44,.05,.38).translate(0,.03,.08),new THREE.BoxGeometry(.44,.46,.05).translate(0,.26,-.15),new THREE.BoxGeometry(.06,.3,.06).translate(0,-.13,.05)].map(g=>{g.deleteAttribute('uv');return g;}));
  const slots=[];rows.forEach(([d,y])=>{const per=400+2*Math.PI*d,n=Math.floor(per/.62);for(let i=0;i<n;i++)slots.push([i/n*400,d,y]);});
  const sm=new THREE.MeshStandardMaterial({roughness:.38,metalness:0});
  chairMesh=new THREE.InstancedMesh(seat,sm,slots.length);const m=new THREE.Matrix4(),qq=new THREE.Quaternion(),cc=new THREE.Color(),sc=[0x1565c0,0x1976d2,0x0d47a1,0xffffff,0xfbc02d];
  slots.forEach(([s0,d,y],i)=>{const c=cl(s0);qq.setFromAxisAngle(new THREE.Vector3(0,1,0),Math.atan2(-c.nx,-c.nz));m.compose(new THREE.Vector3(c.x+c.nx*(d-.08),y-.02,c.z+c.nz*(d-.08)),qq,new THREE.Vector3(1,1,1));chairMesh.setMatrixAt(i,m);
   const band=Math.floor(s0/25)%5;cc.setHex(sc[(band===3&&Math.floor(y)%3)?0:band]);chairMesh.setColorAt(i,cc);});
  chairMesh.frustumCulled=false;chairMesh.receiveShadow=true;scene.add(chairMesh);chairMesh.userData.max=slots.length;}
 // flashs des photographes dans le public
 const fp=[];for(let i=0;i<500;i++){const[s,d,y]=pos[Math.random()*N|0];const c=cl(s);fp.push(c.x+c.nx*d,y+.75,c.z+c.nz*d);}
 const fgeo=new THREE.BufferGeometry();fgeo.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));
 fgeo.setAttribute('ph',new THREE.Float32BufferAttribute(Array.from({length:500},()=>Math.random()*100),1));
 flashPts=new THREE.Points(fgeo,new THREE.ShaderMaterial({uniforms:{uTime:{value:0},uAmt:{value:.3}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'attribute float ph;uniform float uTime;varying float vA;void main(){vA=pow(max(0.,sin(uTime*1.7+ph)),400.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=(7.*vA)*(300./-mv.z)+.0;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float uAmt;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,1.,.95)*6.,smoothstep(.5,0.,d)*vA*uAmt);}'}));
 scene.add(flashPts);
 // étoiles (nuit)
 const sp=[];for(let i=0;i<1500;i++){const v=new THREE.Vector3().randomDirection();if(v.y<.1)v.y=Math.abs(v.y)+.1;v.normalize().multiplyScalar(3000);sp.push(v.x,v.y,v.z);}
 const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
 stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85}));scene.add(stars);
 // écrans géants dans les virages : direct TV (gauche) et tableau (droite)
 tvRT=new THREE.WebGLRenderTarget(640,360,{samples:2});tvRT.texture.colorSpace=THREE.SRGBColorSpace;
 boardTex=canvasTex(1024,448,()=>{});
 [[-1,tvRT.texture],[1,boardTex]].forEach(([sd,tex])=>{
  const x=sd*(LS/2+RR+dTop-2),zc=-RR;
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(30,13.5),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));
  scr.position.set(x-sd*.4,yTop+9,zc);scr.rotation.y=sd<0?Math.PI/2:-Math.PI/2;scene.add(scr);if(sd<0)tvScreen=scr;
  box(1,15,32,matDark,x,yTop+9,zc);cyl(.6,yTop+4,matGrey,x+sd*.6,(yTop+4)/2,zc-10);cyl(.6,yTop+4,matGrey,x+sd*.6,(yTop+4)/2,zc+10);
 });
 // aire de longueur / triple saut
 strip(straight,TJ_BOARD-42,PIT0,-.61,.61,6,matTrack,.012,.012,27).position.z=Z_LJ;
 const pit=new THREE.Mesh(new THREE.BoxGeometry(PIT1-PIT0,.1,2.9),matSand);pit.position.set((PIT0+PIT1)/2,.02,Z_LJ);pit.receiveShadow=true;scene.add(pit);
 [[-1.5],[1.5]].forEach(([dz])=>box(PIT1-PIT0+.3,.12,.12,matConcrete,(PIT0+PIT1)/2,.04,Z_LJ+dz));
 [LJ_BOARD,TJ_BOARD].forEach(x=>{box(.2,.03,1.22,M(0xffffff,{roughness:.5}),x,.03,Z_LJ);box(.1,.031,1.22,M(0x8d6e63),x+.15,.03,Z_LJ);});
 // perche
 strip(straight,PV_BOX-42,PV_BOX,-.61,.61,6,matTrack,.012,.012,27).position.z=Z_PV;
 box(.6,.05,.4,matDark,PV_BOX,.02,Z_PV);
 const pvm=box(6,.8,6,matBlueMat,PV_BOX+3.5,.4,Z_PV);box(6.05,.06,6.05,M(0x0d3c8f),PV_BOX+3.5,.81,Z_PV);
 // hauteur
 box(5,.6,6,matBlueMat,XHJ+2.7,.3,ZHJ);box(5.05,.05,6.05,M(0x0d3c8f),XHJ+2.7,.61,ZHJ);
 const apron=new THREE.Mesh(new THREE.CircleGeometry(16,64),matTrack);apron.rotation.x=-Math.PI/2;apron.position.set(XHJ-6,.008,ZHJ);apron.receiveShadow=true;scene.add(apron);
 // javelot
 strip(straight,JAV_FOUL-32,JAV_FOUL,-2,2,6,matTrack,.012,.012,20).position.z=Z_JAV;
 const arc=new THREE.Mesh(new THREE.RingGeometry(7.9,8,32,1,-.5,1),matWhite);arc.rotation.x=-Math.PI/2;arc.position.set(JAV_FOUL-8,.03,Z_JAV);scene.add(arc);
 secteur(JAV_FOUL-8,Z_JAV,.25,100);
 for(let m=50;m<=90;m+=10)marque(JAV_FOUL+m,Z_JAV,m,(m+8)*Math.tan(.25)+2);
 // cercle de lancer + cage avec filet
 const ring=new THREE.Mesh(new THREE.RingGeometry(1.25,1.32,48),matWhite);ring.rotation.x=-Math.PI/2;ring.position.set(CIRC.x,.03,CIRC.z);scene.add(ring);
 const conc=new THREE.Mesh(new THREE.CircleGeometry(1.25,48),matConcrete);conc.rotation.x=-Math.PI/2;conc.position.set(CIRC.x,.02,CIRC.z);conc.receiveShadow=true;scene.add(conc);
 const netTex=canvasTex(128,128,(g,w,h)=>{g.strokeStyle='rgba(30,30,30,.9)';g.lineWidth=3;for(let i=0;i<=w;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}},[1,1]);
 netTex.wrapS=netTex.wrapT=THREE.RepeatWrapping;
 const cp=[];for(let i=0;i<9;i++){const a=Math.PI*.33+i*(Math.PI*1.34/8);cp.push([CIRC.x+Math.cos(a)*3.5,CIRC.z+Math.sin(a)*3.5]);cyl(.06,5.5,matGrey,cp[i][0],2.75,cp[i][1],scene,8);}
 for(let i=0;i<8;i++){const[a,b]=[cp[i],cp[i+1]],len=Math.hypot(b[0]-a[0],b[1]-a[1]);const t=netTex.clone();t.repeat.set(len*1.5,8);t.needsUpdate=true;
  const n=new THREE.Mesh(new THREE.PlaneGeometry(len,5.4),new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.3,side:THREE.DoubleSide,roughness:.9}));
  n.position.set((a[0]+b[0])/2,2.75,(a[1]+b[1])/2);n.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);scene.add(n);}
 secteur(CIRC.x,CIRC.z,.305,80);
 for(let m=20;m<=60;m+=10)marque(CIRC.x+1.25+m,CIRC.z,m,(m+1.25)*Math.tan(.305)+2);
})();
function secteur(x,z,ang,len){
 [-ang,ang].forEach(a=>{const m=box(len,.015,.06,matWhite,x+Math.cos(a)*len/2,.02,z+Math.sin(a)*len/2);m.rotation.y=-a;m.castShadow=false;});
}
function marque(x,z,m,off){
 const t=canvasTex(128,64,g=>{g.fillStyle='#fff';g.fillRect(0,0,128,64);g.fillStyle='#111';g.font='bold 40px Arial';g.textAlign='center';g.fillText(m,64,46);});
 (z===Z_JAV?[-1,1]:[-1]).forEach(sd=>{const p=new THREE.Mesh(new THREE.BoxGeometry(1.2,.6,.05),[matWhite,matWhite,matWhite,matWhite,new THREE.MeshStandardMaterial({map:t,roughness:.6}),new THREE.MeshStandardMaterial({map:t,roughness:.6})]);
  p.position.set(x,.45,z+sd*off);p.rotation.y=Math.PI/2*sd+Math.PI/2;p.castShadow=true;scene.add(p);});
}
function drawBoard(lines){
 if(!boardTex)return;const c=boardTex.image,g=c.getContext('2d'),W=c.width,H=c.height;
 g.fillStyle='#04060a';g.fillRect(0,0,W,H);
 g.fillStyle='#ffb300';g.font='bold 62px Impact,Arial';g.textAlign='center';g.fillText(lines[0]||'ATHLÉTISME',W/2,74);
 g.font='bold 42px "Courier New",monospace';g.textAlign='left';
 lines.slice(1,7).forEach((l,i)=>{g.fillStyle=i===0?'#4dd0e1':'#e0f7fa';g.fillText(String(l).slice(0,38),40,140+i*50);});
 g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.5);for(let x=0;x<W;x+=4)g.fillRect(x,0,1.5,H);
 boardTex.needsUpdate=true;
}
drawBoard(['ATHLÉTISME','Bienvenue au stade !','10 épreuves · Décathlon']);
let clockTxt='';
function drawClock(t){
 if(!clockTex||t===clockTxt)return;clockTxt=t;const c=clockTex.image,g=c.getContext('2d');
 g.fillStyle='#050505';g.fillRect(0,0,512,128);g.fillStyle='#ff3d00';g.font='bold 92px "Courier New",monospace';g.textAlign='center';g.fillText(t,256,98);
 clockTex.needsUpdate=true;
}

/* ---------- barres, haies, engins, blocs de départ ---------- */
const evGroup=new THREE.Group();scene.add(evGroup);
function clearEvGroup(){while(evGroup.children.length)evGroup.remove(evGroup.children[0]);}
function mkBar(len){
 const g=new THREE.Group();
 const b=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,len,12),TM(0xffe14a));b.rotation.x=Math.PI/2;b.castShadow=true;g.add(b);
 for(let i=-2;i<=2;i++){const s=new THREE.Mesh(new THREE.CylinderGeometry(.032,.032,.3,12),TM(0xff3b3b));s.rotation.x=Math.PI/2;s.position.z=i*len/5;g.add(s);}
 return g;
}
const hjBar=mkBar(4.0);hjBar.position.set(XHJ,1.6,ZHJ);scene.add(hjBar);
const pvBar=mkBar(4.5);pvBar.position.set(PV_BOX+.6,4,Z_PV);scene.add(pvBar);
[[XHJ,ZHJ,2.05,3],[PV_BOX+.6,Z_PV,2.3,7]].forEach(([x,z,w,h])=>{[-1,1].forEach(sd=>{box(.09,h,.09,matGrey,x,h/2,z+sd*w);box(.5,.04,.5,matDark,x,.02,z+sd*w);
 const sc=canvasTex(32,512,g=>{g.fillStyle='#fff';g.fillRect(0,0,32,512);g.fillStyle='#111';for(let y=0;y<512;y+=16)g.fillRect(0,y,y%64?12:28,2);});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(.08,h),new THREE.MeshStandardMaterial({map:sc}));p.position.set(x-.05,h/2,z+sd*w);p.rotation.y=-Math.PI/2;scene.add(p);});});
function mkHurdle(){
 const outer=new THREE.Group(),inner=new THREE.Group();outer.add(inner);
 const w=1.0,h=1.067,leg=TM(0x2d2a3e);
 const st=canvasTex(128,16,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#111':'#fff';g.fillRect(i*16,0,16,16);}});
 box(.04,h,.04,leg,-w/2,h/2,0,inner);box(.04,h,.04,leg,w/2,h/2,0,inner);
 box(.05,.04,.7,leg,-w/2,.02,-.3,inner);box(.05,.04,.7,leg,w/2,.02,-.3,inner);
 const top=new THREE.Mesh(new THREE.BoxGeometry(w+.04,.12,.025),new THREE.MeshToonMaterial({map:st,gradientMap:GRAD}));top.position.y=h-.06;top.castShadow=true;inner.add(top);
 return{outer,inner};
}
function mkBlocks(x,z,yaw){
 const g=new THREE.Group();const rail=M(0x9e9e9e,{metalness:.6,roughness:.4}),pad=M(0x263238,{roughness:.8});
 box(.08,.05,.8,rail,0,.025,0,g).rotation.y=0;
 [[.12,.05],[-.12,-.25]].forEach(([dx,dz])=>{const p=box(.14,.2,.08,pad,dx,.12,dz,g);p.rotation.x=-.8;});
 g.rotation.y=yaw;g.position.set(x,0,z);evGroup.add(g);return g;
}
function mkImplement(kind){
 const sh=o=>{o.traverse(m=>{if(m.isMesh)m.castShadow=true;});return o;};
 if(kind==='shot'){const o=sh(new THREE.Mesh(new THREE.SphereGeometry(.1,24,16),TM(0xff8f1f)));addOutlines(o);return o;}
 if(kind==='discus'){const g=new THREE.Group();const d=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.04,32),TM(0x2f80ff));d.scale.y=1;g.add(d);
  const r=new THREE.Mesh(new THREE.TorusGeometry(.11,.012,8,32),M(0xcfd8dc,{metalness:.9,roughness:.25}));r.rotation.x=Math.PI/2;g.add(r);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.05,20),TM(0xffe14a));g.add(c);addOutlines(g);return sh(g);}
 if(kind==='jav'){const g=new THREE.Group();const s=new THREE.Mesh(new THREE.CylinderGeometry(.013,.016,2.6,10),M(0xeceff1,{metalness:.7,roughness:.3}));s.rotation.x=Math.PI/2;g.add(s);
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.016,.28,10),M(0x37474f,{metalness:.9,roughness:.2}));tip.rotation.x=Math.PI/2;tip.position.z=1.44;g.add(tip);
  const grip=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.3,10),TM(0xff3b7a));grip.rotation.x=Math.PI/2;grip.position.z=.1;g.add(grip);return sh(g);}
 if(kind==='pole'){const g=new THREE.Group();const p=new THREE.Mesh(new THREE.CylinderGeometry(.022,.026,4.6,10),TM(0x7c4dff));p.position.y=2.3;g.add(p);
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.026,.026,.5,10),M(0x111111));t.position.y=4.2;g.add(t);return sh(g);}
}
function mkFlag(color){
 const g=new THREE.Group();cyl(.015,.8,M(0xffffff),0,.4,0,g,6);
 const f=new THREE.Mesh(new THREE.PlaneGeometry(.35,.25),M(color,{side:THREE.DoubleSide}));f.position.set(.18,.68,0);f.castShadow=true;g.add(f);return g;
}
// particules (sable, gazon)
const PARTS=[];
function landFx(p,kind){
 const sand=kind?kind==='sand':(Math.abs(p.z-Z_LJ)<2&&p.x>PIT0-1);
 const n=sand?70:40,geo=new THREE.BufferGeometry(),arr=new Float32Array(n*3),vel=[];
 for(let i=0;i<n;i++){arr.set([p.x,.1,p.z],i*3);vel.push(new THREE.Vector3(rnd(-1.5,1.5),rnd(1.5,3.5),rnd(-1.5,1.5)));}
 geo.setAttribute('position',new THREE.BufferAttribute(arr,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:sand?0xe3c98a:0x5b8f3a,size:.06,transparent:true,opacity:1}));
 scene.add(pts);PARTS.push({pts,vel,t:0});
}
function updParts(dt){
 for(let i=PARTS.length-1;i>=0;i--){const P=PARTS[i];P.t+=dt;const a=P.pts.geometry.attributes.position;
  for(let k=0;k<P.vel.length;k++){const v=P.vel[k];v.y-=9.8*dt;a.array[k*3]+=v.x*dt;a.array[k*3+1]=Math.max(.02,a.array[k*3+1]+v.y*dt);a.array[k*3+2]+=v.z*dt;}
  a.needsUpdate=true;P.pts.material.opacity=Math.max(0,1-P.t/1.2);if(P.t>1.2){scene.remove(P.pts);P.pts.geometry.dispose();PARTS.splice(i,1);}}
}

/* ================= ATHLÈTES (maillage continu, articulations souples) ================= */
const lathe=(pts,seg=20)=>new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),seg);
function bibTex(n,col){return canvasTex(256,192,g=>{g.fillStyle='#fafafa';g.fillRect(0,0,256,192);g.fillStyle=col;g.fillRect(0,0,256,30);g.fillStyle='#fff';g.font='bold 22px Arial';g.textAlign='center';g.fillText('ATHLÉTISME',128,23);g.fillStyle='#111';g.font='bold 110px Arial';g.fillText(n,128,160);});}
let bibN=100;
// tissu : légère trame pour les maillots
const tFabric=noiseMaps(128,(g,s)=>{g.fillStyle='#808080';g.fillRect(0,0,s,s);for(let y=0;y<s;y+=2){g.fillStyle=y%4?'rgba(255,255,255,.18)':'rgba(0,0,0,.18)';g.fillRect(0,y,s,1);}for(let x=0;x<s;x+=2){g.fillStyle=x%4?'rgba(255,255,255,.1)':'rgba(0,0,0,.1)';g.fillRect(x,0,1,s);}},1.2,[6,6]);
const tHair=noiseMaps(256,(g,s)=>{g.fillStyle='#808080';g.fillRect(0,0,s,s);for(let i=0;i<900;i++){const x=Math.random()*s;g.strokeStyle=Math.random()<.5?'rgba(255,255,255,.35)':'rgba(0,0,0,.35)';g.lineWidth=1;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd(-8,8),s*.33,x+rnd(-8,8),s*.66,x+rnd(-6,6),s);g.stroke();}},2.5,[3,2]);
function irisTex(col){return canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,4,32,32,30);r.addColorStop(0,'#050505');r.addColorStop(.32,'#050505');r.addColorStop(.36,col);r.addColorStop(.85,col);r.addColorStop(1,'#1a1208');g.fillStyle='#f4f1ec';g.fillRect(0,0,64,64);g.fillStyle=r;g.beginPath();g.arc(32,32,30,0,7);g.fill();for(let i=0;i<40;i++){const a=i/40*Math.PI*2;g.strokeStyle='rgba(255,255,255,.15)';g.beginPath();g.moveTo(32+Math.cos(a)*11,32+Math.sin(a)*11);g.lineTo(32+Math.cos(a)*28,32+Math.sin(a)*28);g.stroke();}});}
function mkAth(ch){
 const hs=ch.taille/1.8,w=ch.carrure,fem=ch.sexe==='f',suit=!!ch.pantalon;
 const skin=new THREE.MeshPhysicalMaterial({color:ch.peau,roughness:.52,sheen:.35,sheenRoughness:.6,sheenColor:new THREE.Color(0xffd9c8)});
 const cloth=c=>new THREE.MeshStandardMaterial({color:c,roughness:.72,normalMap:tFabric.normalMap,normalScale:new THREE.Vector2(.35,.35)});
 const shirt=cloth(ch.maillot),shorts=cloth(ch.short),legM=suit?cloth(ch.pantalon):skin,armM=suit?shirt:skin;
 const hairM=new THREE.MeshStandardMaterial({color:ch.cheveux,roughness:.55,normalMap:tHair.normalMap,normalScale:new THREE.Vector2(.8,.8)});
 const shoeM=new THREE.MeshPhysicalMaterial({color:suit?0x1c1c1c:0xffffff,roughness:.35,clearcoat:.6}),soleM=M(suit?0x111111:0x30343c,{roughness:.6}),stripeM=new THREE.MeshPhysicalMaterial({color:ch.maillot,roughness:.3,clearcoat:.8});
 const eyeCol=['#5d4037','#1e88e5','#2e7d32','#6d4c41','#00897b'][(ch.nom||'').length%5];
 const leg=.9*hs,thigh=leg*.5,shin=leg*.5,torsoL=.58*hs,armL=.62*hs,uA=armL*.52,fA=armL*.48;
 const root=new THREE.Group();
 const B=()=>new THREE.Bone();
 const body=B(),torso=B(),head=B(),shL=B(),elL=B(),handL=B(),shR=B(),elR=B(),handR=B(),hipL=B(),kneeL=B(),ftL=B(),hipR=B(),kneeR=B(),ftR=B();
 root.add(body);body.position.y=leg;body.add(torso);
 torso.add(head);head.position.y=torsoL-.01;
 [[shL,elL,handL,1],[shR,elR,handR,-1]].forEach(([s,e,h,sd])=>{torso.add(s);s.position.set(sd*.2*w,torsoL-.085,0);s.add(e);e.position.y=-uA;e.add(h);h.position.y=-fA;});
 [[hipL,kneeL,ftL,1],[hipR,kneeR,ftR,-1]].forEach(([hp,k,f,sd])=>{body.add(hp);hp.position.set(sd*.092*w,-.02,0);hp.add(k);k.position.y=-thigh;k.add(f);f.position.y=-shin+.035;});
 const bones=[body,torso,head,shL,elL,handL,shR,elR,handR,hipL,kneeL,ftL,hipR,kneeR,ftR],bi=b=>bones.indexOf(b);
 root.updateMatrixWorld(true);
 // ---- peau continue : chaque morceau suit son os et se mélange avec ses voisins aux articulations
 const geos=[],mats=[],P=new THREE.Vector3();
 function piece(prof,len,par,self,child,mat,o={}){
  const {down=true,sx=1,sz=1,blendP=.22,blendC=.2,yOff=0,seg=22,tMin=0}=o;
  const g=lathe(prof.map(([r,y])=>[r,y*len]),seg);g.scale(sx,1,sz);
  const pos=g.attributes.position,n=pos.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4);
  self.getWorldPosition(P);
  for(let i=0;i<n;i++){
   const y=pos.getY(i),t=clamp((down?-y:y)/len,0,1);
   let wp=par&&t<blendP?.5*(1-t/blendP):0,wc=child&&t>1-blendC?.5*(t-(1-blendC))/blendC:0;const ws=1-wp-wc;
   si.set([bi(self),par?bi(par):0,child?bi(child):0,0],i*4);sw.set([ws,wp,wc,0],i*4);
   pos.setXYZ(i,pos.getX(i)+P.x,y+P.y+yOff,pos.getZ(i)+P.z);
  }
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
  g.computeVertexNormals();geos.push(g);mats.push(mat);
 }
 const W=w;
 // tronc (bas suit le bassin, haut suit le buste)
 const tp=fem?[[.15,-.04],[.165,0],[.168,.07],[.135,.2],[.128,.29],[.15,.39],[.162,.46],[.165,.53],[.13,.58],[.06,.61],[0,.615]]
            :[[.14,-.04],[.155,0],[.158,.08],[.14,.2],[.145,.3],[.172,.42],[.19,.5],[.185,.56],[.14,.595],[.06,.615],[0,.62]];
 piece(tp.map(([r,y])=>[r*W,y/.6]),torsoL,body,torso,null,shirt,{down:false,sz:.64,blendP:.35,seg:28});
 // bassin / short
 piece([[0,-.17],[.13,-.16],[.165,-.1],[.175,-.02],[.168,.06],[.15,.12],[0,.13]].map(([r,y])=>[r*W*(fem?1.06:1),y]),1,null,body,null,shorts,{down:false,sz:.7,seg:28});
 // cuisses (short en haut, peau en bas), mollets
 [[hipL,kneeL,ftL],[hipR,kneeR,ftR]].forEach(([hp,kn,ft])=>{
  if(!suit)piece([[0,-.46],[.094,-.44],[.1,-.3],[.102,-.1],[.1,0],[0,.02]].map(([r,y])=>[r*W,y]),thigh,body,hp,null,shorts,{seg:20});
  piece([[0,-1.04],[.055,-1.02],[.06,-.92],[.072,-.7],[.085,-.48],[.091,-.28],[.089,-.08],[.085,0],[0,.02]].map(([r,y])=>[r*W,y]),thigh,body,hp,kn,legM,{seg:20});
  piece([[0,-1.0],[.034,-.99],[.036,-.9],[.042,-.75],[.058,-.5],[.066,-.33],[.06,-.15],[.054,-.03],[.052,.02],[0,.05]].map(([r,y])=>[r*W,y]),shin,hp,kn,ft,legM,{seg:20,blendP:.18,blendC:.1});
 });
 // bras
 [[shL,elL,handL],[shR,elR,handR]].forEach(([s,e,h])=>{
  piece([[0,-1.03],[.04,-1.0],[.045,-.85],[.054,-.55],[.06,-.3],[.062,-.1],[.058,0],[0,.06]].map(([r,y])=>[r*W,y]),uA,torso,s,e,armM,{seg:18});
  piece([[0,-1.03],[.03,-1.0],[.032,-.85],[.042,-.55],[.047,-.25],[.045,-.05],[0,.04]].map(([r,y])=>[r*W,y]),fA,s,e,h,armM,{seg:18,blendC:.08});
 });
 // cou
 piece([[0,-.02],[.055*W+.012,0],[.052*W+.012,.08],[.05*W+.012,.13],[0,.14]],1,torso,head,null,skin,{down:false,seg:18,blendP:.5});
 const geo=mergeGeometries(geos,true);
 const sk=new THREE.SkinnedMesh(geo,mats);sk.castShadow=true;sk.frustumCulled=false;root.add(sk);
 sk.bind(new THREE.Skeleton(bones));
 const mesh=(g,m,par)=>{const x=new THREE.Mesh(g,m);x.castShadow=true;par.add(x);return x;};
 // épaules (deltoïdes)
 [shL,shR].forEach(s=>mesh(new THREE.SphereGeometry(.066*W,18,14),suit?shirt:skin,s).scale.set(1,.92,1));
 // dossard
 const bt=bibTex(bibN++,ch.maillot);
 [1,-1].forEach(sd=>{const b=mesh(new THREE.PlaneGeometry(.17*W,.13),new THREE.MeshStandardMaterial({map:bt,roughness:.8}),torso);b.position.set(0,torsoL*.52,sd*(.138*W*.64+.016));if(sd<0)b.rotation.y=Math.PI;});
 // ---- tête
 const hr=.118*Math.min(hs,1.08),hy=.12+hr*.95;
 const skull=mesh(new THREE.SphereGeometry(hr,36,28),skin,head);skull.position.y=hy;skull.scale.set(.88,1.06,.98);
 const jaw=mesh(new THREE.SphereGeometry(hr*.74,28,20),skin,head);jaw.position.set(0,hy-hr*.42,hr*.2);jaw.scale.set(fem?.92:1,.82,1);
 const nose=mesh(new THREE.SphereGeometry(hr*.16,16,12),skin,head);nose.position.set(0,hy-hr*.1,hr*.92);nose.scale.set(.75,1.15,.9);
 mesh(new THREE.SphereGeometry(hr*.11,12,10),skin,head).position.set(0,hy-hr*.24,hr*.93);
 const lipM=new THREE.MeshPhysicalMaterial({color:new THREE.Color(ch.peau).lerp(new THREE.Color(0xb24c4c),.45),roughness:.35,clearcoat:.3});
 const lu=mesh(new THREE.CapsuleGeometry(hr*.05,hr*.26,4,10),lipM,head);lu.rotation.z=Math.PI/2;lu.position.set(0,hy-hr*.43,hr*.84);
 const ll=mesh(new THREE.CapsuleGeometry(hr*.055,hr*.22,4,10),lipM,head);ll.rotation.z=Math.PI/2;ll.position.set(0,hy-hr*.52,hr*.8);
 const eyeM=new THREE.MeshPhysicalMaterial({map:irisTex(eyeCol),roughness:.05,clearcoat:1,clearcoatRoughness:.02});
 [-1,1].forEach(sd=>{
  const ear=mesh(new THREE.SphereGeometry(hr*.23,16,12),skin,head);ear.position.set(sd*hr*.88,hy-hr*.05,-hr*.02);ear.scale.set(.4,1,.7);
  const eye=mesh(new THREE.SphereGeometry(hr*.17,24,18),eyeM,head);eye.position.set(sd*hr*.33,hy+hr*.08,hr*.74);eye.rotation.y=sd*.12;
  const lid=mesh(new THREE.SphereGeometry(hr*.185,20,10,0,Math.PI*2,0,Math.PI*.42),skin,head);lid.position.copy(eye.position);lid.rotation.x=.25;
  const br=mesh(new THREE.CapsuleGeometry(hr*.04,hr*.25,4,8),hairM,head);br.rotation.z=Math.PI/2+sd*.12;br.position.set(sd*hr*.34,hy+hr*.36,hr*.84);
  const cheek=mesh(new THREE.SphereGeometry(hr*.3,16,12),skin,head);cheek.position.set(sd*hr*.42,hy-hr*.18,hr*.55);
 });
 const cap=(sc=1.06,cut=.55)=>{const m=mesh(new THREE.SphereGeometry(hr*sc,40,24,0,Math.PI*2,0,Math.PI*cut),hairM,head);m.position.y=hy+hr*.04;m.rotation.x=-.3;m.scale.set(.93,1.05,1.04);return m;};
 switch(ch.coupe){
  case 'court':{cap(1.08,.5);const f=mesh(new THREE.SphereGeometry(hr*.5,16,12),hairM,head);f.position.set(hr*.12,hy+hr*.8,hr*.5);f.scale.set(1.3,.45,.8);break;}
  case 'rase':cap(1.025,.47);break;
  case 'queue':{cap(1.09,.56);const t=mesh(new THREE.CapsuleGeometry(hr*.22,hr*1.5,8,14),hairM,head);t.position.set(0,hy-hr*.45,-hr*1.12);t.rotation.x=.45;
   mesh(new THREE.TorusGeometry(hr*.2,hr*.06,8,16),M(0xff3d7f,{roughness:.4}),head).position.set(0,hy+hr*.25,-hr*1.0);break;}
  case 'chignon':{cap(1.09,.56);mesh(new THREE.SphereGeometry(hr*.48,22,16),hairM,head).position.set(0,hy+hr*.8,-hr*.58);break;}
  case 'tresse':{cap(1.09,.56);for(let i=0;i<7;i++){const b=mesh(new THREE.SphereGeometry(hr*.2,14,10),hairM,head);b.position.set(Math.sin(i*1.6)*hr*.04,hy-hr*(.15+i*.33),-hr*(1.0-i*.03));b.scale.set(1,1.15,1);}break;}
  case 'herisse':{cap(1.05,.5);for(let i=0;i<14;i++){const c=mesh(new THREE.ConeGeometry(hr*.16,hr*.6,8),hairM,head);const a=i/14*Math.PI*2;c.position.set(Math.cos(a)*hr*.42,hy+hr*.93,Math.sin(a)*hr*.42-hr*.12);c.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6);}break;}
  case 'afro':{const g=new THREE.IcosahedronGeometry(hr*1.38,4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=new THREE.Vector3().fromBufferAttribute(p,i);v.multiplyScalar(1+Math.sin(v.x*120)*Math.cos(v.y*110)*Math.sin(v.z*115)*.045);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();
   mesh(g,new THREE.MeshStandardMaterial({color:ch.cheveux,roughness:.95}),head).position.set(0,hy+hr*.38,-hr*.2);break;}
  case 'carre':{cap(1.1,.62);const b=mesh(new THREE.CylinderGeometry(hr*1.06,hr*1.12,hr*1.15,36,1,true,Math.PI*.72,Math.PI*1.56),new THREE.MeshStandardMaterial({color:ch.cheveux,roughness:.55,side:THREE.DoubleSide,normalMap:tHair.normalMap}),head);b.position.set(0,hy-hr*.12,0);break;}
  case 'chauve':{const m=mesh(new THREE.CapsuleGeometry(hr*.07,hr*.6,4,10),hairM,head);m.rotation.z=Math.PI/2;m.position.set(0,hy-hr*.3,hr*.88);
   [-1,1].forEach(sd=>{const s=mesh(new THREE.SphereGeometry(hr*.32,14,10),hairM,head);s.position.set(sd*hr*.8,hy+hr*.06,-hr*.25);s.scale.set(.6,1,1);});break;}
 }
 // ---- mains (paume + doigts repliés)
 [[handL,1],[handR,-1]].forEach(([h,sd])=>{
  const palm=mesh(new THREE.BoxGeometry(.065,.075,.028,2,2,2),skin,h);palm.position.y=-.04;palm.geometry.translate(0,0,0);
  for(let f=0;f<4;f++){const fi=mesh(new THREE.CapsuleGeometry(.0095,.035,4,8),skin,h);fi.position.set((f-1.5)*.016,-.088,.008);fi.rotation.x=-.5;}
  const th=mesh(new THREE.CapsuleGeometry(.011,.03,4,8),skin,h);th.position.set(-sd*.036,-.04,.018);th.rotation.z=sd*.7;
 });
 // ---- pieds : chaussettes et chaussures à pointes
 [ftL,ftR].forEach(f=>{
  if(!suit){const so=mesh(new THREE.CylinderGeometry(.045*W,.043*W,.1,16),M(0xffffff,{roughness:.85}),f);so.position.y=.045;}
  const up=mesh(new THREE.CapsuleGeometry(.05,.17,8,16),shoeM,f);up.rotation.x=Math.PI/2;up.position.set(0,-.005,.065);up.scale.set(1,1,.72);
  const sole=mesh(new THREE.BoxGeometry(.1,.024,.29,2,1,4),soleM,f);sole.position.set(0,-.04,.065);
  if(!suit){const s=mesh(new THREE.BoxGeometry(.104,.022,.12),stripeM,f);s.position.set(0,.008,.06);s.rotation.z=.5;}
 });
 // points de contrôle (passage au-dessus des barres)
 const mid=(par,y)=>{const o=new THREE.Object3D();o.position.y=y;par.add(o);return o;};
 const headTop=new THREE.Object3D();headTop.position.y=hy+hr*1.1;head.add(headTop);
 const chestTop=new THREE.Object3D();chestTop.position.y=torsoL;torso.add(chestTop);
 const back=new THREE.Object3D();back.position.set(0,torsoL*.5,-.15*W*.64-.02);torso.add(back);
 const pts=[skull,headTop,chestTop,back,handL,handR,ftL,ftR,kneeL,kneeR,elL,elR,body,hipL,hipR,
  mid(kneeL,-shin/2),mid(kneeR,-shin/2),mid(hipL,-thigh/2),mid(hipR,-thigh/2),mid(elL,-fA/2),mid(elR,-fA/2),mid(shL,-uA/2),mid(shR,-uA/2),mid(torso,torsoL*.3),mid(torso,torsoL*.7)];
 root.userData={body,torso,head,hipL,hipR,kneeL,kneeR,shL,shR,elL,elR,handL,handR,leg,torsoL,hs,pts};
 return root;
}
function buildOfficials(){
 [[LS/2+3,-2.5,-2.3],[LS/2+4.2,-3.2,-2.0],[PIT1+1.5,Z_LJ+2.6,-2.4],[CIRC.x+28,CIRC.z+11,-2.6],[XHJ+3,ZHJ-5,0],[PV_BOX+5,Z_PV+4.5,-2.6],[JAV_FOUL+60,Z_JAV+20,-2.2]].forEach(([x,z,yaw],i)=>{
  const o=mkAth({taille:1.75,carrure:1.05,peau:['#f1c27d','#c68642','#8d5524'][i%3],cheveux:['#3e2723','#212121','#bdbdbd'][i%3],coupe:['court','rase','chauve'][i%3],maillot:'#1a2a52',short:'#30343a',pantalon:'#30343a',sexe:'h'});
  o.userData.official=true;place(o,x,0,z,yaw);pose(o,'idle');scene.add(o);officials.push(o);
 });
}
buildOfficials();

/* ================= CIEL, NUAGES, DRAPEAUX ================= */
const pmrem=new THREE.PMREMGenerator(renderer);
const envTex=pmrem.fromScene(new RoomEnvironment(),.04).texture;scene.environment=envTex;
const skyU={top:{value:new THREE.Color()},hor:{value:new THREE.Color()},bot:{value:new THREE.Color()},sunCol:{value:new THREE.Color()},sunDir:{value:sunDir},night:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(3000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,hor,bot,sunCol,sunDir;uniform float night;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(hor,top,pow(min(1.,h*1.5),.6)):mix(hor,bot,min(1.,-h*5.));float s=dot(vP,normalize(sunDir));float disc=smoothstep(.9985-night*.0008,.9992-night*.0008,s);c+=sunCol*(disc*(night>.5?1.2:14.)+pow(max(0.,s),48.)*(night>.5?.08:.45));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));
sky.renderOrder=-1;scene.add(sky);
const psky=new Sky();psky.scale.setScalar(4500);scene.add(psky);
const PU=psky.material.uniforms;PU.turbidity.value=3.2;PU.rayleigh.value=1.25;PU.mieCoefficient.value=.004;PU.mieDirectionalG.value=.86;
let envRT2=null;
// nuages dodus façon dessin animé
const clouds=new THREE.Group();scene.add(clouds);
const cloudTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 for(let i=0;i<42;i++){const x=rnd(50,206),y=rnd(95,170),r=rnd(22,58);const gr=g.createRadialGradient(x,y,0,x,y,r);const sh=y>145?.9:1;gr.addColorStop(0,`rgba(${255*sh|0},${255*sh|0},${(255*sh+8)|0},.8)`);gr.addColorStop(.6,`rgba(255,255,255,.35)`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const cloudMat=new THREE.SpriteMaterial({map:cloudTex,color:0xffffff,fog:false,transparent:true,depthWrite:false,opacity:.95});
for(let k=0;k<34;k++){const sp=new THREE.Sprite(cloudMat);const a=rnd(0,Math.PI*2),r=rnd(900,1900);sp.position.set(Math.cos(a)*r,rnd(320,620),-RR+Math.sin(a)*r);const sc=rnd(260,520);sp.scale.set(sc,sc*.55,1);clouds.add(sp);}
// drapeaux qui flottent au bord des toits
const FLAGU={value:0};
const flagGeo=new THREE.PlaneGeometry(2.4,1.5,12,4);flagGeo.translate(1.2,0,0);
const flagCols=[0xff4757,0xffa502,0xffd32a,0x2ed573,0x1e90ff,0xa55eea];
(function(){
 const dTop=TW+17+18*.85+3.5+16*.85,yTop=.9+18*.48+3.2+16*.56;
 let k=0;for(let s=0;s<400;s+=13){const c=cl(s),x=c.x+c.nx*(dTop+.5),z=c.z+c.nz*(dTop+.5);
  cyl(.08,6,TM(0xffffff),x,yTop+5.5,z,scene,6);
  const m=TM(flagCols[k++%flagCols.length],{side:THREE.DoubleSide});
  m.onBeforeCompile=sh=>{sh.uniforms.uT=FLAGU;sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;').replace('#include <begin_vertex>','#include <begin_vertex>\nfloat w=position.x/2.4;transformed.z+=sin(uT*5.+position.x*2.6+float('+k+'))*.35*w;transformed.y+=sin(uT*3.+position.x*2.)*.08*w;');};
  const f=new THREE.Mesh(flagGeo,m);f.position.set(x,yTop+7.7,z);f.rotation.y=Math.atan2(c.tx,c.tz)+Math.PI/2;scene.add(f);}
})();
// confettis et feux d'artifice pour les records
const BURSTS=[];
function burst(x,y,z,n,spd,cols,life,size,add){
 const geo=new THREE.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*3),vel=[],col=new THREE.Color();
 for(let i=0;i<n;i++){p.set([x,y,z],i*3);const v=new THREE.Vector3().randomDirection().multiplyScalar(spd*rnd(.4,1));vel.push(v);col.setHex(cols[i%cols.length]);c.set([col.r,col.g,col.b],i*3);}
 geo.setAttribute('position',new THREE.BufferAttribute(p,3));geo.setAttribute('color',new THREE.BufferAttribute(c,3));
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({size,vertexColors:true,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));
 scene.add(pts);BURSTS.push({pts,vel,t:0,life,g:add?2:5});
}
function celebrate3D(){
 const p=CAM.l,cols=[0xff4757,0xffa502,0xffd32a,0x2ed573,0x1e90ff,0xa55eea,0xffffff];
 for(let i=0;i<4;i++)burst(p.x+rnd(-8,8),p.y+12,p.z+rnd(-8,8),300,7,cols,5,.18,false);
 if(AMB!=='jour')for(let i=0;i<7;i++)setTimeout(()=>{SFX.thud();burst(p.x+rnd(-60,60),rnd(45,80),p.z+rnd(-90,-30),400,22,[cols[i%cols.length],0xffffff],2.4,1.2,true);},i*450);
}
function updBursts(dt){
 for(let i=BURSTS.length-1;i>=0;i--){const B=BURSTS[i];B.t+=dt;const a=B.pts.geometry.attributes.position;
  for(let k=0;k<B.vel.length;k++){const v=B.vel[k];v.y-=B.g*dt;v.multiplyScalar(1-dt*.9);a.array[k*3]+=v.x*dt+Math.sin(hdTime*4+k)*dt*.3;a.array[k*3+1]+=v.y*dt;a.array[k*3+2]+=v.z*dt;}
  a.needsUpdate=true;B.pts.material.opacity=Math.max(0,1-B.t/B.life);if(B.t>B.life){scene.remove(B.pts);B.pts.geometry.dispose();BURSTS.splice(i,1);}}
}
// portraits des athlètes rendus en 3D pour le menu
const PORT={};
const portScene=new THREE.Scene();portScene.add(new THREE.HemisphereLight(0xffffff,0x8899cc,1.6));
const pl=new THREE.DirectionalLight(0xffffff,2.4);pl.position.set(2,3,4);portScene.add(pl);
const portCam=new THREE.PerspectiveCamera(24,280/220,.1,50);portCam.position.set(.45,1.15,4.4);portCam.lookAt(0,1.02,0);
const portRT=new THREE.WebGLRenderTarget(280,220,{samples:4});portRT.texture.colorSpace=THREE.SRGBColorSpace;
function portrait(ch){
 if(PORT[ch.nom])return PORT[ch.nom];
 const o=mkAth(ch);pose(o,'idle');o.rotation.y=-.35;o.traverse(m=>{if(m.userData.isOut)m.visible=true;});portScene.add(o);
 portScene.background=null;
 const tm=renderer.toneMapping;renderer.toneMapping=THREE.NoToneMapping;
 renderer.setRenderTarget(portRT);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(portScene,portCam);
 const buf=new Uint8Array(280*220*4);renderer.readRenderTargetPixels(portRT,0,0,280,220,buf);renderer.setRenderTarget(null);renderer.toneMapping=tm;
 portScene.remove(o);
 const c=document.createElement('canvas');c.width=280;c.height=220;const g=c.getContext('2d'),id=g.createImageData(280,220);
 for(let y=0;y<220;y++)id.data.set(buf.subarray((219-y)*280*4,(220-y)*280*4),y*280*4);
 g.putImageData(id,0,0);PORT[ch.nom]=c;return c;
}
function applyAmbiance(){
 const A=AMBS[AMB],night=AMB==='nuit';
 sunDir.setFromSphericalCoords(1,THREE.MathUtils.degToRad(90-A.el),THREE.MathUtils.degToRad(A.az));
 if(night)sunDir.set(.35,.55,-.75).normalize(); // la lune
 skyU.top.value.setHex(A.top);skyU.hor.value.setHex(A.hor);skyU.bot.value.setHex(A.bot);skyU.sunCol.value.setHex(A.sky);skyU.night.value=night?1:0;
 stars.visible=night;scene.background=null;sky.visible=true;psky.visible=false;
 if(!night){PU.sunPosition.value.copy(sunDir);if(AMB==='soir'){PU.turbidity.value=6;PU.rayleigh.value=2.2;}else{PU.turbidity.value=3.2;PU.rayleigh.value=1.25;}
  const es=new THREE.Scene(),s2=new Sky();s2.scale.setScalar(1000);Object.keys(PU).forEach(k=>{const v=PU[k].value;s2.material.uniforms[k].value=v&&v.clone?v.clone():v;});es.add(s2);
  if(envRT2)envRT2.dispose();envRT2=pmrem.fromScene(es,.02);scene.environment=envRT2.texture;}
 else scene.environment=envTex;
 cloudMat.color.setHex(night?0x1a2240:AMB==='soir'?0xffc8b0:0xffffff);clouds.visible=!night;
 scene.environmentIntensity=night?.25:AMB==='soir'?.7:.85;
 renderer.toneMappingExposure=A.exp;
 if(night)sunDir.set(-.25,1,.35).normalize();
 sun.intensity=A.sun;sun.color.setHex(A.sunC);
 hemi.intensity=A.hemi;hemi.color.setHex(night?0x8899cc:0xe8f4ff);hemi.groundColor.setHex(night?0x1a2240:0x8a9a7a);
 scene.fog.color.setHex(A.fog);scene.fog.near=night?160:260;scene.fog.far=night?750:1300;
 floodPanels.forEach(p=>p.material.emissiveIntensity=A.flood*2.6);
 if(ledTex)scene.traverse(o=>{if(o.material&&o.material.emissiveMap===ledTex)o.material.emissiveIntensity=night?.85:.6;});
 bloom.strength=A.bloom;flashPts.material.uniforms.uAmt.value=night?1:AMB==='soir'?.5:0;flashPts.visible=AMB!=='jour';
 if(night)skyU.sunDir.value=new THREE.Vector3(.35,.55,-.75).normalize();else skyU.sunDir.value=sunDir;
 if(window.__fx)__fx.amb();
}
function applyQuality(){
 const q=QP[QUAL];
 renderer.setPixelRatio(Math.min(devicePixelRatio,q.pr));composer.setPixelRatio(Math.min(devicePixelRatio,q.pr));
 composer.setSize(innerWidth,innerHeight);
 sun.castShadow=q.sh>0;
 if(q.sh){sun.shadow.mapSize.set(q.sh,q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}
 renderer.shadowMap.needsUpdate=true;
 crowdMesh.count=Math.floor(crowdMesh.userData.max*q.crowd);chairMesh.visible=!!q.chairs;
 OUTS.forEach(o=>o.visible=q.outline);
 scene.traverse(o=>{if(o.material)o.material.needsUpdate=true;});
 if(window.__fx)__fx.qual();
}
applyAmbiance();applyQuality();
function setQual(q){if(!QP[q])return;QUAL=q;ls('athhd_q',q);applyQuality();}
function setAmb(a){if(!AMBS[a])return;AMB=a;ls('athhd_amb',a);applyAmbiance();}
// sélecteurs du menu
(function(){
 const qs=$('#qual'),as=$('#amb');if(!qs||!as)return;
 Object.entries(QP).forEach(([k,v])=>qs.insertAdjacentHTML('beforeend',`<option value="${k}">${v.label}</option>`));
 Object.entries(AMBS).forEach(([k,v])=>as.insertAdjacentHTML('beforeend',`<option value="${k}">${v.label}</option>`));
 qs.value=QUAL;as.value=AMB;qs.onchange=()=>setQual(qs.value);as.onchange=()=>setAmb(as.value);
})();
// la foule réagit aux exploits
const _cheer=SFX.cheer,_clap=SFX.clap,_sand=SFX.sand,_fan=SFX.fanfare;
SFX.fanfare=()=>{_fan();celebrate3D();};
SFX.cheer=(d=2.6,g=.4)=>{_cheer(d,g);CROWD.cheer=Math.max(CROWD.cheer,Math.min(1,g*2.2));};
SFX.clap=(d=3,dens=45,g=.28)=>{_clap(d,dens,g);CROWD.cheer=Math.max(CROWD.cheer,Math.min(1,g*2.5));};

/* ================= RENDU D'UNE IMAGE ================= */
let hdTime=0,tvFrame=0,ledOff=0;
const _f=new THREE.Vector3(),_d=new THREE.Vector3();
function renderFrame(dt){
 hdTime+=dt;
 // foule & flashs
 CROWD.cheer=Math.max(0,CROWD.cheer-dt*.25);
 const sh=crowdMat.userData.sh;if(sh){sh.uniforms.uTime.value=hdTime;sh.uniforms.uCheer.value=Math.max(CROWD.base,CROWD.cheer);}
 flashPts.material.uniforms.uTime.value=hdTime;
 ledOff=(ledOff+dt*.025)%1;ledTex.offset.x=ledOff;
 updParts(dt);updBursts(dt);FLAGU.value=hdTime;
 camera.getWorldPosition(_f);sky.position.copy(_f);clouds.rotation.y+=dt*.004;
 speedLines(dt);
 officials.forEach(o=>pose(o,'idle'));
 // l'ombre suit l'action
 _f.copy(CAM.l);sun.target.position.copy(_f);sun.position.copy(_f).addScaledVector(sunDir,180);
 if(AMB==='nuit'||sunDir.y<.12){sun.position.copy(_f).add(_d.copy(sunDir).setY(Math.max(.35,sunDir.y)).normalize().multiplyScalar(180));}
 // chronomètre
 drawClock(state==='event'&&E&&E.kind==='run'?(H.main||'0,00 s').replace(' s',''):state==='menu'?'GO !':'--,--');
 const xr=renderer.xr.isPresenting,q=QP[QUAL];
 // écran géant : direct télé
 if(q.screen&&!xr&&(++tvFrame%3===0)){
  _d.copy(CAM.l).sub(CAM.p).setY(0);if(_d.lengthSq()<1)_d.set(1,0,0);_d.normalize();
  const a=Math.sin(hdTime*.15)*.6+2.3;_d.applyAxisAngle(new THREE.Vector3(0,1,0),a);
  tvCam.position.copy(CAM.l).addScaledVector(_d,9).setY(CAM.l.y+1.6);tvCam.lookAt(CAM.l);
  renderer.setRenderTarget(tvRT);renderer.render(scene,tvCam);renderer.setRenderTarget(null);
 }
 if(window.__fx)__fx.frame(dt,xr);
 if(xr||!q.bloom)renderer.render(scene,camera);else composer.render();
}


// traits de vitesse façon dessin animé quand on sprinte
const spC=document.getElementById('speed'),spG=spC?spC.getContext('2d'):null;let spOn=false;
const SPL=Array.from({length:46},()=>({a:Math.random()*Math.PI*2,r:Math.random(),l:Math.random()}));
function speedLines(dt){
 if(!spG)return;
 const v=(state==='event'&&E&&me&&!renderer.xr.isPresenting)?me.v:0,k=clamp((v-8.3)/3,0,1);
 if(k<=0){if(spOn){spG.clearRect(0,0,spC.width,spC.height);spOn=false;}return;}
 if(spC.width!==innerWidth){spC.width=innerWidth;spC.height=innerHeight;}
 spOn=true;const W=spC.width,Hh=spC.height,cx=W/2,cy=Hh*.45,R=Math.hypot(W,Hh)/2;
 spG.clearRect(0,0,W,Hh);spG.strokeStyle=`rgba(255,255,255,${.35*k})`;spG.lineCap='round';
 SPL.forEach(p=>{p.r+=dt*(2+3*k);if(p.r>1){p.r=.55+Math.random()*.1;p.a=Math.random()*Math.PI*2;p.l=Math.random();}
  const r0=R*p.r,r1=r0+R*(.08+.12*p.l)*k;spG.lineWidth=1.5+3*p.l;spG.beginPath();spG.moveTo(cx+Math.cos(p.a)*r0,cy+Math.sin(p.a)*r0);spG.lineTo(cx+Math.cos(p.a)*r1,cy+Math.sin(p.a)*r1);spG.stroke();});
}

/* ================= EFFETS « AAA » : instanciation, reflets, rayons de lumière, reflets d'objectif, étalonnage ================= */
const FX={baseEnv:null,probeDirty:true,probeN:0,stats:{}};

// ---------- 1. Instanciation automatique des décors fixes ----------
(function autoInstance(){
 const skip=new Set([tvScreen,...floodPanels,crowdMesh,chairMesh,sky,psky,hjBar,pvBar]);
 const defOBC=THREE.Material.prototype.onBeforeCompile;
 const cand=scene.children.filter(o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.children.length===0&&!skip.has(o)&&o.visible&&
  o.material&&!Array.isArray(o.material)&&o.material.isMeshStandardMaterial&&o.material.onBeforeCompile===defOBC);
 const uid=t=>t?t.uuid:'';
 const msig=m=>[m.type,m.color.getHex(),m.emissive.getHex(),m.emissiveIntensity,m.roughness,m.metalness,uid(m.map),uid(m.normalMap),uid(m.roughnessMap),uid(m.emissiveMap),m.transparent,m.opacity,m.side,m.polygonOffset,m.polygonOffsetFactor].join('|');
 const mats={},groups={};
 cand.forEach(o=>{const ms=msig(o.material);mats[ms]=mats[ms]||o.material;const g=o.geometry;
  const gs=g.type!=='BufferGeometry'&&g.parameters?g.type+JSON.stringify(g.parameters):'U'+g.uuid;
  const k=gs+'#'+ms+'#'+o.castShadow+o.receiveShadow;(groups[k]=groups[k]||[]).push(o);});
 let inst=0,instMeshes=0,merged=0;const rest={};
 Object.values(groups).forEach(list=>{
  const o0=list[0],ms=msig(o0.material);
  if(list.length>=3){
   const im=new THREE.InstancedMesh(o0.geometry,mats[ms],list.length);
   list.forEach((o,i)=>{o.updateMatrix();im.setMatrixAt(i,o.matrix);scene.remove(o);if(i)o.geometry.dispose();});
   im.castShadow=o0.castShadow;im.receiveShadow=o0.receiveShadow;im.computeBoundingSphere();scene.add(im);inst+=list.length;instMeshes++;
  }else list.forEach(o=>{const k=ms+'#'+o.castShadow+o.receiveShadow;(rest[k]=rest[k]||[]).push(o);});
 });
 // les pièces uniques qui partagent un matériau sont fusionnées en un seul objet
 Object.values(rest).forEach(list=>{
  if(list.length<2)return;
  const geos=list.map(o=>{o.updateMatrix();let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrix);
   const n=g.attributes.position.count;if(!g.attributes.uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(n*2),2));
   if(!g.attributes.normal)g.computeVertexNormals();Object.keys(g.attributes).forEach(a=>{if(!['position','normal','uv'].includes(a))g.deleteAttribute(a);});g.morphAttributes={};return g;});
  const mg=mergeGeometries(geos);if(!mg)return;
  const m=new THREE.Mesh(mg,list[0].material);m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;scene.add(m);
  list.forEach(o=>{scene.remove(o);o.geometry.dispose();});merged+=list.length;
 });
 FX.stats={candidats:cand.length,instancies:inst,groupes:instMeshes,fusionnes:merged};
})();

// la foule et les sièges ne sont pas rendus dans la sonde de reflets (calque 3) : capture bien plus rapide
crowdMesh.layers.set(3);chairMesh.layers.set(3);camera.layers.enable(3);tvCam.layers.enable(3);
// ---------- 2. Cônes de lumière volumétrique des projecteurs (instanciés) ----------
const coneU={uT:{value:0},uI:{value:0},uCol:{value:new THREE.Color(0xfff2d8)}};
const coneMesh=(function(){
 const g=new THREE.ConeGeometry(1,1,28,8,true);g.translate(0,-.5,0); // sommet en 0, base en y=-1
 const mat=new THREE.ShaderMaterial({uniforms:coneU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,
  vertexShader:`attribute float aK;varying float vT;varying float vF;varying vec3 vW;varying float vK;
   void main(){vT=-position.y;vK=aK;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;
    vec3 n=normalize(mat3(modelMatrix*instanceMatrix)*normal);vec3 v=normalize(cameraPosition-w.xyz);vF=abs(dot(n,v));
    gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`uniform float uT,uI;uniform vec3 uCol;varying float vT;varying float vF;varying vec3 vW;varying float vK;
   float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
   void main(){float t=clamp(vT,0.,1.);float fall=pow(max(1.-t,0.),1.6)*smoothstep(0.,.04,t);float edge=pow(clamp(vF,0.,1.),2.2);
    float dust=.55+.45*n3(vW*.35+vec3(0.,-uT*.6,uT*.25))*n3(vW*.9-vec3(uT*.3,0.,0.));
    float a=clamp(uI*vK*fall*edge*dust*.28,0.,1.);gl_FragColor=vec4(uCol*a,a);}`});
 const list=[];
 floodPanels.forEach(p=>{const big=p.geometry.parameters.width>5;const pos=p.position.clone();
  let tgt;if(big)tgt=new THREE.Vector3(pos.x*.35,0,-RR+(pos.z+RR)*.2);else{tgt=pos.clone();const d=new THREE.Vector3(-pos.x*.15,0,(-RR-pos.z)).normalize();tgt.addScaledVector(d,34);tgt.y=0;}
  list.push([pos,tgt,big?16:6.5,big?1:.55]);});
 const im=new THREE.InstancedMesh(g,mat,list.length);const k=new Float32Array(list.length);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),down=new THREE.Vector3(0,-1,0);
 list.forEach(([p,t,r,kk],i)=>{const d=t.clone().sub(p),L=d.length();q.setFromUnitVectors(down,d.normalize());m.compose(p,q,new THREE.Vector3(r,L,r));im.setMatrixAt(i,m);k[i]=kk;});
 g.setAttribute('aK',new THREE.InstancedBufferAttribute(k,1));im.frustumCulled=false;im.renderOrder=5;scene.add(im);return im;
})();
// poussières qui scintillent dans la lumière
const dustU={uT:{value:0},uI:{value:0},uC:{value:new THREE.Vector3()}};
const dust=(function(){
 const n=900,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=Math.random()*40-20;
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const pts=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:dustU,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,
  vertexShader:`uniform float uT;uniform vec3 uC;varying float vA;void main(){vec3 p=position;p.y+=uT*.25;p.x+=sin(uT*.3+position.z)*.6;p=mod(p-uC+20.,40.)-20.+uC;p.y=mod(p.y,14.);
   vec4 mv=viewMatrix*vec4(p,1.);vA=smoothstep(30.,6.,-mv.z)*(.5+.5*sin(uT*2.+position.x*9.));gl_PointSize=clamp(90./max(.5,-mv.z),1.,6.);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform float uI;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA*uI;gl_FragColor=vec4(vec3(1.,.95,.85)*a,a);}`}));
 pts.frustumCulled=false;scene.add(pts);return pts;
})();

// ---------- 3. Sonde de reflets en temps réel (le stade se reflète sur les matières brillantes) ----------
const probeRT=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
const probe=new THREE.CubeCamera(.5,5000,probeRT);scene.add(probe);
function captureProbe(){
 const q=QP[QUAL];if(!q.probe||!FX.baseEnv)return;
 const sz=q.probe>0&&q.probe<40?256:128;if(probeRT.width!==sz)probeRT.setSize(sz,sz);
 probe.position.set(CAM.l.x,2.4,CAM.l.z);
 const cv=coneMesh.visible,dv=dust.visible;coneMesh.visible=dust.visible=false;
 scene.environment=FX.baseEnv;probe.update(renderer,scene);scene.environment=probeRT.texture;
 coneMesh.visible=cv;dust.visible=dv;FX.probeDirty=false;FX.captured=true;
}

// ---------- 4. Rayons de lumière (god rays) + reflets d'objectif, en espace écran, sur l'image HDR ----------
const NSRC=5;
const godPass=new ShaderPass({
 uniforms:{tDiffuse:{value:null},uSrc:{value:Array.from({length:NSRC},()=>new THREE.Vector3())},uCol:{value:Array.from({length:NSRC},()=>new THREE.Color())},
  uThr:{value:5},uDens:{value:.9},uDecay:{value:.965},uWeight:{value:.5},uExpo:{value:.07},uFlare:{value:1},uAsp:{value:1},uN:{value:48}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 uSrc[${NSRC}];uniform vec3 uCol[${NSRC}];uniform float uThr,uDens,uDecay,uWeight,uExpo,uFlare,uAsp;uniform int uN;varying vec2 vUv;
  float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  vec3 bright(vec2 p){vec3 s=texture2D(tDiffuse,clamp(p,.001,.999)).rgb;float l=lum(s);return s*max(0.,l-uThr)/(l+.0001);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec3 add=vec3(0.);
   for(int i=0;i<${NSRC};i++){vec3 S=uSrc[i];if(S.z<=0.)continue;vec2 sp=S.xy;
    // visibilité de la source (cachée par le toit, un athlète… ?)
    float vis=0.;for(int k=0;k<5;k++){vec2 o=vec2(float(k/2)-.5,float(k%2)-.5)*.004;if(k==4)o=vec2(0.);vis+=step(uThr,lum(texture2D(tDiffuse,clamp(sp+o,.001,.999)).rgb));}vis/=5.;
    // rayons : on remonte vers la source en accumulant la lumière vive
    vec2 d=(vUv-sp)*uDens/float(uN);vec2 p=vUv;float il=1.;vec3 acc=vec3(0.);
    for(int k=0;k<96;k++){if(k>=uN)break;p-=d;acc+=bright(p)*il*uWeight;il*=uDecay;}
    float fade=1.-smoothstep(.0,1.1,length((vUv-sp)*vec2(uAsp,1.)));
    add+=acc*uExpo*S.z*uCol[i]*(.35+.65*fade);
    // reflets d'objectif : fantômes colorés sur l'axe source → centre, halo, traînée horizontale
    if(uFlare>0.&&vis>0.){vec2 ax=vec2(.5)-sp;
     for(int g=0;g<6;g++){float fk=float(g);float t=.35+fk*.33;if(g==5)t=2.1;float r=.025+mod(fk*.037,.09);vec2 gp=sp+ax*t;float dd=length((vUv-gp)*vec2(uAsp,1.));
      vec3 tint=vec3(.55+.45*sin(fk*1.9),.55+.45*sin(fk*1.9+2.1),.55+.45*sin(fk*1.9+4.2));
      add+=tint*(smoothstep(r,r*.55,dd)*.5+smoothstep(r*1.05,r*.95,dd)*smoothstep(r*.8,r*.95,dd))*.06*vis*S.z*uFlare;}
     float dc=length((vUv-sp)*vec2(uAsp,1.));
     add+=uCol[i]*(exp(-dc*9.)*.45+smoothstep(.36,.34,dc)*smoothstep(.31,.34,dc)*.025)*vis*S.z*uFlare;
     add+=uCol[i]*vec3(.7,.85,1.)*exp(-abs(vUv.y-sp.y)*220.)*exp(-abs(vUv.x-sp.x)*uAsp*4.)*.6*vis*S.z*uFlare;}
   }
   gl_FragColor=vec4(c+add,1.);}`});
composer.insertPass(godPass,1);

// ---------- 5. Étalonnage des couleurs (balance des blancs, lift/gamma/gain, virage partiel, vibrance, vignette, grain, aberration) ----------
const GRADES={
 jour:{temp:.06,tint:0,lift:[.004,.006,.016],gamma:[1,1,1.01],gain:[1.03,1.015,.99],sat:1.05,vib:.3,con:.2,sS:[0,.02,.05],sH:[.03,.02,0],sA:.5,vig:.24},
 soir:{temp:.32,tint:.04,lift:[.02,.008,.03],gamma:[1.02,1,.97],gain:[1.07,.98,.9],sat:1.1,vib:.25,con:.24,sS:[.02,0,.07],sH:[.1,.045,0],sA:1,vig:.34},
 nuit:{temp:-.22,tint:0,lift:[0,.012,.03],gamma:[1,1,1.02],gain:[1.02,1.02,1.04],sat:.96,vib:.2,con:.26,sS:[0,.02,.08],sH:[.06,.045,.02],sA:.8,vig:.4}
};
const gradeFX=new ShaderPass({
 uniforms:{tDiffuse:{value:null},uTemp:{value:0},uTint:{value:0},uLift:{value:new THREE.Vector3()},uGamma:{value:new THREE.Vector3(1,1,1)},uGain:{value:new THREE.Vector3(1,1,1)},
  uSat:{value:1},uVib:{value:0},uCon:{value:0},uSS:{value:new THREE.Vector3()},uSH:{value:new THREE.Vector3()},uSA:{value:0},uVig:{value:.2},uGrain:{value:0},uCA:{value:0},uTime:{value:0}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTemp,uTint,uSat,uVib,uCon,uSA,uVig,uGrain,uCA,uTime;uniform vec3 uLift,uGamma,uGain,uSS,uSH;varying vec2 vUv;
  void main(){vec2 dv=vUv-.5;float r2=dot(dv,dv);vec3 c;
   if(uCA>0.){c.r=texture2D(tDiffuse,vUv-dv*uCA*r2*4.).r;c.g=texture2D(tDiffuse,vUv).g;c.b=texture2D(tDiffuse,vUv+dv*uCA*r2*4.).b;}else c=texture2D(tDiffuse,vUv).rgb;
   c*=vec3(1.+uTemp*.1+uTint*.02,1.-uTint*.04,1.-uTemp*.1+uTint*.02);
   c=pow(max(vec3(0.),c*uGain+uLift*(1.-c)),1./uGamma);
   c=mix(c,c*c*(3.-2.*c),uCon);
   float l=dot(c,vec3(.2126,.7152,.0722));
   c+=(uSS*(1.-smoothstep(0.,.5,l))+uSH*smoothstep(.5,1.,l))*uSA;
   l=dot(c,vec3(.2126,.7152,.0722));float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));
   c=mix(vec3(l),c,uSat*(1.+uVib*(1.-clamp((mx-mn)*2.,0.,1.))));
   c*=1.-uVig*smoothstep(.08,.5,r2*1.4);
   float n=fract(sin(dot(vUv*vec2(12.9898,78.233)+fract(uTime*7.31),vec2(1.,1.7)))*43758.5453);c+=(n-.5)*uGrain*.03;
   gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
composer.removePass(grade);composer.addPass(gradeFX);

// ---------- réglages selon l'ambiance et la qualité ----------
const towers=floodPanels.filter(p=>p.geometry.parameters.width>5);
FX.amb=function(){
 const A=AMBS[AMB],G=GRADES[AMB],U=gradeFX.uniforms,q=QP[QUAL];
 FX.baseEnv=scene.environment;FX.probeDirty=true;if(q.probe&&FX.captured)scene.environment=probeRT.texture;
 U.uTemp.value=G.temp;U.uTint.value=G.tint;U.uLift.value.fromArray(G.lift);U.uGamma.value.fromArray(G.gamma);U.uGain.value.fromArray(G.gain);
 U.uSat.value=G.sat;U.uVib.value=G.vib;U.uCon.value=G.con;U.uSS.value.fromArray(G.sS);U.uSH.value.fromArray(G.sH);U.uSA.value=G.sA;U.uVig.value=G.vig;
 floodPanels.forEach(p=>p.material.emissiveIntensity=A.flood*(p.geometry.parameters.width>5?11:8));
 coneU.uI.value=AMB==='nuit'?1:AMB==='soir'?.35:0;dustU.uI.value=AMB==='nuit'?.55:AMB==='soir'?.3:0;
 godPass.uniforms.uThr.value=AMB==='nuit'?6:5.5;
 bloom.threshold=AMB==='nuit'?.95:1.4;bloom.radius=.55;
 FX.qualVis();
};
FX.qualVis=function(){
 const q=QP[QUAL];
 coneMesh.visible=!!q.cones&&coneU.uI.value>0;dust.visible=!!q.cones&&dustU.uI.value>0;
 godPass.enabled=!!q.god;godPass.uniforms.uN.value=q.god||48;godPass.uniforms.uFlare.value=q.flare?1:0;
 gradeFX.uniforms.uGrain.value=q.grain?.55:0;gradeFX.uniforms.uCA.value=q.grain?.005:0;
 if(!q.probe)scene.environment=FX.baseEnv;
};
FX.qual=function(){FX.probeDirty=true;FX.qualVis();};
const _pv=new THREE.Vector3(),_cf=new THREE.Vector3();
function setSrc(i,world,w,col){
 const S=godPass.uniforms.uSrc.value[i];camera.getWorldDirection(_cf);_pv.copy(world).sub(_f);
 if(w<=0||_pv.dot(_cf)<=0){S.z=0;return;}
 _pv.copy(world).project(camera);const e=Math.max(Math.abs(_pv.x),Math.abs(_pv.y));
 S.set(_pv.x*.5+.5,_pv.y*.5+.5,w*(1-smooth((e-1)/.6)));godPass.uniforms.uCol.value[i].setHex(col);
}
FX.frame=function(dt,xr){
 const q=QP[QUAL];coneU.uT.value=hdTime;dustU.uT.value=hdTime;camera.getWorldPosition(_f);dustU.uC.value.copy(_f);
 // reflets : capture régulière (ou une seule fois en qualité moyenne)
 if(q.probe){FX.probeN++;if(FX.probeDirty&&FX.probeN>2||(q.probe>0&&FX.probeN%q.probe===0))captureProbe();}
 if(xr||!godPass.enabled)return;
 godPass.uniforms.uAsp.value=innerWidth/innerHeight;
 const A=AMBS[AMB];
 setSrc(0,_pv.copy(_f).addScaledVector(sunDir,2000).clone(),AMB==='nuit'?0:AMB==='soir'?1.25:1,AMB==='soir'?0xffb070:0xfff4dc);
 for(let i=0;i<4;i++){const t=towers[i];if(!t){godPass.uniforms.uSrc.value[i+1].z=0;continue;}setSrc(i+1,t.position,A.flood>.6?.8:A.flood*.5,0xfff0d6);}
};
FX.cone=coneMesh;FX.dust=dust;FX.god=godPass;FX.probe=probeRT;window.__fx=FX;FX.amb();FX.qual();
function poseP(mode,ph=0,k=0){
 const s=Math.sin(ph);
 let hl=0,hr=0,kl=.05,kr=.05,sl=0,sr=0,el=-.3,er=-.3,lean=0,ay=0,zl=.12,zr=-.12,hd=0;
 switch(mode){
  case 'idle':{const b=Math.sin(now()*1.7)*.03;lean=b;el=er=-.25;break;}
  case 'run':case 'carry':case 'jrun':{const A=.3+.6*k;hl=-A*s;hr=A*s;
   kl=.2+.2*k+1.25*k*Math.max(0,Math.sin(ph+.8));kr=.2+.2*k+1.25*k*Math.max(0,-Math.sin(ph+.8));
   sl=A*.9*s;sr=-A*.9*s;el=er=-1.35;lean=.06+.24*k;ay=-.04*k+Math.abs(Math.cos(ph))*.05*k;
   if(mode==='carry'){sl=-.9;sr=-.6;el=er=-1.1;}
   if(mode==='jrun'){sr=-2.7;er=.5;zr=-.25;}
   break;}
  case 'set':lean=1.2;hl=-1.5;kl=2.0;hr=-.55;kr=1.25;sl=sr=-1.2;el=er=0;ay=-.48;hd=-.4;break;
  case 'air':hl=-1.35;hr=-1.15;kl=.35;kr=.5;sl=sr=-2.5;el=er=-.2;lean=.25;break;
  case 'hop':hl=-.9;hr=.5;kl=.3;kr=1.2;sl=.7;sr=-.9;lean=.15;break;
  case 'hurdle':hl=-1.5;kl=.05;hr=.5;kr=1.7;zr=-.5;sl=.5;sr=-1.3;lean=.5;break;
  case 'windup':lean=-.12;sr=.7;er=-.2;sl=-1.4;el=-.2;hl=-.35;hr=.3;kl=.4;kr=.2;break;
  case 'throw':lean=.35;sr=-2.7;er=-.1;sl=.5;hl=.25;hr=-.6;kl=.1;kr=.5;break;
  case 'spin':zl=1.4;zr=-1.4;el=er=-.15;hl=-.25;hr=.25;kl=kr=.5;ay=-.08;lean=.12;break;
  case 'land':hl=hr=-1.55;kl=kr=1.5;lean=.85;sl=sr=-1.3;ay=-.5;break;
  case 'flop':hl=hr=-.35;kl=kr=.25;sl=sr=-.15;zl=.35;zr=-.35;break;
  // saut en hauteur (Fosbury) : impulsion, dos cambré au-dessus de la barre, jambes relevées, réception sur le dos
  case 'flopTake':hl=-1.4;kl=1.7;hr=.35;kr=.5;sl=sr=-2.3;el=er=-.4;lean=-.05;break;
  case 'flopArch':hl=hr=.6;kl=kr=1.55;lean=-.6;sl=sr=.3;zl=.55;zr=-.55;el=er=-.2;hd=.65;break;
  case 'flopKick':hl=hr=-1.4;kl=kr=.12;lean=.4;sl=sr=-.35;zl=.35;zr=-.35;hd=-.55;break;
  case 'flopLand':hl=hr=-1.05;kl=kr=.45;lean=.55;sl=sr=-.25;zl=.6;zr=-.6;hd=-.45;break;
  // perche : planté, enroulé (jambes ramenées), renversé à la verticale, passage en carpé
  case 'vault':sl=sr=-2.95;el=er=0;hl=-.5;hr=-.7;kl=.6;kr=.4;break;
  case 'vRock':sl=sr=-2.95;el=er=0;hl=hr=-2.15;kl=kr=.95;lean=-.1;break;
  case 'vExtend':sl=sr=-2.95;el=er=0;hl=hr=-.12;kl=kr=.04;break;
  case 'vOver':sl=sr=-2.6;el=er=-.25;hl=hr=-1.5;kl=kr=.15;lean=.28;hd=-.35;break;
  case 'joy':{const b=Math.sin(now()*9);sl=sr=-2.8+b*.2;el=er=-.2;zl=.4;zr=-.4;ay=Math.max(0,b)*.08;break;}
 }
 return [hl,hr,kl,kr,sl,sr,el,er,lean,ay,zl,zr,hd];
}
function poseApply(a,p){
 const U=a.userData,[hl,hr,kl,kr,sl,sr,el,er,lean,ay,zl,zr,hd]=p;
 U.hipL.rotation.set(hl,0,0);U.hipR.rotation.set(hr,0,0);U.kneeL.rotation.x=kl;U.kneeR.rotation.x=kr;
 U.shL.rotation.set(sl,0,zl);U.shR.rotation.set(sr,0,zr);U.elL.rotation.x=el;U.elR.rotation.x=er;
 U.torso.rotation.set(lean,0,0);U.head.rotation.x=hd;U.body.position.y=U.leg+ay;U.body.rotation.set(0,0,0);
}
function pose(a,mode,ph=0,k=0){poseApply(a,poseP(mode,ph,k));}
// passage progressif d'une position à l'autre
function poseMix(a,m1,m2,t){const p=poseP(m1),q=poseP(m2),u=smooth(t);poseApply(a,p.map((v,i)=>v+(q[i]-v)*u));}
function poseSeq(a,keys,u){ // keys = [[u0,'mode'],[u1,'mode'],...]
 for(let i=0;i<keys.length-1;i++){const[u0,m0]=keys[i],[u1,m1]=keys[i+1];if(u<=u1){poseMix(a,m0,m1,(u-u0)/(u1-u0));return;}}
 pose(a,keys[keys.length-1][1]);
}
// Soulève l'athlète pour qu'aucune partie du corps ne traverse la barre (saut réussi)
const _v=new THREE.Vector3();
function liftOver(o,barX,barY,k=1){
 o.updateMatrixWorld(true);let need=0;
 for(const p of o.userData.pts){p.getWorldPosition(_v);const req=barY+.14-_v.y-1.0*Math.max(0,Math.abs(_v.x-barX)-.15);if(req>need)need=req;}
 o.position.y+=need*k;return need;
}
function place(o,x,y,z,yaw){o.position.set(x,y,z);if(yaw!=null)o.rotation.y=yaw;}

/* ================= ÉTAT DU JEU ================= */
const NOMS=['Éclair','Fusée','Turbo','Gazelle','Comète','Tornade','Flèche','Puma','Zèbre','Bolide','Jaguar','Mustang'];
const randName=()=>NOMS[Math.random()*NOMS.length|0]+(10+Math.floor(Math.random()*90));
let state='menu';            // menu | lobby | event | wait | results | final
let myName=ls('ath_name')||randName();
let myChar=+(ls('ath_char')||0);if(!(myChar>=0&&myChar<CHARS.length))myChar=0;
let selMode=ls('ath_mode')==='deca'?'deca':'train';
let selEvent=EV[ls('ath_ev')]?ls('ath_ev'):'100';
let S=null,E=null,me=null;
const IN={taps:[],last:null,act:false};
const vmaxOf=c=>9.2+.22*c.V;
const accOf=c=>.85+.05*c.F+.03*c.V;
const sjOf=c=>.9+.01*c.S;
const angF=(a,opt,T)=>Math.max(.15,Math.cos((a-opt)*Math.PI/180*(1.75-.05*T)));
const HJH=[1.60,1.70,1.80,1.90,2.00,2.05,2.10,2.15,2.20,2.25,2.30,2.35,2.40,2.45,2.50];
const PVH=[3.50,3.80,4.10,4.40,4.60,4.80,5.00,5.10,5.20,5.30,5.40,5.50,5.60,5.70,5.80,5.90,6.00,6.10,6.20,6.30,6.40];
const snap=(L,h)=>{let r=0;for(const v of L)if(v<=h)r=v;return r;};
function cpuPerf(id,c){
 const r=rnd;let v;
 switch(id){
  case '100':v=12.25-.21*c.V+r(-.15,.3);break;
  case '400':v=57-.5*c.V-.45*c.E+r(-.8,1.5);break;
  case '110h':v=17.8-.22*c.V-.12*c.T+r(-.2,.45);break;
  case 'longueur':v=5.0+.21*c.V+.12*c.S+r(-.35,.2);break;
  case 'triple':v=11.2+.33*c.V+.25*c.S+r(-.5,.3);break;
  case 'poids':v=7.5+1.2*c.F+.1*c.T+r(-.8,.5);break;
  case 'disque':v=24+3.8*c.F+.3*c.T+r(-3,2);break;
  case 'javelot':v=40+3.6*c.F+1.5*c.V+r(-4,3);break;
  case 'hauteur':return snap(HJH,1.42+.065*c.S+.02*c.T+r(-.06,.04));
  case 'perche':return snap(PVH,3.1+.13*c.V+.1*c.S+.09*c.T+r(-.2,.15));
 }
 return +v.toFixed(2);
}
function setPerf(p,id,perf){p.perf[id]=perf>0?+(+perf).toFixed(2):0;p.pts[id]=points(id,p.perf[id]);}
const total=p=>Object.values(p.pts).reduce((a,b)=>a+b,0);

/* ================= ENTRÉES ================= */
function stepInput(side){
 auInit();if(state!=='event'||!E)return;
 if(!renderer.xr.isPresenting&&IN.last===side)return;
 IN.last=side;IN.taps.push(now());if(E.onStep)E.onStep(side);
}
function tapRate(){const t=now();while(IN.taps.length&&t-IN.taps[0]>.6)IN.taps.shift();return IN.taps.length/.6;}
function actDown(){auInit();if(IN.act)return;IN.act=true;if(state==='event'&&E&&E.onAct)E.onAct(true);}
function actUp(){if(!IN.act)return;IN.act=false;if(state==='event'&&E&&E.onAct)E.onAct(false);}
function runSpeed(p,dt,vmax,acc){
 const target=vmax*Math.pow(Math.min(1,tapRate()/7),.75);
 p.v+=(target-p.v)*Math.min(1,dt*(target>p.v?acc:.9));
}
function stepAnim(p,dt){
 const prev=p.ph;p.ph+=p.v*dt/(1.05+.1*p.v)*Math.PI;
 if(p.isMe&&p.y<.02&&p.v>1&&Math.floor(p.ph/Math.PI)!==Math.floor(prev/Math.PI))SFX.step();
}

/* ================= HUD ================= */
const H={main:'',msg:'',msgT:0,speed:null,speedTxt:'',speedLabel:'Vitesse',stam:null,angle:null,opt:40};
function say(t,dur=1.6){H.msg=t;H.msgT=dur;const m=$('#hMsg');m.textContent=t;m.classList.toggle('long',String(t).length>34);}
let helpPinned=ls('ath_help')==='1',helpT=0;
function help(t){const h=$('#hHelp');h.textContent=t||'';showHelp(!!t);}
function showHelp(on){const h=$('#hHelp');clearTimeout(helpT);h.classList.toggle('off',!on);if(on&&!helpPinned)helpT=setTimeout(()=>h.classList.add('off'),5000);syncHelpBtn();}
function syncHelpBtn(){const b=$('#bHelp');if(b)b.style.opacity=helpPinned?1:.55;}
let lastHud={};
function setTxt(sel,v){if(lastHud[sel]!==v){lastHud[sel]=v;$(sel).textContent=v;}}
function updateHUD(dt){
 if(H.msgT>0){H.msgT-=dt;if(H.msgT<=0){H.msg='';$('#hMsg').textContent='';}}
 if(state!=='event'&&state!=='wait')return;
 setTxt('#hMain',H.main||'');
 const sp=$('#mSpeed');
 if(H.speed==null)sp.classList.add('hidden');else{sp.classList.remove('hidden');sp.querySelector('i').style.width=Math.round(H.speed*100)+'%';setTxt('#mSpeedL',H.speedLabel+(H.speedTxt?' · '+H.speedTxt:''));}
 const st=$('#mStam');
 if(H.stam==null)st.classList.add('hidden');else{st.classList.remove('hidden');st.querySelector('i').style.width=Math.round(H.stam*100)+'%';}
 const g=$('#gauge');
 const bo=$('#mBoard');
 if(!H.board)bo.classList.add('hidden');else{bo.classList.remove('hidden');const B=H.board,lo=-1.5,hi=10,P=v=>clamp((hi-v)/(hi-lo),0,1)*100;
  setTxt('#mBoardL',B.label+' : '+(B.d>=0?fr(Math.max(0,B.d))+' m':'dépassé !'));const gg=B.g||[-.3,.3];
  bo.querySelector('s').style.cssText=`left:${P(gg[1])}%;width:${P(gg[0])-P(gg[1])}%`;bo.querySelector('i').style.left=P(B.d)+'%';bo.classList.toggle('near',B.d>=gg[0]&&B.d<=gg[1]);}
 if(H.angle==null)g.classList.add('hidden');else{g.classList.remove('hidden');drawGauge(H.angle,H.opt);}
}
function drawGauge(ang,opt){
 const g=$('#gauge').getContext('2d');g.clearRect(0,0,340,210);const cx=30,cy=192,r=160;
 g.lineCap='butt';g.lineWidth=28;g.strokeStyle='rgba(8,16,40,.75)';g.beginPath();g.arc(cx,cy,r,-Math.PI/2,0);g.stroke();
 g.strokeStyle='#4caf50';g.beginPath();g.arc(cx,cy,r,-(opt+7)*Math.PI/180,-(opt-7)*Math.PI/180);g.stroke();
 const a=-ang*Math.PI/180;g.strokeStyle='#ffd54f';g.lineWidth=7;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*(r+18),cy+Math.sin(a)*(r+18));g.stroke();
 g.fillStyle='#fff';g.font='bold 38px Arial';g.fillText(Math.round(ang)+'°',cx+70,cy-24);
}
function updateRecLine(){
 if(!E){return;}const id=E.id,r=recOf(id);
 let h=r?`🏆 Record du monde<br><b style="color:#ffd54f">${esc(fmtPerf(id,r.score))}</b> — ${esc(r.joueur)}${r.remarque?'<br><small>'+esc(r.remarque)+'</small>':''}`
  :`🏆 Pas encore de record${recState==='ok'?'<br><small>À toi de l’établir !</small>':''}`;
 $('#hRec').innerHTML=h;
}
function updateOthers(){
 const o=$('#others');
 if(!S||!S.net||!E){o.classList.add('hidden');return;}
 o.classList.remove('hidden');const id=E.id;
 o.innerHTML=S.players.map(p=>`${esc(p.name)}${p.isMe?' (vous)':''} : ${p.perf[id]!==undefined?'<b style="color:#ffd54f">'+esc(fmtPerf(id,p.perf[id]))+'</b>':'…'}`).join('<br>');
}

/* ================= CAMÉRA ================= */
const CAM={p:new THREE.Vector3(30,8,30),l:new THREE.Vector3(0,1,0),tp:new THREE.Vector3(30,8,30),tl:new THREE.Vector3(),k:4};
function camTo(px,py,pz,lx,ly,lz,k=4){CAM.tp.set(px,py,pz);CAM.tl.set(lx,ly,lz);CAM.k=k;}
function camSnap(){CAM.p.copy(CAM.tp);CAM.l.copy(CAM.tl);}
function updateCam(dt){
 const f=1-Math.exp(-dt*CAM.k);CAM.p.lerp(CAM.tp,f);CAM.l.lerp(CAM.tl,f);
 if(renderer.xr.isPresenting){
  rig.position.set(CAM.p.x,Math.max(0,CAM.p.y-1.55),CAM.p.z);
  rig.rotation.set(0,Math.atan2(-(CAM.l.x-CAM.p.x),-(CAM.l.z-CAM.p.z)),0);
 }else{rig.position.set(0,0,0);rig.rotation.set(0,0,0);camera.position.copy(CAM.p);camera.lookAt(CAM.l);}
}

/* ================= SESSION / ÉPREUVES ================= */
function mkPlayer(o){
 const p=Object.assign({perf:{},pts:{},s:0,v:0,y:0,ph:0,x:0},o);
 p.c=CHARS[p.ch]||CHARS[0];p.obj=mkAth(p.c);p.obj.visible=false;scene.add(p.obj);return p;
}
function clearSession(){
 if(S)S.players.forEach(p=>scene.remove(p.obj));
 S=null;E=null;me=null;clearEvGroup();resetBars();podium.visible=false;
}
function beginSession(mode,events,plist,net){
 clearSession();if(previewObj)previewObj.visible=false;
 S={mode,events,idx:0,net,players:[],gun:2.8,finalSent:false};
 const myId=net?NET.id:'me';
 plist.forEach(o=>S.players.push(mkPlayer({id:o.id,name:o.name,ch:o.ch,isMe:o.id===myId,cpu:!!o.cpu})));
 me=S.players.find(p=>p.isMe);
}
function startSolo(){
 auInit();netClose();
 const others=[...CHARS.keys()].filter(i=>i!==myChar).sort(()=>Math.random()-.5).slice(0,3);
 const plist=[{id:'me',name:myName,ch:myChar},...others.map((ci,k)=>({id:'cpu'+k,name:shortName(CHARS[ci])+' (ordi)',ch:ci,cpu:true}))];
 beginSession(selMode,selMode==='deca'?ORDER.slice():[selEvent],plist,false);
 const gun=rnd(2.4,3.4);showBrief(0,()=>startEvent(0,gun));
}
function resetBars(){
 hjBar.position.set(XHJ,1.6,ZHJ);hjBar.rotation.set(0,0,0);
 pvBar.position.set(PV_BOX+.6,4,Z_PV);pvBar.rotation.set(0,0,0);
}
function showOnly(id){['menu','lobby','results','brief'].forEach(k=>$('#'+k).classList.toggle('hidden',k!==id));$('#hud').classList.toggle('hidden',id!=='hud');}
function startEvent(idx,gun){
 if(!S)return;
 S.idx=idx;S.gun=gun;const id=S.events[idx],ev=EV[id];
 clearEvGroup();resetBars();podium.visible=false;
 IN.taps=[];IN.last=null;IN.act=false;
 S.players.forEach(p=>{p.obj.visible=false;delete p.perf[id];delete p.pts[id];p.obj.rotation.set(0,0,0);p.obj.position.set(0,0,0);
  const U=p.obj.userData;[U.handR,U.torso].forEach(g=>{for(const ch of [...g.children])if(ch.userData.imp)g.remove(ch);});
  if(p.cpu)p.cpuPerf=cpuPerf(id,p.c);});
 state='event';showOnly('hud');document.body.classList.add('playing');$('#quit').classList.remove('hidden');
 $('#hBtns').classList.add('hidden');
 Object.assign(H,{board:null,main:'',speed:null,speedTxt:'',speedLabel:'Vitesse',stam:null,angle:null,opt:40});lastHud={};
 help('');say('');
 E=ev.kind==='run'?evRun(id):ev.kind==='runup'?evRunup(id):ev.kind==='spin'?evSpin(id):evHeight(id);
 E.id=id;E.over=false;
 $('#hEv').innerHTML=`<b>${ev.ic} ${esc(ev.nom)}</b><br>${S.mode==='deca'?`Décathlon · épreuve ${idx+1}/10${idx?' · '+total(me)+' pts':''}`:'Épreuve individuelle'}<br><small>${esc(me.name)} · ${esc(me.c.nom)}</small>`;
 updateRecLine();updateOthers();musicStart('event');crowd(.06);
 drawBoard([ev.nom.toUpperCase(),...S.players.slice(0,6).map((p,i)=>`${i+1}. ${p.name}`)]);
 E.update(0);camSnap();
}
function remarkFor(id){return 'Perso : '+me.c.nom+(S&&S.mode==='deca'&&id!=='deca'?' (décathlon)':'');}
function finishEvent(perf){
 if(!E||E.over||!S)return;E.over=true;const id=E.id;
 setPerf(me,id,perf);H.angle=null;
 if(me.perf[id]>0)submitRecord(id,me.perf[id],remarkFor(id));
 if(S.net){netSend({t:'res',id:NET.id,ev:id,perf:me.perf[id]});if(NET.host)hostCheck();else showResults();}
 else{S.players.forEach(p=>{if(p.cpu)setPerf(p,id,p.cpuPerf);});setTimeout(showResults,500);}
}
function lastPhaseOk(){return state==='event'&&E&&!E.over;}

/* ---------- 100 m / 400 m / 110 m haies ---------- */
const LANE_ORDER=[3,4,2,5,1,6,0,7],JD=.5,JH=c=>1.36+.03*c.T;
function evRun(id){
 const ev=EV[id],D=ev.dist,is400=id==='400',haies=!!ev.haies;
 const path=is400?(s,d)=>{const c=cl(s);return{x:c.x+c.nx*d,z:c.z+c.nz*d,tx:c.tx,tz:c.tz,nx:c.nx,nz:c.nz};}
  :(s,d)=>({x:LS/2-D+Math.min(s,D+30),z:d,tx:1,tz:0,nx:0,nz:1});
 const R={kind:'run',t:0,gun:S.gun||2.8,fired:false,shown:false,hurd:{},sendT:0,fs:false};
 S.players.forEach((p,i)=>{
  p.lane=LANE_ORDER[i%8];Object.assign(p,{s:0,v:0,y:0,ph:0,st:100,jt:-1,fin:null,react:null,pen:0,knock:0,hn:0,ts:0});p.obj.visible=true;
  if(p.cpu){p.cr=rnd(.13,.21);p.tau=.85;const tt=p.cpuPerf-p.cr;p.vc=D/(tt-p.tau*(1-Math.exp(-tt/p.tau)));}
  if(haies){R.hurd[p.lane]=[];for(let k=0;k<10;k++){const s=13.72+9.14*k,h=mkHurdle(),P=path(s,laneD(p.lane));
   h.outer.position.set(P.x,0,P.z);h.outer.rotation.y=Math.atan2(P.tx,P.tz);evGroup.add(h.outer);R.hurd[p.lane].push({s,h,down:false,a:0});}}
 });
 S.players.forEach(p=>{const P=path(0,laneD(p.lane));mkBlocks(P.x-P.tx*.5,P.z-P.tz*.5,Math.atan2(P.tx,P.tz));});
 help(haies?'Alternez ← → (G / D) pour courir · ACTION pour sauter chaque haie':is400?'Alternez ← → pour courir · surveillez l’endurance : si elle se vide, vous ralentissez !':'Attendez le coup de pistolet… puis alternez ← → (G / D) le plus vite possible !');
 H.speedLabel='Vitesse';
 R.onStep=()=>{
  if(!R.fired){if(!me.pen){me.pen=.2;R.fs=true;say('FAUX DÉPART !\n+0,20 s de pénalité',2.2);SFX.buzz();}return;}
  if(me.react==null&&me.fin==null){me.react=R.t-R.gun;if(me.react<.25)say('Super départ !',.8);}
 };
 R.onAct=down=>{if(down&&haies&&R.fired&&me.react!=null&&me.jt<0&&me.fin==null){me.jt=0;SFX.whoosh();}};
 R.update=dt=>{
  R.t+=dt;
  if(!R.fired){
   if(!R.fs){const m=R.t<1.2?'À vos marques…':'Prêts…';if(H.msg!==m)say(m,9);}
   if(R.t>=R.gun){R.fired=true;SFX.gun();rumble(180,.8);say('PARTEZ !',1.1);IN.taps=[];crowd(.16);}
  }
  const tr=R.fired?R.t-R.gun:0;
  for(const p of S.players){
   const c=p.c,vm=vmaxOf(c)*(is400?.93:haies?.9:1);
   if(p.isMe){
    if(R.fired&&p.fin==null&&p.react!=null){
     let vx=vm;if(is400&&p.st<30)vx*=.55+.45*p.st/30;
     runSpeed(p,dt,vx,accOf(c));
     if(is400)p.st=clamp(p.st-Math.pow(p.v/vm,3)*(4.4-.22*c.E)*dt+(p.v<vm*.6?1.5*dt:0),0,100);
    }else if(p.fin!=null)p.v*=Math.exp(-dt*1.1);
    p.s+=p.v*dt;
    if(p.fin==null&&p.s>=D){
     p.fin=Math.max(.01,tr+p.pen-(p.s-D)/Math.max(p.v,1));
     SFX.cheer(2.2,.35);SFX.clap(2,30,.15);
     let place=1;S.players.forEach(o=>{if(o!==p&&((o.cpu&&o.cpuPerf<p.fin)||(!o.cpu&&o.fin!=null&&o.fin<p.fin)))place++;});
     say(fr(p.fin)+' s\n'+(place===1?'🥇 1er !':place+'e'),3);
     setTimeout(()=>{if(E===R)finishEvent(p.fin);},2600);
    }
   }else if(p.cpu){
    const t2=tr-p.cr;
    if(t2>0){
     if(t2<p.cpuPerf-p.cr){const ns=p.vc*(t2-p.tau*(1-Math.exp(-t2/p.tau)));p.v=(ns-p.s)/Math.max(dt,1e-3);p.s=ns;}
     else{p.v*=Math.exp(-dt*1.1);p.s+=p.v*dt;if(p.fin==null)p.fin=p.cpuPerf;}
    }
    if(haies&&p.jt<0){const hs=R.hurd[p.lane];while(p.hn<hs.length&&hs[p.hn].s<p.s)p.hn++;if(p.hn<hs.length&&hs[p.hn].s-p.s<2.5&&p.v>3)p.jt=0;}
   }else{
    p.ts+=p.v*dt;p.s+=(p.ts-p.s)*Math.min(1,dt*10);
   }
   if(p.jt>=0){p.jt+=dt;const u=p.jt/JD;if(u>=1){p.jt=-1;p.y=0;}else p.y=JH(c)*4*u*(1-u);}
   if(haies&&p.isMe){const hs=R.hurd[p.lane];
    while(p.hn<hs.length&&p.s>=hs[p.hn].s){const h=hs[p.hn];if(p.y<1.0){h.down=true;p.v*=.55;p.knock++;SFX.knock();rumble(150,.7);say('Haie touchée !',.8);}p.hn++;}}
   stepAnim(p,dt);
   const P=path(p.s,laneD(p.lane));
   place(p.obj,P.x,p.y,P.z,Math.atan2(P.tx,P.tz));
   const waiting=p.s<.05&&(!R.fired||(p.isMe&&p.react==null)||(p.cpu&&tr<p.cr)||(!p.isMe&&!p.cpu&&p.v<.1));
   pose(p.obj,waiting?'set':haies&&(p.jt>=0||p.y>.15)?'hurdle':p.fin!=null&&p.v<2?'idle':'run',p.ph,clamp(p.v/11,0,1));
  }
  if(haies)for(const l in R.hurd)for(const h of R.hurd[l])if(h.down&&h.a<1.45){h.a=Math.min(1.45,h.a+dt*7);h.h.inner.rotation.x=h.a;}
  if(S.net&&R.fired){R.sendT-=dt;if(R.sendT<=0){R.sendT=1/12;netSend({t:'st',id:NET.id,s:+me.s.toFixed(2),v:+me.v.toFixed(2),y:+me.y.toFixed(2)});}}
  H.main=R.fired?fr(me.fin!=null?me.fin:Math.max(0,tr+me.pen))+' s':'';
  H.speed=clamp(me.v/vmaxOf(me.c),0,1);H.speedTxt=Math.round(me.v*3.6)+' km/h';H.stam=is400?me.st/100:null;
  const P=path(me.s,laneD(me.lane));
  if(!R.fired&&R.t<1.6)camTo(P.x-P.tx*7+P.nx*2.5,1.9,P.z-P.tz*7+P.nz*2.5,P.x+P.tx*12,1,P.z+P.tz*12,3);
  else camTo(P.x+P.nx*8.5-P.tx*4,2.9,P.z+P.nz*8.5-P.tz*4,P.x+P.tx*3,1.1,P.z+P.tz*3,5);
 };
 return R;
}

/* ---------- longueur / triple saut / javelot ---------- */
function evRunup(id){
 const sub=EV[id].sub,c=me.c,jav=sub==='jav',tj=sub==='tj';
 const z=jav?Z_JAV:Z_LJ,line=jav?JAV_FOUL:sub==='lj'?LJ_BOARD:TJ_BOARD,x0=line-(jav?26:40),vf=jav?.74:.98;
 const R={kind:'field',att:0,best:0,ph:'ready',t:0};
 const imp=jav?mkImplement('jav'):null;if(imp)imp.userData.imp=true;
 me.obj.visible=true;H.opt=jav?36:40;H.speedLabel='Élan';
 function attempt(){
  R.att++;Object.assign(R,{ph:'ready',t:0,foul:false,fl:null,ang:0,seg:0,pend:null,qq3:1,lastOk:false});
  Object.assign(me,{x:x0,v:0,y:0,ph:0});IN.taps=[];IN.last=null;H.angle=null;
  if(imp){me.obj.userData.torso.add(imp);imp.position.set(-.24,me.obj.userData.torsoL+.2,-.25);imp.rotation.set(-.15,0,0);}
  say(`Essai ${R.att} / 3`,1.5);
  help(jav?'Alternez ← → pour l’élan · ACTION avant la ligne blanche (maintenir = angle, relâcher = lancer)'
   :tj?'Élan avec ← → · ACTION sur la planche, puis ACTION à chaque appui (cloche-pied, foulée, saut final : maintenir pour l’angle)'
   :'Élan avec ← → · ACTION juste avant la planche blanche (maintenir = angle, relâcher = sauter)');
 }
 function release(){
  const th=R.ang;H.angle=null;
  if(jav){
   const pw=clamp(R.vt/(vmaxOf(c)*vf),0,1),d=97*(.3+.7*pw)*angF(th,36,c.T)*(.82+.018*c.F);
   R.dist=d;const wp=new THREE.Vector3();imp.getWorldPosition(wp);evGroup.add(imp);imp.rotation.set(0,0,0);
   R.jf={x0:wp.x,y0:wp.y,x1:line+d,T:1+d/32,h:Math.max(2,d*Math.tan(th*Math.PI/180)/4*.8),t:0};
   imp.position.copy(wp);R.ph='jfly';R.t=0;SFX.whoosh();
  }else if(tj){
   const jl=R.vt*1.55*.33*R.qq3*angF(th,40,c.T)*sjOf(c);
   R.fl={x0:me.x,x1:me.x+jl,T:.62,h:.95,t:0,y0:me.y};R.seg=3;R.ph='fly';
  }else{
   const d=R.vt*R.vt/9.81*.66*angF(th,40,c.T)*sjOf(c);
   R.fl={x0:me.x,x1:Math.max(me.x+1,R.take+d),T:.5+d*.045,h:.55+d*.08,t:0,y0:me.y};R.seg=3;R.ph='fly';
  }
 }
 function tjSeg(dtv){
  const q=clamp(1-Math.abs(dtv)/.3,0,1),qq=.55+.45*q;say(q>.8?'Parfait !':q>.5?'Bien':'Bof…',.7);SFX.step();
  me.y=0;
  if(R.seg===1){R.seg=2;R.fl={x0:me.x,x1:me.x+R.vt*1.55*.30*qq*sjOf(c),T:.42,h:.45,t:0,y0:0};R.ph='fly';R.pend=null;}
  else{R.seg=3;R.qq3=qq;R.ph='angle';R.ang=0;if(!IN.act)release();}
 }
 function landed(){
  R.ph='show';R.t=0;me.y=0;
  let d=jav?(R.foul?0:R.dist):(R.foul?0:Math.max(0,me.x-line));d=+d.toFixed(2);
  const lx=jav?line+R.dist:me.x;
  jav?SFX.thud():SFX.sand();
  const fl=mkFlag(d<=0?0xe53935:d>=R.best?0xffd54f:0xffffff);fl.position.set(lx,0,z+(jav?1.5:1.6));evGroup.add(fl);landFx(new THREE.Vector3(lx,0,z),jav?'turf':'sand');
  R.lastOk=d>0;
  if(d>0){const rec=d>R.best;if(rec)R.best=d;say(fr(d)+' m'+(rec&&R.att>1?'\nMeilleur essai !':''),2.4);SFX.clap(1.6,26,.16);}
  else if(R.why==='over'){const cm=Math.max(4,Math.round(R.over*100));say('FAUTE ✗\nTon pied a dépassé '+(jav?'la ligne':'la planche')+' de '+cm+' cm.\nAppuie un peu plus tôt (zone verte de la jauge).',3.2);}
  else if(R.why==='mordu')say(jav?'FAUTE ✗\nLigne franchie':'FAUTE ✗\nPas d’appel sur la planche',2.6);
  else say('Essai nul ✗',2.2);
 }
 R.onAct=down=>{
  if(down){
   if(R.ph==='run'){
    R.vt=me.v;R.take=me.x;R.over=me.x-line;R.foul=R.over>.03;R.why=R.foul?'over':'';if(R.foul){const m=new THREE.Mesh(new THREE.BoxGeometry(.06,.02,1.2),new THREE.MeshStandardMaterial({color:0xe53935,emissive:0x550000}));m.position.set(me.x,.03,z);evGroup.add(m);}
    if(tj){R.seg=1;R.fl={x0:me.x,x1:me.x+R.vt*1.55*.37*sjOf(c),T:.45,h:.55,t:0,y0:0};R.ph='fly';R.pend=null;SFX.step();}
    else{R.ph='angle';R.ang=0;}
   }else if(R.ph==='fly'&&tj&&R.seg<3&&R.pend==null){R.pend=Math.min(.3,R.fl.T-R.fl.t);}
   else if(R.ph==='wait'){tjSeg(-R.t);}
  }else if(R.ph==='angle')release();
 };
 R.update=dt=>{
  R.t+=dt;
  switch(R.ph){
   case 'ready':me.v=0;pose(me.obj,'idle');if(IN.taps.length)R.ph='run';break;
   case 'run':
    runSpeed(me,dt,vmaxOf(c)*vf,accOf(c));me.x+=me.v*dt;stepAnim(me,dt);pose(me.obj,jav?'jrun':'run',me.ph,clamp(me.v/11,0,1));
    if(me.x>line+(jav?1.0:.6)){
     R.foul=true;SFX.buzz();
     R.why='mordu';
     if(jav){say('FAUTE !\nTu as franchi la ligne blanche sans lancer.\nAppuie sur ACTION avant la ligne.',3);R.dist=0;R.ph='show';R.t=0;R.lastOk=false;}
     else{say('MORDU !\nTu as couru au-delà de la planche sans appuyer.',2.2);R.vt=me.v;R.fl={x0:me.x,x1:me.x+2.2,T:.45,h:.4,t:0,y0:0};R.seg=3;R.ph='fly';}
    }
    break;
   case 'angle':
    if(IN.act)R.ang=Math.min(85,R.ang+82*dt);
    me.x+=me.v*dt*(jav?.08:.2);
    if(jav)pose(me.obj,'windup');else{me.y=Math.min(.45,me.y+dt*1.1);pose(me.obj,'hop');}
    H.angle=R.ang;if(R.ang>=85)release();
    break;
   case 'fly':{
    const f=R.fl;f.t+=dt;const u=Math.min(1,f.t/f.T);
    me.x=lerp(f.x0,f.x1,u);me.y=lerp(f.y0,0,u)+f.h*4*u*(1-u);
    pose(me.obj,tj&&R.seg<3?'hop':u>.85?'land':'air');
    if(u>=1){
     if(tj&&R.seg<3){if(R.pend!=null)tjSeg(R.pend);else{R.ph='wait';R.t=0;me.y=0;}}
     else landed();
    }
    break;}
   case 'wait':me.y=0;pose(me.obj,'land');if(R.t>.3)tjSeg(.3);break;
   case 'jfly':{
    const f=R.jf;f.t+=dt;const u=Math.min(1,f.t/f.T);
    const at=w=>new THREE.Vector3(lerp(f.x0,f.x1,w),lerp(f.y0,0,w)+f.h*4*w*(1-w),z);
    const pp=at(u);imp.position.copy(pp);imp.lookAt(at(Math.min(1.02,u+.01)));
    if(u>=1){imp.position.y=.4;landed();}
    me.v*=Math.exp(-dt*3);me.x+=me.v*dt;pose(me.obj,R.t<.5?'throw':'idle');
    break;}
   case 'show':
    me.v=0;pose(me.obj,R.lastOk&&R.t>.6?'joy':R.t>.6||jav?'idle':'land');
    if(R.t>3.2){if(R.att<3)attempt();else{R.ph='done';finishEvent(R.best);}}
    break;
  }
  H.board=R.ph==='run'||R.ph==='ready'?{d:line-me.x,label:jav?'Ligne de lancer':'Planche d’appel',g:[0,.6]}:null;
  place(me.obj,me.x,me.y,z,Math.PI/2);
  H.speed=clamp(me.v/vmaxOf(c),0,1);H.speedTxt=Math.round(me.v*3.6)+' km/h';
  H.main=R.best>0?'Meilleur : '+fr(R.best)+' m':'';
  if(R.ph==='jfly'||(jav&&R.ph==='show'&&R.dist>0)){const p=imp.position;camTo(p.x-9,3+p.y*.45,z+13,p.x+3,p.y*.55,z,3);}
  else camTo(me.x-2.5,2.5,z+7.5,me.x+4,1,z,R.ph==='fly'?3.5:5);
 };
 attempt();
 return R;
}

/* ---------- poids / disque ---------- */
function evSpin(id){
 const sub=EV[id].sub,c=me.c,disc=sub==='discus';
 const r=disc?1.25:1.067,maxD=disc?72.5:22.8,opt=disc?37:40;
 const R={kind:'field',att:0,best:0,ph:'ready',t:0};
 const imp=mkImplement(sub);imp.userData.imp=true;
 me.obj.visible=true;H.opt=opt;H.speedLabel='Puissance';
 function attempt(){
  R.att++;Object.assign(R,{ph:'ready',t:0,foul:false,rot:0,ang:0,pw:0,lastOk:false});
  Object.assign(me,{x:CIRC.x-r*.6,v:0,y:0,ph:0});IN.taps=[];IN.last=null;H.angle=null;
  me.obj.userData.handR.add(imp);imp.position.set(0,-.06,.04);imp.rotation.set(disc?Math.PI/2:0,0,0);
  say(`Essai ${R.att} / 3`,1.5);
  help('Alternez ← → pour tourner et prendre de la puissance · ACTION pour lancer (maintenir = angle, relâcher = lâcher l’engin)');
 }
 function release(){
  const th=R.ang;H.angle=null;
  const d=maxD*(.3+.7*R.pw)*angF(th,opt,c.T)*(.82+.018*c.F)*(.97+.006*c.T);
  R.dist=d;const wp=new THREE.Vector3();imp.getWorldPosition(wp);evGroup.add(imp);imp.position.copy(wp);
  R.jf={x0:wp.x,y0:wp.y,x1:CIRC.x+r+d,T:disc?.9+d/28:.55+d/14,h:Math.max(1,d*Math.tan(th*Math.PI/180)/4*(disc?.6:.9)),t:0};
  R.ph='fly';R.t=0;SFX.whoosh();
 }
 R.onAct=down=>{
  if(down&&R.ph==='spin'){R.ph='angle';R.ang=0;R.pw=clamp(me.v/10,0,1);}
  else if(!down&&R.ph==='angle')release();
 };
 R.update=dt=>{
  R.t+=dt;let yaw=-Math.PI/2;
  switch(R.ph){
   case 'ready':pose(me.obj,'idle');me.v=0;if(IN.taps.length){R.ph='spin';R.t=0;}break;
   case 'spin':
    runSpeed(me,dt,10,accOf(c)*1.2);R.pw=clamp(me.v/10,0,1);
    R.rot+=(2.5+10*R.pw)*dt;me.x=lerp(CIRC.x-r*.6,CIRC.x+r*.4,clamp(R.t/3.2,0,1));
    pose(me.obj,'spin');yaw=-Math.PI/2+R.rot;
    if(R.t>3.4){R.foul=true;R.dist=0;say('FAUTE !\nTu es resté plus de 3 s dans le cercle.\nAppuie sur ACTION plus tôt pour lancer.',3);SFX.buzz();R.ph='show';R.t=0;}
    break;
   case 'angle':
    if(IN.act)R.ang=Math.min(85,R.ang+80*dt);
    pose(me.obj,'windup');yaw=Math.PI/2;H.angle=R.ang;if(R.ang>=85)release();
    break;
   case 'fly':{
    const f=R.jf;f.t+=dt;const u=Math.min(1,f.t/f.T);
    imp.position.set(lerp(f.x0,f.x1,u),lerp(f.y0,0,u)+f.h*4*u*(1-u)+(disc?.02:.09),CIRC.z);
    if(disc){imp.rotation.y+=dt*20;imp.rotation.z=.25;}
    pose(me.obj,R.t<.5?'throw':'idle');yaw=Math.PI/2;
    if(u>=1){
     R.ph='show';R.t=0;SFX.thud();const d=+R.dist.toFixed(2);R.lastOk=d>0;
     const fl=mkFlag(d>=R.best?0xffd54f:0xffffff);fl.position.set(CIRC.x+r+d,0,CIRC.z+1.2);evGroup.add(fl);landFx(new THREE.Vector3(CIRC.x+r+d,0,CIRC.z),'turf');
     const rec=d>R.best;if(rec)R.best=d;say(fr(d)+' m'+(rec&&R.att>1?'\nMeilleur essai !':''),2.4);SFX.clap(1.6,26,.16);
    }
    break;}
   case 'show':
    yaw=Math.PI/2;pose(me.obj,R.lastOk&&R.t>.6?'joy':'idle');
    if(R.t>2.6){if(R.att<3)attempt();else{R.ph='done';finishEvent(R.best);}}
    break;
  }
  place(me.obj,me.x,0,CIRC.z,yaw);
  H.speed=R.ph==='spin'||R.ph==='angle'?R.pw:null;H.speedTxt='';
  H.main=R.best>0?'Meilleur : '+fr(R.best)+' m':'';
  if(R.ph==='fly'||(R.ph==='show'&&!R.foul)){const p=imp.position;camTo(p.x-6,2.6+p.y*.4,CIRC.z+(disc?15:9),p.x+3,p.y*.5,CIRC.z,3);}
  else camTo(CIRC.x-2.5,2.6,CIRC.z+7,CIRC.x+2,1.2,CIRC.z,4);
 };
 attempt();
 return R;
}

/* ---------- hauteur / perche ---------- */
function evHeight(id){
 const pv=EV[id].sub==='pv',c=me.c;
 const L=pv?PVH:HJH,z=pv?Z_PV:ZHJ,barX=pv?PV_BOX+.6:XHJ,mark=pv?PV_BOX-3.4:XHJ-1.3,x0=pv?PV_BOX-36:XHJ-15,vf=pv?.92:.66;
 const bar=pv?pvBar:hjBar,matTop=pv?.8:.6;
 const R={kind:'height',hi:0,fails:0,best:0,ph:'ready',t:0,ok:false};
 const pole=pv?mkImplement('pole'):null;if(pole)pole.userData.imp=true;
 let tube=null;const tubeMat=pole?pole.children[0].material:null;
 me.obj.visible=true;H.speedLabel='Élan';
 // repère jaune du point d'appel / de plantage
 const tape=new THREE.Mesh(new THREE.PlaneGeometry(.12,pv?1.22:2.2),new THREE.MeshStandardMaterial({color:0xffd600,roughness:.5}));
 tape.rotation.x=-Math.PI/2;tape.position.set(mark,.03,z);evGroup.add(tape);
 const barH=()=>R.hi<L.length?L[R.hi]:+(L[L.length-1]+.05*(R.hi-L.length+1)).toFixed(2);
 const approachZ=x=>{if(pv)return z;const c0=mark-7;if(x<c0)return z+3.2;const k=clamp((x-c0)/7,0,1);return z+3.2*(1-k)*(1-k);};
 function attempt(){
  Object.assign(R,{ph:'ready',t:0,ok:false,up:null,barFall:0,lk:1,why:''});
  Object.assign(me,{x:x0,v:0,y:0,ph:0});IN.taps=[];IN.last=null;
  bar.position.set(barX,barH(),z);bar.rotation.set(0,0,0);
  if(tube){evGroup.remove(tube);tube.geometry.dispose();tube=null;}
  if(pole){pole.visible=true;me.obj.userData.torso.add(pole);pole.position.set(-.25,.3,.15);pole.rotation.set(1.0,0,0);pole.scale.set(1,1,1);}
  say(`Barre à ${fr(barH())} m\nEssai ${R.fails+1} / 3`,2);
  help(pv?'Élan avec ← → · ACTION sur le repère jaune pour planter la perche · ACTION en haut pour la poussée'
   :'Élan avec ← → · ACTION sur le repère jaune (appel) · ACTION au sommet du saut pour cambrer le dos');
  $('#hBtns').classList.remove('hidden');
 }
 function next(){
  if(R.ok){R.best=barH();R.hi++;R.fails=0;}else R.fails++;
  if(R.fails>=3){R.ph='done';$('#hBtns').classList.add('hidden');finishEvent(R.best);}else attempt();
 }
 R.pass=()=>{if(R.ph!=='ready')return;R.hi++;SFX.beep(660);attempt();};
 R.stop=()=>{if(E.over)return;R.ph='done';$('#hBtns').classList.add('hidden');finishEvent(R.best);};
 R.onAct=down=>{
  if(!down)return;
  if(R.ph==='run'){
   const d=me.x-mark,q1=clamp(1-Math.abs(d)/1.1,0,1),pvv=clamp(me.v/(vmaxOf(c)*vf),0,1);
   const hb=pv?2.75+2.9*pvv*(.35+.65*q1)+.05*(c.S-5)+.03*(c.T-5)+rnd(-.03,.03)
             :1.22+.95*pvv*(.35+.65*q1)+.02*(c.S-5)+.01*(c.T-5)+rnd(-.02,.02);
   R.up={t:0,T:pv?1.9:1.2,x0:me.x,z0:approachZ(me.x),apex:pv?.6:.45,q1,pvv,d,q2:0,pressed:false,hb,decided:false,peak:Math.max(1.25,Math.min(hb+.05,barH()+.12))};
   R.ph='up';R.t=0;SFX.step();
   say(q1>.8?'Appel parfait !':q1>.5?(d<0?'Appel un peu tôt':'Appel un peu tard'):(d<0?'Appel trop tôt !':'Appel trop tard !'),.7);
   if(pole){pole.visible=false;}
  }else if(R.ph==='up'&&!R.up.pressed){
   const f=R.up,u=f.t/f.T;f.pressed=true;f.q2=clamp(1-Math.abs(u-f.apex)/.14,0,1);
   say(pv?(f.q2>.6?'Belle poussée !':(u<f.apex?'Poussée trop tôt':'Poussée trop tard')):(f.q2>.6?'Belle cambrure !':(u<f.apex?'Cambrure trop tôt':'Cambrure trop tard')),.7);
  }
 };
 const _h1=new THREE.Vector3(),_h2=new THREE.Vector3();
 function poleTo(top,bend){
  const tip=new THREE.Vector3(PV_BOX,.02,z),dir=top.clone().sub(tip),len=dir.length();dir.normalize();
  const perp=new THREE.Vector3(dir.y,-dir.x,0),mid=tip.clone().add(top).multiplyScalar(.5).addScaledVector(perp,bend*len*.32);
  const curve=new THREE.QuadraticBezierCurve3(tip,mid,top);
  if(tube){evGroup.remove(tube);tube.geometry.dispose();}
  tube=new THREE.Mesh(new THREE.TubeGeometry(curve,24,.024,8,false),tubeMat);tube.castShadow=true;evGroup.add(tube);
 }
 R.update=dt=>{
  R.t+=dt;const U=me.obj.userData;let yaw=Math.PI/2,ry=0,tw=0,zz=z;
  switch(R.ph){
   case 'ready':me.v=0;pose(me.obj,'idle');zz=approachZ(me.x);if(IN.taps.length){R.ph='run';$('#hBtns').classList.add('hidden');}break;
   case 'run':{
    runSpeed(me,dt,vmaxOf(c)*vf,accOf(c));me.x+=me.v*dt;stepAnim(me,dt);pose(me.obj,pv?'carry':'run',me.ph,clamp(me.v/11,0,1));
    zz=approachZ(me.x);if(!pv){const dz=approachZ(me.x+.05)-zz;yaw=Math.atan2(.05,dz);}
    if(pv)pole.rotation.x=lerp(1.0,1.42,clamp((me.x-x0)/(mark-x0),0,1));
    if(me.x>mark+1.2){R.ok=false;R.ph='show';R.t=0;R.why='refus';say('REFUS !\nTu n’as pas appuyé sur le repère jaune',2.6);SFX.buzz();}
    break;}
   case 'up':{
    const f=R.up;f.t+=dt;const u=Math.min(1,f.t/f.T),dec=f.apex+.14;
    if(!f.decided&&u>=dec){f.decided=true;const hf=f.hb+(pv?.35:.12)*f.q2;R.ok=hf>=barH();
     if(!R.ok){R.barFall=.001;SFX.clang();rumble(200,.6);
      R.why=f.q1<.5?(f.d<0?'appel trop tôt':'appel trop tard'):f.q2<.4?(pv?'poussée ratée (appuie en haut du saut)':'cambrure ratée (appuie au sommet)'):f.pvv<.75?'pas assez de vitesse':'il manquait quelques centimètres';}
     else SFX.cheer(1.6,.3);}
    if(f.decided&&!R.ok)R.lk=Math.max(0,R.lk-dt*6);
    if(!pv){
     // Fosbury : rotation dos à la barre, dos cambré, jambes relevées, réception sur le dos
     const xe=barX+2.2;
     me.x=u<f.apex?lerp(f.x0,barX,smooth(u/f.apex)):lerp(barX,xe,smooth((u-f.apex)/(1-f.apex)));
     zz=lerp(f.z0,z,smooth(u/.3));
     const hip=u<f.apex?lerp(1.0,f.peak,Math.sin(u/f.apex*Math.PI/2)):lerp(f.peak,matTop+.2,Math.pow((u-f.apex)/(1-f.apex),1.6));
     poseSeq(me.obj,[[0,'flopTake'],[.22,'flopTake'],[.38,'flopArch'],[.5,'flopArch'],[.66,'flopKick'],[.86,'flopLand'],[1,'flopLand']],u);
     yaw=lerp(Math.PI/2,-Math.PI/2,smooth(u/.32));ry=-Math.PI/2*smooth((u-.08)/.34)-.35*smooth((u-.75)/.25);
     me.y=hip-U.leg;
    }else{
     // perche : plantage, enroulé, renversement, demi-tour, passage carpé, chute sur le dos
     const K=[[0,f.x0,1.0],[.12,PV_BOX-2.7,1.45],[.32,PV_BOX-1.6,2.5],[.5,PV_BOX-.75,f.peak-1.0],[.6,PV_BOX-.2,f.peak-.45],[.72,barX+.15,f.peak],[1,PV_BOX+2.9,matTop+.25]];
     let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const[ua,xa,ya]=K[i],[ub,xb,yb]=K[i+1],t=smooth((u-ua)/(ub-ua));
     me.x=lerp(xa,xb,t);const hip=lerp(ya,yb,t);me.y=hip-U.leg;
     poseSeq(me.obj,[[0,'vault'],[.12,'vault'],[.3,'vRock'],[.42,'vRock'],[.55,'vExtend'],[.62,'vExtend'],[.72,'vOver'],[.88,'flopKick'],[1,'flop']],u);
     ry=u<.12?-.25*smooth(u/.12):u<.55?-.25-2.85*smooth((u-.12)/.43):u<.72?-3.1-.7*smooth((u-.55)/.17):-3.8-.9*smooth((u-.72)/.28);
     tw=Math.PI*smooth((u-.48)/.14);
     // la perche plie puis se redresse ; lâchée au-dessus de la barre
     if(u<.6){
      place(me.obj,me.x,me.y,zz,yaw);U.body.rotation.set(ry,tw,0);me.obj.updateMatrixWorld(true);
      U.handL.getWorldPosition(_h1);U.handR.getWorldPosition(_h2);const top=_h1.add(_h2).multiplyScalar(.5);top.z=z;
      const bend=u<.12?.45*smooth(u/.12):u<.32?.45+.1*smooth((u-.12)/.2):u<.55?.55*(1-smooth((u-.32)/.23)):0;
      poleTo(top,bend);R.poleDir=top.clone().sub(new THREE.Vector3(PV_BOX,.02,z)).normalize();R.poleLen=top.distanceTo(new THREE.Vector3(PV_BOX,.02,z));
     }else if(R.poleDir){
      const a0=Math.atan2(-R.poleDir.x,R.poleDir.y),a=Math.min(1.45,a0+(u-.6)*5.5),len=Math.max(4.2,R.poleLen);
      poleTo(new THREE.Vector3(PV_BOX-Math.sin(a)*len,.02+Math.cos(a)*len,z),0);
     }
    }
    R.endRy=ry;R.endTw=tw;R.endYaw=yaw;
    if(u>=1){R.ph='show';R.t=0;SFX.mat();}
    break;}
   case 'show':
    if(R.t<.9&&R.up){pose(me.obj,'flopLand');ry=R.endRy;yaw=R.endYaw;tw=R.endTw;me.y=matTop+.18-U.leg;}
    else if(R.up){pose(me.obj,R.ok?'joy':'idle');me.y=matTop;yaw=pv?Math.PI*.4:-Math.PI*.1;}
    else{pose(me.obj,'idle');me.v*=.9;zz=approachZ(me.x);}
    if(R.t>.9&&R.t-dt<=.9&&!R.ok&&R.why)say((R.why==='refus'?'REFUS':'Barre tombée')+'\n'+(R.why==='refus'?'Appuie sur ACTION sur le repère jaune':R.why),2.2);
    if(R.t>2.8)next();
    break;
  }
  if(R.barFall>0){R.barFall+=dt;bar.position.y=Math.max(matTop+.05,barH()-6*R.barFall*R.barFall);bar.position.x=barX+Math.min(1.2,R.barFall*2.5);bar.rotation.z=-Math.min(.5,R.barFall);}
  place(me.obj,me.x,me.y,zz,yaw);U.body.rotation.set(ry,tw,0);
  if(R.ph==='up'&&R.lk>0)liftOver(me.obj,barX,barH(),R.lk);
  H.speed=R.ph==='run'?clamp(me.v/(vmaxOf(c)*vf),0,1):null;H.speedTxt='';
  H.board=R.ph==='run'?{d:mark-me.x,label:pv?'Repère de plantage':'Repère d’appel'}:null;
  H.main=`Barre ${fr(barH())} m · ${'✗'.repeat(Math.min(3,R.fails))}${'○'.repeat(Math.max(0,3-R.fails))}`+(R.best?` · Meilleur ${fr(R.best)} m`:'');
  if(R.ph==='up'||R.ph==='show'){const cx=pv?Math.min(me.x,barX+.5):Math.min(me.x,barX+.8),cy=Math.max(.6,me.y+(me.obj.userData.leg||.9));camTo(cx-1.6,cy*.75+1.1,z+(pv?7.2:5.6),cx+.6,cy*.9+.2,z,pv?3.5:4);}
  else camTo(me.x-2.5,2.4,zz+8,me.x+4,1.2,z,5);
 };
 attempt();
 return R;
}

/* ================= PODIUM & RÉSULTATS ================= */
const podium=new THREE.Group();scene.add(podium);podium.visible=false;
const PODX=LS/2-28,PODZ=-7,POD=[[0,1.0,0xffd54f],[-1.6,.7,0xcfd8dc],[1.6,.45,0xd7955b]];
POD.forEach(([x,h,col],i)=>{box(1.5,h,1.5,M(col),x,h/2,0,podium);
 const t=canvasTex(64,64,g=>{g.fillStyle='#fff';g.font='bold 48px Arial';g.textAlign='center';g.fillText(i+1,32,50);});
 const p=new THREE.Mesh(new THREE.PlaneGeometry(.8,.8),new THREE.MeshBasicMaterial({map:t,transparent:true}));p.position.set(x,h/2,.76);podium.add(p);});
podium.position.set(PODX,0,PODZ);
let podList=[];
function showPodium(list){
 podium.visible=true;clearEvGroup();resetBars();
 S.players.forEach(p=>{p.obj.visible=false;p.obj.userData.body.rotation.set(0,0,0);});
 podList=list.slice(0,3);
 podList.forEach((p,i)=>{p.obj.visible=true;place(p.obj,PODX+POD[i][0],POD[i][1],PODZ,0);});
 camTo(PODX+1.5,2.6,PODZ+7.5,PODX,1.5,PODZ,2.5);
}
function cmpPerf(id,a,b){
 const ua=a===undefined,ub=b===undefined;if(ua||ub)return ua-ub;
 const za=!(a>0),zb=!(b>0);if(za||zb)return za-zb;
 return EV[id].lower?a-b:b-a;
}
function showResults(){
 if(!S)return;
 const id=S.events[S.idx],ev=EV[id],deca=S.mode==='deca';
 const done=S.players.every(p=>p.perf[id]!==undefined);
 state=done?'results':'wait';
 if(done){$('#hud').classList.add('hidden');}
 showOnly(done?'results':'results');if(!done)$('#hud').classList.remove('hidden');
 const byPerf=S.players.slice().sort((a,b)=>cmpPerf(id,a.perf[id],b.perf[id]));
 $('#rTitle').textContent=ev.ic+' '+ev.nom;
 $('#rSub').textContent=deca?`Décathlon · épreuve ${S.idx+1} / 10`:'Épreuve individuelle';
 let h='<table class="rec"><tr><th>#</th><th>Athlète</th><th>Perf.</th><th>Points</th>'+(deca?'<th>Total</th>':'')+'</tr>';
 byPerf.forEach((p,i)=>{
  const v=p.perf[id];
  h+=`<tr class="${p.isMe?'me':''}"><td>${v===undefined?'…':['🥇','🥈','🥉'][i]||i+1}</td><td><b>${esc(p.name)}</b><br><small class="muted">${esc(p.c.nom)}</small></td>`+
   `<td class="v">${v===undefined?'en cours…':esc(fmtPerf(id,v))}</td><td>${v===undefined?'':p.pts[id]}</td>`+(deca?`<td><b>${total(p)}</b></td>`:'')+'</tr>';
 });
 h+='</table>';
 const r=recOf(id);
 h+=`<p class="muted" style="text-align:center">🏆 Record du monde du jeu : ${r?`<b style="color:#ffd54f">${esc(fmtPerf(id,r.score))}</b> par ${esc(r.joueur)}${r.remarque?' ('+esc(r.remarque.replace(/^Perso : /,''))+')':''}`:'aucun pour l’instant'}</p>`;
 $('#rBody').innerHTML=h;
 const ctrl=!S.net||NET.host,btns=$('#rBtns');btns.innerHTML='';
 const add=(txt,cls,fn)=>{const b=document.createElement('button');b.textContent=txt;if(cls)b.className=cls;b.onclick=()=>{auInit();fn();};btns.appendChild(b);};
 $('#rWait').textContent=!done?'En attente de : '+S.players.filter(p=>p.perf[id]===undefined).map(p=>p.name).join(', ')+'…':(!ctrl?'L’hôte va lancer la suite…':'');
 if(done){
  if(ctrl){
   if(deca){if(S.idx<9){const n=EV[S.events[S.idx+1]];add(`Épreuve suivante : ${n.ic} ${n.nom} ▶`,'gold',()=>goEvent(S.idx+1));}
    else add('🏅 Classement final du décathlon','gold',goFinal);}
   else{add('🔁 Rejouer','gold',()=>goEvent(S.idx));add(S.net?'↩ Salon (changer d’épreuve)':'↩ Changer d’épreuve',null,S.net?hostToLobby:toMenu);}
  }
  showPodium(byPerf.filter(p=>p.perf[id]>0));musicStart('podium');crowd(.1);
  drawBoard([ev.nom.toUpperCase(),...byPerf.slice(0,6).map((p,i)=>`${i+1}. ${p.name.slice(0,16).padEnd(17)}${fmtPerf(id,p.perf[id])}`)]);
 }
 add(S.net?'Quitter':'Menu',null,toMenu);
 updateOthers();
}
function goEvent(idx){const gun=rnd(2.4,3.4);if(S.net)netSend({t:'brief',idx});showBrief(idx,()=>{if(S.net)netSend({t:'ev',idx,gun});startEvent(idx,gun);});}
function goFinal(){if(S.net)netSend({t:'final'});showFinal();}
function showFinal(){
 if(!S)return;state='final';showOnly('results');
 const list=S.players.slice().sort((a,b)=>total(b)-total(a));
 $('#rTitle').textContent='🏅 Décathlon – classement final';$('#rSub').textContent='Barème officiel (triple saut : barème adapté)';
 let h='<table class="rec"><tr><th>#</th><th>Athlète</th><th>Total</th></tr>';
 list.forEach((p,i)=>{h+=`<tr class="${p.isMe?'me':''}"><td>${['🥇','🥈','🥉'][i]||i+1}</td><td><b>${esc(p.name)}</b><br><small class="muted">${esc(p.c.nom)}</small></td><td class="v">${total(p).toLocaleString('fr-FR')} pts</td></tr>`;});
 h+='</table><h3>Ton détail</h3><table class="rec"><tr><th>Épreuve</th><th>Perf.</th><th>Points</th></tr>';
 S.events.forEach(id=>{h+=`<tr><td>${EV[id].ic} ${esc(EV[id].nom)}</td><td class="v">${esc(fmtPerf(id,me.perf[id]))}</td><td>${me.pts[id]||0}</td></tr>`;});
 const r=recOf('deca');
 h+=`</table><p class="muted" style="text-align:center">🏆 Record du monde du décathlon : ${r?`<b style="color:#ffd54f">${esc(fmtPerf('deca',r.score))}</b> par ${esc(r.joueur)}`:'aucun pour l’instant'}</p>`;
 $('#rBody').innerHTML=h;$('#rWait').textContent='';
 const btns=$('#rBtns');btns.innerHTML='';
 const add=(txt,cls,fn)=>{const b=document.createElement('button');b.textContent=txt;if(cls)b.className=cls;b.onclick=()=>{auInit();fn();};btns.appendChild(b);};
 if(!S.net)add('🔁 Nouveau décathlon','gold',()=>{const ch=myChar;startSolo();});
 else if(NET.host)add('↩ Retour au salon','gold',hostToLobby);
 add(S.net?'Quitter':'Menu',null,toMenu);
 if(!S.finalSent){S.finalSent=true;const t=total(me);if(t>0)submitRecord('deca',t,'Perso : '+me.c.nom);}
 showPodium(list);musicStart('podium');SFX.cheer(3,.45);SFX.clap(3,50,.2);
 drawBoard(['DÉCATHLON – FINAL',...list.slice(0,6).map((p,i)=>`${i+1}. ${p.name.slice(0,16).padEnd(17)}${total(p)} pts`)]);
}
let nwrTimer=null;
function celebrate(world,id,perf,rang){
 const el=$('#nwr');el.classList.add('hidden');void el.offsetWidth;el.classList.remove('hidden');el.classList.toggle('small',!world);
 $('#nwrT').textContent=world?'NEW WORLD RECORD !':`TOP 5 MONDIAL ! (${rang}e)`;
 $('#nwrTxt').textContent=`${recName(id)} · ${fmtPerf(id,perf)} · ${myName}${me?' ('+me.c.nom+')':''}`;
 vrFlash={t:world?'NEW WORLD RECORD !':'TOP 5 ! ('+rang+'e)',s:$('#nwrTxt').textContent,until:now()+(world?6:3.5)};
 if(world){rumble(600,1);SFX.fanfare();SFX.clap(5,70,.3);SFX.cheer(3.5,.55);confetti(140);}else{SFX.clap(2.6,45,.22);SFX.cheer(1.8,.3);confetti(50);}
 clearTimeout(nwrTimer);nwrTimer=setTimeout(()=>el.classList.add('hidden'),world?6000:3500);
}
function confetti(n){
 const cols=['#ffd54f','#e53935','#43a047','#1e88e5','#fff','#ff9800','#ab47bc'];
 for(let i=0;i<n;i++){const d=document.createElement('div');d.className='conf';d.style.left=Math.random()*100+'vw';d.style.background=cols[i%cols.length];
  const du=2.5+Math.random()*3;d.style.animationDuration=du+'s';d.style.animationDelay=Math.random()*1.2+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),(du+1.5)*1000);}
}
function toMenu(){
 netClose();clearSession();state='menu';document.body.classList.remove('playing');$('#quit').classList.add('hidden');
 showOnly('menu');$('#nwr').classList.add('hidden');musicStart('menu');crowd(.05);
 buildPreview();renderMenu();loadRecords();
 drawBoard(['ATHLÉTISME','Bienvenue au stade !','10 épreuves · Décathlon']);
}

/* ================= RÉSEAU (PeerJS, gratuit, par code) ================= */
const NET={peer:null,host:false,conns:new Map(),conn:null,code:'',id:'me',players:[],mode:'train',ev:'100',on:false,cnt:0};
const makeCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<5;i++)s+=a[Math.floor(Math.random()*a.length)];return s;};
function netClose(){NET.on=false;try{NET.peer&&NET.peer.destroy();}catch(e){}NET.peer=null;NET.conns=new Map();NET.conn=null;NET.host=false;NET.id='me';}
function netSend(m){if(!NET.on)return;if(NET.host){for(const c of NET.conns.values())if(c.open)c.send(m);}else if(NET.conn&&NET.conn.open)NET.conn.send(m);}
function relay(m,except){for(const[id,c]of NET.conns)if(id!==except&&c.open)c.send(m);}
function status(t){$('#status').textContent=t;}
function renderLobby(){
 $('#lcode').textContent=NET.code||'-----';
 $('#lplayers').innerHTML=NET.players.map(p=>`<div class="pl">${p.id==='h'?'👑 ':''}<b>${esc(p.name)}</b> — ${esc((CHARS[p.ch]||CHARS[0]).nom)}${p.id===NET.id?' <span class="muted">(vous)</span>':''}</div>`).join('')||'<p class="muted">…</p>';
 const lm=$('#lmodes');lm.innerHTML='';
 [['train','🎯 Épreuve individuelle'],['deca','🏅 Décathlon']].forEach(([m,t])=>{const b=document.createElement('button');b.textContent=t;b.className=NET.mode===m?'sel':'';b.disabled=!NET.host;b.onclick=()=>{NET.mode=m;broadcastLobby();};lm.appendChild(b);});
 const le=$('#levs');le.innerHTML='';
 if(NET.mode==='train')ORDER.forEach(id=>{const b=document.createElement('button');b.textContent=EV[id].ic+' '+EV[id].nom;b.className=NET.ev===id?'sel':'';b.disabled=!NET.host;b.onclick=()=>{NET.ev=id;broadcastLobby();};le.appendChild(b);});
 $('#lhint').textContent=NET.host?'(vous choisissez)':'(choisi par l’hôte)';
 $('#lstart').style.display=NET.host?'':'none';
}
function broadcastLobby(){netSend({t:'lobby',players:NET.players,mode:NET.mode,ev:NET.ev});if(state==='lobby')renderLobby();}
function hostGame(){
 auInit();netClose();clearSession();
 NET.host=true;NET.on=true;NET.code=makeCode();NET.id='h';NET.mode=selMode;NET.ev=selEvent;NET.cnt=0;
 NET.players=[{id:'h',name:myName,ch:myChar}];state='lobby';renderLobby();showOnly('lobby');status('Création de la partie…');
 const peer=NET.peer=new Peer('athletisme-'+NET.code);
 peer.on('open',()=>status('Partie prête ! Partagez le code avec vos amis.'));
 peer.on('error',e=>{if(e.type==='unavailable-id')hostGame();else status('Erreur réseau : '+e.type);});
 peer.on('connection',c=>{
  c.on('data',d=>hostData(c,d));
  c.on('close',()=>{
   if(!c.pid)return;NET.conns.delete(c.pid);const pl=NET.players.find(p=>p.id===c.pid);
   NET.players=NET.players.filter(p=>p.id!==c.pid);netSend({t:'left',id:c.pid});removeNetPlayer(c.pid);
   if(state==='lobby')broadcastLobby();if(pl)status(pl.name+' est parti.');
  });
 });
}
function removeNetPlayer(id){
 if(!S)return;const p=S.players.find(p=>p.id===id);if(!p)return;
 scene.remove(p.obj);S.players=S.players.filter(q=>q!==p);
 if(NET.host&&(state==='wait'||state==='results'))hostCheck();else if(state==='wait')showResults();
 updateOthers();
}
function hostData(c,d){
 if(d.t==='hello'){
  if(state!=='lobby'){c.send({t:'busy'});setTimeout(()=>c.close(),600);return;}
  if(NET.players.length>=8){c.send({t:'full'});setTimeout(()=>c.close(),600);return;}
  const id='p'+(++NET.cnt);c.pid=id;NET.conns.set(id,c);
  NET.players.push({id,name:String(d.name||'Joueur').slice(0,16),ch:clamp(d.ch|0,0,CHARS.length-1)});
  c.send({t:'welcome',id,code:NET.code});broadcastLobby();
 }else if(d.t==='st'){d.id=c.pid;applyState(d);relay(d,c.pid);}
 else if(d.t==='res'){d.id=c.pid;relay(d,c.pid);gotRes(d);hostCheck();}
}
function gotRes(d){
 if(!S)return;const p=S.players.find(p=>p.id===d.id);if(!p||S.events[S.idx]!==d.ev)return;
 setPerf(p,d.ev,d.perf);p.fin=d.perf;updateOthers();if(state==='wait')showResults();
}
function applyState(d){if(!S||!E)return;const p=S.players.find(p=>p.id===d.id);if(!p||p.isMe)return;p.ts=d.s;if(p.s===0&&d.s>3)p.s=d.s;p.v=d.v;p.y=d.y;}
function hostCheck(){
 if(!S)return;const id=S.events[S.idx];
 if(me.perf[id]===undefined)return;
 if(S.players.every(p=>p.perf[id]!==undefined)){netSend({t:'evres',idx:S.idx,res:S.players.map(p=>({id:p.id,perf:p.perf[id]}))});}
 showResults();
}
function hostToLobby(){
 clearSession();state='lobby';showOnly('lobby');document.body.classList.remove('playing');$('#quit').classList.add('hidden');
 musicStart('menu');renderLobby();broadcastLobby();status('Choisissez le mode puis lancez.');
}
function hostStart(){
 if(!NET.host||state!=='lobby')return;
 const events=NET.mode==='deca'?ORDER.slice():[NET.ev],gun=rnd(2.4,3.4);
 const msg={t:'start',mode:NET.mode,events,players:NET.players,gun};netSend(msg);startNet(msg);
}
function startNet(d){auInit();beginSession(d.mode,d.events,d.players,true);if(NET.host)showBrief(0,()=>{netSend({t:'ev',idx:0,gun:d.gun});startEvent(0,d.gun);});else showBrief(0,null,true);}
function joinGame(code){
 code=String(code||'').toUpperCase().trim();if(code.length<4){menuMsg('Entrez le code de la partie.');return;}
 auInit();netClose();clearSession();NET.on=true;NET.code=code;NET.players=[];state='lobby';renderLobby();showOnly('lobby');status('Connexion…');
 const peer=NET.peer=new Peer();
 peer.on('open',()=>{const c=NET.conn=peer.connect('athletisme-'+code,{reliable:true});
  c.on('open',()=>{c.send({t:'hello',name:myName,ch:myChar});status('Connecté ! En attente du lancement par l’hôte…');});
  c.on('data',clientData);
  c.on('close',()=>{if(NET.on){toMenu();menuMsg('L’hôte a quitté la partie.');}});});
 peer.on('error',e=>status(e.type==='peer-unavailable'?'Code introuvable 😕 Vérifiez le code.':'Erreur réseau : '+e.type));
}
function clientData(d){
 switch(d.t){
  case 'welcome':NET.id=d.id;break;
  case 'lobby':NET.players=d.players;NET.mode=d.mode;NET.ev=d.ev;
   if(state!=='lobby'){clearSession();state='lobby';showOnly('lobby');document.body.classList.remove('playing');$('#quit').classList.add('hidden');musicStart('menu');status('En attente du lancement par l’hôte…');}
   renderLobby();break;
  case 'start':startNet(d);break;
  case 'ev':if(S)startEvent(d.idx,d.gun);break;
  case 'brief':if(S)showBrief(d.idx,null,true);break;
  case 'st':applyState(d);break;
  case 'res':gotRes(d);break;
  case 'evres':if(S){const id=S.events[d.idx];d.res.forEach(r=>{const p=S.players.find(p=>p.id===r.id);if(p&&!p.isMe)setPerf(p,id,r.perf);});if(me.perf[id]!==undefined)showResults();}break;
  case 'final':showFinal();break;
  case 'left':removeNetPlayer(d.id);break;
  case 'busy':status('Une partie est en cours, réessayez quand l’hôte sera revenu au salon.');break;
  case 'full':status('Partie complète (8 joueurs maximum).');break;
 }
}

/* ================= MENU ================= */
function menuMsg(t){$('#menuMsg').textContent=t;}
function drawPortrait(cv,ch){
 const im=portrait(ch);if(im){const g=cv.getContext('2d'),gr=g.createLinearGradient(0,0,0,cv.height);gr.addColorStop(0,'#d9f1ff');gr.addColorStop(1,'#7cc0ff');g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(cv.width/2,cv.height-8,cv.width*.28,7,0,0,7);g.fill();g.drawImage(im,0,0,cv.width,cv.height);return;}
 const g=cv.getContext('2d'),W=cv.width,Hh=cv.height;g.clearRect(0,0,W,Hh);
 const grd=g.createLinearGradient(0,0,0,Hh);grd.addColorStop(0,'#2a4a9a');grd.addColorStop(1,'#0f1d44');g.fillStyle=grd;g.fillRect(0,0,W,Hh);
 const sc=(ch.taille-1.5)/.55,h=Hh*(.62+.3*sc),w=ch.carrure,cx=W/2,foot=Hh-6,top=foot-h;
 const head=h*.13,leg=h*.46,tor=h*.32;
 g.lineCap='round';
 g.strokeStyle=ch.peau;g.lineWidth=7*w;
 g.beginPath();g.moveTo(cx-6*w,foot-leg);g.lineTo(cx-9*w,foot);g.moveTo(cx+6*w,foot-leg);g.lineTo(cx+11*w,foot-3);g.stroke();
 g.fillStyle=ch.short;g.fillRect(cx-12*w,foot-leg-4,24*w,leg*.3);
 g.fillStyle=ch.maillot;g.beginPath();g.roundRect(cx-13*w,foot-leg-tor,26*w,tor+2,7);g.fill();
 g.fillStyle='#fff';g.fillRect(cx-6*w,foot-leg-tor*.7,12*w,9);
 g.strokeStyle=ch.peau;g.lineWidth=5.5*w;g.beginPath();g.moveTo(cx-14*w,foot-leg-tor+6);g.lineTo(cx-22*w,foot-leg-tor*.35);g.moveTo(cx+14*w,foot-leg-tor+6);g.lineTo(cx+20*w,foot-leg-tor-8);g.stroke();
 const hy=top+head;g.fillStyle=ch.peau;g.beginPath();g.arc(cx,hy,head,0,7);g.fill();
 g.fillStyle=ch.cheveux;
 if(ch.coupe==='afro'){g.beginPath();g.arc(cx,hy-head*.3,head*1.35,Math.PI*.9,Math.PI*2.1);g.fill();}
 else if(ch.coupe!=='chauve'){g.beginPath();g.arc(cx,hy-head*.15,head*1.05,Math.PI,0);g.fill();}
 if(ch.coupe==='queue'||ch.coupe==='tresse'){g.fillRect(cx+head*.7,hy-head*.4,head*.45,head*(ch.coupe==='tresse'?2.2:1.4));}
 if(ch.coupe==='chignon'){g.beginPath();g.arc(cx,hy-head*1.25,head*.45,0,7);g.fill();}
 if(ch.coupe==='herisse'){for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(cx+i*head*.4-4,hy-head*.8);g.lineTo(cx+i*head*.45,hy-head*1.6);g.lineTo(cx+i*head*.4+4,hy-head*.8);g.fill();}}
 if(ch.coupe==='carre'){g.fillRect(cx-head*1.05,hy-head*.2,head*.35,head*1.1);g.fillRect(cx+head*.7,hy-head*.2,head*.35,head*1.1);}
 if(ch.coupe==='chauve'){g.fillRect(cx-head*.55,hy+head*.3,head*1.1,head*.18);g.beginPath();g.arc(cx-head*.95,hy,head*.35,0,7);g.arc(cx+head*.95,hy,head*.35,0,7);g.fill();}
 g.fillStyle='#111';g.beginPath();g.arc(cx-head*.35,hy-head*.05,1.8,0,7);g.arc(cx+head*.35,hy-head*.05,1.8,0,7);g.fill();
}
function renderMenu(){
 $('#name').value=myName;
 const box=$('#chars');box.innerHTML='';
 CHARS.forEach((c,i)=>{
  const d=document.createElement('div');d.className='ch'+(i===myChar?' sel':'');
  const cv=document.createElement('canvas');cv.width=280;cv.height=220;drawPortrait(cv,c);d.appendChild(cv);
  const b=document.createElement('b');b.textContent=c.nom;d.appendChild(b);
  const st=document.createElement('div');st.className='st';
  [['Vitesse','V'],['Force','F'],['Saut','S'],['Endurance','E'],['Technique','T']].forEach(([l,k])=>{st.insertAdjacentHTML('beforeend',`<span>${l}</span><div class="bar"><i style="width:${c[k]*10}%"></i></div>`);});
  d.appendChild(st);
  d.onclick=()=>{myChar=i;ls('ath_char',i);renderMenu();buildPreview();SFX.beep(990,.08);};
  box.appendChild(d);
 });
 const c=CHARS[myChar];$('#chDesc').textContent=`${c.nom} — ${c.sexe==='f'?'femme':'homme'}, ${fr(c.taille)} m. ${c.perso}`;
 $('#mTrain').className=selMode==='train'?'sel':'';$('#mDeca').className=selMode==='deca'?'sel':'';
 $('#evPick').classList.toggle('hidden',selMode!=='train');
 const evs=$('#evs');evs.innerHTML='';
 ORDER.forEach(id=>{const b=document.createElement('button');b.textContent=EV[id].ic+' '+EV[id].nom;b.className=selEvent===id?'sel':'';b.onclick=()=>{selEvent=id;ls('ath_ev',id);renderMenu();};evs.appendChild(b);});
 renderRecTab();
}
function renderRecTab(){
 const t=$('#recTab');if(!t)return;
 if(recState==='load'){t.innerHTML='<tr><td class="muted">Chargement des records…</td></tr>';return;}
 let h=recState==='ok'?'':'<tr><td colspan="3" class="muted">Records en ligne indisponibles pour le moment (ils s’affichent quand la page est sur GitHub avec scores.js).</td></tr>';
 h+='<tr><th>Épreuve</th><th>Record</th><th>Athlète</th></tr>';
 [...ORDER,'deca'].forEach(id=>{
  const r=RECS[recName(id)],s=r&&r.scores&&r.scores[0];
  h+=`<tr><td>${id==='deca'?'🏅':EV[id].ic} ${esc(recName(id))}</td><td class="v">${s?esc(fmtPerf(id,s.score)):'—'}</td><td>${s?`<b>${esc(s.joueur)}</b>${s.remarque?'<br><small class="muted">'+esc(s.remarque.replace(/^Perso : /,''))+'</small>':''}`:'<span class="muted">à battre !</span>'}</td></tr>`;
 });
 t.innerHTML=h;
}
let previewObj=null,menuA=0;
const PREV={x:LS/2-26,z:laneD(3)};
function buildPreview(){
 if(previewObj)scene.remove(previewObj);
 previewObj=mkAth(CHARS[myChar]);scene.add(previewObj);place(previewObj,PREV.x,0,PREV.z,0);
}
function menuScene(dt){
 menuA+=dt*.25;
 if(previewObj){previewObj.visible=true;pose(previewObj,'idle');previewObj.rotation.y=Math.sin(menuA*.7)*.6;}
 camTo(PREV.x+Math.sin(menuA)*4.6,1.8,PREV.z+Math.cos(menuA)*4.6+1,PREV.x,1.15,PREV.z,3);
}

/* ================= COMMANDES ================= */
const LEFT=['arrowleft','q','a'],RIGHT=['arrowright','d'],ACT=[' ','arrowup','z','w','enter'];
addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();
 if(k==='escape'){if(state!=='menu')toMenu();else if(window.Appli)quitApp();return;}
 if(state==='brief'){if((k==='enter'||k===' ')&&!e.repeat){e.preventDefault();briefGo();}return;}
 if(state==='results'||state==='final'){if(k==='enter'&&!e.repeat){const b=$('#rBtns button');if(b)b.click();}return;}
 if(e.repeat)return;
 if(LEFT.includes(k))stepInput('L');
 else if(RIGHT.includes(k))stepInput('R');
 else if(ACT.includes(k)){e.preventDefault();actDown();}
 else if(k==='p'&&E&&E.pass)E.pass();
 else if(k==='f'){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();}catch(e){}}
});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();if(ACT.includes(k))actUp();});
function touchBtn(sel,down,up){
 const b=$(sel);
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('on');down();});
 const u=()=>{if(!b.classList.contains('on'))return;b.classList.remove('on');up&&up();};
 ['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,u));
}
touchBtn('#tL',()=>stepInput('L'));touchBtn('#tR',()=>stepInput('R'));touchBtn('#tA',actDown,actUp);
$('#bPass').onclick=()=>{if(E&&E.pass)E.pass();};$('#bStop').onclick=()=>{if(E&&E.stop)E.stop();};
$('#quit').onclick=toMenu;
$('#bHelp').onclick=()=>{const h=$('#hHelp');if(h.classList.contains('off')){helpPinned=true;showHelp(true);}else{helpPinned=false;clearTimeout(helpT);h.classList.add('off');}ls('ath_help',helpPinned?'1':'0');syncHelpBtn();};
$('#hHelp').onclick=()=>{helpPinned=false;ls('ath_help','0');clearTimeout(helpT);$('#hHelp').classList.add('off');syncHelpBtn();};
$('#name').oninput=e=>{myName=e.target.value.trim().slice(0,16)||randName();ls('ath_name',myName);};
$('#rnd').onclick=()=>{myName=randName();ls('ath_name',myName);$('#name').value=myName;};
$('#mTrain').onclick=()=>{selMode='train';ls('ath_mode','train');renderMenu();};
$('#mDeca').onclick=()=>{selMode='deca';ls('ath_mode','deca');renderMenu();};
$('#solo').onclick=startSolo;$('#host').onclick=hostGame;
$('#join').onclick=()=>joinGame($('#joincode').value);
$('#joincode').onkeydown=e=>{if(e.key==='Enter')joinGame(e.target.value);};
$('#lstart').onclick=hostStart;$('#lquit').onclick=toMenu;
$('#copy').onclick=()=>{try{navigator.clipboard.writeText(NET.code).then(()=>status('Code copié !'),()=>{});}catch(e){}};
function syncAudioBtns(){$('#bMusic').style.opacity=musicOn?1:.4;$('#bSound').textContent=soundOn?'🔊':'🔇';}
$('#bMusic').onclick=()=>{auInit();musicOn=!musicOn;ls('ath_music',musicOn?'1':'0');if(musG)musG.gain.setTargetAtTime(musicOn?(curTune==='event'?.11:.2):0,T0(),.1);syncAudioBtns();};
$('#bSound').onclick=()=>{auInit();soundOn=!soundOn;ls('ath_sound',soundOn?'1':'0');if(sfxG)sfxG.gain.setTargetAtTime(soundOn?.9:0,T0(),.05);syncAudioBtns();};
addEventListener('pointerdown',()=>{auInit();if(state==='menu'&&!curTune)musicStart('menu');else if(!seqTimer&&curTune)musicStart(curTune,true);},{once:false});
if(!matchMedia('(pointer:coarse)').matches)$('#touch').classList.add('hidden');


/* ================= MANETTE (Xbox / PlayStation / Bluetooth) ================= */
// Boutons standard : 0=A 1=B 2=X 3=Y 4=LB 5=RB 6=LT 7=RT 8=View 9=Menu 12-15=croix
const GP={prev:{},stick:0,pad:null,toastT:0};
function rumble(ms=120,force=.6){try{const p=GP.pad;if(p&&p.vibrationActuator)p.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:force,weakMagnitude:force*.6});}catch(e){}}
function padToast(t){const o=$('#padToast');o.textContent=t;o.classList.remove('hidden');clearTimeout(GP.toastT);GP.toastT=setTimeout(()=>o.classList.add('hidden'),3500);}
addEventListener('gamepadconnected',e=>{padToast('🎮 Manette connectée : A = action · LB/RB (ou gâchettes, X/B, croix, stick) = courir');auInit();});
addEventListener('gamepaddisconnected',()=>padToast('🎮 Manette déconnectée'));
function pollPad(){
 const pads=navigator.getGamepads?navigator.getGamepads():[];let p=null;
 for(const q of pads)if(q&&q.connected){p=q;break;}
 GP.pad=p;if(!p)return;
 const b=i=>{const x=p.buttons[i];return !!x&&(x.pressed||x.value>.5);};
 const cur={};for(let i=0;i<17;i++)cur[i]=b(i);
 const down=i=>cur[i]&&!GP.prev[i],up=i=>!cur[i]&&GP.prev[i];
 // stick gauche gauche/droite (avec hystérésis)
 const ax=p.axes[0]||0;let st=GP.stick;if(ax<-.55)st=-1;else if(ax>.55)st=1;else if(Math.abs(ax)<.25)st=0;
 const stL=st===-1&&GP.stick!==-1,stR=st===1&&GP.stick!==1;GP.stick=st;
 const L=down(4)||down(6)||down(2)||down(14)||stL,R=down(5)||down(7)||down(1)||down(15)||stR;
 if(state==='event'){
  if(L)stepInput('L');if(R)stepInput('R');
  if(down(0))actDown();if(up(0))actUp();
  if(down(3)&&E&&E.pass)E.pass();
  if(down(9)&&E&&E.stop)E.stop();
 }else{
  if(up(0))actUp();
  if(state==='menu'){
   if(down(0)){auInit();startSolo();}
   else if(L||R){myChar=(myChar+(R?1:-1)+CHARS.length)%CHARS.length;ls('ath_char',myChar);renderMenu();buildPreview();SFX.beep(990,.08);}
   else if(down(3)){selMode=selMode==='deca'?'train':'deca';ls('ath_mode',selMode);renderMenu();SFX.beep(660,.08);}
   else if(down(12)||down(13)){const i=ORDER.indexOf(selEvent);selEvent=ORDER[(i+(down(13)?1:-1)+ORDER.length)%ORDER.length];ls('ath_ev',selEvent);if(selMode!=='train'){selMode='train';ls('ath_mode','train');}renderMenu();SFX.beep(880,.08);}
  }else if(state==='lobby'){if(down(0)&&NET.host)hostStart();if(down(1))toMenu();}
  else if(state==='brief'){if(down(0)||down(9))briefGo();if(down(1))toMenu();}
  else if(state==='results'||state==='final'){
   const bs=[...document.querySelectorAll('#rBtns button')];
   if(down(0)||down(9)){const b=bs[0];if(b)b.click();}
   else if(down(1)){const b=bs[bs.length-1];if(b)b.click();}
   else if(down(2)&&bs.length>2)bs[1].click();
  }
 }
 GP.prev=cur;
}


/* ================= APPLICATIONS (Windows, Android, Quest) ================= */
if(APP==='win'){const pg=()=>fetch('/ping').catch(()=>{});pg();setInterval(pg,20000);}
function quitApp(){if(window.Appli&&Appli.quitter)Appli.quitter();else if(APP==='win'){fetch('/quitter').catch(()=>{});setTimeout(()=>window.close(),400);}}
if(APP==='win'||APP==='android'||window.Appli)$('#quitApp').classList.remove('hidden');
$('#quitApp').onclick=quitApp;
if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(!ok)return;const b=$('#vrPlay');b.style.display='block';b.onclick=()=>{auInit();const v=document.getElementById('VRButton');if(v)v.click();};}).catch(()=>{});
if(IS_PC){
 renderer.domElement.addEventListener('contextmenu',e=>e.preventDefault());
 renderer.domElement.addEventListener('mousedown',e=>{if(state!=='event')return;e.preventDefault();if(e.button===0)stepInput('L');else if(e.button===2)stepInput('R');else if(e.button===1)actDown();});
 addEventListener('mouseup',e=>{if(e.button===1)actUp();});
}
const VRB={};
function vrButtons(){
 const ses=renderer.xr.getSession&&renderer.xr.getSession();if(!ses)return;
 for(const src of ses.inputSources){const gp=src.gamepad;if(!gp)continue;const k=src.handedness,b=!!(gp.buttons[5]&&gp.buttons[5].pressed);
  if(b&&!VRB[k]){if(state==='menu')ses.end();else toMenu();}VRB[k]=b;}
}
/* ================= RÉALITÉ VIRTUELLE ================= */
$('#vrWrap').appendChild(VRButton.createButton(renderer));
const vrCan=document.createElement('canvas');vrCan.width=1024;vrCan.height=512;const vctx=vrCan.getContext('2d');
const vrTex=new THREE.CanvasTexture(vrCan);vrTex.colorSpace=THREE.SRGBColorSpace;
const vrPanel=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.75),new THREE.MeshBasicMaterial({map:vrTex,transparent:true,depthTest:false}));
vrPanel.renderOrder=999;vrPanel.position.set(0,-.38,-1.4);vrPanel.rotation.x=-.25;camera.add(vrPanel);vrPanel.visible=false;
let vrFlash=null,vrT=0;
renderer.xr.addEventListener('sessionstart',()=>{vrPanel.visible=true;$('#touch').classList.add('hidden');});
renderer.xr.addEventListener('sessionend',()=>{vrPanel.visible=false;});
const ctrls=[0,1].map(i=>{
 const c=renderer.xr.getController(i);rig.add(c);
 const hand=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.14),M(i?0x1e88e5:0xe53935));c.add(hand);
 c.addEventListener('selectstart',()=>vrTrigger(i));
 c.addEventListener('squeezestart',()=>{if(state==='event')actDown();else vrTrigger(i);});
 c.addEventListener('squeezeend',()=>actUp());
 c.userData={py:null,dir:0,ext:0};return c;
});
function vrTrigger(i){
 auInit();
 if(state==='event')stepInput(i?'R':'L');
 else if(state==='menu')startSolo();
 else if(state==='lobby'&&NET.host)hostStart();
 else if(state==='brief')briefGo();
 else if(state==='results'||state==='final'){const b=$('#rBtns button');if(b&&!/Menu|Quitter/.test(b.textContent))b.click();}
}
function vrSwing(){
 if(!renderer.xr.isPresenting||state!=='event')return;
 ctrls.forEach((c,i)=>{const u=c.userData,y=c.position.y;if(u.py==null){u.py=y;u.ext=y;return;}
  const dy=y-u.py;u.py=y;const dir=dy>.003?1:dy<-.003?-1:0;
  if(dir&&dir!==u.dir){if(u.dir!==0&&Math.abs(y-u.ext)>.07)stepInput(i?'R':'L');u.dir=dir;u.ext=y;}});
}
function drawVR(){
 const g=vctx;g.clearRect(0,0,1024,512);
 g.fillStyle='rgba(8,16,40,.78)';g.beginPath();g.roundRect(0,0,1024,512,36);g.fill();
 g.textAlign='center';g.fillStyle='#ffd54f';g.font='bold 46px Arial';
 if(vrFlash&&now()<vrFlash.until){g.font='bold 90px Impact,Arial';g.fillText(vrFlash.t,512,200);g.fillStyle='#fff';g.font='bold 36px Arial';g.fillText(vrFlash.s.slice(0,48),512,290);}
 else if(state==='menu'||state==='lobby'){
  g.fillText('ATHLÉTISME',512,80);g.fillStyle='#fff';g.font='34px Arial';
  g.fillText(`${myName} · ${CHARS[myChar].nom}`,512,160);
  g.fillText(state==='lobby'?(NET.host?'Gâchette : lancer la partie':'En attente de l’hôte…'):`Mode : ${selMode==='deca'?'Décathlon':EV[selEvent].nom}`,512,230);
  if(state==='menu')g.fillText('Gâchette : jouer seul',512,300);
  g.font='26px Arial';g.fillStyle='#b8c7ee';g.fillText('Courir : gâchettes G/D en alternance ou balancer les bras · Grip = action',512,400);g.fillText('B ou Y : menu, puis quitter la réalité virtuelle',512,445);
 }else if(state==='results'||state==='final'||state==='wait'){
  g.fillText($('#rTitle').textContent.slice(0,40),512,70);g.font='32px Arial';g.fillStyle='#fff';g.textAlign='left';
  [...$('#rBody').querySelectorAll('table:first-child tr')].slice(1,7).forEach((tr,i)=>{g.fillText(tr.innerText.replace(/\s+/g,'  ').slice(0,52),60,140+i*48);});
  g.textAlign='center';g.fillStyle='#ffd54f';g.font='28px Arial';g.fillText(state==='wait'?'En attente des autres…':'Gâchette : continuer',512,480);
 }else if(E){
  g.fillText(EV[E.id].ic+' '+EV[E.id].nom,512,62);
  g.fillStyle='#fff';g.font='bold 64px Impact,Arial';g.fillText(H.main||'',512,145);
  if(H.msg){g.fillStyle='#ffeb3b';g.font='bold 60px Impact,Arial';H.msg.split('\n').forEach((l,i)=>g.fillText(l,512,235+i*64));}
  if(H.speed!=null){g.fillStyle='#223';g.fillRect(212,370,600,26);g.fillStyle='#4caf50';g.fillRect(212,370,600*H.speed,26);g.fillStyle='#fff';g.font='24px Arial';g.fillText(H.speedLabel,512,360);}
  if(H.stam!=null){g.fillStyle='#223';g.fillRect(212,410,600,16);g.fillStyle='#ffb300';g.fillRect(212,410,600*H.stam,16);}
  if(H.angle!=null){g.fillStyle='#ffd54f';g.font='bold 44px Arial';g.fillText('Angle '+Math.round(H.angle)+'° (idéal ≈ '+H.opt+'°)',512,470);}
  const r=recOf(E.id);g.font='24px Arial';g.fillStyle='#b8c7ee';g.fillText(r?`Record : ${fmtPerf(E.id,r.score)} — ${r.joueur}`:'Pas encore de record',512,500);
 }
 vrTex.needsUpdate=true;
}

/* ================= BOUCLE PRINCIPALE ================= */
let lastT=performance.now();
let lastAsp=0;
function fitFov(){const a=innerWidth/innerHeight;if(a===lastAsp)return;lastAsp=a;camera.fov=a<1?Math.min(100,2*Math.atan(Math.tan(30*Math.PI/180)/a)*180/Math.PI*.85):60;camera.updateProjectionMatrix();}
renderer.setAnimationLoop(()=>{
 if(!renderer.xr.isPresenting)fitFov();
 const t=performance.now();const dt=Math.min(.05,(t-lastT)/1000);lastT=t;
 if(state==='menu'||state==='lobby')menuScene(dt);
 else if((state==='event'||state==='wait')&&E)E.update(dt);
 else if(state==='results'||state==='final'){podList.forEach((p,i)=>pose(p.obj,i===0?'joy':'idle'));}
 pollPad();vrButtons();vrSwing();updateHUD(dt);updateCam(dt);
 if(renderer.xr.isPresenting){vrT-=dt;if(vrT<=0){vrT=.1;drawVR();}}
 renderFrame(dt);
});
syncAudioBtns();buildPreview();renderMenu();loadRecords();menuScene(0);camSnap();

/* ================= EXPLICATIONS AVANT CHAQUE ÉPREUVE ================= */
const BRIEF={
 '100':{but:'Cours 100 m le plus vite possible.',etapes:['Attends le coup de pistolet « PARTEZ ! ». Si tu appuies avant : faux départ, +0,20 s.','Alterne {LR} le plus vite possible : plus tu alternes vite, plus tu cours vite.'],astuce:'Le chrono s’arrête quand tu franchis la ligne d’arrivée.'},
 '400':{but:'Fais un tour de piste complet le plus vite possible.',etapes:['Attends le coup de pistolet, puis alterne {LR}.','Surveille la barre d’endurance (en bas à gauche) : si elle se vide, tu ralentis beaucoup.'],astuce:'Ne tape pas au maximum tout le temps : garde des forces pour la dernière ligne droite.'},
 '110h':{but:'Cours 110 m en sautant les 10 haies.',etapes:['Alterne {LR} pour courir.','Appuie sur {A} environ 2 mètres avant chaque haie pour sauter.'],astuce:'Une haie touchée te fait perdre beaucoup de vitesse.'},
 'longueur':{but:'Saute le plus loin possible dans le bac à sable. 3 essais, le meilleur compte.',etapes:['Alterne {LR} pour prendre de l’élan.','Appuie sur {A} juste AVANT la planche blanche. La jauge « planche » au centre de l’écran t’aide : vise la zone verte.','Garde {A} appuyé pour régler l’angle (idéal ≈ 40°), puis relâche pour sauter.'],astuce:'Si ton pied dépasse la planche, l’essai est une faute : la mesure part du bord de la planche.'},
 'triple':{but:'Enchaîne cloche-pied, foulée et saut. 3 essais.',etapes:['Prends de l’élan avec {LR}, puis {A} juste avant la planche blanche.','Appuie de nouveau sur {A} au moment où tu touches le sol (deux fois).','Au dernier appui, garde {A} appuyé pour l’angle, puis relâche.'],astuce:'Le bon rythme compte plus que la vitesse : appuie pile à chaque atterrissage.'},
 'hauteur':{but:'Franchis la barre sans la faire tomber. Elle monte après chaque réussite.',etapes:['Alterne {LR} pour l’élan (course en courbe).','Appuie sur {A} sur le repère jaune au sol : c’est le point d’appel.','Pendant le saut, appuie sur {A} au sommet pour cambrer le dos au-dessus de la barre.'],astuce:'3 échecs de suite et l’épreuve s’arrête. Tu peux passer une hauteur avec « Passer ».'},
 'perche':{but:'Franchis la barre avec la perche. Elle monte après chaque réussite.',etapes:['Alterne {LR} pour l’élan, perche en main.','Appuie sur {A} sur le repère jaune pour planter la perche dans le butoir.','Quand tu es en haut, la tête en bas, appuie sur {A} pour la poussée finale.'],astuce:'Plus tu arrives vite, plus la perche te propulse haut.'},
 'poids':{but:'Lance le poids le plus loin possible. 3 essais.',etapes:['Alterne {LR} pour tourner dans le cercle et prendre de la puissance.','Tu as 3 secondes : après, tu sors du cercle et c’est une faute.','Appuie sur {A} pour lancer : garde-le appuyé pour l’angle (idéal ≈ 40°), relâche pour lâcher.'],astuce:'Regarde la jauge d’angle à droite : la zone verte est la meilleure.'},
 'disque':{but:'Lance le disque le plus loin possible. 3 essais.',etapes:['Alterne {LR} pour tourner et prendre de la puissance.','Tu as 3 secondes, sinon tu sors du cercle : faute.','{A} maintenu = angle (idéal ≈ 37°), relâché = lancer.'],astuce:'Plus tu tournes vite, plus le disque va loin.'},
 'javelot':{but:'Lance le javelot le plus loin possible. 3 essais.',etapes:['Alterne {LR} pour prendre de l’élan.','Appuie sur {A} AVANT la ligne blanche (la jauge « ligne » t’aide). Si tu la franchis : faute.','Garde {A} appuyé pour l’angle (idéal ≈ 36°), relâche pour lancer.'],astuce:'Un élan rapide donne beaucoup de puissance.'}
};
function ctrlNames(){
 if(renderer.xr.isPresenting)return{LR:'les gâchettes gauche et droite (ou balance les bras)',A:'le bouton grip'};
 if(GP.pad)return{LR:'LB et RB',A:'A'};
 if(matchMedia('(pointer:coarse)').matches)return{LR:'les boutons G et D',A:'ACTION'};
 return{LR:'les flèches ← et → (ou Q et D)',A:'Espace'};
}
let briefOff=ls('ath_brief')==='0',briefCb=null;
const VENUE={'100':[LS/2-104,2.5,6,LS/2-96,1,0],'400':[LS/2-6,2.5,8,LS/2+6,1,2],'110h':[LS/2-114,2.2,5,LS/2-100,1,1],'longueur':[LJ_BOARD-8,3,Z_LJ+8,PIT0+4,.5,Z_LJ],'triple':[TJ_BOARD-8,3,Z_LJ+8,PIT0,.5,Z_LJ],
 'hauteur':[XHJ-6,3,ZHJ+8,XHJ,1.4,ZHJ],'perche':[PV_BOX-8,4,Z_PV+10,PV_BOX+1,2.5,Z_PV],'poids':[CIRC.x-5,3,CIRC.z+8,CIRC.x+8,1,CIRC.z],'disque':[CIRC.x-5,3,CIRC.z+8,CIRC.x+8,1,CIRC.z],'javelot':[JAV_FOUL-12,3,Z_JAV+9,JAV_FOUL+10,1,Z_JAV]};
function showBrief(idx,onGo,wait){
 const id=S.events[idx],ev=EV[id],b=BRIEF[id],n=ctrlNames(),f=t=>esc(t).replace('{LR}','<b>'+n.LR+'</b>').replace('{A}','<b>'+n.A+'</b>');
 if(briefOff&&!wait){onGo&&onGo();return;}
 state='brief';briefCb=onGo;showOnly('brief');document.body.classList.add('playing');$('#quit').classList.remove('hidden');
 clearEvGroup();resetBars();podium.visible=false;S.players.forEach(p=>p.obj.visible=false);
 const v=VENUE[id];if(v){camTo(...v,2);camSnap();}
 $('#bTitle').textContent=ev.ic+' '+ev.nom;
 $('#bSub').textContent=S.mode==='deca'?`Décathlon · épreuve ${idx+1} / 10`:'Épreuve individuelle';
 $('#bBut').textContent=b.but;
 $('#bSteps').innerHTML=b.etapes.map(e=>'<li>'+f(e)+'</li>').join('');
 $('#bTip').innerHTML='💡 '+f(b.astuce);
 const go=$('#bGo');go.disabled=!!wait;go.textContent=wait?'En attente de l’hôte…':'C’est parti ! ('+(n.A==='Espace'?'Entrée':n.A)+')';
 $('#bOff').checked=briefOff;
 musicStart('menu');
}
function briefGo(){if(state!=='brief'||!briefCb)return;const cb=briefCb;briefCb=null;auInit();cb();}
$('#bGo').onclick=briefGo;
$('#bOff').onchange=e=>{briefOff=e.target.checked;ls('ath_brief',briefOff?'0':'1');};
