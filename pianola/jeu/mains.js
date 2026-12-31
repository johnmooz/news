// Mains animées : choix du doigté (programmation dynamique), puis dessin des deux mains sur le clavier.
const MAINS=(()=>{
const NOIR=[0,1,0,1,0,0,1,0,1,0,1,0],WI=[0,.5,1,1.5,2,3,3.5,4,4.5,5,5.5,6],W=p=>Math.floor(p/12)*7+WI[p%12];
// combinaisons de k doigts parmi 5, dans l'ordre du pouce au petit doigt
const COMB=[[]];for(let k=1;k<=5;k++){COMB[k]=[];(function f(d,a){if(a.length===k)return COMB[k].push(a);for(let i=d;i<=5;i++)f(i+1,[...a,i])})(1,[])}
/* h : 0 droite, 1 gauche. On raisonne en « miroir » pour la gauche : l'axe x grandit toujours du pouce vers le petit doigt. */
function doigter(S,tr=0){
  S.mains=[[],[]];
  for(const h of[0,1]){const sg=h?-1:1,G=[];
    for(const n of S.notes){n.f=n.h===h?0:n.f;if(n.h!==h)continue;const g=G[G.length-1];if(g&&n.t-g.t<.045)g.N.push(n);else G.push({t:n.t,N:[n]})}
    for(const g of G){const vu=new Set();let N=g.N.filter(n=>!vu.has(n.p)&&vu.add(n.p)).sort((a,b)=>sg*(a.p-b.p));
      if(N.length>5)N=[N[0],...N.slice(1,-1).filter((_,i,a)=>i%Math.ceil(a.length/3)===0).slice(0,3),N[N.length-1]];
      g.N=N;g.x=N.map(n=>sg*W(n.p+tr));g.n=N.map(n=>NOIR[(n.p+tr)%12]);g.fin=N.map(n=>n.t+n.d);
      g.E=COMB[N.length].map(F=>{let c=0,k=0;F.forEach((f,i)=>c+=g.x[i]-(f-1));c/=F.length;
        F.forEach((f,i)=>{const e=g.x[i]-(f-1)-c;k+=e*e*.9;if(f===1&&g.n[i])k+=1.6;if(f===5&&g.n[i])k+=.6;if(f===4)k+=.25;if(f===5)k+=.15});
        for(let i=1;i<F.length;i++){const d=g.x[i]-g.x[i-1],df=F[i]-F[i-1];if(d>df*2.6+(F[i-1]===1?1.6:0))k+=2.5*(d-df*2.6);if(d<df*.55)k+=1.5}
        return{F,c,k,m:1e9,de:null}})}
    G.forEach((g,i)=>{const P=G[i-1];if(!P){g.E.forEach(e=>e.m=e.k);return}
      const dt=g.t-P.t,vite=dt<.7?1:dt<1.6?.45:.12;
      for(const e of g.E)for(const q of P.E){let k=q.m+e.k;const dc=Math.abs(e.c-q.c);k+=vite*((dc>.6?1.1:0)+dc*.55+Math.max(0,dc-5)*.3);
        for(let a=0;a<e.F.length;a++)for(let b=0;b<q.F.length;b++){const f=e.F[a],o=q.F[b],dx=g.x[a]-P.x[b];
          if(f===o){if(dx)k+=vite*2.4+(P.fin[b]>g.t+.08?4:0)}
          else if(!dx)k+=vite*(P.fin[b]>g.t+.08?3:.8);
          else if((f-o)*dx<0){ // croisement : seul le pouce passe dessous, ou un doigt long par-dessus lui
            const ok=Math.abs(dx)<=2.5&&(f===1&&o<5&&dx>0||o===1&&f<5&&dx<0);k+=vite*(ok?.5+(f===1&&g.n[a]?2:0):7)}}
        if(k<e.m){e.m=k;e.de=q}}});
    let e=G.length?G[G.length-1].E.reduce((a,b)=>b.m<a.m?b:a):null;
    for(let i=G.length-1;i>=0;i--){const g=G[i];g.c=sg*e.c;g.F=e.F;g.N.forEach((n,j)=>n.f=e.F[j]);e=e.de;delete g.E}
    const D=[null,[],[],[],[],[]];for(const g of G)g.N.forEach((n,j)=>D[g.F[j]].push({t:n.t,e:Math.max(n.t+.08,n.t+n.d*.95),p:n.p+tr}));
    S.mains[h]={G,D}}
  return S}
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const avant=(a,t)=>{let i=0,j=a.length;while(i<j){const m=i+j>>1;a[m].t<=t+1e-4?i=m+1:j=m}return i-1};
/* position de la main (centre, en touches blanches) et des doigts à l'instant t */
function pose(S,h,t){const{G,D}=S.mains[h];if(!G.length)return null;const i=avant(G,t),A=G[i],B=G[i+1],sg=h?-1:1;let c;
  if(!A)c=B.c;else if(!B)c=A.c;else{const gap=B.t-A.t,mv=Math.min(.42,gap*.75);c=A.c+(B.c-A.c)*ease((t-(B.t-mv))/mv)}
  const fin=A?Math.max(...A.fin):-9,repos=Math.min(ease((t-fin-1)/.8),B?ease((B.t-t-1.2)/.6):1);
  const doigts=[];for(let f=1;f<=5;f++){const L=D[f],k=avant(L,t),a=L[k],b=L[k+1];
    let wa=a?t<=a.e?1:1-ease((t-a.e)/.16):0,wb=b?ease(1-(b.t-t)/.2):0;
    doigts.push({f,x:c+sg*(f-1),a,b,wa,wb,appui:!!(a&&t<=a.e)})}
  return{c,doigts,repos}}
let cache;
const LONG=[0,.83,.60,.53,.57,.70];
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
  const ep=Math.max(8,Math.min(36,w*.77)),bas=ky+kh,pr=H-bas;
  for(const h of[1,0]){const P=pose(S,h,t);if(!P)continue;const sg=h?-1:1,c=cache.getContext('2d');c.setTransform(dp,0,0,dp,0,-y0*dp);c.clearRect(0,y0,o.W,h0);c.lineCap=c.lineJoin='round';
    const px=x=>o.X(x)+w/2,cx=px(P.c+sg*2.15),pas=Math.min(w*.94,ep*1.08),J=[];
    // l'avant-bras vient du corps : la main s'incline un peu selon sa place sur le clavier
    const inc=Math.max(-1,Math.min(1,(o.W/2-cx)/(o.W/2)))*pas*.55+sg*pas*.25,px2=cx+inc,creux=[0,0,.05,-.03,.06,.24];
    for(const d of P.doigts){const cle=n=>{const[x,b]=o.rect(n.p);return[x+b/2,NOIR[n.p%12]?ky+bh*.8:ky+Math.max(bh+(kh-bh)*.34,kh*.67)]};
      const xR=px(d.x),yR=ky+kh*LONG[d.f];let x=xR,y=yR;if(d.a){const[u,v]=cle(d.a);x+=(u-x)*d.wa;y+=(v-y)*d.wa}if(d.b){const[u,v]=cle(d.b);x+=(u-x)*d.wb;y+=(v-y)*d.wb}
      const leve=d.appui?0:Math.max(d.wa,d.wb);y-=Math.sin(Math.min(1,leve)*Math.PI)*ep*.22; // le doigt se soulève avant de changer de touche
      const pouce=d.f===1,e=ep*[0,1.02,.97,1,.96,.82][d.f],bx=pouce?cx-sg*pas*1.5+inc*.6:cx+sg*(d.f-3.45)*pas*.98+inc*.25,by=pouce?bas+pr*.66:bas+pr*(.16+creux[d.f]);
      let c1x,c1y,c2x,c2y;const dy=by-y;
      if(pouce){c1x=bx-sg*ep*1.35;c1y=by-dy*.18;c2x=x-sg*ep*.75;c2y=y+dy*.42}
      else{const ar=(x-bx),cou=sg*(3.2-d.f)*ep*.16;c1x=bx+ar*.18-cou;c1y=by-dy*.36;c2x=x-ar*.10-cou*1.5;c2y=y+dy*.34}
      J.push({...d,x,y,bx,by,e,c1x,c1y,c2x,c2y})}
    const[po,a,m,n,z]=J,ec=ep*.62,larg=pas*1.18;
    const paume=q=>{c.beginPath();lisse(c,[[a.bx-sg*(ec+q),a.by-q*.4],[(a.bx+m.bx)/2,Math.min(a.by,m.by)-ep*.30-q],[(m.bx+n.bx)/2,Math.min(m.by,n.by)-ep*.28-q],[(n.bx+z.bx)/2,(n.by+z.by)/2-ep*.34-q],[z.bx+sg*(ec*.86+q),z.by],[z.bx+sg*(ec*.95+q),z.by+pr*.24],[px2+sg*(larg+q),bas+pr*.86],[px2+sg*(larg*.99+q),H+ep*1.2],[px2-sg*(larg*.99+q),H+ep*1.2],[px2-sg*(larg*1.02+q),bas+pr*.93],[po.bx-sg*(ep*.55+q),po.by+ep*.35],[(po.bx+a.bx)/2-sg*ep*.55,(po.by+a.by)/2+ep*.12]],.92)};
    c.fillStyle='rgba(30,6,12,.16)';c.save();c.translate(0,ep*.16);for(const q of[ep*.16,ep*.07])for(const j of J){doigt(c,j,q);c.fill()}c.restore();
    // contour doux, puis peau en dégradé
    c.fillStyle='#8f5a45';paume(1.3);c.fill();for(const j of J){doigt(c,j,1.3);c.fill()}
    const g=c.createLinearGradient(0,ky+kh*.45,0,H);g.addColorStop(0,'#fbdcc4');g.addColorStop(.45,'#f4cbae');g.addColorStop(1,'#e2ab8b');c.fillStyle=g;for(const j of J){doigt(c,j,0);c.fill()}paume(0);c.fill();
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
