// Moteurs : chaque explosion est calculée, cylindre par cylindre, puis jouée en boucle à la vitesse du régime
import{lim,graine}from'./outils.js';
// ral/max : tours par minute ; al : instants d'allumage dans un cycle ; fr : résonances d'échappement ; cl : claquement diesel
const reg=n=>[...Array(n)].map((_,i)=>i/n);
export const GENRES={
 voiture:{ral:850,max:6200,al:reg(4),fr:[95,210,520],d:.012,br:.16,cl:0,v:.34,pb:1500},
 sportive:{ral:950,max:7400,al:reg(6),fr:[85,260,780],d:.011,br:.2,cl:0,v:.42,pb:2600,pet:1},
 supercar:{ral:1100,max:8800,al:reg(12).map((x,i)=>x+(i%2)*.012),fr:[120,410,1250],d:.007,br:.2,cl:0,v:.44,pb:4200,pet:1},
 diesel:{ral:780,max:4400,al:reg(4),fr:[70,160,900],d:.016,br:.2,cl:.55,v:.4,pb:1300,tu:1},
 camion:{ral:600,max:2300,al:reg(6),fr:[48,105,640],d:.026,br:.24,cl:.6,v:.58,pb:850,tu:1.5,air:1},
 bus:{ral:620,max:2200,al:reg(6),fr:[42,82,300],d:.03,br:.12,cl:.22,v:.5,pb:520,tu:.6,air:1,boite:1},
 moto:{ral:1250,max:10200,al:[0,.375],fr:[130,330,980],d:.01,br:.26,cl:0,v:.42,pb:3200,pet:1},
 scooter:{ral:1900,max:8600,al:[0,.5],fr:[240,560,1700],d:.005,br:.3,cl:0,v:.24,pb:2600},
 rotor:{ral:1100,max:1500,al:reg(4),fr:[34,62,190],d:.03,br:.5,cl:.12,v:.85,pb:900,tu:1.2},
 helice:{ral:800,max:2700,al:reg(6),fr:[88,176,420],d:.012,br:.2,cl:.1,v:.62,pb:1700},
 reac:{ral:2400,max:9000,al:reg(9).map((x,i)=>x+(i%3)*.02),fr:[180,620,2100],d:.02,br:1.1,cl:0,v:.62,pb:3800,tu:2.4},
 chenille:{ral:650,max:2400,al:reg(12),fr:[44,88,520],d:.024,br:.4,cl:.9,v:.8,pb:1000,tu:1.4},
 bateau:{ral:750,max:5200,al:reg(6),fr:[70,190,520],d:.014,br:.35,cl:0,v:.45,pb:1600},
 peniche:{ral:260,max:900,al:reg(3),fr:[46,92,260],d:.03,br:.18,cl:.35,v:.6,pb:620},
 elec:{ral:300,max:4000,elec:1,v:.07,pb:1800},velo:{velo:1,v:0}};
export const GENRE={1:'voiture',2:'sportive',3:'supercar',4:'diesel',5:'camion',6:'moto',7:'scooter',8:'elec',9:'velo',10:'bus',12:'rotor',13:'helice',14:'reac',15:'chenille',16:'bateau',17:'peniche'};
const BANC={};
function boucle(A,k,rpm){const c=BANC[k+rpm];if(c)return c;const G=GENRES[k],sr=A.sampleRate,cy=rpm/120,nc=Math.max(6,Math.round(cy*.9)),N=Math.round(nc/cy*sr),b=A.createBuffer(1,N,sr),o=b.getChannelData(0),r=graine(k.length*31+rpm);const am=G.al.map(()=>.82+r()*.36),pr=G.fr.map((f,i)=>[f*2*Math.PI/sr,[1,.62,.3][i],Math.exp(-1/(G.d*[1.5,.9,.5][i]*sr))]);
 for(let c_=0;c_<nc;c_++)G.al.forEach((t,q)=>{const s=Math.round((c_+t+(r()-.5)*.006)/cy*sr),a=am[q]*(.9+r()*.2),L=Math.min(N,Math.round(G.d*7*sr)),ph=r()*.4;const e=pr.map(p=>1);let bl=0;for(let i=0;i<L;i++){let v=0;for(let z=0;z<pr.length;z++){v+=Math.sin(pr[z][0]*i+ph*z)*pr[z][1]*e[z];e[z]*=pr[z][2]}bl+=((r()*2-1)-bl)*.32;v+=bl*G.br*Math.exp(-i/(G.d*.8*sr));if(G.cl){const j=i-Math.round(.0012*sr);if(j>=0&&j<sr*.007)v+=(r()*2-1)*G.cl*Math.exp(-j/(sr*.0016))*(.6+.4*Math.sin(j*.9))}const at=i<20?i/20:1;o[((s+i)%N+N)%N]+=v*a*at}});
 let m=0,dc=0;for(let i=0;i<N;i++)dc+=o[i];dc/=N;for(let i=0;i<N;i++){o[i]-=dc;m=Math.max(m,Math.abs(o[i]))}for(let i=0;i<N;i++)o[i]=Math.tanh(o[i]/m*1.9)*.8;return BANC[k+rpm]={b,cy}}
export class Moteur{constructor(A,dest,bruit){this.A=A;this.dest=dest;this.bruit=bruit;this.k=null;this.r=0;this.pan=A.createStereoPanner();this.out=A.createGain();this.out.gain.value=0;this.out.connect(this.pan);this.pan.connect(dest)}
 arret(){for(const s of this.src||[])try{s.stop()}catch(e){}this.src=[];this.k=null}
 monte(k){this.arret();this.k=k;const A=this.A,G=GENRES[k];this.G=G;if(G.velo)return;this.lp=A.createBiquadFilter();this.lp.type='lowpass';this.lp.Q.value=.8;this.lp.connect(this.out);this.src=[];
  if(G.elec){this.c=[];for(const[m,v]of[[1,1],[2.01,.4],[6.3,.12]]){const o=A.createOscillator(),g=A.createGain();o.type='triangle';g.gain.value=v;o.connect(g);g.connect(this.lp);o.start();this.src.push(o);this.c.push([o,m])}return}
  this.c=[G.ral*1.15,Math.sqrt(G.ral*G.max)*1.05,G.max*.8].map(rp=>{const{b,cy}=boucle(A,k,Math.round(rp)),s=A.createBufferSource(),g=A.createGain();s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g);g.connect(this.lp);s.start(0,Math.random()*b.duration);this.src.push(s);return{s,g,cy,rp:Math.log(rp)}});
  if(G.tu){const s=A.createBufferSource(),f=this.tf=A.createBiquadFilter(),g=this.tg=A.createGain(),o=this.to=A.createOscillator(),h=A.createGain();s.buffer=this.bruit;s.loop=true;f.type='bandpass';f.Q.value=9;g.gain.value=0;s.connect(f);f.connect(g);o.type='sine';h.gain.value=.12;o.connect(h);h.connect(g);g.connect(this.out);s.start();o.start();this.src.push(s,o)}}
 // regime 0-1, gaz 0-1, volume, panoramique, rapport de hauteur (effet Doppler)
 maj(k,re,gaz,vol,pan=0,dop=1){const A=this.A,t=A.currentTime;if(k!==this.k)this.monte(k);const G=this.G,q=(p,v,c=.05)=>p.setTargetAtTime(v,t,c);if(G.velo||vol<=0){q(this.out.gain,0,.08);return}this.pan.pan.setTargetAtTime(lim(pan,-1,1),t,.05);const rp=(G.ral+(G.max-G.ral)*lim(re,0,1.05))*dop;
  q(this.lp.frequency,G.pb*(.35+.95*re+.75*gaz),.06);q(this.out.gain,G.v*vol*(.42+.3*re+.38*gaz),.05);
  if(G.elec){for(const[o,m]of this.c)q(o.frequency,rp/60*2*m);return}
  const l=Math.log(rp),c=this.c;for(let i=0;i<3;i++){q(c[i].s.playbackRate,rp/120/c[i].cy,.04);let w=0;if(i===0)w=l<=c[0].rp?1:1-(l-c[0].rp)/(c[1].rp-c[0].rp);else if(i===2)w=l>=c[2].rp?1:(l-c[1].rp)/(c[2].rp-c[1].rp);else w=l<c[1].rp?(l-c[0].rp)/(c[1].rp-c[0].rp):1-(l-c[1].rp)/(c[2].rp-c[1].rp);q(c[i].g.gain,Math.sqrt(lim(w,0,1)),.05)}
  if(G.tu){q(this.tf.frequency,1400+re*4600,.25);q(this.to.frequency,1700+re*5200,.25);q(this.tg.gain,.09*G.tu*re*(.3+gaz),.2)}}}
