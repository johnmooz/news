/* ===== Monde : cartes, terrain, eau, végétation, chemins, barrières ===== */
const CEL=3,MARGE=14,NIV=-.35,FOND=-3.5;
const SOLS=[
 {id:'herbe',nom:'Herbe',a:'#5f8f35',b:'#7fa945',touffe:'#6f9f3b',prix:4},
 {id:'savane',nom:'Savane',a:'#b7a052',b:'#cdb768',touffe:'#c9b05c',prix:5},
 {id:'sable',nom:'Sable',a:'#dcc48c',b:'#ecd9a8',touffe:0,prix:5},
 {id:'neige',nom:'Neige',a:'#e6eef4',b:'#ffffff',touffe:0,prix:8},
 {id:'jungle',nom:'Jungle',a:'#3f6a2a',b:'#5a7d33',touffe:'#4b8430',prix:7},
 {id:'foret',nom:'Sous-bois',a:'#5c6b34',b:'#7a6a3e',touffe:'#6b8238',prix:6},
 {id:'terre',nom:'Terre',a:'#83613f',b:'#9a7750',touffe:0,prix:4},
 {id:'roche',nom:'Rocaille',a:'#87857d',b:'#a5a297',touffe:0,prix:8},
 {id:'eau',nom:'Bassin d’eau',a:'#c9b98a',b:'#b7a878',touffe:0,prix:60}];
const EAU=8,SOL=Object.fromEntries(SOLS.map((s,i)=>[s.id,i]));
/* u,v en cellules relatives au centre, r = demi-taille du parc */
const CARTES=[
 {id:'vallee',nom:'La Vallée Verte',txt:'Prairies et sous-bois traversés par une rivière qui se jette dans un lac.',arbres:['chene','bouleau','sapin','buisson'],sol(u,v,r){const c=(noise2(v/9+3,5)-.5)*r*.5+r*.42,l=Math.hypot(u-r*.42,(v+r*.45)*1.2);if(Math.abs(u-c)<1.5+noise2(v/5,8)||l<r*.27+noise2(u/4,v/4,3)*3)return EAU;return fbm2(u/14,v/14,11)>.55?5:0},bois:(u,v)=>fbm2(u/14,v/14,11)>.55?.34:.035},
 {id:'savane',nom:'Savane Dorée',txt:'Grandes plaines sèches et point d’eau central, parfaites pour les éléphants et les lions.',arbres:['acacia','acacia','buisson','rocher'],sol(u,v,r){const l=Math.hypot(u+r*.3,(v+r*.2)*1.5);if(l<r*.24+noise2(u/3,v/3,7)*3)return EAU;if(l<r*.24+5)return 2;return fbm2(u/12,v/12,21)>.6?6:1},bois:(u,v)=>.045},
 {id:'baie',nom:'La Baie Bleue',txt:'Une grande baie marine à l’ouest : idéale pour les baleines, orques et dauphins.',arbres:['palmier','palmier','buisson','fleurs'],sol(u,v,r){const c=-r*.28+(fbm2(v/13,2,31)-.5)*r*.7;if(u<c)return EAU;if(u<c+4)return 2;return 0},bois:(u,v)=>.05},
 {id:'archipel',nom:'L’Archipel aux Palmiers',txt:'Des îles de sable et de jungle reliées par des pontons de bois.',arbres:['palmier','bambou','buisson'],sol(u,v,r){const d=Math.max(Math.abs(u),Math.abs(v))/r,n=fbm2(u/11+4,v/11,41)+(v>r*.5&&Math.abs(u)<r*.45?.32:0)-(d>1&&v<r?.18:0);return n<.47?EAU:n<.53?2:4},bois:(u,v)=>.13},
 {id:'toundra',nom:'La Toundra Glacée',txt:'Neige, sapins et fjord gelé pour les ours polaires et les pingouins.',arbres:['sapinneige','sapinneige','rocher'],sol(u,v,r){const c=-r*.35+(fbm2(u/12,9,51)-.5)*r*.7;if(v<c&&v>c-r*.42)return EAU;return fbm2(u/9,v/9,55)>.64?7:3},bois:(u,v)=>fbm2(u/12,v/12,56)>.52?.16:.03},
 {id:'jungle',nom:'La Jungle Émeraude',txt:'Végétation dense et large fleuve sinueux, domaine des tigres et des gorilles.',arbres:['jungle','bambou','palmier','buisson','jungle'],sol(u,v,r){const c=Math.sin(u/r*2.6)*r*.32-r*.12;if(Math.abs(v-c)<2.6+noise2(u/4,2,6)*2)return EAU;return fbm2(u/10,v/10,61)>.63?0:4},bois:(u,v)=>.2}];

const BARR={
 bois:{l:'B',nom:'Barrière en bois',prix:12,h:1.3,use:1.2,txt:'Pour les herbivores calmes.'},
 grillage:{l:'G',nom:'Grillage métal',prix:22,h:2.1,use:.9,txt:'Loups, renards, singes, oiseaux qui ne volent pas.'},
 acier:{l:'A',nom:'Barreaux d’acier',prix:45,h:2.9,use:.45,txt:'Très solide : fauves, ours, éléphants.'},
 electrique:{l:'E',nom:'Clôture électrique',prix:60,h:2.4,use:.6,txt:'Fauves et grands animaux puissants.'},
 mur:{l:'M',nom:'Mur de pierre',prix:55,h:2.2,use:.25,txt:'Éléphants, rhinos, crocodiles. Presque inusable.'},
 verre:{l:'V',nom:'Vitre d’aquarium',prix:80,h:2.2,use:.4,txt:'Animaux marins, pingouins, gorilles : vue parfaite.'},
 voliere:{l:'O',nom:'Volière',prix:70,h:5,use:.6,txt:'Filet jusqu’au toit : obligatoire pour les oiseaux qui volent.'}};
const LET=Object.fromEntries(Object.entries(BARR).map(([k,b])=>[b.l,k]));
const CHEM=[null,{id:'terre',nom:'Terre battue',prix:5},{id:'dalle',nom:'Dalles de pierre',prix:12},{id:'pave',nom:'Pavés',prix:16},{id:'planche',nom:'Ponton en bois',prix:20,eau:1}];

const cvs=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,rep,srgb=1)=>{const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t};
const TX={};
function textures(){
  const R=rng(5);
  TX.detail=tex(cvs(512,512,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const a=R()*w,b=R()*h,l=4+R()*13,g=70+R()*125|0;x.strokeStyle=`rgba(${g},${g},${g},.5)`;x.lineWidth=.7+R()*1.3;for(const dx of[0,-w,w])for(const dy of[0,-h,h]){if(a+dx<-20||a+dx>w+20||b+dy<-20||b+dy>h+20)continue;x.beginPath();x.moveTo(a+dx,b+dy);x.lineTo(a+dx+(i%7-3),b+dy-l);x.stroke()}}}),1,0);
  const feuille=(coul,forme)=>tex(cvs(256,256,(x,w)=>{for(let i=0;i<(forme=='pin'?1:90);i++){if(forme=='pin'){x.lineCap='round';for(let b=0;b<9;b++){const y=245-b*26,L=20+(9-b)*11;for(const s of[1,-1]){x.strokeStyle='#4a3a22';x.lineWidth=3;x.beginPath();x.moveTo(128,y);x.lineTo(128+s*L,y-14);x.stroke();for(let k=0;k<L;k+=2.3){const g=70+R()*70|0;x.strokeStyle=`rgb(${g*.55|0},${g*1.25|0},${g*.6|0})`;x.lineWidth=2.2;x.beginPath();x.moveTo(128+s*k,y-14*k/L);x.lineTo(128+s*(k+7),y-14*k/L-13+R()*5);x.moveTo(128+s*k,y-14*k/L);x.lineTo(128+s*(k+7),y-14*k/L+11-R()*5);x.stroke()}}}continue}
     const a=R()*TAU,d=Math.sqrt(R())*98,l=20+R()*16,c=new C3(coul).offsetHSL((R()-.5)*.045,0,(R()-.5)*.16);x.save();x.translate(128+Math.cos(a)*d,128+Math.sin(a)*d);x.rotate(R()*TAU);x.fillStyle='#'+c.getHexString();x.beginPath();x.moveTo(0,-l/2);x.quadraticCurveTo(l*.42,0,0,l/2);x.quadraticCurveTo(-l*.42,0,0,-l/2);x.fill();x.strokeStyle='rgba(255,255,220,.22)';x.lineWidth=1;x.beginPath();x.moveTo(0,-l/2);x.lineTo(0,l/2);x.stroke();x.restore()}}));
  TX.chene=feuille('#5d8a2e');TX.bouleau=feuille('#93ab3c');TX.jungle=feuille('#357a2c');TX.acacia=feuille('#7f8c36');TX.pin=feuille('',"pin");
  TX.palme=tex(cvs(128,512,(x,w,h)=>{x.strokeStyle='#8a8a3a';x.lineWidth=5;x.beginPath();x.moveTo(64,h);x.lineTo(64,8);x.stroke();for(let y=20;y<h-20;y+=6){const L=60*Math.sin(Math.PI*Math.min(1,(y+30)/h*.95))**.6;for(const s of[1,-1]){const g=95+R()*60|0;x.strokeStyle=`rgb(${g*.6|0},${g},${g*.32|0})`;x.lineWidth=4.5;x.beginPath();x.moveTo(64,y);x.lineTo(64+s*L,y-26);x.stroke()}}}));
  TX.fil=tex(cvs(128,128,(x,w)=>{x.strokeStyle='#aeb7b6';x.lineWidth=5;for(let i=-128;i<=256;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+128,128);x.moveTo(i,0);x.lineTo(i-128,128);x.stroke()}}),1);
  TX.filet=tex(cvs(128,128,(x,w)=>{x.strokeStyle='#4d5a54';x.lineWidth=2.6;for(let i=0;i<=128;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,128);x.moveTo(0,i);x.lineTo(128,i);x.stroke()}}),1);
  const br=(x,w,a)=>{const d=x.getImageData(0,0,w,w);for(let i=0;i<d.data.length;i+=4){const n=(R()-.5)*a;d.data[i]+=n;d.data[i+1]+=n;d.data[i+2]+=n}x.putImageData(d,0,0)};
  TX.c1=tex(cvs(256,256,(x,w)=>{x.fillStyle='#b08c5e';x.fillRect(0,0,w,w);for(let i=0;i<260;i++){x.fillStyle=`rgba(${R()<.5?'235,215,175':'95,70,42'},${.12+R()*.25})`;x.beginPath();x.ellipse(R()*w,R()*w,1+R()*5,1+R()*4,R()*3,0,TAU);x.fill()}br(x,w,26)}),1);
  TX.c2=tex(cvs(256,256,(x,w)=>{x.fillStyle='#8b8677';x.fillRect(0,0,w,w);for(let j=0;j<4;j++)for(let i=0;i<2;i++){const ox=(j%2)*64,g=186+R()*34|0;x.fillStyle=`rgb(${g},${g-7},${g-24})`;for(const q of[0,-256]){x.beginPath();x.roundRect(i*128+ox+3+q,j*64+3,122,58,7);x.fill()}}br(x,w,20)}),1);
  TX.c3=tex(cvs(256,256,(x,w)=>{x.fillStyle='#6e5146';x.fillRect(0,0,w,w);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const g=R();x.fillStyle=`rgb(${168+g*36|0},${104+g*26|0},${80+g*22|0})`;if(i<4||j%2){x.beginPath();x.roundRect(i*64+(j%2)*32+2,j*32+2,60,28,4);x.fill()}}br(x,w,24)}),1);
  TX.c4=tex(cvs(256,256,(x,w)=>{for(let j=0;j<8;j++){const g=R()*24;x.fillStyle=`rgb(${156+g|0},${112+g|0},${68+g*.8|0})`;x.fillRect(0,j*32,w,32);x.strokeStyle='rgba(70,42,20,.25)';for(let k=0;k<5;k++){x.beginPath();const y=j*32+5+k*5;x.moveTo(0,y);x.bezierCurveTo(80,y+R()*5-2,170,y+R()*5-2,w,y);x.stroke()}x.fillStyle='#4d311b';x.fillRect(0,j*32,w,3);for(const q of[14,242]){x.beginPath();x.arc(q,j*32+17,2.5,0,TAU);x.fill()}}br(x,w,16)}),1);
  TX.pierre=tex(cvs(256,256,(x,w)=>{x.fillStyle='#6d685e';x.fillRect(0,0,w,w);for(let j=0;j<6;j++)for(let i=-1;i<5;i++){const g=138+R()*52|0,ww=58+R()*6;x.fillStyle=`rgb(${g},${g-6},${g-18})`;if(i<4||j%2){x.beginPath();x.roundRect(i*64+(j%2)*32+3,j*42.7+3,ww-1,37,10);x.fill()}}br(x,w,30)}),1);
  const N=256,h=new Float32Array(N*N),oct=(p,s)=>{const g=Array.from({length:p*p},(_,i)=>hash2(i%p,i/p|0,s));for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*p,v=y/N*p,a=u|0,b=v|0,q=smooth(0,1,u-a),w=smooth(0,1,v-b),G=(i,j)=>g[(i%p)+(j%p)*p];h[y*N+x]+=lerp(lerp(G(a,b),G(a+1,b),q),lerp(G(a,b+1),G(a+1,b+1),q),w)/p*8}};for(const[p,s]of[[6,1],[12,2],[24,3],[48,4]])oct(p,s);
  const d=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const H=(a,b)=>h[((b+N)%N)*N+(a+N)%N],dx=(H(x+1,y)-H(x-1,y))*5,dy=(H(x,y+1)-H(x,y-1))*5,l=Math.hypot(dx,dy,1),i=(y*N+x)*4;d[i]=(-dx/l*.5+.5)*255;d[i+1]=(-dy/l*.5+.5)*255;d[i+2]=(1/l*.5+.5)*255;d[i+3]=clamp(H(x,y)*90,0,255)}
  TX.vagues=new THREE.DataTexture(d,N,N);TX.vagues.wrapS=TX.vagues.wrapT=THREE.RepeatWrapping;TX.vagues.magFilter=THREE.LinearFilter;TX.vagues.minFilter=THREE.LinearMipmapLinearFilter;TX.vagues.generateMipmaps=true;TX.vagues.anisotropy=8;TX.vagues.needsUpdate=true}

const uNuit={value:0};
/* Matière commune des objets construits */
let MOBJ;function matObj(){if(MOBJ)return MOBJ;MOBJ=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});
  MOBJ.onBeforeCompile=s=>{s.uniforms.uNuit=uNuit;s.vertexShader='attribute float aMat;varying float vMt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMt=aMat;');
    s.fragmentShader='varying float vMt;uniform float uNuit;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(vMt>1.5&&vMt<2.5)roughnessFactor=.18;').replace('#include <emissivemap_fragment>','if(vMt>2.5)totalEmissiveRadiance+=diffuseColor.rgb*(.12+uNuit*2.6);')};return MOBJ}
const feuMat={};
function matFeuille(t,vent=1){const k=t+vent;if(feuMat[k])return feuMat[k];const m=new THREE.MeshStandardMaterial({map:TX[t],alphaTest:.45,side:THREE.DoubleSide,vertexColors:true,roughness:.85,envMapIntensity:.5});
  m.onBeforeCompile=s=>{s.uniforms.uT=uTime;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   #ifdef USE_INSTANCING
   float pw=instanceMatrix[3].x*.35+instanceMatrix[3].z*.27;
   #else
   float pw=0.;
   #endif
   transformed.x+=sin(uT*1.3+pw+position.y*.6)*.018*position.y*${vent.toFixed(1)}+sin(uT*3.1+pw+position.x*3.)*.012;transformed.z+=cos(uT*1.1+pw)*.014*position.y*${vent.toFixed(1)};`);
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*.10*reflectedLight.directDiffuse;\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'feuille'+vent;return feuMat[k]=m}

/* --- petites formes --- */
const P=[];const bx=(w,h,d,x,y,z,c,r,mat)=>({geo:xf(new RoundedBoxGeometry(w,h,d,1,Math.min(w,h,d)*.16),[x,y,z],r||[0,0,0]),color:c,mat}),
 cy=(a,b,h,x,y,z,c,n=14,r,mat)=>({geo:xf(new THREE.CylinderGeometry(a,b,h,n),[x,y,z],r||[0,0,0]),color:c,mat}),
 sp=(r,x,y,z,c,s=[1,1,1],mat,rot)=>({geo:xf(new THREE.SphereGeometry(r,14,10),[x,y,z],rot||[0,0,0],s),color:c,mat}),
 co=(r,h,x,y,z,c,n=14,rot,mat)=>({geo:xf(new THREE.ConeGeometry(r,h,n),[x,y,z],rot||[0,0,0]),color:c,mat}),
 to=(R,r,x,y,z,c,rot,mat,arc)=>({geo:xf(new THREE.TorusGeometry(R,r,10,28,arc||TAU),[x,y,z],rot||[0,0,0]),color:c,mat});

/* cartes de feuillage réparties sur des boules */
function houppe(boules,n,t,c1,c2,seed=1){const R=rng(seed),parts=[];for(const[x,y,z,r,ry=r]of boules)for(let i=0;i<n*r*r;i++){const u=R()*2-1,a=R()*TAU,q=Math.sqrt(1-u*u),d=[Math.cos(a)*q,u,Math.sin(a)*q],k=.62+R()*.38,g=new THREE.PlaneGeometry(1.15*t,1.15*t);
    g.lookAt(new V3(d[0]+R()-.5,d[1]*.7+R()-.5,d[2]+R()-.5));g.translate(x+d[0]*r*k,y+d[1]*ry*k,z+d[2]*r*k);const N=g.attributes.normal;for(let v=0;v<4;v++){N.setXYZ(v,d[0]*.8,d[1]*.8+.45,d[2]*.8)}
    parts.push({geo:g,color:col(c1).clone().lerp(col(c2),clamp((u+1)/2*.7+k*.4-.1+R()*.2,0,1))})}return toGeo(mergeParts(parts))}
const caillou=(r,s,seed)=>{const g=new THREE.IcosahedronGeometry(r,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=[p.getX(i)/r,p.getY(i)/r,p.getZ(i)/r],n=.72+.5*fbm2(v[0]*1.7+v[1]*1.1+seed*7,v[2]*1.7-v[1]+9,seed);p.setXYZ(i,v[0]*r*n*s[0],v[1]*r*n*s[1],v[2]*r*n*s[2])}g.computeVertexNormals();return g};
const NATURE={
 chene:()=>[toGeo(mergeParts([{geo:taper([[0,-.3,0],[.05,1,0],[0,2.1,.05]],.26,.15,8,9),color:'#6b4f35'},{geo:taper([[0,1.6,0],[.5,2.3,.2]],.1,.05,5,6),color:'#6b4f35'},{geo:taper([[0,1.7,0],[-.45,2.4,-.25]],.1,.05,5,6),color:'#6b4f35'}])),houppe([[0,3.3,0,1.35,1.1],[.8,2.7,.3,.85],[-.8,2.8,-.3,.9],[.1,2.7,-.8,.8],[-.2,2.6,.8,.75]],26,.95,'#8a9a78','#ffffff',3),'chene'],
 bouleau:()=>[toGeo(mergeParts([{geo:taper([[0,-.3,0],[.04,1.6,0],[-.03,3.4,.03]],.13,.06,10,8),color:'#e9e5da'},...[.5,.9,1.4,1.9,2.4].map((y,i)=>({geo:xf(new THREE.TorusGeometry(.115-.012*i,.012,4,10,2.2),[.02,y,0],[Math.PI/2,0,i*2]),color:'#2f2a26'}))])),houppe([[0,3.5,0,.8,1.2],[.3,2.7,.2,.65],[-.3,2.6,-.2,.6]],42,.75,'#9aa880','#ffffff',5),'bouleau'],
 jungle:()=>[toGeo(mergeParts([{geo:taper([[0,-.3,0],[.1,2,.05],[0,4.2,0]],.3,.16,10,9),color:'#5d4a38'},...[0,1.3,2.6,3.9,5.1].map(a=>({geo:xf(new THREE.ConeGeometry(.16,1,4),[Math.cos(a)*.26,.3,Math.sin(a)*.26],[Math.sin(a)*.4,0,-Math.cos(a)*-.4]),color:'#5d4a38'}))])),houppe([[0,5.1,0,1.6,.9],[1,4.4,.4,1],[-1,4.5,-.4,1.05],[.2,4.3,-1,.95]],24,1.15,'#7d9a72','#ffffff',8),'jungle'],
 acacia:()=>[toGeo(mergeParts([{geo:taper([[0,-.3,0],[.12,1.1,0],[-.1,2.2,.1]],.17,.1,8,8),color:'#7a5f43'},...[[1.2,3.1,.3],[-1.2,3.1,.2],[.2,3.15,-1.1],[-.1,3.1,1.1]].map(q=>({geo:taper([[-.05,1.9,.05],[q[0]*.5,2.6,q[2]*.5],q],.075,.03,6,5),color:'#7a5f43'}))])),houppe([[0,3.45,0,1.7,.32],[1.1,3.3,.3,1.05,.26],[-1.2,3.3,-.2,1.05,.26]],24,.85,'#a0a27c','#ffffff',12),'acacia'],
 sapin:()=>sapin('#a9b8a0','#ffffff'),sapinneige:()=>sapin('#dfeaf0','#ffffff',1),
 palmier:()=>{const parts=[],R=rng(4);for(let i=0;i<15;i++){const a=i/15*TAU+R()*.3,dr=.35+R()*.65,L=2.2+R()*.4,g=new THREE.PlaneGeometry(.85,L,2,6);const p=g.attributes.position,n=g.attributes.normal;for(let k=0;k<p.count;k++){const t=p.getY(k)/L+.5,x=p.getX(k);p.setXYZ(k,x,.28+Math.sin(t*2.2)*.75*(1.1-dr)-t*t*dr*1.5-Math.abs(x)*.35,t*L*.92)}g.computeVertexNormals();for(let k=0;k<n.count;k++)if(n.getY(k)<0)n.setXYZ(k,-n.getX(k),-n.getY(k),-n.getZ(k));g.rotateY(a);g.translate(.42,4.35,0);parts.push({geo:g,color:i%3?'#ffffff':'#d8dcb4'})}
   const tr=[{geo:taper([[0,-.3,0],[.03,1.4,0],[.2,3,0],[.42,4.4,0]],.19,.11,14,9),color:'#9b7f58'}];for(let i=0;i<15;i++){const t=i/15;tr.push({geo:xf(new THREE.TorusGeometry(.175-.07*t,.017,4,10),[.42*t*t*.95+.02,.15+i*.28,0],[Math.PI/2,0,0]),color:'#7b6242'})}for(let i=0;i<4;i++)tr.push(sp(.12,.42+Math.cos(i*1.6)*.17,4.18,Math.sin(i*1.6)*.17,'#6b4423'));return[toGeo(mergeParts(tr)),toGeo(mergeParts(parts)),'palme']},
 bambou:()=>{const R=rng(9),t=[],b=[];for(let i=0;i<13;i++){const x=(R()-.5)*1.5,z=(R()-.5)*1.5,h=2.6+R()*1.7,dx=(R()-.5)*.5,dz=(R()-.5)*.5;t.push({geo:taper([[x,-.2,z],[x+dx*.3,h*.5,z+dz*.3],[x+dx,h,z+dz]],.045,.025,6,6),color:R()<.5?'#8fa544':'#a9b655'});for(let k=1;k<5;k++)t.push({geo:xf(new THREE.TorusGeometry(.045,.01,4,8),[x+dx*.09*k*k*.6,h*k*.2,z+dz*.09*k*k*.6],[Math.PI/2,0,0]),color:'#5f7228'});b.push([x+dx,h*.86,z+dz,.42,.65])}return[toGeo(mergeParts(t)),houppe(b,40,.5,'#a4b87c','#ffffff',6),'bouleau']},
 buisson:()=>[toGeo(mergeParts([{geo:taper([[0,-.2,0],[0,.4,0]],.08,.05,2,5),color:'#5b452e'}])),houppe([[0,.45,0,.62,.5],[.4,.35,.2,.45,.38],[-.35,.35,-.2,.45,.4]],80,.5,'#8b9b72','#ffffff',15),'chene'],
 fleurs:()=>{const R=rng(33),p=[],C=['#e8453c','#f5b921','#f07ab0','#ffffff','#8e5bd0','#f57f2a'];for(let i=0;i<64;i++){const a=R()*TAU,d=Math.sqrt(R())*1.25,x=Math.cos(a)*d,z=Math.sin(a)*d,h=.2+R()*.24,c=C[(a/TAU*6|0)%6];p.push({geo:taper([[x,-.05,z],[x+.02,h,z]],.012,.009,2,4),color:'#4d7f2c'});p.push({geo:xf(new THREE.SphereGeometry(.075,7,5),[x+.02,h,z],[0,0,0],[1,.45,1]),color:c});p.push({geo:xf(new THREE.SphereGeometry(.03,5,4),[x+.02,h+.03,z]),color:'#ffd84a'})}
   return[toGeo(mergeParts([cy(1.42,1.45,.12,0,.02,0,'#5f452f',26),to(1.42,.075,0,.07,0,'#b9b3a4',[Math.PI/2,0,0]),...p])),null]},
 rocher:()=>[toGeo(mergeParts([{geo:caillou(.85,[1.1,.85,.95],1),color:'#97938a'},{geo:xf(caillou(.48,[1,.8,1],2),[.85,-.05,.45]),color:'#8b877d'},{geo:xf(caillou(.36,[1,.8,1.2],3),[-.75,-.05,.6]),color:'#a39f94'}])),null],
 tronc:()=>[toGeo(mergeParts([cy(.24,.28,2.3,0,.25,0,'#7d5c3b',12,[0,.3,Math.PI/2]),cy(.2,.24,.02,1.11,.25,-.35,'#d9b98a',12,[0,.3,Math.PI/2]),{geo:taper([[-.3,.4,0],[-.45,.85,.2]],.08,.05,4,6),color:'#7d5c3b'},sp(.18,.2,.42,.1,'#6d8a3b',[1.5,.4,.8])])),null]};
function sapin(a,b,neige){const R=rng(7),parts=[],n=[];for(let e=0;e<8;e++){const y=.7+e*.46,r=1.35*(1-e/8.6),k=11-e;for(let i=0;i<k;i++){const g=new THREE.PlaneGeometry(r*.95,r*1.25),an=(i+R()*.5)/k*TAU;g.rotateX(-Math.PI/2+.38);g.rotateY(Math.PI);g.translate(0,-r*.12,r*.52);g.rotateY(an);g.translate(0,y,0);const N=g.attributes.normal;for(let v=0;v<4;v++)N.setXYZ(v,Math.sin(an)*.65,.65,Math.cos(an)*.65);parts.push({geo:g,color:col(a).clone().lerp(col(b),R())});
      if(neige)n.push({geo:xf(new THREE.SphereGeometry(r*.2,7,4),[Math.sin(an)*r*.6,y-.02-r*.05,Math.cos(an)*r*.6],[0,an,0],[1,.32,1.7]),color:'#f7fbff'})}}
  return[toGeo(mergeParts([cy(.07,.17,4,0,1.9,0,'#5e4630',8),...(neige?[...n,co(.16,.4,0,4.45,0,'#f7fbff')]:[])])),toGeo(mergeParts(parts)),'pin']}
const _nat={};const nature=k=>_nat[k]||(_nat[k]=NATURE[k]());

/* --- panneaux de barrière (axe x, longueur 3) --- */
const BAR3D={
 bois:()=>{const p=[];for(const x of[-1.45,0])p.push(cy(.085,.1,5,x,-1.2,0,'#7f5a36',8),co(.1,.12,x,1.35,0,'#8d663f',8));for(const y of[.35,.72,1.08])p.push(cy(.052,.052,3,0,y,.06,y==.72?'#a0764a':'#96703f',7,[0,0,Math.PI/2]));p.push(cy(.04,.04,1.65,-.72,.7,.1,'#a0764a',6,[0,0,1.17]));return[p]},
 grillage:()=>[[...[-1.45,0].map(x=>cy(.05,.05,5.7,x,-.75,0,'#5d6b66',8)),...[-1.45,0].map(x=>sp(.07,x,2.12,0,'#5d6b66')),cy(.028,.028,3,0,2.05,0,'#5d6b66',6,[0,0,Math.PI/2]),cy(.028,.028,3,0,.12,0,'#5d6b66',6,[0,0,Math.PI/2])],{t:'fil',h:1.95,y:1.08,r:[3,2]}],
 acier:()=>{const p=[bx(.16,6.5,.16,-1.45,-.3,0,'#2d3436',0,2),sp(.12,-1.45,3.02,0,'#c79a3a',[1,1,1],2)];for(let i=0;i<11;i++){const x=-1.2+i*.26;p.push(cy(.026,.026,2.75,x,1.42,0,'#39434a',6,0,2),co(.045,.16,x,2.86,0,'#c79a3a',6))}for(const y of[.2,2.45])p.push(bx(3,.07,.07,0,y,0,'#2d3436'));return[p]},
 electrique:()=>{const p=[];for(const x of[-1.45,.02])p.push(cy(.075,.085,6,x,-.6,0,'#e8b21e',8),cy(.09,.09,.3,x,1.2,0,'#1d1f22',8),cy(.09,.09,.3,x,2.1,0,'#1d1f22',8));for(let i=0;i<7;i++){const y=.25+i*.33;p.push(cy(.013,.013,3,0,y,0,'#d5dde0',4,[0,0,Math.PI/2],2));for(const x of[-1.45,.02])p.push(cy(.045,.045,.07,x,y,.08,'#f4f4f4',7,[Math.PI/2,0,0],2))}p.push(sp(.07,-1.45,2.48,0,'#ff3b30',[1,1,1],3),bx(.42,.34,.03,.72,1.25,.03,'#f5c518'),{geo:xf(new THREE.ConeGeometry(.07,.2,3),[.72,1.25,.055]),color:'#111'});return[p]},
 mur:()=>[[cy(.01,.01,.01,0,-5,0,'#fff',4)],{t:'pierre',mur:1}],
 verre:()=>[[bx(.12,5.7,.14,-1.45,-.75,0,'#c9d3d6',0,2),bx(3,.1,.16,0,2.15,0,'#c9d3d6',0,2),bx(3,.3,.18,0,.12,0,'#8d9799'),bx(3,3.4,.1,0,-1.75,0,'#6f8186')],{verre:1,h:1.85,y:1.18}],
 voliere:()=>[[cy(.07,.08,8.5,-1.45,.75,0,'#2f5a48',8),cy(.035,.035,3,0,5,0,'#2f5a48',6,[0,0,Math.PI/2]),cy(.035,.035,3,0,2.5,0,'#2f5a48',6,[0,0,Math.PI/2]),bx(3,.35,.12,0,.15,0,'#6d7a70')],{t:'filet',h:4.8,y:2.6,r:[2,3]}],
 portail:()=>[[bx(.18,2.7,.18,-1.42,1.2,0,'#3b4a45'),bx(.18,2.7,.18,1.42,1.2,0,'#3b4a45'),bx(3,.16,.2,0,2.5,0,'#3b4a45'),bx(2.6,.1,.08,0,.25,0,'#d2872c'),bx(2.6,.1,.08,0,2.2,0,'#d2872c'),bx(.1,2,.08,0,1.2,0,'#d2872c'),...[-1.05,-.7,-.35,.35,.7,1.05].map(x=>cy(.025,.025,1.95,x,1.2,0,'#77827f',6)),bx(.95,.4,.05,0,1.55,.07,'#f3ead2'),bx(.75,.06,.02,0,1.6,.1,'#51443a'),bx(.55,.05,.02,0,1.49,.1,'#51443a'),sp(.055,.16,1.1,.08,'#f1c232',[1,1,1],2)]]};
const _bar={};
function barGeo(k){if(_bar[k])return _bar[k];const[p,e]=BAR3D[k](),r=[{geo:toGeo(mergeParts(p)),mat:matObj()}];
  if(e){if(e.mur){const g=new RoundedBoxGeometry(3.02,5.9,.42,1,.06);g.translate(0,-.75,0);const u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,(q.getX(i)+q.getZ(i))/3,q.getY(i)/2.6);r.push({geo:g,mat:new THREE.MeshStandardMaterial({map:TX.pierre,roughness:.95})});const c=new RoundedBoxGeometry(3.06,.16,.56,1,.05);c.translate(0,2.24,0);r.push({geo:c,mat:new THREE.MeshStandardMaterial({color:'#b5ae9d',roughness:.9})})}
    else if(e.verre){const g=new THREE.BoxGeometry(2.9,e.h,.05);g.translate(0,e.y,0);r.push({geo:g,mat:new THREE.MeshStandardMaterial({color:'#bfe9ee',transparent:true,opacity:.2,roughness:.03,metalness:.2,envMapIntensity:2,depthWrite:false}),ns:1})}
    else{const g=new THREE.PlaneGeometry(3,e.h);g.translate(0,e.y,0);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*e.r[0],u.getY(i)*e.r[1]);r.push({geo:g,mat:new THREE.MeshStandardMaterial({map:TX[e.t],alphaTest:.35,side:THREE.DoubleSide,roughness:.6,metalness:.2}),ns:1})}}
  return _bar[k]=r}

/* ===== Le monde ===== */
class Monde{
  constructor(cfg){this.cfg=cfg;const N=this.N=cfg.N,NE=this.NE=N+2*MARGE,c=this.carte=CARTES.find(q=>q.id==cfg.carte);this.sc=new THREE.Scene();this.dyn=new THREE.Group();this.sc.add(this.dyn);
    this.T=new Uint8Array(NE*NE);this.Pth=new Uint8Array(N*N);this.O=new Map();this.obj=[];this.F=new Map();this.E=new Int16Array(N*N).fill(-1);this.enclos=[];this.champs=new Map();this.im={};this.poops=[];
    this.ei=Math.floor(N/2);this.ej=N-1;
    const h=N/2;for(let j=0;j<NE;j++)for(let i=0;i<NE;i++){const u=i-MARGE-h+.5,v=j-MARGE-h+.5;let t=c.sol(u,v,h);if(Math.abs(u)<6.5&&v>h-9&&t==EAU)t=c.sol(u,v-0,h)==EAU?(c.id=='baie'||c.id=='archipel'?2:c.id=='toundra'?3:c.id=='savane'?1:0):t;this.T[j*NE+i]=t}
    if(cfg.sols){const s=cfg.sols;for(let j=0;j<N;j++)for(let i=0;i<N;i++)this.T[(j+MARGE)*NE+i+MARGE]=s.charCodeAt(j*N+i)-65}
  }
  x(i){return(i-this.N/2+.5)*CEL} z(j){return(j-this.N/2+.5)*CEL}
  ci(x){return Math.floor(x/CEL+this.N/2)}
  ok(i,j){return i>=0&&j>=0&&i<this.N&&j<this.N}
  t(i,j){return this.T[(j+MARGE)*this.NE+i+MARGE]}
  eau(i,j){return this.t(i,j)==EAU}
  setT(i,j,t){this.T[(j+MARGE)*this.NE+i+MARGE]=t}
  ew(ex,ez){ // quantité d'eau interpolée, coordonnées étendues en cellules (centre = .5)
    const NE=this.NE,a=Math.floor(ex-.5),b=Math.floor(ez-.5),u=ex-.5-a,v=ez-.5-b,W=(i,j)=>this.T[clamp(j,0,NE-1)*NE+clamp(i,0,NE-1)]==EAU?1:0;return lerp(lerp(W(a,b),W(a+1,b),u),lerp(W(a,b+1),W(a+1,b+1),u),v)}
  colline(x,z){const h=this.N*CEL/2,dx=Math.max(0,Math.abs(x)-h),dz=Math.max(0,Math.abs(z)-h),d=Math.hypot(dx,dz);if(d<=0)return 0;let k=smooth(8,120,d);if(z>h)k*=smooth(12,60,Math.abs(x));const s=this.carte.id=='toundra'?2.2:this.carte.id=='savane'?.55:this.carte.id=='archipel'?.5:1.15;return k*(fbm2(x/60+9,z/60,71)*34-7)*s}
  haut(x,z){const e=x/CEL+this.N/2+MARGE,f=z/CEL+this.N/2+MARGE,w=this.ew(e,f),b=smooth(.3,.92,w);const c=this.colline(x,z);return lerp(Math.max(0,c),FOND,b)}
  construire(q){
    const N=this.N,NE=this.NE,S=this.sc,R=rng(this.cfg.seed||7);
    // sol
    const sub=q>1?3:2,n=NE*sub,W=NE*CEL,g=this.gSol=new THREE.PlaneGeometry(W,W,n,n);g.rotateX(-Math.PI/2);this.sub=sub;this.majRelief(0,0,NE,NE);
    this.px=q>1?12:8;this.cSplat=document.createElement('canvas');this.cSplat.width=this.cSplat.height=NE*this.px;this.xSplat=this.cSplat.getContext('2d',{willReadFrequently:true});if(!Monde.nz){const M=256;Monde.nz=new Float32Array(M*M);for(let y=0;y<M;y++)for(let x=0;x<M;x++){const u=x/M,v=y/M,f=(a,b)=>fbm2(a*9,b*9,5,5);Monde.nz[y*M+x]=lerp(lerp(f(u,v),f(u-1,v),u),lerp(f(u,v-1),f(u-1,v-1),u),v)}}
    this.peindre(0,0,NE,NE);this.tSplat=tex(this.cSplat);this.tSplat.anisotropy=8;
    const ms=new THREE.MeshStandardMaterial({map:this.tSplat,roughness:.95,envMapIntensity:.5});ms.onBeforeCompile=s=>{s.uniforms.dt={value:TX.detail};s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
      s.fragmentShader='uniform sampler2D dt;varying vec3 vW;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
       float d1=texture2D(dt,vW.xz*.23).r,d2=texture2D(dt,vW.zx*.041+.3).r,d3=texture2D(dt,vW.xz*.0093).r;diffuseColor.rgb*=(.45+d1*1.1)*(.62+d2*.76)*(.8+d3*.4);diffuseColor.rgb*=mix(1.,.42,smoothstep(-.35,-2.8,vW.y));`)};
    const sol=new THREE.Mesh(g,ms);sol.receiveShadow=true;S.add(sol);
    // lointain
    {const L=1300,k=110,g2=new THREE.PlaneGeometry(L,L,k,k);g2.rotateX(-Math.PI/2);const p=g2.attributes.position,cc=[],lim=W/2-6,h=N/2;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),u=x/CEL,v=z/CEL;let t=this.carte.sol(u,v,h);const inn=Math.max(Math.abs(x),Math.abs(z))<lim;p.setY(i,inn?-9:t==EAU?-5:Math.max(.1,this.colline(x,z))-.25);const c=col(SOLS[t].a).clone().lerp(col(SOLS[t].b),fbm2(u/9,v/9,4));cc.push(c.r*.72,c.g*.72,c.b*.72)}g2.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));g2.computeVertexNormals();const m=new THREE.Mesh(g2,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.4}));m.receiveShadow=false;S.add(m)}
    // eau
    this.dEau=new Uint8Array(NE*NE);this.tEau=new THREE.DataTexture(this.dEau,NE,NE,THREE.RedFormat);this.tEau.magFilter=this.tEau.minFilter=THREE.LinearFilter;this.tEau.unpackAlignment=1;this.majEau();
    {const m=new THREE.MeshStandardMaterial({color:'#1b7486',transparent:true,opacity:.72,roughness:.07,metalness:.05,envMapIntensity:1.5,depthWrite:false});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:uTime,vg:{value:TX.vagues},me:{value:this.tEau},uL:{value:W}});s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
      s.fragmentShader='uniform float uT,uL;uniform sampler2D vg,me;varying vec3 vW;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        vec2 mu=vW.xz/uL+.5;float bw=(mu.x<0.||mu.y<0.||mu.x>1.||mu.y>1.)?1.:texture2D(me,mu).r;vec4 w1=texture2D(vg,vW.xz*.045+uT*vec2(.011,.007)),w2=texture2D(vg,vW.zx*.093-uT*vec2(.016,.009));
        float ec=smoothstep(.88,.42,bw+(w1.a-.5)*.25+sin(uT*.8)*.02);float mous=ec*smoothstep(.38,.62,w2.a*.6+w1.a*.5+ec*.2);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.08,.42,.47),ec*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.98,1.),mous*.75);diffuseColor.a=mix(.8,.5,ec)+mous*.4;`)
        .replace('#include <normal_fragment_maps>','{vec2 nn=(w1.xy+w2.xy-1.)*.55;float fd=1.-smoothstep(60.,320.,length(vViewPosition))*.8;normal=normalize((viewMatrix*vec4(normalize(vec3(nn.x*fd,1.,nn.y*fd)),0.)).xyz);}')};
      const e=new THREE.Mesh(new THREE.PlaneGeometry(1300,1300).rotateX(-Math.PI/2),m);e.position.y=NIV;e.renderOrder=2;e.receiveShadow=true;S.add(e);this.mEau=e}
    // arbres du décor extérieur
    {const L={},h=N/2;for(let k=0;k<1500;k++){const a=(R()-.5)*(NE+66),b=(R()-.5)*(NE+66),x=a*CEL,z=b*CEL,m=Math.max(Math.abs(a),Math.abs(b));if(m<h+2.2||(b>h&&Math.abs(a)<11))continue;const t=this.carte.sol(a,b,h);if(t==EAU||t==2&&this.carte.id!='baie'&&this.carte.id!='archipel')continue;if(R()>this.carte.bois(a,b)*5+.12)continue;const q2=this.carte.arbres[R()*this.carte.arbres.length|0];(L[q2]=L[q2]||[]).push([x,this.colline(x,z)-.1+(this.ext(x,z)?0:-.2),z,R()*TAU,.95+R()*.75])}for(const k in L)this.planter(k,L[k],S)}
    // haie périphérique
    {const L=[],put=(x,z,r,i,j)=>{if(this.T[(clamp(j,-1,N)+MARGE)*NE+clamp(i,-1,N)+MARGE]!=EAU&&this.T[(clamp(j,0,N-1)+MARGE)*NE+clamp(i,0,N-1)+MARGE]!=EAU)L.push([x,0,z,r,1])};for(let i=0;i<N;i++){put(this.x(i),this.z(-1)+1,0,i,-1);if(Math.abs(i-this.ei+.5)>3)put(this.x(i),this.z(N)-1,0,i,N);put(this.x(-1)+1,this.z(i),Math.PI/2,-1,i);put(this.x(N)-1,this.z(i),Math.PI/2,N,i)}
      const gH=toGeo(mergeParts([bx(3.05,1.15,.85,0,.5,0,'#3c5a24')])),pts=[];const RR=rng(2);for(let i=0;i<70;i++)pts.push([RR()*3-1.5,.3+RR()*.95,(RR()<.5?-1:1)*(.36+RR()*.12),.16]);for(let i=0;i<40;i++)pts.push([RR()*3-1.5,1.1,(RR()-.5)*.8,.16]);
      this.inst([{geo:gH,mat:matObj()},{geo:houppe(pts,60,.36,'#7e9064','#dfe8c8',3),mat:matFeuille('chene',0)}],L,S)}
    this.entree(S);
    // végétation du parc au départ
    if(!this.cfg.objets){const h=N/2;for(let j=1;j<N-1;j++)for(let i=1;i<N-1;i++){if([-1,0,1].some(a=>this.eau(i+a,j)||this.eau(i,j+a))||(Math.abs(i-this.ei+.5)<5&&j>N-12))continue;const r=hash2(i,j,this.cfg.seed||7);if(r<this.carte.bois(i-h,j-h)*.75)this.poser(this.carte.arbres[hash2(i,j,3)*this.carte.arbres.length|0],i,j,hash2(j,i,9)*4|0,{s:.8+hash2(i,j,5)*.45,a:1})}
      for(let j=N-1;j>=N-7;j--)for(const i of[this.ei-1,this.ei])this.Pth[j*N+i]=2}
    this.touffes(q);this.majTout()}
  ext(x,z){const l=this.NE*CEL/2;return Math.abs(x)<l&&Math.abs(z)<l}
  inst(parts,L,parent,om=true){const r=[];for(const p of parts){if(!p.geo)continue;const m=new THREE.InstancedMesh(p.geo,p.mat,L.length);L.forEach((q,i)=>{_e.set(0,q[3],0);const s=q[4]??1;m.setMatrixAt(i,_m.compose(_v.set(q[0],q[1],q[2]),_q.setFromEuler(_e),typeof s=='number'?_s.set(s,s,s):_s.set(...s)))});m.castShadow=om&&!p.ns;m.receiveShadow=true;m.computeBoundingSphere();parent.add(m);r.push(m)}return r}
  planter(k,L,parent){const[a,b,t]=nature(k);return this.inst([{geo:a,mat:matObj()},b&&{geo:b,mat:matFeuille(t)}].filter(Boolean),L,parent)}
  majRelief(a,b,c,d){const s=this.sub,n=this.NE*s,p=this.gSol.attributes.position,i0=Math.max(0,(a-1)*s),i1=Math.min(n,(c+1)*s),j0=Math.max(0,(b-1)*s),j1=Math.min(n,(d+1)*s);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const q=j*(n+1)+i;p.setY(q,this.haut(p.getX(q),p.getZ(q)))}p.needsUpdate=true;this.gSol.computeVertexNormals()}
  peindre(a,b,c,d){const px=this.px,NE=this.NE,w=(c-a)*px,h=(d-b)*px,im=this.xSplat.createImageData(w,h),D=im.data,nz=Monde.nz,CA=SOLS.map(s=>[parseInt(s.a.slice(1,3),16),parseInt(s.a.slice(3,5),16),parseInt(s.a.slice(5),16)]),CB=SOLS.map(s=>[parseInt(s.b.slice(1,3),16),parseInt(s.b.slice(3,5),16),parseInt(s.b.slice(5),16)]);
    const Z=(x,y)=>nz[(y&255)*256+(x&255)];
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=a*px+x,Y=b*px+y,n1=Z(X*2,Y*2),n2=Z(X*2+97,Y*2+41),n3=Z(X>>1,(Y>>1)+77),i=clamp((X/px+(n1-.5)*1.5)|0,0,NE-1),j=clamp((Y/px+(n2-.5)*1.5)|0,0,NE-1),t0=this.T[j*NE+i],t=t0==EAU?this.T[clamp(Y/px|0,0,NE-1)*NE+clamp(X/px|0,0,NE-1)]:t0,k=clamp((n3-.5)*2.4+.5+(n1-.5)*.8,0,1),q=(y*w+x)*4;for(let e=0;e<3;e++)D[q+e]=CA[t][e]+(CB[t][e]-CA[t][e])*k;D[q+3]=255}
    this.xSplat.putImageData(im,a*px,b*px);if(this.tSplat)this.tSplat.needsUpdate=true}
  majEau(){for(let i=0;i<this.T.length;i++)this.dEau[i]=this.T[i]==EAU?255:0;this.tEau.needsUpdate=true}
  /* touffes d'herbe par blocs */
  touffes(q){this.K=[0,5,11,20][q]||0;this.blocs=[];if(!this.K)return;const B=12,N=this.N,g=new THREE.BufferGeometry(),pos=[],nor=[],idx=[],cc=[];const R=rng(6);for(let b=0;b<6;b++){const a=R()*TAU,x=(R()-.5)*.42,z=(R()-.5)*.42,h=.24+R()*.24,w=.021,dx=Math.cos(a),dz=Math.sin(a),l=(R()-.5)*.22,o=pos.length/3;pos.push(x-dx*w,0,z-dz*w,x+dx*w,0,z+dz*w,x-dx*w*.6+l*.35,h*.6,z-dz*w*.6+l*.3,x+dx*w*.6+l*.35,h*.6,z+dz*w*.6+l*.3,x+l,h,z+l*.8);for(let k=0;k<5;k++){nor.push(0,1,0);const v=[.52,.52,.85,.85,1.15][k];cc.push(v,v,v)}idx.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4)}
    g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));g.setIndex(idx);
    const m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.9,envMapIntensity:.5});m.onBeforeCompile=s=>{s.uniforms.uT=uTime;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float pw=instanceMatrix[3].x*.4+instanceMatrix[3].z*.31;float k=position.y*position.y;transformed.x+=(sin(uT*1.7+pw)*.45+.2)*k;transformed.z+=cos(uT*1.3+pw*1.3)*.4*k;}');s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};this.mTouffe=m;
    for(let b=0;b<N;b+=B)for(let a=0;a<N;a+=B){const w=Math.min(B,N-a),h=Math.min(B,N-b),im=new THREE.InstancedMesh(g,m,w*h*this.K);im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(w*h*this.K*3),3);im.receiveShadow=true;im.boundingSphere=new THREE.Sphere(new V3(this.x(a+w/2-.5),0,this.z(b+h/2-.5)),B*CEL*.75);const o={im,a,b,w,h,sale:1};this.blocs.push(o);this.sc.add(im)}}
  salir(i,j){if(this.K)for(const o of this.blocs)if(i>=o.a-1&&j>=o.b-1&&i<=o.a+o.w&&j<=o.b+o.h)o.sale=1}
  majTouffes(){let c=0;for(const o of this.blocs)if(o.sale){o.sale=0;let k=0;const C=new C3,K=this.K;for(let j=o.b;j<o.b+o.h;j++)for(let i=o.a;i<o.a+o.w;i++){const t=this.t(i,j),s=SOLS[t],q=this.O.get(j*this.N+i),ok=s.touffe&&!this.Pth[j*this.N+i]&&!(q&&OBJ[q.k].plein);for(let n=0;n<K;n++,k++){const r1=hash2(i*31+n,j,1),r2=hash2(i*31+n,j,2),x=this.x(i)+(r1-.5)*CEL,z=this.z(j)+(r2-.5)*CEL;const y=ok?this.haut(x,z):-1;if(!ok||y<-.08){o.im.setMatrixAt(k,_m.makeScale(0,0,0));continue}const e=.65+hash2(n,i,j)*.85*(t==1?1.35:t==4?1.25:1);o.im.setMatrixAt(k,_m.compose(_v.set(x,y-.02,z),_q.setFromEuler(_e.set(0,r1*40,0)),_s.set(e,e*(.7+r2*.6),e)));C.set(s.touffe).offsetHSL((r1-.5)*.035,0,(r2-.5)*.1);o.im.setColorAt(k,C)}}o.im.instanceMatrix.needsUpdate=true;o.im.instanceColor.needsUpdate=true;if(++c>2)break}}
  entree(S){const x=0,z=this.z(this.N-1)+3.2;const p=[];for(const s of[-1,1]){p.push(bx(1.5,5.2,1.5,s*5.1,2.4,0,'#d9c6a0'),bx(1.75,.35,1.75,s*5.1,.15,0,'#8d8373'),bx(1.8,.3,1.8,s*5.1,5,0,'#a5562f'),co(1.35,1.5,s*5.1,5.9,0,'#c0602f',4,[0,Math.PI/4,0]),sp(.16,s*5.1,6.75,0,'#f0b63a',[1,1,1],2),bx(.5,1.1,.1,s*5.1,3.2,.76,'#fbe6a6',0,3),bx(5.2,2.1,.5,s*8.5,.95,0,'#cbb68e'),bx(5.3,.2,.65,s*8.5,2.05,0,'#a5562f'));
      p.push(bx(2.2,2.5,2,s*2.6,1.25,1.9,'#2f6f5e'),bx(2.6,.18,2.4,s*2.6,2.6,1.9,'#f0b63a'),bx(1.5,1,.1,s*2.6,1.55,2.9,'#fff1c4',0,3),bx(1.9,.12,.5,s*2.6,.98,3,'#8a5a35'))}
    p.push(bx(8.9,1.35,.45,0,4.35,0,'#2f6f5e'),bx(9.1,.16,.6,0,5.08,0,'#f0b63a'),bx(9.1,.16,.6,0,3.62,0,'#f0b63a'));
    const m=new THREE.Mesh(toGeo(mergeParts(p)),matObj());m.position.set(x,0,z);m.castShadow=m.receiveShadow=true;S.add(m);
    this.enseigne=new THREE.Mesh(new THREE.PlaneGeometry(8.6,1.15),new THREE.MeshStandardMaterial({transparent:true,roughness:.6}));this.enseigne.position.set(x,4.35,z+.24);S.add(this.enseigne);const d=this.enseigne.clone();d.rotation.y=Math.PI;d.position.z=z-.24;S.add(d);this.enseigne2=d;this.nommer(this.cfg.nom||'Parc Animalier');
    for(const[k,s]of[['lion',-1],['elephant',1]]){const M=modele(k,true,true),f=new THREE.Mesh(M.near,new THREE.MeshStandardMaterial({color:'#c08a3c',metalness:.75,roughness:.32,envMapIntensity:1.4}));const e=1.9/M.size;f.scale.setScalar(e*1.1);f.position.set(s*8.5,2.15,z);f.rotation.y=-s*.5;f.castShadow=true;S.add(f)}
    // parvis et parking
    const pv=new THREE.Mesh(new THREE.BoxGeometry(26,.12,9),new THREE.MeshStandardMaterial({map:(()=>{const t=TX.c2.clone();t.repeat.set(8.6,3);t.needsUpdate=true;return t})(),roughness:.95}));pv.position.set(0,.02,z+6);pv.receiveShadow=true;S.add(pv);
    const pk=new THREE.Mesh(new THREE.BoxGeometry(64,.1,17),new THREE.MeshStandardMaterial({color:'#55585a',roughness:1}));pk.position.set(0,-.01,z+18.5);pk.receiveShadow=true;S.add(pk);const l=[];for(let i=-10;i<=10;i++)l.push(bx(.1,.02,4.6,i*2.9,.055,z+13,'#eeeeea'));const lm=new THREE.Mesh(toGeo(mergeParts(l)),matObj());lm.receiveShadow=true;S.add(lm);
    const C=['#b8322a','#e8e6e0','#2b4f7d','#3c3f42','#d79b2c','#5b8a6a','#8fa8b8'];const R=rng(12);for(let i=-10;i<10;i++){if(R()<.35)continue;const v=toGeo(mergeParts(voiture(C[R()*C.length|0])));const w=new THREE.Mesh(v,matObj());w.position.set(i*2.9+1.45,.05,z+13);w.rotation.y=R()<.5?0:Math.PI;w.castShadow=true;S.add(w)}}
  nommer(n){const c=cvs(1024,140,(x,w,h)=>{x.textAlign='center';x.textBaseline='middle';let s=108;do{x.font=`800 ${s}px "Baloo 2",sans-serif`;s-=4}while(x.measureText(n).width>980);x.lineWidth=10;x.strokeStyle='#143a30';x.strokeText(n,w/2,h/2+8);x.fillStyle='#ffe9b0';x.fillText(n,w/2,h/2+8)});for(const e of[this.enseigne,this.enseigne2]){e.material.map?.dispose();e.material.map=tex(c);e.material.needsUpdate=true}}
  /* --- objets --- */
  cases(k,i,j,r){const D=OBJ[k],w=r%2?D.h:D.w,h=r%2?D.w:D.h,L=[];for(let b=0;b<h;b++)for(let a=0;a<w;a++)L.push([i+a,j+b]);return L}
  poser(k,i,j,r=0,plus){const o={k,i,j,r,...plus};this.obj.push(o);for(const[a,b]of this.cases(k,i,j,r))this.O.set(b*this.N+a,o);return o}
  retirer(o){this.obj.splice(this.obj.indexOf(o),1);for(const[a,b]of this.cases(o.k,o.i,o.j,o.r))this.O.delete(b*this.N+a)}
  centre(o){const D=OBJ[o.k],w=o.r%2?D.h:D.w,h=o.r%2?D.w:D.h;let x=this.x(o.i+w/2-.5),z=this.z(o.j+h/2-.5);if(D.bord&&this.Pth[o.j*this.N+o.i]){const a=o.r*Math.PI/2;x-=Math.sin(a)*1.02;z-=Math.cos(a)*1.02}return[x,z]}
  bati(i,j){const o=this.O.get(j*this.N+i);return o&&!OBJ[o.k].nat&&OBJ[o.k].plein}
  bloque(i,j){const o=this.O.get(j*this.N+i);return o&&OBJ[o.k].plein}
  /* --- arêtes : "i,j,0" bord nord de la case, "i,j,1" bord ouest --- */
  entre(i,j,a,b){return a==i?(b<j?`${i},${j},0`:`${i},${b},0`):(a<i?`${i},${j},1`:`${a},${j},1`)}
  mur(i,j,a,b){return this.F.get(this.entre(i,j,a,b))}
  flood(s,out,id){const N=this.N,st=[s],L=[];out[s]=id;while(st.length){const c=st.pop();L.push(c);const i=c%N,j=c/N|0;for(const[a,b]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){if(!this.ok(a,b))continue;const q=b*N+a;if(out[q]!=-1||this.mur(i,j,a,b))continue;out[q]=id;st.push(q)}}return L}
  zones(){const N=this.N,o=new Int16Array(N*N).fill(-1);this.flood(this.ej*N+this.ei,o,9999);const c=[];for(let q=0;q<N*N;q++)if(o[q]==-1)c.push(this.flood(q,o,c.length));return{o,c}}
  majEnclos(){const N=this.N,{o,c}=this.zones(),old=this.E,prev=new Map(this.enclos.map(e=>[e.id,e])),pris=new Set();const L=c.map((cells,q)=>({cells,q})).sort((a,b)=>b.cells.length-a.cells.length);const neufs=[];
    for(const z of L){const n={};for(const s of z.cells)if(old[s]>=0)n[old[s]]=(n[old[s]]||0)+1;let b=-1,bn=0;for(const k in n)if(n[k]>bn&&!pris.has(+k)){b=+k;bn=n[k]}let e=b>=0?prev.get(b):null;if(!e){let id=0;while(prev.has(id)||pris.has(id))id++;e={id,nom:'Enclos '+(id+1),food:100,sale:0,repro:true}}pris.add(e.id);e.cells=z.cells;neufs.push(e)}
    this.enclos=neufs.sort((a,b)=>a.id-b.id);this.E.fill(-1);for(const e of this.enclos)for(const s of e.cells)this.E[s]=e.id;
    for(const e of this.enclos){e.set=new Set(e.cells);e.eau=0;e.sols={};e.types={};e.bords=[];e.deco=0;e.jeux=0;e.abri=0;e.libre=[];e.libreEau=[];let g=null,gs=-1;const seen=new Set;for(const s of e.cells){const i=s%N,j=s/N|0,t=this.t(i,j);e.sols[t]=(e.sols[t]||0)+1;if(t==EAU)e.eau++;const O=this.O.get(s);if(O&&!seen.has(O)){seen.add(O);const D=OBJ[O.k];if(D.nat)e.deco++;if(D.jeu)e.jeux++;if(D.abri)e.abri++}if(!this.bloque(i,j))(t==EAU?e.libreEau:e.libre).push(s);
        for(const[a,b]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){const f=this.mur(i,j,a,b);if(!f)continue;const key=this.entre(i,j,a,b);e.bords.push(key);e.types[f.t]=(e.types[f.t]||0)+1;if(this.ok(a,b)&&this.E[b*N+a]==-1&&!this.eau(a,b)&&!this.bloque(a,b)&&!this.bloque(i,j)){const sc=(this.Pth[b*N+a]?4:0)+(t==EAU?0:2)+hash2(i,j,4);if(sc>gs){gs=sc;g={key,in:s,out:b*N+a}}}}}
      e.gate=g;e.auge=null;if(g&&e.libre.length){const[gi,gj]=[g.in%N,g.in/N|0];let bd=1e9;for(const s of e.libre){const d=Math.abs(s%N-gi)+Math.abs((s/N|0)-gj);if(d<bd&&d>=1){bd=d;e.auge=s}}if(e.auge==null)e.auge=e.libre[0]}
      const V=new Set;for(const k of e.bords){const[i,j]=k.split(',').map(Number);for(let b=j-3;b<=j+2;b++)for(let a=i-3;a<=i+2;a++)if(this.ok(a,b)&&this.Pth[b*N+a]&&this.E[b*N+a]==-1)V.add(b*N+a)}e.vues=[...V]}
    this.champs.clear()}
  /* Champ de distances ; mode 0 visiteurs (chemins), 1 personnel (tout l'extérieur) */
  champ(d,mode){const k=mode+':'+d;let f=this.champs.get(k);if(f)return f;const N=this.N;f=new Uint16Array(N*N).fill(65535);if(this.champs.size>260)this.champs.clear();const q=[d];f[d]=0;for(let h=0;h<q.length;h++){const c=q[h],i=c%N,j=c/N|0,v=f[c]+1;for(const[a,b]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){if(!this.ok(a,b))continue;const s=b*N+a;if(f[s]!=65535||this.mur(i,j,a,b))continue;if(mode?(this.E[s]!=-1||(this.eau(a,b)&&!this.Pth[s])||this.bloque(a,b)):!this.Pth[s]||this.E[s]!=-1)continue;f[s]=v;q.push(s)}}this.champs.set(k,f);return f}
  /* --- reconstruction visuelle --- */
  vider(k){for(const m of this.im[k]||[]){this.dyn.remove(m);m.dispose?.();if(m.propre)m.geometry.dispose()}this.im[k]=[]}
  majTout(){this.majEnclos();this.majChemins();this.majBarrieres();this.majObjets()}
  majChemins(){this.vider('ch');const N=this.N,L=[[],[],[],[],[]],K=[],Q=[];for(let s=0;s<N*N;s++){const t=this.Pth[s];if(!t)continue;const i=s%N,j=s/N|0;L[t].push([this.x(i),0,this.z(j),0]);const w=this.eau(i,j);if(w)Q.push([this.x(i),0,this.z(j),0]);
      for(const[a,b,r]of[[i+1,j,1],[i-1,j,1],[i,j+1,0],[i,j-1,0]]){const p=this.ok(a,b)&&this.Pth[b*N+a];if(p||(j==N-1&&b==N))continue;(t==4?(w?Q.rail=Q.rail||[]:null):K)?.push([this.x(i)+(a-i)*1.46,0,this.z(j)+(b-j)*1.46,r?Math.PI/2:0])}}
    if(!this.mCh){this.mCh=[1,2,3,4].map(i=>new THREE.MeshStandardMaterial({map:TX['c'+i],roughness:.92,envMapIntensity:.5}));this.gCh=new THREE.BoxGeometry(3.001,.5,3.001);this.gCh.translate(0,-.17,0);this.gK=toGeo(mergeParts([bx(3.04,.26,.14,0,.03,0,'#b7b1a2')]));this.gQ=toGeo(mergeParts([[-1.3,-1.3],[1.3,-1.3],[1.3,1.3],[-1.3,1.3]].map(q=>cy(.11,.13,4.4,q[0],-2.1,q[1],'#6d4c2e',8))));this.gR=toGeo(mergeParts([cy(.05,.06,1.1,-1.4,.55,0,'#7f5a36',7),cy(.05,.06,1.1,0,.55,0,'#7f5a36',7),cy(.04,.04,3,0,1.05,0,'#96703f',7,[0,0,Math.PI/2]),cy(.03,.03,3,0,.6,0,'#96703f',7,[0,0,Math.PI/2])]))}
    for(let t=1;t<5;t++)if(L[t].length)this.im.ch.push(...this.inst([{geo:this.gCh,mat:this.mCh[t-1],ns:1}],L[t],this.dyn));if(K.length)this.im.ch.push(...this.inst([{geo:this.gK,mat:matObj(),ns:1}],K,this.dyn));if(Q.length)this.im.ch.push(...this.inst([{geo:this.gQ,mat:matObj()}],Q,this.dyn));if(Q.rail)this.im.ch.push(...this.inst([{geo:this.gR,mat:matObj()}],Q.rail,this.dyn))}
  posArete(k){const[i,j,d]=k.split(',').map(Number);return d?[this.x(i)-1.5,this.z(j),Math.PI/2]:[this.x(i),this.z(j)-1.5,0]}
  majBarrieres(){this.vider('ba');const L={},gates=new Set(this.enclos.map(e=>e.gate?.key));for(const[k,f]of this.F){const t=gates.has(k)?'portail':f.t,[x,z,r]=this.posArete(k);(L[t]=L[t]||[]).push([x,0,z,r,1,f.hp])}
    for(const t in L){const M=this.inst(barGeo(t),L[t],this.dyn);const C=new C3;L[t].forEach((q,i)=>{const v=.35+.65*clamp(q[5]/60,0,1);C.setRGB(v,v*.96+.0,v*.92);M[0].setColorAt(i,C)});this.im.ba.push(...M)}
    // toits de volière et mangeoires
    const T=[],A0=[],V=[];for(const e of this.enclos){if(this.volOk(e))for(const s of e.cells)T.push([this.x(s%this.N),5,this.z(s/this.N|0),0]);if(e.auge!=null&&e.esp&&!ESP[e.esp].eau.startsWith('aqua'))(ESP[e.esp].danger>1&&e.esp!='hippopotame'&&e.esp!='rhinoceros'?V:A0).push([this.x(e.auge%this.N),0,this.z(e.auge/this.N|0),0])}
    if(T.length){if(!this.gToit){const g=new THREE.PlaneGeometry(3,3).rotateX(-Math.PI/2),u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,u.getX(i)*2,u.getY(i)*2);this.gToit=g;this.gTb=toGeo(mergeParts([cy(.025,.025,3,0,0,1.5,'#2f5a48',5,[0,0,Math.PI/2]),cy(.025,.025,3,1.5,0,0,'#2f5a48',5,[Math.PI/2,0,0])]))}this.im.ba.push(...this.inst([{geo:this.gToit,mat:barGeo('voliere')[1].mat,ns:1},{geo:this.gTb,mat:matObj(),ns:1}],T,this.dyn))}
    for(const[A,k,C]of[[A0,'gAuge',['#e2c465','#8fae45','#d98a3a']],[V,'gViande',['#b8433a','#cf6a5c','#8f2f2a']]])if(A.length){if(!this[k])this[k]=toGeo(mergeParts([bx(1.7,.3,.75,0,.28,0,'#8a6540'),bx(1.5,.1,.56,0,.42,0,C[0]),...[-.7,.7].map(x=>bx(.14,.3,.7,x,.1,0,'#6d4c2e')),...Array.from({length:14},(_,i)=>sp(.09,-.6+i*.092,.48,(i%3-1)*.14,C[i%3],[1.3,.8,1]))]));this.im.ba.push(...this.inst([{geo:this[k],mat:matObj()}],A,this.dyn))}}
  volOk(e){const k=Object.keys(e.types);return k.length==1&&k[0]=='voliere'}
  majObjets(quoi){const N=this.N;if(quoi!='nature'){this.vider('ob');const L={};for(const o of this.obj){const D=OBJ[o.k];if(D.nat)continue;const[x,z]=this.centre(o),y=this.Pth[o.j*N+o.i]?.09:0;(L[o.k]=L[o.k]||[]).push([x,y,z,o.r*Math.PI/2,1]);
        if(D.enseigne){const s=new THREE.Mesh(D.gE||(D.gE=new THREE.PlaneGeometry(D.enseigne[1],D.enseigne[1]*.22)),D.mE||(D.mE=new THREE.MeshStandardMaterial({map:tex(panneau(D.enseigne[0],D.enseigne[4])),roughness:.6})));const a=o.r*Math.PI/2,f=D.enseigne[3];s.position.set(x+Math.sin(a)*f,D.enseigne[2],z+Math.cos(a)*f);s.rotation.y=a;this.dyn.add(s);this.im.ob.push(s)}
        if(D.boutique&&o.theme&&ESP[o.theme]){const M=modele(o.theme,true,true),f=new THREE.Mesh(M.near,M.mat),e=1.5/M.size;f.scale.setScalar(e);const aq=M.meta.plan=='fish'||M.meta.plan=='turtle';f.position.set(x,D.toit+(aq?.35:0),z);f.rotation.y=o.r*Math.PI/2+.5;f.castShadow=true;this.dyn.add(f);this.im.ob.push(f)}}
      for(const k in L)this.im.ob.push(...this.inst([{geo:objGeo(k),mat:matObj()}],L[k],this.dyn));
      // halos
      const lam=(L.lampadaire||[]).map(q=>[q[0],.13,q[2],0,1]);if(lam.length){if(!this.gHalo){this.gHalo=new THREE.CircleGeometry(4.2,24).rotateX(-Math.PI/2);this.mHalo=new THREE.MeshBasicMaterial({map:tex(cvs(128,128,x=>{const g=x.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(255,205,120,.75)');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(0,0,128,128)})),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:0})}const m=this.inst([{geo:this.gHalo,mat:this.mHalo,ns:1}],lam,this.dyn);m[0].renderOrder=3;this.im.ob.push(...m)}}
    if(quoi!='objets'){this.vider('na');const L={};for(const o of this.obj)if(OBJ[o.k].nat){const s=o.s||1;(L[o.k]=L[o.k]||[]).push([this.x(o.i)+(o.a&&o.k!='fleurs'?(hash2(o.i,o.j,1)-.5)*1.2:0),0,this.z(o.j)+(o.a&&o.k!='fleurs'?(hash2(o.i,o.j,2)-.5)*1.2:0),o.r*1.57+hash2(o.i,o.j,6)*6,s])}for(const k in L)this.im.na.push(...this.planter(k,L[k],this.dyn))}}
  sauver(){const N=this.N;let s='',p='';for(let j=0;j<N;j++)for(let i=0;i<N;i++)s+=String.fromCharCode(65+this.t(i,j));for(const v of this.Pth)p+=v;return{sols:s,ch:p,objets:this.obj.map(o=>({...o})),bar:[...this.F].map(([k,f])=>[k,f.t,Math.round(f.hp)]),enclos:this.enclos.map(e=>({id:e.id,nom:e.nom,food:e.food,sale:e.sale,repro:e.repro,esp:e.esp,c:e.cells[0]}))}}
  charger(d){[...d.ch].forEach((v,i)=>this.Pth[i]=+v);for(const o of d.objets){const{k,i,j,r,...p}=o;if(OBJ[k])this.poser(k,i,j,r,p)}for(const[k,t,hp]of d.bar)this.F.set(k,{t,hp});this.majEnclos();for(const s of d.enclos){const e=this.enclos.find(q=>q.set.has(s.c));if(e)Object.assign(e,{nom:s.nom,food:s.food,sale:s.sale,repro:s.repro,esp:s.esp})}}
  detruire(){this.sc.traverse(o=>{if(o.isInstancedMesh)o.dispose()});this.gSol?.dispose();this.tSplat?.dispose();this.tEau?.dispose()}
}
function voiture(c){return[bx(1.75,.55,4,0,.55,0,c,0,2),bx(1.55,.5,2.1,0,1,-.15,c,0,2),bx(1.58,.36,1.7,0,1.02,-.15,'#1f2a33',0,2),bx(1.35,.36,2.16,0,1.02,-.15,'#1f2a33',0,2),...[[-.8,1.25],[.8,1.25],[-.8,-1.25],[.8,-1.25]].flatMap(q=>[cy(.33,.33,.24,q[0],.33,q[1],'#17181a',14,[0,0,Math.PI/2]),cy(.17,.17,.26,q[0],.33,q[1],'#b9bec2',10,[0,0,Math.PI/2],2)]),bx(.35,.16,.06,-.6,.62,2,'#fff6da',0,2),bx(.35,.16,.06,.6,.62,2,'#fff6da',0,2),bx(.35,.14,.06,-.6,.65,-2,'#b3201c',0,2),bx(.35,.14,.06,.6,.65,-2,'#b3201c',0,2)]}
function panneau(t,c='#2f6f5e'){return cvs(512,112,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.strokeStyle='#ffe9b0';x.lineWidth=6;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#fff6dd';x.textAlign='center';x.textBaseline='middle';let s=66;do{x.font=`800 ${s}px "Baloo 2",sans-serif`;s-=3}while(x.measureText(t).width>w-50);x.fillText(t,w/2,h/2+5)})}
