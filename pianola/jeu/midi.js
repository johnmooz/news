// Lecture d'un fichier MIDI : notes, pistes, pédale, mesures. Aucune dépendance.
function lireMidi(buf){
  let d=new Uint8Array(buf),o=0;
  const str=n=>{let s='';while(n--)s+=String.fromCharCode(d[o++]);return s};
  const u32=()=>(d[o++]<<24|d[o++]<<16|d[o++]<<8|d[o++])>>>0,u16=()=>d[o++]<<8|d[o++];
  if(str(4)==='RIFF'){let i=0;while(i<d.length-4&&!(d[i]===77&&d[i+1]===84&&d[i+2]===104&&d[i+3]===100))i++;d=d.subarray(i);o=0;str(4)}
  if(d[0]!==77||d[1]!==84||d[2]!==104||d[3]!==100)throw Error('Ce fichier n’est pas un MIDI.');
  const hl=u32();u16();const nt=u16(),div=u16();o=8+hl;
  const tempi=[],sigs=[],groups=new Map();let end=0;
  for(let T=0;T<nt&&o<d.length-8;T++){
    const id=str(4),len=u32(),stop=Math.min(o+len,d.length);
    if(id!=='MTrk'){o=stop;T--;continue}
    let t=0,run=0,name='';const prog=Array(16).fill(0),open={},ped=Array(16).fill(null);
    const vl=()=>{let v=0,b;do{b=d[o++];v=v<<7|b&127}while(b&128&&o<stop);return v};
    const grp=c=>{const k=T+':'+c;if(!groups.has(k))groups.set(k,{ch:c,T,notes:[],prog:prog[c],peds:[]});return groups.get(k)};
    while(o<stop){
      t+=vl();let s=d[o];if(s&128)o++;else s=run;
      if(s===255){const ty=d[o++],n=vl(),p=o;o+=n;
        if(ty===3&&!name){try{name=new TextDecoder().decode(d.subarray(p,p+n))}catch(e){}}
        else if(ty===81)tempi.push([t,d[p]<<16|d[p+1]<<8|d[p+2]]);
        else if(ty===88)sigs.push([t,d[p],1<<d[p+1]]);
        else if(ty===47)break;
        continue}
      if(s===240||s===247){const n=vl();o+=n;continue} // en deux temps : vl() avance déjà o
      if(!(s&128)){o++;continue}
      run=s;const c=s&15,h=s>>4,a=d[o++],b=h===12||h===13?0:d[o++];
      if(h===12)prog[c]=a;
      else if(h===9&&b){const g=grp(c),n={a:t,p:a,v:b,e:null};if(!g.notes.length)g.prog=prog[c];g.notes.push(n);(open[c+':'+a]??=[]).push(n)}
      else if(h===8||h===9){const n=open[c+':'+a]?.shift();if(n)n.e=t}
      else if(h===11&&a===64)grp(c).peds.push([t,b>=64]);
      end=Math.max(end,t);
    }
    for(const k in open)for(const n of open[k])n.e??=t;
    for(const g of groups.values())if(g.T===T)g.name=name.trim();
    o=stop}
  // temps en secondes
  tempi.sort((a,b)=>a[0]-b[0]);const seg=[{k:0,s:0,q:500000}];
  const smpte=div&32768;const tps=smpte?(256-(div>>8))*(div&255):0;
  if(!smpte)for(const[k,q]of tempi){const l=seg[seg.length-1],s=l.s+(k-l.k)*l.q/div/1e6;if(k===l.k)l.q=q;else seg.push({k,s,q})}
  const sec=k=>{if(smpte)return k/tps;let i=0,j=seg.length-1;while(i<j){const m=i+j+1>>1;seg[m].k<=k?i=m:j=m-1}return seg[i].s+(k-seg[i].k)*seg[i].q/div/1e6};
  // mesures et temps
  const beats=[];if(!smpte){sigs.sort((a,b)=>a[0]-b[0]);if(!sigs.length||sigs[0][0]>0)sigs.unshift([0,4,4]);
    sigs.forEach(([k,n,de],i)=>{const st=Math.max(1,div*4/(de||4)),lim=i+1<sigs.length?sigs[i+1][0]:end;for(let b=0,x=k;x<lim-1&&beats.length<20000;b++,x=k+b*st)beats.push({t:sec(x),bar:b%(n||4)===0})})}
  let gr=[...groups.values()].filter(g=>g.notes.length&&g.ch!==9);const mus=gr.filter(g=>g.prog<120);if(mus.length)gr=mus; // sans les bruitages (vent, mer, applaudissements…)
  const tracks=gr.map(g=>{
    const ps=[];let on=null;for(const[k,v]of g.peds){if(v&&on===null)on=k;if(!v&&on!==null){ps.push([on,k]);on=null}}
    const notes=g.notes.filter(n=>n.e>=n.a).map(n=>{const t=sec(n.a),e=sec(n.e);let se=e;const p=ps.find(p=>p[0]<=n.e&&p[1]>n.e);if(p)se=Math.min(sec(p[1]),e+6);return{t,d:Math.max(.06,e-t),sd:Math.max(.08,se-t),p:n.p,v:n.v}});
    return{name:g.name||'',prog:g.prog,ch:g.ch,notes,mean:notes.reduce((a,n)=>a+n.p,0)/notes.length}});
  if(!tracks.length)throw Error('Aucune note à jouer dans ce fichier.');
  return{tracks,beats}}
// Attribue chaque piste : 0 main droite, 1 main gauche, 2 accompagnement
function repartir(tr){
  const nm=t=>t.name.toLowerCase();
  if(tr.every(t=>/^[DGV]$/.test(t.name))){tr.forEach(t=>t.h='DGV'.indexOf(t.name));return}
  const key=tr.filter(t=>t.prog<8);let set=key.length&&key.reduce((a,t)=>a+t.notes.length,0)>40?key:null;
  tr.forEach(t=>t.h=2);
  // un piano plutôt aigu et une piste grave à côté (guitare, basse) : piano à droite, grave à gauche
  if(set&&set.length===1){const bas=tr.filter(t=>t!==set[0]&&t.notes.length>20).sort((a,b)=>a.mean-b.mean)[0],g=set[0].notes.filter(n=>n.p<52).length/set[0].notes.length;
    if(bas&&bas.mean<set[0].mean-9&&g<.12){set[0].h=0;bas.h=1;return}}
  // un seul piano, qui ne fait que la basse, avec d'autres instruments : piano à gauche, mélodie à droite
  if(set&&set.length===1&&set[0].notes.every(n=>n.p<60)){const mel=tr.filter(t=>t!==set[0]&&t.notes.length>=20&&t.mean>=55&&t.mean<=100).sort((a,b)=>b.mean-a.mean)[0];if(mel){set[0].h=1;mel.h=0;return}}
  const jouable=tr.filter(t=>t.mean<=100&&t.mean>=24),tj=jouable.length?jouable:tr;
  if(!set){const big=tj.filter(t=>t.notes.length>=Math.min(20,Math.max(...tj.map(t=>t.notes.length))));
    const mel=big.find(t=>/melod|mélod|vocal|voice|voix|chant|lead|sing/.test(nm(t)))||big.filter(t=>t.mean>=60&&t.notes.length>=.25*Math.max(...big.map(t=>t.notes.length))).sort((a,b)=>b.mean-a.mean)[0]||[...big].sort((a,b)=>b.mean-a.mean)[0];
    const bass=big.filter(t=>t!==mel).sort((a,b)=>a.mean-b.mean)[0];
    mel.h=bass?0:3;if(bass)bass.h=1;return}
  const L=/left|gauche|\blh\b|lower|bass|basse|down/,R=/right|droite|\brh\b|upper|treble/;
  if(set.some(t=>L.test(nm(t)))&&set.some(t=>R.test(nm(t))))set.forEach(t=>t.h=L.test(nm(t))?1:R.test(nm(t))?0:t.mean<60?1:0);
  else if(set.length===1)set[0].h=3; // 3 = une seule piste, à couper en deux mains
  else{const s=[...set].sort((a,b)=>b.mean-a.mean);if(s.length===2){s[0].h=0;s[1].h=1}else s.forEach(t=>t.h=t.mean>=60?0:1);if(!s.some(t=>t.h===0))s[0].h=0;if(!s.some(t=>t.h===1))s[s.length-1].h=1}}
function assembler(m){
  const out=[];
  m.tracks.forEach((t,i)=>{if(t.h===4)return;
    let split=60;
    for(const n of t.notes)out.push({...n,tr:i,h:n.p<21||n.p>108?2:t.h===3?(n.p>=split?0:1):t.h})});
  out.sort((a,b)=>a.t-b.t||a.p-b.p);
  const z=out.length?Math.max(0,Math.min(out[0].t-.02,20)):0; // enlève le long silence du début
  const cut=z>1.5?z-.8:0;if(cut)for(const n of out)n.t-=cut;
  const beats=m.beats.map(b=>({t:b.t-cut,bar:b.bar})).filter(b=>b.t>=-.001);
  return{notes:out,beats,dur:out.reduce((a,n)=>Math.max(a,n.t+n.d),0),maxd:out.reduce((a,n)=>Math.max(a,n.d),0)}}
