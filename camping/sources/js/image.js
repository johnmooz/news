// Chaîne d'image : occlusion ambiante, halos, rayons de soleil, étalonnage. Une seule passe de scène.
import * as THREE from 'three';
// courbe de lumière neutre : garde des couleurs vives sans brûler les blancs (sert aussi à l'affichage direct et au casque)
THREE.ShaderChunk.tonemapping_pars_fragment=THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',`vec3 Neutre(vec3 c){c*=toneMappingExposure;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b));if(p<.76)return c;float d=.24;float n=1.-d*d/(p+d-.76);c*=n/p;float g=1.-1./(.15*(p-n)+1.);return mix(c,vec3(n),g);}\nvec3 CustomToneMapping( vec3 color ) { return Neutre(color); }`);
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1),geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3));geo.setAttribute('uv',new THREE.Float32BufferAttribute([0,2,0,0,2,0],2));
const quad=new THREE.Mesh(geo);quad.frustumCulled=false;
const mat=(uniforms,fragmentShader,o={})=>new THREE.ShaderMaterial({uniforms,vertexShader:VS,fragmentShader,depthTest:false,depthWrite:false,toneMapped:false,...o});
const T=()=>({value:null}),V=()=>({value:new THREE.Vector2()});
export class Image3D{
  constructor(r){this.r=r;this.W=this.H=0;this.n=-1;
    this.pre=mat({t:T(),s:V()},`varying vec2 u;uniform sampler2D t;uniform vec2 s;void main(){vec3 c=vec3(0.);float w=0.;for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec4 q=texture2D(t,u+(vec2(x,y)-.5)*s*2.);vec3 p=min(q.rgb,vec3(12.));float l=max(p.r,max(p.g,p.b));float seuil=mix(1.35,1.45,step(.5,q.a));float k=smoothstep(seuil,seuil+1.1,l)/(1.+l*.25);c+=p*k;w+=1.;}gl_FragColor=vec4(c/w,1.);}`);
    this.flou=mat({t:T(),d:V()},`varying vec2 u;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.2270;c+=(texture2D(t,u+d*1.3846).rgb+texture2D(t,u-d*1.3846).rgb)*.3162;c+=(texture2D(t,u+d*3.2308).rgb+texture2D(t,u-d*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
    this.ao=mat({z:T(),s:V(),ip:{value:new THREE.Matrix4()},p:{value:new THREE.Matrix4()}},`varying vec2 u;uniform sampler2D z;uniform vec2 s;uniform mat4 ip,p;
      vec3 P(vec2 q){vec4 c=ip*vec4(vec3(q,texture2D(z,q).r)*2.-1.,1.);return c.xyz/c.w;}
      float h(vec2 q){return fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715))));}
      void main(){float d=texture2D(z,u).r;if(d>.99999){gl_FragColor=vec4(1.);return;}vec3 o=P(u);float far=-o.z;if(far>380.){gl_FragColor=vec4(1.);return;}
      vec3 dx1=P(u+vec2(s.x,0.))-o,dx2=o-P(u-vec2(s.x,0.)),dy1=P(u+vec2(0.,s.y))-o,dy2=o-P(u-vec2(0.,s.y));vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
      float R=.95+far*.016,a=0.,ph=h(gl_FragCoord.xy)*6.2832,rp=min(R*p[1][1]*.5/far,.22);
      for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float an=ph+float(i)*2.39996;vec2 q=u+vec2(cos(an)*p[0][0]/p[1][1],sin(an))*rp*f;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)continue;vec3 v=P(q)-o;float l=dot(v,v);a+=max(0.,dot(v,n)-.055-.002*far)/(l+.05)*smoothstep(R*R*1.6,0.,l);}
      a*=smoothstep(0.,.16,u.y);float k=clamp(1.-a*1.05*R/14.*2.2,0.,1.);gl_FragColor=vec4(mix(k,1.,smoothstep(180.,380.,far)));}`);
    this.aof=mat({t:T(),z:T(),d:V()},`varying vec2 u;uniform sampler2D t,z;uniform vec2 d;float L(vec2 q){float c=texture2D(z,q).r;return 1./(1.0001-c);}void main(){float z0=L(u),a=0.,w=0.;for(int i=-3;i<=3;i++){vec2 q=u+d*float(i);float k=exp(-abs(L(q)-z0)/(z0*.04+.001))*(1.-abs(float(i))*.18);a+=texture2D(t,q).r*k;w+=k;}gl_FragColor=vec4(a/w);}`);
    this.ray=mat({t:T(),z:T(),c:V(),k:{value:0}},`varying vec2 u;uniform sampler2D t,z;uniform vec2 c;uniform float k;float h(vec2 q){return fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715))));}void main(){vec2 d=(c-u)/26.;vec2 q=u+d*h(gl_FragCoord.xy);vec3 s=vec3(0.);float w=1.;for(int i=0;i<26;i++){vec4 p=texture2D(t,q);float m=step(.99999,texture2D(z,q).r);float r=length((q-c)*vec2(1.7,1.));s+=min(p.rgb,vec3(1.5))*m*w*smoothstep(.55,0.,r);w*=.955;q+=d;}gl_FragColor=vec4(s/26.*k,1.);}`);
    this.fin=mat({t:T(),b0:T(),b1:T(),b2:T(),ao:T(),ry:T(),uao:{value:0},ury:{value:0},bl:{value:.7},vit:{value:0},sat:{value:1.0},s:V(),toneMappingExposure:{value:1},tp:{value:0},net:{value:.25}},`varying vec2 u;uniform sampler2D t,b0,b1,b2,ao,ry;uniform float uao,ury,bl,vit,sat,tp,net;uniform vec2 s;
      #include <tonemapping_pars_fragment>
      vec4 S(vec2 q){return texture2D(t,q);}
      void main(){vec2 c=u-.5;float r=length(c*vec2(1.25,1.));vec4 q=S(u);
      if(vit>.01){float k=vit*smoothstep(.22,.75,r);vec4 a=q;for(int i=1;i<7;i++)a+=S(u-c*k*.028*float(i));q=a/7.;}
      else if(net>0.){vec4 a=S(u+vec2(s.x,0.))+S(u-vec2(s.x,0.))+S(u+vec2(0.,s.y))+S(u-vec2(0.,s.y));q.rgb=max(q.rgb+clamp((q.rgb-a.rgb*.25)*net,-.12,.12),0.);}
      vec3 x=q.rgb;if(uao>0.){float a=mix(1.,texture2D(ao,u).r,uao*q.a);x*=mix(vec3(a),vec3(1.),(1.-a)*x*.35);}
      vec3 h=texture2D(b0,u).rgb*.45+texture2D(b1,u).rgb*.6+texture2D(b2,u).rgb*.8;
      vec3 m=mix(clamp(x+h*bl*.35,0.,1.),CustomToneMapping(x+h*bl),q.a);
      if(ury>0.)m=1.-(1.-m)*(1.-clamp(texture2D(ry,u).rgb,0.,1.)*ury);
      m=sRGBTransferOETF(vec4(m,1.)).rgb;float g=dot(m,vec3(.299,.587,.114));m=mix(vec3(g),m,sat);m=mix(m,m*m*(3.-2.*m),.16);m*=1.-smoothstep(.5,1.05,r)*.16;
      m+=(fract(sin(dot(gl_FragCoord.xy+tp,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(m,1.);}`);
  }
  cible(w,h,o={}){return new THREE.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),{type:THREE.HalfFloatType,depthBuffer:false,...o})}
  taille(niv){const v=this.r.getDrawingBufferSize(new THREE.Vector2());if(v.x===this.W&&v.y===this.H&&niv===this.n)return;this.libere();this.W=v.x;this.H=v.y;this.n=niv;const w=v.x,h=v.y;
    this.S=this.cible(w,h,{depthBuffer:true,samples:4});this.S.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
    this.B=[2,4,8].map(k=>[this.cible(w/k/2,h/k/2),this.cible(w/k/2,h/k/2)]);if(niv>1){this.A=[0,1].map(()=>this.cible(w/2,h/2,{type:THREE.UnsignedByteType}));this.Ry=this.cible(w/3,h/3)}}
  libere(){for(const t of[this.S,this.Ry,...(this.A||[]),...(this.B||[]).flat()])if(t){t.depthTexture&&t.depthTexture.dispose();t.dispose()}this.S=this.Ry=this.A=this.B=null;this.W=0}
  passe(m,cible){quad.material=m;this.r.setRenderTarget(cible);this.r.render(quad,cam)}
  rend(scene,c,{niv=1,soleil=null,vit=0,force=.7,rayons=.5,t=0}={}){const r=this.r;this.taille(niv);const auto=r.shadowMap.autoUpdate;
    r.setRenderTarget(this.S);r.setClearColor(0,0);r.clear();r.render(scene,c);r.shadowMap.autoUpdate=false;const x=1/this.W,y=1/this.H;
    this.pre.uniforms.t.value=this.S.texture;this.pre.uniforms.s.value.set(x,y);this.passe(this.pre,this.B[0][0]);
    let src=this.B[0][0];for(let i=0;i<3;i++){const[a,b]=this.B[i],f=this.flou.uniforms;f.t.value=src.texture;f.d.value.set(1/a.width,0);this.passe(this.flou,b);f.t.value=b.texture;f.d.value.set(0,1/a.height);this.passe(this.flou,a);src=a}
    const F=this.fin.uniforms;F.uao.value=0;F.ury.value=0;
    if(niv>1){const a=this.ao.uniforms,f=this.aof.uniforms;a.z.value=f.z.value=this.S.depthTexture;a.s.value.set(x*2,y*2);a.p.value.copy(c.projectionMatrix);a.ip.value.copy(c.projectionMatrixInverse);this.passe(this.ao,this.A[0]);f.t.value=this.A[0].texture;f.d.value.set(x*2,0);this.passe(this.aof,this.A[1]);f.t.value=this.A[1].texture;f.d.value.set(0,y*2);this.passe(this.aof,this.A[0]);F.ao.value=this.A[0].texture;F.uao.value=.9;
      if(soleil){const p=soleil.clone().multiplyScalar(500).add(c.position).project(c),dv=new THREE.Vector3();c.getWorldDirection(dv);const f2=dv.dot(soleil);if(f2>.15&&Math.abs(p.x)<1.7&&Math.abs(p.y)<1.7){const q=this.ray.uniforms;q.t.value=this.S.texture;q.z.value=this.S.depthTexture;q.c.value.set(p.x*.5+.5,p.y*.5+.5);q.k.value=1.5*Math.min(1,(f2-.15)*2);this.passe(this.ray,this.Ry);F.ry.value=this.Ry.texture;F.ury.value=rayons}}}
    F.t.value=this.S.texture;F.b0.value=this.B[0][0].texture;F.b1.value=this.B[1][0].texture;F.b2.value=this.B[2][0].texture;F.bl.value=force;F.vit.value=vit;F.s.value.set(x,y);F.tp.value=t%10;F.toneMappingExposure.value=r.toneMappingExposure;
    this.passe(this.fin,null);r.shadowMap.autoUpdate=auto;r.setRenderTarget(null)}
}
