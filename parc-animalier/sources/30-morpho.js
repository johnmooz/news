/* ===== Plans corporels ===== */
const SPH=(r,a=10,b=8)=>new THREE.SphereGeometry(r,a,b);
function oeil(S,b,o,dir,r,iris='#2a1608',fendu=false){for(const s of[1,-1]){const h=S.hit(o,[dir[0]*s,dir[1],dir[2]]),n=h.n,p=h.p;
  const P=k=>p.map((v,i)=>v+n[i]*r*k);
  S.add(b,xf(SPH(r*1.22,10,8),P(-.5)),'#15100c',1);{const c=new C3,t=[0,0,0];let w=0;for(const q of S.prims){const e=Math.exp(-S.d1(q,...p)/(r*.8));c.r+=0;t[0]+=q.col.r*e;t[1]+=q.col.g*e;t[2]+=q.col.b*e;w+=e}c.setRGB(t[0]/w*.8,t[1]/w*.8,t[2]/w*.8);const pau=new THREE.SphereGeometry(r*1.2,12,5,0,TAU,0,1.12);pau.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),new V3(n[0]*.25,1,n[2]*.25-.25).normalize()));S.add(b,xf(pau,P(-.1)),c,1)}S.add(b,xf(SPH(r,12,9),P(-.12)),iris,2);
  const f=[n[0]*.8,n[1]*.6,n[2]+.25],l=Math.hypot(...f),e=p.map((v,i)=>v+n[i]*r*-.12+f[i]/l*r*.62);
  S.add(b,xf(SPH(r*.52,8,7),e,[0,0,0],fendu?[.6,1.15,.8]:[1,1,1]),'#050404',2);
  S.add(b,xf(SPH(r*.2,6,5),[e[0]+n[0]*r*.38,e[1]+r*.42,e[2]+r*.3]),'#ffffff',3)}}
/* touffes de poils : pts [{p,d}] */
function poils(S,b,list,len,w,c,c2){const one=(list,w)=>{const parts=[];for(const{p,d,l=1}of list){const L=len*l*rand(.8,1.2),D=new V3(...d).normalize(),g=new THREE.ConeGeometry(w*rand(.8,1.2),L,4,2);g.translate(0,L*.42,0);
  const P=g.attributes.position;for(let i=0;i<P.count;i++){const t=clamp(P.getY(i)/L,0,1);P.setZ(i,P.getZ(i)*.45+t*t*L*.12)}g.computeVertexNormals();
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),D));g.translate(...p);parts.push({geo:g,color:col(c).clone().lerp(col(c2||c),Math.random())})}return toGeo(mergeParts(parts))};
  if(list.length)S.add(b,one(list,w),'#fff',1,one(list.filter((_,i)=>i%4==0),w*2.1),1)}
function oreilles(S,b,o,p,cMain){for(const s of[1,-1]){const e=p.ear,h=S.hit(o,[e.d[0]*s,e.d[1],e.d[2]]);const q=h.p.map((v,i)=>v-h.n[i]*e.h*.12);
  if(e.t=='round'){S.add(b,xf(SPH(e.h*.55,12,8),[q[0],q[1]+e.h*.25,q[2]],[-.15,s*.35,-s*.3],[1,1,.42]),e.c||cMain);S.add(b,xf(SPH(e.h*.4,10,7),[q[0]+s*.03*e.h,q[1]+e.h*.25,q[2]+e.h*.13],[-.15,s*.35,-s*.3],[1,1,.35]),e.ci||'#6b4a3c')}
  else S.add(b,xf(leaf(e.w,e.h,e.cup??.6,e.rd??.8,e.w*.12,e.c||cMain,e.ci||'#8a6456'),q,[e.rx??-.1,s*(e.ry??.5),-s*(e.rz??.45)]),'#fff')}}

function quad(p){
  const S=new Sculpt(p.k??.1*(p.sh)),{L,sh,hh}=p,hz=-L/2,sz=L/2,c=p.c,cl=p.cl||c,cr=p.cr,br=p.br??cr,rr=p.rr??cr*.92,wx=p.wx??.82,G=p.gait||'walk';
  S.bone('root',null,0,0,0);S.bone('hip','root',0,hh,hz*.7);S.bone('chest','hip',0,(sh+hh)/2,0);
  const nb=[0,sh+(p.ny??cr*.3),sz+(p.nz??cr*.25)],n=p.n,hb=[0,nb[1]+n[0],nb[2]+n[1]];S.bone('neck','chest',...nb);
  let par='neck';if(p.neck2){S.bone('neck2','neck',0,(nb[1]+hb[1])/2,(nb[2]+hb[2])/2);par='neck2'}
  S.bone('head',par,...hb);
  // torse
  const mid=[0,(sh+hh)/2-(p.sag??0),0];
  S.cone('hip',[0,hh,hz],mid,rr,br,c,{sx:wx});S.cone('chest',mid,[0,sh,sz],br,cr,c,{sx:wx});
  if(p.cb)S.cone('chest',[0,mid[1]-br*.42,hz*.5],[0,sh-cr*.42,sz*.8],br*.62,cr*.62,p.cb,{sx:wx});
  // encolure
  const N0=p.nr[0],N1=p.nr[1],nm=[0,(nb[1]+hb[1])/2+(p.arch??0),(nb[2]+hb[2])/2-(p.archz??0)],cn=p.cn||c;
  S.cone('neck',[0,sh+cr*.05,sz*.75],nm,N0,(N0+N1)/2,cn,{sx:p.nwx??.72});S.cone(par,nm,hb,(N0+N1)/2,N1,cn,{sx:p.nwx??.72});
  // pattes
  const fw=p.w,fy=p.foot.r,bw=p.wb??fw,lu=p.lu,ll=p.ll,lf=p.lf??ll*.82,ey=sh-cr*.95,ky=p.ky??Math.max(ey*.52,fy*2),kH=S.k;
  const fz=sz-(p.fz??0),pl=p.pl;
  for(const s of[1,-1]){const q=s>0?'L':'R',x=s*fw,k=lu*.7;
    S.bone('f'+q,'chest',x*.8,sh-cr*.2,fz);S.bone('g'+q,'f'+q,x,ky,fz+lu*.1);
    S.cone('f'+q,[x*.72,sh-cr*.25,fz-.02*sh],[x,ey,fz-lu*.35],lu*1.45,lu,c,{k:kH});S.cone('f'+q,[x,ey,fz-lu*.35],[x,ky,fz+lu*.12],lu,ll*1.12,cl,{k});
    S.cone('g'+q,[x,ky,fz+lu*.12],[x,fy*1.3,fz],ll*1.05,lf,cl,{k:k*.7});
    const X=s*bw,T=hh;S.bone('h'+q,'hip',X*.7,hh,hz+rr*.15);
    const kn=pl?[X,hh*.52,hz+.16*hh]:[X*1.02,hh*.63,hz+.20*hh],hk=pl?[X,fy*1.9,hz-.02*hh]:[X,hh*.35,hz-.13*hh],ft=[X,fy*1.3,hz-(pl?0:.07*hh)];
    S.bone('i'+q,'h'+q,...(pl?kn:hk));
    S.cone('h'+q,[X*.62,hh-rr*.05,hz+rr*.2],kn,rr*(p.th??.72),lu*1.15,c,{k:kH});
    if(pl){S.cone('i'+q,kn,ft,lu*1.1,lf*1.1,cl,{k})}else{S.cone('h'+q,kn,hk,lu*1.08,ll*1.05,cl,{k});S.cone('i'+q,hk,ft,ll*1.05,lf,cl,{k:k*.6})}
    const F=p.foot,put=(bn,f)=>{const cf=F.c||'#2b2320';
      if(F.t=='sabot'){S.cone(bn,[f[0],fy*1.3,f[2]],[f[0],fy*.95,f[2]+fy*.25],lf*1.12,lf*1.15,cl,{k:.01});const g=new THREE.CylinderGeometry(F.r*.72,F.r*1.05,F.r*1.05,12);S.add(bn,xf(g,[f[0],F.r*.5,f[2]+F.r*.35],[-.12,0,0]),cf);if(F.fendu)S.add(bn,xf(new THREE.BoxGeometry(F.r*.12,F.r*.9,F.r*.8),[f[0],F.r*.45,f[2]+F.r*1.05]),'#0c0908')}
      else if(F.t=='patte'){S.ball(bn,[f[0],F.r*.72,f[2]+F.r*.7],[F.r,F.r*.72,F.r*1.45],F.cp||cl,{k:lf*.8});
        for(let i=-1.5;i<=1.5;i++){S.ball(bn,[f[0]+i*F.r*.5,F.r*.5,f[2]+F.r*(2-Math.abs(i)*.18)],[F.r*.3,F.r*.42,F.r*.42],F.cp||cl,{k:F.r*.12});if(F.gr)S.add(bn,xf(new THREE.ConeGeometry(F.r*.11,F.r*F.gr,5),[f[0]+i*F.r*.5,F.r*.36,f[2]+F.r*(2.35-Math.abs(i)*.18+F.gr*.3)],[1.9,0,0]),cf)}}
      else{S.cone(bn,[f[0],F.r*.8,f[2]],[f[0],F.r*.45,f[2]+F.r*.12],F.r*.98,F.r*1.05,cl,{k:lf*.6});for(let i=-1;i<=1;i++)S.add(bn,xf(SPH(F.r*.27,8,6),[f[0]+i*F.r*.52,F.r*.3,f[2]+F.r*(1.03-Math.abs(i)*.14)],[0,0,0],[1,1,.6]),cf)}};
    put('g'+q,[x,0,fz]);put('i'+q,ft)}
  // tête
  const H=p.hd,dr=H.drop??.6,dv=[0,-Math.sin(dr),Math.cos(dr)],sk=[0,hb[1]+(H.up??H.r*.15),hb[2]+H.r*.35],ch=H.c||c,cm=H.cm||ch,tip=[0,sk[1]+dv[1]*H.l,sk[2]+dv[2]*H.l],hk2=H.k??H.r*.5;
  S.ball('head',sk,[H.r*(H.wx??.86),H.r,H.r*1.12],ch,{k:hk2});
  S.cone('head',[0,sk[1]+dv[1]*H.r*.3,sk[2]+dv[2]*H.r*.3],tip,H.r*.74,H.mr,cm==ch?ch:cm,{sx:H.mx??.85,k:hk2});
  if(H.nose!==0)S.cone('head',[0,sk[1]+H.r*.32,sk[2]+H.r*.3],[0,tip[1]+H.mr*.45,tip[2]-H.mr*.1],H.r*.52,H.mr*.62,ch,{sx:H.mx??.85,k:hk2*.7});
  S.bone('jaw','head',0,sk[1]-H.r*.35,sk[2]);
  S.cone('jaw',[0,sk[1]-H.r*.45,sk[2]+H.r*.05],[0,tip[1]-H.mr*(H.jd??.62),tip[2]-H.mr*.35],H.r*.5,H.mr*.6,H.cj||cm,{sx:.85,k:H.jk??H.mr*.35});
  if(H.joue)S.both(s=>S.ball('head',[s*H.r*.55,sk[1]-H.r*.25,sk[2]+H.r*.25],H.r*H.joue,H.cjo||ch,{k:hk2}));
  if(H.mous)S.both(s=>S.ball('head',[s*H.mr*.42,tip[1]-H.mr*.25,tip[2]+H.mr*.2],[H.mr*.62,H.mr*.55,H.mr*.65],H.mous,{k:H.mr*.25}));
  if(H.truffe){const t=S.hit([0,tip[1]+H.mr*.1,tip[2]-H.mr*.3],[0,.35,1]);S.add('head',xf(SPH(H.truffe,10,8),[0,t.p[1],t.p[2]-H.truffe*.2],[0,0,0],[1.25,.85,.8]),H.ct||'#120d0c',2)}
  else if(H.nar!==0)S.both(s=>{const t=S.hit([0,tip[1]+H.mr*.15,tip[2]-H.mr*.35],[s*.55,.3,1]);S.add('head',xf(SPH(H.nar||H.mr*.2,8,6),t.p.map((v,i)=>v-t.n[i]*(H.nar||H.mr*.2)*.5),[.4,s*.5,s*.4],[.75,1.25,.8]),'#140d0b',1)});
  const eo=[0,sk[1]+H.r*(H.ey??.12),sk[2]+H.r*.1];oeil(S,'head',eo,H.ed||[1,.25,.75],H.eye||H.r*.17,H.iris,H.fendu);
  p._sk=sk;p._tip=tip;p._hb=hb;p._nb=nb;
  // queue
  const T=p.tail;if(T){const a=[0,hh+rr*(T.y??.45),hz-rr*.75],d=T.d||[-.9,-.35],l=Math.hypot(...d),P=i=>[0,a[1]+d[0]/l*T.l*i+(T.cv||0)*Math.sin(i*Math.PI)*T.l*(i<.5?-.3:-.3)+(T.up||0)*i*i*T.l,a[2]+d[1]/l*T.l*i];
    S.bone('t0','hip',...a);S.bone('t1','t0',...P(.35));S.bone('t2','t1',...P(.68));const tc=T.c||c,r0=T.r,r1=T.r1??T.r*.6;
    S.cone('t0',[0,a[1],a[2]+rr*.25],P(.35),r0*1.2,r0,tc);S.cone('t1',P(.35),P(.68),r0,lerp(r0,r1,.6),tc,{k:r0*.5});S.cone('t2',P(.68),P(1),lerp(r0,r1,.6),r1,T.ce||tc,{k:r0*.5});
    if(T.tuf){const e=P(1);poils(S,'t2',Array.from({length:26},()=>({p:[rand(-1,1)*r1,e[1]+rand(-.02,.05),e[2]+rand(-1,1)*r1],d:[rand(-.25,.25),d[0]+rand(-.25,.15)+(T.up||0),d[1]+rand(-.25,.25)]})),T.tuf,T.tuf*.12,T.ct||'#2a1c14')}
    if(T.crin){poils(S,'t1',Array.from({length:60},()=>{const i=Math.random();const q=P(.1+i*.6);return{p:[rand(-1,1)*r0,q[1],q[2]],d:[rand(-.12,.12),-1,-.22+rand(-.12,.1)]}}),T.crin,T.crin*.055,T.ct||'#1c1310',T.ct2)}}
  if(p.ear)oreilles(S,'head',sk,p,ch);
  // crinière dressée ou tombante le long de l'encolure
  if(p.man){const M=p.man,l=[],A=[0,sh+cr*.55,sz*.55],B=[0,sk[1]+H.r*.75,sk[2]-H.r*.3];for(let i=0;i<(M.n||90);i++){const t=Math.random(),y=lerp(A[1],B[1],t),z=lerp(A[2],B[2],t);const h=S.hit([0,y-N0*.4,z+N0*.25],[0,.6,-.55]);const s=M.fall?(Math.random()<.85?1:-1):0;l.push({p:h.p.map((v,k)=>v-h.n[k]*.015),d:M.fall?[s*.8,-.55+rand(-.2,.2),rand(-.35,.05)]:[rand(-.18,.18),h.n[1]+.3,h.n[2]+rand(-.2,.2)],l:.7+.6*Math.sin(t*Math.PI)})}
    poils(S,p.neck2?'neck':'neck',l,M.l,M.l*(M.w||.11),M.c,M.c2);if(M.fall)poils(S,'head',Array.from({length:14},()=>({p:[rand(-.3,.3)*H.r,sk[1]+H.r*.85,sk[2]+rand(-.1,.3)*H.r],d:[rand(-.3,.3),-.35,1]})),M.l*.75,M.l*.09,M.c,M.c2)}
  p.x&&p.x(S,p);
  S.meta={plan:'quad',gait:G,leg:sh-cr*.4,graze:p.graze??clamp(Math.acos(clamp((Math.hypot(n[0],n[1])*Math.sin(Math.atan2(n[0],n[1]))-nb[1]+H.l*.8)/Math.hypot(n[0]+.001,n[1]+H.l*.5),-1,1))-Math.PI/2+Math.atan2(n[0],n[1]),.35,1.9),lie:p.lie??1,h:hb[1]+H.r,neck2:!!p.neck2,len:L+cr*2,pl:!!pl};
  return S}

/* Oiseaux terrestres et aquatiques */
function oiseau(p){
  const S=new Sculpt(p.k??p.b[1]*.35),B=p.b,y=p.y,c=p.c;S.bone('root',null,0,0,0);S.bone('chest','root',0,y,0);
  S.ball('chest',[0,y,0],B,c,{rot:[p.pitch??-.15,0,0]});if(p.cb)S.ball('chest',[0,y-B[1]*.28,B[2]*.22],[B[0]*.86,B[1]*.8,B[2]*.78],p.cb,{rot:[p.pitch??-.15,0,0]});
  const N=p.neck,b0=[0,...N[0]];S.bone('neck','chest',...b0);const m=Math.floor(N.length/2);if(N.length>3)S.bone('neck2','neck',0,...N[m]);
  for(let i=0;i<N.length-1;i++){const t=i/(N.length-1),u=(i+1)/(N.length-1);S.cone(N.length>3&&i>=m?'neck2':'neck',[0,...N[i]],[0,...N[i+1]],lerp(p.nr[0],p.nr[1],t),lerp(p.nr[0],p.nr[1],u),(p.cns&&p.cns[i])||p.cn||c,{k:p.nr[1]*.6})}
  const e=N[N.length-1],H=p.hd;S.bone('head',N.length>3?'neck2':'neck',0,...e);const sk=[0,e[0]+H.r*.2,e[1]+H.r*.3];S.ball('head',sk,[H.r*.88,H.r,H.r*1.15],H.c||p.cn||c,{k:H.r*.4});p._sk=sk;
  const K=H.bec,bz=sk[2]+H.r*.8,by=sk[1]-H.r*.1;S.bone('jaw','head',0,by,bz);
  if(K.t=='plat'){const g=SPH(1,12,8);S.add('head',xf(g,[0,by-K.l*.08,bz+K.l*.4],[.14,0,0],[K.w,K.w*.42,K.l*.62]),K.c);S.add('jaw',xf(SPH(1,10,6),[0,by-K.w*.4,bz+K.l*.32],[.1,0,0],[K.w*.88,K.w*.25,K.l*.5]),K.c2||K.c)}
  else if(K.t=='croc'){S.add('head',taper([[0,by+K.w*.3,bz-K.w*.6],[0,by+K.w*.35,bz+K.l*.5],[0,by-K.l*.15,bz+K.l*.85],[0,by-K.l*.6,bz+K.l*.8]],K.w,K.w*.08,10,8),K.c);S.add('jaw',taper([[0,by-K.w*.6,bz-K.w*.4],[0,by-K.w*1.1,bz+K.l*.4]],K.w*.65,K.w*.2,4,7),K.c2||K.c)}
  else if(K.t=='flam'){S.add('head',taper([[0,by,bz-K.w],[0,by,bz+K.l*.35],[0,by-K.l*.25,bz+K.l*.7]],K.w,K.w*.75,8,8),K.c);S.add('head',taper([[0,by-K.l*.22,bz+K.l*.66],[0,by-K.l*.55,bz+K.l*.8],[0,by-K.l*.8,bz+K.l*.72]],K.w*.78,K.w*.15,6,8),K.c2||'#111')}
  else{S.add('head',xf(new THREE.ConeGeometry(K.w,K.l,10),[0,by+K.w*.12,bz+K.l*.42],[Math.PI/2+.08,0,0],[1,1,.75]),K.c);S.add('jaw',xf(new THREE.ConeGeometry(K.w*.8,K.l*.85,8),[0,by-K.w*.32,bz+K.l*.34],[Math.PI/2+.02,0,0],[1,1,.5]),K.c2||K.c)}
  oeil(S,'head',sk,H.ed||[1,.25,.55],H.eye||H.r*.2,H.iris||'#1a0f08');
  // ailes
  const W=p.wing;if(W)for(const s of[1,-1]){const q=s>0?'L':'R';S.bone('w'+q,'chest',s*B[0]*.75,y+B[1]*(W.y??.35),B[2]*.45);
    S.ball('w'+q,[s*B[0]*(W.o??.92),y+B[1]*(W.yy??.12),W.z??-B[2]*.12],[W.t??B[0]*.22,W.h??B[1]*.62,W.l??B[2]*.82],W.c||c,{rot:[(p.pitch??-.15)+(W.a||0),s*.08,s*(W.rz??.12)],k:.02*B[2]});
    for(let i=0;i<(W.n??6);i++){const g=xf(leaf(W.fw??B[2]*.15,W.fl??B[2]*.75,.1,.5,.004,W.cf||W.c||c),[0,0,0],[0,Math.PI/2,0]);S.add('w'+q,xf(g,[s*B[0]*(W.o??.92)*1.04,y+B[1]*((W.yy??.12)+.28-i*.13),-B[2]*.25+i*.01],[-1.62+(p.pitch??-.15)+i*.035,s*.06,0]),'#fff')}}
  // queue
  const T=p.tail;S.bone('t0','chest',0,y+B[1]*(T?.y??.15),-B[2]*.85);if(T)for(let i=0;i<T.n;i++){const a=(i/(T.n-1||1)-.5)*T.sp;S.add('t0',xf(leaf(T.w,T.l,.1,.45,.005,T.c,T.c2),[Math.sin(a)*.02,y+B[1]*(T.y??.15)+Math.abs(a)*-.02,-B[2]*.8],[-Math.PI/2+(T.r??-.15),0,a]),'#fff')}
  // pattes
  const J=p.leg;for(const s of[1,-1]){const q=s>0?'L':'R',x=s*J.x,hy=y-B[1]*(J.hy??.45),ky=J.ky??hy*.52,z=J.z??0;S.bone('h'+q,'chest',x,hy,z);S.bone('i'+q,'h'+q,x,ky,z-J.r*1.5);
    S.cone('h'+q,[x*.9,hy+B[1]*.05,z],[x,ky,z-J.r*1.5],J.R??J.r*2.6,J.r*1.15,J.cc||c,{k:J.r*1.2});
    S.add('i'+q,taper([[x,ky+J.r*.6,z-J.r*1.5],[x,ky*.5,z-J.r*.8],[x,J.r*.8,z]],J.r*1.1,J.r*.85,6,7),J.c);S.add('i'+q,xf(SPH(J.r*1.35,8,6),[x,ky,z-J.r*1.5]),J.c);
    const f=J.f;if(J.web){const g=new THREE.CircleGeometry(f*1.15,8,Math.PI*.28,Math.PI*.44);S.add('i'+q,xf(g,[x,.012,z-f*.2],[Math.PI/2,0,0],[1,1,1]),J.c)}
    for(const a of J.toes||[-.45,0,.45,Math.PI])S.add('i'+q,taper([[x,J.r*.9,z],[x+Math.sin(a)*f*.6,J.r*.7,z+Math.cos(a)*f*.6],[x+Math.sin(a)*f*(a>3?.6:1),J.r*.2,z+Math.cos(a)*f*(a>3?.6:1)]],J.r*.8,J.r*.3,4,5),J.c)}
  p.x&&p.x(S,p);S.meta={plan:'bird',leg:y-B[1]*.5,graze:p.graze??1.3,h:sk[1]+H.r,neck2:N.length>3,len:B[2]*2,wad:p.wad||0,swimY:p.swimY,fly:p.fly};return S}

/* Cétacés, requins */
function nageur(p){const S=new Sculpt(p.R*.05),L=p.L,cv=new THREE.CatmullRomCurve3(p.pr.map(q=>new V3(q[0],q[1],q[2]||0))),P=[];for(let i=0;i<=22;i++){const q=cv.getPoint(i/22);P.push([q.x,q.y,q.z])}S.bone('root',null,0,0,0);const Z=t=>L*(.5-t);
  const pt=t=>{let i=0;while(i<P.length-2&&P[i+1][0]<t)i++;const a=P[i],b=P[i+1],u=clamp((t-a[0])/(b[0]-a[0]),0,1);return[lerp(a[1],b[1],u)*p.R,lerp(a[2]||0,b[2]||0,u)*p.R]};
  const bn=['head','s1','s2','s3','s4'],bt=[.3,.3,.5,.68,.85];S.bone('chest','root',0,0,Z(.3));S.bone('head','chest',0,0,Z(.26));S.bone('s1','chest',0,0,Z(.42));S.bone('s2','s1',0,0,Z(.58));S.bone('s3','s2',0,0,Z(.74));S.bone('s4','s3',0,0,Z(.9));
  const zone=t=>t<.24?'head':t<.42?'chest':t<.58?'s1':t<.74?'s2':t<.9?'s3':'s4';
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];S.cone(zone((a[0]+b[0])/2),[0,(a[2]||0)*p.R,Z(a[0])],[0,(b[2]||0)*p.R,Z(b[0])],a[1]*p.R,b[1]*p.R,p.c,{sx:p.wx??.9})}
  if(p.bec)S.cone('head',[0,p.bec.y*p.R,Z(.06)],[0,p.bec.y*p.R-.02,Z(0)+p.bec.l],p.bec.r*1.25,p.bec.r*.8,p.c,{sx:1.15,k:p.R*.18});
  const fin=(b,w,h,pos,rot,th,sw,c)=>S.add(b,xf(leaf(w,h,0,.32,th,c||p.cf||p.c,null,0,sw),pos,rot),'#fff',1);
  const D=p.dors;if(D){const r=pt(D.t);fin(zone(D.t),D.w,D.h,[0,r[1]+r[0]*.82,Z(D.t)],[0,-Math.PI/2,0],D.w*.16,-(D.s??.6))}
  const F=p.pect;for(const s of[1,-1]){const r=pt(F.t);S.bone('p'+(s>0?'L':'R'),'chest',s*r[0]*.75,r[1]-r[0]*.45,Z(F.t));S.add('p'+(s>0?'L':'R'),xf(xf(leaf(F.w,F.h,0,.4,F.w*.17,F.c||p.cf||p.c,F.cb||F.c||p.cf||p.c,0,0),[0,0,0],[0,Math.PI/2,0]),[s*r[0]*.72,r[1]-r[0]*.5,Z(F.t)],[-.75,0,-s*(F.a??2)]),'#fff',1)}
  const Q=p.caud,re=pt(1);if(Q.v){for(const s of[1,-1])fin('s4',Q.w,Q.h*(s>0?1.25:.8),[0,re[1],Z(1)+Q.w*.5],[s>0?-.75:-Math.PI+.75,-0,0].map((v,i)=>i==0?v:v),Q.w*.12,0)}
  else for(const s of[1,-1])S.add('s4',xf(leaf(Q.w,Q.h,0,.45,Q.w*.14,p.cf||p.c),[s*re[0]*.2,re[1],Z(.97)],[Math.PI/2,Math.PI,s*(Q.a??1.95)]),'#fff',1);
  const er=pt(p.eye.t);oeil(S,'head',[0,er[1]+p.eye.y*er[0],Z(p.eye.t)],[1,.05,.1],p.eye.r,p.eye.i||'#0c0a0a');
  p.x&&p.x(S,p,Z,pt);S.meta={plan:'fish',lat:!!Q.v,h:p.R*2,len:L,R:p.R,jump:p.jump||0,leg:0};return S}
