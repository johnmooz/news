/* ===== Personnages (instances) ===== */
class Foule{
  constructor(sc,max){this.max=max;this.p={};const mk=(k,parts,ombre=1,n=1)=>{const g=parts.isBufferGeometry?parts:toGeo(mergeParts(parts)),m=new THREE.InstancedMesh(g,matObj(),max*n);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(max*n*3).fill(1),3);m.frustumCulled=false;m.castShadow=!!ombre;m.receiveShadow=true;m.count=0;sc.add(m);this.p[k]=m};
    const lathe=(pts,sz=1)=>{const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),12);g.scale(1,1,sz);return g};
    mk('torse',[{geo:lathe([[0,-.06],[.155,-.05],[.165,.04],[.145,.18],[.165,.34],[.19,.46],[.15,.55],[.06,.6],[0,.6]],.66),color:'#fff'}]);
    mk('jupe',[{geo:lathe([[.15,.1],[.17,0],[.26,-.4],[.24,-.4],[.1,.05]],.8),color:'#fff'}]);
    mk('tete',[cy(.052,.06,.12,0,.02,0,'#e8e8e8',9),sp(.128,0,.17,.012,'#fff',[.9,1.08,.98]),sp(.022,0,.155,.138,'#f3dcd2',[.9,1.1,1.1]),...[-.045,.045].flatMap(x=>[sp(.021,x,.195,.117,'#ffffff',[1,1,.5],2),sp(.012,x,.194,.128,'#1b120d',[1,1,.5],2),bx(.036,.008,.01,x,.232,.12,'#5a4034')]),bx(.05,.01,.01,0,.098,.121,'#a8443c'),...[-.118,.118].map(x=>sp(.027,x,.17,0,'#f3e4dc',[.5,1,.8]))]);
    mk('chCourt',[{geo:(()=>{const g=new THREE.SphereGeometry(.143,16,10,0,TAU,0,1.75);g.rotateX(-.42);g.scale(.93,1.05,1.02);g.translate(0,.188,-.006);return g})(),color:'#fff'}]);
    mk('chLong',[{geo:(()=>{const g=new THREE.SphereGeometry(.146,16,10,0,TAU,0,1.8);g.rotateX(-.45);g.scale(.96,1.06,1.03);g.translate(0,.188,-.006);return g})(),color:'#fff'},{geo:xf(new THREE.CapsuleGeometry(.1,.2,4,10),[0,.05,-.075],[.12,0,0],[1.15,1,.55]),color:'#eee'}]);
    mk('casq',[{geo:(()=>{const g=new THREE.SphereGeometry(.152,16,8,0,TAU,0,1.5);g.scale(.95,.92,1.02);g.translate(0,.215,0);return g})(),color:'#fff'},bx(.2,.018,.15,0,.232,.175,'#e8e8e8',[.14,0,0]),sp(.016,0,.357,0,'#ddd')]);
    mk('manche',[{geo:xf(new THREE.CapsuleGeometry(.052,.17,4,9),[0,-.12,0]),color:'#fff'}],1,2);
    mk('avant',[{geo:taper([[0,-.22,0],[0,-.36,.02],[0,-.47,.05]],.04,.033,4,8),color:'#fff'},sp(.043,0,-.51,.06,'#fff',[.8,1.2,1])],1,2);
    mk('cuisse',[{geo:taper([[0,.03,0],[0,-.2,.008],[0,-.42,0]],.088,.066,5,9),color:'#fff'}],1,2);
    mk('mollet',[{geo:taper([[0,.02,0],[0,-.2,-.008],[0,-.4,0]],.066,.048,5,9),color:'#fff'},bx(.095,.075,.23,0,-.42,.05,'#3b3430')],1,2);
    mk('ballon',[sp(.2,0,.78,0,'#fff',[1,1.2,1],2),co(.035,.05,0,.52,0,'#ddd',7),cy(.005,.005,.9,0,.08,0,'#f2f2f2',3)]);
    mk('objet',[co(.04,.13,0,.03,0,'#d9a25a',8,[Math.PI,0,0]),sp(.055,0,.13,0,'#fff')],0);
    mk('outil',[cy(.014,.014,1.25,0,.1,0,'#a97a48',6),bx(.3,.06,.08,0,-.52,0,'#e5c04a'),bx(.28,.12,.05,0,-.6,0,'#caa23a')]);
    this.n={};this.B=new M4;this.A=new M4;this.D=new M4;this.c=new C3}
  debut(){for(const k in this.p)this.n[k]=0}
  put(k,m,c){const p=this.p[k],i=this.n[k]++;if(i>=p.instanceMatrix.count){this.n[k]--;return}p.setMatrixAt(i,m);const a=p.instanceColor.array;a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}
  /* q : {x,y,z,h,s,ph,w(vitesse 0..1),assis,l:look} */
  un(q){const B=this.B,A=this.A,D=this.D,L=q.l,s=q.s,w=q.w,assis=q.assis?1:0,p=q.ph,hanche=assis?.5:.86+Math.abs(Math.cos(p))*.018*w;
    _e.set(0,q.h,0);B.compose(_v.set(q.x,q.y,q.z),_q.setFromEuler(_e),_s.set(s*(L.gros||1),s,s*(L.gros||1)));
    const J=(k,x,y,z,rx,rz,c,sc=1,ry=0)=>{_e.set(rx,ry,rz||0);D.compose(_v.set(x,y,z),_q.setFromEuler(_e),_s.set(sc,sc,sc));A.multiplyMatrices(B,D);this.put(k,A,c)};
    const lean=w>1.2?.18:.03,tz=assis?-.04:0;J('torse',0,hanche,tz,lean,0,L.haut);if(L.jupe&&!assis)J('jupe',0,hanche+.02,0,0,0,L.bas);
    const ty=hanche+.57,te=s<1.3&&L.enfant?1.22:1;const la=q.la||0;J('tete',0,ty,.03+tz,q.lx||0,0,L.peau,te,la);J(L.chl?'chLong':'chCourt',0,ty,.03+tz,q.lx||0,0,L.chev,te,la);if(L.casq)J('casq',0,ty,.03+tz,q.lx||0,0,L.casq,te,la);
    const S=Math.sin(p)*.46*Math.min(1.25,w);for(const d of[1,-1]){const a=S*d,x=.082*d;
      const hp=assis?-1.45:-a,kn=assis?1.45:Math.max(0,Math.cos(p+(d>0?0:Math.PI)))*.85*Math.min(1,w);J('cuisse',x,hanche,tz,hp,0,L.bas);
      const cx=x,cyy=hanche-Math.cos(hp)*.42,cz=tz-Math.sin(hp)*.42;J('mollet',cx,cyy,cz,hp+kn,0,L.short?L.peau:L.bas);
      let ar=a*.85-(assis?.7:0),az=.1*d;if(q.bras==1&&d>0){ar=-2.5+Math.sin(q.t*7)*.25;az=.25}if(q.bras==2)ar=-1.15+Math.sin(q.t*6+d)*.35;if(q.main&&d<0)ar=-.95;if(L.ballon&&d>0){ar=-.45}
      J('manche',.195*d,hanche+.48,tz,ar,az,L.haut);J('avant',.195*d,hanche+.48,tz,ar,az,L.manchel?L.haut:L.peau);
      if(q.main&&d<0)J('objet',-.2,hanche+.48-Math.cos(ar)*.5,tz-Math.sin(ar)*.5+.05,0,0,q.main);
      if(L.ballon&&d>0)J('ballon',.21,hanche+.48-Math.cos(ar)*.45+.35,tz-Math.sin(ar)*.5,Math.sin(q.t*1.3)*.1,Math.cos(q.t*1.1)*.1,L.ballon);
      if(L.outil&&d>0)J('outil',.26,hanche+.12,.26+(q.bras==2?Math.sin(q.t*6)*.15:0),q.bras==2?-.35:-.12,0,this.blanc||(this.blanc=col('#fff')))}}
  fin(){for(const k in this.p){const m=this.p[k],n=this.n[k];m.count=n;if(n){m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,n*16);m.instanceMatrix.needsUpdate=true;m.instanceColor.clearUpdateRanges();m.instanceColor.addUpdateRange(0,n*3);m.instanceColor.needsUpdate=true}}}
}
const PAL={peau:['#f3cfb3','#e8b896','#d39a72','#a86f4a','#7c4d32','#f6d9c4'],chev:['#2a1c14','#4a2f1c','#7a4f2a','#b98546','#d9b872','#1a1514','#8c8780','#9c3f1e'],haut:['#e8453c','#f5b921','#2b7bb9','#3fa66a','#f3efe6','#8e5bd0','#f07ab0','#33414e','#f28c3a','#6cc0c9','#b7cf55'],bas:['#2f4a6d','#3a3f47','#7a6248','#b9a27c','#5a6b4a','#8b3f4a','#e4ded0']};
const PALC=Object.fromEntries(Object.entries(PAL).map(([k,v])=>[k,v.map(c=>col(c))]));
const allure=()=>({haut:pick(PALC.haut),bas:pick(PALC.bas),peau:pick(PALC.peau),chev:pick(PALC.chev),chl:Math.random()<.45,jupe:Math.random()<.2,short:Math.random()<.4,gros:rand(.93,1.12),manchel:Math.random()<.35,enfant:false});
/* Gouttes, éclaboussures, cœurs */
class Particules{constructor(sc){this.m=new THREE.InstancedMesh(new THREE.SphereGeometry(.07,6,5),new THREE.MeshStandardMaterial({roughness:.2,emissiveIntensity:.3}),400);this.m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(1200).fill(1),3);this.m.frustumCulled=false;this.l=[];sc.add(this.m)}
  jet(x,y,z,n,v,c='#dff4fb',g=9,s=1){for(let i=0;i<n&&this.l.length<400;i++){const a=rand(TAU),r=rand(v*.6);this.l.push({x,y,z,vx:Math.cos(a)*r,vy:rand(v*.4,v),vz:Math.sin(a)*r,t:rand(.5,1.1),g,c:col(c),s:s*rand(.5,1.4)})}}
  maj(dt){this.l=this.l.filter(p=>(p.t-=dt)>0);this.l.forEach((p,i)=>{p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;const s=p.s*Math.min(1,p.t*3);this.m.setMatrixAt(i,_m.compose(_v.set(p.x,p.y,p.z),_q.identity(),_s.set(s,s,s)));this.m.setColorAt(i,p.c)});this.m.count=this.l.length;this.m.instanceMatrix.needsUpdate=true;this.m.instanceColor.needsUpdate=true}}
