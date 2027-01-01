// Mains animées : choix du doigté (programmation dynamique), puis dessin des deux mains sur le clavier.
const MAINS=(()=>{
const NOIR=[0,1,0,1,0,0,1,0,1,0,1,0],WI=[0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6],W=p=>Math.floor(p/12)*7+WI[p%12];
// combinaisons de k doigts parmi 5, dans l'ordre du pouce au petit doigt
const COMB=[[]];for(let k=1;k<=5;k++){COMB[k]=[];(function f(d,a){if(a.length===k)return COMB[k].push(a);for(let i=d;i<=5;i++)f(i+1,[...a,i])})(1,[])}
/* Écarts possibles entre deux doigts, main moyenne, d'après Parncutt et coll. (Music Perception, 1997) et Balliauw et coll. (2015).
   Unité : une demi-touche blanche. [mini possible, mini confortable, mini détendu, maxi détendu, maxi confortable, maxi possible]
   Un minimum négatif = le pouce passe dessous. */
const ECART={12:[-8,-6,1,5,8,10],13:[-7,-5,3,9,12,14],14:[-5,-3,5,11,13,15],15:[-2,0,7,12,14,16],23:[1,1,1,2,5,7],24:[1,1,3,4,6,8],25:[2,2,5,6,10,12],34:[1,1,1,2,2,4],35:[1,1,3,4,6,8],45:[1,1,1,2,4,6]};
const gene=(f,g,d,x=10)=>{if(f>g)return gene(g,f,-d,x);const[a,b,c,e,h,i]=ECART[f*10+g];return Math.max(0,c-d,d-e)+2*Math.max(0,b-d,d-h)+x*Math.min(6,Math.max(0,a-d,d-i))};
/* Jeu de chaque doigt de part et d'autre de sa place au repos, sans bouger la main (touches blanches, côté pouce puis côté petit doigt) */
const JEU=[null,[-2.3,2.2],[-1.2,.9],[-.8,.8],[-.8,1],[-.8,2.1]];
const LIBRE=[null,[-2.3,.3],...JEU.slice(2)]; // une fois posé, le pouce ne reste pas sous la main
const place=(F,x,JEU)=>{let a=-1e9,b=1e9;F.forEach((f,i)=>{const r=x[i]-(f-1);a=Math.max(a,r-JEU[f][1]);b=Math.min(b,r-JEU[f][0])});return a<=b?[a,b]:[(a+b)/2,(a+b)/2]}; // places de la main qui conviennent
/* h : 0 droite, 1 gauche. On raisonne en « miroir » pour la gauche : l'axe x grandit toujours du pouce vers le petit doigt. */
function doigter(S,tr=0){
  S.mains=[[],[]];
  for(const h of[0,1]){const sg=h?-1:1,G=[];
    for(const n of S.notes){n.f=n.h===h?0:n.f;if(n.h!==h)continue;const g=G[G.length-1];if(g&&n.t-g.t<.045)g.N.push(n);else G.push({t:n.t,N:[n]})}
    for(const g of G){const vu=new Set();let N=g.N.filter(n=>!vu.has(n.p)&&vu.add(n.p)).sort((a,b)=>sg*(a.p-b.p));
      if(N.length>5)N=[N[0],...N.slice(1,-1).filter((_,i,a)=>i%Math.ceil(a.length/3)===0).slice(0,3),N[N.length-1]];
      g.N=N;g.x=N.map(n=>sg*W(n.p+tr));g.n=N.map(n=>NOIR[(n.p+tr)%12]);g.fin=N.map(n=>n.t+n.d);
      g.E=COMB[N.length].map(F=>{let k=0;F.forEach((f,i)=>{if(f===1&&g.n[i])k+=F.length>1?.5:1.5;if(f===5&&g.n[i])k+=.5;if(f===4)k+=.25;if(f===5)k+=.2});
        for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)k+=2*gene(F[i],F[j],2*(g.x[j]-g.x[i]),5)/(F.length-1);
        return{F,k,z:place(F,g.x,JEU),m:1e9,de:null}})}
    G.forEach((g,i)=>{const P=G[i-1];if(!P){g.E.forEach(e=>e.m=e.k);return}
      const dt=g.t-P.t,vite=dt<.7?1:dt<1.6?.45:.12,nb=Math.max(g.x.length,P.x.length);
      for(const e of g.E)for(const q of P.E){const dep=Math.max(0,e.z[0]-q.z[1],q.z[0]-e.z[1]);let k=q.m+e.k+vite*(dep?.8+.5*Math.min(dep,8):0); // la main doit se déplacer
        for(let a=0;a<e.F.length;a++)for(let b=0;b<q.F.length;b++){const f=e.F[a],o=q.F[b],dx=g.x[a]-P.x[b],tenu=P.fin[b]>g.t+.08;
          if(f===o){if(dx)k+=vite*(3.4+.25*Math.min(8,Math.abs(dx)))+(tenu?4:0)}
          else if(!dx)k+=vite*(tenu?3:.8);
          else{const passe=(f-o)*dx<0&&(f===1||o===1)&&Math.abs(dx)<=2;k+=vite*(passe?3:Math.min(12,gene(o,f,2*dx,3)))/nb;
            if(f+o===7&&Math.abs(f-o)===1)k+=vite*.3; // 3 et 4 à la suite
            if((f-o)*dx<0)k+=vite*(passe?((f===1?g.n[a]:P.n[b])?2.5:0)+(f===4||o===4||f+o===6?.3:0):5)}} // seul le pouce passe dessous
        if(k<e.m){e.m=k;e.de=q}}});
    let e=G.length?G[G.length-1].E.reduce((a,b)=>b.m<a.m?b:a):null;
    for(let i=G.length-1;i>=0;i--){const g=G[i];g.F=e.F;g.N.forEach((n,j)=>n.f=e.F[j]);g.c=sg*g.x.reduce((a,x,j)=>a+x-(e.F[j]-1),0)/g.x.length;e=e.de;delete g.E}
    /* doigts posés à chaque instant, notes tenues comprises, puis place de la main : elle bouge le moins possible */
    let T=[];G.forEach(g=>{const A=g.F.map((f,j)=>({f,x:g.x[j],n:g.n[j],e:g.fin[j]}));T=T.filter(a=>a.e>g.t+.1&&!g.F.includes(a.f));
      const z0=place(g.F,g.x,LIBRE);for(const a of T){const B=[...A,a],w=B.map(b=>b.x-(b.f-1)),lo=Math.max(...B.map((b,i)=>w[i]-LIBRE[b.f][1])),hi=Math.min(...B.map((b,i)=>w[i]-LIBRE[b.f][0]));if(lo<=hi)A.push(a)}
      g.A=A;g.z=A.length>g.F.length?place(A.map(a=>a.f),A.map(a=>a.x),LIBRE):z0;T=A.slice()});
    const av=[],mi=g=>(g.z[0]+g.z[1])/2;let c=null;for(let i=0;i<G.length;i++){const g=G[i];c=c===null||g.t-G[i-1].t>2.5?mi(g):Math.max(g.z[0],Math.min(g.z[1],c));av[i]=c}
    c=null;for(let i=G.length-1;i>=0;i--){const g=G[i];c=c===null||G[i+1].t-g.t>2.5?mi(g):Math.max(g.z[0],Math.min(g.z[1],c));g.m=sg*(av[i]*.45+c*.45+mi(g)*.1)}
    const D=[null,[],[],[],[],[]];for(const g of G)g.N.forEach((n,j)=>D[g.F[j]].push({t:n.t,e:Math.max(n.t+.08,n.t+n.d*.95),p:n.p+tr}));
    S.mains[h]={G,D}}
  return S}
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const avant=(a,t)=>{let i=0,j=a.length;while(i<j){const m=i+j>>1;a[m].t<=t+1e-4?i=m+1:j=m}return i-1};
const LONG=[0,.83,.60,.53,.57,.70];
/* Longueur maximale de chaque doigt, de sa base au bout, en largeurs de touche : elle ne change jamais.
   Un doigt peut se plier, pas s'allonger : si la touche est trop loin, c'est la main qui avance ou se déplace. */
const LMAX=[0,5,4.15,4.45,4.2,3.95],HT=5.5,CREUX=[0,.66,.21,.13,.22,.40],BX=[0,.74,.74,1.69,2.64,3.58];
const ligne=n=>n?HT*.5:HT*.75; // où le doigt appuie : touche noire, touche blanche
/* de combien la main avance sur le clavier pour que ces doigts atteignent leurs touches */
function avance(A,c,pr){let y=0;for(const a of A){const dx=Math.min(LMAX[a.f]*.93,Math.abs(a.x-c-BX[a.f]));y=Math.max(y,HT+pr*CREUX[a.f]-ligne(a.n)-Math.sqrt(LMAX[a.f]**2-dx*dx))}return Math.min(1.7,y)}
/* position de la main et des doigts à l'instant t, en touches blanches, du pouce vers le petit doigt ; pr = place sous le clavier */
function pose(S,h,t,pr=4.7){const{G,D}=S.mains[h];if(!G.length)return null;const i=avant(G,t),A=G[i],B=G[i+1],sg=h?-1:1;let c,y;
  const ya=A&&avance(A.A,sg*A.m,pr),yb=B&&avance(B.A,sg*B.m,pr);
  if(!A){c=B.m;y=yb}else if(!B){c=A.m;y=ya}else{const gap=B.t-A.t,mv=Math.min(.45,gap*.8),k=ease((t-(B.t-mv))/mv);c=A.m+(B.m-A.m)*k;y=ya+(yb-ya)*k}
  const fin=A?Math.max(...A.fin):-9,repos=Math.min(ease((t-fin-1)/.8),B?ease((B.t-t-1.2)/.6):1),c0=sg*c,doigts=[];
  for(let f=1;f<=5;f++){const L=D[f],k=avant(L,t),a=L[k],b=L[k+1];
    const wa=a?t<=a.e?1:1-ease((t-a.e)/.16):0,wb=b?ease(1-(b.t-t)/.2):0,r=c0+f-1,yr=HT*LONG[f]-y*.75;
    let x=r,v=yr;if(a){x+=(sg*W(a.p)-x)*wa;v+=(ligne(NOIR[a.p%12])-v)*wa}if(b){x+=(sg*W(b.p)-x)*wb;v+=(ligne(NOIR[b.p%12])-v)*wb}
    doigts.push({f,a,b,wa,wb,w:Math.max(wa,wb),x,v,r,bx:c0+BX[f],bv:HT+pr*CREUX[f]-y,appui:!!(a&&t<=a.e)})}
  // les doigts libres suivent un peu leurs voisins et gardent leur distance
  const X=doigts.map(d=>d.w*(d.x-d.r));for(let i=1;i<5;i++){let s=0;for(let j=1;j<5;j++)if(j!==i)s+=X[j]*.38**Math.abs(i-j);doigts[i].x+=(1-doigts[i].w)*Math.max(-1.3,Math.min(1.3,s))}
  for(let n=0;n<5;n++)for(let i=0;i<4;i++){const a=doigts[i],b=doigts[i+1],m=.84-(b.x-a.x),la=1-a.w,lb=1-b.w;if(m<=0||la+lb<.01||!i&&a.w>.3)continue;const q=m/Math.max(1,la+lb);a.x-=q*la;b.x+=q*lb}
  // jamais plus long que le doigt
  for(const d of doigts){const dx=d.x-d.bx,dv=d.v-d.bv,l=Math.hypot(dx,dv),m=LMAX[d.f];d.l=l;if(l>m){d.x=d.bx+dx*m/l;d.v=d.bv+dv*m/l;d.court=l-m}}
  return{c,y,doigts,repos}}
let cache;
/* courbe fermée qui passe en douceur par tous les points */
function lisse(c,P,k=.5){const n=P.length;c.moveTo(P[0][0],P[0][1]);for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],d=P[(i+1)%n],e=P[(i+2)%n],q=k/3;c.bezierCurveTo(b[0]+(d[0]-a[0])*q,b[1]+(d[1]-a[1])*q,d[0]-(e[0]-b[0])*q,d[1]-(e[1]-b[1])*q,d[0],d[1])}c.closePath()}
const interp=(T,u)=>{let i=1;while(i<T.length-1&&T[i][0]<u)i++;const[a,b]=[T[i-1],T[i]];return a[1]+(b[1]-a[1])*ease((u-a[0])/(b[0]-a[0]))};
/* largeur d'un doigt de la base au bout : phalanges renflées, bout arrondi */
const PROFIL=[[0,1.16],[.22,1.02],[.45,1.07],[.6,.95],[.76,.99],[.9,.9],[1,.8]],PROFILP=[[0,1.62],[.3,1.24],[.55,1.12],[.72,1.0],[.86,1.1],[1,.86]];
function doigt(c,j,plus){const T=j.f===1?PROFILP:PROFIL,G=[],R=[],n=16;let ang=0;
  for(let i=0;i<=n;i++){const u=i/n,v=1-u,x=v*v*v*j.bx+3*v*v*u*j.c1x+3*v*u*u*j.c2x+u*u*u*j.x,y=v*v*v*j.by+3*v*v*u*j.c1y+3*v*u*u*j.c2y+u*u*u*j.y,
      dx=3*v*v*(j.c1x-j.bx)+6*v*u*(j.c2x-j.c1x)+3*u*u*(j.x-j.c2x),dy=3*v*v*(j.c1y-j.by)+6*v*u*(j.c2y-j.c1y)+3*u*u*(j.y-j.c2y),l=Math.hypot(dx,dy)||1,w=j.e*interp(T,u)/2+plus;
    G.push([x-dy/l*w,y+dx/l*w]);R.push([x+dy/l*w,y-dx/l*w]);if(i===n){ang=Math.atan2(dy,dx);j.ang=ang;j.r=w}}
  c.beginPath();c.moveTo(...G[0]);const suit=L=>{for(let i=1;i<L.length-1;i++)c.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);c.lineTo(...L[L.length-1])};
  suit(G);const w=j.r,a=G[n],b=R[n],h=1.25*w,ux=Math.cos(ang)*h,uy=Math.sin(ang)*h;c.bezierCurveTo(a[0]+ux,a[1]+uy,b[0]+ux,b[1]+uy,b[0],b[1]);R.reverse();suit(R);c.closePath()}
/* o : {S,t,X(p en touches blanches → px),rect,w,ky,kh,bh,H,W,dp,col,actives} */
function dessiner(ctx,o){const{S,t,w,ky,kh,bh,H,dp}=o;if(!S.mains)return;
  const y0=ky-4,h0=H-y0;cache??=document.createElement('canvas');const pw=Math.ceil(o.W*dp),ph=Math.ceil(h0*dp);if(cache.width!==pw||cache.height!==ph){cache.width=pw;cache.height=ph}
  const ep=Math.max(8,Math.min(44,w*.77,kh*.42)),pr=H-ky-kh,vy=kh/HT;
  for(const h of[1,0]){const P=pose(S,h,t,pr/vy);if(!P)continue;const sg=h?-1:1,c=cache.getContext('2d');c.setTransform(dp,0,0,dp,0,-y0*dp);c.clearRect(0,y0,o.W,h0);c.lineCap=c.lineJoin='round';
    const px=x=>o.X(x)+w/2,cx=px(P.c+sg*2.15),pas=w*.95,J=[],bas=ky+kh-P.y*vy;
    // l'avant-bras vient du corps : la main s'incline un peu selon sa place sur le clavier
    const inc=Math.max(-1,Math.min(1,(o.W/2-cx)/(o.W/2)))*pas*.55+sg*pas*.25,px2=cx+inc;
    for(const d of P.doigts){const pouce=d.f===1,e=ep*[0,1.02,.97,1,.96,.82][d.f],x=px(sg*d.x),bx=px(sg*d.bx),by=ky+d.bv*vy;
      let y=ky+d.v*vy;const leve=d.appui?0:d.w;y-=Math.sin(Math.min(1,leve)*Math.PI)*ep*.22; // le doigt se soulève avant de changer de touche
      let c1x,c1y,c2x,c2y;const dy=by-y;
      if(pouce){c1x=bx-sg*ep*1.35;c1y=by-dy*.18;c2x=x-sg*ep*.75;c2y=y+dy*.42}
      else{const ar=(x-bx),cou=sg*(3.2-d.f)*ep*.16;c1x=bx+ar*.18-cou;c1y=by-dy*.36;c2x=x-ar*.10-cou*1.5;c2y=y+dy*.34}
      J.push({...d,x,y,bx,by,e,c1x,c1y,c2x,c2y})}
    const[po,a,m,n,z]=J,ec=ep*.62,larg=pas*1.18;
    const paume=q=>{c.beginPath();lisse(c,[[a.bx-sg*(ec+q),a.by-q*.4],[(a.bx+m.bx)/2,Math.min(a.by,m.by)-ep*.30-q],[(m.bx+n.bx)/2,Math.min(m.by,n.by)-ep*.28-q],[(n.bx+z.bx)/2,(n.by+z.by)/2-ep*.34-q],[z.bx+sg*(ec*.86+q),z.by],[z.bx+sg*(ec*.95+q),z.by+pr*.24],[px2+sg*(larg+q),bas+pr*.86],[px2+sg*(larg*.99+q),H+ep*1.2],[px2-sg*(larg*.99+q),H+ep*1.2],[px2-sg*(larg*1.02+q),bas+pr*.93],[po.bx-sg*(ep*.55+q),po.by+ep*.35],[(po.bx+a.bx)/2-sg*ep*.55,(po.by+a.by)/2+ep*.12]],.92)};
    c.fillStyle='rgba(30,6,12,.16)';c.save();c.translate(0,ep*.16);for(const q of[ep*.16,ep*.07])for(const j of J){doigt(c,j,q);c.fill()}c.restore();
    // contour doux, puis peau en dégradé
    const sous=(po.x-a.bx)*sg>-ep*.1;if(sous){c.fillStyle='#8f5a45';doigt(c,po,1.3);c.fill();c.fillStyle='#e6b596';doigt(c,po,0);c.fill()}const V=sous?J.slice(1):J;
    c.fillStyle='#8f5a45';paume(1.3);c.fill();for(const j of V){doigt(c,j,1.3);c.fill()}
    const g=c.createLinearGradient(0,ky+kh*.45,0,H);g.addColorStop(0,'#fbdcc4');g.addColorStop(.45,'#f4cbae');g.addColorStop(1,'#e2ab8b');c.fillStyle=g;for(const j of V){doigt(c,j,0);c.fill()}paume(0);c.fill();
    // volume : lumière au milieu des doigts, ombre dans les creux
    c.save();c.globalCompositeOperation='source-atop';
    for(const j of J){const u0=j.f===1?.42:.2,Q=[];for(let i=0;i<=8;i++){const u=u0+(.92-u0)*i/8,v=1-u;Q.push([v*v*v*j.bx+3*v*v*u*j.c1x+3*v*u*u*j.c2x+u*u*u*j.x-j.e*.07,v*v*v*j.by+3*v*v*u*j.c1y+3*v*u*u*j.c2y+u*u*u*j.y])}for(const[l,al]of[[.52,.13],[.3,.16],[.13,.18]]){c.strokeStyle=`rgba(255,248,240,${al})`;c.lineWidth=j.e*l;c.beginPath();c.moveTo(...Q[0]);for(let i=1;i<8;i++)c.quadraticCurveTo(...Q[i],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);c.stroke()}}
    const tache=(x,y,r,col)=>{const G=c.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,col);G.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));c.fillStyle=G;c.fillRect(x-r,y-r,2*r,2*r)};
    for(const j of[a,m,n,z])tache(j.bx,j.by+ep*.1,ep*.8,'rgba(255,240,226,.42)');
    for(const[u,v]of[[a,m],[m,n],[n,z]])tache((u.bx+v.bx)/2,(u.by+v.by)/2-ep*.12,ep*.6,'rgba(176,98,70,.34)');
    tache((po.bx+a.bx)/2-sg*ep*.2,(po.by+a.by)/2,ep*1.2,'rgba(176,98,70,.24)');tache(px2,H,pas*2.6,'rgba(150,82,58,.28)');
    // plis des phalanges
    c.strokeStyle='rgba(143,90,69,.42)';c.lineWidth=Math.max(.8,ep*.045);
    for(const j of J)for(const u of j.f===1?[.62]:[.42,.70]){const v=1-u,x=v*v*v*j.bx+3*v*v*u*j.c1x+3*v*u*u*j.c2x+u*u*u*j.x,y=v*v*v*j.by+3*v*v*u*j.c1y+3*v*u*u*j.c2y+u*u*u*j.y,r=j.e*.26,an=Math.atan2(3*v*v*(j.c1y-j.by)+6*v*u*(j.c2y-j.c1y)+3*u*u*(j.y-j.c2y),3*v*v*(j.c1x-j.bx)+6*v*u*(j.c2x-j.c1x)+3*u*u*(j.x-j.c2x));c.save();c.translate(x,y);c.rotate(an+Math.PI/2);c.beginPath();c.moveTo(-r,0);c.quadraticCurveTo(0,-r*.42,r,0);c.stroke();c.restore()}
    c.restore();
    // ongles : la couleur de la main quand le doigt appuie, avec le numéro du doigt
    for(const j of J){const l=j.e*.33,k=j.e*.44;c.save();c.translate(j.x+Math.cos(j.ang)*j.e*.02,j.y+Math.sin(j.ang)*j.e*.02);c.rotate(j.ang+Math.PI/2);
      if(j.appui){c.fillStyle=o.col[h];c.globalAlpha=.32;c.beginPath();c.arc(0,-j.e*.05,j.e*.82,0,7);c.fill();c.globalAlpha=1}
      c.beginPath();c.moveTo(-l,k*.55);c.bezierCurveTo(-l*1.12,-k*.5,-l*.8,-k*1.05,0,-k*1.08);c.bezierCurveTo(l*.8,-k*1.05,l*1.12,-k*.5,l,k*.55);c.bezierCurveTo(l*.7,k*1.02,-l*.7,k*1.02,-l,k*.55);c.closePath();
      c.fillStyle=j.appui?o.col[h]:'#ffe9de';c.fill();c.lineWidth=j.appui?1.6:.9;c.strokeStyle=j.appui?'#2a0c14':'rgba(143,90,69,.55)';c.stroke();
      if(j.e>=9){c.rotate(-j.ang-Math.PI/2);c.fillStyle=j.appui?'#2a0c14':'rgba(74,34,24,.8)';c.font='700 '+Math.max(7.5,j.e*.56)+'px Figtree,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(j.f,0,j.e*.04);c.textBaseline='alphabetic'}
      c.restore()}
    // le poignet s'efface doucement en bas
    c.save();c.globalCompositeOperation='destination-out';const f=c.createLinearGradient(0,H-pr*.34,0,H);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,.92)');c.fillStyle=f;c.fillRect(0,H-pr*.34,o.W,pr*.34+2);c.restore();
    const act=o.actives?.[h]!==false;ctx.save();ctx.globalAlpha=(act?.95:.42)*(1-.6*P.repos);ctx.setTransform(1,0,0,1,0,0);const X0=Math.max(0,Math.floor((Math.min(...J.map(j=>Math.min(j.x,j.bx)),px2-larg)-ep*3)*dp)),X1=Math.min(pw,Math.ceil((Math.max(...J.map(j=>Math.max(j.x,j.bx)),px2+larg)+ep*3)*dp)),lw=X1-X0;if(lw>0){ctx.drawImage(cache,X0,0,lw,ph,X0,Math.round(y0*dp),lw,ph)}ctx.restore()}}
return{doigter,pose,dessiner}})();
