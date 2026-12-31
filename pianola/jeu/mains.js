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
const PEAU=['#f3cdb0','#7d4b38'],LONG=[0,.80,.60,.54,.58,.69];
/* o : {S,t,X(p en touches blanches → px),rect,w,ky,kh,bh,H,W,dp,col,actives} */
function dessiner(ctx,o){const{S,t,w,ky,kh,bh,H,dp}=o;if(!S.mains)return;
  const y0=ky-4,h0=H-y0;cache??=document.createElement('canvas');const pw=Math.ceil(o.W*dp),ph=Math.ceil(h0*dp);if(cache.width!==pw||cache.height!==ph){cache.width=pw;cache.height=ph}
  const ep=Math.max(7,Math.min(30,w*.62)),bas=ky+kh;
  for(const h of[1,0]){const P=pose(S,h,t);if(!P)continue;const sg=h?-1:1,c=cache.getContext('2d');c.setTransform(dp,0,0,dp,0,-y0*dp);c.clearRect(0,y0,o.W,h0);c.lineCap=c.lineJoin='round';
    const px=x=>o.X(x)+w/2,cx=px(P.c+sg*2.1),pas=Math.min(w*.92,ep*1.32),J=[];
    for(const d of P.doigts){const yR=ky+kh*LONG[d.f],cle=n=>{const[x,b]=o.rect(n.p);return[x+b/2,NOIR[n.p%12]?ky+bh*.8:ky+Math.max(bh+(kh-bh)*.32,kh*.66)]};
      let x=px(d.x),y=yR;if(d.a){const[u,v]=cle(d.a);x+=(u-x)*d.wa;y+=(v-y)*d.wa}if(d.b){const[u,v]=cle(d.b);x+=(u-x)*d.wb;y+=(v-y)*d.wb}
      const pouce=d.f===1,bx=pouce?cx-sg*pas*1.75:cx+sg*(d.f-3.45)*pas,by=pouce?bas+(H-bas)*.62:bas+(H-bas)*(.12+[0,0,.06,0,.05,.16][d.f]);
      const mx=(x+bx)/2+(pouce?-sg*ep*.45:(x-bx)*.12),my=pouce?(y+by)/2+ep*.1:(y*.55+by*.45);J.push({...d,x,y,bx,by,mx,my})}
    const forme=(col,plus)=>{c.strokeStyle=c.fillStyle=col;
      for(const j of J){const e=(j.f===1?ep*1.12:j.f===5?ep*.86:ep);c.lineWidth=e+plus;c.beginPath();c.moveTo(j.bx,j.by);c.quadraticCurveTo(j.mx,j.my,j.x,j.y+e*.35);c.stroke()}
      const a=J[1],z=J[4],p=J[0],l=ep*.5;c.lineWidth=ep*.9+plus;c.beginPath();c.moveTo(a.bx,a.by+l);c.lineTo(J[2].bx,J[2].by+l);c.lineTo(J[3].bx,J[3].by+l);c.lineTo(z.bx,z.by+l);c.lineTo(cx+sg*pas*1.35,H+ep);c.lineTo(cx-sg*pas*1.25,H+ep);c.lineTo(p.bx+sg*l,p.by);c.closePath();c.fill();c.stroke()};
    forme(PEAU[1],3);forme(PEAU[0],0);
    // ombre entre les doigts, ongles, doigts qui appuient et leur numéro
    c.strokeStyle='rgba(125,75,56,.35)';c.lineWidth=1.4;for(const k of[1,2,3]){const a=J[k],b=J[k+1],x=(a.bx+b.bx)/2,y=(a.by+b.by)/2;c.beginPath();c.moveTo(x,y);c.lineTo(x+(cx-x)*.18,y+(H-y)*.4);c.stroke()}
    const act=o.actives?.[h]!==false;
    for(const j of J){const e=(j.f===5?ep*.86:ep)*.5;c.beginPath();c.arc(j.x,j.y+e*.7,e*.94,0,7);c.fillStyle=j.appui?o.col[h]:'#fbe6d6';c.fill();c.lineWidth=j.appui?2:1;c.strokeStyle=j.appui?'#2a0c14':'rgba(125,75,56,.55)';c.stroke();
      if(e>=4.5){c.fillStyle='#2a0c14';c.font='700 '+Math.max(8,e*1.25)+'px Figtree,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(j.f,j.x,j.y+e*.76);c.textBaseline='alphabetic'}}
    ctx.save();ctx.globalAlpha=(act?.9:.4)*(1-.62*P.repos);ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(cache,0,Math.round(y0*dp));ctx.restore()}}
return{doigter,pose,dessiner}})();
