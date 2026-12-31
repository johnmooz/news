// Niveau d'un morceau, de 1 à 5 étoiles, mesuré sur les notes des deux mains (après MAINS.doigter).
const NIVEAU=(()=>{
const q=(a,p)=>{if(!a.length)return 0;const b=[...a].sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(p*b.length))]};
function score(S){
  const R=[0,1].map(h=>{const G=S.mains[h].G;if(G.length<3)return{v:0,d:0,a:0,n:0};
    const V=[],D=[];let j=0,noir=0,nb=0,acc=0;
    for(let i=0;i<G.length;i++){while(G[i].t-G[j].t>2)j++;let w=0;for(let k=j;k<=i;k++)w+=1+.35*(G[k].N.length-1);V.push(w/2);
      if(i){const dt=Math.max(.12,G[i].t-G[i-1].t),dc=Math.abs(G[i].c-G[i-1].c);D.push(Math.max(0,dc-1)/Math.max(.25,dt))}
      acc+=G[i].N.length>1;for(const x of G[i].n){noir+=x;nb++}}
    return{v:q(V,.8),d:q(D,.85),a:acc/G.length,n:noir/nb,e:q(G.map(g=>Math.abs(g.x[g.x.length-1]-g.x[0])),.85)}});
  const hi=Math.max(R[0].v,R[1].v),lo=Math.min(R[0].v,R[1].v);
  return hi*.75+lo*.6+(R[0].d+R[1].d)*.11+(R[0].a+R[1].a)*.7+Math.max(0,Math.max(R[0].e||0,R[1].e||0)-5)*.22+(R[0].n+R[1].n)*.8+Math.min(1,S.dur/300)*.5}
const SEUILS=[4.3,6.5,9.45,13.5];
const etoiles=S=>{const s=score(S);return 1+SEUILS.filter(x=>s>=x).length};
return{score,etoiles,SEUILS}})();
