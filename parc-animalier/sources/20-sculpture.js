/* ===== Sculpture des animaux : surface implicite lissée -> maillage + squelette ===== */
class Sculpt{
  constructor(k=.08){this.k=k;this.prims=[];this.bones=[];this.hard=[];this.names={}}
  bone(name,parent,x,y,z){this.names[name]=this.bones.length;this.bones.push({name,parent:parent==null?-1:this.names[parent],p:[x,y,z]});return name}
  cone(b,a,c,ra,rb,color,o={}){const sx=o.sx||1;
    this.prims.push({t:0,b:this.names[b],a,c,ra,rb,col:col(color),k:o.k??this.k,sx,cx:(a[0]+c[0])/2,B:[(a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2],R:Math.hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2])/2+Math.max(ra,rb)*Math.max(1,sx)});return this}
  ball(b,c,r,color,o={}){r=typeof r=='number'?[r,r,r]:r;let m=null;
    if(o.rot){const M=new THREE.Matrix3().setFromMatrix4(new M4().makeRotationFromEuler(new THREE.Euler(...o.rot)));m=M.transpose().elements.slice()}
    this.prims.push({t:1,b:this.names[b],a:c,r,col:col(color),k:o.k??this.k,m,B:c,R:Math.max(...r)});return this}
  add(b,geo,color,mat=1,low,souple){this.hard.push({geo,color,mat,low,bone:souple?999:this.names[b]});return this}
  both(fn){fn(1);fn(-1);return this}
  d1(p,x,y,z){
    if(p.t==0){const{a,c,ra,rb}=p;let px=(x-p.cx)/p.sx+p.cx-a[0],py=y-a[1],pz=z-a[2];const bx=c[0]-a[0],by=c[1]-a[1],bz=c[2]-a[2];
      const h=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz||1e-9),0,1);px-=bx*h;py-=by*h;pz-=bz*h;const d=Math.sqrt(px*px+py*py+pz*pz)-(ra+(rb-ra)*h);return p.sx<1?d*(.5+.5*p.sx):d}
    let px=x-p.a[0],py=y-p.a[1],pz=z-p.a[2];const m=p.m,r=p.r;if(m){const X=m[0]*px+m[3]*py+m[6]*pz,Y=m[1]*px+m[4]*py+m[7]*pz,Z=m[2]*px+m[5]*py+m[8]*pz;px=X;py=Y;pz=Z}
    const u=px/r[0],v=py/r[1],w=pz/r[2],k0=Math.sqrt(u*u+v*v+w*w);if(k0<1e-5)return-Math.min(r[0],r[1],r[2]);
    const k1=Math.sqrt((u/r[0])**2+(v/r[1])**2+(w/r[2])**2);return k0*(k0-1)/k1}
  sdf(x,y,z,list){let d=1e3;const L=list||this.prims;
    for(let i=0;i<L.length;i++){const p=L[i],q=p.B,dx=x-q[0],dy=y-q[1],dz=z-q[2],lim=d+p.k+p.R;
      if(lim>0&&dx*dx+dy*dy+dz*dz>lim*lim)continue;
      const e=this.d1(p,x,y,z),k=p.k,h=Math.max(k-Math.abs(d-e),0)/(k||1);d=Math.min(d,e)-h*h*k*.25}
    return d}
  grad(x,y,z,e){const g=[this.sdf(x+e,y,z)-this.sdf(x-e,y,z),this.sdf(x,y+e,z)-this.sdf(x,y-e,z),this.sdf(x,y,z+e)-this.sdf(x,y,z-e)],l=Math.hypot(...g)||1;return[g[0]/l,g[1]/l,g[2]/l]}
  /* point de la surface dans une direction */
  hit(o,d){const l=Math.hypot(...d);d=d.map(v=>v/l);let t=0;for(let i=0;i<60;i++){const s=this.sdf(o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t);if(s>-.0008)break;t+=Math.max(-s*.7,.0015)}
    const p=[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t];return{p,n:this.grad(...p,.004)}}
  bounds(){const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const p of this.prims)for(let i=0;i<3;i++){a[i]=Math.min(a[i],p.B[i]-p.R);b[i]=Math.max(b[i],p.B[i]+p.R)}return[a,b]}
  mesh(step){ // surface nets
    const[lo,hi]=this.bounds(),pad=step*2.5;for(let i=0;i<3;i++){lo[i]-=pad;hi[i]+=pad}
    const B=4,n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/step/B)*B+1),[nx,ny,nz]=n,val=new Float32Array(nx*ny*nz).fill(1),at=(i,j,k)=>i+nx*(j+ny*k);
    const hb=step*B/2,rad=hb*Math.sqrt(3);
    for(let k=0;k<nz-1;k+=B)for(let j=0;j<ny-1;j+=B)for(let i=0;i<nx-1;i+=B){
      const cx=lo[0]+i*step+hb,cy=lo[1]+j*step+hb,cz=lo[2]+k*step+hb,near=[];
      for(const p of this.prims){const r=p.R+p.k+rad*1.6;if((cx-p.B[0])**2+(cy-p.B[1])**2+(cz-p.B[2])**2<r*r)near.push(p)}
      let c=near.length?this.sdf(cx,cy,cz,near):1;const skip=Math.abs(c)>rad*(c<0?1.5:1.35)+this.k;
      for(let kk=0;kk<=B;kk++)for(let jj=0;jj<=B;jj++)for(let ii=0;ii<=B;ii++){const q=at(i+ii,j+jj,k+kk);
        if(skip){if(c<0&&val[q]==1)val[q]=-1;continue}
        val[q]=this.sdf(lo[0]+(i+ii)*step,lo[1]+(j+jj)*step,lo[2]+(k+kk)*step,near)}}
    const map=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[];
    const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];const c=new Float32Array(8);
    for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let m=0;
      for(let q=0;q<8;q++){c[q]=val[at(i+(q&1),j+(q>>1&1),k+(q>>2))];if(c[q]<0)m|=1<<q}
      if(m==0||m==255)continue;let x=0,y=0,z=0,s=0;
      for(const[a,b]of E){const u=c[a]<0,v=c[b]<0;if(u==v)continue;const t=c[a]/(c[a]-c[b]);x+=lerp(a&1,b&1,t);y+=lerp(a>>1&1,b>>1&1,t);z+=lerp(a>>2,b>>2,t);s++}
      map[at(i,j,k)]=P.length/3;P.push(lo[0]+(i+x/s)*step,lo[1]+(j+y/s)*step,lo[2]+(k+z/s)*step)}
    const quad=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
    for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=val[at(i,j,k)]<0;
      if(v!=val[at(i+1,j,k)]<0)quad(map[at(i,j-1,k-1)],map[at(i,j,k-1)],map[at(i,j,k)],map[at(i,j-1,k)],v);
      if(v!=val[at(i,j+1,k)]<0)quad(map[at(i-1,j,k-1)],map[at(i-1,j,k)],map[at(i,j,k)],map[at(i,j,k-1)],v);
      if(v!=val[at(i,j,k+1)]<0)quad(map[at(i-1,j-1,k)],map[at(i,j-1,k)],map[at(i,j,k)],map[at(i-1,j,k)],v)}
    return{P:new Float32Array(P),I}}
  build(paint,target=5200,size=1){
    const full=this.hard;this.hard=full.filter(h=>h.low!==0).map(h=>h.low?{...h,geo:h.low}:h);const far=this.make(size/26,paint,size);this.hard=full;
    const minR=Math.min(...this.prims.map(p=>p.t?Math.min(...p.r):Math.min(p.ra,p.rb))),s0=size/26;
    let step=s0*Math.sqrt(far.surf/target);step=Math.min(step,Math.max(minR*1.35,size/80));
    return{near:this.make(step,paint,size),far}}
  make(step,paint,size){
    const{P,I}=this.mesh(step),n=P.length/3,H=mergeParts(this.hard),N=n+H.nv;
    const pos=new Float32Array(N*3),nor=new Float32Array(N*3),co=new Float32Array(N*3),mat=new Float32Array(N),si=new Uint16Array(N*4),sw=new Float32Array(N*4),idx=new Uint32Array(I.length+H.idx.length);
    const nb=this.bones.length,W=new Float32Array(nb),ss=size*.022,sc=size*.012,out=new C3;
    for(let i=0;i<n;i++){let x=P[i*3],y=P[i*3+1],z=P[i*3+2],g;
      for(let r=0;r<2;r++){g=this.grad(x,y,z,step*.25);const d=clamp(this.sdf(x,y,z),-step,step);x-=g[0]*d*.8;y-=g[1]*d*.8;z-=g[2]*d*.8}
      g=this.grad(x,y,z,step*.35);
      W.fill(0);let R=0,G=0,Bc=0,t=0,dm=1e9;const D=[];for(const p of this.prims){const d=this.d1(p,x,y,z);D.push(d);if(d<dm)dm=d}
      this.prims.forEach((p,q)=>{const e=D[q]-dm;if(e>size*.3)return;W[p.b]+=Math.exp(-e/ss);const w=Math.exp(-e/sc);R+=p.col.r*w;G+=p.col.g*w;Bc+=p.col.b*w;t+=w});
      out.setRGB(R/t,G/t,Bc/t);if(paint)paint(out,x,y,z,g);{const h1=size*.035,h2=size*.1,a=clamp(this.sdf(x+g[0]*h1,y+g[1]*h1,z+g[2]*h1)/h1,0,1),b=clamp(this.sdf(x+g[0]*h2,y+g[1]*h2,z+g[2]*h2)/h2,0,1);out.multiplyScalar((.5+.5*a)*(.62+.38*b))}
      pos.set([x,y,z],i*3);nor.set(g,i*3);co.set([out.r,out.g,out.b],i*3);
      let tot=0;for(let q=0;q<4;q++){let b=0;for(let u=1;u<nb;u++)if(W[u]>W[b])b=u;si[i*4+q]=b;sw[i*4+q]=W[b];tot+=W[b];W[b]=0}
      for(let q=0;q<4;q++)sw[i*4+q]/=tot}
    pos.set(H.pos,n*3);nor.set(H.nor,n*3);co.set(H.col,n*3);mat.set(H.mat,n);
    for(let i=0;i<H.nv;i++){const o=(n+i)*4;if(H.bone[i]!=999){si[o]=H.bone[i];sw[o]=1;continue}const x=H.pos[i*3],y=H.pos[i*3+1],z=H.pos[i*3+2];W.fill(0);let dm=1e9;const D=this.prims.map(p=>{const d=this.d1(p,x,y,z);if(d<dm)dm=d;return d});this.prims.forEach((p,q)=>W[p.b]+=Math.exp(-(D[q]-dm)/(ss*1.6)));let tot=0;for(let q=0;q<4;q++){let b=0;for(let u=1;u<nb;u++)if(W[u]>W[b])b=u;si[o+q]=b;sw[o+q]=W[b];tot+=W[b];W[b]=0}for(let q=0;q<4;q++)sw[o+q]/=tot}
    idx.set(I);for(let i=0;i<H.idx.length;i++)idx[I.length+i]=H.idx[i]+n;
    const g=new THREE.BufferGeometry(),A=(k,a,s)=>g.setAttribute(k,new THREE.BufferAttribute(a,s));
    A('position',pos,3);A('normal',nor,3);A('color',co,3);A('aMat',mat,1);A('skinIndex',si,4);A('skinWeight',sw,4);g.setIndex(new THREE.BufferAttribute(idx,1));
    g.computeBoundingSphere();g.boundingSphere.radius*=1.35;g.computeBoundingBox();
    return{geo:g,surf:n}}
}

/* Matière des animaux : motifs calculés au pixel dans l'espace de repos */
const PATTERN_GLSL=`
uniform int uPat;uniform vec4 uP;uniform vec3 uPc,uPc2;uniform float uFur,uSz,uDens;
#ifdef POILS
varying float vC;
#endif

varying vec3 vR;varying float vMt;
float h31(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return .5*n3(p)+.25*n3(p*2.03)+.125*n3(p*4.1)+.0625*n3(p*8.2);}
vec2 vor(vec3 p){vec3 b=floor(p),f=fract(p);float a=9.,c=9.;for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec3 g=vec3(i,j,k),o=vec3(h31(b+g),h31(b+g+31.7),h31(b+g+57.3))*.8+.1;vec3 r=g+o-f;float d=dot(r,r);if(d<a){c=a;a=d;}else if(d<c)c=d;}return sqrt(vec2(a,c));}
vec3 pelage(vec3 c,vec3 p){float s=uP.x,lt=uP.y;
 if(uPat==1){float w=smoothstep(lt*.8,lt*1.15,p.y);float ph=mix(p.y*s*1.35,(p.z*1.+p.y*.35*sign(p.z+.1))*s,w)+fb(p*s*.18)*3.4;float v=sin(ph);c=mix(c,uPc,smoothstep(-.12,.12,v)*step(uP.z,p.y));}
 else if(uPat==2){vec2 v=vor(p*s+fb(p*s*2.)*.5);float e=smoothstep(.07,.13,v.y-v.x);vec3 b=mix(uPc,uPc2,smoothstep(.0,.6,v.x));c=mix(c,b,e*smoothstep(lt*.45,lt*.9,p.y)*uP.z);}
 else if(uPat==3){float w=smoothstep(lt*.7,lt*1.2,p.y);float ph=mix(p.y*s*1.2,p.z*s+p.y*s*.25,w)+fb(p*s*.3)*6.;float th=.45+.55*n3(p*s*.45+9.);float v=sin(ph);c=mix(c,uPc,smoothstep(th-.1,th+.12,v)*uP.z*(uP.w>0.?1.-smoothstep(uP.w,uP.w+.09,p.z):1.));}
 else if(uPat==4){vec3 q=p*s+(fb(p*s*1.3)-.4)*.5;vec2 v=vor(q);float r=v.x;float ring=smoothstep(.2,.26,r)*(1.-smoothstep(.36,.42,r));float br=smoothstep(.28,.42,n3(q*3.1));float leg=smoothstep(lt*.6,lt*1.05,p.y);float dot1=1.-smoothstep(.26,.32,r);c=mix(c,uPc2,(1.-smoothstep(.25,.36,r))*leg*uP.z);c=mix(c,uPc,mix(dot1,max(ring*br,uP.w*(1.-smoothstep(.05,.09,r))),leg)*uP.z);}
 else if(uPat==5){vec2 v=vor(p*s);c=mix(c,uPc,(1.-smoothstep(uP.z,uP.z+.06,v.x))*smoothstep(lt*.3,lt*.7,p.y));}
 else if(uPat==6){float v=fb(p*s+4.);c=mix(c,uPc,smoothstep(uP.z,uP.z+.03,v));}
 else if(uPat==7){vec2 v=vor(p*s*vec3(1.,1.4,1.));c*=mix(.55,1.12,smoothstep(.0,.16,v.y-v.x))*(.85+.3*h31(floor(p*s)));}
 else if(uPat==8){p=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*p;float v=abs(n3(p*s)-.5)+.6*abs(n3(p*s*2.3)-.5);c*=mix(.68,1.06,smoothstep(.02,.16,v));}
 return c;}
float relief(vec3 p){if(uPat==7){vec2 v=vor(p*uP.x*vec3(1.,1.4,1.));return smoothstep(.0,.2,v.y-v.x)*.07/uP.x;}
 if(uPat==8){p=mat3(.36,.48,-.8,-.8,.6,0.,.48,.64,.6)*p;return (abs(n3(p*uP.x)-.5)+.6*abs(n3(p*uP.x*2.3)-.5))*.16/uP.x;}
 vec3 q=p/uSz;return (n3(q*vec3(150.,100.,45.))+.6*n3(q*vec3(290.,190.,90.)))*.0011*uSz*uFur;}
`;
const uTime={value:0};
/* Pelage : couches superposées dessinées par instances, découpées en mèches */
const uPoil={value:1};
function peau(pat=0,o={}){
  const fab=poils=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:o.rough??.86,metalness:0,side:poils?THREE.FrontSide:THREE.DoubleSide,envMapIntensity:o.env??.6});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPat:{value:pat},uP:{value:new THREE.Vector4(...(o.p||[1,1,1,0]))},uPc:{value:col(o.c||'#000')},uPc2:{value:col(o.c2||o.c||'#000')},uFur:{value:o.fur??1},uSz:{value:o.sz||2},uDens:{value:(o.dens||125)/(o.sz||2)},uLg:{value:(o.poil||0)*(o.sz||2)}});
    s.vertexShader='attribute float aMat;varying vec3 vR;varying float vMt;\n'+(poils?'attribute float aC;varying float vC;uniform float uLg;\n':'')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvR=position;vMt=aMat;'+(poils?'vC=aC;transformed+=(normal*.8+vec3(0.,-.42,-.5)*aC)*uLg*aC;':''));
    s.fragmentShader=(poils?'#define POILS\n':'')+PATTERN_GLSL+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>\nif(vMt<.5){diffuseColor.rgb=pelage(diffuseColor.rgb,vR);diffuseColor.rgb*=.88+.24*fb(vR*vec3(30.,20.,9.));}
#ifdef POILS
if(vMt>.5)discard;{vec3 q=vR*uDens+vC*vec3(.0,.55,.35);vec3 ce=floor(q),fr=fract(q)-.5;float hh=.35+.65*h31(ce+3.1);float ra=.62*(1.-vC/hh);if(vC>hh||length(fr)>ra+.08)discard;diffuseColor.rgb*=(.58+.62*vC)*(.8+.4*h31(ce+7.7));}
#endif`)
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(vMt>1.5)roughnessFactor=.08;')
     .replace('#include <normal_fragment_maps>',`if(vMt<.5){float hh=relief(vR);vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition);vec3 R1=cross(sy,normal),R2=cross(normal,sx);float det=dot(sx,R1)*faceDirection;vec3 gr=sign(det)*(dFdx(hh)*R1+dFdy(hh)*R2);float fade=1.-smoothstep(14.,40.,length(vViewPosition));normal=normalize(abs(det)*normal+gr*fade);}`)
     .replace('#include <opaque_fragment>','if(vMt<.5){float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*fr*.45*uFur*(.25+saturate(reflectedLight.directDiffuse.g+reflectedLight.indirectDiffuse.g));}\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'peau'+(poils?'P':'');return m};const m=fab(0);if(o.poil)m.poils=fab(1);return m}
