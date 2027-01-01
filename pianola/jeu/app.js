{
const $=i=>document.getElementById(i),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('pianola.'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('pianola.'+k,JSON.stringify(v))}catch(e){}}};
const prefs=Object.assign({noms:'fr',vue:'auto',vol:80,transp:0,metro:false,haut:3.2,echo:false,num:true,sortie:'auto',voyants:'quatre',cascade:2.4,mains:false},LS.get('prefs',{}));
if(prefs.voyants==='quatre2')prefs.voyants='quatre';
let favs=new Set(LS.get('favs',[])),recent=LS.get('recent',[]);
const mmss=s=>{s=Math.max(0,Math.round(s));return(s/60|0)+':'+String(s%60).padStart(2,'0')};

/* ───────── Son ───────── */
let ac,master,bufs={},loading=null;
const voices=new Set();
/* Horloge du lecteur : celle de l'appareil, jamais celle du son, qui peut se figer
   (Android envoie le son vers un piano branché en USB, et le flux reste parfois bloqué). */
const heure=()=>performance.now()/1000;
const horl={c:-1,p:0,dec:0,essais:0,t:0};
const fige=()=>!ac||heure()-horl.p>.4;                   // le son n'avance plus
const versSon=d=>heure()+horl.dec+Math.max(0,d);         // « dans d secondes », à l'heure du son
function surveille(){if(!ac)return;const c=ac.currentTime,h=heure();
  if(c!==horl.c){const d=c-h;horl.dec=horl.c<0||Math.abs(d-horl.dec)>.06?d:horl.dec+(d-horl.dec)*.05;horl.c=c;horl.p=h;return}
  if(playing&&!micro.on&&h-horl.p>1.2&&h-horl.t>3&&horl.essais<4){horl.t=h;horl.essais++;const v=ac;voices.clear();ac=null;contexte(horl.essais%2?'playback':'interactive');try{v.close().catch(()=>{})}catch(e){}ac.resume()}}
function contexte(lat){const A=window.AudioContext||window.webkitAudioContext;ac=new A({latencyHint:lat});horl.c=-1;horl.p=heure();
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
    master=ac.createGain();const co=ac.createDynamicsCompressor();co.threshold.value=-14;co.ratio.value=4;master.connect(co);co.connect(ac.destination);volume()}
function audio(){
  if(!ac)contexte('interactive');
  if(ac.state!=='running')ac.resume();
  if(!loading)loading=(async()=>{
    for(let i=0;!window.PIANO_SONS&&i<600;i++)await new Promise(r=>setTimeout(r,100));
    const S=window.PIANO_SONS||{};
    await Promise.all(Object.keys(S).sort((a,b)=>Math.abs(a-60)-Math.abs(b-60)).map(async k=>{
      const b=Uint8Array.from(atob(S[k]),c=>c.charCodeAt(0)).buffer;
      try{const buf=await new Promise((r,j)=>ac.decodeAudioData(b,r,j));let x=buf.getChannelData(0),i=0;while(i<x.length&&i<8000&&Math.abs(x[i])<.004)i++;bufs[k]={buf,o:i/buf.sampleRate}}catch(e){}}));
    window.PIANO_SONS=null;ready=true})();
  return loading}
let ready=false;
function volume(){if(master)master.gain.value=(prefs.vol/100)**1.5*1.6}
function sonne(p,v,when,dur){
  let k=null;for(const b in bufs)if(k===null||Math.abs(b-p)<Math.abs(k-p))k=b;if(k===null)return null;
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=bufs[k].buf;s.playbackRate.value=2**((p-k)/12);
  g.gain.value=.06+.94*(v/127)**1.6;s.connect(g);g.connect(master);
  when=Math.max(when,ac.currentTime);s.start(when,bufs[k].o);
  const o={s,g,w:when};voices.add(o);s.onended=()=>voices.delete(o);
  if(dur!==undefined)lache(o,when+dur);
  if(voices.size>72){const f=voices.values().next().value;couper(f);voices.delete(f)}
  return o}
function lache(o,at){if(!o)return;at=Math.max(at,ac.currentTime);o.g.gain.setTargetAtTime(0,at,.11);try{o.s.stop(at+.75)}catch(e){}}
function couper(o){try{o.g.gain.cancelScheduledValues(0);o.g.gain.setTargetAtTime(0,ac.currentTime,.03);o.s.stop(ac.currentTime+.2)}catch(e){}}
/* Sortie MIDI : le piano relié joue lui-même les notes */
const sortie={port:null,min:new Set(),on:new Map(),env:{},
  actif(){return!!this.port&&(prefs.sortie==='piano'||prefs.sortie!=='ici'&&(!!window.PianoNatif||fige()))},
  dit(a,b,c){try{this.port.send([a,b,c])}catch(e){}},
  dans(d,f){if(d<.004)return f();const t=setTimeout(()=>{this.min.delete(t);f()},d*1000);this.min.add(t)},
  stop(o){if(this.on.get(o.midi)!==o)return;this.on.delete(o.midi);this.dit(128|o.c,o.midi,0)},
  joue(p,v,d,dur,h){const o={midi:p},vel=cl(Math.round(v*(prefs.vol/80)**.7),1,127);if(prefs.vol<1)return o;
    this.dans(d,()=>{const x=this.on.get(p);if(x)this.stop(x);this.on.set(p,o);this.env[p]=heure();o.c=voyants.ouvert||prefs.voyants==='non'||h===2&&voyants.quatre()?2:0;this.dit(144|o.c,p,vel)});
    if(dur!==undefined)this.dans(d+Math.max(.05,dur),()=>this.stop(o));return o},
  tais(){this.min.forEach(clearTimeout);this.min.clear();for(const o of[...this.on.values()])this.stop(o)}};
/* Voyants au-dessus des touches (Yamaha P-S500, CSP) : le canal 1 allume sans faire de son, le canal 3 joue
   l'accompagnement sans allumer. Message « MIDI Key LED Mode » de Yamaha : F0 43 73 01 11 0n 47 dd F7,
   dd = 0 son seul, 1 voyant seul, 2 voyant et son. Vélocité 2 : allumé, et presque muet si le message est ignoré. */
const voyants={ouvert:false,c3:false,on:new Map(),noir:new Map(),niv:new Map(),att:null,deb:0,
  /* Stream Lights, un voyant à la fois. Message de Smart Pianist relevé sur un CSP-170 (sandsoftwaresound.net),
     rangées trouvées et vérifiées avec Jonathan sur un P-S500 le 31/12/2026 :
     F0 43 73 01 52 25 26 | 00 00 | 05 02 00 01 | note | 01 rangée | 00 01 | 1 allumé, 0 éteint | F7
     rangée 3 = tout en haut (loin), 0 = contre la touche (à jouer). */
  rangee(p,l,on){try{sortie.port.send([240,67,115,1,82,37,38,0,0,5,2,0,1,p,1,l,0,1,on?1:0,247])}catch(e){}},
  quatre(){return prefs.voyants==='quatre'},
  /* rangée à allumer pour chaque touche qui arrive ; la note en cours garde son voyant habituel */
  annonce(){const N=new Map();if(!S||!playing||!sortie.port||!this.quatre())return N;const t=now(),T=(prefs.cascade||2.4)*speed,rang=d=>d<T/3?1:d<2*T/3?2:3;
    if(mode==='P'){for(let i=gi;i<gates.length;i++){const g=gates[i],d=g.t-t;if(d>T)break;if(i===gi&&(wait||d<.12)){for(const p of g.need.keys())if(!g.hit.has(p))N.set(p,-1);continue}
        for(const p of g.need.keys())if(!g.hit.has(p)&&!N.has(p))N.set(p,rang(d))}
      for(const[p,l]of N)if(l<0)N.delete(p);return N}
    let i=si;while(i>0&&S.notes[i-1].t>t)i--;
    for(;i<S.notes.length;i++){const n=S.notes[i],d=n.t-t;if(d>T)break;if(n.h===2||muet(n))continue;const p=cl(n.p+prefs.transp,21,108);if(!N.has(p)&&sortie.on.get(p)?.c!==0)N.set(p,rang(d))}
    if(!sortie.actif())for(let k=si-1;k>=0&&k>si-60;k--){const n=S.notes[k];if(n.h<2&&!muet(n)&&n.t<=t&&n.t+n.d*.9>t)N.set(cl(n.p+prefs.transp,21,108),0)} // son sur la tablette : le piano montre aussi la note en cours
    return N},
  regle(c,m){try{sortie.port.send([240,67,115,1,17,c,71,m,247])}catch(e){}},
  allume(p,g){this.on.set(p,g);sortie.dit(144,p,2)},eteint(p){this.on.delete(p);sortie.dit(128,p,0)},
  ouvre(){this.ouvert=true;this.regle(0,1)},
  ferme(){if(!this.ouvert)return;for(const p of[...this.on.keys()])this.eteint(p);this.regle(0,2);this.ouvert=false},
  /* « deux » : en cours fixe, suite clignotante ; « inv » : l'inverse ; « un » : la note en cours, fixe ; « quatre » : la note en cours, clignotante */
  voulus(){const W=new Map(),suite=prefs.voyants==='deux'||prefs.voyants==='inv',inv=prefs.voyants==='inv';if(!S||!playing||mode!=='P')return W;const t=now(),av=1.6*Math.max(.5,speed),bat=heure()%.32<.16;
    if(this.quatre()){const g=gates[gi];if(g&&(wait||g.t-t<.12)){if(this.att!==g){this.att=g;this.deb=heure()}} else this.att=null} // en cascade : la note arrivée clignote jusqu'à l'appui, en commençant allumée
    const cli=(heure()-this.deb)%.4<.22;
    for(const i of suite?[gi+1,gi]:[gi]){const g=gates[i];if(!g)continue;const la=i===gi&&(wait||g.t-t<.12);
      if(la||(suite&&g.t-t<av+(i>gi?.4:0)))for(const p of g.need.keys())if(!g.hit.has(p))W.set(p,{g,on:this.quatre()?cli:la!==inv||bat});else if(i===gi)W.delete(p)}
    return W},
  maj(){if(this.essai)return;if(!sortie.port){this.ouvert=this.c3=false;this.on.clear();this.niv.clear();return}
    if(!this.c3){this.regle(2,0);this.c3=true} // canal 3 : du son sans voyant (accompagnement)
    if(prefs.voyants!=='non'&&playing&&mode==='P'&&S){if(!this.ouvert)this.ouvre();const W=this.voulus(),h=heure();
      for(const[p,g]of[...this.on]){const w=W.get(p);if(!w||!w.on||w.g!==g){this.eteint(p);if(w&&w.g!==g)this.noir.set(p,h+.09)}}
      for(const[p,w]of W)if(w.on&&!this.on.has(p)&&!(this.noir.get(p)>h))this.allume(p,w.g)}
    else this.ferme();
    const N=this.annonce();for(const[p,l]of[...this.niv])if(N.get(p)!==l){this.rangee(p,l,0);this.niv.delete(p)}
    for(const[p,l]of N)if(!this.niv.has(p)){this.rangee(p,l,1);this.niv.set(p,l)}},
  range(){for(const[p,l]of this.niv)this.rangee(p,l,0);this.niv.clear()},
  /* une gamme de do descend en cascade sur les touches 08 à 15 */
  tester(e){if(!sortie.port){e.textContent='Aucun piano relié en USB';return}if(this.essai)return;this.ferme();this.range();this.essai=true;e.textContent='Regarde les touches 08 à 15…';
    const K=[60,62,64,65,67,69,71,72],h0=heure(),c=setInterval(()=>{const h=heure()-h0;K.forEach((p,i)=>{const d=i*.4+1.8-h,l=d>1.8||d<-.4?null:d<0?0:d<.6?1:d<1.2?2:3,a=this.niv.get(p);if(a===(l??undefined))return;if(a!==undefined){this.rangee(p,a,0);this.niv.delete(p)}if(l!==null){this.rangee(p,l,1);this.niv.set(p,l)}});
      if(h>5.4){clearInterval(c);this.range();this.essai=false;e.textContent='Tester les voyants'}},25)}};
addEventListener('pagehide',()=>{if(sortie.port){voyants.ferme();voyants.range()}});
/* joue une note dans d secondes, sur le piano relié ou sur cet appareil */
function note(p,v,d,dur,h){if(sortie.actif())return sortie.joue(p,v,d,dur,h);if(fige())return null;return sonne(p,v,versSon(d),dur)}
function fin_note(o){if(o.midi)sortie.stop(o);else lache(o,0)}
function silence(){sortie.tais();for(const o of voices)couper(o)}
function clic(when,fort){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=fort?1560:1040;g.gain.setValueAtTime(fort?.28:.16,when);g.gain.exponentialRampToValueAtTime(.001,when+.06);o.connect(g);g.connect(ac.destination);o.start(when);o.stop(when+.07)}

/* ───────── Clavier : géométrie et dessin ───────── */
const NOIR=[0,1,0,1,0,0,1,0,1,0,1,0],WI=[0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6];
const wpos=p=>Math.floor(p/12)*7+WI[p%12];            // position en touches blanches
const DEC=[0,-.09,0,.09,0,0,-.12,0,0,0,.12,0];
const FR=['Do','Do♯','Ré','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'],EN=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const nom=p=>(prefs.noms==='en'?EN:FR)[p%12];
// Numéros des étiquettes : do central = 08, une unité par touche blanche dans les deux sens
const numero=p=>{const n=Math.floor(wpos(p))-27;return(n>=0?String(n).padStart(2,'0'):'−'+-n)+(NOIR[p%12]?'♯':'')};
const dit=p=>nom(p)+(prefs.num?' '+numero(p):'');
const COL=[['#f2b632','#c98c12'],['#6fc7bd','#3f9b91'],['#d9b3b4','#b48588']];
const snapW=p=>{while(NOIR[p%12])p--;return p};
function etendue(notes,tr=0){let lo=127,hi=0;for(const n of notes){lo=Math.min(lo,n.p+tr);hi=Math.max(hi,n.p+tr)}
  if(lo>hi){lo=48;hi=83}lo-=1;hi+=1;
  while(hi-lo<24){if(lo>36)lo--;else hi++;if(hi<96)hi++}
  lo=cl(lo,21,108);hi=cl(hi,21,108);while(NOIR[lo%12])lo--;while(NOIR[hi%12])hi++;return[lo,hi]}
function taille(cv){const r=cv.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*dp),H=Math.round(r.height*dp);
  if(W&&H&&(cv.width!==W||cv.height!==H)){cv.width=W;cv.height=H}return[r.width,r.height,dp]}
function rr(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h)}
/* v : {off,nb} = première touche blanche visible et nombre de touches blanches */
function dessine(cv,S,pos,o){
  const[W,H,dp]=taille(cv);if(!W||!H)return null;const c=cv.getContext('2d');c.setTransform(dp,0,0,dp,0,0);
  const w=W/o.nb,kh=Math.min(H*.36,Math.max(74,Math.min(w*5.4,H*.3))),ky=H-kh-(o.mains?Math.min(H*(H<330?.3:.21),kh*.86):0),bw=w*.6,bh=kh*.62;
  const X=p=>(wpos(p)-o.off)*w,rect=p=>NOIR[p%12]?[X(p)+w/2-bw/2+DEC[p%12]*w,bw]:[X(p),w];
  const pps=(ky)/o.haut,p0=Math.max(0,Math.floor(o.off/7)*12-12),p1=Math.min(127,p0+Math.ceil(o.nb/7+3)*12);
  c.fillStyle='#3b0a18';c.fillRect(0,0,W,ky);
  c.fillStyle='#330714';for(let p=p0;p<=p1;p++)if(NOIR[p%12]){const[x,b]=rect(p);c.fillRect(x,0,b,ky)}
  c.fillStyle='#5a1b2d';for(let p=p0;p<=p1;p++)if(p%12===0)c.fillRect(X(p)-.5,0,1,ky);
  // barres de mesure
  if(S.beats){let i=bs(S.beats,pos-.01);c.fillStyle='#7a3245';for(;i<S.beats.length;i++){const b=S.beats[i];if(b.t>pos+o.haut)break;if(b.bar)c.fillRect(0,ky-(b.t-pos)*pps-1,W,1.5)}}
  // notes
  const on={};let i=bs(S.notes,pos-S.maxd-.01);
  const vis=[];for(;i<S.notes.length;i++){const n=S.notes[i];if(n.t>pos+o.haut)break;if(n.t+n.d<pos)continue;vis.push(n)}
  c.save();c.beginPath();c.rect(0,0,W,ky);c.clip();
  for(const pass of[2,1,0])for(const n of vis){if(n.h!==pass)continue;const p=n.p+o.tr;const[x,b]=rect(p),y1=ky-(n.t-pos)*pps,h=Math.max(6,n.d*pps-2);
    const act=n.t<=pos&&n.t+n.d*.97>pos,dim=n.h===2||(o.dim&&o.dim(n));
    if(act&&!(o.dim&&o.dim(n)&&n.h!==2))on[p]=n.h;
    c.globalAlpha=dim?.33:1;c.fillStyle=COL[n.h][NOIR[p%12]];rr(c,x+1,y1-h,b-2,h,Math.min(7,b/3));c.fill();
    if(act&&!dim){c.globalAlpha=.35;c.fillStyle='#fff';c.fill()}
    c.globalAlpha=1;
    if(!dim&&!o.sansNoms&&h>=14){const L=[];if(prefs.num&&b>=11)L.push(numero(p));if(prefs.noms!=='non'&&b>=15&&h>=L.length*15+16)L.push(nom(p));
      let y=Math.min(y1,ky)-5;c.fillStyle='#2a0c14';c.textAlign='center';
      for(const t of L){let f=cl(b*.42,10,15);c.font='700 '+f+'px Figtree,sans-serif';const m=c.measureText(t).width;if(m>b-3){f*=(b-3)/m;c.font='700 '+f+'px Figtree,sans-serif'}if(f>=7){c.fillText(t,x+b/2,y);y-=f+3}}}}
  c.restore();
  // clavier
  const press=o.press||{},want=o.want||null,pul=.55+.45*Math.sin(performance.now()/170);
  const col=p=>press[p]!==undefined?press[p]:on[p]!==undefined?COL[on[p]][0]:null;
  const k0=p=>p>=21&&p<=108,fn=cl(w*.4,9,14),fc=cl(w*.42,8.5,15),deux=!prefs.num||kh-bh-14>=fn+fc+2; // place pour nom et numéro sous les touches noires ?
  c.fillStyle='#180409';c.fillRect(0,ky,W,H-ky);
  for(let p=p0;p<=p1;p++)if(!NOIR[p%12]){const x=X(p);if(x>W||x+w<0)continue;const k=(p>=21&&p<=108)?col(p):null;
    c.fillStyle=k||(p>=21&&p<=108?'#fbf4e6':'#cbb9a4');rr(c,x+.6,ky+3,w-1.2,kh-6+(k?2:0),Math.min(5,w/4));c.fill();c.fillRect(x+.6,ky+3,w-1.2,6);
    if(!k){c.fillStyle='#e0cfb8';c.fillRect(x+1.5,ky+kh-9,w-3,5)}
    if(want&&want.has(p)&&!k){c.globalAlpha=pul;c.fillStyle=COL[want.get(p)][0];c.fillRect(x+.6,ky+kh*.5,w-1.2,kh*.5-4);c.globalAlpha=1}
    if(!o.sansNoms&&(deux||w<11)&&(w>=21&&prefs.noms!=='non'||p%12===0&&w>=9)){c.fillStyle=k||want?.has(p)?'#2a0c14':'#8a6a60';const s=p===60&&w>=30?nom(p)+' 4':nom(p);let f=cl(w*.4,9,14);c.font='600 '+f+'px Figtree,sans-serif';c.textAlign='center';if(c.measureText(s).width<=w)c.fillText(s,x+w/2,ky+kh-13)}
    if(prefs.num&&!o.sansNoms&&k0(p)&&w>=11){const t=numero(p);let f=cl(w*.42,8.5,15);c.font='700 '+f+'px Figtree,sans-serif';const m=c.measureText(t).width;if(m>w-2){f*=(w-2)/m;c.font='700 '+f+'px Figtree,sans-serif'}c.textAlign='center';c.fillStyle=k||want?.has(p)?'#2a0c14':p===60?'#b3203f':'#4a2a30';c.fillText(t,x+w/2,ky+kh-13-(deux&&w>=9?fn+3:0))}}
  for(let p=p0;p<=p1;p++)if(NOIR[p%12]&&p>=21&&p<=108){const[x,b]=rect(p),k=col(p);
    c.fillStyle='#180409';rr(c,x-1,ky,b+2,bh+2,3);c.fill();c.fillStyle=k||'#33141d';rr(c,x+1,ky,b-2,bh-(k?1:3),3);c.fill();
    if(want&&want.has(p)&&!k){c.globalAlpha=pul;c.fillStyle=COL[want.get(p)][1];rr(c,x+1,ky+bh*.35,b-2,bh*.65-3,3);c.fill();c.globalAlpha=1}}
  c.fillStyle='#b3203f';c.fillRect(0,ky-2,W,6); // feutre rouge
  if(o.mains)MAINS.dessiner(c,{S,t:pos,X:x=>(x-o.off)*w,rect,w,ky,kh,bh,H,W,dp,col:[COL[0][0],COL[1][0]],actives:o.mains});
  return{W,H,ky,kh,w,bh,bw,rect,pps}}
function bs(a,t){let i=0,j=a.length;while(i<j){const m=i+j>>1;a[m].t<t?i=m+1:j=m}return i}
const cadre=(lo,hi)=>({off:wpos(lo),nb:wpos(hi)-wpos(lo)+1});

/* ───────── Répertoire ───────── */
const LIB=window.PIANOLA_LIB.map(a=>({id:a[0],t:a[1],c:a[2],th:a[3],lv:a[4],d:a[5],op:a[6],lic:a[7],ed:a[8],vu:a[9]})),TH=window.PIANOLA_THEMES;
const byId=new Map(LIB.map(s=>[s.id,s]));let mine=[];
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').toLowerCase();
// thème « d:parent/Nom » = dossier créé par l'utilisateur, rangé dans un thème (ou à la racine si parent est vide)
const parent=x=>x.startsWith('d:')?x.slice(2,x.indexOf('/')):'',thDe=c=>c?[c,parent(c)].filter(Boolean):[];
const libelle=x=>x.startsWith('d:')?x.slice(x.indexOf('/')+1):TH[x]?.[0]||'',dossiers=()=>[...new Set(mine.flatMap(s=>s.th).filter(x=>x.startsWith('d:')))].sort((a,b)=>a.localeCompare(b,'fr',{numeric:true}));
const index=s=>s.k??=plain([s.t,s.c,s.op,s.vu,...(s.th||[]).map(libelle)].join(' '));
const LV=['','1 étoile','2 étoiles','3 étoiles','4 étoiles','5 étoiles'];
const etoiles=n=>`<span class="et" role="img" aria-label="Niveau ${n} sur 5">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></span>`;
const etat={th:'',q:'',n:40};
$('count').textContent=LIB.length+' ';
const rowHTML=s=>`<div class="row"><button class="go" data-id="${esc(s.id)}"><span class="im">${IMAGES.pour(s)}</span><b>${esc(s.t)}</b><span>${esc(s.c)}${s.vu?' · entendu dans '+esc(s.vu):s.op?' · '+esc(s.op):''}</span></button><div class="lv">${etoiles(s.lv)}<i>${mmss(s.d)}</i></div><button class="fav" data-f="${esc(s.id)}" aria-pressed="${favs.has(s.id)}" aria-label="Favori : ${esc(s.t)}">${favs.has(s.id)?'♥':'♡'}</button></div>`;
function themes(){
  const n={};[...mine,...LIB].forEach(s=>s.th.forEach(x=>n[x]=(n[x]||0)+1));
  const T=Object.entries(TH).filter(([k])=>n[k]).map(([k,v])=>[k,v[0],n[k],v[1],v[2]]);
  if(favs.size)T.unshift(['*fav','Mes favoris',favs.size,'#b3203f','#fff']);
  T.unshift(...dossiers().filter(k=>!parent(k)).map(k=>[k,libelle(k),n[k],'#7a3fa0','#fff']));
  if(mine.length)T.unshift(['*mine','Mes imports',mine.length,'#f2b632','#2a0c14']);
  document.querySelector('.themes').innerHTML=tuiles(T)}
const tuiles=T=>T.map(([k,l,c,b,f])=>`<button data-th="${esc(k)}" style="background:${b};color:${f}">${esc(l)}<small>${c} morceau${c>1?'x':''}</small></button>`).join('');
function liste(){
  const all=[...mine,...LIB],mots=plain(etat.q).split(/\s+/).filter(Boolean),libre=!etat.th&&!mots.length;
  let L=all.filter(s=>(etat.th==='*fav'?favs.has(s.id):etat.th==='*mine'?s.mine:!etat.th||(s.th||[]).includes(etat.th))&&mots.every(m=>index(s).includes(m)));
  const sous=mots.length||!etat.th?[]:dossiers().filter(k=>parent(k)===etat.th);if(sous.length)L=L.filter(s=>!sous.includes(s.th[0]));
  $('dos').hidden=!sous.length;$('dos').innerHTML=tuiles(sous.map(k=>[k,libelle(k),mine.filter(s=>s.th[0]===k).length,'#7a3fa0','#fff']));
  $('tothemes').textContent='‹ '+(parent(etat.th)?libelle(parent(etat.th)):'Tous les thèmes');
  if(libre&&!$('lv').value)L=L.filter(s=>(s.th||[]).includes('tubes'));
  if($('lv').value)L=L.filter(s=>s.lv==$('lv').value);
  const so=$('sort').value,co=(a,b)=>a.localeCompare(b,'fr',{numeric:true});
  if(so==='l')L.sort((a,b)=>a.lv-b.lv||a.d-b.d);if(so==='t')L.sort((a,b)=>co(a.t,b.t));if(so==='c')L.sort((a,b)=>co(a.c,b.c)||co(a.t,b.t));if(so==='d')L.sort((a,b)=>a.d-b.d);
  $('themes').hidden=!libre;$('recent').hidden=!libre||!recent.length;$('tothemes').hidden=libre;
  $('rt').textContent=mots.length?`${L.length} résultat${L.length>1?'s':''}`:etat.th?({'*fav':'Mes favoris','*mine':'Mes imports'}[etat.th]||libelle(etat.th)):$('lv').value?LV[$('lv').value]:'Pour commencer';
  const sc=[...mem.values()].filter(x=>!x.cat).length;$('outils').hidden=etat.th!=='*mine'||!mine.length;$('sauve').hidden=!!window.PIANOLA_APPLI;$('trie').hidden=!sc;$('trie').textContent='Ranger '+(sc>1?'les '+sc+' non classés':'le morceau non classé');
  $('list').innerHTML=L.slice(0,etat.n).map(rowHTML).join('')||'<p>Rien ici pour l’instant. Essaie un autre mot, ou cherche le fichier MIDI sur le web ci-dessous.</p>';
  $('more').hidden=L.length<=etat.n;
  $('recent').querySelector('.list').innerHTML=recent.map(i=>byId.get(i)).filter(Boolean).slice(0,3).map(rowHTML).join('');
  if(!$('recent').querySelector('.row'))$('recent').hidden=true;
  const q=etat.q.trim();$('links').innerHTML=[['BitMidi',q?'https://bitmidi.com/search?q='+encodeURIComponent(q):'https://bitmidi.com/'],['Mutopia',q?'https://www.mutopiaproject.org/cgibin/make-table.cgi?searchingfor='+encodeURIComponent(q):'https://www.mutopiaproject.org/'],['Google','https://www.google.com/search?q='+encodeURIComponent((q||'chanson')+' piano midi')]].map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n}${q?' : « '+esc(q.slice(0,24))+' »':''}</a>`).join('')}
const rafr=()=>{themes();liste()};
$('home').addEventListener('click',e=>{
  const g=e.target.closest('[data-id]'),f=e.target.closest('[data-f]'),t=e.target.closest('[data-th]');
  if(g)ouvrir(g.dataset.id);
  if(f){const i=f.dataset.f;favs.has(i)?favs.delete(i):favs.add(i);LS.set('favs',[...favs]);rafr()}
  if(t){etat.th=t.dataset.th;etat.n=40;liste();$('find').scrollIntoView()}});
$('tothemes').onclick=()=>{etat.th=parent(etat.th);etat.q=$('q').value='';etat.n=40;$('lv').value='';rafr();$('find').scrollIntoView()};
$('q').oninput=()=>{etat.q=$('q').value;etat.n=40;liste()};
$('lv').onchange=$('sort').onchange=()=>{etat.n=40;liste()};
$('more').onclick=()=>{etat.n+=80;liste()};

/* ───────── Imports (gardés dans ce navigateur) ───────── */
const CATS=[['','Mes imports seulement'],['film','Films'],['anime','Dessins animés'],['serie','Séries télé'],['jeu','Jeux vidéo'],['moderne','Styles modernes'],['enfants','Chansons d’enfance'],['noel','Noël et fêtes'],['baroque','Baroque'],['classique','Époque classique'],['romantique','Romantique'],['impression','Impressionnistes et modernes'],['jazz','Ragtime et blues']];
const mem=new Map();let dbp;
const db=()=>dbp??=new Promise((r,j)=>{try{const q=indexedDB.open('pianola',2);q.onupgradeneeded=()=>{for(const n of['midi','img'])if(!q.result.objectStoreNames.contains(n))q.result.createObjectStore(n,{keyPath:'id'})};q.onsuccess=()=>{q.result.onversionchange=()=>{q.result.close();dbp=null};r(q.result)};q.onerror=()=>j(q.error)}catch(e){j(e)}});
async function tx(mode,f,n='midi'){const d=await db();return new Promise((r,j)=>{const t=d.transaction(n,mode),q=f(t.objectStore(n));t.oncomplete=()=>r(q.result);t.onerror=()=>j(t.error)})}
const fiche=x=>({id:x.id,t:x.t,c:x.a||'Fichier importé',th:thDe(x.cat),lv:x.lv,d:x.d,mine:1});
const difficulte=S=>{if(!S.mains)MAINS.doigter(S);return NIVEAU.etoiles(S)};
function dire(t){$('msg').hidden=!t;$('msg').textContent=t||'';$('msg2').hidden=!t;$('msg2').textContent=t||''}
const b64=u=>{let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(t)};
let rang=0;
const nomDossier=(t,par)=>{t=String(t||'').replace(/\s+/g,' ').trim().slice(0,60);return t?'d:'+(CATS.some(x=>x[0]===par)?par:'')+'/'+t:''};
const bonneCat=c=>typeof c!=='string'?'':c.startsWith('d:')?nomDossier(libelle(c),parent(c)):CATS.some(x=>x[0]===c)?c:'';
const choixCats=()=>[...CATS,...dossiers().map(d=>[d,(parent(d)?libelle(parent(d))+' › ':'')+libelle(d)])];
/* mains choisies pour chaque piste d'un import, gardées avec lui */
const bonnesMains=m=>Array.isArray(m)&&m.length&&m.every(h=>Number.isInteger(h)&&h>=0&&h<5)?m:null;
function poser(tr,m){repartir(tr);if(m&&m.length===tr.length)tr.forEach((t,i)=>t.h=m[i])}
/* tout un import est enregistré d'un seul coup, avant d'annoncer qu'il est fini */
const attente=[];const garder=()=>{const L=attente.splice(0);return L.length?tx('readwrite',s=>{let q;for(const x of L)q=s.put(x);return q}):Promise.resolve()};
function ajouter(t,bytes,cat,fav,m0,a){ // renvoie la fiche, ou null si ce fichier est déjà là
  const u=new Uint8Array(bytes);for(const x of mem.values())if(x.t===t&&x.bytes.byteLength===u.length&&new Uint8Array(x.bytes).every((v,i)=>v===u[i])){if(cat&&!x.cat)classer([x.id],cat);if(m0&&!x.m){x.m=m0;tx('readwrite',s=>s.put(x)).catch(()=>{})}return null}
  const m=lireMidi(bytes);poser(m.tracks,m0);const S=assembler(m),x={id:'i'+Date.now().toString(36)+String(++rang).padStart(5,'0')+Math.random().toString(36).slice(2,5),t,bytes,lv:difficulte(S),d:S.dur,cat:cat||'',v:2};if(m0)x.m=m0;if(a)x.a=a;
  mem.set(x.id,x);attente.push(x);const k=fiche(x);mine.unshift(k);byId.set(k.id,k);if(fav){favs.add(k.id);LS.set('favs',[...favs])}return k}
function classer(ids,cat){for(const id of ids){const x=mem.get(id),k=byId.get(id);if(!x||!k)continue;x.cat=cat;k.th=thDe(cat);delete k.k;tx('readwrite',s=>s.put(x)).catch(()=>{})}}
async function importer(files){
  const neufs=[],bad=[],cats=new Set();let deja=0,restaure=0;
  for(const f of files){try{let bytes=await f.arrayBuffer();
      const t2=new Uint8Array(bytes,0,Math.min(2,bytes.byteLength)),gz=t2[0]===31&&t2[1]===139;
      if(gz||t2[0]===123){ // fichier Pianola : .pia (JSON compressé) ou ancienne sauvegarde .json
        if(gz)try{bytes=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}catch(e){throw Error('le fichier est abîmé ou incomplet.')}
        const o=JSON.parse(new TextDecoder().decode(bytes));if(o.pianola!==1||!Array.isArray(o.morceaux))throw Error('ce n’est pas un fichier Pianola.');
        for(const x of o.morceaux.slice().reverse())try{const c=bonneCat(x.cat);cats.add(c);ajouter(String(x.t).slice(0,200),Uint8Array.from(atob(x.b),c=>c.charCodeAt(0)).buffer,c,!!x.fav,bonnesMains(x.m),typeof x.a==='string'?x.a.slice(0,80):'')?restaure++:deja++}catch(e){bad.push(String(x.t))}
        for(const[k,u]of Object.entries(o.images||{}))if(k.startsWith('a:')&&bonneImage(u))mettre(k.slice(0,90),u);
        for(const y of Array.isArray(o.parMorceau)?o.parMorceau:[]){const x=y&&(byId.get(y.id)||mine.find(x=>x.t===y.t&&x.c===y.c));if(x&&bonneImage(y.u))mettre('m:'+x.id,y.u)}
        continue}
      const k=ajouter(f.name.replace(/(\.(midi?|kar|rmi))+$/i,'').replace(/_+/g,' ').trim()||'Sans titre',bytes);k?neufs.push(k.id):deja++}catch(e){bad.push(f.name+' : '+e.message)}}
  let plein=false;try{await garder()}catch(e){plein=true}
  rafr();const pl=(n,m)=>n+' morceau'+(n>1?'x':'')+' '+m+(n>1?'s':'');
  dire([restaure?pl(restaure,'restauré')+'.':'',deja?pl(deja,'déjà présent')+'.':'',bad.length?'Import impossible : '+bad.join(' ; '):'',plein?'Attention : cet appareil n’a pas pu les enregistrer, ils disparaîtront à la fermeture.':''].filter(Boolean).join(' '));
  if(neufs.length===1&&files.length===1)return ouvrir(neufs[0]);
  if(restaure||neufs.length||deja){const par=new Set([...cats].map(parent));etat.th=!neufs.length&&(cats.size===1&&[...cats][0]||par.size===1&&[...par][0])||'*mine';etat.q=$('q').value='';etat.n=40;liste();$('find').scrollIntoView()}
  if(neufs.length)ranger(neufs)}
/* choix du thème pour plusieurs morceaux à la fois */
function ranger(ids){$('sh').textContent='Ranger '+(ids.length>1?'ces '+ids.length+' morceaux':'ce morceau');
  $('sb').innerHTML='<p>Tu pourras changer le thème d’un morceau quand tu l’ouvres.</p><div class="cats">'+choixCats().map(([k,l])=>`<button class="btn${k?'':' alt'}" data-c="${esc(k)}">${k?esc(l):'Laisser dans Mes imports'}</button>`).join('')+'</div><h3>Nouveau dossier</h3><div class="nd"><input id="nd" maxlength="60" placeholder="Nom du dossier" aria-label="Nom du dossier"><select id="ndp" aria-label="Où placer le dossier">'+CATS.map(([k,l])=>`<option value="${k}">${k?'Dans '+l:'Dans les thèmes'}</option>`).join('')+'</select><button class="btn" id="ndok">Créer</button></div>';
  $('ndok').onclick=()=>{const c=nomDossier($('nd').value,$('ndp').value);if(!c)return $('nd').focus();classer(ids,c);fermeR();etat.th=c;rafr();$('find').scrollIntoView()};$('nd').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('ndok').click()};
  $('sheet').hidden=false;$('sx').focus();$('sb').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const c=b.dataset.c;classer(ids,c);fermeR();if(c)etat.th=c;rafr();$('find').scrollIntoView()})}
/* sauvegarde de tous les imports dans un fichier */
async function sauver(){const o={pianola:1,date:new Date().toISOString(),morceaux:[...mem.values()].map(x=>({t:x.t,cat:x.cat||'',fav:favs.has(x.id)?1:0,...(x.m&&{m:x.m}),...(x.a&&{a:x.a}),b:b64(new Uint8Array(x.bytes))})),images:Object.fromEntries([...imgs].filter(([k])=>k.startsWith('a:'))),parMorceau:[...imgs].filter(([k])=>k.startsWith('m:')).map(([k,u])=>{const x=byId.get(k.slice(2));return x&&{id:x.mine?'':x.id,t:x.t,c:x.c,u}}).filter(Boolean)};
  let f=new Blob([JSON.stringify(o)]);if(window.CompressionStream)f=await new Response(f.stream().pipeThrough(new CompressionStream('gzip'))).blob();
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([f],{type:'application/octet-stream'}));a.download='Pianola_mes_musiques.pia';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);dire('')}
$('sauve').onclick=sauver;$('trie').onclick=()=>ranger([...mem.values()].filter(x=>!x.cat).map(x=>x.id));
$('impp').onclick=$('imp').onclick=()=>{audio();$('file').click()};
$('file').onchange=()=>{const f=[...$('file').files];$('file').value='';if(f.length)importer(f)};
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files.length)importer([...e.dataTransfer.files])});
tx('readonly',s=>s.getAll()).then(a=>{a.reverse().forEach(x=>{mem.set(x.id,x);const k=fiche(x);if(!byId.has(k.id)){mine.push(k);byId.set(k.id,k)}});if(a.length)rafr();renoter(a.filter(x=>x.v!==2))}).catch(()=>{});
/* imports d'une ancienne version : niveau recalculé sur 5 étoiles, par petits groupes */
function renoter(L){if(!L.length)return rafr();const t=performance.now();while(L.length&&performance.now()-t<30){const x=L.pop();try{const m=lireMidi(x.bytes);poser(m.tracks,x.m);x.lv=difficulte(assembler(m))}catch(e){x.lv=cl(x.lv||1,1,5)}x.v=2;const k=byId.get(x.id);if(k)k.lv=x.lv;tx('readwrite',s=>s.put(x)).catch(()=>{})}setTimeout(()=>renoter(L),20)}
/* images choisies par la personne : 160 px, gardées sur l'appareil */
const imgs=new Map();
function mettre(id,u){if(u){imgs.set(id,u);IMAGES.perso.set(id,u);tx('readwrite',s=>s.put({id,u}),'img').catch(()=>{})}else{imgs.delete(id);IMAGES.perso.delete(id);tx('readwrite',s=>s.delete(id),'img').catch(()=>{})}}
tx('readonly',s=>s.getAll(),'img').then(a=>{for(const x of a){imgs.set(x.id,x.u);IMAGES.perso.set(x.id,x.u)}if(a.length)rafr()}).catch(()=>{});
const bonneImage=u=>typeof u==='string'&&u.length<9e4&&/^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(u);
async function reduire(f){const u=URL.createObjectURL(f);try{const i=new Image;i.src=u;await i.decode();const c=document.createElement('canvas'),n=Math.min(i.naturalWidth,i.naturalHeight);c.width=c.height=160;c.getContext('2d').drawImage(i,(i.naturalWidth-n)/2,(i.naturalHeight-n)*.3,n,n,0,0,160,160);return c.toDataURL('image/jpeg',.82)}finally{URL.revokeObjectURL(u)}}
function vignette(){$('cimg').innerHTML=IMAGES.pour(cur);$('cniv').innerHTML=etoiles(cur.lv);$('cnom').textContent=cur.t}
function feuilleImage(){const a=cur.c&&cur.c!=='Fichier importé'&&cur.c!=='Traditionnel'&&cur.c!=='Anonyme',ka=IMAGES.cle(cur),km='m:'+cur.id,q=encodeURIComponent((cur.c==='Fichier importé'?'':cur.c+' ')+cur.t);
  $('sh').textContent='Image du morceau';$('sb').innerHTML=`<div class="gimg">${IMAGES.pour(cur)}</div><p>Choisis une photo ou une capture enregistrée sur cet appareil. Elle reste ici, elle n’est envoyée nulle part.</p>`+
    (a?`<label class="opt"><span>Utiliser l’image pour</span><select id="ipour"><option value="m">ce morceau</option><option value="a">tous les morceaux de ${esc(cur.c)}</option></select></label>`:'')+
    `<button class="btn" id="ich">Choisir une image</button> <a class="btn alt" href="https://www.google.com/search?tbm=isch&q=${q}" target="_blank" rel="noopener">En chercher une</a>`+(imgs.has(km)||a&&imgs.has(ka)?' <button class="btn alt" id="iann">Remettre l’image d’origine</button>':'')+'<p id="imsg" role="status"></p>';
  $('sheet').hidden=false;$('sx').focus();$('ich').onclick=()=>$('fimg').click();
  $('fimg').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const u=await reduire(f);if($('ipour')?.value==='a'){mettre(km,null);mettre(ka,u)}else mettre(km,u);vignette();fermeR();rafr()}catch(e){$('imsg').textContent='Cette image n’a pas pu être lue. Essaie avec une photo JPEG ou PNG.'}};
  if($('iann'))$('iann').onclick=()=>{mettre(km,null);if(a)mettre(ka,null);vignette();fermeR();rafr()}}
try{navigator.storage?.persist?.()}catch(e){}

async function charge(id){
  if(mem.has(id))return lireMidi(mem.get(id).bytes);
  for(let i=0;!window.PIANOLA_DATA&&i<900;i++)await new Promise(r=>setTimeout(r,100));
  const b=Uint8Array.from(atob(window.PIANOLA_DATA[id]),c=>c.charCodeAt(0));
  const s=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'));
  return lireMidi(await new Response(s).arrayBuffer())}

/* ───────── Lecteur ───────── */
let S=null,M=null,cur=null,playing=false,pos=0,anc=null,si=0,bi=0,speed=1,mode='E',mains=[true,true],loop=null,vue={off:0,nb:20},cible=null,geo=null;
let gates=[],gi=0,wait=false,score={ok:0,ko:0},press={},live={},jeton=0;
const P=t=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${t}"/></svg>`;
const now=()=>playing&&!wait&&anc?anc.p+(heure()-anc.c)*speed:pos;
const moi=n=>mode==='P'&&n.h<2&&mains[n.h];             // note à jouer par l'élève
const muet=n=>mode==='E'&&n.h<2&&!mains[n.h];           // main coupée en écoute
function ui(){
  $('play').innerHTML=playing?P('M6 4h4v16H6zM14 4h4v16h-4z'):P('M7 4l13 8-13 8z');$('play').setAttribute('aria-label',playing?'Pause':'Lecture');
  $('sp').textContent=Math.round(speed*100)+' %';$('mE').setAttribute('aria-pressed',mode==='E');$('mP').setAttribute('aria-pressed',mode==='P');
  $('hr').setAttribute('aria-pressed',mains[0]);$('hl').setAttribute('aria-pressed',mains[1]);
  $('hm').setAttribute('aria-pressed',!!prefs.mains);$('loop').setAttribute('aria-pressed',!!loop);$('loopz').hidden=!loop;
  if(loop&&S){const b=loop.b??S.dur;$('loopz').style.left=loop.a/S.dur*100+'%';$('loopz').style.width=(b-loop.a)/S.dur*100+'%'}}
let tipT;function tip(t,ms=3200){clearTimeout(tipT);$('tip').hidden=!t;$('tip').textContent=t||'';if(t&&ms)tipT=setTimeout(()=>$('tip').hidden=true,ms)}
function portes(){gates=[];if(mode==='P')for(const n of S.notes){if(!moi(n))continue;const g=gates[gates.length-1];if(g&&n.t-g.t<.045)g.need.set(n.p+prefs.transp,n.h);else gates.push({t:n.t,need:new Map([[n.p+prefs.transp,n.h]]),hit:new Set()})}caler()}
function caler(){si=bs(S.notes,pos-.001);bi=bs(S.beats,pos-.001);gi=gates.findIndex(g=>g.t>=pos-.001);if(gi<0)gi=gates.length;for(let i=gi;i<gates.length;i++)gates[i].hit.clear();wait=false;anc={c:heure(),p:pos}}
function aller(t){pos=cl(t,-1.2,S.dur);silence();caler()}
function pause(){if(!playing)return;pos=now();playing=false;wait=false;silence();ui()}
async function jouer(){
  if(!S)return;const j=++jeton;$('end').hidden=true;audio();if(!ready){tip('Chargement du piano…',0);await loading;if(j!==jeton)return;tip('')}
  if(pos>=S.dur-.05){pos=loop?loop.a:-1;score={ok:0,ko:0}}
  if(pos<=.01){pos=-1}
  playing=true;caler();ui();
  if(mode==='P')tip(piano.n||micro.on?'Joue sur ton piano : la musique t’attend.':'Joue les touches qui clignotent : la musique t’attend.',4200)}
let dernier=0;
function tick(){
  const h0=heure(),trou=h0-dernier;dernier=h0;surveille();if(trou>1.5&&anc)anc.c+=trou; // appareil en veille : la musique attend
  avance();voyants.maj()}
function avance(){
  if(!playing||!S)return;let t=now();
  if(loop&&loop.b&&t>=loop.b){pos=loop.a;silence();caler();t=pos}
  while(mode==='P'&&gi<gates.length){const g=gates[gi];
    if(t<g.t-.002)break;
    if(g.hit.size>=g.need.size){gi++;if(wait){wait=false;pos=g.t;anc={c:heure(),p:pos};t=pos}continue}
    if(!wait){pos=g.t;wait=true}t=g.t;break}
  const lim=mode==='P'&&gi<gates.length?gates[gi].t-1e-4:1e9,h=Math.min(t+.12*speed,lim,loop?.b??1e9),dans=x=>Math.max(0,x-t)/speed;
  while(si<S.notes.length&&S.notes[si].t<=h){const n=S.notes[si++];if(!moi(n)&&!muet(n))note(cl(n.p+prefs.transp,21,108),n.h===2?n.v*.75:n.v,dans(n.t),n.sd/speed,n.h)}
  while(bi<S.beats.length&&S.beats[bi].t<=h){const b=S.beats[bi++];if(prefs.metro&&!fige())clic(versSon(dans(b.t)),b.bar)}
  if(t>=S.dur+.25){playing=false;pos=S.dur;ui();if(loop){aller(loop.a);jouer()}else fin()}}
setInterval(tick,25);
function fin(){const P=mode==='P'&&score.ok;$('end').hidden=false;$('eh').textContent=P?'Bravo !':'Terminé';
  const pc=Math.round(score.ok/Math.max(1,score.ok+score.ko)*100);$('es').textContent=P?pc+' %':'';$('ep').textContent=P?`${score.ok} bonnes notes, ${score.ko} à côté, à ${Math.round(speed*100)} % de la vitesse.`:'À toi : passe en mode Pratique et commence par la main droite.'}

/* notes jouées par l'élève : écran, ordinateur ou piano */
function appuie(p,v,src){
  if(live[p])return;if(src!=='usb'||prefs.echo){audio();if(ready)live[p]=note(p,v,0)||true;else live[p]=true}else live[p]=true;
  let c='#fff1c4';
  if(S&&playing&&mode==='P'&&!$('player').hidden){const t=now();let done=false,h;
    for(let i=gi;i<gates.length&&gates[i].t-t<(i===gi?1.3:.4)*Math.max(.5,speed);i++){const g=gates[i];if(g.need.has(p)&&!g.hit.has(p)){g.hit.add(p);h=g.need.get(p);done=true;break}if(g.hit.size<g.need.size)break}
    if(done){score.ok++;c=COL[h][0]}else{score.ko++;c='#e2465f'}tick()}
  press[p]=c}
function relache(p){const o=live[p];delete live[p];delete press[p];if(o&&o!==true)fin_note(o)}
const cv=$('stage'),doigts=new Map();
const touche=(x,y)=>{if(!geo||y<geo.ky-4)return null;const wx=x/geo.w+vue.off;if(y<geo.ky+geo.bh)for(let p=21;p<=108;p++)if(NOIR[p%12]){const[a,b]=geo.rect(p);if(x>=a&&x<=a+b)return p}
  const k=Math.floor(wx),p=Math.floor(k/7)*12+[0,2,4,5,7,9,11][((k%7)+7)%7];return p>=21&&p<=108?p:null};
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,p=touche(x,y);try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(p!==null){doigts.set(e.pointerId,{p});appuie(p,92)}else doigts.set(e.pointerId,{y,y0:y,t0:now(),pl:playing})});
cv.addEventListener('pointermove',e=>{const f=doigts.get(e.pointerId);if(!f)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(f.p!==undefined){const p=touche(x,y);if(p!==f.p){if(f.p!==null)relache(f.p);f.p=p;if(p!==null)appuie(p,84)}}
  else if(f.mv||Math.abs(y-f.y0)>8){if(!f.mv){f.mv=true;pause()}aller(Math.max(0,f.t0+(y-f.y0)/geo.pps))}});
const leve=e=>{const f=doigts.get(e.pointerId);if(!f)return;doigts.delete(e.pointerId);if(f.p!==undefined){if(f.p!==null)relache(f.p)}else if(f.mv){if(f.pl)jouer()}else if(e.type==='pointerup')playing?pause():jouer()};
cv.addEventListener('pointerup',leve);cv.addEventListener('pointercancel',leve);
const KB={KeyA:60,KeyW:61,KeyS:62,KeyE:63,KeyD:64,KeyF:65,KeyT:66,KeyG:67,KeyY:68,KeyH:69,KeyU:70,KeyJ:71,KeyK:72,KeyO:73,KeyL:74,KeyP:75,Semicolon:76};
addEventListener('keydown',e=>{if(!$('sheet').hidden){if(e.key==='Escape')fermeR();return}if($('player').hidden||e.ctrlKey||e.metaKey||e.altKey)return;
  if(!$('choix').hidden){if(e.code==='Space'){e.preventDefault();lancer('P')}else if(e.key==='Escape')quitter();return}
  if(e.code in KB){if(!e.repeat)appuie(KB[e.code],90)}
  else if(e.code==='Space'){e.preventDefault();if(!e.repeat)playing?pause():jouer()}
  else if(e.key==='Escape')quitter();
  else if(e.target!==$('seek')&&e.code==='ArrowLeft')saute(-1);else if(e.target!==$('seek')&&e.code==='ArrowRight')saute(1)});
addEventListener('keyup',e=>{if(e.code in KB)relache(KB[e.code])});
function saute(d){const B=S.beats.filter(b=>b.bar),t=now();let x=d>0?B.find(b=>b.t>t+.05):[...B].reverse().find(b=>b.t<t-.4);aller(x?x.t:0)}

function cadrer(now0){
  const[W]=taille(cv),pos88=[wpos(21),wpos(108)+1];let nb,off;
  if(prefs.vue==='88')cible=cadre(21,108);
  else if(prefs.vue==='gros'){nb=Math.max(12,Math.round(W/44));const t=now();let a=0,k=0;for(let i=bs(S.notes,t-.2);i<S.notes.length&&S.notes[i].t<t+2.5;i++){const n=S.notes[i];if(n.h<2&&mains[n.h]){a+=wpos(n.p+prefs.transp);k++}}
    if(k||!cible||cible.nb!==nb){off=cl((k?a/k:35)-nb/2+.5,pos88[0],pos88[1]-nb);if(!cible||cible.nb!==nb||Math.abs(off-cible.off)>nb*.18)cible={off:Math.round(off),nb}}}
  else{const tout=cadre(...S.et);
    if(W/tout.nb>=14)cible=W/tout.nb>60?{off:tout.off-(W/60-tout.nb)/2,nb:W/60}:tout;
    else{ // écran étroit : cadre le passage en cours pour garder des touches lisibles
      const t=now();let lo=999,hi=-1;for(let i=bs(S.notes,t-S.maxd);i<S.notes.length&&S.notes[i].t<t+prefs.haut+2.5;i++){const n=S.notes[i];if(n.t+n.d<t)continue;const w=Math.floor(wpos(n.p+prefs.transp));lo=Math.min(lo,w);hi=Math.max(hi,w+1)}
      if(hi>0){nb=cl(hi-lo+2,W/26,52);if(!cible||lo<cible.off||hi>cible.off+cible.nb||nb<cible.nb*.68){nb=Math.min(52,nb+1);cible={off:cl((lo+hi)/2-nb/2,pos88[0],pos88[1]-nb),nb}}}else if(!cible)cible=tout}}
  if(now0)vue={...cible};else{vue.off+=(cible.off-vue.off)*.09;vue.nb+=(cible.nb-vue.nb)*.09}}
let demo=null,dt0=0;
function frame(){requestAnimationFrame(frame);
  if(!$('player').hidden&&S){const t=now();cadrer();
    const want=mode==='P'&&playing&&gi<gates.length&&(wait||gates[gi].t-t<.05)?new Map([...gates[gi].need].filter(([p])=>!gates[gi].hit.has(p))):null;
    geo=dessine(cv,S,t,{...vue,tr:prefs.transp,haut:prefs.haut,press,want,dim:n=>n.h<2&&!mains[n.h],mains:prefs.mains&&mains});
    if(document.activeElement!==$('seek')||playing)$('seek').value=cl(t/S.dur,0,1)*1000;$('t0').textContent=mmss(cl(t,0,S.dur));
  }else if(demo&&$('demo').getBoundingClientRect().bottom>0){const still=matchMedia('(prefers-reduced-motion:reduce)').matches;const t=still?6:((performance.now()-dt0)/1000)%Math.min(demo.dur,60);
    const W=$('demo').clientWidth;let lo=demo.et[0],hi=demo.et[1];dessine($('demo'),demo,t,{...cadre(lo,hi),tr:0,haut:3,sansNoms:true})}}

async function ouvrir(id){
  audio();const f=byId.get(id);if(!f)return;const j=++jeton;cur=f;playing=false;silence();S=null;
  $('player').hidden=false;document.body.style.overflow='hidden';$('pt').textContent=f.t;$('end').hidden=true;$('choix').hidden=true;tip('Ouverture…',0);
  if(location.hash!=='#jouer')try{history.pushState(null,'','#jouer')}catch(e){location.hash='jouer'}
  try{M=await charge(id);if(j!==jeton)return;poser(M.tracks,mem.get(id)?.m);prepare();versions()}catch(e){if(j===jeton)tip('Ce morceau n’a pas pu s’ouvrir. '+(e.message||''),0);console.error(e);return}
  speed=1;loop=null;mains=[true,true];pos=0;score={ok:0,ko:0};cible=null;$('t1').textContent=mmss(S.dur);portes();cadrer(true);ui();tip('');
  if(window.__ra)window.__ra.chanson?.();
  recent=[id,...recent.filter(x=>x!==id)].slice(0,12);LS.set('recent',recent);choix()}
/* Écran de départ : écouter ou jouer. On voit ici si le piano est bien entendu. */
const listeCats=()=>{$('ccat').innerHTML=[...choixCats(),['+','Nouveau dossier…']].map(([k,l])=>`<option value="${esc(k)}">${esc(l)}</option>`).join('');$('ccat').value=cur.th[0]||''};
$('ccat').onchange=e=>{const v=e.target.value;if(v==='+'){const id=cur.id;quitter();return ranger([id])}classer([cur.id],v)};
$('cimg').onclick=$('cimgb').onclick=()=>feuilleImage();
/* versions plus faciles : le choix est gardé pour chaque morceau */
const vers=LS.get('versions',{}),version=()=>vers[cur?.id]||0;let infos=null;
function versions(){const s0=assembler(M);if(!S.mains)MAINS.doigter(S);infos=[0,1,2].map(v=>{const s=v===version()?S:VERSIONS.faire(s0,v);return{s,n:VERSIONS.compte(s),lv:0}});
  for(const[v,i]of infos.entries()){i.meme=v&&i.n>=infos[v-1].n*.97;i.lv=Math.min(v?infos[v-1].lv:5,i.s===S||!i.meme?difficulte(i.s):5);delete i.s}afficheV()}
function afficheV(){const v=version();$('pc').textContent=[v?VERSIONS.NOMS[v]:'',cur.c,cur.op].filter(Boolean).join(' · ');
  $('cver').innerHTML=infos?infos.map((x,i)=>`<button data-v="${i}" aria-pressed="${i===v}"${x.meme&&i!==v?' disabled':''}><b>${VERSIONS.NOMS[i]}</b><span>${x.meme?(i===1?'Comme la normale':'Comme la facile'):x.n+' notes'}</span>${etoiles(x.lv)}</button>`).join(''):''}
function changeV(v){if(!S||!M||v===version())return;v?vers[cur.id]=v:delete vers[cur.id];LS.set('versions',vers);pos=now();silence();prepare();portes();score={ok:0,ko:0};afficheV();ui()}
$('cver').onclick=e=>{const b=e.target.closest('[data-v]');if(b)changeV(+b.dataset.v)};
function choix(){vignette();etatPiano();$('crange').hidden=!cur.mine;if(cur.mine)listeCats();$('choix').hidden=false}
function etatPiano(){const e=$('cps');if(!e)return;const ok=piano.n||micro.on,ios=IOS&&!USB();e.textContent=piano.n?'Piano relié : '+piano.nomsI.join(', ')+(piano.vu?'. Note reçue : '+dit(piano.vu)+' ✓':'. Joue une note pour vérifier.'):micro.on?(micro.vu?'Micro actif, je t’entends ✓':'Micro actif. Joue une note pour vérifier.'):ios?'Sur iPhone, une page web ne voit pas le piano branché en USB. Active le micro : Pianola écoutera tes notes.':'Aucun piano relié : tu peux jouer sur l’écran, ou relier ton piano.';$('cusb').hidden=!!ok||(IOS&&!USB());$('cmic').hidden=!!ok}
function lancer(m){$('choix').hidden=true;if(mode!==m){mode=m;portes()}score={ok:0,ko:0};pos=0;ui();jouer()}
$('cE').onclick=()=>lancer('E');$('cP').onclick=()=>lancer('P');
$('cusb').onclick=async()=>{audio();await piano.connecte()};$('cmic').onclick=()=>micro.demarre();
function prepare(){S=VERSIONS.faire(assembler(M),version());S.et=etendue(S.notes,prefs.transp);MAINS.doigter(S,prefs.transp)}
function quitter(){jeton++;pause();silence();$('player').hidden=true;$('sheet').hidden=true;document.body.style.overflow='';S=null;if(location.hash==='#jouer')try{history.replaceState(null,'','#')}catch(e){}rafr()}
addEventListener('popstate',()=>{if(location.hash!=='#jouer'&&!$('player').hidden)quitter()});
if(location.hash==='#jouer')try{history.replaceState(null,'','#')}catch(e){}
$('close').onclick=$('leave').onclick=quitter;
$('play').onclick=()=>playing?pause():jouer();$('again').onclick=()=>{aller(0);score={ok:0,ko:0};jouer()};
$('rew').onclick=()=>{aller(loop?loop.a:0);score={ok:0,ko:0}};
const vit=d=>{const p=now();speed=cl(Math.round((speed+d)*20)/20,.2,2);if(!wait)pos=p;silence();const w=wait,g=gi,hs=w?new Set(gates[gi].hit):null;caler();if(w){gi=g;gates[g].hit=hs}ui()};
$('sm').onclick=()=>S&&vit(speed>1?-.1:-.1);$('spl').onclick=()=>S&&vit(.1);
const mod=m=>{if(!S||mode===m)return;pos=now();mode=m;if(m==='P'){score={ok:0,ko:0};if(!mains[0]&&!mains[1])mains=[true,true]}silence();portes();ui();tip(m==='P'?'Les mains allumées sont les tiennes, l’autre est jouée pour toi.':'Écoute : éteins une main pour la couper.',4200)};
$('mE').onclick=()=>{suivre.non=true;mod('E')};$('mP').onclick=()=>mod('P');
const main=h=>{if(!S)return;pos=now();mains[h]=!mains[h];if(mode==='P'&&!mains[0]&&!mains[1])mains[1-h]=true;silence();portes();ui()};
$('hr').onclick=()=>main(0);$('hl').onclick=()=>main(1);
$('seek').oninput=()=>{if(S)aller($('seek').value/1000*S.dur)};
$('hm').onclick=()=>{prefs.mains=!prefs.mains;LS.set('prefs',prefs);ui();tip(prefs.mains?'Mains affichées. Les chiffres sont les doigts : 1 pour le pouce, 5 pour le petit doigt.':'Mains masquées.',4200)};
$('loop').onclick=()=>{if(!S)return;const B=S.beats.filter(b=>b.bar),t=Math.max(0,now());
  if(!loop){const a=[...B].reverse().find(b=>b.t<=t+.05);loop={a:a?a.t:t};tip('Début de la boucle placé. Touche encore ↻ à la fin du passage.',5000)}
  else if(!loop.b){const b=B.find(b=>b.t>t+.05&&b.t>loop.a+.3);loop.b=b?b.t:S.dur;if(loop.b<=loop.a+.3)loop=null;else{tip('La boucle tourne. Touche ↻ pour l’enlever.');aller(loop.a);if(!playing)jouer()}}
  else{loop=null;tip('Boucle enlevée.')}ui()};

/* ───────── Export MIDI : canal 1 = main droite, canal 2 = main gauche, canal 3 = chant ───────── */
async function octets(id){if(mem.has(id))return new Uint8Array(mem.get(id).bytes);
  const b=Uint8Array.from(atob(window.PIANOLA_DATA[id]),c=>c.charCodeAt(0));
  const d=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  let o=14;while(o<d.length-8){const fin=o+8+(d[o+4]<<24|d[o+5]<<16|d[o+6]<<8|d[o+7]);let i=o+8,run=0,can=0;
    const vl=()=>{let v=0,x;do{x=d[i++];v=v<<7|x&127}while(x&128);return v};
    while(i<fin){vl();let s=d[i];if(s&128)i++;else s=run;
      if(s===255){const t=d[i++],n=vl();if(t===3)can=Math.max(0,'DGV'.indexOf(String.fromCharCode(d[i])));i+=n}
      else if(s===240||s===247){const n=vl();i+=n}
      else{run=s;if(d[i-1]===s&&s>127)d[i-1]=s&240|can;i+=(s>>4)===12||(s>>4)===13?1:2}}
    o=fin}
  return d}
async function exporter(){const f=new File([await octets(cur.id)],(cur.c.split(' ').pop()+' - '+cur.t).normalize('NFD').replace(/[^\w .-]+/g,'').trim().slice(0,60)+'.mid',{type:'audio/midi'});
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return f}

/* ───────── Réglages ───────── */
const sel=(id,l,v,o)=>`<label class="opt"><span>${l}</span><select id="${id}">${o.map(([a,b])=>`<option value="${a}"${a==v?' selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
const rng=(id,l,v,a,b,s)=>`<label class="opt">${l}<input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`;
const chk=(id,l,v)=>`<label class="opt">${l}<input type="checkbox" id="${id}"${v?' checked':''}></label>`;
function reglages(){$('sh').textContent='Réglages';
  const t=[];for(let i=-12;i<=12;i++)t.push([i,i?(i>0?'+':'')+i+' demi-ton'+(Math.abs(i)>1?'s':''):'D’origine']);
  $('sb').innerHTML=(S&&M?sel('r_ver','Version du morceau',version(),VERSIONS.NOMS.map((n,i)=>[i,n])):'')+sel('r_vue','Clavier affiché',prefs.vue,[['auto','Adapté au morceau'],['gros','Gros plan qui suit'],['88','88 touches']])+
    sel('r_noms','Nom des notes',prefs.noms,[['fr','Do, ré, mi'],['en','C, D, E'],['non','Masqué']])+
    chk('r_mains','Afficher les mains et les doigts',prefs.mains)+chk('r_num','Numéros sur les touches (do central = 08)',prefs.num)+rng('r_haut','Notes visibles à l’avance',prefs.haut,1.5,7,.1)+rng('r_vol','Volume',prefs.vol,0,100,1)+sel('r_transp','Transposer',prefs.transp,t)+chk('r_metro','Métronome',prefs.metro)+
    '<h3>Mon piano</h3><p id="ps"></p>'+(IOS&&!USB()?'<p><a href="../Pianola_iPhone.ipa">Télécharger l’application iPhone</a></p>':'')+(IOS&&!USB()?'':'<button class="btn" id="r_usb">Relier en USB</button> ')+'<button class="btn'+(IOS&&!USB()?'':' alt')+'" id="r_mic"></button><p id="ms"></p>'+chk('r_echo','Faire aussi sonner mes notes ici',prefs.echo)+
    sel('r_sortie','Son de la musique',prefs.sortie,[['auto','Automatique'],['piano','Joué par le piano relié'],['ici','Joué par cet appareil']])+sel('r_voy','Voyants du piano',prefs.voyants,[['quatre','En cascade'],['deux','En cours : fixe. Prochaine : clignote'],['inv','En cours : clignote. Prochaine : fixe'],['un','En cours seulement'],['non','Éteints']])+sel('r_casc','Vitesse de la cascade',prefs.cascade,[[3.6,'Lente'],[2.4,'Normale'],[1.5,'Rapide']])+'<button class="btn alt" id="r_tv">Tester les voyants</button>'+
    '<h3>Tester la connexion</h3><p>Joue une note : le compteur doit monter.</p><pre id="dg"></pre><button class="btn alt" id="r_cop">Copier le diagnostic</button>'+
    (S&&M?'<h3>Pistes du morceau</h3>'+M.tracks.map((k,i)=>sel('tk'+i,esc(({D:'Main droite',G:'Main gauche',V:'Chant'})[k.name]||k.name||'Piste '+(i+1))+` <small>(${k.notes.length} notes)</small>`,k.h,[[0,'Main droite'],[1,'Main gauche'],[2,'Accompagnement'],[3,'Couper au do central'],[4,'Retirée']])).join('')+
    (window.PIANOLA_APPLI?'':'<button class="btn alt" id="r_exp">Enregistrer le fichier MIDI</button><p>Main droite sur le canal 1, gauche sur le canal 2 : pour l’ouvrir dans une autre application, comme Smart Pianist de Yamaha.</p>')+
    `<p>${cur.mine?'Fichier importé, gardé sur cet appareil.':esc([cur.vu&&'Entendu dans '+cur.vu,cur.lic&&'Licence '+cur.lic,cur.ed&&'édition : '+cur.ed].filter(Boolean).join(', '))}</p>`+(cur.mine?'<button class="btn alt" id="r_del">Supprimer cet import</button>':''):'');
  piano.dire();micro.dire();$('sheet').hidden=false;$('sx').focus();
  const on=(i,f,ev='onchange')=>{if($(i))$(i)[ev]=f},sv=()=>LS.set('prefs',prefs);
  on('r_vue',e=>{prefs.vue=e.target.value;cible=null;sv();if(S)cadrer()});on('r_noms',e=>{prefs.noms=e.target.value;sv()});on('r_mains',e=>{prefs.mains=e.target.checked;sv();ui()});on('r_num',e=>{prefs.num=e.target.checked;sv()});on('r_haut',e=>{prefs.haut=+e.target.value;sv()},'oninput');
  if($('r_ver'))on('r_ver',e=>changeV(+e.target.value));on('r_voy',e=>{prefs.voyants=e.target.value;sv()});on('r_casc',e=>{prefs.cascade=+e.target.value;sv()});on('r_tv',e=>voyants.tester(e.target),'onclick');on('r_sortie',e=>{silence();prefs.sortie=e.target.value;sv();diag()});on('r_vol',e=>{prefs.vol=+e.target.value;volume();sv()},'oninput');on('r_metro',e=>{prefs.metro=e.target.checked;sv()});on('r_echo',e=>{prefs.echo=e.target.checked;sv()});
  on('r_transp',e=>{prefs.transp=+e.target.value;sv();if(S){pos=now();S.et=etendue(S.notes,prefs.transp);MAINS.doigter(S,prefs.transp);silence();portes()}});
  on('r_exp',()=>exporter().catch(()=>{}),'onclick');on('r_usb',()=>piano.connecte(),'onclick');on('r_mic',()=>micro.on?micro.arrete():micro.demarre(),'onclick');
  on('r_cop',e=>navigator.clipboard.writeText(texteDiag()).then(()=>e.target.textContent='Copié',()=>e.target.textContent='Copie impossible'),'onclick');
  on('r_del',()=>{const i=cur.id;tx('readwrite',s=>s.delete(i)).catch(()=>{});mem.delete(i);byId.delete(i);favs.delete(i);mine=mine.filter(x=>x.id!==i);recent=recent.filter(x=>x!==i);LS.set('recent',recent);LS.set('favs',[...favs]);quitter()},'onclick');
  if(S&&M)M.tracks.forEach((k,i)=>on('tk'+i,e=>{k.h=+e.target.value;const x=mem.get(cur.id);if(x){x.m=M.tracks.map(t=>t.h);const S2=assembler(M);if(S2.notes.length)x.lv=cur.lv=difficulte(S2);tx('readwrite',s=>s.put(x)).catch(()=>{})}pos=now();prepare();versions();silence();portes()}))}
const fermeR=()=>{$('sheet').hidden=true};
$('set').onclick=()=>{pause();reglages()};$('sx').onclick=fermeR;$('sheet').onclick=e=>{if(e.target===$('sheet'))fermeR()};

/* ───────── Applications : le piano est lu par l'application, puis donné ici comme navigator.requestMIDIAccess ───────── */
const casqueLocal=location.hostname==='localhost'&&/[?&]app=quest/.test(location.search);
if(window.PianoNatif||casqueLocal){
  const A={inputs:new Map(),outputs:new Map(),onstatechange:null};let pret,p0=new Promise(r=>pret=r),flux;
  window.__pianoNoms=N=>{const V=A.inputs;try{A.outputs=new Map(N.length&&window.PianoNatif?.sortie?.()?[['s',{id:'s',name:N[0],state:'connected',send:d=>d.length>3?PianoNatif.octets?.(d.join(' ')):PianoNatif.envoyer(d[0],d[1],d[2])}]]:[])}catch(e){}A.inputs=new Map(N.map((n,i)=>[n+i,V.get(n+i)||{id:n+i,name:n,state:'connected',onmidimessage:null}]));pret();A.onstatechange&&A.onstatechange({})};
  window.__pianoNote=d=>{const v=A.inputs.values().next().value;v&&v.onmidimessage&&v.onmidimessage({data:d})};
  Object.defineProperty(navigator,'requestMIDIAccess',{configurable:true,value:()=>{
    if(window.PianoNatif)PianoNatif.demarrer();
    else if(!flux){flux=new EventSource('/piano');flux.onmessage=e=>{const m=JSON.parse(e.data);m.noms?__pianoNoms(m.noms):__pianoNote(m.n)}}
    return p0.then(()=>A)}});
  window.PIANOLA_APPLI=true}
/* ───────── Piano numérique en USB (Web MIDI) ───────── */
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const USB=()=>!!navigator.requestMIDIAccess;
const AIDE='Safari et Chrome sur iPhone ne laissent pas une page web lire la prise USB, même si d’autres applications y arrivent. Deux solutions : le micro ci-dessous, ou l’application Pianola pour iPhone (à télécharger sur la page de présentation), qui lit la prise USB.';
const piano={acc:null,n:0,nomsI:[],etat:'',vu:0,recus:0,
  dire(){const e=$('ps');if(e)e.textContent=this.etat||(IOS&&!USB()?AIDE:'Relie la prise « USB TO HOST » du piano au téléphone ou à l’ordinateur, allume le piano, puis touche ce bouton.');etatPiano();diag()},
  async connecte(auto){
    if(!auto&&$('sheet').hidden&&$('player').hidden)reglages();
    if(!navigator.requestMIDIAccess){if(auto)return;this.etat=IOS?AIDE:'Ce navigateur ne sait pas lire un piano USB. Ouvre Pianola dans Chrome, ou utilise le micro.';if($('sheet').hidden&&!$('player').hidden)tip(this.etat,6000);return this.dire()}
    if(!auto){this.etat='Autorise l’accès aux appareils MIDI si le navigateur le demande…';this.dire()}
    try{let sx=!auto;if(auto)try{sx=(await navigator.permissions.query({name:'midi',sysex:true})).state==='granted'}catch(e){}
      try{this.acc=await navigator.requestMIDIAccess({sysex:sx})}catch(e){if(!sx)throw e;this.acc=await navigator.requestMIDIAccess({sysex:false})}this.acc.onstatechange=()=>this.brancher();this.brancher();LS.set('usb',true)}
    catch(e){if(auto)return;this.etat='L’accès au piano a été refusé. Dans Chrome, touche l’icône à gauche de l’adresse, autorise les appareils MIDI, puis recharge la page.';if(!$('player').hidden&&$('sheet').hidden)tip(this.etat,6000);this.dire()}},
  brancher(){const L=[];const inp=this.acc.inputs;if(inp.forEach)inp.forEach(x=>L.push(x));else for(const x of inp.values())L.push(x);const I=L.filter(i=>i.state!=='disconnected');this.n=I.length;this.nomsI=I.map(i=>i.name||'piano');I.forEach(i=>i.onmidimessage=m=>this.recu(m.data));
    const O=[];this.acc.outputs?.forEach(x=>x.state!=='disconnected'&&O.push(x));const av=sortie.port;sortie.port=I.length&&(O.find(o=>I.some(i=>i.name===o.name))||O.find(o=>!/through|synth|gm/i.test(o.name||'')))||null;if(sortie.port!==av){voyants.ouvert=voyants.c3=false;voyants.niv.clear();voyants.on.clear()}
    this.etat=I.length?'Relié : '+this.nomsI.join(', ')+'. Joue une note pour vérifier.':'Aucun piano détecté. Vérifie le câble et que le piano est allumé. Sur Android, ferme aussi les autres applications de piano, puis débranche et rebranche.';$('usb').textContent=I.length?'Piano relié':'Connecter un piano';
    if(!I.length&&!$('player').hidden&&$('sheet').hidden&&LS.get('usb'))tip('Aucun piano détecté en USB.');this.dire()},
  recu(d){let i=0;while(i<d.length){if(d[i]>=240){i++;continue}if(d[i]>=128)this.st=d[i++];if(!this.st)return;const h=this.st>>4,p=d[i],v=d[i+1];if(h===9&&v){if(mode==='E'&&playing&&heure()-(sortie.env[p]??-9)<.15){i+=2;continue}this.vu=p;this.recus++;suivre();appuie(p,v,'usb');if($('ps')&&!$('sheet').hidden)$('ps').textContent='Note reçue : '+dit(p)+'. Le piano fonctionne.';etatPiano();diag()}else if(h===8||h===9)relache(p);i+=h===12||h===13?1:2}}};
/* une note jouée sur le vrai piano pendant l'écoute : on passe en Pratique */
function suivre(){if(S&&playing&&mode==='E'&&$('choix').hidden&&!$('player').hidden&&!suivre.non){mod('P');tip('Mode Pratique : la musique t’attend maintenant.',4200)}}

/* ───────── Piano entendu par le micro ─────────
   On ne transcrit pas tout : on vérifie que les notes attendues viennent d'être jouées. */
const micro={on:false,vu:0,etat:'',niv:-99,refs:new Map(),flux:null,
  async demarre(){
    audio();if(this.on)return;
    try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch(e){}
    try{this.flux=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}
    catch(e){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(_){}
      this.etat='Le micro n’est pas autorisé. Accepte le micro pour cette page dans les réglages du navigateur, puis recharge.';if(!$('player').hidden&&$('sheet').hidden)tip(this.etat,6000);this.dire();return}
    if(ac.state!=='running')ac.resume();
    const src=ac.createMediaStreamSource(this.flux);
    this.g=ac.createAnalyser();this.g.fftSize=16384;this.a=ac.createAnalyser();this.a.fftSize=8192;
    for(const n of[this.g,this.a]){n.smoothingTimeConstant=0;n.minDecibels=-120;src.connect(n);n.tab=new Float32Array(n.frequencyBinCount)}
    this.src=src;this.on=true;this.etat='Micro actif : pose le téléphone près du piano.';this.boucle=setInterval(()=>this.ecoute(),40);this.dire()},
  arrete(){clearInterval(this.boucle);this.flux?.getTracks().forEach(t=>t.stop());this.src?.disconnect();this.on=false;this.vu=0;this.etat='';try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}this.dire()},
  dire(){const e=$('ms');if(e)e.textContent=this.etat;if($('r_mic'))$('r_mic').textContent=this.on?'Arrêter le micro':'Écouter avec le micro';etatPiano();diag()},
  /* énergie d'une note : pics à f, 2f, 3f, 4f, à moins d'un quart de ton */
  note(p){const n=p<74?this.g:this.a,t=n.tab,hz=ac.sampleRate/n.fftSize,f=440*2**((p-69)/12);let e=0,ok=[];
    for(let k=1;k<=4;k++){const c=f*k/hz,w=Math.max(1,c*.026),lo=Math.max(2,Math.floor(c-w-1)),hi=Math.min(t.length-2,Math.ceil(c+w+1));if(hi<=lo)break;let m=lo;for(let i=lo;i<=hi;i++)if(t[i]>t[m])m=i;
      const x=t[m-1],y=t[m],z=t[m+1],d=y>x&&y>=z?(x-z)/(2*(x-2*y+z)):9,pic=Math.abs(m+d-c)<=w&&y>Math.max(-82,this.max-48);
      ok[k]=pic;if(pic)e+=10**(y/10)}
    const bon=(ok[1]||ok[3])&&ok.filter(Boolean).length>=(p>=84?1:2);return{bon,db:e?10*Math.log10(e):-120}},
  ecoute(){
    if(!this.on||ac.state!=='running')return;let M=-200;for(const n of[this.g,this.a])n.getFloatFrequencyData(n.tab);
    const t=this.a.tab;for(let i=8;i<1200;i++)if(t[i]>M)M=t[i];this.max=M;
    if(M>-60&&M>this.niv+10){this.vu=1;etatPiano();}this.niv=M>this.niv?M:this.niv+(M-this.niv)*.1;
    if(!S||!playing||mode!=='P'||gi>=gates.length){this.gate=null;return}
    const g=gates[gi];if(this.gate!==g){this.gate=g;this.t1=null;this.refs=new Map()}
    if(g.t-now()>.8*Math.max(.5,speed))return;
    for(const[p,h]of g.need){if(g.hit.has(p))continue;const r=this.note(p),ref=this.refs.get(p);
      if(!ref){this.refs.set(p,{min:r.db,n:0});continue}
      if(r.bon&&r.db>ref.min+5){if(++ref.n>=2){g.hit.add(p);score.ok++;press[p]=COL[h][0];setTimeout(()=>{if(!live[p])delete press[p]},220)}}
      else{ref.n=0;ref.min=Math.min(r.db,ref.min+.15)}}
    // accord : au micro, une note noyée dans les autres ou très grave ne doit pas bloquer
    if(g.hit.size&&g.hit.size<g.need.size){this.t1??=performance.now();
      const reste=[...g.need.keys()].filter(p=>!g.hit.has(p));
      if(performance.now()-this.t1>220&&(g.hit.size>=g.need.size*.6||reste.every(p=>p<43)))reste.forEach(p=>g.hit.add(p))}
    else this.t1=null;
    tick()}};

/* ───────── Diagnostic à copier ───────── */
function texteDiag(){const v=(navigator.userAgent.match(/(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome|Version)\/[\d.]+/)||['?'])[0],sy=IOS?'iPhone/iPad':(navigator.userAgent.match(/Android [\d.]+|Windows NT [\d.]+|Mac OS X|Linux/)||['?'])[0];
  return['Pianola 1.15'+(window.PIANOLA_APPLI?' (application)':''),sy+', '+v,'USB possible : '+(USB()?'oui':'non'),'Pianos détectés : '+(piano.n?piano.nomsI.join(', '):'aucun'),'Notes reçues en USB : '+piano.recus+(piano.vu?' (dernière : '+dit(piano.vu)+')':''),'Son : '+(sortie.actif()?'joué par le piano':'joué par cet appareil')+(sortie.port?'':', sortie piano absente'),'Moteur du son : '+(ac?ac.state+', '+(fige()?'FIGÉ':'avance')+', '+ac.sampleRate+' Hz, relances '+horl.essais:'pas démarré'),'Micro : '+(micro.on?'actif, niveau '+Math.round(micro.niv)+' dB':'arrêté'),'Mode : '+(mode==='P'?'Pratique':'Écoute')].join('\n')}
function diag(){const e=$('dg');if(e)e.textContent=texteDiag()}
setInterval(()=>{if(!$('sheet').hidden&&$('dg'))diag()},700);
if(window.PIANOLA_APPLI)piano.connecte(true);
else if(navigator.permissions?.query)navigator.permissions.query({name:'midi'}).then(p=>{if(p.state==='granted'&&LS.get('usb'))piano.connecte(true)}).catch(()=>{});
$('usb').onclick=()=>{audio();piano.connecte()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!window.__ra)pause()});

rafr();requestAnimationFrame(frame);
charge(window.PIANOLA_DEMO).then(m=>{repartir(m.tracks);demo=assembler(m);demo.et=etendue(demo.notes);dt0=performance.now()}).catch(()=>{});
$('demo').onclick=()=>ouvrir(window.PIANOLA_DEMO);
window.__pianola={get s(){return{S,ac:ac?.currentTime,etat:ac?.state,pos:now(),playing,mode,gi,gates,wait,score,mains,loop,ready,voices:voices.size,vue}},appuie,relache,ouvrir,piano,micro,lancer,octets,
  voyants,sortie,jouer,pause,aller,mod,main,vit,audio,numero,nom,wpos,NOIR,DEC,COL,TH,LIB,press,prefs,version,changeV,NOMSV:VERSIONS.NOMS,mines:()=>mine,dossiers,libelle,cur:()=>cur,etendue};
if(/OculusBrowser|PicoBrowser|Wolvic|[?&]ra=1/.test(navigator.userAgent+location.search)&&navigator.xr)navigator.xr.isSessionSupported('immersive-ar').then(ok=>{if(ok){const x=document.createElement('script');x.src='ra.js?v=3';document.body.append(x)}}).catch(()=>{});
}
