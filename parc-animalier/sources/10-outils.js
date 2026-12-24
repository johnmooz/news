/* ===== Outils : hasard, bruit, géométrie ===== */
const V3=THREE.Vector3, C3=THREE.Color, M4=THREE.Matrix4;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2;
const smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const rand=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash2=(x,y,s=0)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul(s|0,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
function noise2(x,y,s=0){const xi=Math.floor(x),yi=Math.floor(y);let u=x-xi,v=y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);
  return lerp(lerp(hash2(xi,yi,s),hash2(xi+1,yi,s),u),lerp(hash2(xi,yi+1,s),hash2(xi+1,yi+1,s),u),v)}
const fbm2=(x,y,s=0,o=4)=>{let a=.5,r=0,t=0;for(let i=0;i<o;i++){r+=a*noise2(x,y,s+i*17);t+=a;a*=.5;x*=2.03;y*=2.03}return r/t};
const col=c=>c&&c.isColor?c:new C3(c);
const fmt=n=>Math.round(n).toLocaleString('fr-FR')+' €';

/* Fusion de géométries avec couleur par sommet et canal aMat (0 pelage, 1 mat, 2 brillant, 3 lumineux) */
function mergeParts(parts){
  let nv=0,ni=0;for(const p of parts){const g=p.geo;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),co=new Float32Array(nv*3),mat=new Float32Array(nv),uv=new Float32Array(nv*2),idx=new Uint32Array(ni),bone=new Uint16Array(nv);
  let o=0,k=0;
  for(const p of parts){const g=p.geo,P=g.attributes.position,N=g.attributes.normal,CC=g.attributes.color,U=g.attributes.uv,n=P.count,c=col(p.color||'#fff');
    pos.set(P.array.subarray(0,n*3),o*3);nor.set(N.array.subarray(0,n*3),o*3);if(U)uv.set(U.array.subarray(0,n*2),o*2);
    for(let i=0;i<n;i++){co[(o+i)*3]=CC?CC.array[i*3]:c.r;co[(o+i)*3+1]=CC?CC.array[i*3+1]:c.g;co[(o+i)*3+2]=CC?CC.array[i*3+2]:c.b;mat[o+i]=p.mat??1;bone[o+i]=p.bone||0}
    if(g.index)for(let i=0;i<g.index.count;i++)idx[k++]=g.index.array[i]+o;else for(let i=0;i<n;i++)idx[k++]=i+o;
    o+=n}
  return{pos,nor,col:co,mat,uv,idx,bone,nv}}
function toGeo(m){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(m.pos,3));g.setAttribute('normal',new THREE.BufferAttribute(m.nor,3));g.setAttribute('color',new THREE.BufferAttribute(m.col,3));g.setAttribute('uv',new THREE.BufferAttribute(m.uv,2));g.setAttribute('aMat',new THREE.BufferAttribute(m.mat,1));g.setIndex(new THREE.BufferAttribute(m.idx,1));return g}
const _m=new M4,_q=new THREE.Quaternion,_e=new THREE.Euler,_v=new V3,_s=new V3;
function xf(geo,p=[0,0,0],r=[0,0,0],s=[1,1,1]){geo.applyMatrix4(_m.compose(_v.set(...p),_q.setFromEuler(_e.set(...r)),_s.set(...(typeof s=='number'?[s,s,s]:s))));return geo}
/* Tube effilé le long de points */
function taper(pts,r0,r1,seg=10,rad=6,curve=true){
  const c=pts.map(p=>new V3(...p)),cu=curve&&c.length>2?new THREE.CatmullRomCurve3(c):new THREE.LineCurve3(c[0],c[c.length-1]);
  const fr=cu.computeFrenetFrames(seg,false),pos=[],nor=[],idx=[],uv=[];
  for(let i=0;i<=seg;i++){const t=i/seg,p=cu.getPointAt(t),r=lerp(r0,r1,t);
    for(let j=0;j<=rad;j++){const a=j/rad*TAU,s=Math.sin(a),k=-Math.cos(a),N=fr.normals[i],B=fr.binormals[i],nx=k*N.x+s*B.x,ny=k*N.y+s*B.y,nz=k*N.z+s*B.z;pos.push(p.x+r*nx,p.y+r*ny,p.z+r*nz);nor.push(nx,ny,nz);uv.push(j/rad,t)}}
  for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*(rad+1)+j,b=a+rad+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
/* Feuille / oreille / nageoire : surface en creux, double face, avec épaisseur */
function leaf(w,h,cup=.2,round=.8,thick=.02,c1='#fff',c2=null,bend=0,sweep=0){
  const U=8,Vn=8,pos=[],idx=[],cc=[];const a=col(c1),b=col(c2||c1);
  for(let side=0;side<2;side++)for(let j=0;j<=Vn;j++)for(let i=0;i<=U;i++){const u=i/U*2-1,v=j/Vn,W=w*Math.pow(Math.sin(Math.PI*(lerp(.12,1,v)**round)),.75)*(j==Vn?0:1);
    const x=u*W+sweep*v*v*h,y=v*h,edge=Math.max(0,1-u*u)*Math.sqrt(Math.max(0,1-v)),z=cup*w*(u*u-1)+bend*v*v*h+(side?-1:1)*thick*edge;
    pos.push(x,y,z);const c=side?a:b;cc.push(c.r,c.g,c.b)}
  const n=(U+1)*(Vn+1);for(let s=0;s<2;s++)for(let j=0;j<Vn;j++)for(let i=0;i<U;i++){const q=s*n+j*(U+1)+i,r=q+U+1;s?idx.push(q,r,q+1,r,r+1,q+1):idx.push(q,q+1,r,r,q+1,r+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));g.setIndex(idx);g.computeVertexNormals();return g}
