// Versions plus faciles d'un morceau : 0 normale, 1 facile, 2 très facile. On enlève des notes, on n'en ajoute jamais.
const VERSIONS=(()=>{
const NOMS=['Musique normale','Musique facile','Musique très facile'];
/* sg : 1 main droite (la note importante est la plus à droite), -1 main gauche (la plus à gauche) */
function alleger(N,sg,niv,beats){
  const G=[];for(const n of N){const g=G[G.length-1];if(g&&n.t-g.t<.045)g.N.push(n);else G.push({t:n.t,N:[n]})}
  const dehors=(a,b)=>sg*(a.p-b.p)>0,garde=[];let tenues=[];
  for(const g of G){g.N.sort((a,b)=>sg*(b.p-a.p));const top=g.N[0];
    if(niv===1){ // deux notes au plus par main, à une octave au maximum : la note importante et la plus éloignée qui reste à portée
      g.N=g.N.filter((n,i)=>!i||n.p!==top.p&&Math.abs(n.p-top.p)<=12);g.N=g.N.length>2?[top,g.N[g.N.length-1]]:g.N}
    else{g.N=[top];tenues=tenues.filter(m=>m.t+m.d-g.t>.08);
      if(tenues.some(m=>dehors(m,top)&&m.t+m.d-g.t>=Math.min(top.d,.5)*.7))continue;tenues.push(top)} // une note importante sonne encore : celle-ci l'accompagne
    garde.push(g)}
  // notes trop rapprochées : on garde les plus importantes (temps forts, notes longues, sommets ou basses)
  let b=0;
  const temps=t=>{while(b<beats.length-1&&beats[b+1].t<=t+.03)b++;while(b&&beats[b].t>t+.03)b--;const x=beats[b];if(!x)return 0;const l=(beats[b+1]?.t??x.t+.5)-x.t,f=Math.abs(t-x.t)/l;return f<.08?x.bar?4:3:Math.abs(f-.5)<.08?1.6:0};
  garde.forEach((g,i)=>{const n=g.N[0];let m=0,k=0;for(let j=i-1;j>=0&&g.t-garde[j].t<1;j--){k++;m+=dehors(n,garde[j].N[0])}for(let j=i+1;j<garde.length&&garde[j].t-g.t<1;j++){k++;m+=dehors(n,garde[j].N[0])}
    g.f=temps(g.t)+(k?m/k:1)*(sg>0?1.5:3)+Math.min(1.5,n.d*1.5);g.i=i});
  const ordre=[...garde].sort((a,b)=>b.f-a.f||a.t-b.t),pris=new Uint8Array(garde.length);
  const trier=ecart=>{pris.fill(0);for(const g of ordre){let ok=true;
    for(let j=g.i-1;ok&&j>=0&&g.t-garde[j].t<ecart;j--)if(pris[j])ok=false;for(let j=g.i+1;ok&&j<garde.length&&garde[j].t-g.t<ecart;j++)if(pris[j])ok=false;if(ok)pris[g.i]=1}
    let q=0;garde.forEach((g,i)=>q+=pris[i]*g.N.length);return q};
  // la mélodie perd seulement ses ornements très rapides ; l'accompagnement s'espace, jusqu'à être vraiment plus léger
  if(sg>0)trier(niv===1?.085:.115);else if(niv===2)trier(.46);else for(const e of[.2,.27,.34,.42])if(trier(e)<=N.length*.75)break;
  const R=garde.filter(g=>pris[g.i]),sortie=[];
  R.forEach((g,i)=>{const s=R[i+1]?.t??1e9;let fin=0;if(niv>1||sg<0)for(let j=g.i+1;j<garde.length&&garde[j].t<Math.min(s,g.t+2);j++)if(!pris[j])fin=Math.max(fin,garde[j].t+garde[j].N[0].d);
    for(const n of g.N){const d=Math.max(n.d,Math.min(fin,s-.03)-n.t);sortie.push({...n,d,sd:Math.max(n.sd,d)})}}); // la note gardée dure jusqu'à la suivante
  return sortie}
function faire(S,niv){if(!niv)return S;
  const o=S.notes.filter(n=>n.h===2);for(const h of[0,1])o.push(...alleger(S.notes.filter(n=>n.h===h),h?-1:1,niv,S.beats));o.sort((a,b)=>a.t-b.t||a.p-b.p);
  return{notes:o,beats:S.beats,dur:S.dur,maxd:o.reduce((a,n)=>Math.max(a,n.d),0)}}
const compte=S=>S.notes.reduce((a,n)=>a+(n.h<2),0);
return{NOMS,faire,compte}})();
