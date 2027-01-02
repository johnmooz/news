// Fabrique ../jeu/modeles/vehicules.bin : carrosseries du jeu « Lille Ville Ouverte » (même auteur).
// node vehicules.mjs  (LVO = dossier sources/src de lille-ville-ouverte ; esbuild et three installés)
import {build} from 'esbuild';import fs from 'fs';
const L=process.env.LVO||'/home/claude/johnmooz/lille-ville-ouverte/sources/src',here=new URL('.',import.meta.url).pathname,tmp='/tmp/veh.mjs';
const vides={'./matieres.js':'export const U={}','./zoo.js':'export const barque=()=>0','./vehicules9.js':'export const TYPES9=[]','./engins.js':'export const TYPES10=[]'};
await build({stdin:{contents:`import{TYPES}from'./vehicules.js';import{Mail}from'./outils.js';
const V={berline:0,citadine:0,break:0,police:0,camionnette:0,ambulance:0,bus:0},B=[],J={};let n=0;const put=a=>{const o=n;const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);B.push(b);n+=b.length;const k=(4-n%4)%4;if(k){B.push(Buffer.alloc(k));n+=k}return o};
const geo=m=>{const nv=m.p.length/3;if(!nv)return null;const N=new Int8Array(nv*4),C=new Uint8Array(nv*4);for(let i=0;i<nv;i++)for(let k=0;k<3;k++){N[i*4+k]=Math.round(m.n[i*3+k]*127);C[i*4+k]=Math.round(Math.pow(Math.min(1,m.c[i*3+k]),1/2.2)*255)}return[nv,m.i.length,put(new Float32Array(m.p)),put(N),put(C),nv>65535?put(new Uint32Array(m.i)):put(new Uint16Array(m.i))]};
for(const id in V){const t=TYPES.find(t=>t.id===id),m=t.mk();J[id]={g:{p:geo(m.P),v:geo(m.G),d:geo(m.D),f:geo(m.F)},roues:m.roues,wr:m.wr,st:m.st,L:m.L,W:m.W,H:m.H}}
const R=[0,1,2].map(s=>{const g=ROUE(s),a=g.attributes;return geo({p:a.position.array,n:a.normal.array,c:a.color.array,i:Array.from(g.index.array)})});J.roues=R;
import fs from'fs';fs.writeFileSync('${here}../jeu/modeles/vehicules.bin',Buffer.concat(B));fs.writeFileSync('${here}../jeu/modeles/vehicules.json',JSON.stringify(J));console.log(Object.entries(J).map(([k,v])=>k+' '+(v.g?Object.values(v.g).map(x=>x?x[1]/3:0):'')).join('\\n'),n/1024|0,'Ko');`,resolveDir:L},bundle:true,platform:'node',format:'esm',outfile:tmp,nodePaths:['/home/claude/w/node_modules'],plugins:[{name:'v',setup(b){b.onResolve({filter:/^\.\//},a=>vides[a.path]!==undefined?{path:a.path,namespace:'vide'}:undefined);b.onLoad({filter:/.*/,namespace:'vide'},a=>({contents:vides[a.path]}));b.onLoad({filter:/vehicules\.js$/},a=>({contents:fs.readFileSync(a.path,'utf8')+'\nglobalThis.ROUE=s=>roue(s,0);'}))}}]});
await import(tmp);
