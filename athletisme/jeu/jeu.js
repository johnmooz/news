(()=>{var Tm=0,Ku=1,wm=2;var Hd=1,tu=2,Ii=3,ts=0,qt=1,Xt=2;var ci=0,Qi=1,Fs=2,Qu=3,ef=4,Am=5,Ps=100,Rm=101,Cm=102,tf=103,nf=104,Pm=200,Lm=201,Im=202,Dm=203,hh=204,uh=205,Um=206,Nm=207,Fm=208,Om=209,Bm=210,zm=211,Hm=212,km=213,Vm=214,Gm=0,Wm=1,Xm=2,$o=3,qm=4,Ym=5,$m=6,Zm=7,kd=0,Jm=1,jm=2,hi=0,nu=1,iu=2,su=3,Wa=4,Km=5,ru=6,sf="attached",Qm="detached",Vd=300,Sr=301,Er=302,fh=303,dh=304,Cl=306,ui=1e3,jn=1001,ph=1002,Qt=1003,rf=1004;var Ac=1005;var Bn=1006,e0=1007;var _a=1008;var es=1009,t0=1010,n0=1011,au=1012,Gd=1013,Ki=1014,Ui=1015,In=1016,Wd=1017,Xd=1018,Ds=1020,i0=1021,zn=1023,s0=1024,r0=1025,Us=1026,Tr=1027,ou=1028,qd=1029,a0=1030,Yd=1031,$d=1033,Rc=33776,Cc=33777,Pc=33778,Lc=33779,af=35840,of=35841,lf=35842,cf=35843,Zd=36196,hf=37492,uf=37496,ff=37808,df=37809,pf=37810,mf=37811,gf=37812,xf=37813,vf=37814,_f=37815,yf=37816,Mf=37817,bf=37818,Sf=37819,Ef=37820,Tf=37821,Ic=36492,wf=36494,Af=36495,o0=36283,Rf=36284,Cf=36285,Pf=36286;var Zo=2300,Jo=2301,Dc=2302,Lf=2400,If=2401,Df=2402;var Jd=3e3,Ns=3001,l0=3200,c0=3201,lu=0,h0=1,Hn="",wt="srgb",Fi="srgb-linear",cu="display-p3",Pl="display-p3-linear",jo="linear",yt="srgb",Ko="rec709",Qo="p3";var js=7680;var Uf=519,u0=512,f0=513,d0=514,jd=515,p0=516,m0=517,g0=518,x0=519,mh=35044;var Nf="300 es",gh=1035,Ni=2e3,el=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ff=1234567,fa=Math.PI/180,ya=180/Math.PI;function Kn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function hu(n,e){return(n%e+e)%e}function v0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function _0(n,e,t){return n!==e?(t-n)/(e-n):0}function da(n,e,t){return(1-t)*n+t*e}function y0(n,e,t,i){return da(n,e,1-Math.exp(-t*i))}function M0(n,e=1){return e-Math.abs(hu(n,e*2)-e)}function b0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function S0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function E0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function T0(n,e){return n+Math.random()*(e-n)}function w0(n){return n*(.5-Math.random())}function A0(n){n!==void 0&&(Ff=n);let e=Ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function R0(n){return n*fa}function C0(n){return n*ya}function xh(n){return(n&n-1)===0&&n!==0}function P0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function tl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L0(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),f=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var uu={DEG2RAD:fa,RAD2DEG:ya,generateUUID:Kn,clamp:en,euclideanModulo:hu,mapLinear:v0,inverseLerp:_0,lerp:da,damp:y0,pingpong:M0,smoothstep:b0,smootherstep:S0,randInt:E0,randFloat:T0,randFloatSpread:w0,seededRandom:A0,degToRad:R0,radToDeg:C0,isPowerOfTwo:xh,ceilPowerOfTwo:P0,floorPowerOfTwo:tl,setQuaternionFromProperEuler:L0,normalize:mt,denormalize:li},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],g=s[0],p=s[3],m=s[6],_=s[1],v=s[4],b=s[7],P=s[2],R=s[5],A=s[8];return r[0]=o*g+a*_+l*P,r[3]=o*p+a*v+l*R,r[6]=o*m+a*b+l*A,r[1]=c*g+h*_+u*P,r[4]=c*p+h*v+u*R,r[7]=c*m+h*b+u*A,r[2]=d*g+f*_+x*P,r[5]=d*p+f*v+x*R,r[8]=d*m+f*b+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(a*i-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new nt;function Kd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function I0(){let n=nl("canvas");return n.style.display="block",n}var Of={};function pa(n){n in Of||(Of[n]=!0,console.warn(n))}var Bf=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zf=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),mo={[Fi]:{transfer:jo,primaries:Ko,toReference:n=>n,fromReference:n=>n},[wt]:{transfer:yt,primaries:Ko,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Pl]:{transfer:jo,primaries:Qo,toReference:n=>n.applyMatrix3(zf),fromReference:n=>n.applyMatrix3(Bf)},[cu]:{transfer:yt,primaries:Qo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(zf),fromReference:n=>n.applyMatrix3(Bf).convertLinearToSRGB()}},D0=new Set([Fi,Pl]),dt={enabled:!0,_workingColorSpace:Fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!D0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=mo[e].toReference,s=mo[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return mo[n].primaries},getTransfer:function(n){return n===Hn?jo:mo[n].transfer}};function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,il=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ks===void 0&&(Ks=nl("canvas")),Ks.width=e.width,Ks.height=e.height;let i=Ks.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ks}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=nl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mr(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,sl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Kn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,Dn=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=jn,s=jn,r=Bn,o=_a,a=zn,l=es,c=n.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Kn(),this.name="",this.source=new sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ns?wt:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ui:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ui:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===wt?Ns:Jd}set encoding(e){pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ns?wt:Hn}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Vd;Dn.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(f+1)/2,P=(m+1)/2,R=(h+d)/4,A=(u+g)/4,D=(x+p)/4;return v>b&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=R/i,r=A/i):b>P?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=R/s,r=D/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=A/r,s=D/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vh=class extends ns{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(pa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ns?wt:Hn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Dn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new sl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends vh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},rl=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _h=class extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let p=1-a,m=l*d+c*f+h*x+u*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),R=Math.atan2(P,m*_);p=Math.sin(p*R)/P,a=Math.sin(a*R)/P}let b=a*_;if(l=l*p+d*b,c=c*p+f*b,h=h*p+x*b,u=u*p+g*b,p===1-a){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-a*f,e[t+2]=c*x+h*f+a*d-l*u,e[t+3]=h*x-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new w,Hf=new fi,di=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),xo.subVectors(this.max,na),Qs.subVectors(e.a,na),er.subVectors(e.b,na),tr.subVectors(e.c,na),Yi.subVectors(er,Qs),$i.subVectors(tr,er),Ts.subVectors(Qs,tr);let t=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-Ts.z,Ts.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,Ts.z,0,-Ts.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-Ts.y,Ts.x,0];return!Bc(t,Qs,er,tr,xo)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Qs,er,tr,xo))?!1:(vo.crossVectors(Yi,$i),t=[vo.x,vo.y,vo.z],Bc(t,Qs,er,tr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ai=[new w,new w,new w,new w,new w,new w,new w,new w],$n=new w,go=new di,Qs=new w,er=new w,tr=new w,Yi=new w,$i=new w,Ts=new w,na=new w,xo=new w,vo=new w,ws=new w;function Bc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ws.fromArray(n,r);let a=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=e.dot(ws),c=t.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var F0=new di,ia=new w,zc=new w,pi=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):F0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(zc)),this.expandByPoint(ia.copy(e.center).sub(zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new w,Hc=new w,_o=new w,Zi=new w,kc=new w,yo=new w,Vc=new w,Ma=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hc.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(_o),a=Zi.dot(this.direction),l=-Zi.dot(_o),c=Zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Hc).addScaledVector(_o,d),f}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),s=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,s,r){kc.subVectors(t,e),yo.subVectors(i,e),Vc.crossVectors(kc,yo);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let l=a*this.direction.dot(yo.crossVectors(Zi,yo));if(l<0)return null;let c=a*this.direction.dot(kc.cross(Zi));if(c<0||l+c>o)return null;let h=-a*Zi.dot(Vc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,d,f,x,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,d,f,x,g,p)}set(e,t,i,s,r,o,a,l,c,h,u,d,f,x,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/nr.setFromMatrixColumn(e,0).length(),r=1/nr.setFromMatrixColumn(e,1).length(),o=1/nr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=x+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d+g*a,t[4]=x*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-x,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,x=a*h,g=a*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,f=o*c,x=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,B0)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ji.crossVectors(i,Pn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ji.crossVectors(i,Pn)),Ji.normalize(),Mo.crossVectors(Pn,Ji),s[0]=Ji.x,s[4]=Mo.x,s[8]=Pn.x,s[1]=Ji.y,s[5]=Mo.y,s[9]=Pn.y,s[2]=Ji.z,s[6]=Mo.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],g=i[6],p=i[10],m=i[14],_=i[3],v=i[7],b=i[11],P=i[15],R=s[0],A=s[4],D=s[8],y=s[12],S=s[1],U=s[5],V=s[9],Y=s[13],C=s[2],B=s[6],W=s[10],J=s[14],Z=s[3],$=s[7],ee=s[11],se=s[15];return r[0]=o*R+a*S+l*C+c*Z,r[4]=o*A+a*U+l*B+c*$,r[8]=o*D+a*V+l*W+c*ee,r[12]=o*y+a*Y+l*J+c*se,r[1]=h*R+u*S+d*C+f*Z,r[5]=h*A+u*U+d*B+f*$,r[9]=h*D+u*V+d*W+f*ee,r[13]=h*y+u*Y+d*J+f*se,r[2]=x*R+g*S+p*C+m*Z,r[6]=x*A+g*U+p*B+m*$,r[10]=x*D+g*V+p*W+m*ee,r[14]=x*y+g*Y+p*J+m*se,r[3]=_*R+v*S+b*C+P*Z,r[7]=_*A+v*U+b*B+P*$,r[11]=_*D+v*V+b*W+P*ee,r[15]=_*y+v*Y+b*J+P*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],p=e[11],m=e[15];return x*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+g*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+m*(-s*a*h-t*l*u+t*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],p=e[14],m=e[15],_=u*p*c-g*d*c+g*l*f-a*p*f-u*l*m+a*d*m,v=x*d*c-h*p*c-x*l*f+o*p*f+h*l*m-o*d*m,b=h*g*c-x*u*c+x*a*f-o*g*f-h*a*m+o*u*m,P=x*u*l-h*g*l-x*a*d+o*g*d+h*a*p-o*u*p,R=t*_+i*v+s*b+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=_*A,e[1]=(g*d*r-u*p*r-g*s*f+i*p*f+u*s*m-i*d*m)*A,e[2]=(a*p*r-g*l*r+g*s*c-i*p*c-a*s*m+i*l*m)*A,e[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*A,e[4]=v*A,e[5]=(h*p*r-x*d*r+x*s*f-t*p*f-h*s*m+t*d*m)*A,e[6]=(x*l*r-o*p*r-x*s*c+t*p*c+o*s*m-t*l*m)*A,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*f+t*l*f)*A,e[8]=b*A,e[9]=(x*u*r-h*g*r-x*i*f+t*g*f+h*i*m-t*u*m)*A,e[10]=(o*g*r-x*a*r+x*i*c-t*g*c-o*i*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*f-t*a*f)*A,e[12]=P*A,e[13]=(h*g*s-x*u*s+x*i*d-t*g*d-h*i*p+t*u*p)*A,e[14]=(x*a*s-o*g*s-x*i*l+t*g*l+o*i*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,x=r*u,g=o*h,p=o*u,m=a*u,_=l*c,v=l*h,b=l*u,P=i.x,R=i.y,A=i.z;return s[0]=(1-(g+m))*P,s[1]=(f+b)*P,s[2]=(x-v)*P,s[3]=0,s[4]=(f-b)*R,s[5]=(1-(d+m))*R,s[6]=(p+_)*R,s[7]=0,s[8]=(x+v)*A,s[9]=(p-_)*A,s[10]=(1-(d+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),a=nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ni){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,x;if(a===Ni)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===el)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ni){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(o-r),d=(t+e)*c,f=(i+s)*h,x,g;if(a===Ni)x=(o+r)*u,g=-2*u;else if(a===el)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},nr=new w,Zn=new st,O0=new w(0,0,0),B0=new w(1,1,1),Ji=new w,Mo=new w,Pn=new w,kf=new st,Vf=new fi,al=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};al.DEFAULT_ORDER="XYZ";var ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0,Gf=new w,ir=new fi,Ci=new st,bo=new w,sa=new w,H0=new w,k0=new fi,Wf=new w(1,0,0),Xf=new w(0,1,0),qf=new w(0,0,1),V0={type:"added"},G0={type:"removed"},Ut=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new w,t=new al,i=new fi,s=new w(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new nt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.multiply(ir),this}rotateOnWorldAxis(e,t){return ir.setFromAxisAngle(e,t),this.quaternion.premultiply(ir),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bo.copy(e):bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(sa,bo,this.up):Ci.lookAt(bo,sa,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ci),this.quaternion.premultiply(ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(V0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,H0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new w(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new w,Pi=new w,Gc=new w,Li=new w,sr=new w,rr=new w,Yf=new w,Wc=new w,Xc=new w,qc=new w,So=!1,Is=class n{constructor(e=new w,t=new w,i=new w){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),Pi.subVectors(i,t),Gc.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Pi),l=Jn.dot(Gc),c=Pi.dot(Pi),h=Pi.dot(Gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getUV(e,t,i,s,r,o,a,l){return So===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),So=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),Pi.subVectors(e,t),Jn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Jn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return So===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),So=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,i),rr.subVectors(r,i),Wc.subVectors(e,i);let l=sr.dot(Wc),c=rr.dot(Wc);if(l<=0&&c<=0)return t.copy(i);Xc.subVectors(e,s);let h=sr.dot(Xc),u=rr.dot(Xc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(sr,o);qc.subVectors(e,r);let f=sr.dot(qc),x=rr.dot(qc);if(x>=0&&f<=x)return t.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(rr,a);let p=h*x-f*u;if(p<=0&&u-h>=0&&f-x>=0)return Yf.subVectors(r,s),a=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(Yf,a);let m=1/(p+g+d);return o=g*m,a=d*m,t.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=hu(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Yc(o,r,e+1/3),this.g=Yc(o,r,e),this.b=Yc(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let i=Qd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Nc(e.r),this.g=Nc(e.g),this.b=Nc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return dt.fromWorkingColorSpace(pn.copy(this),e),Math.round(en(pn.r*255,0,255))*65536+Math.round(en(pn.g*255,0,255))*256+Math.round(en(pn.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=wt){dt.fromWorkingColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Eo);let i=da(ji.h,Eo.h,t),s=da(ji.s,Eo.s,t),r=da(ji.l,Eo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new De;De.NAMES=Qd;var W0=0,mi=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=Qi,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=js,this.stencilZFail=js,this.stencilZPass=js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(i.blending=this.blending),this.side!==ts&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hh&&(i.blendSrc=this.blendSrc),this.blendDst!==uh&&(i.blendDst=this.blendDst),this.blendEquation!==Ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==js&&(i.stencilFail=this.stencilFail),this.stencilZFail!==js&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==js&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new w,To=new oe,Jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)To.fromBufferAttribute(this,t),To.applyMatrix3(e),this.setXY(t,To.x,To.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mh&&(e.usage=this.usage),e}};var wr=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ll=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var X0=0,On=new st,$c=new Ut,ar=new w,Ln=new di,ra=new di,ln=new w,gt=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?ll:wr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ze(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Ln.min,ra.min),Ln.expandByPoint(ln),ln.addVectors(Ln.max,ra.max),Ln.expandByPoint(ln)):(Ln.expandByPoint(ra.min),Ln.expandByPoint(ra.max))}Ln.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(ar.fromBufferAttribute(e,c),ln.add(ar)),s=Math.max(s,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new w,h[S]=new w;let u=new w,d=new w,f=new w,x=new oe,g=new oe,p=new oe,m=new w,_=new w;function v(S,U,V){u.fromArray(s,S*3),d.fromArray(s,U*3),f.fromArray(s,V*3),x.fromArray(o,S*2),g.fromArray(o,U*2),p.fromArray(o,V*2),d.sub(u),f.sub(u),g.sub(x),p.sub(x);let Y=1/(g.x*p.y-p.x*g.y);isFinite(Y)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(f,-g.y).multiplyScalar(Y),_.copy(f).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(Y),c[S].add(m),c[U].add(m),c[V].add(m),h[S].add(_),h[U].add(_),h[V].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,U=b.length;S<U;++S){let V=b[S],Y=V.start,C=V.count;for(let B=Y,W=Y+C;B<W;B+=3)v(i[B+0],i[B+1],i[B+2])}let P=new w,R=new w,A=new w,D=new w;function y(S){A.fromArray(r,S*3),D.copy(A);let U=c[S];P.copy(U),P.sub(A.multiplyScalar(A.dot(U))).normalize(),R.crossVectors(D,U);let Y=R.dot(h[S])<0?-1:1;l[S*4]=P.x,l[S*4+1]=P.y,l[S*4+2]=P.z,l[S*4+3]=Y}for(let S=0,U=b.length;S<U;++S){let V=b[S],Y=V.start,C=V.count;for(let B=Y,W=Y+C;B<W;B+=3)y(i[B+0]),y(i[B+1]),y(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new w,r=new w,o=new w,a=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let m=0;m<h;m++)d[x++]=c[f++]}return new Jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new st,As=new Ma,wo=new pi,Zf=new w,or=new w,lr=new w,cr=new w,Zc=new w,Ao=new w,Ro=new oe,Co=new oe,Po=new oe,Jf=new w,jf=new w,Kf=new w,Lo=new w,Io=new w,Ee=class extends Ut{constructor(e=new gt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ao.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Zc.fromBufferAttribute(u,e),o?Ao.addScaledVector(Zc,h):Ao.addScaledVector(Zc.sub(t),h))}t.add(Ao)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(wo.containsPoint(As.origin)===!1&&(As.intersectSphere(wo,Zf)===null||As.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&($f.copy(r).invert(),As.copy(e.ray).applyMatrix4($f),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=o[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,P=v;b<P;b+=3){let R=a.getX(b),A=a.getX(b+1),D=a.getX(b+2);s=Do(this,m,e,i,c,h,u,R,A,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let p=x,m=g;p<m;p+=3){let _=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=Do(this,o,e,i,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let p=d[x],m=o[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,P=v;b<P;b+=3){let R=b,A=b+1,D=b+2;s=Do(this,m,e,i,c,h,u,R,A,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let p=x,m=g;p<m;p+=3){let _=p,v=p+1,b=p+2;s=Do(this,o,e,i,c,h,u,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function q0(n,e,t,i,s,r,o,a){let l;if(e.side===qt?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ts,a),l===null)return null;Io.copy(a),Io.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:n}}function Do(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,or),n.getVertexPosition(l,lr),n.getVertexPosition(c,cr);let h=q0(n,e,t,i,or,lr,cr,Lo);if(h){s&&(Ro.fromBufferAttribute(s,a),Co.fromBufferAttribute(s,l),Po.fromBufferAttribute(s,c),h.uv=Is.getInterpolation(Lo,or,lr,cr,Ro,Co,Po,new oe)),r&&(Ro.fromBufferAttribute(r,a),Co.fromBufferAttribute(r,l),Po.fromBufferAttribute(r,c),h.uv1=Is.getInterpolation(Lo,or,lr,cr,Ro,Co,Po,new oe),h.uv2=h.uv1),o&&(Jf.fromBufferAttribute(o,a),jf.fromBufferAttribute(o,l),Kf.fromBufferAttribute(o,c),h.normal=Is.getInterpolation(Lo,or,lr,cr,Jf,jf,Kf,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new w,materialIndex:0};Is.getNormal(or,lr,cr,u.normal),h.face=u}return h}var Vt=class n extends gt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function x(g,p,m,_,v,b,P,R,A,D,y){let S=b/A,U=P/D,V=b/2,Y=P/2,C=R/2,B=A+1,W=D+1,J=0,Z=0,$=new w;for(let ee=0;ee<W;ee++){let se=ee*U-Y;for(let xe=0;xe<B;xe++){let X=xe*S-V;$[g]=X*_,$[p]=se*v,$[m]=C,c.push($.x,$.y,$.z),$[g]=0,$[p]=0,$[m]=R>0?1:-1,h.push($.x,$.y,$.z),u.push(xe/A),u.push(1-ee/D),J+=1}}for(let ee=0;ee<D;ee++)for(let se=0;se<A;se++){let xe=d+se+B*ee,X=d+se+B*(ee+1),Q=d+(se+1)+B*(ee+1),ve=d+(se+1)+B*ee;l.push(xe,X,ve),l.push(X,Q,ve),Z+=6}a.addGroup(f,Z,y),f+=Z,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function yn(n){let e={};for(let t=0;t<n.length;t++){let i=Ar(n[t]);for(let s in i)e[s]=i[s]}return e}function Y0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ep(n){return n.getRenderTarget()===null?n.outputColorSpace:dt.workingColorSpace}var gi={clone:Ar,merge:yn},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},cl=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cn=class extends cl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ya*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ya*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,ur=1,yh=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new cn(hr,ur,e,t);r.layers=this.layers,this.add(r);let o=new cn(hr,ur,e,t);o.layers=this.layers,this.add(o);let a=new cn(hr,ur,e,t);a.layers=this.layers,this.add(a);let l=new cn(hr,ur,e,t);l.layers=this.layers,this.add(l);let c=new cn(hr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},hl=class extends Dn{constructor(e,t,i,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Sr,super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mh=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(pa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ns?wt:Hn),this.texture=new hl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vt(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ci});r.uniforms.tEquirect.value=t;let o=new Ee(s,r),a=t.minFilter;return t.minFilter===_a&&(t.minFilter=Bn),new yh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Jc=new w,J0=new w,j0=new nt,Di=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Jc.subVectors(i,t).cross(J0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Jc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j0.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rs=new pi,Uo=new w,ba=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],g=s[10],p=s[11],m=s[12],_=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-r,d-c,p-f,b-m).normalize(),i[1].setComponents(l+r,d+c,p+f,b+m).normalize(),i[2].setComponents(l+o,d+h,p+x,b+_).normalize(),i[3].setComponents(l-o,d-h,p-x,b-_).normalize(),i[4].setComponents(l-a,d-u,p-g,b-v).normalize(),t===Ni)i[5].setComponents(l+a,d+u,p+g,b+v).normalize();else if(t===el)i[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){return Rs.center.set(0,0,0),Rs.radius=.7071067811865476,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function tp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function K0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let g=0,p=x.length;g<p;g++){let m=x[g];t?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var hn=class n extends gt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],x=[],g=[],p=[];for(let m=0;m<h;m++){let _=m*d-o;for(let v=0;v<c;v++){let b=v*u-r;x.push(b,-_,0),g.push(0,0,1),p.push(v/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let v=_+c*m,b=_+c*(m+1),P=_+1+c*(m+1),R=_+1+c*m;f.push(v,b,R),f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,fg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,dg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ex=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,rx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,px=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ox=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Yx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,av=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ov=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_v=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Av=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Q0,alphahash_pars_fragment:eg,alphamap_fragment:tg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:ag,batching_pars_vertex:og,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:fg,bumpmap_pars_fragment:dg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:xg,color_fragment:vg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:Mg,common:bg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Tg,displacementmap_vertex:wg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Dg,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Ng,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:Bg,fog_pars_fragment:zg,gradientmap_pars_fragment:Hg,lightmap_fragment:kg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:$g,lights_phong_fragment:Zg,lights_phong_pars_fragment:Jg,lights_physical_fragment:jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Qg,lights_fragment_maps:ex,lights_fragment_end:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphcolor_vertex:fx,morphnormal_vertex:dx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Ex,iridescence_pars_fragment:Tx,opaque_fragment:wx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:Hx,skinnormal_vertex:kx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Jx,worldpos_vertex:jx,background_vert:Kx,background_frag:Qx,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distanceRGBA_vert:av,distanceRGBA_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:fv,meshbasic_frag:dv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:_v,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:bv,meshphysical_frag:Sv,meshtoon_vert:Ev,meshtoon_frag:Tv,points_vert:wv,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Pv,sprite_frag:Lv},_e={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},oi={basic:{uniforms:yn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:yn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new De(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:yn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:yn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:yn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new De(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:yn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:yn([_e.points,_e.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:yn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:yn([_e.common,_e.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:yn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:yn([_e.sprite,_e.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:yn([_e.common,_e.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:yn([_e.lights,_e.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};oi.physical={uniforms:yn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var No={r:0,b:0,g:0};function Iv(n,e,t,i,s,r,o){let a=new De(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(p,m){let _=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?g(a,l):v&&v.isColor&&(g(v,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Cl)?(h===void 0&&(h=new Ee(new Vt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:Ar(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=dt.getTransfer(v.colorSpace)!==yt,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ee(new hn(2,2),new Nt({name:"BackgroundMaterial",uniforms:Ar(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function g(p,m){p.getRGB(No,ep(n)),i.buffers.color.setClear(No.r,No.g,No.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(p,m=1){a.set(p),l=m,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,g(a,l)},render:x}}function Dv(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(C,B,W,J,Z){let $=!1;if(o){let ee=g(J,W,B);c!==ee&&(c=ee,f(c.object)),$=m(C,J,W,Z),$&&_(C,J,W,Z)}else{let ee=B.wireframe===!0;(c.geometry!==J.id||c.program!==W.id||c.wireframe!==ee)&&(c.geometry=J.id,c.program=W.id,c.wireframe=ee,$=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,D(C,B,W,J),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(C){return i.isWebGL2?n.bindVertexArray(C):r.bindVertexArrayOES(C)}function x(C){return i.isWebGL2?n.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function g(C,B,W){let J=W.wireframe===!0,Z=a[C.id];Z===void 0&&(Z={},a[C.id]=Z);let $=Z[B.id];$===void 0&&($={},Z[B.id]=$);let ee=$[J];return ee===void 0&&(ee=p(d()),$[J]=ee),ee}function p(C){let B=[],W=[],J=[];for(let Z=0;Z<s;Z++)B[Z]=0,W[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:J,object:C,attributes:{},index:null}}function m(C,B,W,J){let Z=c.attributes,$=B.attributes,ee=0,se=W.getAttributes();for(let xe in se)if(se[xe].location>=0){let Q=Z[xe],ve=$[xe];if(ve===void 0&&(xe==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),xe==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),Q===void 0||Q.attribute!==ve||ve&&Q.data!==ve.data)return!0;ee++}return c.attributesNum!==ee||c.index!==J}function _(C,B,W,J){let Z={},$=B.attributes,ee=0,se=W.getAttributes();for(let xe in se)if(se[xe].location>=0){let Q=$[xe];Q===void 0&&(xe==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),xe==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));let ve={};ve.attribute=Q,Q&&Q.data&&(ve.data=Q.data),Z[xe]=ve,ee++}c.attributes=Z,c.attributesNum=ee,c.index=J}function v(){let C=c.newAttributes;for(let B=0,W=C.length;B<W;B++)C[B]=0}function b(C){P(C,0)}function P(C,B){let W=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;W[C]=1,J[C]===0&&(n.enableVertexAttribArray(C),J[C]=1),Z[C]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,B),Z[C]=B)}function R(){let C=c.newAttributes,B=c.enabledAttributes;for(let W=0,J=B.length;W<J;W++)B[W]!==C[W]&&(n.disableVertexAttribArray(W),B[W]=0)}function A(C,B,W,J,Z,$,ee){ee===!0?n.vertexAttribIPointer(C,B,W,Z,$):n.vertexAttribPointer(C,B,W,J,Z,$)}function D(C,B,W,J){if(i.isWebGL2===!1&&(C.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Z=J.attributes,$=W.getAttributes(),ee=B.defaultAttributeValues;for(let se in $){let xe=$[se];if(xe.location>=0){let X=Z[se];if(X===void 0&&(se==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),se==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){let Q=X.normalized,ve=X.itemSize,we=t.get(X);if(we===void 0)continue;let Te=we.buffer,F=we.type,ne=we.bytesPerElement,j=i.isWebGL2===!0&&(F===n.INT||F===n.UNSIGNED_INT||X.gpuType===Gd);if(X.isInterleavedBufferAttribute){let ie=X.data,L=ie.stride,it=X.offset;if(ie.isInstancedInterleavedBuffer){for(let ce=0;ce<xe.locationSize;ce++)P(xe.location+ce,ie.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ce=0;ce<xe.locationSize;ce++)b(xe.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ce=0;ce<xe.locationSize;ce++)A(xe.location+ce,ve/xe.locationSize,F,Q,L*ne,(it+ve/xe.locationSize*ce)*ne,j)}else{if(X.isInstancedBufferAttribute){for(let ie=0;ie<xe.locationSize;ie++)P(xe.location+ie,X.meshPerAttribute);C.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ie=0;ie<xe.locationSize;ie++)b(xe.location+ie);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ie=0;ie<xe.locationSize;ie++)A(xe.location+ie,ve/xe.locationSize,F,Q,ve*ne,ve/xe.locationSize*ie*ne,j)}}else if(ee!==void 0){let Q=ee[se];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(xe.location,Q);break;case 3:n.vertexAttrib3fv(xe.location,Q);break;case 4:n.vertexAttrib4fv(xe.location,Q);break;default:n.vertexAttrib1fv(xe.location,Q)}}}}R()}function y(){V();for(let C in a){let B=a[C];for(let W in B){let J=B[W];for(let Z in J)x(J[Z].object),delete J[Z];delete B[W]}delete a[C]}}function S(C){if(a[C.id]===void 0)return;let B=a[C.id];for(let W in B){let J=B[W];for(let Z in J)x(J[Z].object),delete J[Z];delete B[W]}delete a[C.id]}function U(C){for(let B in a){let W=a[B];if(W[C.id]===void 0)continue;let J=W[C.id];for(let Z in J)x(J[Z].object),delete J[Z];delete W[C.id]}}function V(){Y(),h=!0,c!==l&&(c=l,f(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:Y,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:b,disableUnusedAttributes:R}}function Uv(n,e,t,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,x;if(s)f=n,x="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];t.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Nv(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=o||e.has("OES_texture_float"),P=v&&b,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:P,maxSamples:R}}function Fv(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Di,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,v=_*4,b=m.clippingState||null;l.value=b,b=h(x,d,v,f);for(let P=0;P!==v;++P)b[P]=t[P];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let m=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==g;++v,b+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function Ov(n){let e=new WeakMap;function t(o,a){return a===fh?o.mapping=Sr:a===dh&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fh||a===dh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Mh(l.height/2);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Rr=class extends cl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vr=4,Qf=[.125,.215,.35,.446,.526,.582],Ls=20,jc=new Rr,ed=new De,Kc=null,Qc=0,eh=0,Cs=(1+Math.sqrt(5))/2,fr=1/Cs,td=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,Cs,fr),new w(0,Cs,-fr),new w(fr,0,Cs),new w(-fr,0,Cs),new w(Cs,fr,0),new w(-Cs,fr,0)],Cr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Kc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,Qc,eh),e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===Er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),eh=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:In,format:zn,colorSpace:Fi,depthBuffer:!1},s=nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bv(r)),this._blurMaterial=zv(r,e,t)}return s}_compileMaterial(e){let t=new Ee(this._lodPlanes[0],e);this._renderer.compile(t,jc)}_sceneToCubeUV(e,t,i,s){let a=new cn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ed),h.toneMapping=hi,h.autoClear=!1;let f=new Sn({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),x=new Ee(new Vt,f),g=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,g=!0):(f.color.copy(ed),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let v=this._cubeSize;Fo(s,_*v,m>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(x,a),h.render(e,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Sr||e.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Fo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,jc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=td[(s-1)%td.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ee(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ls-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):Ls;p>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ls}`);let m=[],_=0;for(let A=0;A<Ls;++A){let D=A/g,y=Math.exp(-D*D/2);m.push(y),A===0?_+=y:A<p&&(_+=2*y)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-i;let b=this._sizeLods[s],P=3*b*(s>v-vr?s-v+vr:0),R=4*(this._cubeSize-b);Fo(t,P,R,3*b,2*b),l.setRenderTarget(t),l.render(u,jc)}};function Bv(n){let e=[],t=[],i=[],s=n,r=n-vr+1+Qf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-vr?l=Qf[o-n+vr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,p=2,m=1,_=new Float32Array(g*x*f),v=new Float32Array(p*x*f),b=new Float32Array(m*x*f);for(let R=0;R<f;R++){let A=R%3*2/3-1,D=R>2?0:-1,y=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];_.set(y,g*x*R),v.set(d,p*x*R);let S=[R,R,R,R,R,R];b.set(S,m*x*R)}let P=new gt;P.setAttribute("position",new Jt(_,g)),P.setAttribute("uv",new Jt(v,p)),P.setAttribute("faceIndex",new Jt(b,m)),e.push(P),s>vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function nd(n,e,t){let i=new tn(n,e,t);return i.texture.mapping=Cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function zv(n,e,t){let i=new Float32Array(Ls),s=new w(0,1,0);return new Nt({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function id(){return new Nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function sd(){return new Nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function fu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===fh||l===dh,h=l===Sr||l===Er;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Cr(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Cr(n));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function kv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vv(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let p=0,m=g.length;p<m;p++)e.remove(g[p])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)e.update(d[x],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let g=f[x];for(let p=0,m=g.length;p<m;p++)e.update(g[p],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let _=f.array;g=f.version;for(let v=0,b=_.length;v<b;v+=3){let P=_[v+0],R=_[v+1],A=_[v+2];d.push(P,R,R,A,A,P)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let P=v+0,R=v+1,A=v+2;d.push(P,R,R,A,A,P)}}else return;let p=new(Kd(d)?ll:wr)(d,1);p.version=g;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Gv(n,e,t,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,x){n.drawElements(r,x,a,f*l),t.update(x,r,1)}function u(f,x,g){if(g===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,x,a,f*l,g),t.update(x,r,g)}function d(f,x,g){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<g;m++)this.render(f[m]/l,x[m]);else{p.multiDrawElementsWEBGL(r,x,0,a,f,0,g);let m=0;for(let _=0;_<g;_++)m+=x[_];t.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Xv(n,e){return n[0]-e[0]}function qv(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Yv(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new Mt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==x){let C=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",C)};g!==void 0&&g.texture.dispose();let _=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],D=0;_===!0&&(D=1),v===!0&&(D=2),b===!0&&(D=3);let y=h.attributes.position.count*D,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let U=new Float32Array(y*S*4*x),V=new rl(U,y,S,x);V.type=Ui,V.needsUpdate=!0;let Y=D*4;for(let B=0;B<x;B++){let W=P[B],J=R[B],Z=A[B],$=y*S*4*B;for(let ee=0;ee<W.count;ee++){let se=ee*Y;_===!0&&(o.fromBufferAttribute(W,ee),U[$+se+0]=o.x,U[$+se+1]=o.y,U[$+se+2]=o.z,U[$+se+3]=0),v===!0&&(o.fromBufferAttribute(J,ee),U[$+se+4]=o.x,U[$+se+5]=o.y,U[$+se+6]=o.z,U[$+se+7]=0),b===!0&&(o.fromBufferAttribute(Z,ee),U[$+se+8]=o.x,U[$+se+9]=o.y,U[$+se+10]=o.z,U[$+se+11]=Z.itemSize===4?o.w:1)}}g={count:x,texture:V,size:new oe(y,S)},r.set(h,g),h.addEventListener("dispose",C)}let p=0;for(let _=0;_<d.length;_++)p+=d[_];let m=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==f){x=[];for(let v=0;v<f;v++)x[v]=[v,0];i[h.id]=x}for(let v=0;v<f;v++){let b=x[v];b[0]=v,b[1]=d[v]}x.sort(qv);for(let v=0;v<8;v++)v<f&&x[v][1]?(a[v][0]=x[v][0],a[v][1]=x[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(Xv);let g=h.morphAttributes.position,p=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let b=a[v],P=b[0],R=b[1];P!==Number.MAX_SAFE_INTEGER&&R?(g&&h.getAttribute("morphTarget"+v)!==g[P]&&h.setAttribute("morphTarget"+v,g[P]),p&&h.getAttribute("morphNormal"+v)!==p[P]&&h.setAttribute("morphNormal"+v,p[P]),s[v]=R,m+=R):(g&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let _=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",_),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function $v(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var ul=class extends Dn{constructor(e,t,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Us,h!==Us&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Us&&(i=Ki),i===void 0&&h===Tr&&(i=Ds),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},np=new Dn,ip=new ul(1,1);ip.compareFunction=jd;var sp=new rl,rp=new _h,ap=new hl,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Ir(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ll(n,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Zv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function Kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),sn(t,i)}}function e_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;ld.set(i),n.uniformMatrix3fv(this.addr,!1,ld),sn(t,i)}}function t_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;od.set(i),n.uniformMatrix4fv(this.addr,!1,od),sn(t,i)}}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function a_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function h_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?ip:np;t.setTexture2D(e||r,s)}function u_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||rp,s)}function f_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ap,s)}function d_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||sp,s)}function p_(n){switch(n){case 5126:return Zv;case 35664:return Jv;case 35665:return jv;case 35666:return Kv;case 35674:return Qv;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return a_;case 36294:return o_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(n,e){n.uniform1fv(this.addr,e)}function g_(n,e){let t=Ir(e,this.size,2);n.uniform2fv(this.addr,t)}function x_(n,e){let t=Ir(e,this.size,3);n.uniform3fv(this.addr,t)}function v_(n,e){let t=Ir(e,this.size,4);n.uniform4fv(this.addr,t)}function __(n,e){let t=Ir(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y_(n,e){let t=Ir(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M_(n,e){let t=Ir(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b_(n,e){n.uniform1iv(this.addr,e)}function S_(n,e){n.uniform2iv(this.addr,e)}function E_(n,e){n.uniform3iv(this.addr,e)}function T_(n,e){n.uniform4iv(this.addr,e)}function w_(n,e){n.uniform1uiv(this.addr,e)}function A_(n,e){n.uniform2uiv(this.addr,e)}function R_(n,e){n.uniform3uiv(this.addr,e)}function C_(n,e){n.uniform4uiv(this.addr,e)}function P_(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||np,r[o])}function L_(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rp,r[o])}function I_(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ap,r[o])}function D_(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sp,r[o])}function U_(n){switch(n){case 5126:return m_;case 35664:return g_;case 35665:return x_;case 35666:return v_;case 35674:return __;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return E_;case 35669:case 35673:return T_;case 5125:return w_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return D_}}var bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}},Sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U_(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},th=/(\w+)(\])?(\[|\.)?/g;function hd(n,e){n.seq.push(e),n.map[e.id]=e}function N_(n,e,t){let i=n.name,s=i.length;for(th.lastIndex=0;;){let r=th.exec(i),o=th.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hd(t,c===void 0?new bh(a,n,e):new Sh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Eh(a),hd(t,u)),t=u}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ud(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var F_=37297,O_=0;function B_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function z_(n){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(n),i;switch(e===t?i="":e===Qo&&t===Ko?i="LinearDisplayP3ToLinearSRGB":e===Ko&&t===Qo&&(i="LinearSRGBToLinearDisplayP3"),n){case Fi:case Pl:return[i,"LinearTransferOETF"];case wt:case cu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function fd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+B_(n.getShaderSource(e),o)}else return s}function H_(n,e){let t=z_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function k_(n,e){let t;switch(e){case nu:t="Linear";break;case iu:t="Reinhard";break;case su:t="OptimizedCineon";break;case Wa:t="ACESFilmic";break;case ru:t="AgX";break;case Km:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function V_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_r).join(`
`)}function G_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(_r).join(`
`)}function W_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function X_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _r(n){return n!==""}function dd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Th(n){return n.replace(q_,$_)}var Y_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function $_(n,e){let t=Qe[e];if(t===void 0){let i=Y_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Th(t)}var Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(Z_,J_)}function J_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function j_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Hd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function K_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Sr:case Er:e="ENVMAP_TYPE_CUBE";break;case Cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(e="ENVMAP_MODE_REFRACTION"),e}function ey(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kd:e="ENVMAP_BLENDING_MULTIPLY";break;case Jm:e="ENVMAP_BLENDING_MIX";break;case jm:e="ENVMAP_BLENDING_ADD";break}return e}function ty(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ny(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=j_(t),c=K_(t),h=Q_(t),u=ey(t),d=ty(t),f=t.isWebGL2?"":V_(t),x=G_(t),g=W_(r),p=s.createProgram(),m,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),m.length>0&&(m+=`
`),_=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),_.length>0&&(_+=`
`)):(m=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),_=[f,gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?Qe.tonemapping_pars_fragment:"",t.toneMapping!==hi?k_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,H_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=Th(o),o=dd(o,t),o=pd(o,t),a=Th(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let b=v+m+o,P=v+_+a,R=ud(s,s.VERTEX_SHADER,b),A=ud(s,s.FRAGMENT_SHADER,P);s.attachShader(p,R),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function D(V){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p).trim(),C=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(A).trim(),W=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,A);else{let Z=fd(s,R,"vertex"),$=fd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+Z+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(C===""||B==="")&&(J=!1);J&&(V.diagnostics={runnable:W,programLog:Y,vertexShader:{log:C,prefix:m},fragmentShader:{log:B,prefix:_}})}s.deleteShader(R),s.deleteShader(A),y=new br(s,p),S=X_(s,p)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,F_)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=A,this}var iy=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ah(e),t.set(e,i)),i}},Ah=class{constructor(e){this.id=iy++,this.code=e,this.usedTimes=0}};function sy(n,e,t,i,s,r,o){let a=new ol,l=new wh,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function p(y,S,U,V,Y){let C=V.fog,B=Y.geometry,W=y.isMeshStandardMaterial?V.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),Z=J&&J.mapping===Cl?J.image.height:null,$=x[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,se=ee!==void 0?ee.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let X,Q,ve,we;if($){let an=oi[$];X=an.vertexShader,Q=an.fragmentShader}else X=y.vertexShader,Q=y.fragmentShader,l.update(y),ve=l.getVertexShaderID(y),we=l.getFragmentShaderID(y);let Te=n.getRenderTarget(),F=Y.isInstancedMesh===!0,ne=Y.isBatchedMesh===!0,j=!!y.map,ie=!!y.matcap,L=!!J,it=!!y.aoMap,ce=!!y.lightMap,Ne=!!y.bumpMap,H=!!y.normalMap,Ge=!!y.displacementMap,Ye=!!y.emissiveMap,T=!!y.metalnessMap,M=!!y.roughnessMap,z=y.anisotropy>0,le=y.clearcoat>0,re=y.iridescence>0,he=y.sheen>0,Ce=y.transmission>0,pe=z&&!!y.anisotropyMap,Re=le&&!!y.clearcoatMap,Fe=le&&!!y.clearcoatNormalMap,$e=le&&!!y.clearcoatRoughnessMap,ae=re&&!!y.iridescenceMap,te=re&&!!y.iridescenceThicknessMap,fe=he&&!!y.sheenColorMap,de=he&&!!y.sheenRoughnessMap,ue=!!y.specularMap,me=!!y.specularColorMap,We=!!y.specularIntensityMap,ht=Ce&&!!y.transmissionMap,Rt=Ce&&!!y.thicknessMap,Ke=!!y.gradientMap,ge=!!y.alphaMap,I=y.alphaTest>0,Me=!!y.alphaHash,Se=!!y.extensions,He=!!B.attributes.uv1,Oe=!!B.attributes.uv2,ot=!!B.attributes.uv3,ct=hi;return y.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ct=n.toneMapping),{isWebGL2:h,shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:X,fragmentShader:Q,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:ne,instancing:F,instancingColor:F&&Y.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Fi,map:j,matcap:ie,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:Z,aoMap:it,lightMap:ce,bumpMap:Ne,normalMap:H,displacementMap:d&&Ge,emissiveMap:Ye,normalMapObjectSpace:H&&y.normalMapType===h0,normalMapTangentSpace:H&&y.normalMapType===lu,metalnessMap:T,roughnessMap:M,anisotropy:z,anisotropyMap:pe,clearcoat:le,clearcoatMap:Re,clearcoatNormalMap:Fe,clearcoatRoughnessMap:$e,iridescence:re,iridescenceMap:ae,iridescenceThicknessMap:te,sheen:he,sheenColorMap:fe,sheenRoughnessMap:de,specularMap:ue,specularColorMap:me,specularIntensityMap:We,transmission:Ce,transmissionMap:ht,thicknessMap:Rt,gradientMap:Ke,opaque:y.transparent===!1&&y.blending===Qi,alphaMap:ge,alphaTest:I,alphaHash:Me,combine:y.combine,mapUv:j&&g(y.map.channel),aoMapUv:it&&g(y.aoMap.channel),lightMapUv:ce&&g(y.lightMap.channel),bumpMapUv:Ne&&g(y.bumpMap.channel),normalMapUv:H&&g(y.normalMap.channel),displacementMapUv:Ge&&g(y.displacementMap.channel),emissiveMapUv:Ye&&g(y.emissiveMap.channel),metalnessMapUv:T&&g(y.metalnessMap.channel),roughnessMapUv:M&&g(y.roughnessMap.channel),anisotropyMapUv:pe&&g(y.anisotropyMap.channel),clearcoatMapUv:Re&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:te&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&g(y.sheenRoughnessMap.channel),specularMapUv:ue&&g(y.specularMap.channel),specularColorMapUv:me&&g(y.specularColorMap.channel),specularIntensityMapUv:We&&g(y.specularIntensityMap.channel),transmissionMapUv:ht&&g(y.transmissionMap.channel),thicknessMapUv:Rt&&g(y.thicknessMap.channel),alphaMapUv:ge&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(H||z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Oe,vertexUv3s:ot,pointsUvs:Y.isPoints===!0&&!!B.attributes.uv&&(j||ge),fog:!!C,useFog:y.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Y.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,useLegacyLights:n._useLegacyLights,decodeVideoTexture:j&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xt,flipSided:y.side===qt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:Se&&y.extensions.derivatives===!0,extensionFragDepth:Se&&y.extensions.fragDepth===!0,extensionDrawBuffers:Se&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:Se&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Se&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)S.push(U),S.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(_(S,y),v(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function b(y){let S=x[y.type],U;if(S){let V=oi[S];U=gi.clone(V.uniforms)}else U=y.uniforms;return U}function P(y,S){let U;for(let V=0,Y=c.length;V<Y;V++){let C=c[V];if(C.cacheKey===S){U=C,++U.usedTimes;break}}return U===void 0&&(U=new ny(n,S,y,r),c.push(U)),U}function R(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function A(y){l.remove(y)}function D(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:P,releaseProgram:R,releaseShaderCache:A,programs:c,dispose:D}}function ry(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function ay(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,f,x,g,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=g,m.group=p),e++,m}function a(u,d,f,x,g,p){let m=o(u,d,f,x,g,p);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(u,d,f,x,g,p){let m=o(u,d,f,x,g,p);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||ay),i.length>1&&i.sort(d||xd),s.length>1&&s.sort(d||xd)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function oy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new vd,n.set(i,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ly(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new De};break;case"SpotLight":t={position:new w,direction:new w,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new w,halfWidth:new w,halfHeight:new w};break}return n[e.id]=t,t}}}function cy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var hy=0;function uy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fy(n,e){let t=new ly,i=cy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new w);let r=new w,o=new st,a=new st;function l(h,u){let d=0,f=0,x=0;for(let V=0;V<9;V++)s.probe[V].set(0,0,0);let g=0,p=0,m=0,_=0,v=0,b=0,P=0,R=0,A=0,D=0,y=0;h.sort(uy);let S=u===!0?Math.PI:1;for(let V=0,Y=h.length;V<Y;V++){let C=h[V],B=C.color,W=C.intensity,J=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=B.r*W*S,f+=B.g*W*S,x+=B.b*W*S;else if(C.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(C.sh.coefficients[$],W);y++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity*S),C.castShadow){let ee=C.shadow,se=i.get(C);se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,s.directionalShadow[g]=se,s.directionalShadowMap[g]=Z,s.directionalShadowMatrix[g]=C.shadow.matrix,b++}s.directional[g]=$,g++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(B).multiplyScalar(W*S),$.distance=J,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,s.spot[m]=$;let ee=C.shadow;if(C.map&&(s.spotLightMap[A]=C.map,A++,ee.updateMatrices(C),C.castShadow&&D++),s.spotLightMatrix[m]=ee.matrix,C.castShadow){let se=i.get(C);se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,s.spotShadow[m]=se,s.spotShadowMap[m]=Z,R++}m++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(B).multiplyScalar(W),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),s.rectArea[_]=$,_++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity*S),$.distance=C.distance,$.decay=C.decay,C.castShadow){let ee=C.shadow,se=i.get(C);se.shadowBias=ee.bias,se.shadowNormalBias=ee.normalBias,se.shadowRadius=ee.radius,se.shadowMapSize=ee.mapSize,se.shadowCameraNear=ee.camera.near,se.shadowCameraFar=ee.camera.far,s.pointShadow[p]=se,s.pointShadowMap[p]=Z,s.pointShadowMatrix[p]=C.shadow.matrix,P++}s.point[p]=$,p++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(W*S),$.groundColor.copy(C.groundColor).multiplyScalar(W*S),s.hemi[v]=$,v++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2):(s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_FLOAT_1,s.rectAreaLTC2=_e.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_e.LTC_HALF_1,s.rectAreaLTC2=_e.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=x;let U=s.hash;(U.directionalLength!==g||U.pointLength!==p||U.spotLength!==m||U.rectAreaLength!==_||U.hemiLength!==v||U.numDirectionalShadows!==b||U.numPointShadows!==P||U.numSpotShadows!==R||U.numSpotMaps!==A||U.numLightProbes!==y)&&(s.directional.length=g,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+A-D,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=y,U.directionalLength=g,U.pointLength=p,U.spotLength=m,U.rectAreaLength=_,U.hemiLength=v,U.numDirectionalShadows=b,U.numPointShadows=P,U.numSpotShadows=R,U.numSpotMaps=A,U.numLightProbes=y,s.version=hy++)}function c(h,u){let d=0,f=0,x=0,g=0,p=0,m=u.matrixWorldInverse;for(let _=0,v=h.length;_<v;_++){let b=h[_];if(b.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),d++}else if(b.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let P=s.rectArea[g];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function _d(n,e){let t=new fy(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dy(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new _d(n,e),t.set(r,[l])):o>=a.length?(l=new _d(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Rh=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=l0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ch=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gy(n,e,t){let i=new ba,s=new oe,r=new oe,o=new Mt,a=new Rh({depthPacking:c0}),l=new Ch,c={},h=t.maxTextureSize,u={[ts]:qt,[qt]:ts,[Xt]:Xt},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:py,fragmentShader:my}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new gt;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ee(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hd;let m=this.type;this.render=function(R,A,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ci),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Y=m!==Ii&&this.type===Ii,C=m===Ii&&this.type!==Ii;for(let B=0,W=R.length;B<W;B++){let J=R[B],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let $=Z.getFrameExtents();if(s.multiply($),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,Z.mapSize.y=r.y)),Z.map===null||Y===!0||C===!0){let se=this.type!==Ii?{minFilter:Qt,magFilter:Qt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new tn(s.x,s.y,se),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ee=Z.getViewportCount();for(let se=0;se<ee;se++){let xe=Z.getViewport(se);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),V.viewport(o),Z.updateMatrices(J,se),i=Z.getFrustum(),b(A,D,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===Ii&&_(Z,D),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,S,U)};function _(R,A){let D=e.update(g);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new tn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,D,d,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,D,f,g,null)}function v(R,A,D,y){let S=null,U=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let V=S.uuid,Y=A.uuid,C=c[V];C===void 0&&(C={},c[V]=C);let B=C[Y];B===void 0&&(B=S.clone(),C[Y]=B,A.addEventListener("dispose",P)),S=B}if(S.visible=A.visible,S.wireframe=A.wireframe,y===Ii?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=n.properties.get(S);V.light=D}return S}function b(R,A,D,y,S){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Ii)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let Y=e.update(R),C=R.material;if(Array.isArray(C)){let B=Y.groups;for(let W=0,J=B.length;W<J;W++){let Z=B[W],$=C[Z.materialIndex];if($&&$.visible){let ee=v(R,$,y,S);R.onBeforeShadow(n,R,A,D,Y,ee,Z),n.renderBufferDirect(D,null,Y,ee,R,Z),R.onAfterShadow(n,R,A,D,Y,ee,Z)}}}else if(C.visible){let B=v(R,C,y,S);R.onBeforeShadow(n,R,A,D,Y,B,null),n.renderBufferDirect(D,null,Y,B,R,null),R.onAfterShadow(n,R,A,D,Y,B,null)}}let V=R.children;for(let Y=0,C=V.length;Y<C;Y++)b(V[Y],A,D,y,S)}function P(R){R.target.removeEventListener("dispose",P);for(let D in c){let y=c[D],S=R.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function xy(n,e,t){let i=t.isWebGL2;function s(){let I=!1,Me=new Mt,Se=null,He=new Mt(0,0,0,0);return{setMask:function(Oe){Se!==Oe&&!I&&(n.colorMask(Oe,Oe,Oe,Oe),Se=Oe)},setLocked:function(Oe){I=Oe},setClear:function(Oe,ot,ct,Ht,an){an===!0&&(Oe*=Ht,ot*=Ht,ct*=Ht),Me.set(Oe,ot,ct,Ht),He.equals(Me)===!1&&(n.clearColor(Oe,ot,ct,Ht),He.copy(Me))},reset:function(){I=!1,Se=null,He.set(-1,0,0,0)}}}function r(){let I=!1,Me=null,Se=null,He=null;return{setTest:function(Oe){Oe?ne(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Oe){Me!==Oe&&!I&&(n.depthMask(Oe),Me=Oe)},setFunc:function(Oe){if(Se!==Oe){switch(Oe){case Gm:n.depthFunc(n.NEVER);break;case Wm:n.depthFunc(n.ALWAYS);break;case Xm:n.depthFunc(n.LESS);break;case $o:n.depthFunc(n.LEQUAL);break;case qm:n.depthFunc(n.EQUAL);break;case Ym:n.depthFunc(n.GEQUAL);break;case $m:n.depthFunc(n.GREATER);break;case Zm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Se=Oe}},setLocked:function(Oe){I=Oe},setClear:function(Oe){He!==Oe&&(n.clearDepth(Oe),He=Oe)},reset:function(){I=!1,Me=null,Se=null,He=null}}}function o(){let I=!1,Me=null,Se=null,He=null,Oe=null,ot=null,ct=null,Ht=null,an=null;return{setTest:function(pt){I||(pt?ne(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(pt){Me!==pt&&!I&&(n.stencilMask(pt),Me=pt)},setFunc:function(pt,Et,un){(Se!==pt||He!==Et||Oe!==un)&&(n.stencilFunc(pt,Et,un),Se=pt,He=Et,Oe=un)},setOp:function(pt,Et,un){(ot!==pt||ct!==Et||Ht!==un)&&(n.stencilOp(pt,Et,un),ot=pt,ct=Et,Ht=un)},setLocked:function(pt){I=pt},setClear:function(pt){an!==pt&&(n.clearStencil(pt),an=pt)},reset:function(){I=!1,Me=null,Se=null,He=null,Oe=null,ot=null,ct=null,Ht=null,an=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},x=new WeakMap,g=[],p=null,m=!1,_=null,v=null,b=null,P=null,R=null,A=null,D=null,y=new De(0,0,0),S=0,U=!1,V=null,Y=null,C=null,B=null,W=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,$=0,ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ee)[1]),Z=$>=1):ee.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),Z=$>=2);let se=null,xe={},X=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),ve=new Mt().fromArray(X),we=new Mt().fromArray(Q);function Te(I,Me,Se,He){let Oe=new Uint8Array(4),ot=n.createTexture();n.bindTexture(I,ot),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ct=0;ct<Se;ct++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(Me,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(Me+ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return ot}let F={};F[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),F[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(F[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),F[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ne(n.DEPTH_TEST),l.setFunc($o),Ye(!1),T(Ku),ne(n.CULL_FACE),H(ci);function ne(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function j(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function ie(I,Me){return f[I]!==Me?(n.bindFramebuffer(I,Me),f[I]=Me,i&&(I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me)),!0):!1}function L(I,Me){let Se=g,He=!1;if(I)if(Se=x.get(Me),Se===void 0&&(Se=[],x.set(Me,Se)),I.isWebGLMultipleRenderTargets){let Oe=I.texture;if(Se.length!==Oe.length||Se[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,ct=Oe.length;ot<ct;ot++)Se[ot]=n.COLOR_ATTACHMENT0+ot;Se.length=Oe.length,He=!0}}else Se[0]!==n.COLOR_ATTACHMENT0&&(Se[0]=n.COLOR_ATTACHMENT0,He=!0);else Se[0]!==n.BACK&&(Se[0]=n.BACK,He=!0);He&&(t.isWebGL2?n.drawBuffers(Se):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Se))}function it(I){return p!==I?(n.useProgram(I),p=I,!0):!1}let ce={[Ps]:n.FUNC_ADD,[Rm]:n.FUNC_SUBTRACT,[Cm]:n.FUNC_REVERSE_SUBTRACT};if(i)ce[tf]=n.MIN,ce[nf]=n.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(ce[tf]=I.MIN_EXT,ce[nf]=I.MAX_EXT)}let Ne={[Pm]:n.ZERO,[Lm]:n.ONE,[Im]:n.SRC_COLOR,[hh]:n.SRC_ALPHA,[Bm]:n.SRC_ALPHA_SATURATE,[Fm]:n.DST_COLOR,[Um]:n.DST_ALPHA,[Dm]:n.ONE_MINUS_SRC_COLOR,[uh]:n.ONE_MINUS_SRC_ALPHA,[Om]:n.ONE_MINUS_DST_COLOR,[Nm]:n.ONE_MINUS_DST_ALPHA,[zm]:n.CONSTANT_COLOR,[Hm]:n.ONE_MINUS_CONSTANT_COLOR,[km]:n.CONSTANT_ALPHA,[Vm]:n.ONE_MINUS_CONSTANT_ALPHA};function H(I,Me,Se,He,Oe,ot,ct,Ht,an,pt){if(I===ci){m===!0&&(j(n.BLEND),m=!1);return}if(m===!1&&(ne(n.BLEND),m=!0),I!==Am){if(I!==_||pt!==U){if((v!==Ps||R!==Ps)&&(n.blendEquation(n.FUNC_ADD),v=Ps,R=Ps),pt)switch(I){case Qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFunc(n.ONE,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ef:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ef:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,P=null,A=null,D=null,y.set(0,0,0),S=0,_=I,U=pt}return}Oe=Oe||Me,ot=ot||Se,ct=ct||He,(Me!==v||Oe!==R)&&(n.blendEquationSeparate(ce[Me],ce[Oe]),v=Me,R=Oe),(Se!==b||He!==P||ot!==A||ct!==D)&&(n.blendFuncSeparate(Ne[Se],Ne[He],Ne[ot],Ne[ct]),b=Se,P=He,A=ot,D=ct),(Ht.equals(y)===!1||an!==S)&&(n.blendColor(Ht.r,Ht.g,Ht.b,an),y.copy(Ht),S=an),_=I,U=!1}function Ge(I,Me){I.side===Xt?j(n.CULL_FACE):ne(n.CULL_FACE);let Se=I.side===qt;Me&&(Se=!Se),Ye(Se),I.blending===Qi&&I.transparent===!1?H(ci):H(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let He=I.stencilWrite;c.setTest(He),He&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),z(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(I){V!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),V=I)}function T(I){I!==Tm?(ne(n.CULL_FACE),I!==Y&&(I===Ku?n.cullFace(n.BACK):I===wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),Y=I}function M(I){I!==C&&(Z&&n.lineWidth(I),C=I)}function z(I,Me,Se){I?(ne(n.POLYGON_OFFSET_FILL),(B!==Me||W!==Se)&&(n.polygonOffset(Me,Se),B=Me,W=Se)):j(n.POLYGON_OFFSET_FILL)}function le(I){I?ne(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function re(I){I===void 0&&(I=n.TEXTURE0+J-1),se!==I&&(n.activeTexture(I),se=I)}function he(I,Me,Se){Se===void 0&&(se===null?Se=n.TEXTURE0+J-1:Se=se);let He=xe[Se];He===void 0&&(He={type:void 0,texture:void 0},xe[Se]=He),(He.type!==I||He.texture!==Me)&&(se!==Se&&(n.activeTexture(Se),se=Se),n.bindTexture(I,Me||F[I]),He.type=I,He.texture=Me)}function Ce(){let I=xe[se];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $e(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function me(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(I){ve.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),ve.copy(I))}function ht(I){we.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),we.copy(I))}function Rt(I,Me){let Se=u.get(Me);Se===void 0&&(Se=new WeakMap,u.set(Me,Se));let He=Se.get(I);He===void 0&&(He=n.getUniformBlockIndex(Me,I.name),Se.set(I,He))}function Ke(I,Me){let He=u.get(Me).get(I);h.get(Me)!==He&&(n.uniformBlockBinding(Me,He,I.__bindingPointIndex),h.set(Me,He))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},se=null,xe={},f={},x=new WeakMap,g=[],p=null,m=!1,_=null,v=null,b=null,P=null,R=null,A=null,D=null,y=new De(0,0,0),S=0,U=!1,V=null,Y=null,C=null,B=null,W=null,ve.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ne,disable:j,bindFramebuffer:ie,drawBuffers:L,useProgram:it,setBlending:H,setMaterial:Ge,setFlipSided:Ye,setCullFace:T,setLineWidth:M,setPolygonOffset:z,setScissorTest:le,activeTexture:re,bindTexture:he,unbindTexture:Ce,compressedTexImage2D:pe,compressedTexImage3D:Re,texImage2D:ue,texImage3D:me,updateUBOMapping:Rt,uniformBlockBinding:Ke,texStorage2D:fe,texStorage3D:de,texSubImage2D:Fe,texSubImage3D:$e,compressedTexSubImage2D:ae,compressedTexSubImage3D:te,scissor:We,viewport:ht,reset:ge}}function vy(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,M){return f?new OffscreenCanvas(T,M):nl("canvas")}function g(T,M,z,le){let re=1;if((T.width>le||T.height>le)&&(re=le/Math.max(T.width,T.height)),re<1||M===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let he=M?tl:Math.floor,Ce=he(re*T.width),pe=he(re*T.height);u===void 0&&(u=x(Ce,pe));let Re=z?x(Ce,pe):u;return Re.width=Ce,Re.height=pe,Re.getContext("2d").drawImage(T,0,0,Ce,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ce+"x"+pe+")."),Re}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function p(T){return xh(T.width)&&xh(T.height)}function m(T){return a?!1:T.wrapS!==jn||T.wrapT!==jn||T.minFilter!==Qt&&T.minFilter!==Bn}function _(T,M){return T.generateMipmaps&&M&&T.minFilter!==Qt&&T.minFilter!==Bn}function v(T){n.generateMipmap(T)}function b(T,M,z,le,re=!1){if(a===!1)return M;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let he=M;if(M===n.RED&&(z===n.FLOAT&&(he=n.R32F),z===n.HALF_FLOAT&&(he=n.R16F),z===n.UNSIGNED_BYTE&&(he=n.R8)),M===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(he=n.R8UI),z===n.UNSIGNED_SHORT&&(he=n.R16UI),z===n.UNSIGNED_INT&&(he=n.R32UI),z===n.BYTE&&(he=n.R8I),z===n.SHORT&&(he=n.R16I),z===n.INT&&(he=n.R32I)),M===n.RG&&(z===n.FLOAT&&(he=n.RG32F),z===n.HALF_FLOAT&&(he=n.RG16F),z===n.UNSIGNED_BYTE&&(he=n.RG8)),M===n.RGBA){let Ce=re?jo:dt.getTransfer(le);z===n.FLOAT&&(he=n.RGBA32F),z===n.HALF_FLOAT&&(he=n.RGBA16F),z===n.UNSIGNED_BYTE&&(he=Ce===yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function P(T,M,z){return _(T,z)===!0||T.isFramebufferTexture&&T.minFilter!==Qt&&T.minFilter!==Bn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function R(T){return T===Qt||T===rf||T===Ac?n.NEAREST:n.LINEAR}function A(T){let M=T.target;M.removeEventListener("dispose",A),y(M),M.isVideoTexture&&h.delete(M)}function D(T){let M=T.target;M.removeEventListener("dispose",D),U(M)}function y(T){let M=i.get(T);if(M.__webglInit===void 0)return;let z=T.source,le=d.get(z);if(le){let re=le[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(T),Object.keys(le).length===0&&d.delete(z)}i.remove(T)}function S(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let z=T.source,le=d.get(z);delete le[M.__cacheKey],o.memory.textures--}function U(T){let M=T.texture,z=i.get(T),le=i.get(M);if(le.__webglTexture!==void 0&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(z.__webglFramebuffer[re]))for(let he=0;he<z.__webglFramebuffer[re].length;he++)n.deleteFramebuffer(z.__webglFramebuffer[re][he]);else n.deleteFramebuffer(z.__webglFramebuffer[re]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[re])}else{if(Array.isArray(z.__webglFramebuffer))for(let re=0;re<z.__webglFramebuffer.length;re++)n.deleteFramebuffer(z.__webglFramebuffer[re]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let re=0;re<z.__webglColorRenderbuffer.length;re++)z.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[re]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let re=0,he=M.length;re<he;re++){let Ce=i.get(M[re]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),o.memory.textures--),i.remove(M[re])}i.remove(M),i.remove(T)}let V=0;function Y(){V=0}function C(){let T=V;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),V+=1,T}function B(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function W(T,M){let z=i.get(T);if(T.isVideoTexture&&Ge(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let le=T.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(z,T,M);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+M)}function J(T,M){let z=i.get(T);if(T.version>0&&z.__version!==T.version){ve(z,T,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+M)}function Z(T,M){let z=i.get(T);if(T.version>0&&z.__version!==T.version){ve(z,T,M);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+M)}function $(T,M){let z=i.get(T);if(T.version>0&&z.__version!==T.version){we(z,T,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+M)}let ee={[ui]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[ph]:n.MIRRORED_REPEAT},se={[Qt]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[Ac]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[e0]:n.LINEAR_MIPMAP_NEAREST,[_a]:n.LINEAR_MIPMAP_LINEAR},xe={[u0]:n.NEVER,[x0]:n.ALWAYS,[f0]:n.LESS,[jd]:n.LEQUAL,[d0]:n.EQUAL,[g0]:n.GEQUAL,[p0]:n.GREATER,[m0]:n.NOTEQUAL};function X(T,M,z){if(z?(n.texParameteri(T,n.TEXTURE_WRAP_S,ee[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ee[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ee[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,se[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,se[M.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==jn||M.wrapT!==jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,R(M.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,R(M.minFilter)),M.minFilter!==Qt&&M.minFilter!==Bn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,xe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let le=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===Qt||M.minFilter!==Ac&&M.minFilter!==_a||M.type===Ui&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===In&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(T,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function Q(T,M){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",A));let le=M.source,re=d.get(le);re===void 0&&(re={},d.set(le,re));let he=B(M);if(he!==T.__cacheKey){re[he]===void 0&&(re[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),re[he].usedTimes++;let Ce=re[T.__cacheKey];Ce!==void 0&&(re[T.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(M)),T.__cacheKey=he,T.__webglTexture=re[he].texture}return z}function ve(T,M,z){let le=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=n.TEXTURE_3D);let re=Q(T,M),he=M.source;t.bindTexture(le,T.__webglTexture,n.TEXTURE0+z);let Ce=i.get(he);if(he.version!==Ce.__version||re===!0){t.activeTexture(n.TEXTURE0+z);let pe=dt.getPrimaries(dt.workingColorSpace),Re=M.colorSpace===Hn?null:dt.getPrimaries(M.colorSpace),Fe=M.colorSpace===Hn||pe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let $e=m(M)&&p(M.image)===!1,ae=g(M.image,$e,!1,s.maxTextureSize);ae=Ye(M,ae);let te=p(ae)||a,fe=r.convert(M.format,M.colorSpace),de=r.convert(M.type),ue=b(M.internalFormat,fe,de,M.colorSpace,M.isVideoTexture);X(le,M,te);let me,We=M.mipmaps,ht=a&&M.isVideoTexture!==!0&&ue!==Zd,Rt=Ce.__version===void 0||re===!0,Ke=P(M,ae,te);if(M.isDepthTexture)ue=n.DEPTH_COMPONENT,a?M.type===Ui?ue=n.DEPTH_COMPONENT32F:M.type===Ki?ue=n.DEPTH_COMPONENT24:M.type===Ds?ue=n.DEPTH24_STENCIL8:ue=n.DEPTH_COMPONENT16:M.type===Ui&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Us&&ue===n.DEPTH_COMPONENT&&M.type!==au&&M.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Ki,de=r.convert(M.type)),M.format===Tr&&ue===n.DEPTH_COMPONENT&&(ue=n.DEPTH_STENCIL,M.type!==Ds&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ds,de=r.convert(M.type))),Rt&&(ht?t.texStorage2D(n.TEXTURE_2D,1,ue,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,ue,ae.width,ae.height,0,fe,de,null));else if(M.isDataTexture)if(We.length>0&&te){ht&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ke,ue,We[0].width,We[0].height);for(let ge=0,I=We.length;ge<I;ge++)me=We[ge],ht?t.texSubImage2D(n.TEXTURE_2D,ge,0,0,me.width,me.height,fe,de,me.data):t.texImage2D(n.TEXTURE_2D,ge,ue,me.width,me.height,0,fe,de,me.data);M.generateMipmaps=!1}else ht?(Rt&&t.texStorage2D(n.TEXTURE_2D,Ke,ue,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,fe,de,ae.data)):t.texImage2D(n.TEXTURE_2D,0,ue,ae.width,ae.height,0,fe,de,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ht&&Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ue,We[0].width,We[0].height,ae.depth);for(let ge=0,I=We.length;ge<I;ge++)me=We[ge],M.format!==zn?fe!==null?ht?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,me.width,me.height,ae.depth,fe,me.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,ue,me.width,me.height,ae.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,me.width,me.height,ae.depth,fe,de,me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,ue,me.width,me.height,ae.depth,0,fe,de,me.data)}else{ht&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ke,ue,We[0].width,We[0].height);for(let ge=0,I=We.length;ge<I;ge++)me=We[ge],M.format!==zn?fe!==null?ht?t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,me.width,me.height,fe,me.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,ue,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage2D(n.TEXTURE_2D,ge,0,0,me.width,me.height,fe,de,me.data):t.texImage2D(n.TEXTURE_2D,ge,ue,me.width,me.height,0,fe,de,me.data)}else if(M.isDataArrayTexture)ht?(Rt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,ue,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,fe,de,ae.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ue,ae.width,ae.height,ae.depth,0,fe,de,ae.data);else if(M.isData3DTexture)ht?(Rt&&t.texStorage3D(n.TEXTURE_3D,Ke,ue,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,fe,de,ae.data)):t.texImage3D(n.TEXTURE_3D,0,ue,ae.width,ae.height,ae.depth,0,fe,de,ae.data);else if(M.isFramebufferTexture){if(Rt)if(ht)t.texStorage2D(n.TEXTURE_2D,Ke,ue,ae.width,ae.height);else{let ge=ae.width,I=ae.height;for(let Me=0;Me<Ke;Me++)t.texImage2D(n.TEXTURE_2D,Me,ue,ge,I,0,fe,de,null),ge>>=1,I>>=1}}else if(We.length>0&&te){ht&&Rt&&t.texStorage2D(n.TEXTURE_2D,Ke,ue,We[0].width,We[0].height);for(let ge=0,I=We.length;ge<I;ge++)me=We[ge],ht?t.texSubImage2D(n.TEXTURE_2D,ge,0,0,fe,de,me):t.texImage2D(n.TEXTURE_2D,ge,ue,fe,de,me);M.generateMipmaps=!1}else ht?(Rt&&t.texStorage2D(n.TEXTURE_2D,Ke,ue,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,de,ae)):t.texImage2D(n.TEXTURE_2D,0,ue,fe,de,ae);_(M,te)&&v(le),Ce.__version=he.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function we(T,M,z){if(M.image.length!==6)return;let le=Q(T,M),re=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);let he=i.get(re);if(re.version!==he.__version||le===!0){t.activeTexture(n.TEXTURE0+z);let Ce=dt.getPrimaries(dt.workingColorSpace),pe=M.colorSpace===Hn?null:dt.getPrimaries(M.colorSpace),Re=M.colorSpace===Hn||Ce===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Fe=M.isCompressedTexture||M.image[0].isCompressedTexture,$e=M.image[0]&&M.image[0].isDataTexture,ae=[];for(let ge=0;ge<6;ge++)!Fe&&!$e?ae[ge]=g(M.image[ge],!1,!0,s.maxCubemapSize):ae[ge]=$e?M.image[ge].image:M.image[ge],ae[ge]=Ye(M,ae[ge]);let te=ae[0],fe=p(te)||a,de=r.convert(M.format,M.colorSpace),ue=r.convert(M.type),me=b(M.internalFormat,de,ue,M.colorSpace),We=a&&M.isVideoTexture!==!0,ht=he.__version===void 0||le===!0,Rt=P(M,te,fe);X(n.TEXTURE_CUBE_MAP,M,fe);let Ke;if(Fe){We&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,me,te.width,te.height);for(let ge=0;ge<6;ge++){Ke=ae[ge].mipmaps;for(let I=0;I<Ke.length;I++){let Me=Ke[I];M.format!==zn?de!==null?We?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I,0,0,Me.width,Me.height,de,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I,me,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I,0,0,Me.width,Me.height,de,ue,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I,me,Me.width,Me.height,0,de,ue,Me.data)}}}else{Ke=M.mipmaps,We&&ht&&(Ke.length>0&&Rt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,me,ae[0].width,ae[0].height));for(let ge=0;ge<6;ge++)if($e){We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ae[ge].width,ae[ge].height,de,ue,ae[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,ae[ge].width,ae[ge].height,0,de,ue,ae[ge].data);for(let I=0;I<Ke.length;I++){let Se=Ke[I].image[ge].image;We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I+1,0,0,Se.width,Se.height,de,ue,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I+1,me,Se.width,Se.height,0,de,ue,Se.data)}}else{We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,de,ue,ae[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,de,ue,ae[ge]);for(let I=0;I<Ke.length;I++){let Me=Ke[I];We?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I+1,0,0,de,ue,Me.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,I+1,me,de,ue,Me.image[ge])}}}_(M,fe)&&v(n.TEXTURE_CUBE_MAP),he.__version=re.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Te(T,M,z,le,re,he){let Ce=r.convert(z.format,z.colorSpace),pe=r.convert(z.type),Re=b(z.internalFormat,Ce,pe,z.colorSpace);if(!i.get(M).__hasExternalTextures){let $e=Math.max(1,M.width>>he),ae=Math.max(1,M.height>>he);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,he,Re,$e,ae,M.depth,0,Ce,pe,null):t.texImage2D(re,he,Re,$e,ae,0,Ce,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),H(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,i.get(z).__webglTexture,0,Ne(M)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,i.get(z).__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function F(T,M,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer&&!M.stencilBuffer){let le=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||H(M)){let re=M.depthTexture;re&&re.isDepthTexture&&(re.type===Ui?le=n.DEPTH_COMPONENT32F:re.type===Ki&&(le=n.DEPTH_COMPONENT24));let he=Ne(M);H(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,le,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,he,le,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,le,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(M.depthBuffer&&M.stencilBuffer){let le=Ne(M);z&&H(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,M.width,M.height):H(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let le=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let re=0;re<le.length;re++){let he=le[re],Ce=r.convert(he.format,he.colorSpace),pe=r.convert(he.type),Re=b(he.internalFormat,Ce,pe,he.colorSpace),Fe=Ne(M);z&&H(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Re,M.width,M.height):H(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,Re,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Re,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let le=i.get(M.depthTexture).__webglTexture,re=Ne(M);if(M.depthTexture.format===Us)H(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(M.depthTexture.format===Tr)H(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function j(T){let M=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ne(M.__webglFramebuffer,T)}else if(z){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]=n.createRenderbuffer(),F(M.__webglDepthbuffer[le],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),F(M.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(T,M,z){let le=i.get(T);M!==void 0&&Te(le.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&j(T)}function L(T){let M=T.texture,z=i.get(T),le=i.get(M);T.addEventListener("dispose",D),T.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=M.version,o.memory.textures++);let re=T.isWebGLCubeRenderTarget===!0,he=T.isWebGLMultipleRenderTargets===!0,Ce=p(T)||a;if(re){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(a&&M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let Re=0;Re<M.mipmaps.length;Re++)z.__webglFramebuffer[pe][Re]=n.createFramebuffer()}else z.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)z.__webglFramebuffer[pe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(he)if(s.drawBuffers){let pe=T.texture;for(let Re=0,Fe=pe.length;Re<Fe;Re++){let $e=i.get(pe[Re]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&T.samples>0&&H(T)===!1){let pe=he?M:[M];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Re=0;Re<pe.length;Re++){let Fe=pe[Re];z.__webglColorRenderbuffer[Re]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Re]);let $e=r.convert(Fe.format,Fe.colorSpace),ae=r.convert(Fe.type),te=b(Fe.internalFormat,$e,ae,Fe.colorSpace,T.isXRRenderTarget===!0),fe=Ne(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,te,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,z.__webglColorRenderbuffer[Re])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),F(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),X(n.TEXTURE_CUBE_MAP,M,Ce);for(let pe=0;pe<6;pe++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Te(z.__webglFramebuffer[pe][Re],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re);else Te(z.__webglFramebuffer[pe],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);_(M,Ce)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){let pe=T.texture;for(let Re=0,Fe=pe.length;Re<Fe;Re++){let $e=pe[Re],ae=i.get($e);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),X(n.TEXTURE_2D,$e,Ce),Te(z.__webglFramebuffer,T,$e,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,0),_($e,Ce)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(a?pe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,le.__webglTexture),X(pe,M,Ce),a&&M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Te(z.__webglFramebuffer[Re],T,M,n.COLOR_ATTACHMENT0,pe,Re);else Te(z.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,pe,0);_(M,Ce)&&v(pe),t.unbindTexture()}T.depthBuffer&&j(T)}function it(T){let M=p(T)||a,z=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let le=0,re=z.length;le<re;le++){let he=z[le];if(_(he,M)){let Ce=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,pe=i.get(he).__webglTexture;t.bindTexture(Ce,pe),v(Ce),t.unbindTexture()}}}function ce(T){if(a&&T.samples>0&&H(T)===!1){let M=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],z=T.width,le=T.height,re=n.COLOR_BUFFER_BIT,he=[],Ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(T),Re=T.isWebGLMultipleRenderTargets===!0;if(Re)for(let Fe=0;Fe<M.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Fe=0;Fe<M.length;Fe++){he.push(n.COLOR_ATTACHMENT0+Fe),T.depthBuffer&&he.push(Ce);let $e=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if($e===!1&&(T.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Re&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[Fe]),$e===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ce]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ce])),Re){let ae=i.get(M[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,z,le,0,0,z,le,re,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Re)for(let Fe=0;Fe<M.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,pe.__webglColorRenderbuffer[Fe]);let $e=i.get(M[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function Ne(T){return Math.min(s.maxSamples,T.samples)}function H(T){let M=i.get(T);return a&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ge(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Ye(T,M){let z=T.colorSpace,le=T.format,re=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===gh||z!==Fi&&z!==Hn&&(dt.getTransfer(z)===yt?a===!1?e.has("EXT_sRGB")===!0&&le===zn?(T.format=gh,T.minFilter=Bn,T.generateMipmaps=!1):M=il.sRGBToLinear(M):(le!==zn||re!==es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}this.allocateTextureUnit=C,this.resetTextureUnits=Y,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=$,this.rebindTextures=ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=H}function _y(n,e,t){let i=t.isWebGL2;function s(r,o=Hn){let a,l=dt.getTransfer(o);if(r===es)return n.UNSIGNED_BYTE;if(r===Wd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===t0)return n.BYTE;if(r===n0)return n.SHORT;if(r===au)return n.UNSIGNED_SHORT;if(r===Gd)return n.INT;if(r===Ki)return n.UNSIGNED_INT;if(r===Ui)return n.FLOAT;if(r===In)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===i0)return n.ALPHA;if(r===zn)return n.RGBA;if(r===s0)return n.LUMINANCE;if(r===r0)return n.LUMINANCE_ALPHA;if(r===Us)return n.DEPTH_COMPONENT;if(r===Tr)return n.DEPTH_STENCIL;if(r===gh)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===ou)return n.RED;if(r===qd)return n.RED_INTEGER;if(r===a0)return n.RG;if(r===Yd)return n.RG_INTEGER;if(r===$d)return n.RGBA_INTEGER;if(r===Rc||r===Cc||r===Pc||r===Lc)if(l===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Rc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Rc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===af||r===of||r===lf||r===cf)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===af)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===of)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lf)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cf)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hf||r===uf)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===hf)return l===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===uf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ff||r===df||r===pf||r===mf||r===gf||r===xf||r===vf||r===_f||r===yf||r===Mf||r===bf||r===Sf||r===Ef||r===Tf)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===ff)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===df)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===_f)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===yf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Sf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ef)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Tf)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ic||r===wf||r===Af)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ic)return l===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===wf)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Af)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===o0||r===Rf||r===Cf||r===Pf)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ic)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Rf)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cf)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pf)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ds?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ph=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},yy={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lh=class extends ns{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=t.getContextAttributes(),p=null,m=null,_=[],v=[],b=new oe,P=null,R=new cn;R.layers.enable(1),R.viewport=new Mt;let A=new cn;A.layers.enable(2),A.viewport=new Mt;let D=[R,A],y=new Ph;y.layers.enable(1),y.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=_[X];return Q===void 0&&(Q=new ma,_[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=_[X];return Q===void 0&&(Q=new ma,_[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=_[X];return Q===void 0&&(Q=new ma,_[X]=Q),Q.getHandSpace()};function V(X){let Q=v.indexOf(X.inputSource);if(Q===-1)return;let ve=_[Q];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||o),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",C);for(let X=0;X<_.length;X++){let Q=v[X];Q!==null&&(v[X]=null,_[X].disconnect(Q))}S=null,U=null,e.setRenderTarget(p),f=null,d=null,u=null,s=null,m=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",C),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Q={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new tn(f.framebufferWidth,f.framebufferHeight,{format:zn,type:es,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Q=null,ve=null,we=null;g.depth&&(we=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=g.stencil?Tr:Us,ve=g.stencil?Ds:Ki);let Te={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new tn(d.textureWidth,d.textureHeight,{format:zn,type:es,depthTexture:new ul(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let F=e.properties.get(m);F.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(X){for(let Q=0;Q<X.removed.length;Q++){let ve=X.removed[Q],we=v.indexOf(ve);we>=0&&(v[we]=null,_[we].disconnect(ve))}for(let Q=0;Q<X.added.length;Q++){let ve=X.added[Q],we=v.indexOf(ve);if(we===-1){for(let F=0;F<_.length;F++)if(F>=v.length){v.push(ve),we=F;break}else if(v[F]===null){v[F]=ve,we=F;break}if(we===-1)break}let Te=_[we];Te&&Te.connect(ve)}}let B=new w,W=new w;function J(X,Q,ve){B.setFromMatrixPosition(Q.matrixWorld),W.setFromMatrixPosition(ve.matrixWorld);let we=B.distanceTo(W),Te=Q.projectionMatrix.elements,F=ve.projectionMatrix.elements,ne=Te[14]/(Te[10]-1),j=Te[14]/(Te[10]+1),ie=(Te[9]+1)/Te[5],L=(Te[9]-1)/Te[5],it=(Te[8]-1)/Te[0],ce=(F[8]+1)/F[0],Ne=ne*it,H=ne*ce,Ge=we/(-it+ce),Ye=Ge*-it;Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ye),X.translateZ(Ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let T=ne+Ge,M=j+Ge,z=Ne-Ye,le=H+(we-Ye),re=ie*j/M*T,he=L*j/M*T;X.projectionMatrix.makePerspective(z,le,re,he,T,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function Z(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;y.near=A.near=R.near=X.near,y.far=A.far=R.far=X.far,(S!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,U=y.far);let Q=X.parent,ve=y.cameras;Z(y,Q);for(let we=0;we<ve.length;we++)Z(ve[we],Q);ve.length===2?J(y,R,A):y.projectionMatrix.copy(R.projectionMatrix),$(X,y,Q)};function $(X,Q,ve){ve===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ya*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let ee=null;function se(X,Q){if(h=Q.getViewerPose(c||o),x=Q,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let we=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,we=!0);for(let Te=0;Te<ve.length;Te++){let F=ve[Te],ne=null;if(f!==null)ne=f.getViewport(F);else{let ie=u.getViewSubImage(d,F);ne=ie.viewport,Te===0&&(e.setRenderTargetTextures(m,ie.colorTexture,d.ignoreDepthValues?void 0:ie.depthStencilTexture),e.setRenderTarget(m))}let j=D[Te];j===void 0&&(j=new cn,j.layers.enable(Te),j.viewport=new Mt,D[Te]=j),j.matrix.fromArray(F.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(F.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ne.x,ne.y,ne.width,ne.height),Te===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),we===!0&&y.cameras.push(j)}}for(let ve=0;ve<_.length;ve++){let we=v[ve],Te=_[ve];we!==null&&Te!==void 0&&Te.update(we,Q,c||o)}ee&&ee(X,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let xe=new tp;xe.setAnimationLoop(se),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}};function My(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ep(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===qt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===qt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qt&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function by(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let b=v.program;i.uniformBlockBinding(_,b)}function c(_,v){let b=s[_.id];b===void 0&&(x(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",p));let P=v.program;i.updateUBOMapping(_,P);let R=e.render.frame;r[_.id]!==R&&(d(_),r[_.id]=R)}function h(_){let v=u();_.__bindingPointIndex=v;let b=n.createBuffer(),P=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=s[_.id],b=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,A=b.length;R<A;R++){let D=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,S=D.length;y<S;y++){let U=D[y];if(f(U,R,y,P)===!0){let V=U.__offset,Y=Array.isArray(U.value)?U.value:[U.value],C=0;for(let B=0;B<Y.length;B++){let W=Y[B],J=g(W);typeof W=="number"||typeof W=="boolean"?(U.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,V+C,U.__data)):W.isMatrix3?(U.__data[0]=W.elements[0],U.__data[1]=W.elements[1],U.__data[2]=W.elements[2],U.__data[3]=0,U.__data[4]=W.elements[3],U.__data[5]=W.elements[4],U.__data[6]=W.elements[5],U.__data[7]=0,U.__data[8]=W.elements[6],U.__data[9]=W.elements[7],U.__data[10]=W.elements[8],U.__data[11]=0):(W.toArray(U.__data,C),C+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,b,P){let R=_.value,A=v+"_"+b;if(P[A]===void 0)return typeof R=="number"||typeof R=="boolean"?P[A]=R:P[A]=R.clone(),!0;{let D=P[A];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return P[A]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function x(_){let v=_.uniforms,b=0,P=16;for(let A=0,D=v.length;A<D;A++){let y=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,U=y.length;S<U;S++){let V=y[S],Y=Array.isArray(V.value)?V.value:[V.value];for(let C=0,B=Y.length;C<B;C++){let W=Y[C],J=g(W),Z=b%P;Z!==0&&P-Z<J.boundary&&(b+=P-Z),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=J.storage}}}let R=b%P;return R>0&&(b+=P-R),_.__size=b,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Sa=class{constructor(e={}){let{canvas:t=I0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this._useLegacyLights=!1,this.toneMapping=hi,this.toneMappingExposure=1;let v=this,b=!1,P=0,R=0,A=null,D=-1,y=null,S=new Mt,U=new Mt,V=null,Y=new De(0),C=0,B=t.width,W=t.height,J=1,Z=null,$=null,ee=new Mt(0,0,B,W),se=new Mt(0,0,B,W),xe=!1,X=new ba,Q=!1,ve=!1,we=null,Te=new st,F=new oe,ne=new w,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ie(){return A===null?J:1}let L=i;function it(E,O){for(let G=0;G<E.length;G++){let q=E[G],k=t.getContext(q,O);if(k!==null)return k}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),L=it(O,E),L===null)throw it(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ce,Ne,H,Ge,Ye,T,M,z,le,re,he,Ce,pe,Re,Fe,$e,ae,te,fe,de,ue,me,We,ht;function Rt(){ce=new kv(L),Ne=new Nv(L,ce,e),ce.init(Ne),me=new _y(L,ce,Ne),H=new xy(L,ce,Ne),Ge=new Wv(L),Ye=new ry,T=new vy(L,ce,H,Ye,Ne,me,Ge),M=new Ov(v),z=new Hv(v),le=new K0(L,Ne),We=new Dv(L,ce,le,Ne),re=new Vv(L,le,Ge,We),he=new $v(L,re,le,Ge),fe=new Yv(L,Ne,T),$e=new Fv(Ye),Ce=new sy(v,M,z,ce,Ne,We,$e),pe=new My(v,Ye),Re=new oy,Fe=new dy(ce,Ne),te=new Iv(v,M,z,H,he,d,l),ae=new gy(v,he,Ne),ht=new by(L,Ge,Ne,H),de=new Uv(L,ce,Ge,Ne),ue=new Gv(L,ce,Ge,Ne),Ge.programs=Ce.programs,v.capabilities=Ne,v.extensions=ce,v.properties=Ye,v.renderLists=Re,v.shadowMap=ae,v.state=H,v.info=Ge}Rt();let Ke=new Lh(v,L);this.xr=Ke,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize(B,W,!1))},this.getSize=function(E){return E.set(B,W)},this.setSize=function(E,O,G=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,W=O,t.width=Math.floor(E*J),t.height=Math.floor(O*J),G===!0&&(t.style.width=E+"px",t.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(B*J,W*J).floor()},this.setDrawingBufferSize=function(E,O,G){B=E,W=O,J=G,t.width=Math.floor(E*G),t.height=Math.floor(O*G),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(S)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,O,G,q){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,O,G,q),H.viewport(S.copy(ee).multiplyScalar(J).floor())},this.getScissor=function(E){return E.copy(se)},this.setScissor=function(E,O,G,q){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,O,G,q),H.scissor(U.copy(se).multiplyScalar(J).floor())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){H.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){$=E},this.getClearColor=function(E){return E.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(E=!0,O=!0,G=!0){let q=0;if(E){let k=!1;if(A!==null){let Ae=A.texture.format;k=Ae===$d||Ae===Yd||Ae===qd}if(k){let Ae=A.texture.type,Ue=Ae===es||Ae===Ki||Ae===au||Ae===Ds||Ae===Wd||Ae===Xd,ke=te.getClearColor(),Xe=te.getClearAlpha(),et=ke.r,Je=ke.g,je=ke.b;Ue?(f[0]=et,f[1]=Je,f[2]=je,f[3]=Xe,L.clearBufferuiv(L.COLOR,0,f)):(x[0]=et,x[1]=Je,x[2]=je,x[3]=Xe,L.clearBufferiv(L.COLOR,0,x))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),G&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Re.dispose(),Fe.dispose(),Ye.dispose(),M.dispose(),z.dispose(),he.dispose(),We.dispose(),ht.dispose(),Ce.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",an),Ke.removeEventListener("sessionend",pt),we&&(we.dispose(),we=null),Et.stop()};function ge(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let E=Ge.autoReset,O=ae.enabled,G=ae.autoUpdate,q=ae.needsUpdate,k=ae.type;Rt(),Ge.autoReset=E,ae.enabled=O,ae.autoUpdate=G,ae.needsUpdate=q,ae.type=k}function Me(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Se(E){let O=E.target;O.removeEventListener("dispose",Se),He(O)}function He(E){Oe(E),Ye.remove(E)}function Oe(E){let O=Ye.get(E).programs;O!==void 0&&(O.forEach(function(G){Ce.releaseProgram(G)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,G,q,k,Ae){O===null&&(O=j);let Ue=k.isMesh&&k.matrixWorld.determinant()<0,ke=Mm(E,O,G,q,k);H.setMaterial(q,Ue);let Xe=G.index,et=1;if(q.wireframe===!0){if(Xe=re.getWireframeAttribute(G),Xe===void 0)return;et=2}let Je=G.drawRange,je=G.attributes.position,Wt=Je.start*et,Cn=(Je.start+Je.count)*et;Ae!==null&&(Wt=Math.max(Wt,Ae.start*et),Cn=Math.min(Cn,(Ae.start+Ae.count)*et)),Xe!==null?(Wt=Math.max(Wt,0),Cn=Math.min(Cn,Xe.count)):je!=null&&(Wt=Math.max(Wt,0),Cn=Math.min(Cn,je.count));let on=Cn-Wt;if(on<0||on===1/0)return;We.setup(k,q,ke,G,Xe);let wi,It=de;if(Xe!==null&&(wi=le.get(Xe),It=ue,It.setIndex(wi)),k.isMesh)q.wireframe===!0?(H.setLineWidth(q.wireframeLinewidth*ie()),It.setMode(L.LINES)):It.setMode(L.TRIANGLES);else if(k.isLine){let tt=q.linewidth;tt===void 0&&(tt=1),H.setLineWidth(tt*ie()),k.isLineSegments?It.setMode(L.LINES):k.isLineLoop?It.setMode(L.LINE_LOOP):It.setMode(L.LINE_STRIP)}else k.isPoints?It.setMode(L.POINTS):k.isSprite&&It.setMode(L.TRIANGLES);if(k.isBatchedMesh)It.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)It.renderInstances(Wt,on,k.count);else if(G.isInstancedBufferGeometry){let tt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Sc=Math.min(G.instanceCount,tt);It.renderInstances(Wt,on,Sc)}else It.render(Wt,on)};function ot(E,O,G){E.transparent===!0&&E.side===Xt&&E.forceSinglePass===!1?(E.side=qt,E.needsUpdate=!0,po(E,O,G),E.side=ts,E.needsUpdate=!0,po(E,O,G),E.side=Xt):po(E,O,G)}this.compile=function(E,O,G=null){G===null&&(G=E),p=Fe.get(G),p.init(),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==G&&E.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(v._useLegacyLights);let q=new Set;return E.traverse(function(k){let Ae=k.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let ke=Ae[Ue];ot(ke,G,k),q.add(ke)}else ot(Ae,G,k),q.add(Ae)}),_.pop(),p=null,q},this.compileAsync=function(E,O,G=null){let q=this.compile(E,O,G);return new Promise(k=>{function Ae(){if(q.forEach(function(Ue){Ye.get(Ue).currentProgram.isReady()&&q.delete(Ue)}),q.size===0){k(E);return}setTimeout(Ae,10)}ce.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ct=null;function Ht(E){ct&&ct(E)}function an(){Et.stop()}function pt(){Et.start()}let Et=new tp;Et.setAnimationLoop(Ht),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(E){ct=E,Ke.setAnimationLoop(E),E===null?Et.stop():Et.start()},Ke.addEventListener("sessionstart",an),Ke.addEventListener("sessionend",pt),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(O),O=Ke.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,O,A),p=Fe.get(E,_.length),p.init(),_.push(p),Te.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(Te),ve=this.localClippingEnabled,Q=$e.init(this.clippingPlanes,ve),g=Re.get(E,m.length),g.init(),m.push(g),un(E,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,$),this.info.render.frame++,Q===!0&&$e.beginShadows();let G=p.state.shadowsArray;if(ae.render(G,E,O),Q===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset(),te.render(g,E),p.setupLights(v._useLegacyLights),O.isArrayCamera){let q=O.cameras;for(let k=0,Ae=q.length;k<Ae;k++){let Ue=q[k];Ms(g,E,Ue,Ue.viewport)}}else Ms(g,E,O);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,O),We.resetDefaultState(),D=-1,y=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function un(E,O,G,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){q&&ne.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);let Ue=he.update(E),ke=E.material;ke.visible&&g.push(E,Ue,ke,G,ne.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){let Ue=he.update(E),ke=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ne.copy(E.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ne.copy(Ue.boundingSphere.center)),ne.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(ke)){let Xe=Ue.groups;for(let et=0,Je=Xe.length;et<Je;et++){let je=Xe[et],Wt=ke[je.materialIndex];Wt&&Wt.visible&&g.push(E,Ue,Wt,G,ne.z,je)}}else ke.visible&&g.push(E,Ue,ke,G,ne.z,null)}}let Ae=E.children;for(let Ue=0,ke=Ae.length;Ue<ke;Ue++)un(Ae[Ue],O,G,q)}function Ms(E,O,G,q){let k=E.opaque,Ae=E.transmissive,Ue=E.transparent;p.setupLightsView(G),Q===!0&&$e.setGlobalState(v.clippingPlanes,G),Ae.length>0&&uo(k,Ae,O,G),q&&H.viewport(S.copy(q)),k.length>0&&bs(k,O,G),Ae.length>0&&bs(Ae,O,G),Ue.length>0&&bs(Ue,O,G),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function uo(E,O,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let Ae=Ne.isWebGL2;we===null&&(we=new tn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")?In:es,minFilter:_a,samples:Ae?4:0})),v.getDrawingBufferSize(F),Ae?we.setSize(F.x,F.y):we.setSize(tl(F.x),tl(F.y));let Ue=v.getRenderTarget();v.setRenderTarget(we),v.getClearColor(Y),C=v.getClearAlpha(),C<1&&v.setClearColor(16777215,.5),v.clear();let ke=v.toneMapping;v.toneMapping=hi,bs(E,G,q),T.updateMultisampleRenderTarget(we),T.updateRenderTargetMipmap(we);let Xe=!1;for(let et=0,Je=O.length;et<Je;et++){let je=O[et],Wt=je.object,Cn=je.geometry,on=je.material,wi=je.group;if(on.side===Xt&&Wt.layers.test(q.layers)){let It=on.side;on.side=qt,on.needsUpdate=!0,fo(Wt,G,q,Cn,on,wi),on.side=It,on.needsUpdate=!0,Xe=!0}}Xe===!0&&(T.updateMultisampleRenderTarget(we),T.updateRenderTargetMipmap(we)),v.setRenderTarget(Ue),v.setClearColor(Y,C),v.toneMapping=ke}function bs(E,O,G){let q=O.isScene===!0?O.overrideMaterial:null;for(let k=0,Ae=E.length;k<Ae;k++){let Ue=E[k],ke=Ue.object,Xe=Ue.geometry,et=q===null?Ue.material:q,Je=Ue.group;ke.layers.test(G.layers)&&fo(ke,O,G,Xe,et,Je)}}function fo(E,O,G,q,k,Ae){E.onBeforeRender(v,O,G,q,k,Ae),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(v,O,G,q,E,Ae),k.transparent===!0&&k.side===Xt&&k.forceSinglePass===!1?(k.side=qt,k.needsUpdate=!0,v.renderBufferDirect(G,O,q,k,E,Ae),k.side=ts,k.needsUpdate=!0,v.renderBufferDirect(G,O,q,k,E,Ae),k.side=Xt):v.renderBufferDirect(G,O,q,k,E,Ae),E.onAfterRender(v,O,G,q,k,Ae)}function po(E,O,G){O.isScene!==!0&&(O=j);let q=Ye.get(E),k=p.state.lights,Ae=p.state.shadowsArray,Ue=k.state.version,ke=Ce.getParameters(E,k.state,Ae,O,G),Xe=Ce.getProgramCacheKey(ke),et=q.programs;q.environment=E.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(E.isMeshStandardMaterial?z:M).get(E.envMap||q.environment),et===void 0&&(E.addEventListener("dispose",Se),et=new Map,q.programs=et);let Je=et.get(Xe);if(Je!==void 0){if(q.currentProgram===Je&&q.lightsStateVersion===Ue)return Zu(E,ke),Je}else ke.uniforms=Ce.getUniforms(E),E.onBuild(G,ke,v),E.onBeforeCompile(ke,v),Je=Ce.acquireProgram(ke,Xe),et.set(Xe,Je),q.uniforms=ke.uniforms;let je=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(je.clippingPlanes=$e.uniform),Zu(E,ke),q.needsLights=Sm(E),q.lightsStateVersion=Ue,q.needsLights&&(je.ambientLightColor.value=k.state.ambient,je.lightProbe.value=k.state.probe,je.directionalLights.value=k.state.directional,je.directionalLightShadows.value=k.state.directionalShadow,je.spotLights.value=k.state.spot,je.spotLightShadows.value=k.state.spotShadow,je.rectAreaLights.value=k.state.rectArea,je.ltc_1.value=k.state.rectAreaLTC1,je.ltc_2.value=k.state.rectAreaLTC2,je.pointLights.value=k.state.point,je.pointLightShadows.value=k.state.pointShadow,je.hemisphereLights.value=k.state.hemi,je.directionalShadowMap.value=k.state.directionalShadowMap,je.directionalShadowMatrix.value=k.state.directionalShadowMatrix,je.spotShadowMap.value=k.state.spotShadowMap,je.spotLightMatrix.value=k.state.spotLightMatrix,je.spotLightMap.value=k.state.spotLightMap,je.pointShadowMap.value=k.state.pointShadowMap,je.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=Je,q.uniformsList=null,Je}function $u(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=br.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Zu(E,O){let G=Ye.get(E);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Mm(E,O,G,q,k){O.isScene!==!0&&(O=j),T.resetTextureUnits();let Ae=O.fog,Ue=q.isMeshStandardMaterial?O.environment:null,ke=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Fi,Xe=(q.isMeshStandardMaterial?z:M).get(q.envMap||Ue),et=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Je=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),je=!!G.morphAttributes.position,Wt=!!G.morphAttributes.normal,Cn=!!G.morphAttributes.color,on=hi;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(on=v.toneMapping);let wi=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,It=wi!==void 0?wi.length:0,tt=Ye.get(q),Sc=p.state.lights;if(Q===!0&&(ve===!0||E!==y)){let Fn=E===y&&q.id===D;$e.setState(q,E,Fn)}let kt=!1;q.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Sc.state.version||tt.outputColorSpace!==ke||k.isBatchedMesh&&tt.batching===!1||!k.isBatchedMesh&&tt.batching===!0||k.isInstancedMesh&&tt.instancing===!1||!k.isInstancedMesh&&tt.instancing===!0||k.isSkinnedMesh&&tt.skinning===!1||!k.isSkinnedMesh&&tt.skinning===!0||k.isInstancedMesh&&tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&tt.instancingColor===!1&&k.instanceColor!==null||tt.envMap!==Xe||q.fog===!0&&tt.fog!==Ae||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==$e.numPlanes||tt.numIntersection!==$e.numIntersection)||tt.vertexAlphas!==et||tt.vertexTangents!==Je||tt.morphTargets!==je||tt.morphNormals!==Wt||tt.morphColors!==Cn||tt.toneMapping!==on||Ne.isWebGL2===!0&&tt.morphTargetsCount!==It)&&(kt=!0):(kt=!0,tt.__version=q.version);let Ss=tt.currentProgram;kt===!0&&(Ss=po(q,O,k));let Ju=!1,ta=!1,Ec=!1,fn=Ss.getUniforms(),Es=tt.uniforms;if(H.useProgram(Ss.program)&&(Ju=!0,ta=!0,Ec=!0),q.id!==D&&(D=q.id,ta=!0),Ju||y!==E){fn.setValue(L,"projectionMatrix",E.projectionMatrix),fn.setValue(L,"viewMatrix",E.matrixWorldInverse);let Fn=fn.map.cameraPosition;Fn!==void 0&&Fn.setValue(L,ne.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&fn.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&fn.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,ta=!0,Ec=!0)}if(k.isSkinnedMesh){fn.setOptional(L,k,"bindMatrix"),fn.setOptional(L,k,"bindMatrixInverse");let Fn=k.skeleton;Fn&&(Ne.floatVertexTextures?(Fn.boneTexture===null&&Fn.computeBoneTexture(),fn.setValue(L,"boneTexture",Fn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(fn.setOptional(L,k,"batchingTexture"),fn.setValue(L,"batchingTexture",k._matricesTexture,T));let Tc=G.morphAttributes;if((Tc.position!==void 0||Tc.normal!==void 0||Tc.color!==void 0&&Ne.isWebGL2===!0)&&fe.update(k,G,Ss),(ta||tt.receiveShadow!==k.receiveShadow)&&(tt.receiveShadow=k.receiveShadow,fn.setValue(L,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Es.envMap.value=Xe,Es.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ta&&(fn.setValue(L,"toneMappingExposure",v.toneMappingExposure),tt.needsLights&&bm(Es,Ec),Ae&&q.fog===!0&&pe.refreshFogUniforms(Es,Ae),pe.refreshMaterialUniforms(Es,q,J,W,we),br.upload(L,$u(tt),Es,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(br.upload(L,$u(tt),Es,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&fn.setValue(L,"center",k.center),fn.setValue(L,"modelViewMatrix",k.modelViewMatrix),fn.setValue(L,"normalMatrix",k.normalMatrix),fn.setValue(L,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Fn=q.uniformsGroups;for(let wc=0,Em=Fn.length;wc<Em;wc++)if(Ne.isWebGL2){let ju=Fn[wc];ht.update(ju,Ss),ht.bind(ju,Ss)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ss}function bm(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Sm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,O,G){Ye.get(E.texture).__webglTexture=O,Ye.get(E.depthTexture).__webglTexture=G;let q=Ye.get(E);q.__hasExternalTextures=!0,q.__hasExternalTextures&&(q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(E,O){let G=Ye.get(E);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,G=0){A=E,P=O,R=G;let q=!0,k=null,Ae=!1,Ue=!1;if(E){let Xe=Ye.get(E);Xe.__useDefaultFramebuffer!==void 0?(H.bindFramebuffer(L.FRAMEBUFFER,null),q=!1):Xe.__webglFramebuffer===void 0?T.setupRenderTarget(E):Xe.__hasExternalTextures&&T.rebindTextures(E,Ye.get(E.texture).__webglTexture,Ye.get(E.depthTexture).__webglTexture);let et=E.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);let Je=Ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[O])?k=Je[O][G]:k=Je[O],Ae=!0):Ne.isWebGL2&&E.samples>0&&T.useMultisampledRTT(E)===!1?k=Ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?k=Je[G]:k=Je,S.copy(E.viewport),U.copy(E.scissor),V=E.scissorTest}else S.copy(ee).multiplyScalar(J).floor(),U.copy(se).multiplyScalar(J).floor(),V=xe;if(H.bindFramebuffer(L.FRAMEBUFFER,k)&&Ne.drawBuffers&&q&&H.drawBuffers(E,k),H.viewport(S),H.scissor(U),H.setScissorTest(V),Ae){let Xe=Ye.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Xe.__webglTexture,G)}else if(Ue){let Xe=Ye.get(E.texture),et=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,G||0,et)}D=-1},this.readRenderTargetPixels=function(E,O,G,q,k,Ae,Ue){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(ke=ke[Ue]),ke){H.bindFramebuffer(L.FRAMEBUFFER,ke);try{let Xe=E.texture,et=Xe.format,Je=Xe.type;if(et!==zn&&me.convert(et)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let je=Je===In&&(ce.has("EXT_color_buffer_half_float")||Ne.isWebGL2&&ce.has("EXT_color_buffer_float"));if(Je!==es&&me.convert(Je)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===Ui&&(Ne.isWebGL2||ce.has("OES_texture_float")||ce.has("WEBGL_color_buffer_float")))&&!je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&G>=0&&G<=E.height-k&&L.readPixels(O,G,q,k,me.convert(et),me.convert(Je),Ae)}finally{let Xe=A!==null?Ye.get(A).__webglFramebuffer:null;H.bindFramebuffer(L.FRAMEBUFFER,Xe)}}},this.copyFramebufferToTexture=function(E,O,G=0){let q=Math.pow(2,-G),k=Math.floor(O.image.width*q),Ae=Math.floor(O.image.height*q);T.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,E.x,E.y,k,Ae),H.unbindTexture()},this.copyTextureToTexture=function(E,O,G,q=0){let k=O.image.width,Ae=O.image.height,Ue=me.convert(G.format),ke=me.convert(G.type);T.setTexture2D(G,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment),O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,E.x,E.y,k,Ae,Ue,ke,O.image.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,E.x,E.y,O.mipmaps[0].width,O.mipmaps[0].height,Ue,O.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,q,E.x,E.y,Ue,ke,O.image),q===0&&G.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),H.unbindTexture()},this.copyTextureToTexture3D=function(E,O,G,q,k=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ae=E.max.x-E.min.x+1,Ue=E.max.y-E.min.y+1,ke=E.max.z-E.min.z+1,Xe=me.convert(q.format),et=me.convert(q.type),Je;if(q.isData3DTexture)T.setTexture3D(q,0),Je=L.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)T.setTexture2DArray(q,0),Je=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,q.unpackAlignment);let je=L.getParameter(L.UNPACK_ROW_LENGTH),Wt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Cn=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),wi=L.getParameter(L.UNPACK_SKIP_IMAGES),It=G.isCompressedTexture?G.mipmaps[k]:G.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,E.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,E.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,E.min.z),G.isDataTexture||G.isData3DTexture?L.texSubImage3D(Je,k,O.x,O.y,O.z,Ae,Ue,ke,Xe,et,It.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Je,k,O.x,O.y,O.z,Ae,Ue,ke,Xe,It.data)):L.texSubImage3D(Je,k,O.x,O.y,O.z,Ae,Ue,ke,Xe,et,It),L.pixelStorei(L.UNPACK_ROW_LENGTH,je),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Wt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Cn),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wi),k===0&&q.generateMipmaps&&L.generateMipmap(Je),H.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),H.unbindTexture()},this.resetState=function(){P=0,R=0,A=null,H.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cu?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===Pl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===wt?Ns:Jd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ns?wt:Fi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ih=class extends Sa{};Ih.prototype.isWebGL1Renderer=!0;var fl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},dl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new w,Ea=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ta=class extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dr,aa=new w,pr=new w,mr=new w,gr=new oe,oa=new oe,op=new st,Oo=new w,la=new w,Bo=new w,yd=new oe,nh=new oe,Md=new oe,pl=class extends Ut{constructor(e=new Ta){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new dl(t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Ea(i,3,0,!1)),dr.setAttribute("uv",new Ea(i,2,3,!1))}this.geometry=dr,this.material=e,this.center=new oe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pr.setFromMatrixScale(this.matrixWorld),op.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pr.multiplyScalar(-mr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;zo(Oo.set(-.5,-.5,0),mr,o,pr,s,r),zo(la.set(.5,-.5,0),mr,o,pr,s,r),zo(Bo.set(.5,.5,0),mr,o,pr,s,r),yd.set(0,0),nh.set(1,0),Md.set(1,1);let a=e.ray.intersectTriangle(Oo,la,Bo,!1,aa);if(a===null&&(zo(la.set(-.5,.5,0),mr,o,pr,s,r),nh.set(0,1),a=e.ray.intersectTriangle(Oo,Bo,la,!1,aa),a===null))return;let l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:Is.getInterpolation(aa,Oo,la,Bo,yd,nh,Md,new oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function zo(n,e,t,i,s,r){gr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(oa.x=r*gr.x-s*gr.y,oa.y=s*gr.x+r*gr.y):oa.copy(gr),n.copy(e),n.x+=oa.x,n.y+=oa.y,n.applyMatrix4(op)}var bd=new w,Sd=new Mt,Ed=new Mt,Sy=new w,Td=new st,Ho=new w,ih=new pi,wd=new st,sh=new Ma,ml=class extends Ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ho),this.boundingSphere.expandByPoint(Ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(wd.copy(s).invert(),sh.copy(e.ray).applyMatrix4(wd),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),Ed.fromBufferAttribute(s.attributes.skinWeight,e),bd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Ed.getComponent(r);if(o!==0){let a=Sd.getComponent(r);Td.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Sy.copy(bd).applyMatrix4(Td),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},wa=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Aa=class extends Dn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Qt,h=Qt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ad=new st,Ey=new st,gl=class n{constructor(e=[],t=[]){this.uuid=Kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Ey;Ad.multiplyMatrices(a,t[r]),Ad.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Aa(t,e,e,zn,Ui);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new wa),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ss=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new st,Rd=new st,ko=[],Cd=new di,Ty=new st,ca=new Ee,ha=new pi,xl=class extends Ee{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ty)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xr),Cd.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Cd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xr),ha.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(i),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Rd.multiplyMatrices(i,xr),ca.matrixWorld=Rd,ca.raycast(e,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,t.push(l)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Os=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new st,Dh=new Ma,Vo=new pi,Go=new w,Bs=class extends Ut{constructor(e=new gt,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;Pd.copy(s).invert(),Dh.copy(e.ray).applyMatrix4(Pd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,g=f;x<g;x++){let p=c.getX(x);Go.fromBufferAttribute(u,p),Ld(Go,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,g=f;x<g;x++)Go.fromBufferAttribute(u,x),Ld(Go,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ld(n,e,t,i,s,r,o){let a=Dh.distanceSqToPoint(n);if(a<t){let l=new w;Dh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var rs=class extends Dn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new oe:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new w,s=[],r=[],o=[],a=new w,l=new st;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new w)}r[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(en(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ra=class extends kn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let i=t||new oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uh=class extends Ra{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Wo=new w,rh=new du,ah=new du,oh=new du,Nh=class extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new w){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wo.subVectors(s[0],s[1]).add(s[0]),c=Wo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),rh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,p),ah.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,p),oh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ah.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),oh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(rh.calc(l),ah.calc(l),oh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Id(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function wy(n,e){let t=1-n;return t*t*e}function Ay(n,e){return 2*(1-n)*n*e}function Ry(n,e){return n*n*e}function ga(n,e,t,i){return wy(n,e)+Ay(n,t)+Ry(n,i)}function Cy(n,e){let t=1-n;return t*t*t*e}function Py(n,e){let t=1-n;return 3*t*t*n*e}function Ly(n,e){return 3*(1-n)*n*n*e}function Iy(n,e){return n*n*n*e}function xa(n,e,t,i,s){return Cy(n,e)+Py(n,t)+Ly(n,i)+Iy(n,s)}var vl=class extends kn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fh=class extends kn{constructor(e=new w,t=new w,i=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new w){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,s.x,r.x,o.x,a.x),xa(e,s.y,r.y,o.y,a.y),xa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends kn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oh=class extends kn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yl=class extends kn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ga(e,s.x,r.x,o.x),ga(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends kn{constructor(e=new w,t=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new w){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ga(e,s.x,r.x,o.x),ga(e,s.y,r.y,o.y),ga(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Id(a,l.x,c.x,h.x,u.x),Id(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:Uh,CatmullRomCurve3:Nh,CubicBezierCurve:vl,CubicBezierCurve3:Fh,EllipseCurve:Ra,LineCurve:_l,LineCurve3:Oh,QuadraticBezierCurve:yl,QuadraticBezierCurve3:Pr,SplineCurve:Ml}),zh=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bh[s.type]().fromJSON(s))}return this}},Ca=class extends zh{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _l(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new yl(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new vl(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ml(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Ra(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pa=class n extends gt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=en(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new w,d=new oe,f=new w,x=new w,g=new w,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(x)}for(let _=0;_<=t;_++){let v=i+_*h*s,b=Math.sin(v),P=Math.cos(v);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*b,u.y=e[R].y,u.z=e[R].x*P,o.push(u.x,u.y,u.z),d.x=_/t,d.y=R/(e.length-1),a.push(d.x,d.y);let A=l[3*R+0]*b,D=l[3*R+1],y=l[3*R+0]*P;c.push(A,D,y)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let b=v+_*e.length,P=b,R=b+e.length,A=b+e.length+1,D=b+1;r.push(P,R,D),r.push(A,D,R)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Qn=class n extends Pa{constructor(e=1,t=1,i=4,s=8){let r=new Ca;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},La=class n extends gt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new w,h=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mn=class n extends gt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],p=i/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2));function _(){let b=new w,P=new w,R=0,A=(t-e)/i;for(let D=0;D<=r;D++){let y=[],S=D/r,U=S*(t-e)+e;for(let V=0;V<=s;V++){let Y=V/s,C=Y*l+a,B=Math.sin(C),W=Math.cos(C);P.x=U*B,P.y=-S*i+p,P.z=U*W,u.push(P.x,P.y,P.z),b.set(B,A,W).normalize(),d.push(b.x,b.y,b.z),f.push(Y,1-S),y.push(x++)}g.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){let S=g[y][D],U=g[y+1][D],V=g[y+1][D+1],Y=g[y][D+1];h.push(S,U,Y),h.push(U,V,Y),R+=6}c.addGroup(m,R,0),m+=R}function v(b){let P=x,R=new oe,A=new w,D=0,y=b===!0?e:t,S=b===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),x++;let U=x;for(let V=0;V<=s;V++){let C=V/s*l+a,B=Math.cos(C),W=Math.sin(C);A.x=y*W,A.y=p*S,A.z=y*B,u.push(A.x,A.y,A.z),d.push(0,S,0),R.x=B*.5+.5,R.y=W*.5*S+.5,f.push(R.x,R.y),x++}for(let V=0;V<s;V++){let Y=P+V,C=U+V;b===!0?h.push(C,C+1,Y):h.push(C+1,C,Y),D+=3}c.addGroup(m,D,b===!0?1:2),m+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class n extends Mn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hh=class n extends gt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new w,b=new w,P=new w;for(let R=0;R<t.length;R+=3)f(t[R+0],v),f(t[R+1],b),f(t[R+2],P),l(v,b,P,_)}function l(_,v,b,P){let R=P+1,A=[];for(let D=0;D<=R;D++){A[D]=[];let y=_.clone().lerp(b,D/R),S=v.clone().lerp(b,D/R),U=R-D;for(let V=0;V<=U;V++)V===0&&D===R?A[D][V]=y:A[D][V]=y.clone().lerp(S,V/U)}for(let D=0;D<R;D++)for(let y=0;y<2*(R-D)-1;y++){let S=Math.floor(y/2);y%2===0?(d(A[D][S+1]),d(A[D+1][S]),d(A[D][S])):(d(A[D][S+1]),d(A[D+1][S+1]),d(A[D+1][S]))}}function c(_){let v=new w;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(_),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let _=new w;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let b=p(_)/2/Math.PI+.5,P=m(_)/Math.PI+.5;o.push(b,1-P)}x(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],b=o[_+2],P=o[_+4],R=Math.max(v,b,P),A=Math.min(v,b,P);R>.9&&A<.1&&(v<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let b=_*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function x(){let _=new w,v=new w,b=new w,P=new w,R=new oe,A=new oe,D=new oe;for(let y=0,S=0;y<r.length;y+=9,S+=6){_.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),b.set(r[y+6],r[y+7],r[y+8]),R.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),P.copy(_).add(v).add(b).divideScalar(3);let U=p(P);g(R,S+0,_,U),g(A,S+2,v,U),g(D,S+4,b,U)}}function g(_,v,b,P){P<0&&_.x===1&&(o[v]=_.x-1),b.x===0&&b.z===0&&(o[v]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Da=class extends Ca{constructor(e){super(e),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ca().fromJSON(s))}return this}},Dy={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=lp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=By(n,e,r,t)),n.length>80*t){a=c=n[0],l=h=n[1];for(let x=t;x<s;x+=t)u=n[x],d=n[x+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ua(r,o,t,a,l,f,0),o}};function lp(n,e,t,i,s){let r,o;if(s===Zy(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Dd(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Dd(r,n[r],n[r+1],o);return o&&Il(o,o.next)&&(Fa(o),o=o.next),o}function zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Il(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Fa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ua(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Gy(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Ny(n,i,s,r):Uy(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Fa(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Fy(zs(n),e,t),Ua(n,e,t,i,s,r,2)):o===2&&Oy(n,e,t,i,s,r):Ua(zs(n),e,t,i,s,r,1);break}}}function Uy(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,x=i.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&yr(s,a,r,l,o,c,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ny(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,x=h<u?h<d?h:d:u<d?u:d,g=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=kh(f,x,e,t,i),_=kh(g,p,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=_;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&yr(a,h,l,u,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=g&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&yr(a,h,l,u,c,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==o&&yr(a,h,l,u,c,d,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=g&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&yr(a,h,l,u,c,d,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Fy(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Il(s,r)&&cp(s,i,i.next,r)&&Na(s,r)&&Na(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Fa(i),Fa(i.next),i=n=r),i=i.next}while(i!==n);return zs(i)}function Oy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qy(o,a)){let l=hp(o,a);o=zs(o,o.next),l=zs(l,l.next),Ua(o,e,t,i,s,r,0),Ua(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function By(n,e,t,i){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=lp(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Xy(c));for(s.sort(zy),r=0;r<s.length;r++)t=Hy(s[r],t);return t}function zy(n,e){return n.x-e.x}function Hy(n,e){let t=ky(n,e);if(!t)return e;let i=hp(t,n);return zs(i,i.next),zs(t,t.next)}function ky(n,e){let t=e,i=-1/0,s,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&yr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Na(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Vy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Vy(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function Gy(n,e,t,i){let s=n;do s.z===0&&(s.z=kh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wy(s)}function Wy(n){let e,t,i,s,r,o,a,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,a=0,e=0;e<c&&(a++,i=i.nextZ,!!i);e++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(o>1);return n}function kh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Xy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function yr(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function qy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Yy(n,e)&&(Na(n,e)&&Na(e,n)&&$y(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Il(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Il(n,e){return n.x===e.x&&n.y===e.y}function cp(n,e,t,i){let s=qo(Dt(n,e,t)),r=qo(Dt(n,e,i)),o=qo(Dt(t,i,n)),a=qo(Dt(t,i,e));return!!(s!==r&&o!==a||s===0&&Xo(n,t,e)||r===0&&Xo(n,i,e)||o===0&&Xo(t,n,i)||a===0&&Xo(t,e,i))}function Xo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qo(n){return n>0?1:n<0?-1:0}function Yy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Na(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function $y(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hp(n,e){let t=new Vh(n.i,n.x,n.y),i=new Vh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Dd(n,e,t,i){let s=new Vh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Fa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var va=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ud(e),Nd(i,e);let o=e.length;t.forEach(Ud);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Nd(i,t[l]);let a=Dy.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ud(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Nd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Oa=class n extends Hh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Ba=class n extends gt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new w,x=new oe;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let p=g*(i+1);for(let m=0;m<i;m++){let _=m+p,v=_,b=_+i+1,P=_+i+2,R=_+1;a.push(v,b,R),a.push(b,P,R)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},bl=class n extends gt{constructor(e=new Da([new oe(0,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,x=d.holes;va.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let _=x[p];va.isClockWise(_)===!0&&(x[p]=_.reverse())}let g=va.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let _=x[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,m=g.length;p<m;p++){let _=g[p],v=_[0]+u,b=_[1]+u,P=_[2]+u;i.push(v,b,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jy(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function Jy(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var rn=class n extends gt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new w,d=new w,f=[],x=[],g=[],p=[];for(let m=0;m<=i;m++){let _=[],v=m/i,b=0;m===0&&o===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let R=P/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),p.push(R+b,1-v),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=h[m][_+1],b=h[m][_],P=h[m+1][_],R=h[m+1][_+1];(m!==0||o>0)&&f.push(v,b,R),(m!==i-1||l<Math.PI)&&f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(g,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var za=class n extends gt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new w,u=new w,d=new w;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let g=x/s*r,p=f/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(g),u.y=(e+t*Math.cos(p))*Math.sin(g),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,_=(s+1)*f+x;o.push(g,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Sl=class n extends gt{constructor(e=new Pr(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,l=new w,c=new oe,h=new w,u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(f,2));function g(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),_(),m()}function p(v){h=e.getPointAt(v/t,h);let b=o.normals[v],P=o.binormals[v];for(let R=0;R<=s;R++){let A=R/s*Math.PI*2,D=Math.sin(A),y=-Math.cos(A);l.x=y*b.x+D*P.x,l.y=y*b.y+D*P.y,l.z=y*b.z+D*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let b=1;b<=s;b++){let P=(s+1)*(v-1)+(b-1),R=(s+1)*v+(b-1),A=(s+1)*v+b,D=(s+1)*(v-1)+b;x.push(P,R,D),x.push(R,A,D)}}function _(){for(let v=0;v<=t;v++)for(let b=0;b<=s;b++)c.x=v/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Bh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var El=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},at=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},as=class extends at{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new oe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return en(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Tl=class extends mi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function Yo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case If:r=e,a=2*t-i;break;case Df:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case If:o=e,l=2*i-t;break;case Df:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),g=x*x,p=g*x,m=-d*p+2*d*g-d*x,_=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*x+1,v=(-1-f)*p+(1.5+f)*g+.5*x,b=f*p-f*g;for(let P=0;P!==a;++P)r[P]=m*o[h+P]+_*o[c+P]+v*o[l+P]+b*o[u+P];return r}},Wh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Xh=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zo:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case Dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&jy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Jo;var Hs=class extends ei{};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Zo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var qh=class extends ei{};qh.prototype.ValueTypeName="color";var Yh=class extends ei{};Yh.prototype.ValueTypeName="number";var $h=class extends Lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)fi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ha=class extends ei{InterpolantFactoryMethodLinear(e){return new $h(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.DefaultInterpolation=Jo;Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends ei{};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Zo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Zh=class extends ei{};Zh.prototype.ValueTypeName="vector";var Jh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},Ky=new Jh,jh=class{constructor(e){this.manager=e!==void 0?e:Ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};jh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Va=class extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},lh=new st,Fd=new w,Od=new w,wl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fd),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bd=new st,ua=new w,ch=new w,Kh=class extends wl{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ua.setFromMatrixPosition(e.matrixWorld),i.position.copy(ua),ch.copy(i.position),ch.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ch),i.updateMatrixWorld(),s.makeTranslation(-ua.x,-ua.y,-ua.z),Bd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bd)}},Al=class extends ka{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qh=class extends wl{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ga=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Qh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=zd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function zd(){return(typeof performance>"u"?Date:performance).now()}var pu="\\[\\]\\.:\\/",Qy=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",eM="[^"+pu.replace("\\.","")+"]",tM=/((?:WC+[\/:])*)/.source.replace("WC",mu),nM=/(WCOD+)?/.source.replace("WCOD",eM),iM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),sM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),rM=new RegExp("^"+tM+nM+iM+sM+"$"),aM=["material","materials","bones","map"],eu=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qy,"")}static parseTrackName(e){let t=rM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);aM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=eu;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Dr=class n{static createButton(e){let t=document.createElement("button");function i(){let l=null;async function c(d){d.addEventListener("end",h),await e.xr.setSession(d),t.textContent="EXIT VR",l=d}function h(){l.removeEventListener("end",h),t.textContent="ENTER VR",l=null}t.style.display="",t.style.cursor="pointer",t.style.left="calc(50% - 50px)",t.style.width="100px",t.textContent="ENTER VR";let u={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};t.onmouseenter=function(){t.style.opacity="1.0"},t.onmouseleave=function(){t.style.opacity="0.5"},t.onclick=function(){l===null?navigator.xr.requestSession("immersive-vr",u).then(c):(l.end(),navigator.xr.offerSession!==void 0&&navigator.xr.offerSession("immersive-vr",u).then(c))},navigator.xr.offerSession!==void 0&&navigator.xr.offerSession("immersive-vr",u).then(c)}function s(){t.style.display="",t.style.cursor="auto",t.style.left="calc(50% - 75px)",t.style.width="150px",t.onmouseenter=null,t.onmouseleave=null,t.onclick=null}function r(){s(),t.textContent="VR NOT SUPPORTED"}function o(l){s(),console.warn("Exception when trying to call xr.isSessionSupported",l),t.textContent="VR NOT ALLOWED"}function a(l){l.style.position="absolute",l.style.bottom="20px",l.style.padding="12px 6px",l.style.border="1px solid #fff",l.style.borderRadius="4px",l.style.background="rgba(0,0,0,0.1)",l.style.color="#fff",l.style.font="normal 13px sans-serif",l.style.textAlign="center",l.style.opacity="0.5",l.style.outline="none",l.style.zIndex="999"}if("xr"in navigator)return t.id="VRButton",t.style.display="none",a(t),navigator.xr.isSessionSupported("immersive-vr").then(function(l){l?i():r(),l&&n.xrSessionIsGranted&&t.click()}).catch(o),t;{let l=document.createElement("a");return window.isSecureContext===!1?(l.href=document.location.href.replace(/^http:/,"https:"),l.innerHTML="WEBXR NEEDS HTTPS"):(l.href="https://immersiveweb.dev/",l.innerHTML="WEBXR NOT AVAILABLE"),l.style.left="calc(50% - 90px)",l.style.width="180px",l.style.textDecoration="none",a(l),l}}static registerSessionGrantedListener(){if(typeof navigator<"u"&&"xr"in navigator){if(/WebXRViewer\//i.test(navigator.userAgent))return;navigator.xr.addEventListener("sessiongranted",()=>{n.xrSessionIsGranted=!0})}}};Dr.xrSessionIsGranted=!1;Dr.registerSessionGrantedListener();var Ur=class n extends Ee{constructor(){let e=n.SkyShader,t=new Nt({name:e.name,uniforms:gi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:qt,depthWrite:!1});super(new Vt(1,1,1),t),this.isSky=!0}};Ur.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new w},up:{value:new w(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Dl=class extends is{constructor(e=null){super();let t=new Vt;t.deleteAttribute("uv");let i=new at({side:qt}),s=new at,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new Al(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Ee(t,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Ee(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Ee(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new Ee(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new Ee(t,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new Ee(t,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new Ee(t,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let x=new Ee(t,Nr(50));x.position.set(-16.116,14.37,8.208),x.scale.set(.1,2.428,2.739),this.add(x);let g=new Ee(t,Nr(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let p=new Ee(t,Nr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Ee(t,Nr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new Ee(t,Nr(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let v=new Ee(t,Nr(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Nr(n){let e=new Sn;return e.color.setScalar(n),e}var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},lM=new Rr(-1,1,1,-1,0,1),gu=class extends gt{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}},cM=new gu,os=class{constructor(e){this._mesh=new Ee(cM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Fr=class extends Un{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gi.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new os(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ul={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Xa=class extends Un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Nl=class extends Un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Fl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new oe);this._width=i.width,this._height=i.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fr(Ul),this.copyPass.material.blending=ci,this.clock=new Rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Xa!==void 0&&(o instanceof Xa?i=!0:o instanceof Nl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ol=class extends Un{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new De}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var up={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Or=class n extends Un{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new oe(e.x,e.y):new oe(256,256),this.clearColor=new De(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,o,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new tn(r,o,{type:In});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new tn(r,o,{type:In});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=up;this.highPassUniforms=gi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new oe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ul;this.copyUniforms=gi.clone(h.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Fs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new De,this.oldClearAlpha=1,this.basic=new Sn,this.fsQuad=new os(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new oe(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Nt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new oe(.5,.5)},direction:{value:new oe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Or.BlurDirectionX=new oe(1,0);Or.BlurDirectionY=new oe(0,1);var fp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Bl=class extends Un{constructor(){super();let e=fp;this.uniforms=gi.clone(e.uniforms),this.material=new El({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===iu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===su?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ru&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function xu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new gt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);let x=dp(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function dp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<n.length;++c)o.set(n[c].array,a),a+=n[c].array.length;let l=new Jt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var K=n=>document.querySelector(n),bt=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),_t=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},Gt=(n,e,t)=>Math.max(e,Math.min(t,n)),vt=(n,e)=>n+Math.random()*(e-n),gn=(n,e,t)=>n+(e-n)*t,mn=n=>(n=Gt(n,0,1),n*n*(3-2*n)),Jr=()=>performance.now()/1e3,Xn=(n,e=2)=>Number(n).toFixed(e).replace(".",","),Rn=[{nom:"Max \xAB l\u2019\xC9clair \xBB",sexe:"h",taille:1.86,carrure:1.08,peau:"#c68642",cheveux:"#1b1b1b",coupe:"court",maillot:"#e53935",short:"#1a237e",V:10,F:6,S:6,E:5,T:6,perso:"Sprinteur explosif et un peu frimeur. Imbattable sur 100 m."},{nom:"L\xE9a \xAB la Fus\xE9e \xBB",sexe:"f",taille:1.7,carrure:.86,peau:"#f1c27d",cheveux:"#e0a526",coupe:"queue",maillot:"#ff7043",short:"#263238",V:9,F:3,S:7,E:8,T:7,perso:"Mince et vive, elle ne l\xE2che rien dans le dernier virage du 400 m."},{nom:"Bruno \xAB le Costaud \xBB",sexe:"h",taille:1.9,carrure:1.42,peau:"#e0ac69",cheveux:"#5d4037",coupe:"rase",maillot:"#2e7d32",short:"#111111",V:4,F:10,S:3,E:5,T:7,perso:"Une montagne de muscles, calme et puissant. Le roi des lancers."},{nom:"In\xE8s \xAB la Girafe \xBB",sexe:"f",taille:1.94,carrure:.9,peau:"#8d5524",cheveux:"#141414",coupe:"chignon",maillot:"#8e24aa",short:"#f5f5f5",V:7,F:4,S:10,E:6,T:7,perso:"Tr\xE8s grande et l\xE9g\xE8re, elle survole la barre du saut en hauteur."},{nom:"Tom \xAB la Perche \xBB",sexe:"h",taille:1.91,carrure:.9,peau:"#ffdbac",cheveux:"#c0392b",coupe:"court",maillot:"#0288d1",short:"#0d47a1",V:7,F:5,S:8,E:6,T:10,perso:"Grand, mince et perfectionniste : la technique avant tout."},{nom:"Nadia \xAB Marathon \xBB",sexe:"f",taille:1.65,carrure:.8,peau:"#c68642",cheveux:"#3e2723",coupe:"queue",maillot:"#fdd835",short:"#1b5e20",V:6,F:3,S:5,E:10,T:8,perso:"Infatigable, elle g\xE8re sa course comme une horloge suisse."},{nom:"Gus \xAB le Petit Malin \xBB",sexe:"h",taille:1.62,carrure:.95,peau:"#f1c27d",cheveux:"#212121",coupe:"herisse",maillot:"#00897b",short:"#004d40",V:8,F:4,S:6,E:7,T:9,perso:"Petit mais rus\xE9 : il a toujours le bon timing."},{nom:"Olga \xAB la Lanceuse \xBB",sexe:"f",taille:1.81,carrure:1.32,peau:"#ffe0bd",cheveux:"#f2f2f2",coupe:"tresse",maillot:"#1565c0",short:"#b71c1c",V:5,F:9,S:5,E:6,T:7,perso:"La force tranquille venue du froid. Le disque est son meilleur ami."},{nom:"Sam \xAB l\u2019\xC9quilibr\xE9 \xBB",sexe:"h",taille:1.81,carrure:1.1,peau:"#8d5524",cheveux:"#111111",coupe:"afro",maillot:"#f4511e",short:"#3e2723",V:7,F:7,S:7,E:7,T:7,perso:"Bon partout, excellent nulle part : le d\xE9cathlonien parfait."},{nom:"Jade \xAB Ninja \xBB",sexe:"f",taille:1.68,carrure:.92,peau:"#f3d2b3",cheveux:"#101010",coupe:"carre",maillot:"#212121",short:"#c62828",V:8,F:5,S:8,E:6,T:8,perso:"Souple et silencieuse, elle bondit comme un ressort."},{nom:"Hugo \xAB Grand Gaillard \xBB",sexe:"h",taille:2.01,carrure:1.25,peau:"#ffe0bd",cheveux:"#8d6e63",coupe:"court",maillot:"#5e35b1",short:"#212121",V:6,F:8,S:7,E:5,T:5,perso:"Deux m\xE8tres de bonne humeur. Un peu pataud mais costaud."},{nom:"Papy \xAB Turbo \xBB",sexe:"h",taille:1.72,carrure:1.05,peau:"#ffdbac",cheveux:"#e0e0e0",coupe:"chauve",maillot:"#6d4c41",short:"#795548",V:5,F:6,S:5,E:6,T:10,perso:"70 ans, moustache et malice : l\u2019exp\xE9rience compense tout !"}],hM=n=>n.nom.replace(/\s*«.*$/,""),Tt={100:{nom:"100 m",ic:"\u26A1",kind:"run",dist:100,unit:" s",lower:!0,pts:[25.4347,18,1.81,"t"]},longueur:{nom:"Saut en longueur",ic:"\u{1F998}",kind:"runup",sub:"lj",unit:" m",pts:[.14354,220,1.4,"cm"]},poids:{nom:"Lancer du poids",ic:"\u26AB",kind:"spin",sub:"shot",unit:" m",pts:[51.39,1.5,1.05,"m"]},hauteur:{nom:"Saut en hauteur",ic:"\u{1F4CF}",kind:"height",sub:"hj",unit:" m",pts:[.8465,75,1.42,"cm"]},400:{nom:"400 m",ic:"\u{1F3DF}\uFE0F",kind:"run",dist:400,unit:" s",lower:!0,pts:[1.53775,82,1.81,"t"]},"110h":{nom:"110 m haies",ic:"\u{1F6A7}",kind:"run",dist:110,haies:!0,unit:" s",lower:!0,pts:[5.74352,28.5,1.92,"t"]},disque:{nom:"Lancer du disque",ic:"\u{1F94F}",kind:"spin",sub:"discus",unit:" m",pts:[12.91,4,1.1,"m"]},perche:{nom:"Saut \xE0 la perche",ic:"\u{1F38B}",kind:"height",sub:"pv",unit:" m",pts:[.2797,100,1.35,"cm"]},javelot:{nom:"Lancer du javelot",ic:"\u{1F5E1}\uFE0F",kind:"runup",sub:"jav",unit:" m",pts:[10.14,7,1.08,"m"]},triple:{nom:"Triple saut",ic:"\u{1F463}",kind:"runup",sub:"tj",unit:" m",pts:[.0552,500,1.4,"cm"]}},Hi=["100","longueur","poids","hauteur","400","110h","disque","perche","javelot","triple"];function uM(n,e){if(e==null||!(e>0))return 0;let[t,i,s,r]=Tt[n].pts,o=r==="t"?i-e:r==="cm"?e*100-i:e-i;return o>0?Math.floor(t*Math.pow(o,s)):0}function yi(n,e){return n==="deca"?e==null?"\u2014":Math.round(e).toLocaleString("fr-FR")+" pts":e==null?"\u2014":e>0?Xn(e)+Tt[n].unit:n&&Tt[n].lower?"Abandon":"Aucune marque"}var ds=n=>n==="deca"?"D\xE9cathlon":Tt[n].nom;var ps=window.HighScore||null,eo={},$r="load";ps&&ps.init({jeu:"athletisme",titre:"Athl\xE9tisme",page:"athletisme/",mode:"100 m",unite:" s",plusGrandEstMieux:!1,decimales:2,position:"aucun"});async function Bp(){if(!ps){$r="off",nc();return}try{let n=await ps.tousLesRecords();eo={},(n||[]).filter(e=>e&&e.jeu==="athletisme").forEach(e=>eo[e.mode||""]=e),$r="ok"}catch{$r="err"}nc()}function rc(n){let e=eo[ds(n)];return e&&e.scores&&e.scores[0]||null}var vu=Promise.resolve();function zp(n,e,t){return vu=vu.then(async()=>{if(!ps||!(e>0))return;let i=n==="deca";try{await ps.regler({mode:ds(n),unite:i?" pts":Tt[n].unit,plusGrandEstMieux:i?!0:!Tt[n].lower,decimales:i?0:2});let s=await ps.envoyer(Yn,i?Math.round(e):+e.toFixed(2),ds(n),t);eo[ds(n)]={jeu:"athletisme",mode:ds(n),scores:ps.top5()},nc(),am(),s===1?Pp(!0,n,e):s>1&&Pp(!1,n,e,s)}catch(s){console.warn(s)}}),vu}var ft=null,qa,wn,Vi,Kl,Gs=null,Xs=_t("ath_music")!=="0",Gr=_t("ath_sound")!=="0";function vn(){if(ft){ft.state==="suspended"&&ft.resume();return}try{ft=new(window.AudioContext||window.webkitAudioContext)}catch{return}qa=ft.createGain(),qa.gain.value=.9,qa.connect(ft.destination),wn=ft.createGain(),wn.gain.value=Xs?.2:0,wn.connect(qa),Vi=ft.createGain(),Vi.gain.value=Gr?.9:0,Vi.connect(qa),Kl=ft.createBuffer(1,ft.sampleRate*2,ft.sampleRate);let n=Kl.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;fM(),Gi&&bi(Gi,!0)}var jt=()=>ft?ft.currentTime:0;function En(n,e,t={}){if(!ft)return null;let{type:i="bandpass",f:s=1e3,q:r=1,g:o=.5,a=.002,out:l=Vi}=t,c=ft.createBufferSource();c.buffer=Kl,c.loop=!0;let h=ft.createBiquadFilter();h.type=i,h.frequency.value=s,h.Q.value=r;let u=ft.createGain();return u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(o,n+a),u.gain.exponentialRampToValueAtTime(8e-4,n+e),c.connect(h),h.connect(u),u.connect(l),c.start(n,Math.random()*1.5),c.stop(n+e+.05),h}function Kt(n,e,t,i={}){if(!ft)return;let{type:s="sine",g:r=.3,a:o=.005,out:a=Vi,f2:l=null}=i,c=ft.createOscillator();c.type=s,c.frequency.setValueAtTime(e,n),l&&c.frequency.exponentialRampToValueAtTime(l,n+t);let h=ft.createGain();h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(r,n+o),h.gain.exponentialRampToValueAtTime(8e-4,n+t),c.connect(h),h.connect(a),c.start(n),c.stop(n+t+.05)}var Ze={gun(){let n=jt();En(n,.35,{type:"highpass",f:900,g:1}),En(n,.7,{type:"lowpass",f:320,g:.9}),Kt(n,130,.3,{g:.6,f2:40})},beep(n=880,e=.16){Kt(jt(),n,e,{type:"square",g:.1})},step(){En(jt(),.06,{f:2400,q:.8,g:.1})},whoosh(){let n=jt(),e=En(n,.55,{f:350,q:1.5,g:.35,a:.12});e&&e.frequency.exponentialRampToValueAtTime(2600,n+.5)},thud(){let n=jt();En(n,.35,{type:"lowpass",f:500,g:.8}),Kt(n,95,.3,{g:.45,f2:45})},sand(){En(jt(),.6,{type:"lowpass",f:1400,g:.7,a:.01})},mat(){let n=jt();En(n,.4,{type:"lowpass",f:260,g:.9}),Kt(n,70,.3,{g:.4,f2:40})},clang(){let n=jt();[523,1250,2010,2890].forEach((e,t)=>Kt(n+t*.02,e,1.2-t*.2,{type:"triangle",g:.16})),En(n,.15,{f:3200,g:.3}),Kt(n+.35,300,.4,{type:"triangle",g:.12})},knock(){let n=jt();Kt(n,190,.16,{type:"square",g:.22,f2:90}),En(n,.14,{f:900,g:.45})},buzz(){Kt(jt(),110,.55,{type:"sawtooth",g:.22}),Kt(jt(),116,.55,{type:"sawtooth",g:.18})},whistle(){Kt(jt(),2300,.4,{g:.14})},ok(){let n=jt();Kt(n,660,.12,{type:"square",g:.08}),Kt(n+.1,990,.2,{type:"square",g:.08})},clap(n=3,e=45,t=.28){if(!ft)return;let i=jt(),s=Math.floor(n*e);for(let r=0;r<s;r++){let o=Math.random(),a=i+o*n,l=o<.6?1:1-(o-.6)/.4;En(a,.04+Math.random()*.05,{f:800+Math.random()*2200,q:1.3,g:t*l*(.45+Math.random()*.55),a:.001})}En(i,n,{type:"lowpass",f:900,g:t*.5,a:.25})},cheer(n=2.6,e=.4){if(!ft)return;let t=jt(),i=En(t,n,{f:650,q:.8,g:e,a:.35});i&&(i.frequency.setValueAtTime(500,t),i.frequency.linearRampToValueAtTime(900,t+n*.4))},fanfare(){if(!ft)return;let n=jt();[[0,523],[.14,659],[.28,784],[.42,1047],[.7,784],[.84,1047]].forEach(([e,t])=>{Kt(n+e,t,.45,{type:"sawtooth",g:.08,out:Vi}),Kt(n+e,t*1.004,.45,{type:"square",g:.035})}),[1047,1319,1568].forEach(e=>Kt(n+1,e,1.4,{type:"sawtooth",g:.07}))}};function fM(){if(!ft||Gs)return;let n=ft.createBufferSource();n.buffer=Kl,n.loop=!0;let e=ft.createBiquadFilter();e.type="bandpass",e.frequency.value=520,e.Q.value=.6,Gs=ft.createGain(),Gs.gain.value=.05,n.connect(e),e.connect(Gs),Gs.connect(Vi),n.start()}function ac(n){Gs&&Gs.gain.setTargetAtTime(n,jt(),.35)}var dM={menu:{bpm:124,chords:[[48,52,55],[45,48,52],[41,45,48],[43,47,50]],mel:[72,0,76,79,81,0,79,76,72,0,76,0,74,72,69,0,69,0,72,77,76,0,74,72,71,0,74,0,79,0,0,0]},event:{bpm:138,chords:[[45,48,52],[41,45,48],[43,47,50],[40,44,47]],mel:[69,0,0,72,0,0,76,0,77,0,76,0,72,0,74,0,65,0,0,69,0,0,72,0,71,0,72,0,74,0,76,0]},podium:{bpm:100,chords:[[48,52,55],[53,57,60],[43,47,50],[48,52,55]],mel:[72,0,72,74,76,0,72,0,77,0,76,74,72,0,0,0,74,0,74,76,77,0,74,0,72,0,79,0,84,0,0,0]}},Gi=null,Hr=null,wu=0,Gl=0,zl=n=>440*Math.pow(2,(n-69)/12);function bi(n,e){Gi===n&&Hr&&!e||(Gi=n,Hr&&(clearInterval(Hr),Hr=null),ft&&(wu=0,Gl=ft.currentTime+.1,Hr=setInterval(pM,50),wn&&wn.gain.setTargetAtTime(Xs?n==="event"?.11:.2:0,jt(),.3)))}function pM(){let n=dM[Gi];if(!n||!ft)return;let e=60/n.bpm/2;for(;Gl<ft.currentTime+.25;){let t=wu%32,i=n.chords[Math.floor(t/8)],s=Gl;t%2===0&&Kt(s,zl(i[0]-12+(t%4===2?12:0)),e*1.6,{type:"triangle",g:.34,out:wn}),t%4===2&&i.forEach(o=>Kt(s,zl(o+12),e*.9,{type:"square",g:.03,out:wn}));let r=n.mel[t];r&&(Kt(s,zl(r),e*1.7,{type:"square",g:.06,out:wn}),Kt(s,zl(r+12),e*1.2,{g:.03,out:wn})),t%4===0&&Kt(s,150,.18,{g:.55,f2:45,out:wn}),t%8===4&&En(s,.14,{f:1800,q:.7,g:.3,out:wn}),En(s,.03,{type:"highpass",f:7e3,g:.1,out:wn}),Gl+=e,wu++}}var $s=new URLSearchParams(location.search).get("app")||"",Hp=!!window.ATH_PC||$s==="win",mM=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),Zs={basse:{pr:1,sh:0,bloom:!1,crowd:.18,screen:!1,outline:!1,label:"L\xE9g\xE8re"},moyenne:{pr:1.5,sh:1024,bloom:!0,crowd:.4,screen:!0,outline:!1,label:"Moyenne"},haute:{pr:2,sh:2048,bloom:!0,crowd:.75,screen:!0,outline:!1,label:"Haute"},ultra:{pr:2,sh:4096,bloom:!0,crowd:1,screen:!0,outline:!1,label:"Ultra"}},oc={jour:{label:"\u2600\uFE0F Jour",el:50,az:150,exp:.62,sun:3.6,sunC:16773590,hemi:.45,bloom:.22,fog:12576511,flood:0,top:2779864,hor:12180211,bot:10469260,sky:16774080,clouds:16777215},soir:{label:"\u{1F307} Coucher de soleil",el:7,az:245,exp:.6,sun:3,sunC:16754784,hemi:.35,bloom:.45,fog:16167818,flood:.5,top:3882906,hor:16752746,bot:9071226,sky:16760944,clouds:16761e3},nuit:{label:"\u{1F319} Nuit (projecteurs)",el:-10,az:200,exp:.9,sun:2.6,sunC:15660287,hemi:.25,bloom:.5,fog:792112,flood:1,top:198684,hor:1452122,bot:659488,sky:14674175,clouds:2766176}},vs=_t("athhd_q");Zs[vs]||(vs=Hp?"ultra":$s==="quest"||$s==="android"||mM?"moyenne":"haute");var Nn=_t("athhd_amb");oc[Nn]||(Nn="jour");var Ve=new Sa({antialias:!0,powerPreference:"high-performance"});Ve.setPixelRatio(Math.min(devicePixelRatio,Zs[vs].pr));Ve.setSize(innerWidth,innerHeight);Ve.outputColorSpace=wt;Ve.toneMapping=Wa;Ve.toneMappingExposure=.95;Ve.shadowMap.enabled=!0;Ve.shadowMap.type=tu;Ve.xr.enabled=!0;document.body.prepend(Ve.domElement);var Le=new is;Le.fog=new fl(13164528,220,900);var ri=new cn(55,innerWidth/innerHeight,.1,6e3),qs=new Zt;qs.add(ri);Le.add(qs);var Wl=new Va(14675967,4020782,.55);Le.add(Wl);var Yt=new Ga(16774112,3);Yt.castShadow=!0;Yt.shadow.camera.left=-34;Yt.shadow.camera.right=34;Yt.shadow.camera.top=34;Yt.shadow.camera.bottom=-34;Yt.shadow.camera.near=1;Yt.shadow.camera.far=420;Yt.shadow.bias=-4e-4;Yt.shadow.normalBias=.02;Le.add(Yt);Le.add(Yt.target);var vi=new w(0,1,0),gM=new tn(innerWidth,innerHeight,{type:In,samples:4}),_s=new Fl(Ve,gM);_s.addPass(new Ol(Le,ri));var kp=new Or(new oe(innerWidth,innerHeight),.2,.55,.92);_s.addPass(kp);_s.addPass(new Bl);var xM=new Fr({uniforms:{tDiffuse:{value:null},sat:{value:1.08},con:{value:1.04},vig:{value:.22}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;uniform float sat,con,vig;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(l),c.rgb,sat);c.rgb=(c.rgb-.5)*con+.5;float d=distance(vUv,vec2(.5));c.rgb*=1.-vig*smoothstep(.42,.9,d);gl_FragColor=c;}"});_s.addPass(xM);addEventListener("resize",()=>{ri.aspect=innerWidth/innerHeight,ri.updateProjectionMatrix(),Ve.setSize(innerWidth,innerHeight),_s.setSize(innerWidth,innerHeight)});var Lt=(n,e={})=>new at(Object.assign({color:n,roughness:.75,metalness:0},e)),vM=(()=>{let n=new Aa(new Uint8Array([105,175,235,255]),4,1,ou);return n.minFilter=n.magFilter=Qt,n.needsUpdate=!0,n})(),_i=(n,e={})=>{let t=new at(Object.assign({color:n,roughness:.45,metalness:0},e));return e.side&&(t.side=e.side),t},Vp=new Sn({color:2233395,side:qt});Vp.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=normalize(normal)*.011;`)};var Gp=[];function pp(n){n.traverse(e=>{if(e.isMesh&&!e.userData.noOut&&!e.userData.isOut&&e.geometry.attributes.position.count>24){let t=new Ee(e.geometry,Vp);t.userData.isOut=!0,t.visible=Zs[vs].outline,e.add(t),Gp.push(t)}})}function Tn(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new rs(s);return r.colorSpace=wt,i&&(r.wrapS=r.wrapT=ui,r.repeat.set(i[0],i[1])),r.anisotropy=Ve.capabilities.getMaxAnisotropy(),r}function Qr(n,e,t=2,i=[1,1]){let s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d");e(r,n);let o=r.getImageData(0,0,n,n).data,a=document.createElement("canvas");a.width=a.height=n;let l=a.getContext("2d"),c=l.createImageData(n,n),h=(f,x)=>{f=(f+n)%n,x=(x+n)%n;let g=(x*n+f)*4;return(o[g]+o[g+1]+o[g+2])/765};for(let f=0;f<n;f++)for(let x=0;x<n;x++){let g=(h(x+1,f)-h(x-1,f))*t,p=(h(x,f+1)-h(x,f-1))*t,m=Math.hypot(g,p,1),_=(f*n+x)*4;c.data[_]=(-g/m*.5+.5)*255,c.data[_+1]=(p/m*.5+.5)*255,c.data[_+2]=(1/m*.5+.5)*255,c.data[_+3]=255}l.putImageData(c,0,0);let u=new rs(s),d=new rs(a);return u.colorSpace=wt,[u,d].forEach(f=>{f.wrapS=f.wrapT=ui,f.repeat.set(i[0],i[1]),f.anisotropy=Ve.capabilities.getMaxAnisotropy()}),{map:u,normalMap:d}}function Nu(n,e,t,i,s,r=1){n.fillStyle=t,n.fillRect(0,0,e,e);for(let o=0;o<i;o++){let a=(Math.random()-.5)*s;n.fillStyle=a>0?`rgba(255,255,255,${a})`:`rgba(0,0,0,${-a})`,n.fillRect(Math.random()*e,Math.random()*e,r,r)}}var mp=Qr(256,(n,e)=>Nu(n,e,"#c64a2e",3e4,.26,1.2),2.5,[1,6]),Ya=Qr(512,(n,e)=>{n.fillStyle="#3d8f2e",n.fillRect(0,0,e,e),n.fillStyle="#47a136";for(let t=0;t<4;t+=2)n.fillRect(t*e/4,0,e/4,e);for(let t=0;t<6e4;t++){let i=Math.random();n.fillStyle=i<.5?"rgba(20,90,15,.16)":"rgba(200,255,140,.14)",n.fillRect(Math.random()*e,Math.random()*e,1,2.5)}},2,[.05,.05]),gp=Qr(256,(n,e)=>{Nu(n,e,"#e3c98a",3e4,.35,1.2),n.strokeStyle="rgba(120,90,40,.18)";for(let t=0;t<e;t+=9){n.beginPath(),n.moveTo(0,t);for(let i=0;i<=e;i+=16)n.lineTo(i,t+Math.sin(i*.2)*1.5);n.stroke()}},4,[3,1]),xp=Qr(256,(n,e)=>Nu(n,e,"#9da3a8",2e4,.25,1.5),2,[1,1]),Br=new at({color:16777215,map:mp.map,normalMap:mp.normalMap,roughness:.92,side:Xt}),Ys=Lt(16119285,{roughness:.6,side:Xt}),_M=new at({color:16777215,map:gp.map,normalMap:gp.normalMap,roughness:1}),vp=Lt(3107839,{roughness:.6}),ti=Lt(11120824,{roughness:.35,metalness:.6}),kr=Lt(2303790,{roughness:.6}),ls=new at({color:16777215,map:xp.map,normalMap:xp.normalMap,roughness:.95,side:Xt}),qe=84.39,ut=(400-2*qe)/(2*Math.PI),Wr=1.22,Au=8,lt=Au*Wr,Xr=n=>.61+n*Wr;function Pt(n){n=(n%400+400)%400;let e=Math.PI*ut;if(n<e){let t=n/ut;return{x:qe/2+ut*Math.sin(t),z:-ut+ut*Math.cos(t),tx:Math.cos(t),tz:-Math.sin(t),nx:Math.sin(t),nz:Math.cos(t)}}if(n-=e,n<qe)return{x:qe/2-n,z:-2*ut,tx:-1,tz:0,nx:0,nz:-1};if(n-=qe,n<e){let t=n/ut;return{x:-qe/2-ut*Math.sin(t),z:-ut-ut*Math.cos(t),tx:-Math.cos(t),tz:Math.sin(t),nx:-Math.sin(t),nz:-Math.cos(t)}}return n-=e,{x:-qe/2+n,z:0,tx:1,tz:0,nx:0,nz:1}}var $a=n=>({x:n,z:0,tx:1,tz:0,nx:0,nz:1});function Ft(n,e,t,i,s,r,o,a=0,l=a,c=1,h=Le){let u=[],d=[],f=[];for(let p=0;p<=r;p++){let m=e+(t-e)*p/r,_=n(m);if(u.push(_.x+_.nx*i,a,_.z+_.nz*i,_.x+_.nx*s,l,_.z+_.nz*s),d.push(p/r*c,0,p/r*c,1),p<r){let v=p*2;f.push(v,v+1,v+2,v+1,v+3,v+2)}}let x=new gt;x.setAttribute("position",new ze(u,3)),x.setAttribute("uv",new ze(d,2)),x.setIndex(f),x.computeVertexNormals();let g=new Ee(x,o);return g.receiveShadow=!0,h.add(g),g}function Ot(n,e,t,i,s,r,o,a=Le){let l=new Ee(new Vt(n,e,t),i);return l.position.set(s,r,o),l.castShadow=l.receiveShadow=!0,a.add(l),l}function Oi(n,e,t,i,s,r,o=Le,a=12){let l=new Ee(new Mn(n,n,e,a),t);return l.position.set(i,s,r),l.castShadow=l.receiveShadow=!0,o.add(l),l}var Gn=-2*ut-lt-3.2,si=-2*ut-lt-9.5,ki=-ut,Mi=-57.5,qn=-55,rt={x:-25,z:-16},Fu=11,Ql=0,us=12,Za=25,Bt=20,zi=-36,Wp=[],Ka=null,Qa=null,fs=null,hs=null,Ja=null,to=null,Ru=null,Xl=null,yM=null,Cu=[],_u=new cn(28,16/9,.5,1500),ms={cheer:0,base:.08};(function(){let e=new Ee(new hn(1400,1400),new at({color:9083552,map:Ya.map,roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-.06,e.receiveShadow=!0,Le.add(e);let t=new Da;t.moveTo(-qe/2,0),t.lineTo(qe/2,0),t.absarc(qe/2,ut,ut,-Math.PI/2,Math.PI/2,!1),t.lineTo(-qe/2,2*ut),t.absarc(-qe/2,ut,ut,Math.PI/2,Math.PI*1.5,!1);let i=new Ee(new bl(t,64),new at({color:16777215,map:Ya.map,normalMap:Ya.normalMap,roughness:.95}));i.rotation.x=-Math.PI/2,i.position.y=.004,i.receiveShadow=!0,Le.add(i),Ft(Pt,0,400,-.3,lt+.8,320,Br,.01,.01,200),Ft($a,-qe/2-32,-qe/2+.5,-.3,lt+.8,6,Br,.014,.014,16),Ft(Pt,0,400,lt+.8,lt+15,320,new at({color:12108976,map:Ya.map,normalMap:Ya.normalMap,roughness:.95}),.006,.006,40);let s=Lt(16777215,{roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(let F=0;F<=Au;F++)Ft(Pt,0,400,F*Wr-.025,F*Wr+.025,320,s,.02),Ft($a,-qe/2-32,-qe/2,F*Wr-.025,F*Wr+.025,2,s,.024);Ft(Pt,0,400,-.42,-.3,320,ti,.08),Ft(Pt,0,400,-.42,-.42,320,ti,0,.08),Ft(Pt,0,400,-.3,-.3,320,ti,0,.08);let r=Tn(64,512,(F,ne,j)=>{F.fillStyle="#fff",F.fillRect(0,0,ne,j),F.fillStyle="#111";for(let ie=0;ie<j;ie+=16)for(let L=0;L<ne;L+=16)(L+ie)/16%2&&F.fillRect(L,ie,16,16)}),o=new Ee(new hn(.5,lt),new at({map:r,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));o.rotation.x=-Math.PI/2,o.position.set(qe/2+.25,.025,lt/2),o.receiveShadow=!0,Le.add(o),Ot(.08,.01,lt,s,qe/2-100,.025,lt/2).castShadow=!1,Ot(.08,.01,lt,Lt(16766464),qe/2-110,.025,lt/2).castShadow=!1;for(let F=0;F<Au;F++){let ne=Tn(128,128,L=>{L.fillStyle="#fff",L.font="bold 100px Arial",L.textAlign="center",L.textBaseline="middle",L.fillText(F+1,64,70)}),j=new Ee(new hn(.9,.9),new at({map:ne,transparent:!0,roughness:.6}));j.rotation.set(-Math.PI/2,0,Math.PI/2),j.position.set(qe/2+1.4,.03,Xr(F)),Le.add(j);let ie=j.clone();ie.position.x=qe/2-100-1.2,ie.rotation.z=-Math.PI/2,Le.add(ie)}Oi(.06,4,ti,qe/2+.2,2,lt+1.6),Ot(.35,.35,.35,kr,qe/2+.2,4.1,lt+1.6),Qa=Tn(512,128,()=>{});let a=new Ee(new hn(4,1),new Sn({map:Qa,toneMapped:!1}));a.position.set(qe/2+6,2.4,-3.2),a.rotation.y=-.35,Le.add(a),Ot(4.2,1.2,.2,kr,qe/2+6.05,2.4,-3.3).rotation.y=-.35,Oi(.08,1.8,ti,qe/2+6,.9,-3.4);let l=Tn(256,64,(F,ne,j)=>{F.fillStyle="#5a616b",F.fillRect(0,0,ne,j);for(let ie=0;ie<ne;ie+=16)F.fillStyle=["#ff4757","#ffa502","#ffd32a","#2ed573","#1e90ff","#a55eea","#ff6b81"][Math.floor(ie/16)%7],F.fillRect(ie+2,8,12,40),F.fillStyle="rgba(0,0,0,.25)",F.fillRect(ie+2,40,12,8)},[1,1]);l.wrapS=ui;let c=new at({map:l,roughness:.6,side:Xt}),h=[],u=(F,ne,j,ie,L)=>{for(let it=0;it<j;it++){let ce=F+it*ie,Ne=ne+it*L;Ft(Pt,0,400,ce,ce+ie,200,c,Ne+L,Ne+L,(400+2*Math.PI*ce)/1.2),Ft(Pt,0,400,ce,ce,200,ls,Ne,Ne+L,40),h.push([ce+ie*.45,Ne+L])}};u(lt+17,.9,18,.85,.48);let d=lt+17+18*.85;Ft(Pt,0,400,d,d+3.5,200,ls,.9+18*.48,.9+18*.48,60);let f=Tn(256,64,(F,ne,j)=>{F.fillStyle="#1c2430",F.fillRect(0,0,ne,j);for(let ie=4;ie<ne;ie+=32){let L=F.createLinearGradient(0,8,0,56);L.addColorStop(0,"#ffe9b8"),L.addColorStop(1,"#c98a3c"),F.fillStyle=L,F.fillRect(ie,10,26,44),F.fillStyle="rgba(255,255,255,.35)",F.fillRect(ie+2,12,8,40)}},[1,1]);f.wrapS=ui,Ft(Pt,0,400,d+3.5,d+3.5,200,new at({map:f,emissive:16777215,emissiveMap:f,emissiveIntensity:.25,roughness:.15,metalness:.3,side:Xt}),.9+18*.48,.9+18*.48+3.2,90),u(d+3.5,.9+18*.48+3.2,16,.85,.56);let x=d+3.5+16*.85,g=.9+18*.48+3.2+16*.56;for(let F=6;F<400;F+=22)Ft(Pt,F,F+1.3,lt+17,d,1,ls,1,.9+18*.48+.02,1),Ft(Pt,F,F+1.3,d+3.5,x,1,ls,.9+18*.48+3.3,g+.05,1);Ft(Pt,0,400,x,x,200,ls,0,g+2.5,60),Ft(Pt,0,400,lt+16.2,lt+16.2,200,ls,0,1.38,60),fs=Tn(1024,64,(F,ne,j)=>{let ie=[["ATHL\xC9TISME","#ffd600","#0d47a1"],["D\xC9CATHLON","#fff","#c62828"],["NEW WORLD RECORD","#111","#ffd600"],["ALLEZ !","#fff","#2e7d32"],["10 \xC9PREUVES","#fff","#6a1b9a"],["RECORD !","#ffd600","#111"]],L=0;ie.forEach(([it,ce,Ne])=>{let H=ne/ie.length;F.fillStyle=Ne,F.fillRect(L,0,H,j),F.fillStyle=ce,F.font="bold 34px Impact,Arial",F.textAlign="center",F.fillText(it,L+H/2,45),L+=H})},[1,1]),fs.wrapS=ui,fs.repeat.set(-1,1),Ft(Pt,0,400,lt+15,lt+15,240,new at({map:fs,emissive:16777215,emissiveMap:fs,emissiveIntensity:.55,roughness:.4,side:Xt}),.05,1.05,46),Ft(Pt,0,400,lt+15,lt+15.15,240,kr,1.05,1.05);let p=Lt(16054011,{roughness:.6,metalness:.05,side:Xt,emissive:8028822,emissiveIntensity:.55}),m=Math.PI*ut;[[m-6,m+qe+6],[2*m+qe-6,406]].forEach(([F,ne])=>{Ft(Pt,F,ne,lt+30,x+1,40,p,g+7,g+4),Ft(Pt,F,ne,lt+30,lt+30,40,p,g+6.2,g+7);for(let j=F+4;j<ne-2;j+=12){let ie=Pt(j),L=ie.x+ie.nx*(x+.5),it=ie.z+ie.nz*(x+.5);Oi(.35,g+4.5,ti,L,(g+4.5)/2,it)}for(let j=F+3;j<ne-2;j+=7){let ie=Pt(j),L=new Ee(new Vt(2.4,.3,1.1),new at({color:2236962,emissive:16774880,emissiveIntensity:0}));L.position.set(ie.x+ie.nx*(lt+31),g+6.6,ie.z+ie.nz*(lt+31)),L.rotation.y=Math.atan2(ie.tx,ie.tz),Le.add(L),Cu.push(L)}}),[[qe/2+ut+lt+44,-ut+30],[qe/2+ut+lt+44,-ut-30],[-qe/2-ut-lt-44,-ut+30],[-qe/2-ut-lt-44,-ut-30]].forEach(([F,ne])=>{Oi(.7,g+22,ti,F,(g+22)/2,ne);let j=new Ee(new Vt(9,5,.6),new at({color:3355443,emissive:16774880,emissiveIntensity:0}));j.position.set(F,g+23,ne),j.lookAt(0,0,-ut),Le.add(j),Cu.push(j)});let _=new Vt(.42,.62,.3);_.translate(0,.31,0);let v=new Oa(.13,1);v.translate(0,.78,.02);let b=_.attributes.position.count,P=v.attributes.position.count;_.setAttribute("part",new ze(new Float32Array(b).fill(0),1)),v.setAttribute("part",new ze(new Float32Array(P).fill(1),1));let R=xu([_.toNonIndexed(),v.toNonIndexed()]),A=[];h.forEach(([F,ne])=>{let j=400+2*Math.PI*F,ie=Math.floor(j/.62);for(let L=0;L<ie;L++)Math.random()<.18||A.push([L/ie*400+vt(-.08,.08),F,ne])}),A.sort(()=>Math.random()-.5);let D=A.length;Ja=new at({roughness:.8}),Ja.onBeforeCompile=F=>{F.uniforms.uTime={value:0},F.uniforms.uCheer={value:0},Ja.userData.sh=F,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float part;attribute float aPhase;attribute vec3 aSkin;varying float vPart;varying vec3 vSkin;varying float vY;uniform float uTime;uniform float uCheer;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPart=part;vSkin=aSkin;vY=position.y;float jmp=max(0.,sin(uTime*(7.+aPhase*4.)+aPhase*50.));transformed.y+=uCheer*jmp*.32+sin(uTime*1.3+aPhase*30.)*.015;transformed.x+=sin(uTime*.9+aPhase*20.)*.02;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying float vPart;varying vec3 vSkin;varying float vY;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vSkin,step(.5,vPart));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.16),step(vY,.26)*(1.-step(.5,vPart)));diffuseColor.rgb=mix(diffuseColor.rgb,vSkin*.25,step(.86,vY)*step(.5,vPart));`)},hs=new xl(R,Ja,D);let y=new Float32Array(D),S=new Float32Array(D*3),U=[[.95,.78,.62],[.78,.55,.38],[.55,.36,.22],[.98,.86,.74],[.4,.26,.16]],V=[15022389,16635957,2001125,16777215,4431943,16485376,9315498,15483002,2236962,9489145,44225,14172949],Y=new st,C=new fi,B=new De;A.forEach(([F,ne,j],ie)=>{let L=Pt(F);C.setFromAxisAngle(new w(0,1,0),Math.atan2(-L.nx,-L.nz));let it=vt(.9,1.1);Y.compose(new w(L.x+L.nx*ne,j,L.z+L.nz*ne),C,new w(it,it,it)),hs.setMatrixAt(ie,Y),B.setHex(V[Math.random()*V.length|0]),hs.setColorAt(ie,B),y[ie]=Math.random();let ce=U[Math.random()*U.length|0];S.set(ce,ie*3)}),R.setAttribute("aPhase",new ss(y,1)),R.setAttribute("aSkin",new ss(S,3)),hs.frustumCulled=!1,Le.add(hs),hs.userData.max=D;let W=[];for(let F=0;F<500;F++){let[ne,j,ie]=A[Math.random()*D|0],L=Pt(ne);W.push(L.x+L.nx*j,ie+.75,L.z+L.nz*j)}let J=new gt;J.setAttribute("position",new ze(W,3)),J.setAttribute("ph",new ze(Array.from({length:500},()=>Math.random()*100),1)),to=new Bs(J,new Nt({uniforms:{uTime:{value:0},uAmt:{value:.3}},transparent:!0,depthWrite:!1,blending:Fs,vertexShader:"attribute float ph;uniform float uTime;varying float vA;void main(){vA=pow(max(0.,sin(uTime*1.7+ph)),400.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=(7.*vA)*(300./-mv.z)+.0;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uAmt;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,1.,.95)*6.,smoothstep(.5,0.,d)*vA*uAmt);}"})),Le.add(to);let Z=[];for(let F=0;F<1500;F++){let ne=new w().randomDirection();ne.y<.1&&(ne.y=Math.abs(ne.y)+.1),ne.normalize().multiplyScalar(3e3),Z.push(ne.x,ne.y,ne.z)}let $=new gt;$.setAttribute("position",new ze(Z,3)),Ru=new Bs($,new Os({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85})),Le.add(Ru),Xl=new tn(640,360,{samples:2}),Xl.texture.colorSpace=wt,Ka=Tn(1024,448,()=>{}),[[-1,Xl.texture],[1,Ka]].forEach(([F,ne])=>{let j=F*(qe/2+ut+x-2),ie=-ut,L=new Ee(new hn(30,13.5),new Sn({map:ne,toneMapped:!1}));L.position.set(j-F*.4,g+9,ie),L.rotation.y=F<0?Math.PI/2:-Math.PI/2,Le.add(L),F<0&&(yM=L),Ot(1,15,32,kr,j,g+9,ie),Oi(.6,g+4,ti,j+F*.6,(g+4)/2,ie-10),Oi(.6,g+4,ti,j+F*.6,(g+4)/2,ie+10)}),Ft($a,Ql-42,us,-.61,.61,6,Br,.012,.012,27).position.z=Gn;let ee=new Ee(new Vt(Za-us,.1,2.9),_M);ee.position.set((us+Za)/2,.02,Gn),ee.receiveShadow=!0,Le.add(ee),[[-1.5],[1.5]].forEach(([F])=>Ot(Za-us+.3,.12,.12,ls,(us+Za)/2,.04,Gn+F)),[Fu,Ql].forEach(F=>{Ot(.2,.03,1.22,Lt(16777215,{roughness:.5}),F,.03,Gn),Ot(.1,.031,1.22,Lt(9268835),F+.15,.03,Gn)}),Ft($a,Bt-42,Bt,-.61,.61,6,Br,.012,.012,27).position.z=si,Ot(.6,.05,.4,kr,Bt,.02,si);let se=Ot(6,.8,6,vp,Bt+3.5,.4,si);Ot(6.05,.06,6.05,Lt(867471),Bt+3.5,.81,si),Ot(5,.6,6,vp,qn+2.7,.3,Mi),Ot(5.05,.05,6.05,Lt(867471),qn+2.7,.61,Mi);let xe=new Ee(new La(16,64),Br);xe.rotation.x=-Math.PI/2,xe.position.set(qn-6,.008,Mi),xe.receiveShadow=!0,Le.add(xe),Ft($a,zi-32,zi,-2,2,6,Br,.012,.012,20).position.z=ki;let X=new Ee(new Ba(7.9,8,32,1,-.5,1),Ys);X.rotation.x=-Math.PI/2,X.position.set(zi-8,.03,ki),Le.add(X),_p(zi-8,ki,.25,100);for(let F=50;F<=90;F+=10)yp(zi+F,ki,F,(F+8)*Math.tan(.25)+2);let Q=new Ee(new Ba(1.25,1.32,48),Ys);Q.rotation.x=-Math.PI/2,Q.position.set(rt.x,.03,rt.z),Le.add(Q);let ve=new Ee(new La(1.25,48),ls);ve.rotation.x=-Math.PI/2,ve.position.set(rt.x,.02,rt.z),ve.receiveShadow=!0,Le.add(ve);let we=Tn(128,128,(F,ne,j)=>{F.strokeStyle="rgba(30,30,30,.9)",F.lineWidth=3;for(let ie=0;ie<=ne;ie+=16)F.beginPath(),F.moveTo(ie,0),F.lineTo(ie,j),F.stroke(),F.beginPath(),F.moveTo(0,ie),F.lineTo(ne,ie),F.stroke()},[1,1]);we.wrapS=we.wrapT=ui;let Te=[];for(let F=0;F<9;F++){let ne=Math.PI*.33+F*(Math.PI*1.34/8);Te.push([rt.x+Math.cos(ne)*3.5,rt.z+Math.sin(ne)*3.5]),Oi(.06,5.5,ti,Te[F][0],2.75,Te[F][1],Le,8)}for(let F=0;F<8;F++){let[ne,j]=[Te[F],Te[F+1]],ie=Math.hypot(j[0]-ne[0],j[1]-ne[1]),L=we.clone();L.repeat.set(ie*1.5,8),L.needsUpdate=!0;let it=new Ee(new hn(ie,5.4),new at({map:L,transparent:!0,alphaTest:.3,side:Xt,roughness:.9}));it.position.set((ne[0]+j[0])/2,2.75,(ne[1]+j[1])/2),it.rotation.y=-Math.atan2(j[1]-ne[1],j[0]-ne[0]),Le.add(it)}_p(rt.x,rt.z,.305,80);for(let F=20;F<=60;F+=10)yp(rt.x+1.25+F,rt.z,F,(F+1.25)*Math.tan(.305)+2)})();function _p(n,e,t,i){[-t,t].forEach(s=>{let r=Ot(i,.015,.06,Ys,n+Math.cos(s)*i/2,.02,e+Math.sin(s)*i/2);r.rotation.y=-s,r.castShadow=!1})}function yp(n,e,t,i){let s=Tn(128,64,r=>{r.fillStyle="#fff",r.fillRect(0,0,128,64),r.fillStyle="#111",r.font="bold 40px Arial",r.textAlign="center",r.fillText(t,64,46)});(e===ki?[-1,1]:[-1]).forEach(r=>{let o=new Ee(new Vt(1.2,.6,.05),[Ys,Ys,Ys,Ys,new at({map:s,roughness:.6}),new at({map:s,roughness:.6})]);o.position.set(n,.45,e+r*i),o.rotation.y=Math.PI/2*r+Math.PI/2,o.castShadow=!0,Le.add(o)})}function oo(n){if(!Ka)return;let e=Ka.image,t=e.getContext("2d"),i=e.width,s=e.height;t.fillStyle="#04060a",t.fillRect(0,0,i,s),t.fillStyle="#ffb300",t.font="bold 62px Impact,Arial",t.textAlign="center",t.fillText(n[0]||"ATHL\xC9TISME",i/2,74),t.font='bold 42px "Courier New",monospace',t.textAlign="left",n.slice(1,7).forEach((r,o)=>{t.fillStyle=o===0?"#4dd0e1":"#e0f7fa",t.fillText(String(r).slice(0,38),40,140+o*50)}),t.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<s;r+=4)t.fillRect(0,r,i,1.5);for(let r=0;r<i;r+=4)t.fillRect(r,0,1.5,s);Ka.needsUpdate=!0}oo(["ATHL\xC9TISME","Bienvenue au stade !","10 \xE9preuves \xB7 D\xE9cathlon"]);var Mp="";function MM(n){if(!Qa||n===Mp)return;Mp=n;let e=Qa.image,t=e.getContext("2d");t.fillStyle="#050505",t.fillRect(0,0,512,128),t.fillStyle="#ff3d00",t.font='bold 92px "Courier New",monospace',t.textAlign="center",t.fillText(n,256,98),Qa.needsUpdate=!0}var bn=new Zt;Le.add(bn);function lc(){for(;bn.children.length;)bn.remove(bn.children[0])}function Xp(n){let e=new Zt,t=new Ee(new Mn(.03,.03,n,12),_i(16769354));t.rotation.x=Math.PI/2,t.castShadow=!0,e.add(t);for(let i=-2;i<=2;i++){let s=new Ee(new Mn(.032,.032,.3,12),_i(16726843));s.rotation.x=Math.PI/2,s.position.z=i*n/5,e.add(s)}return e}var no=Xp(4);no.position.set(qn,1.6,Mi);Le.add(no);var io=Xp(4.5);io.position.set(Bt+.6,4,si);Le.add(io);[[qn,Mi,2.05,3],[Bt+.6,si,2.3,7]].forEach(([n,e,t,i])=>{[-1,1].forEach(s=>{Ot(.09,i,.09,ti,n,i/2,e+s*t),Ot(.5,.04,.5,kr,n,.02,e+s*t);let r=Tn(32,512,a=>{a.fillStyle="#fff",a.fillRect(0,0,32,512),a.fillStyle="#111";for(let l=0;l<512;l+=16)a.fillRect(0,l,l%64?12:28,2)}),o=new Ee(new hn(.08,i),new at({map:r}));o.position.set(n-.05,i/2,e+s*t),o.rotation.y=-Math.PI/2,Le.add(o)})});function bM(){let n=new Zt,e=new Zt;n.add(e);let t=1,i=1.067,s=_i(2959934),r=Tn(128,16,a=>{for(let l=0;l<8;l++)a.fillStyle=l%2?"#111":"#fff",a.fillRect(l*16,0,16,16)});Ot(.04,i,.04,s,-t/2,i/2,0,e),Ot(.04,i,.04,s,t/2,i/2,0,e),Ot(.05,.04,.7,s,-t/2,.02,-.3,e),Ot(.05,.04,.7,s,t/2,.02,-.3,e);let o=new Ee(new Vt(t+.04,.12,.025),new Tl({map:r,gradientMap:vM}));return o.position.y=i-.06,o.castShadow=!0,e.add(o),{outer:n,inner:e}}function SM(n,e,t){let i=new Zt,s=Lt(10395294,{metalness:.6,roughness:.4}),r=Lt(2503224,{roughness:.8});return Ot(.08,.05,.8,s,0,.025,0,i).rotation.y=0,[[.12,.05],[-.12,-.25]].forEach(([o,a])=>{let l=Ot(.14,.2,.08,r,o,.12,a,i);l.rotation.x=-.8}),i.rotation.y=t,i.position.set(n,0,e),bn.add(i),i}function Ou(n){let e=t=>(t.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),t);if(n==="shot"){let t=e(new Ee(new rn(.1,24,16),_i(16748319)));return pp(t),t}if(n==="discus"){let t=new Zt,i=new Ee(new Mn(.12,.12,.04,32),_i(3113215));i.scale.y=1,t.add(i);let s=new Ee(new za(.11,.012,8,32),Lt(13621468,{metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,t.add(s);let r=new Ee(new Mn(.045,.045,.05,20),_i(16769354));return t.add(r),pp(t),e(t)}if(n==="jav"){let t=new Zt,i=new Ee(new Mn(.013,.016,2.6,10),Lt(15527921,{metalness:.7,roughness:.3}));i.rotation.x=Math.PI/2,t.add(i);let s=new Ee(new Ia(.016,.28,10),Lt(3622735,{metalness:.9,roughness:.2}));s.rotation.x=Math.PI/2,s.position.z=1.44,t.add(s);let r=new Ee(new Mn(.024,.024,.3,10),_i(16726906));return r.rotation.x=Math.PI/2,r.position.z=.1,t.add(r),e(t)}if(n==="pole"){let t=new Zt,i=new Ee(new Mn(.022,.026,4.6,10),_i(8146431));i.position.y=2.3,t.add(i);let s=new Ee(new Mn(.026,.026,.5,10),Lt(1118481));return s.position.y=4.2,t.add(s),e(t)}}function qp(n){let e=new Zt;Oi(.015,.8,Lt(16777215),0,.4,0,e,6);let t=new Ee(new hn(.35,.25),Lt(n,{side:Xt}));return t.position.set(.18,.68,0),t.castShadow=!0,e.add(t),e}var ql=[];function Yp(n,e){let t=e?e==="sand":Math.abs(n.z-Gn)<2&&n.x>us-1,i=t?70:40,s=new gt,r=new Float32Array(i*3),o=[];for(let l=0;l<i;l++)r.set([n.x,.1,n.z],l*3),o.push(new w(vt(-1.5,1.5),vt(1.5,3.5),vt(-1.5,1.5)));s.setAttribute("position",new Jt(r,3));let a=new Bs(s,new Os({color:t?14928266:6000442,size:.06,transparent:!0,opacity:1}));Le.add(a),ql.push({pts:a,vel:o,t:0})}function EM(n){for(let e=ql.length-1;e>=0;e--){let t=ql[e];t.t+=n;let i=t.pts.geometry.attributes.position;for(let s=0;s<t.vel.length;s++){let r=t.vel[s];r.y-=9.8*n,i.array[s*3]+=r.x*n,i.array[s*3+1]=Math.max(.02,i.array[s*3+1]+r.y*n),i.array[s*3+2]+=r.z*n}i.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/1.2),t.t>1.2&&(Le.remove(t.pts),t.pts.geometry.dispose(),ql.splice(e,1))}}var TM=(n,e=20)=>new Pa(n.map(([t,i])=>new oe(t,i)),e);function wM(n,e){return Tn(256,192,t=>{t.fillStyle="#fafafa",t.fillRect(0,0,256,192),t.fillStyle=e,t.fillRect(0,0,256,30),t.fillStyle="#fff",t.font="bold 22px Arial",t.textAlign="center",t.fillText("ATHL\xC9TISME",128,23),t.fillStyle="#111",t.font="bold 110px Arial",t.fillText(n,128,160)})}var AM=100,RM=Qr(128,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=2)n.fillStyle=t%4?"rgba(255,255,255,.18)":"rgba(0,0,0,.18)",n.fillRect(0,t,e,1);for(let t=0;t<e;t+=2)n.fillStyle=t%4?"rgba(255,255,255,.1)":"rgba(0,0,0,.1)",n.fillRect(t,0,1,e)},1.2,[6,6]),bp=Qr(256,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<900;t++){let i=Math.random()*e;n.strokeStyle=Math.random()<.5?"rgba(255,255,255,.35)":"rgba(0,0,0,.35)",n.lineWidth=1,n.beginPath(),n.moveTo(i,0),n.bezierCurveTo(i+vt(-8,8),e*.33,i+vt(-8,8),e*.66,i+vt(-6,6),e),n.stroke()}},2.5,[3,2]);function CM(n){return Tn(64,64,e=>{let t=e.createRadialGradient(32,32,4,32,32,30);t.addColorStop(0,"#050505"),t.addColorStop(.32,"#050505"),t.addColorStop(.36,n),t.addColorStop(.85,n),t.addColorStop(1,"#1a1208"),e.fillStyle="#f4f1ec",e.fillRect(0,0,64,64),e.fillStyle=t,e.beginPath(),e.arc(32,32,30,0,7),e.fill();for(let i=0;i<40;i++){let s=i/40*Math.PI*2;e.strokeStyle="rgba(255,255,255,.15)",e.beginPath(),e.moveTo(32+Math.cos(s)*11,32+Math.sin(s)*11),e.lineTo(32+Math.cos(s)*28,32+Math.sin(s)*28),e.stroke()}})}function cc(n){let e=n.taille/1.8,t=n.carrure,i=n.sexe==="f",s=!!n.pantalon,r=new as({color:n.peau,roughness:.52,sheen:.35,sheenRoughness:.6,sheenColor:new De(16767432)}),o=te=>new at({color:te,roughness:.72,normalMap:RM.normalMap,normalScale:new oe(.35,.35)}),a=o(n.maillot),l=o(n.short),c=s?o(n.pantalon):r,h=s?a:r,u=new at({color:n.cheveux,roughness:.55,normalMap:bp.normalMap,normalScale:new oe(.8,.8)}),d=new as({color:s?1842204:16777215,roughness:.35,clearcoat:.6}),f=Lt(s?1118481:3159100,{roughness:.6}),x=new as({color:n.maillot,roughness:.3,clearcoat:.8}),g=["#5d4037","#1e88e5","#2e7d32","#6d4c41","#00897b"][(n.nom||"").length%5],p=.9*e,m=p*.5,_=p*.5,v=.58*e,b=.62*e,P=b*.52,R=b*.48,A=new Zt,D=()=>new wa,y=D(),S=D(),U=D(),V=D(),Y=D(),C=D(),B=D(),W=D(),J=D(),Z=D(),$=D(),ee=D(),se=D(),xe=D(),X=D();A.add(y),y.position.y=p,y.add(S),S.add(U),U.position.y=v-.01,[[V,Y,C,1],[B,W,J,-1]].forEach(([te,fe,de,ue])=>{S.add(te),te.position.set(ue*.2*t,v-.085,0),te.add(fe),fe.position.y=-P,fe.add(de),de.position.y=-R}),[[Z,$,ee,1],[se,xe,X,-1]].forEach(([te,fe,de,ue])=>{y.add(te),te.position.set(ue*.092*t,-.02,0),te.add(fe),fe.position.y=-m,fe.add(de),de.position.y=-_+.035});let Q=[y,S,U,V,Y,C,B,W,J,Z,$,ee,se,xe,X],ve=te=>Q.indexOf(te);A.updateMatrixWorld(!0);let we=[],Te=[],F=new w;function ne(te,fe,de,ue,me,We,ht={}){let{down:Rt=!0,sx:Ke=1,sz:ge=1,blendP:I=.22,blendC:Me=.2,yOff:Se=0,seg:He=22,tMin:Oe=0}=ht,ot=TM(te.map(([Et,un])=>[Et,un*fe]),He);ot.scale(Ke,1,ge);let ct=ot.attributes.position,Ht=ct.count,an=new Uint16Array(Ht*4),pt=new Float32Array(Ht*4);ue.getWorldPosition(F);for(let Et=0;Et<Ht;Et++){let un=ct.getY(Et),Ms=Gt((Rt?-un:un)/fe,0,1),uo=de&&Ms<I?.5*(1-Ms/I):0,bs=me&&Ms>1-Me?.5*(Ms-(1-Me))/Me:0,fo=1-uo-bs;an.set([ve(ue),de?ve(de):0,me?ve(me):0,0],Et*4),pt.set([fo,uo,bs,0],Et*4),ct.setXYZ(Et,ct.getX(Et)+F.x,un+F.y+Se,ct.getZ(Et)+F.z)}ot.setAttribute("skinIndex",new wr(an,4)),ot.setAttribute("skinWeight",new ze(pt,4)),ot.computeVertexNormals(),we.push(ot),Te.push(We)}let j=t;ne((i?[[.15,-.04],[.165,0],[.168,.07],[.135,.2],[.128,.29],[.15,.39],[.162,.46],[.165,.53],[.13,.58],[.06,.61],[0,.615]]:[[.14,-.04],[.155,0],[.158,.08],[.14,.2],[.145,.3],[.172,.42],[.19,.5],[.185,.56],[.14,.595],[.06,.615],[0,.62]]).map(([te,fe])=>[te*j,fe/.6]),v,y,S,null,a,{down:!1,sz:.64,blendP:.35,seg:28}),ne([[0,-.17],[.13,-.16],[.165,-.1],[.175,-.02],[.168,.06],[.15,.12],[0,.13]].map(([te,fe])=>[te*j*(i?1.06:1),fe]),1,null,y,null,l,{down:!1,sz:.7,seg:28}),[[Z,$,ee],[se,xe,X]].forEach(([te,fe,de])=>{s||ne([[0,-.46],[.094,-.44],[.1,-.3],[.102,-.1],[.1,0],[0,.02]].map(([ue,me])=>[ue*j,me]),m,y,te,null,l,{seg:20}),ne([[0,-1.04],[.055,-1.02],[.06,-.92],[.072,-.7],[.085,-.48],[.091,-.28],[.089,-.08],[.085,0],[0,.02]].map(([ue,me])=>[ue*j,me]),m,y,te,fe,c,{seg:20}),ne([[0,-1],[.034,-.99],[.036,-.9],[.042,-.75],[.058,-.5],[.066,-.33],[.06,-.15],[.054,-.03],[.052,.02],[0,.05]].map(([ue,me])=>[ue*j,me]),_,te,fe,de,c,{seg:20,blendP:.18,blendC:.1})}),[[V,Y,C],[B,W,J]].forEach(([te,fe,de])=>{ne([[0,-1.03],[.04,-1],[.045,-.85],[.054,-.55],[.06,-.3],[.062,-.1],[.058,0],[0,.06]].map(([ue,me])=>[ue*j,me]),P,S,te,fe,h,{seg:18}),ne([[0,-1.03],[.03,-1],[.032,-.85],[.042,-.55],[.047,-.25],[.045,-.05],[0,.04]].map(([ue,me])=>[ue*j,me]),R,te,fe,de,h,{seg:18,blendC:.08})}),ne([[0,-.02],[.055*j+.012,0],[.052*j+.012,.08],[.05*j+.012,.13],[0,.14]],1,S,U,null,r,{down:!1,seg:18,blendP:.5});let L=xu(we,!0),it=new ml(L,Te);it.castShadow=!0,it.frustumCulled=!1,A.add(it),it.bind(new gl(Q));let ce=(te,fe,de)=>{let ue=new Ee(te,fe);return ue.castShadow=!0,de.add(ue),ue};[V,B].forEach(te=>ce(new rn(.066*j,18,14),s?a:r,te).scale.set(1,.92,1));let Ne=wM(AM++,n.maillot);[1,-1].forEach(te=>{let fe=ce(new hn(.17*j,.13),new at({map:Ne,roughness:.8}),S);fe.position.set(0,v*.52,te*(.138*j*.64+.016)),te<0&&(fe.rotation.y=Math.PI)});let H=.118*Math.min(e,1.08),Ge=.12+H*.95,Ye=ce(new rn(H,36,28),r,U);Ye.position.y=Ge,Ye.scale.set(.88,1.06,.98);let T=ce(new rn(H*.74,28,20),r,U);T.position.set(0,Ge-H*.42,H*.2),T.scale.set(i?.92:1,.82,1);let M=ce(new rn(H*.16,16,12),r,U);M.position.set(0,Ge-H*.1,H*.92),M.scale.set(.75,1.15,.9),ce(new rn(H*.11,12,10),r,U).position.set(0,Ge-H*.24,H*.93);let z=new as({color:new De(n.peau).lerp(new De(11684940),.45),roughness:.35,clearcoat:.3}),le=ce(new Qn(H*.05,H*.26,4,10),z,U);le.rotation.z=Math.PI/2,le.position.set(0,Ge-H*.43,H*.84);let re=ce(new Qn(H*.055,H*.22,4,10),z,U);re.rotation.z=Math.PI/2,re.position.set(0,Ge-H*.52,H*.8);let he=new as({map:CM(g),roughness:.05,clearcoat:1,clearcoatRoughness:.02});[-1,1].forEach(te=>{let fe=ce(new rn(H*.23,16,12),r,U);fe.position.set(te*H*.88,Ge-H*.05,-H*.02),fe.scale.set(.4,1,.7);let de=ce(new rn(H*.17,24,18),he,U);de.position.set(te*H*.33,Ge+H*.08,H*.74),de.rotation.y=te*.12;let ue=ce(new rn(H*.185,20,10,0,Math.PI*2,0,Math.PI*.42),r,U);ue.position.copy(de.position),ue.rotation.x=.25;let me=ce(new Qn(H*.04,H*.25,4,8),u,U);me.rotation.z=Math.PI/2+te*.12,me.position.set(te*H*.34,Ge+H*.36,H*.84),ce(new rn(H*.3,16,12),r,U).position.set(te*H*.42,Ge-H*.18,H*.55)});let Ce=(te=1.06,fe=.55)=>{let de=ce(new rn(H*te,40,24,0,Math.PI*2,0,Math.PI*fe),u,U);return de.position.y=Ge+H*.04,de.rotation.x=-.3,de.scale.set(.93,1.05,1.04),de};switch(n.coupe){case"court":{Ce(1.08,.5);let te=ce(new rn(H*.5,16,12),u,U);te.position.set(H*.12,Ge+H*.8,H*.5),te.scale.set(1.3,.45,.8);break}case"rase":Ce(1.025,.47);break;case"queue":{Ce(1.09,.56);let te=ce(new Qn(H*.22,H*1.5,8,14),u,U);te.position.set(0,Ge-H*.45,-H*1.12),te.rotation.x=.45,ce(new za(H*.2,H*.06,8,16),Lt(16727423,{roughness:.4}),U).position.set(0,Ge+H*.25,-H*1);break}case"chignon":{Ce(1.09,.56),ce(new rn(H*.48,22,16),u,U).position.set(0,Ge+H*.8,-H*.58);break}case"tresse":{Ce(1.09,.56);for(let te=0;te<7;te++){let fe=ce(new rn(H*.2,14,10),u,U);fe.position.set(Math.sin(te*1.6)*H*.04,Ge-H*(.15+te*.33),-H*(1-te*.03)),fe.scale.set(1,1.15,1)}break}case"herisse":{Ce(1.05,.5);for(let te=0;te<14;te++){let fe=ce(new Ia(H*.16,H*.6,8),u,U),de=te/14*Math.PI*2;fe.position.set(Math.cos(de)*H*.42,Ge+H*.93,Math.sin(de)*H*.42-H*.12),fe.rotation.set(Math.sin(de)*.6,0,-Math.cos(de)*.6)}break}case"afro":{let te=new Oa(H*1.38,4),fe=te.attributes.position;for(let de=0;de<fe.count;de++){let ue=new w().fromBufferAttribute(fe,de);ue.multiplyScalar(1+Math.sin(ue.x*120)*Math.cos(ue.y*110)*Math.sin(ue.z*115)*.045),fe.setXYZ(de,ue.x,ue.y,ue.z)}te.computeVertexNormals(),ce(te,new at({color:n.cheveux,roughness:.95}),U).position.set(0,Ge+H*.38,-H*.2);break}case"carre":{Ce(1.1,.62),ce(new Mn(H*1.06,H*1.12,H*1.15,36,1,!0,Math.PI*.72,Math.PI*1.56),new at({color:n.cheveux,roughness:.55,side:Xt,normalMap:bp.normalMap}),U).position.set(0,Ge-H*.12,0);break}case"chauve":{let te=ce(new Qn(H*.07,H*.6,4,10),u,U);te.rotation.z=Math.PI/2,te.position.set(0,Ge-H*.3,H*.88),[-1,1].forEach(fe=>{let de=ce(new rn(H*.32,14,10),u,U);de.position.set(fe*H*.8,Ge+H*.06,-H*.25),de.scale.set(.6,1,1)});break}}[[C,1],[J,-1]].forEach(([te,fe])=>{let de=ce(new Vt(.065,.075,.028,2,2,2),r,te);de.position.y=-.04,de.geometry.translate(0,0,0);for(let me=0;me<4;me++){let We=ce(new Qn(.0095,.035,4,8),r,te);We.position.set((me-1.5)*.016,-.088,.008),We.rotation.x=-.5}let ue=ce(new Qn(.011,.03,4,8),r,te);ue.position.set(-fe*.036,-.04,.018),ue.rotation.z=fe*.7}),[ee,X].forEach(te=>{if(!s){let ue=ce(new Mn(.045*j,.043*j,.1,16),Lt(16777215,{roughness:.85}),te);ue.position.y=.045}let fe=ce(new Qn(.05,.17,8,16),d,te);if(fe.rotation.x=Math.PI/2,fe.position.set(0,-.005,.065),fe.scale.set(1,1,.72),ce(new Vt(.1,.024,.29,2,1,4),f,te).position.set(0,-.04,.065),!s){let ue=ce(new Vt(.104,.022,.12),x,te);ue.position.set(0,.008,.06),ue.rotation.z=.5}});let pe=(te,fe)=>{let de=new Ut;return de.position.y=fe,te.add(de),de},Re=new Ut;Re.position.y=Ge+H*1.1,U.add(Re);let Fe=new Ut;Fe.position.y=v,S.add(Fe);let $e=new Ut;$e.position.set(0,v*.5,-.15*j*.64-.02),S.add($e);let ae=[Ye,Re,Fe,$e,C,J,ee,X,$,xe,Y,W,y,Z,se,pe($,-_/2),pe(xe,-_/2),pe(Z,-m/2),pe(se,-m/2),pe(Y,-R/2),pe(W,-R/2),pe(V,-P/2),pe(B,-P/2),pe(S,v*.3),pe(S,v*.7)];return A.userData={body:y,torso:S,head:U,hipL:Z,hipR:se,kneeL:$,kneeR:xe,shL:V,shR:B,elL:Y,elR:W,handL:C,handR:J,leg:p,torsoL:v,hs:e,pts:ae},A}function PM(){[[qe/2+3,-2.5,-2.3],[qe/2+4.2,-3.2,-2],[Za+1.5,Gn+2.6,-2.4],[rt.x+28,rt.z+11,-2.6],[qn+3,Mi-5,0],[Bt+5,si+4.5,-2.6],[zi+60,ki+20,-2.2]].forEach(([n,e,t],i)=>{let s=cc({taille:1.75,carrure:1.05,peau:["#f1c27d","#c68642","#8d5524"][i%3],cheveux:["#3e2723","#212121","#bdbdbd"][i%3],coupe:["court","rase","chauve"][i%3],maillot:"#1a2a52",short:"#30343a",pantalon:"#30343a",sexe:"h"});s.userData.official=!0,ys(s,n,0,e,t),At(s,"idle"),Le.add(s),Wp.push(s)})}PM();var $p=new Cr(Ve),Zp=$p.fromScene(new Dl,.04).texture;Le.environment=Zp;var cs={top:{value:new De},hor:{value:new De},bot:{value:new De},sunCol:{value:new De},sunDir:{value:vi},night:{value:0}},hc=new Ee(new rn(3e3,32,16),new Nt({side:qt,depthWrite:!1,fog:!1,uniforms:cs,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,bot,sunCol,sunDir;uniform float night;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(hor,top,pow(min(1.,h*1.5),.6)):mix(hor,bot,min(1.,-h*5.));float s=dot(vP,normalize(sunDir));float disc=smoothstep(.9985-night*.0008,.9992-night*.0008,s);c+=sunCol*(disc*(night>.5?1.2:3.)+pow(max(0.,s),48.)*(night>.5?.08:.45));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));hc.renderOrder=-1;Le.add(hc);var uc=new Ur;uc.scale.setScalar(4500);Le.add(uc);var ni=uc.material.uniforms;ni.turbidity.value=3.2;ni.rayleigh.value=1.25;ni.mieCoefficient.value=.004;ni.mieDirectionalG.value=.86;var Hl=null,fc=new Zt;Le.add(fc);var LM=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");for(let i=0;i<42;i++){let s=vt(50,206),r=vt(95,170),o=vt(22,58),a=e.createRadialGradient(s,r,0,s,r,o),l=r>145?.9:1;a.addColorStop(0,`rgba(${255*l|0},${255*l|0},${255*l+8|0},.8)`),a.addColorStop(.6,"rgba(255,255,255,.35)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.beginPath(),e.arc(s,r,o,0,7),e.fill()}let t=new rs(n);return t.colorSpace=wt,t})(),Jp=new Ta({map:LM,color:16777215,fog:!1,transparent:!0,depthWrite:!1,opacity:.95});for(let n=0;n<34;n++){let e=new pl(Jp),t=vt(0,Math.PI*2),i=vt(900,1900);e.position.set(Math.cos(t)*i,vt(320,620),-ut+Math.sin(t)*i);let s=vt(260,520);e.scale.set(s,s*.55,1),fc.add(e)}var jp={value:0},Kp=new hn(2.4,1.5,12,4);Kp.translate(1.2,0,0);var Sp=[16729943,16753922,16765738,3069299,2003199,10837738];(function(){let n=lt+17+15.299999999999999+3.5+13.6,e=.9+18*.48+3.2+16*.56,t=0;for(let i=0;i<400;i+=13){let s=Pt(i),r=s.x+s.nx*(n+.5),o=s.z+s.nz*(n+.5);Oi(.08,6,_i(16777215),r,e+5.5,o,Le,6);let a=_i(Sp[t++%Sp.length],{side:Xt});a.onBeforeCompile=c=>{c.uniforms.uT=jp,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float w=position.x/2.4;transformed.z+=sin(uT*5.+position.x*2.6+float(`+t+"))*.35*w;transformed.y+=sin(uT*3.+position.x*2.)*.08*w;")};let l=new Ee(Kp,a);l.position.set(r,e+7.7,o),l.rotation.y=Math.atan2(s.tx,s.tz)+Math.PI/2,Le.add(l)}})();var Yl=[];function Ep(n,e,t,i,s,r,o,a,l){let c=new gt,h=new Float32Array(i*3),u=new Float32Array(i*3),d=[],f=new De;for(let g=0;g<i;g++){h.set([n,e,t],g*3);let p=new w().randomDirection().multiplyScalar(s*vt(.4,1));d.push(p),f.setHex(r[g%r.length]),u.set([f.r,f.g,f.b],g*3)}c.setAttribute("position",new Jt(h,3)),c.setAttribute("color",new Jt(u,3));let x=new Bs(c,new Os({size:a,vertexColors:!0,transparent:!0,depthWrite:!1,blending:l?Fs:Qi}));Le.add(x),Yl.push({pts:x,vel:d,t:0,life:o,g:l?2:5})}function IM(){let n=xt.l,e=[16729943,16753922,16765738,3069299,2003199,10837738,16777215];for(let t=0;t<4;t++)Ep(n.x+vt(-8,8),n.y+12,n.z+vt(-8,8),300,7,e,5,.18,!1);if(Nn!=="jour")for(let t=0;t<7;t++)setTimeout(()=>{Ze.thud(),Ep(n.x+vt(-60,60),vt(45,80),n.z+vt(-90,-30),400,22,[e[t%e.length],16777215],2.4,1.2,!0)},t*450)}function DM(n){for(let e=Yl.length-1;e>=0;e--){let t=Yl[e];t.t+=n;let i=t.pts.geometry.attributes.position;for(let s=0;s<t.vel.length;s++){let r=t.vel[s];r.y-=t.g*n,r.multiplyScalar(1-n*.9),i.array[s*3]+=r.x*n+Math.sin(Vr*4+s)*n*.3,i.array[s*3+1]+=r.y*n,i.array[s*3+2]+=r.z*n}i.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/t.life),t.t>t.life&&(Le.remove(t.pts),t.pts.geometry.dispose(),Yl.splice(e,1))}}var yu={},qr=new is;qr.add(new Va(16777215,8952268,1.6));var Qp=new Ga(16777215,2.4);Qp.position.set(2,3,4);qr.add(Qp);var Bu=new cn(24,280/220,.1,50);Bu.position.set(.45,1.15,4.4);Bu.lookAt(0,1.02,0);var Pu=new tn(280,220,{samples:4});Pu.texture.colorSpace=wt;function UM(n){if(yu[n.nom])return yu[n.nom];let e=cc(n);At(e,"idle"),e.rotation.y=-.35,e.traverse(a=>{a.userData.isOut&&(a.visible=!0)}),qr.add(e),qr.background=null;let t=Ve.toneMapping;Ve.toneMapping=hi,Ve.setRenderTarget(Pu),Ve.setClearColor(0,0),Ve.clear(),Ve.render(qr,Bu);let i=new Uint8Array(280*220*4);Ve.readRenderTargetPixels(Pu,0,0,280,220,i),Ve.setRenderTarget(null),Ve.toneMapping=t,qr.remove(e);let s=document.createElement("canvas");s.width=280,s.height=220;let r=s.getContext("2d"),o=r.createImageData(280,220);for(let a=0;a<220;a++)o.data.set(i.subarray((219-a)*280*4,(220-a)*280*4),a*280*4);return r.putImageData(o,0,0),yu[n.nom]=s,s}function em(){let n=oc[Nn],e=Nn==="nuit";if(vi.setFromSphericalCoords(1,uu.degToRad(90-n.el),uu.degToRad(n.az)),e&&vi.set(.35,.55,-.75).normalize(),cs.top.value.setHex(n.top),cs.hor.value.setHex(n.hor),cs.bot.value.setHex(n.bot),cs.sunCol.value.setHex(n.sky),cs.night.value=e?1:0,Ru.visible=e,Le.background=null,hc.visible=!0,uc.visible=!1,e)Le.environment=Zp;else{ni.sunPosition.value.copy(vi),Nn==="soir"?(ni.turbidity.value=6,ni.rayleigh.value=2.2):(ni.turbidity.value=3.2,ni.rayleigh.value=1.25);let t=new is,i=new Ur;i.scale.setScalar(1e3),Object.keys(ni).forEach(s=>{let r=ni[s].value;i.material.uniforms[s].value=r&&r.clone?r.clone():r}),t.add(i),Hl&&Hl.dispose(),Hl=$p.fromScene(t,.02),Le.environment=Hl.texture}Jp.color.setHex(e?1712704:Nn==="soir"?16763056:16777215),fc.visible=!e,Le.environmentIntensity=e?.25:Nn==="soir"?.7:.85,Ve.toneMappingExposure=n.exp,e&&vi.set(-.25,1,.35).normalize(),Yt.intensity=n.sun,Yt.color.setHex(n.sunC),Wl.intensity=n.hemi,Wl.color.setHex(e?8952268:15267071),Wl.groundColor.setHex(e?1712704:9083514),Le.fog.color.setHex(n.fog),Le.fog.near=e?160:260,Le.fog.far=e?750:1300,Cu.forEach(t=>t.material.emissiveIntensity=n.flood*2.6),fs&&Le.traverse(t=>{t.material&&t.material.emissiveMap===fs&&(t.material.emissiveIntensity=e?.85:.6)}),kp.strength=n.bloom,to.material.uniforms.uAmt.value=e?1:Nn==="soir"?.5:0,to.visible=Nn!=="jour",e?cs.sunDir.value=new w(.35,.55,-.75).normalize():cs.sunDir.value=vi}function tm(){let n=Zs[vs];Ve.setPixelRatio(Math.min(devicePixelRatio,n.pr)),_s.setPixelRatio(Math.min(devicePixelRatio,n.pr)),_s.setSize(innerWidth,innerHeight),Yt.castShadow=n.sh>0,n.sh&&(Yt.shadow.mapSize.set(n.sh,n.sh),Yt.shadow.map&&(Yt.shadow.map.dispose(),Yt.shadow.map=null)),Ve.shadowMap.needsUpdate=!0,hs.count=Math.floor(hs.userData.max*n.crowd),Gp.forEach(e=>e.visible=n.outline),Le.traverse(e=>{e.material&&(e.material.needsUpdate=!0)})}em();tm();function NM(n){Zs[n]&&(vs=n,_t("athhd_q",n),tm())}function FM(n){oc[n]&&(Nn=n,_t("athhd_amb",n),em())}(function(){let n=K("#qual"),e=K("#amb");!n||!e||(Object.entries(Zs).forEach(([t,i])=>n.insertAdjacentHTML("beforeend",`<option value="${t}">${i.label}</option>`)),Object.entries(oc).forEach(([t,i])=>e.insertAdjacentHTML("beforeend",`<option value="${t}">${i.label}</option>`)),n.value=vs,e.value=Nn,n.onchange=()=>NM(n.value),e.onchange=()=>FM(e.value))})();var OM=Ze.cheer,BM=Ze.clap,_1=Ze.sand,zM=Ze.fanfare;Ze.fanfare=()=>{zM(),IM()};Ze.cheer=(n=2.6,e=.4)=>{OM(n,e),ms.cheer=Math.max(ms.cheer,Math.min(1,e*2.2))};Ze.clap=(n=3,e=45,t=.28)=>{BM(n,e,t),ms.cheer=Math.max(ms.cheer,Math.min(1,t*2.5))};var Vr=0,HM=0,Mu=0,zr=new w,Vs=new w;function kM(n){Vr+=n,ms.cheer=Math.max(0,ms.cheer-n*.25);let e=Ja.userData.sh;e&&(e.uniforms.uTime.value=Vr,e.uniforms.uCheer.value=Math.max(ms.base,ms.cheer)),to.material.uniforms.uTime.value=Vr,Mu=(Mu+n*.025)%1,fs.offset.x=Mu,EM(n),DM(n),jp.value=Vr,ri.getWorldPosition(zr),hc.position.copy(zr),fc.rotation.y+=n*.004,GM(n),Wp.forEach(s=>At(s,"idle")),zr.copy(xt.l),Yt.target.position.copy(zr),Yt.position.copy(zr).addScaledVector(vi,180),(Nn==="nuit"||vi.y<.12)&&Yt.position.copy(zr).add(Vs.copy(vi).setY(Math.max(.35,vi.y)).normalize().multiplyScalar(180)),MM(Pe==="event"&&Be&&Be.kind==="run"?(Ie.main||"0,00 s").replace(" s",""):Pe==="menu"?"GO !":"--,--");let t=Ve.xr.isPresenting,i=Zs[vs];if(i.screen&&!t&&++HM%3===0){Vs.copy(xt.l).sub(xt.p).setY(0),Vs.lengthSq()<1&&Vs.set(1,0,0),Vs.normalize();let s=Math.sin(Vr*.15)*.6+2.3;Vs.applyAxisAngle(new w(0,1,0),s),_u.position.copy(xt.l).addScaledVector(Vs,9).setY(xt.l.y+1.6),_u.lookAt(xt.l),Ve.setRenderTarget(Xl),Ve.render(Le,_u),Ve.setRenderTarget(null)}t||!i.bloom?Ve.render(Le,ri):_s.render()}var Bi=document.getElementById("speed"),xi=Bi?Bi.getContext("2d"):null,bu=!1,VM=Array.from({length:46},()=>({a:Math.random()*Math.PI*2,r:Math.random(),l:Math.random()}));function GM(n){if(!xi)return;let e=Pe==="event"&&Be&&N&&!Ve.xr.isPresenting?N.v:0,t=Gt((e-8.3)/3,0,1);if(t<=0){bu&&(xi.clearRect(0,0,Bi.width,Bi.height),bu=!1);return}Bi.width!==innerWidth&&(Bi.width=innerWidth,Bi.height=innerHeight),bu=!0;let i=Bi.width,s=Bi.height,r=i/2,o=s*.45,a=Math.hypot(i,s)/2;xi.clearRect(0,0,i,s),xi.strokeStyle=`rgba(255,255,255,${.35*t})`,xi.lineCap="round",VM.forEach(l=>{l.r+=n*(2+3*t),l.r>1&&(l.r=.55+Math.random()*.1,l.a=Math.random()*Math.PI*2,l.l=Math.random());let c=a*l.r,h=c+a*(.08+.12*l.l)*t;xi.lineWidth=1.5+3*l.l,xi.beginPath(),xi.moveTo(r+Math.cos(l.a)*c,o+Math.sin(l.a)*c),xi.lineTo(r+Math.cos(l.a)*h,o+Math.sin(l.a)*h),xi.stroke()})}function Lu(n,e=0,t=0){let i=Math.sin(e),s=0,r=0,o=.05,a=.05,l=0,c=0,h=-.3,u=-.3,d=0,f=0,x=.12,g=-.12,p=0;switch(n){case"idle":{d=Math.sin(Jr()*1.7)*.03,h=u=-.25;break}case"run":case"carry":case"jrun":{let m=.3+.6*t;s=-m*i,r=m*i,o=.2+.2*t+1.25*t*Math.max(0,Math.sin(e+.8)),a=.2+.2*t+1.25*t*Math.max(0,-Math.sin(e+.8)),l=m*.9*i,c=-m*.9*i,h=u=-1.35,d=.06+.24*t,f=-.04*t+Math.abs(Math.cos(e))*.05*t,n==="carry"&&(l=-.9,c=-.6,h=u=-1.1),n==="jrun"&&(c=-2.7,u=.5,g=-.25);break}case"set":d=1.2,s=-1.5,o=2,r=-.55,a=1.25,l=c=-1.2,h=u=0,f=-.48,p=-.4;break;case"air":s=-1.35,r=-1.15,o=.35,a=.5,l=c=-2.5,h=u=-.2,d=.25;break;case"hop":s=-.9,r=.5,o=.3,a=1.2,l=.7,c=-.9,d=.15;break;case"hurdle":s=-1.5,o=.05,r=.5,a=1.7,g=-.5,l=.5,c=-1.3,d=.5;break;case"windup":d=-.12,c=.7,u=-.2,l=-1.4,h=-.2,s=-.35,r=.3,o=.4,a=.2;break;case"throw":d=.35,c=-2.7,u=-.1,l=.5,s=.25,r=-.6,o=.1,a=.5;break;case"spin":x=1.4,g=-1.4,h=u=-.15,s=-.25,r=.25,o=a=.5,f=-.08,d=.12;break;case"land":s=r=-1.55,o=a=1.5,d=.85,l=c=-1.3,f=-.5;break;case"flop":s=r=-.35,o=a=.25,l=c=-.15,x=.35,g=-.35;break;case"flopTake":s=-1.4,o=1.7,r=.35,a=.5,l=c=-2.3,h=u=-.4,d=-.05;break;case"flopArch":s=r=.6,o=a=1.55,d=-.6,l=c=.3,x=.55,g=-.55,h=u=-.2,p=.65;break;case"flopKick":s=r=-1.4,o=a=.12,d=.4,l=c=-.35,x=.35,g=-.35,p=-.55;break;case"flopLand":s=r=-1.05,o=a=.45,d=.55,l=c=-.25,x=.6,g=-.6,p=-.45;break;case"vault":l=c=-2.95,h=u=0,s=-.5,r=-.7,o=.6,a=.4;break;case"vRock":l=c=-2.95,h=u=0,s=r=-2.15,o=a=.95,d=-.1;break;case"vExtend":l=c=-2.95,h=u=0,s=r=-.12,o=a=.04;break;case"vOver":l=c=-2.6,h=u=-.25,s=r=-1.5,o=a=.15,d=.28,p=-.35;break;case"joy":{let m=Math.sin(Jr()*9);l=c=-2.8+m*.2,h=u=-.2,x=.4,g=-.4,f=Math.max(0,m)*.08;break}}return[s,r,o,a,l,c,h,u,d,f,x,g,p]}function nm(n,e){let t=n.userData,[i,s,r,o,a,l,c,h,u,d,f,x,g]=e;t.hipL.rotation.set(i,0,0),t.hipR.rotation.set(s,0,0),t.kneeL.rotation.x=r,t.kneeR.rotation.x=o,t.shL.rotation.set(a,0,f),t.shR.rotation.set(l,0,x),t.elL.rotation.x=c,t.elR.rotation.x=h,t.torso.rotation.set(u,0,0),t.head.rotation.x=g,t.body.position.y=t.leg+d,t.body.rotation.set(0,0,0)}function At(n,e,t=0,i=0){nm(n,Lu(e,t,i))}function WM(n,e,t,i){let s=Lu(e),r=Lu(t),o=mn(i);nm(n,s.map((a,l)=>a+(r[l]-a)*o))}function Tp(n,e,t){for(let i=0;i<e.length-1;i++){let[s,r]=e[i],[o,a]=e[i+1];if(t<=o){WM(n,r,a,(t-s)/(o-s));return}}At(n,e[e.length-1][1])}var Su=new w;function XM(n,e,t,i=1){n.updateMatrixWorld(!0);let s=0;for(let r of n.userData.pts){r.getWorldPosition(Su);let o=t+.14-Su.y-1*Math.max(0,Math.abs(Su.x-e)-.15);o>s&&(s=o)}return n.position.y+=s*i,s}function ys(n,e,t,i,s){n.position.set(e,t,i),s!=null&&(n.rotation.y=s)}var wp=["\xC9clair","Fus\xE9e","Turbo","Gazelle","Com\xE8te","Tornade","Fl\xE8che","Puma","Z\xE8bre","Bolide","Jaguar","Mustang"],zu=()=>wp[Math.random()*wp.length|0]+(10+Math.floor(Math.random()*90)),Pe="menu",Yn=_t("ath_name")||zu(),xn=+(_t("ath_char")||0);xn>=0&&xn<Rn.length||(xn=0);var An=_t("ath_mode")==="deca"?"deca":"train",gs=Tt[_t("ath_ev")]?_t("ath_ev"):"100",ye=null,Be=null,N=null,St={taps:[],last:null,act:!1},xs=n=>9.2+.22*n.V,dc=n=>.85+.05*n.F+.03*n.V,kl=n=>.9+.01*n.S,$l=(n,e,t)=>Math.max(.15,Math.cos((n-e)*Math.PI/180*(1.75-.05*t))),im=[1.6,1.7,1.8,1.9,2,2.05,2.1,2.15,2.2,2.25,2.3,2.35,2.4,2.45,2.5],sm=[3.5,3.8,4.1,4.4,4.6,4.8,5,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,6,6.1,6.2,6.3,6.4],Ap=(n,e)=>{let t=0;for(let i of n)i<=e&&(t=i);return t};function qM(n,e){let t=vt,i;switch(n){case"100":i=12.25-.21*e.V+t(-.15,.3);break;case"400":i=57-.5*e.V-.45*e.E+t(-.8,1.5);break;case"110h":i=17.8-.22*e.V-.12*e.T+t(-.2,.45);break;case"longueur":i=5+.21*e.V+.12*e.S+t(-.35,.2);break;case"triple":i=11.2+.33*e.V+.25*e.S+t(-.5,.3);break;case"poids":i=7.5+1.2*e.F+.1*e.T+t(-.8,.5);break;case"disque":i=24+3.8*e.F+.3*e.T+t(-3,2);break;case"javelot":i=40+3.6*e.F+1.5*e.V+t(-4,3);break;case"hauteur":return Ap(im,1.42+.065*e.S+.02*e.T+t(-.06,.04));case"perche":return Ap(sm,3.1+.13*e.V+.1*e.S+.09*e.T+t(-.2,.15))}return+i.toFixed(2)}function ec(n,e,t){n.perf[e]=t>0?+(+t).toFixed(2):0,n.pts[e]=uM(e,n.perf[e])}var Ws=n=>Object.values(n.pts).reduce((e,t)=>e+t,0);function Si(n){vn(),!(Pe!=="event"||!Be)&&(!Ve.xr.isPresenting&&St.last===n||(St.last=n,St.taps.push(Jr()),Be.onStep&&Be.onStep(n)))}function YM(){let n=Jr();for(;St.taps.length&&n-St.taps[0]>.6;)St.taps.shift();return St.taps.length/.6}function lo(){vn(),!St.act&&(St.act=!0,Pe==="event"&&Be&&Be.onAct&&Be.onAct(!0))}function jr(){St.act&&(St.act=!1,Pe==="event"&&Be&&Be.onAct&&Be.onAct(!1))}function pc(n,e,t,i){let s=t*Math.pow(Math.min(1,YM()/7),.75);n.v+=(s-n.v)*Math.min(1,e*(s>n.v?i:.9))}function Hu(n,e){let t=n.ph;n.ph+=n.v*e/(1.05+.1*n.v)*Math.PI,n.isMe&&n.y<.02&&n.v>1&&Math.floor(n.ph/Math.PI)!==Math.floor(t/Math.PI)&&Ze.step()}var Ie={main:"",msg:"",msgT:0,speed:null,speedTxt:"",speedLabel:"Vitesse",stam:null,angle:null,opt:40};function zt(n,e=1.6){Ie.msg=n,Ie.msgT=e;let t=K("#hMsg");t.textContent=n,t.classList.toggle("long",String(n).length>34)}var Zr=_t("ath_help")==="1",tc=0;function co(n){let e=K("#hHelp");e.textContent=n||"",rm(!!n)}function rm(n){let e=K("#hHelp");clearTimeout(tc),e.classList.toggle("off",!n),n&&!Zr&&(tc=setTimeout(()=>e.classList.add("off"),5e3)),ku()}function ku(){let n=K("#bHelp");n&&(n.style.opacity=Zr?1:.55)}var Iu={};function Eu(n,e){Iu[n]!==e&&(Iu[n]=e,K(n).textContent=e)}function $M(n){if(Ie.msgT>0&&(Ie.msgT-=n,Ie.msgT<=0&&(Ie.msg="",K("#hMsg").textContent="")),Pe!=="event"&&Pe!=="wait")return;Eu("#hMain",Ie.main||"");let e=K("#mSpeed");Ie.speed==null?e.classList.add("hidden"):(e.classList.remove("hidden"),e.querySelector("i").style.width=Math.round(Ie.speed*100)+"%",Eu("#mSpeedL",Ie.speedLabel+(Ie.speedTxt?" \xB7 "+Ie.speedTxt:"")));let t=K("#mStam");Ie.stam==null?t.classList.add("hidden"):(t.classList.remove("hidden"),t.querySelector("i").style.width=Math.round(Ie.stam*100)+"%");let i=K("#gauge"),s=K("#mBoard");if(!Ie.board)s.classList.add("hidden");else{s.classList.remove("hidden");let r=Ie.board,o=-1.5,a=10,l=h=>Gt((a-h)/(a-o),0,1)*100;Eu("#mBoardL",r.label+" : "+(r.d>=0?Xn(Math.max(0,r.d))+" m":"d\xE9pass\xE9 !"));let c=r.g||[-.3,.3];s.querySelector("s").style.cssText=`left:${l(c[1])}%;width:${l(c[0])-l(c[1])}%`,s.querySelector("i").style.left=l(r.d)+"%",s.classList.toggle("near",r.d>=c[0]&&r.d<=c[1])}Ie.angle==null?i.classList.add("hidden"):(i.classList.remove("hidden"),ZM(Ie.angle,Ie.opt))}function ZM(n,e){let t=K("#gauge").getContext("2d");t.clearRect(0,0,340,210);let i=30,s=192,r=160;t.lineCap="butt",t.lineWidth=28,t.strokeStyle="rgba(8,16,40,.75)",t.beginPath(),t.arc(i,s,r,-Math.PI/2,0),t.stroke(),t.strokeStyle="#4caf50",t.beginPath(),t.arc(i,s,r,-(e+7)*Math.PI/180,-(e-7)*Math.PI/180),t.stroke();let o=-n*Math.PI/180;t.strokeStyle="#ffd54f",t.lineWidth=7,t.beginPath(),t.moveTo(i,s),t.lineTo(i+Math.cos(o)*(r+18),s+Math.sin(o)*(r+18)),t.stroke(),t.fillStyle="#fff",t.font="bold 38px Arial",t.fillText(Math.round(n)+"\xB0",i+70,s-24)}function am(){if(!Be)return;let n=Be.id,e=rc(n),t=e?`\u{1F3C6} Record du monde<br><b style="color:#ffd54f">${bt(yi(n,e.score))}</b> \u2014 ${bt(e.joueur)}${e.remarque?"<br><small>"+bt(e.remarque)+"</small>":""}`:`\u{1F3C6} Pas encore de record${$r==="ok"?"<br><small>\xC0 toi de l\u2019\xE9tablir !</small>":""}`;K("#hRec").innerHTML=t}function mc(){let n=K("#others");if(!ye||!ye.net||!Be){n.classList.add("hidden");return}n.classList.remove("hidden");let e=Be.id;n.innerHTML=ye.players.map(t=>`${bt(t.name)}${t.isMe?" (vous)":""} : ${t.perf[e]!==void 0?'<b style="color:#ffd54f">'+bt(yi(e,t.perf[e]))+"</b>":"\u2026"}`).join("<br>")}var xt={p:new w(30,8,30),l:new w(0,1,0),tp:new w(30,8,30),tl:new w,k:4};function ai(n,e,t,i,s,r,o=4){xt.tp.set(n,e,t),xt.tl.set(i,s,r),xt.k=o}function Vu(){xt.p.copy(xt.tp),xt.l.copy(xt.tl)}function JM(n){let e=1-Math.exp(-n*xt.k);xt.p.lerp(xt.tp,e),xt.l.lerp(xt.tl,e),Ve.xr.isPresenting?(qs.position.set(xt.p.x,Math.max(0,xt.p.y-1.55),xt.p.z),qs.rotation.set(0,Math.atan2(-(xt.l.x-xt.p.x),-(xt.l.z-xt.p.z)),0)):(qs.position.set(0,0,0),qs.rotation.set(0,0,0),ri.position.copy(xt.p),ri.lookAt(xt.l))}function jM(n){let e=Object.assign({perf:{},pts:{},s:0,v:0,y:0,ph:0,x:0},n);return e.c=Rn[e.ch]||Rn[0],e.obj=cc(e.c),e.obj.visible=!1,Le.add(e.obj),e}function ea(){ye&&ye.players.forEach(n=>Le.remove(n.obj)),ye=null,Be=null,N=null,lc(),xc(),Xi.visible=!1}function om(n,e,t,i){ea(),ii&&(ii.visible=!1),ye={mode:n,events:e,idx:0,net:i,players:[],gun:2.8,finalSent:!1};let s=i?be.id:"me";t.forEach(r=>ye.players.push(jM({id:r.id,name:r.name,ch:r.ch,isMe:r.id===s,cpu:!!r.cpu}))),N=ye.players.find(r=>r.isMe)}function gc(){vn(),_c();let n=[...Rn.keys()].filter(i=>i!==xn).sort(()=>Math.random()-.5).slice(0,3),e=[{id:"me",name:Yn,ch:xn},...n.map((i,s)=>({id:"cpu"+s,name:hM(Rn[i])+" (ordi)",ch:i,cpu:!0}))];om(An,An==="deca"?Hi.slice():[gs],e,!1);let t=vt(2.4,3.4);ao(0,()=>vc(0,t))}function xc(){no.position.set(qn,1.6,Mi),no.rotation.set(0,0,0),io.position.set(Bt+.6,4,si),io.rotation.set(0,0,0)}function qi(n){["menu","lobby","results","brief"].forEach(e=>K("#"+e).classList.toggle("hidden",e!==n)),K("#hud").classList.toggle("hidden",n!=="hud")}function vc(n,e){if(!ye)return;ye.idx=n,ye.gun=e;let t=ye.events[n],i=Tt[t];lc(),xc(),Xi.visible=!1,St.taps=[],St.last=null,St.act=!1,ye.players.forEach(s=>{s.obj.visible=!1,delete s.perf[t],delete s.pts[t],s.obj.rotation.set(0,0,0),s.obj.position.set(0,0,0);let r=s.obj.userData;[r.handR,r.torso].forEach(o=>{for(let a of[...o.children])a.userData.imp&&o.remove(a)}),s.cpu&&(s.cpuPerf=qM(t,s.c))}),Pe="event",qi("hud"),document.body.classList.add("playing"),K("#quit").classList.remove("hidden"),K("#hBtns").classList.add("hidden"),Object.assign(Ie,{board:null,main:"",speed:null,speedTxt:"",speedLabel:"Vitesse",stam:null,angle:null,opt:40}),Iu={},co(""),zt(""),Be=i.kind==="run"?nb(t):i.kind==="runup"?ib(t):i.kind==="spin"?sb(t):rb(t),Be.id=t,Be.over=!1,K("#hEv").innerHTML=`<b>${i.ic} ${bt(i.nom)}</b><br>${ye.mode==="deca"?`D\xE9cathlon \xB7 \xE9preuve ${n+1}/10${n?" \xB7 "+Ws(N)+" pts":""}`:"\xC9preuve individuelle"}<br><small>${bt(N.name)} \xB7 ${bt(N.c.nom)}</small>`,am(),mc(),bi("event"),ac(.06),oo([i.nom.toUpperCase(),...ye.players.slice(0,6).map((s,r)=>`${r+1}. ${s.name}`)]),Be.update(0),Vu()}function KM(n){return"Perso : "+N.c.nom+(ye&&ye.mode==="deca"&&n!=="deca"?" (d\xE9cathlon)":"")}function so(n){if(!Be||Be.over||!ye)return;Be.over=!0;let e=Be.id;ec(N,e,n),Ie.angle=null,N.perf[e]>0&&zp(e,N.perf[e],KM(e)),ye.net?(Ti({t:"res",id:be.id,ev:e,perf:N.perf[e]}),be.host?Gu():Kr()):(ye.players.forEach(t=>{t.cpu&&ec(t,e,t.cpuPerf)}),setTimeout(Kr,500))}var QM=[3,4,2,5,1,6,0,7],eb=.5,tb=n=>1.36+.03*n.T;function nb(n){let e=Tt[n],t=e.dist,i=n==="400",s=!!e.haies,r=i?(a,l)=>{let c=Pt(a);return{x:c.x+c.nx*l,z:c.z+c.nz*l,tx:c.tx,tz:c.tz,nx:c.nx,nz:c.nz}}:(a,l)=>({x:qe/2-t+Math.min(a,t+30),z:l,tx:1,tz:0,nx:0,nz:1}),o={kind:"run",t:0,gun:ye.gun||2.8,fired:!1,shown:!1,hurd:{},sendT:0,fs:!1};return ye.players.forEach((a,l)=>{if(a.lane=QM[l%8],Object.assign(a,{s:0,v:0,y:0,ph:0,st:100,jt:-1,fin:null,react:null,pen:0,knock:0,hn:0,ts:0}),a.obj.visible=!0,a.cpu){a.cr=vt(.13,.21),a.tau=.85;let c=a.cpuPerf-a.cr;a.vc=t/(c-a.tau*(1-Math.exp(-c/a.tau)))}if(s){o.hurd[a.lane]=[];for(let c=0;c<10;c++){let h=13.72+9.14*c,u=bM(),d=r(h,Xr(a.lane));u.outer.position.set(d.x,0,d.z),u.outer.rotation.y=Math.atan2(d.tx,d.tz),bn.add(u.outer),o.hurd[a.lane].push({s:h,h:u,down:!1,a:0})}}}),ye.players.forEach(a=>{let l=r(0,Xr(a.lane));SM(l.x-l.tx*.5,l.z-l.tz*.5,Math.atan2(l.tx,l.tz))}),co(s?"Alternez \u2190 \u2192 (G / D) pour courir \xB7 ACTION pour sauter chaque haie":i?"Alternez \u2190 \u2192 pour courir \xB7 surveillez l\u2019endurance : si elle se vide, vous ralentissez !":"Attendez le coup de pistolet\u2026 puis alternez \u2190 \u2192 (G / D) le plus vite possible !"),Ie.speedLabel="Vitesse",o.onStep=()=>{if(!o.fired){N.pen||(N.pen=.2,o.fs=!0,zt(`FAUX D\xC9PART !
+0,20 s de p\xE9nalit\xE9`,2.2),Ze.buzz());return}N.react==null&&N.fin==null&&(N.react=o.t-o.gun,N.react<.25&&zt("Super d\xE9part !",.8))},o.onAct=a=>{a&&s&&o.fired&&N.react!=null&&N.jt<0&&N.fin==null&&(N.jt=0,Ze.whoosh())},o.update=a=>{if(o.t+=a,!o.fired){if(!o.fs){let h=o.t<1.2?"\xC0 vos marques\u2026":"Pr\xEAts\u2026";Ie.msg!==h&&zt(h,9)}o.t>=o.gun&&(o.fired=!0,Ze.gun(),ic(180,.8),zt("PARTEZ !",1.1),St.taps=[],ac(.16))}let l=o.fired?o.t-o.gun:0;for(let h of ye.players){let u=h.c,d=xs(u)*(i?.93:s?.9:1);if(h.isMe){if(o.fired&&h.fin==null&&h.react!=null){let g=d;i&&h.st<30&&(g*=.55+.45*h.st/30),pc(h,a,g,dc(u)),i&&(h.st=Gt(h.st-Math.pow(h.v/d,3)*(4.4-.22*u.E)*a+(h.v<d*.6?1.5*a:0),0,100))}else h.fin!=null&&(h.v*=Math.exp(-a*1.1));if(h.s+=h.v*a,h.fin==null&&h.s>=t){h.fin=Math.max(.01,l+h.pen-(h.s-t)/Math.max(h.v,1)),Ze.cheer(2.2,.35),Ze.clap(2,30,.15);let g=1;ye.players.forEach(p=>{p!==h&&(p.cpu&&p.cpuPerf<h.fin||!p.cpu&&p.fin!=null&&p.fin<h.fin)&&g++}),zt(Xn(h.fin)+` s
`+(g===1?"\u{1F947} 1er !":g+"e"),3),setTimeout(()=>{Be===o&&so(h.fin)},2600)}}else if(h.cpu){let g=l-h.cr;if(g>0)if(g<h.cpuPerf-h.cr){let p=h.vc*(g-h.tau*(1-Math.exp(-g/h.tau)));h.v=(p-h.s)/Math.max(a,.001),h.s=p}else h.v*=Math.exp(-a*1.1),h.s+=h.v*a,h.fin==null&&(h.fin=h.cpuPerf);if(s&&h.jt<0){let p=o.hurd[h.lane];for(;h.hn<p.length&&p[h.hn].s<h.s;)h.hn++;h.hn<p.length&&p[h.hn].s-h.s<2.5&&h.v>3&&(h.jt=0)}}else h.ts+=h.v*a,h.s+=(h.ts-h.s)*Math.min(1,a*10);if(h.jt>=0){h.jt+=a;let g=h.jt/eb;g>=1?(h.jt=-1,h.y=0):h.y=tb(u)*4*g*(1-g)}if(s&&h.isMe){let g=o.hurd[h.lane];for(;h.hn<g.length&&h.s>=g[h.hn].s;){let p=g[h.hn];h.y<1&&(p.down=!0,h.v*=.55,h.knock++,Ze.knock(),ic(150,.7),zt("Haie touch\xE9e !",.8)),h.hn++}}Hu(h,a);let f=r(h.s,Xr(h.lane));ys(h.obj,f.x,h.y,f.z,Math.atan2(f.tx,f.tz));let x=h.s<.05&&(!o.fired||h.isMe&&h.react==null||h.cpu&&l<h.cr||!h.isMe&&!h.cpu&&h.v<.1);At(h.obj,x?"set":s&&(h.jt>=0||h.y>.15)?"hurdle":h.fin!=null&&h.v<2?"idle":"run",h.ph,Gt(h.v/11,0,1))}if(s)for(let h in o.hurd)for(let u of o.hurd[h])u.down&&u.a<1.45&&(u.a=Math.min(1.45,u.a+a*7),u.h.inner.rotation.x=u.a);ye.net&&o.fired&&(o.sendT-=a,o.sendT<=0&&(o.sendT=1/12,Ti({t:"st",id:be.id,s:+N.s.toFixed(2),v:+N.v.toFixed(2),y:+N.y.toFixed(2)}))),Ie.main=o.fired?Xn(N.fin!=null?N.fin:Math.max(0,l+N.pen))+" s":"",Ie.speed=Gt(N.v/xs(N.c),0,1),Ie.speedTxt=Math.round(N.v*3.6)+" km/h",Ie.stam=i?N.st/100:null;let c=r(N.s,Xr(N.lane));!o.fired&&o.t<1.6?ai(c.x-c.tx*7+c.nx*2.5,1.9,c.z-c.tz*7+c.nz*2.5,c.x+c.tx*12,1,c.z+c.tz*12,3):ai(c.x+c.nx*8.5-c.tx*4,2.9,c.z+c.nz*8.5-c.tz*4,c.x+c.tx*3,1.1,c.z+c.tz*3,5)},o}function ib(n){let e=Tt[n].sub,t=N.c,i=e==="jav",s=e==="tj",r=i?ki:Gn,o=i?zi:e==="lj"?Fu:Ql,a=o-(i?26:40),l=i?.74:.98,c={kind:"field",att:0,best:0,ph:"ready",t:0},h=i?Ou("jav"):null;h&&(h.userData.imp=!0),N.obj.visible=!0,Ie.opt=i?36:40,Ie.speedLabel="\xC9lan";function u(){c.att++,Object.assign(c,{ph:"ready",t:0,foul:!1,fl:null,ang:0,seg:0,pend:null,qq3:1,lastOk:!1}),Object.assign(N,{x:a,v:0,y:0,ph:0}),St.taps=[],St.last=null,Ie.angle=null,h&&(N.obj.userData.torso.add(h),h.position.set(-.24,N.obj.userData.torsoL+.2,-.25),h.rotation.set(-.15,0,0)),zt(`Essai ${c.att} / 3`,1.5),co(i?"Alternez \u2190 \u2192 pour l\u2019\xE9lan \xB7 ACTION avant la ligne blanche (maintenir = angle, rel\xE2cher = lancer)":s?"\xC9lan avec \u2190 \u2192 \xB7 ACTION sur la planche, puis ACTION \xE0 chaque appui (cloche-pied, foul\xE9e, saut final : maintenir pour l\u2019angle)":"\xC9lan avec \u2190 \u2192 \xB7 ACTION juste avant la planche blanche (maintenir = angle, rel\xE2cher = sauter)")}function d(){let g=c.ang;if(Ie.angle=null,i){let p=Gt(c.vt/(xs(t)*l),0,1),m=97*(.3+.7*p)*$l(g,36,t.T)*(.82+.018*t.F);c.dist=m;let _=new w;h.getWorldPosition(_),bn.add(h),h.rotation.set(0,0,0),c.jf={x0:_.x,y0:_.y,x1:o+m,T:1+m/32,h:Math.max(2,m*Math.tan(g*Math.PI/180)/4*.8),t:0},h.position.copy(_),c.ph="jfly",c.t=0,Ze.whoosh()}else if(s){let p=c.vt*1.55*.33*c.qq3*$l(g,40,t.T)*kl(t);c.fl={x0:N.x,x1:N.x+p,T:.62,h:.95,t:0,y0:N.y},c.seg=3,c.ph="fly"}else{let p=c.vt*c.vt/9.81*.66*$l(g,40,t.T)*kl(t);c.fl={x0:N.x,x1:Math.max(N.x+1,c.take+p),T:.5+p*.045,h:.55+p*.08,t:0,y0:N.y},c.seg=3,c.ph="fly"}}function f(g){let p=Gt(1-Math.abs(g)/.3,0,1),m=.55+.45*p;zt(p>.8?"Parfait !":p>.5?"Bien":"Bof\u2026",.7),Ze.step(),N.y=0,c.seg===1?(c.seg=2,c.fl={x0:N.x,x1:N.x+c.vt*1.55*.3*m*kl(t),T:.42,h:.45,t:0,y0:0},c.ph="fly",c.pend=null):(c.seg=3,c.qq3=m,c.ph="angle",c.ang=0,St.act||d())}function x(){c.ph="show",c.t=0,N.y=0;let g=i?c.foul?0:c.dist:c.foul?0:Math.max(0,N.x-o);g=+g.toFixed(2);let p=i?o+c.dist:N.x;i?Ze.thud():Ze.sand();let m=qp(g<=0?15022389:g>=c.best?16766287:16777215);if(m.position.set(p,0,r+(i?1.5:1.6)),bn.add(m),Yp(new w(p,0,r),i?"turf":"sand"),c.lastOk=g>0,g>0){let _=g>c.best;_&&(c.best=g),zt(Xn(g)+" m"+(_&&c.att>1?`
Meilleur essai !`:""),2.4),Ze.clap(1.6,26,.16)}else if(c.why==="over"){let _=Math.max(4,Math.round(c.over*100));zt(`FAUTE \u2717
Ton pied a d\xE9pass\xE9 `+(i?"la ligne":"la planche")+" de "+_+` cm.
Appuie un peu plus t\xF4t (zone verte de la jauge).`,3.2)}else c.why==="mordu"?zt(i?`FAUTE \u2717
Ligne franchie`:`FAUTE \u2717
Pas d\u2019appel sur la planche`,2.6):zt("Essai nul \u2717",2.2)}return c.onAct=g=>{if(g)if(c.ph==="run"){if(c.vt=N.v,c.take=N.x,c.over=N.x-o,c.foul=c.over>.03,c.why=c.foul?"over":"",c.foul){let p=new Ee(new Vt(.06,.02,1.2),new at({color:15022389,emissive:5570560}));p.position.set(N.x,.03,r),bn.add(p)}s?(c.seg=1,c.fl={x0:N.x,x1:N.x+c.vt*1.55*.37*kl(t),T:.45,h:.55,t:0,y0:0},c.ph="fly",c.pend=null,Ze.step()):(c.ph="angle",c.ang=0)}else c.ph==="fly"&&s&&c.seg<3&&c.pend==null?c.pend=Math.min(.3,c.fl.T-c.fl.t):c.ph==="wait"&&f(-c.t);else c.ph==="angle"&&d()},c.update=g=>{switch(c.t+=g,c.ph){case"ready":N.v=0,At(N.obj,"idle"),St.taps.length&&(c.ph="run");break;case"run":pc(N,g,xs(t)*l,dc(t)),N.x+=N.v*g,Hu(N,g),At(N.obj,i?"jrun":"run",N.ph,Gt(N.v/11,0,1)),N.x>o+(i?1:.6)&&(c.foul=!0,Ze.buzz(),c.why="mordu",i?(zt(`FAUTE !
Tu as franchi la ligne blanche sans lancer.
Appuie sur ACTION avant la ligne.`,3),c.dist=0,c.ph="show",c.t=0,c.lastOk=!1):(zt(`MORDU !
Tu as couru au-del\xE0 de la planche sans appuyer.`,2.2),c.vt=N.v,c.fl={x0:N.x,x1:N.x+2.2,T:.45,h:.4,t:0,y0:0},c.seg=3,c.ph="fly"));break;case"angle":St.act&&(c.ang=Math.min(85,c.ang+82*g)),N.x+=N.v*g*(i?.08:.2),i?At(N.obj,"windup"):(N.y=Math.min(.45,N.y+g*1.1),At(N.obj,"hop")),Ie.angle=c.ang,c.ang>=85&&d();break;case"fly":{let p=c.fl;p.t+=g;let m=Math.min(1,p.t/p.T);N.x=gn(p.x0,p.x1,m),N.y=gn(p.y0,0,m)+p.h*4*m*(1-m),At(N.obj,s&&c.seg<3?"hop":m>.85?"land":"air"),m>=1&&(s&&c.seg<3?c.pend!=null?f(c.pend):(c.ph="wait",c.t=0,N.y=0):x());break}case"wait":N.y=0,At(N.obj,"land"),c.t>.3&&f(.3);break;case"jfly":{let p=c.jf;p.t+=g;let m=Math.min(1,p.t/p.T),_=b=>new w(gn(p.x0,p.x1,b),gn(p.y0,0,b)+p.h*4*b*(1-b),r),v=_(m);h.position.copy(v),h.lookAt(_(Math.min(1.02,m+.01))),m>=1&&(h.position.y=.4,x()),N.v*=Math.exp(-g*3),N.x+=N.v*g,At(N.obj,c.t<.5?"throw":"idle");break}case"show":N.v=0,At(N.obj,c.lastOk&&c.t>.6?"joy":c.t>.6||i?"idle":"land"),c.t>3.2&&(c.att<3?u():(c.ph="done",so(c.best)));break}if(Ie.board=c.ph==="run"||c.ph==="ready"?{d:o-N.x,label:i?"Ligne de lancer":"Planche d\u2019appel",g:[0,.6]}:null,ys(N.obj,N.x,N.y,r,Math.PI/2),Ie.speed=Gt(N.v/xs(t),0,1),Ie.speedTxt=Math.round(N.v*3.6)+" km/h",Ie.main=c.best>0?"Meilleur : "+Xn(c.best)+" m":"",c.ph==="jfly"||i&&c.ph==="show"&&c.dist>0){let p=h.position;ai(p.x-9,3+p.y*.45,r+13,p.x+3,p.y*.55,r,3)}else ai(N.x-2.5,2.5,r+7.5,N.x+4,1,r,c.ph==="fly"?3.5:5)},u(),c}function sb(n){let e=Tt[n].sub,t=N.c,i=e==="discus",s=i?1.25:1.067,r=i?72.5:22.8,o=i?37:40,a={kind:"field",att:0,best:0,ph:"ready",t:0},l=Ou(e);l.userData.imp=!0,N.obj.visible=!0,Ie.opt=o,Ie.speedLabel="Puissance";function c(){a.att++,Object.assign(a,{ph:"ready",t:0,foul:!1,rot:0,ang:0,pw:0,lastOk:!1}),Object.assign(N,{x:rt.x-s*.6,v:0,y:0,ph:0}),St.taps=[],St.last=null,Ie.angle=null,N.obj.userData.handR.add(l),l.position.set(0,-.06,.04),l.rotation.set(i?Math.PI/2:0,0,0),zt(`Essai ${a.att} / 3`,1.5),co("Alternez \u2190 \u2192 pour tourner et prendre de la puissance \xB7 ACTION pour lancer (maintenir = angle, rel\xE2cher = l\xE2cher l\u2019engin)")}function h(){let u=a.ang;Ie.angle=null;let d=r*(.3+.7*a.pw)*$l(u,o,t.T)*(.82+.018*t.F)*(.97+.006*t.T);a.dist=d;let f=new w;l.getWorldPosition(f),bn.add(l),l.position.copy(f),a.jf={x0:f.x,y0:f.y,x1:rt.x+s+d,T:i?.9+d/28:.55+d/14,h:Math.max(1,d*Math.tan(u*Math.PI/180)/4*(i?.6:.9)),t:0},a.ph="fly",a.t=0,Ze.whoosh()}return a.onAct=u=>{u&&a.ph==="spin"?(a.ph="angle",a.ang=0,a.pw=Gt(N.v/10,0,1)):!u&&a.ph==="angle"&&h()},a.update=u=>{a.t+=u;let d=-Math.PI/2;switch(a.ph){case"ready":At(N.obj,"idle"),N.v=0,St.taps.length&&(a.ph="spin",a.t=0);break;case"spin":pc(N,u,10,dc(t)*1.2),a.pw=Gt(N.v/10,0,1),a.rot+=(2.5+10*a.pw)*u,N.x=gn(rt.x-s*.6,rt.x+s*.4,Gt(a.t/3.2,0,1)),At(N.obj,"spin"),d=-Math.PI/2+a.rot,a.t>3.4&&(a.foul=!0,a.dist=0,zt(`FAUTE !
Tu es rest\xE9 plus de 3 s dans le cercle.
Appuie sur ACTION plus t\xF4t pour lancer.`,3),Ze.buzz(),a.ph="show",a.t=0);break;case"angle":St.act&&(a.ang=Math.min(85,a.ang+80*u)),At(N.obj,"windup"),d=Math.PI/2,Ie.angle=a.ang,a.ang>=85&&h();break;case"fly":{let f=a.jf;f.t+=u;let x=Math.min(1,f.t/f.T);if(l.position.set(gn(f.x0,f.x1,x),gn(f.y0,0,x)+f.h*4*x*(1-x)+(i?.02:.09),rt.z),i&&(l.rotation.y+=u*20,l.rotation.z=.25),At(N.obj,a.t<.5?"throw":"idle"),d=Math.PI/2,x>=1){a.ph="show",a.t=0,Ze.thud();let g=+a.dist.toFixed(2);a.lastOk=g>0;let p=qp(g>=a.best?16766287:16777215);p.position.set(rt.x+s+g,0,rt.z+1.2),bn.add(p),Yp(new w(rt.x+s+g,0,rt.z),"turf");let m=g>a.best;m&&(a.best=g),zt(Xn(g)+" m"+(m&&a.att>1?`
Meilleur essai !`:""),2.4),Ze.clap(1.6,26,.16)}break}case"show":d=Math.PI/2,At(N.obj,a.lastOk&&a.t>.6?"joy":"idle"),a.t>2.6&&(a.att<3?c():(a.ph="done",so(a.best)));break}if(ys(N.obj,N.x,0,rt.z,d),Ie.speed=a.ph==="spin"||a.ph==="angle"?a.pw:null,Ie.speedTxt="",Ie.main=a.best>0?"Meilleur : "+Xn(a.best)+" m":"",a.ph==="fly"||a.ph==="show"&&!a.foul){let f=l.position;ai(f.x-6,2.6+f.y*.4,rt.z+(i?15:9),f.x+3,f.y*.5,rt.z,3)}else ai(rt.x-2.5,2.6,rt.z+7,rt.x+2,1.2,rt.z,4)},c(),a}function rb(n){let e=Tt[n].sub==="pv",t=N.c,i=e?sm:im,s=e?si:Mi,r=e?Bt+.6:qn,o=e?Bt-3.4:qn-1.3,a=e?Bt-36:qn-15,l=e?.92:.66,c=e?io:no,h=e?.8:.6,u={kind:"height",hi:0,fails:0,best:0,ph:"ready",t:0,ok:!1},d=e?Ou("pole"):null;d&&(d.userData.imp=!0);let f=null,x=d?d.children[0].material:null;N.obj.visible=!0,Ie.speedLabel="\xC9lan";let g=new Ee(new hn(.12,e?1.22:2.2),new at({color:16766464,roughness:.5}));g.rotation.x=-Math.PI/2,g.position.set(o,.03,s),bn.add(g);let p=()=>u.hi<i.length?i[u.hi]:+(i[i.length-1]+.05*(u.hi-i.length+1)).toFixed(2),m=A=>{if(e)return s;let D=o-7;if(A<D)return s+3.2;let y=Gt((A-D)/7,0,1);return s+3.2*(1-y)*(1-y)};function _(){Object.assign(u,{ph:"ready",t:0,ok:!1,up:null,barFall:0,lk:1,why:""}),Object.assign(N,{x:a,v:0,y:0,ph:0}),St.taps=[],St.last=null,c.position.set(r,p(),s),c.rotation.set(0,0,0),f&&(bn.remove(f),f.geometry.dispose(),f=null),d&&(d.visible=!0,N.obj.userData.torso.add(d),d.position.set(-.25,.3,.15),d.rotation.set(1,0,0),d.scale.set(1,1,1)),zt(`Barre \xE0 ${Xn(p())} m
Essai ${u.fails+1} / 3`,2),co(e?"\xC9lan avec \u2190 \u2192 \xB7 ACTION sur le rep\xE8re jaune pour planter la perche \xB7 ACTION en haut pour la pouss\xE9e":"\xC9lan avec \u2190 \u2192 \xB7 ACTION sur le rep\xE8re jaune (appel) \xB7 ACTION au sommet du saut pour cambrer le dos"),K("#hBtns").classList.remove("hidden")}function v(){u.ok?(u.best=p(),u.hi++,u.fails=0):u.fails++,u.fails>=3?(u.ph="done",K("#hBtns").classList.add("hidden"),so(u.best)):_()}u.pass=()=>{u.ph==="ready"&&(u.hi++,Ze.beep(660),_())},u.stop=()=>{Be.over||(u.ph="done",K("#hBtns").classList.add("hidden"),so(u.best))},u.onAct=A=>{if(A){if(u.ph==="run"){let D=N.x-o,y=Gt(1-Math.abs(D)/1.1,0,1),S=Gt(N.v/(xs(t)*l),0,1),U=e?2.75+2.9*S*(.35+.65*y)+.05*(t.S-5)+.03*(t.T-5)+vt(-.03,.03):1.22+.95*S*(.35+.65*y)+.02*(t.S-5)+.01*(t.T-5)+vt(-.02,.02);u.up={t:0,T:e?1.9:1.2,x0:N.x,z0:m(N.x),apex:e?.6:.45,q1:y,pvv:S,d:D,q2:0,pressed:!1,hb:U,decided:!1,peak:Math.max(1.25,Math.min(U+.05,p()+.12))},u.ph="up",u.t=0,Ze.step(),zt(y>.8?"Appel parfait !":y>.5?D<0?"Appel un peu t\xF4t":"Appel un peu tard":D<0?"Appel trop t\xF4t !":"Appel trop tard !",.7),d&&(d.visible=!1)}else if(u.ph==="up"&&!u.up.pressed){let D=u.up,y=D.t/D.T;D.pressed=!0,D.q2=Gt(1-Math.abs(y-D.apex)/.14,0,1),zt(e?D.q2>.6?"Belle pouss\xE9e !":y<D.apex?"Pouss\xE9e trop t\xF4t":"Pouss\xE9e trop tard":D.q2>.6?"Belle cambrure !":y<D.apex?"Cambrure trop t\xF4t":"Cambrure trop tard",.7)}}};let b=new w,P=new w;function R(A,D){let y=new w(Bt,.02,s),S=A.clone().sub(y),U=S.length();S.normalize();let V=new w(S.y,-S.x,0),Y=y.clone().add(A).multiplyScalar(.5).addScaledVector(V,D*U*.32),C=new Pr(y,Y,A);f&&(bn.remove(f),f.geometry.dispose()),f=new Ee(new Sl(C,24,.024,8,!1),x),f.castShadow=!0,bn.add(f)}return u.update=A=>{u.t+=A;let D=N.obj.userData,y=Math.PI/2,S=0,U=0,V=s;switch(u.ph){case"ready":N.v=0,At(N.obj,"idle"),V=m(N.x),St.taps.length&&(u.ph="run",K("#hBtns").classList.add("hidden"));break;case"run":{if(pc(N,A,xs(t)*l,dc(t)),N.x+=N.v*A,Hu(N,A),At(N.obj,e?"carry":"run",N.ph,Gt(N.v/11,0,1)),V=m(N.x),!e){let Y=m(N.x+.05)-V;y=Math.atan2(.05,Y)}e&&(d.rotation.x=gn(1,1.42,Gt((N.x-a)/(o-a),0,1))),N.x>o+1.2&&(u.ok=!1,u.ph="show",u.t=0,u.why="refus",zt(`REFUS !
Tu n\u2019as pas appuy\xE9 sur le rep\xE8re jaune`,2.6),Ze.buzz());break}case"up":{let Y=u.up;Y.t+=A;let C=Math.min(1,Y.t/Y.T),B=Y.apex+.14;if(!Y.decided&&C>=B){Y.decided=!0;let W=Y.hb+(e?.35:.12)*Y.q2;u.ok=W>=p(),u.ok?Ze.cheer(1.6,.3):(u.barFall=.001,Ze.clang(),ic(200,.6),u.why=Y.q1<.5?Y.d<0?"appel trop t\xF4t":"appel trop tard":Y.q2<.4?e?"pouss\xE9e rat\xE9e (appuie en haut du saut)":"cambrure rat\xE9e (appuie au sommet)":Y.pvv<.75?"pas assez de vitesse":"il manquait quelques centim\xE8tres")}if(Y.decided&&!u.ok&&(u.lk=Math.max(0,u.lk-A*6)),e){let W=[[0,Y.x0,1],[.12,Bt-2.7,1.45],[.32,Bt-1.6,2.5],[.5,Bt-.75,Y.peak-1],[.6,Bt-.2,Y.peak-.45],[.72,r+.15,Y.peak],[1,Bt+2.9,h+.25]],J=0;for(;J<W.length-2&&C>W[J+1][0];)J++;let[Z,$,ee]=W[J],[se,xe,X]=W[J+1],Q=mn((C-Z)/(se-Z));N.x=gn($,xe,Q);let ve=gn(ee,X,Q);if(N.y=ve-D.leg,Tp(N.obj,[[0,"vault"],[.12,"vault"],[.3,"vRock"],[.42,"vRock"],[.55,"vExtend"],[.62,"vExtend"],[.72,"vOver"],[.88,"flopKick"],[1,"flop"]],C),S=C<.12?-.25*mn(C/.12):C<.55?-.25-2.85*mn((C-.12)/.43):C<.72?-3.1-.7*mn((C-.55)/.17):-3.8-.9*mn((C-.72)/.28),U=Math.PI*mn((C-.48)/.14),C<.6){ys(N.obj,N.x,N.y,V,y),D.body.rotation.set(S,U,0),N.obj.updateMatrixWorld(!0),D.handL.getWorldPosition(b),D.handR.getWorldPosition(P);let we=b.add(P).multiplyScalar(.5);we.z=s;let Te=C<.12?.45*mn(C/.12):C<.32?.45+.1*mn((C-.12)/.2):C<.55?.55*(1-mn((C-.32)/.23)):0;R(we,Te),u.poleDir=we.clone().sub(new w(Bt,.02,s)).normalize(),u.poleLen=we.distanceTo(new w(Bt,.02,s))}else if(u.poleDir){let we=Math.atan2(-u.poleDir.x,u.poleDir.y),Te=Math.min(1.45,we+(C-.6)*5.5),F=Math.max(4.2,u.poleLen);R(new w(Bt-Math.sin(Te)*F,.02+Math.cos(Te)*F,s),0)}}else{let W=r+2.2;N.x=C<Y.apex?gn(Y.x0,r,mn(C/Y.apex)):gn(r,W,mn((C-Y.apex)/(1-Y.apex))),V=gn(Y.z0,s,mn(C/.3));let J=C<Y.apex?gn(1,Y.peak,Math.sin(C/Y.apex*Math.PI/2)):gn(Y.peak,h+.2,Math.pow((C-Y.apex)/(1-Y.apex),1.6));Tp(N.obj,[[0,"flopTake"],[.22,"flopTake"],[.38,"flopArch"],[.5,"flopArch"],[.66,"flopKick"],[.86,"flopLand"],[1,"flopLand"]],C),y=gn(Math.PI/2,-Math.PI/2,mn(C/.32)),S=-Math.PI/2*mn((C-.08)/.34)-.35*mn((C-.75)/.25),N.y=J-D.leg}u.endRy=S,u.endTw=U,u.endYaw=y,C>=1&&(u.ph="show",u.t=0,Ze.mat());break}case"show":u.t<.9&&u.up?(At(N.obj,"flopLand"),S=u.endRy,y=u.endYaw,U=u.endTw,N.y=h+.18-D.leg):u.up?(At(N.obj,u.ok?"joy":"idle"),N.y=h,y=e?Math.PI*.4:-Math.PI*.1):(At(N.obj,"idle"),N.v*=.9,V=m(N.x)),u.t>.9&&u.t-A<=.9&&!u.ok&&u.why&&zt((u.why==="refus"?"REFUS":"Barre tomb\xE9e")+`
`+(u.why==="refus"?"Appuie sur ACTION sur le rep\xE8re jaune":u.why),2.2),u.t>2.8&&v();break}if(u.barFall>0&&(u.barFall+=A,c.position.y=Math.max(h+.05,p()-6*u.barFall*u.barFall),c.position.x=r+Math.min(1.2,u.barFall*2.5),c.rotation.z=-Math.min(.5,u.barFall)),ys(N.obj,N.x,N.y,V,y),D.body.rotation.set(S,U,0),u.ph==="up"&&u.lk>0&&XM(N.obj,r,p(),u.lk),Ie.speed=u.ph==="run"?Gt(N.v/(xs(t)*l),0,1):null,Ie.speedTxt="",Ie.board=u.ph==="run"?{d:o-N.x,label:e?"Rep\xE8re de plantage":"Rep\xE8re d\u2019appel"}:null,Ie.main=`Barre ${Xn(p())} m \xB7 ${"\u2717".repeat(Math.min(3,u.fails))}${"\u25CB".repeat(Math.max(0,3-u.fails))}`+(u.best?` \xB7 Meilleur ${Xn(u.best)} m`:""),u.ph==="up"||u.ph==="show"){let Y=e?Math.min(N.x,r+.5):Math.min(N.x,r+.8),C=Math.max(.6,N.y+(N.obj.userData.leg||.9));ai(Y-1.6,C*.75+1.1,s+(e?7.2:5.6),Y+.6,C*.9+.2,s,e?3.5:4)}else ai(N.x-2.5,2.4,V+8,N.x+4,1.2,s,5)},_(),u}var Xi=new Zt;Le.add(Xi);Xi.visible=!1;var Zl=qe/2-28,Jl=-7,Du=[[0,1,16766287],[-1.6,.7,13621468],[1.6,.45,14128475]];Du.forEach(([n,e,t],i)=>{Ot(1.5,e,1.5,Lt(t),n,e/2,0,Xi);let s=Tn(64,64,o=>{o.fillStyle="#fff",o.font="bold 48px Arial",o.textAlign="center",o.fillText(i+1,32,50)}),r=new Ee(new hn(.8,.8),new Sn({map:s,transparent:!0}));r.position.set(n,e/2,.76),Xi.add(r)});Xi.position.set(Zl,0,Jl);var Uu=[];function lm(n){Xi.visible=!0,lc(),xc(),ye.players.forEach(e=>{e.obj.visible=!1,e.obj.userData.body.rotation.set(0,0,0)}),Uu=n.slice(0,3),Uu.forEach((e,t)=>{e.obj.visible=!0,ys(e.obj,Zl+Du[t][0],Du[t][1],Jl,0)}),ai(Zl+1.5,2.6,Jl+7.5,Zl,1.5,Jl,2.5)}function ab(n,e,t){let i=e===void 0,s=t===void 0;if(i||s)return i-s;let r=!(e>0),o=!(t>0);return r||o?r-o:Tt[n].lower?e-t:t-e}function Kr(){if(!ye)return;let n=ye.events[ye.idx],e=Tt[n],t=ye.mode==="deca",i=ye.players.every(h=>h.perf[n]!==void 0);Pe=i?"results":"wait",i&&K("#hud").classList.add("hidden"),qi("results"),i||K("#hud").classList.remove("hidden");let s=ye.players.slice().sort((h,u)=>ab(n,h.perf[n],u.perf[n]));K("#rTitle").textContent=e.ic+" "+e.nom,K("#rSub").textContent=t?`D\xE9cathlon \xB7 \xE9preuve ${ye.idx+1} / 10`:"\xC9preuve individuelle";let r='<table class="rec"><tr><th>#</th><th>Athl\xE8te</th><th>Perf.</th><th>Points</th>'+(t?"<th>Total</th>":"")+"</tr>";s.forEach((h,u)=>{let d=h.perf[n];r+=`<tr class="${h.isMe?"me":""}"><td>${d===void 0?"\u2026":["\u{1F947}","\u{1F948}","\u{1F949}"][u]||u+1}</td><td><b>${bt(h.name)}</b><br><small class="muted">${bt(h.c.nom)}</small></td><td class="v">${d===void 0?"en cours\u2026":bt(yi(n,d))}</td><td>${d===void 0?"":h.pts[n]}</td>`+(t?`<td><b>${Ws(h)}</b></td>`:"")+"</tr>"}),r+="</table>";let o=rc(n);r+=`<p class="muted" style="text-align:center">\u{1F3C6} Record du monde du jeu : ${o?`<b style="color:#ffd54f">${bt(yi(n,o.score))}</b> par ${bt(o.joueur)}${o.remarque?" ("+bt(o.remarque.replace(/^Perso : /,""))+")":""}`:"aucun pour l\u2019instant"}</p>`,K("#rBody").innerHTML=r;let a=!ye.net||be.host,l=K("#rBtns");l.innerHTML="";let c=(h,u,d)=>{let f=document.createElement("button");f.textContent=h,u&&(f.className=u),f.onclick=()=>{vn(),d()},l.appendChild(f)};if(K("#rWait").textContent=i?a?"":"L\u2019h\xF4te va lancer la suite\u2026":"En attente de : "+ye.players.filter(h=>h.perf[n]===void 0).map(h=>h.name).join(", ")+"\u2026",i){if(a)if(t)if(ye.idx<9){let h=Tt[ye.events[ye.idx+1]];c(`\xC9preuve suivante : ${h.ic} ${h.nom} \u25B6`,"gold",()=>Rp(ye.idx+1))}else c("\u{1F3C5} Classement final du d\xE9cathlon","gold",ob);else c("\u{1F501} Rejouer","gold",()=>Rp(ye.idx)),c(ye.net?"\u21A9 Salon (changer d\u2019\xE9preuve)":"\u21A9 Changer d\u2019\xE9preuve",null,ye.net?pm:Ei);lm(s.filter(h=>h.perf[n]>0)),bi("podium"),ac(.1),oo([e.nom.toUpperCase(),...s.slice(0,6).map((h,u)=>`${u+1}. ${h.name.slice(0,16).padEnd(17)}${yi(n,h.perf[n])}`)])}c(ye.net?"Quitter":"Menu",null,Ei),mc()}function Rp(n){let e=vt(2.4,3.4);ye.net&&Ti({t:"brief",idx:n}),ao(n,()=>{ye.net&&Ti({t:"ev",idx:n,gun:e}),vc(n,e)})}function ob(){ye.net&&Ti({t:"final"}),cm()}function cm(){if(!ye)return;Pe="final",qi("results");let n=ye.players.slice().sort((r,o)=>Ws(o)-Ws(r));K("#rTitle").textContent="\u{1F3C5} D\xE9cathlon \u2013 classement final",K("#rSub").textContent="Bar\xE8me officiel (triple saut : bar\xE8me adapt\xE9)";let e='<table class="rec"><tr><th>#</th><th>Athl\xE8te</th><th>Total</th></tr>';n.forEach((r,o)=>{e+=`<tr class="${r.isMe?"me":""}"><td>${["\u{1F947}","\u{1F948}","\u{1F949}"][o]||o+1}</td><td><b>${bt(r.name)}</b><br><small class="muted">${bt(r.c.nom)}</small></td><td class="v">${Ws(r).toLocaleString("fr-FR")} pts</td></tr>`}),e+='</table><h3>Ton d\xE9tail</h3><table class="rec"><tr><th>\xC9preuve</th><th>Perf.</th><th>Points</th></tr>',ye.events.forEach(r=>{e+=`<tr><td>${Tt[r].ic} ${bt(Tt[r].nom)}</td><td class="v">${bt(yi(r,N.perf[r]))}</td><td>${N.pts[r]||0}</td></tr>`});let t=rc("deca");e+=`</table><p class="muted" style="text-align:center">\u{1F3C6} Record du monde du d\xE9cathlon : ${t?`<b style="color:#ffd54f">${bt(yi("deca",t.score))}</b> par ${bt(t.joueur)}`:"aucun pour l\u2019instant"}</p>`,K("#rBody").innerHTML=e,K("#rWait").textContent="";let i=K("#rBtns");i.innerHTML="";let s=(r,o,a)=>{let l=document.createElement("button");l.textContent=r,o&&(l.className=o),l.onclick=()=>{vn(),a()},i.appendChild(l)};if(ye.net?be.host&&s("\u21A9 Retour au salon","gold",pm):s("\u{1F501} Nouveau d\xE9cathlon","gold",()=>{let r=xn;gc()}),s(ye.net?"Quitter":"Menu",null,Ei),!ye.finalSent){ye.finalSent=!0;let r=Ws(N);r>0&&zp("deca",r,"Perso : "+N.c.nom)}lm(n),bi("podium"),Ze.cheer(3,.45),Ze.clap(3,50,.2),oo(["D\xC9CATHLON \u2013 FINAL",...n.slice(0,6).map((r,o)=>`${o+1}. ${r.name.slice(0,16).padEnd(17)}${Ws(r)} pts`)])}var Cp=null;function Pp(n,e,t,i){let s=K("#nwr");s.classList.add("hidden"),s.offsetWidth,s.classList.remove("hidden"),s.classList.toggle("small",!n),K("#nwrT").textContent=n?"NEW WORLD RECORD !":`TOP 5 MONDIAL ! (${i}e)`,K("#nwrTxt").textContent=`${ds(e)} \xB7 ${yi(e,t)} \xB7 ${Yn}${N?" ("+N.c.nom+")":""}`,ja={t:n?"NEW WORLD RECORD !":"TOP 5 ! ("+i+"e)",s:K("#nwrTxt").textContent,until:Jr()+(n?6:3.5)},n?(ic(600,1),Ze.fanfare(),Ze.clap(5,70,.3),Ze.cheer(3.5,.55),Lp(140)):(Ze.clap(2.6,45,.22),Ze.cheer(1.8,.3),Lp(50)),clearTimeout(Cp),Cp=setTimeout(()=>s.classList.add("hidden"),n?6e3:3500)}function Lp(n){let e=["#ffd54f","#e53935","#43a047","#1e88e5","#fff","#ff9800","#ab47bc"];for(let t=0;t<n;t++){let i=document.createElement("div");i.className="conf",i.style.left=Math.random()*100+"vw",i.style.background=e[t%e.length];let s=2.5+Math.random()*3;i.style.animationDuration=s+"s",i.style.animationDelay=Math.random()*1.2+"s",document.body.appendChild(i),setTimeout(()=>i.remove(),(s+1.5)*1e3)}}function Ei(){_c(),ea(),Pe="menu",document.body.classList.remove("playing"),K("#quit").classList.add("hidden"),qi("menu"),K("#nwr").classList.add("hidden"),bi("menu"),ac(.05),yc(),Wi(),Bp(),oo(["ATHL\xC9TISME","Bienvenue au stade !","10 \xE9preuves \xB7 D\xE9cathlon"])}var be={peer:null,host:!1,conns:new Map,conn:null,code:"",id:"me",players:[],mode:"train",ev:"100",on:!1,cnt:0},lb=()=>{let n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",e="";for(let t=0;t<5;t++)e+=n[Math.floor(Math.random()*n.length)];return e};function _c(){be.on=!1;try{be.peer&&be.peer.destroy()}catch{}be.peer=null,be.conns=new Map,be.conn=null,be.host=!1,be.id="me"}function Ti(n){if(be.on)if(be.host)for(let e of be.conns.values())e.open&&e.send(n);else be.conn&&be.conn.open&&be.conn.send(n)}function Ip(n,e){for(let[t,i]of be.conns)t!==e&&i.open&&i.send(n)}function Wn(n){K("#status").textContent=n}function ho(){K("#lcode").textContent=be.code||"-----",K("#lplayers").innerHTML=be.players.map(t=>`<div class="pl">${t.id==="h"?"\u{1F451} ":""}<b>${bt(t.name)}</b> \u2014 ${bt((Rn[t.ch]||Rn[0]).nom)}${t.id===be.id?' <span class="muted">(vous)</span>':""}</div>`).join("")||'<p class="muted">\u2026</p>';let n=K("#lmodes");n.innerHTML="",[["train","\u{1F3AF} \xC9preuve individuelle"],["deca","\u{1F3C5} D\xE9cathlon"]].forEach(([t,i])=>{let s=document.createElement("button");s.textContent=i,s.className=be.mode===t?"sel":"",s.disabled=!be.host,s.onclick=()=>{be.mode=t,ro()},n.appendChild(s)});let e=K("#levs");e.innerHTML="",be.mode==="train"&&Hi.forEach(t=>{let i=document.createElement("button");i.textContent=Tt[t].ic+" "+Tt[t].nom,i.className=be.ev===t?"sel":"",i.disabled=!be.host,i.onclick=()=>{be.ev=t,ro()},e.appendChild(i)}),K("#lhint").textContent=be.host?"(vous choisissez)":"(choisi par l\u2019h\xF4te)",K("#lstart").style.display=be.host?"":"none"}function ro(){Ti({t:"lobby",players:be.players,mode:be.mode,ev:be.ev}),Pe==="lobby"&&ho()}function hm(){vn(),_c(),ea(),be.host=!0,be.on=!0,be.code=lb(),be.id="h",be.mode=An,be.ev=gs,be.cnt=0,be.players=[{id:"h",name:Yn,ch:xn}],Pe="lobby",ho(),qi("lobby"),Wn("Cr\xE9ation de la partie\u2026");let n=be.peer=new Peer("athletisme-"+be.code);n.on("open",()=>Wn("Partie pr\xEAte ! Partagez le code avec vos amis.")),n.on("error",e=>{e.type==="unavailable-id"?hm():Wn("Erreur r\xE9seau : "+e.type)}),n.on("connection",e=>{e.on("data",t=>cb(e,t)),e.on("close",()=>{if(!e.pid)return;be.conns.delete(e.pid);let t=be.players.find(i=>i.id===e.pid);be.players=be.players.filter(i=>i.id!==e.pid),Ti({t:"left",id:e.pid}),um(e.pid),Pe==="lobby"&&ro(),t&&Wn(t.name+" est parti.")})})}function um(n){if(!ye)return;let e=ye.players.find(t=>t.id===n);e&&(Le.remove(e.obj),ye.players=ye.players.filter(t=>t!==e),be.host&&(Pe==="wait"||Pe==="results")?Gu():Pe==="wait"&&Kr(),mc())}function cb(n,e){if(e.t==="hello"){if(Pe!=="lobby"){n.send({t:"busy"}),setTimeout(()=>n.close(),600);return}if(be.players.length>=8){n.send({t:"full"}),setTimeout(()=>n.close(),600);return}let t="p"+ ++be.cnt;n.pid=t,be.conns.set(t,n),be.players.push({id:t,name:String(e.name||"Joueur").slice(0,16),ch:Gt(e.ch|0,0,Rn.length-1)}),n.send({t:"welcome",id:t,code:be.code}),ro()}else e.t==="st"?(e.id=n.pid,dm(e),Ip(e,n.pid)):e.t==="res"&&(e.id=n.pid,Ip(e,n.pid),fm(e),Gu())}function fm(n){if(!ye)return;let e=ye.players.find(t=>t.id===n.id);!e||ye.events[ye.idx]!==n.ev||(ec(e,n.ev,n.perf),e.fin=n.perf,mc(),Pe==="wait"&&Kr())}function dm(n){if(!ye||!Be)return;let e=ye.players.find(t=>t.id===n.id);!e||e.isMe||(e.ts=n.s,e.s===0&&n.s>3&&(e.s=n.s),e.v=n.v,e.y=n.y)}function Gu(){if(!ye)return;let n=ye.events[ye.idx];N.perf[n]!==void 0&&(ye.players.every(e=>e.perf[n]!==void 0)&&Ti({t:"evres",idx:ye.idx,res:ye.players.map(e=>({id:e.id,perf:e.perf[n]}))}),Kr())}function pm(){ea(),Pe="lobby",qi("lobby"),document.body.classList.remove("playing"),K("#quit").classList.add("hidden"),bi("menu"),ho(),ro(),Wn("Choisissez le mode puis lancez.")}function Wu(){if(!be.host||Pe!=="lobby")return;let n=be.mode==="deca"?Hi.slice():[be.ev],e=vt(2.4,3.4),t={t:"start",mode:be.mode,events:n,players:be.players,gun:e};Ti(t),mm(t)}function mm(n){vn(),om(n.mode,n.events,n.players,!0),be.host?ao(0,()=>{Ti({t:"ev",idx:0,gun:n.gun}),vc(0,n.gun)}):ao(0,null,!0)}function gm(n){if(n=String(n||"").toUpperCase().trim(),n.length<4){Dp("Entrez le code de la partie.");return}vn(),_c(),ea(),be.on=!0,be.code=n,be.players=[],Pe="lobby",ho(),qi("lobby"),Wn("Connexion\u2026");let e=be.peer=new Peer;e.on("open",()=>{let t=be.conn=e.connect("athletisme-"+n,{reliable:!0});t.on("open",()=>{t.send({t:"hello",name:Yn,ch:xn}),Wn("Connect\xE9 ! En attente du lancement par l\u2019h\xF4te\u2026")}),t.on("data",hb),t.on("close",()=>{be.on&&(Ei(),Dp("L\u2019h\xF4te a quitt\xE9 la partie."))})}),e.on("error",t=>Wn(t.type==="peer-unavailable"?"Code introuvable \u{1F615} V\xE9rifiez le code.":"Erreur r\xE9seau : "+t.type))}function hb(n){switch(n.t){case"welcome":be.id=n.id;break;case"lobby":be.players=n.players,be.mode=n.mode,be.ev=n.ev,Pe!=="lobby"&&(ea(),Pe="lobby",qi("lobby"),document.body.classList.remove("playing"),K("#quit").classList.add("hidden"),bi("menu"),Wn("En attente du lancement par l\u2019h\xF4te\u2026")),ho();break;case"start":mm(n);break;case"ev":ye&&vc(n.idx,n.gun);break;case"brief":ye&&ao(n.idx,null,!0);break;case"st":dm(n);break;case"res":fm(n);break;case"evres":if(ye){let e=ye.events[n.idx];n.res.forEach(t=>{let i=ye.players.find(s=>s.id===t.id);i&&!i.isMe&&ec(i,e,t.perf)}),N.perf[e]!==void 0&&Kr()}break;case"final":cm();break;case"left":um(n.id);break;case"busy":Wn("Une partie est en cours, r\xE9essayez quand l\u2019h\xF4te sera revenu au salon.");break;case"full":Wn("Partie compl\xE8te (8 joueurs maximum).");break}}function Dp(n){K("#menuMsg").textContent=n}function ub(n,e){let t=UM(e);if(t){let m=n.getContext("2d"),_=m.createLinearGradient(0,0,0,n.height);_.addColorStop(0,"#d9f1ff"),_.addColorStop(1,"#7cc0ff"),m.fillStyle=_,m.fillRect(0,0,n.width,n.height),m.fillStyle="rgba(255,255,255,.5)",m.beginPath(),m.ellipse(n.width/2,n.height-8,n.width*.28,7,0,0,7),m.fill(),m.drawImage(t,0,0,n.width,n.height);return}let i=n.getContext("2d"),s=n.width,r=n.height;i.clearRect(0,0,s,r);let o=i.createLinearGradient(0,0,0,r);o.addColorStop(0,"#2a4a9a"),o.addColorStop(1,"#0f1d44"),i.fillStyle=o,i.fillRect(0,0,s,r);let a=(e.taille-1.5)/.55,l=r*(.62+.3*a),c=e.carrure,h=s/2,u=r-6,d=u-l,f=l*.13,x=l*.46,g=l*.32;i.lineCap="round",i.strokeStyle=e.peau,i.lineWidth=7*c,i.beginPath(),i.moveTo(h-6*c,u-x),i.lineTo(h-9*c,u),i.moveTo(h+6*c,u-x),i.lineTo(h+11*c,u-3),i.stroke(),i.fillStyle=e.short,i.fillRect(h-12*c,u-x-4,24*c,x*.3),i.fillStyle=e.maillot,i.beginPath(),i.roundRect(h-13*c,u-x-g,26*c,g+2,7),i.fill(),i.fillStyle="#fff",i.fillRect(h-6*c,u-x-g*.7,12*c,9),i.strokeStyle=e.peau,i.lineWidth=5.5*c,i.beginPath(),i.moveTo(h-14*c,u-x-g+6),i.lineTo(h-22*c,u-x-g*.35),i.moveTo(h+14*c,u-x-g+6),i.lineTo(h+20*c,u-x-g-8),i.stroke();let p=d+f;if(i.fillStyle=e.peau,i.beginPath(),i.arc(h,p,f,0,7),i.fill(),i.fillStyle=e.cheveux,e.coupe==="afro"?(i.beginPath(),i.arc(h,p-f*.3,f*1.35,Math.PI*.9,Math.PI*2.1),i.fill()):e.coupe!=="chauve"&&(i.beginPath(),i.arc(h,p-f*.15,f*1.05,Math.PI,0),i.fill()),(e.coupe==="queue"||e.coupe==="tresse")&&i.fillRect(h+f*.7,p-f*.4,f*.45,f*(e.coupe==="tresse"?2.2:1.4)),e.coupe==="chignon"&&(i.beginPath(),i.arc(h,p-f*1.25,f*.45,0,7),i.fill()),e.coupe==="herisse")for(let m=-2;m<=2;m++)i.beginPath(),i.moveTo(h+m*f*.4-4,p-f*.8),i.lineTo(h+m*f*.45,p-f*1.6),i.lineTo(h+m*f*.4+4,p-f*.8),i.fill();e.coupe==="carre"&&(i.fillRect(h-f*1.05,p-f*.2,f*.35,f*1.1),i.fillRect(h+f*.7,p-f*.2,f*.35,f*1.1)),e.coupe==="chauve"&&(i.fillRect(h-f*.55,p+f*.3,f*1.1,f*.18),i.beginPath(),i.arc(h-f*.95,p,f*.35,0,7),i.arc(h+f*.95,p,f*.35,0,7),i.fill()),i.fillStyle="#111",i.beginPath(),i.arc(h-f*.35,p-f*.05,1.8,0,7),i.arc(h+f*.35,p-f*.05,1.8,0,7),i.fill()}function Wi(){K("#name").value=Yn;let n=K("#chars");n.innerHTML="",Rn.forEach((i,s)=>{let r=document.createElement("div");r.className="ch"+(s===xn?" sel":"");let o=document.createElement("canvas");o.width=280,o.height=220,ub(o,i),r.appendChild(o);let a=document.createElement("b");a.textContent=i.nom,r.appendChild(a);let l=document.createElement("div");l.className="st",[["Vitesse","V"],["Force","F"],["Saut","S"],["Endurance","E"],["Technique","T"]].forEach(([c,h])=>{l.insertAdjacentHTML("beforeend",`<span>${c}</span><div class="bar"><i style="width:${i[h]*10}%"></i></div>`)}),r.appendChild(l),r.onclick=()=>{xn=s,_t("ath_char",s),Wi(),yc(),Ze.beep(990,.08)},n.appendChild(r)});let e=Rn[xn];K("#chDesc").textContent=`${e.nom} \u2014 ${e.sexe==="f"?"femme":"homme"}, ${Xn(e.taille)} m. ${e.perso}`,K("#mTrain").className=An==="train"?"sel":"",K("#mDeca").className=An==="deca"?"sel":"",K("#evPick").classList.toggle("hidden",An!=="train");let t=K("#evs");t.innerHTML="",Hi.forEach(i=>{let s=document.createElement("button");s.textContent=Tt[i].ic+" "+Tt[i].nom,s.className=gs===i?"sel":"",s.onclick=()=>{gs=i,_t("ath_ev",i),Wi()},t.appendChild(s)}),nc()}function nc(){let n=K("#recTab");if(!n)return;if($r==="load"){n.innerHTML='<tr><td class="muted">Chargement des records\u2026</td></tr>';return}let e=$r==="ok"?"":'<tr><td colspan="3" class="muted">Records en ligne indisponibles pour le moment (ils s\u2019affichent quand la page est sur GitHub avec scores.js).</td></tr>';e+="<tr><th>\xC9preuve</th><th>Record</th><th>Athl\xE8te</th></tr>",[...Hi,"deca"].forEach(t=>{let i=eo[ds(t)],s=i&&i.scores&&i.scores[0];e+=`<tr><td>${t==="deca"?"\u{1F3C5}":Tt[t].ic} ${bt(ds(t))}</td><td class="v">${s?bt(yi(t,s.score)):"\u2014"}</td><td>${s?`<b>${bt(s.joueur)}</b>${s.remarque?'<br><small class="muted">'+bt(s.remarque.replace(/^Perso : /,""))+"</small>":""}`:'<span class="muted">\xE0 battre !</span>'}</td></tr>`}),n.innerHTML=e}var ii=null,Vl=0,Yr={x:qe/2-26,z:Xr(3)};function yc(){ii&&Le.remove(ii),ii=cc(Rn[xn]),Le.add(ii),ys(ii,Yr.x,0,Yr.z,0)}function xm(n){Vl+=n*.25,ii&&(ii.visible=!0,At(ii,"idle"),ii.rotation.y=Math.sin(Vl*.7)*.6),ai(Yr.x+Math.sin(Vl)*4.6,1.8,Yr.z+Math.cos(Vl)*4.6+1,Yr.x,1.15,Yr.z,3)}var fb=["arrowleft","q","a"],db=["arrowright","d"],vm=[" ","arrowup","z","w","enter"];addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let e=n.key.toLowerCase();if(e==="escape"){Pe!=="menu"?Ei():window.Appli&&ym();return}if(Pe==="brief"){(e==="enter"||e===" ")&&!n.repeat&&(n.preventDefault(),bc());return}if(Pe==="results"||Pe==="final"){if(e==="enter"&&!n.repeat){let t=K("#rBtns button");t&&t.click()}return}if(!n.repeat){if(fb.includes(e))Si("L");else if(db.includes(e))Si("R");else if(vm.includes(e))n.preventDefault(),lo();else if(e==="p"&&Be&&Be.pass)Be.pass();else if(e==="f")try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}}});addEventListener("keyup",n=>{let e=n.key.toLowerCase();vm.includes(e)&&jr()});function Xu(n,e,t){let i=K(n);i.addEventListener("pointerdown",r=>{r.preventDefault(),i.classList.add("on"),e()});let s=()=>{i.classList.contains("on")&&(i.classList.remove("on"),t&&t())};["pointerup","pointercancel","pointerleave"].forEach(r=>i.addEventListener(r,s))}Xu("#tL",()=>Si("L"));Xu("#tR",()=>Si("R"));Xu("#tA",lo,jr);K("#bPass").onclick=()=>{Be&&Be.pass&&Be.pass()};K("#bStop").onclick=()=>{Be&&Be.stop&&Be.stop()};K("#quit").onclick=Ei;K("#bHelp").onclick=()=>{let n=K("#hHelp");n.classList.contains("off")?(Zr=!0,rm(!0)):(Zr=!1,clearTimeout(tc),n.classList.add("off")),_t("ath_help",Zr?"1":"0"),ku()};K("#hHelp").onclick=()=>{Zr=!1,_t("ath_help","0"),clearTimeout(tc),K("#hHelp").classList.add("off"),ku()};K("#name").oninput=n=>{Yn=n.target.value.trim().slice(0,16)||zu(),_t("ath_name",Yn)};K("#rnd").onclick=()=>{Yn=zu(),_t("ath_name",Yn),K("#name").value=Yn};K("#mTrain").onclick=()=>{An="train",_t("ath_mode","train"),Wi()};K("#mDeca").onclick=()=>{An="deca",_t("ath_mode","deca"),Wi()};K("#solo").onclick=gc;K("#host").onclick=hm;K("#join").onclick=()=>gm(K("#joincode").value);K("#joincode").onkeydown=n=>{n.key==="Enter"&&gm(n.target.value)};K("#lstart").onclick=Wu;K("#lquit").onclick=Ei;K("#copy").onclick=()=>{try{navigator.clipboard.writeText(be.code).then(()=>Wn("Code copi\xE9 !"),()=>{})}catch{}};function qu(){K("#bMusic").style.opacity=Xs?1:.4,K("#bSound").textContent=Gr?"\u{1F50A}":"\u{1F507}"}K("#bMusic").onclick=()=>{vn(),Xs=!Xs,_t("ath_music",Xs?"1":"0"),wn&&wn.gain.setTargetAtTime(Xs?Gi==="event"?.11:.2:0,jt(),.1),qu()};K("#bSound").onclick=()=>{vn(),Gr=!Gr,_t("ath_sound",Gr?"1":"0"),Vi&&Vi.gain.setTargetAtTime(Gr?.9:0,jt(),.05),qu()};addEventListener("pointerdown",()=>{vn(),Pe==="menu"&&!Gi?bi("menu"):!Hr&&Gi&&bi(Gi,!0)},{once:!1});matchMedia("(pointer:coarse)").matches||K("#touch").classList.add("hidden");var Vn={prev:{},stick:0,pad:null,toastT:0};function ic(n=120,e=.6){try{let t=Vn.pad;t&&t.vibrationActuator&&t.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:e,weakMagnitude:e*.6})}catch{}}function _m(n){let e=K("#padToast");e.textContent=n,e.classList.remove("hidden"),clearTimeout(Vn.toastT),Vn.toastT=setTimeout(()=>e.classList.add("hidden"),3500)}addEventListener("gamepadconnected",n=>{_m("\u{1F3AE} Manette connect\xE9e : A = action \xB7 LB/RB (ou g\xE2chettes, X/B, croix, stick) = courir"),vn()});addEventListener("gamepaddisconnected",()=>_m("\u{1F3AE} Manette d\xE9connect\xE9e"));function pb(){let n=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let d of n)if(d&&d.connected){e=d;break}if(Vn.pad=e,!e)return;let t=d=>{let f=e.buttons[d];return!!f&&(f.pressed||f.value>.5)},i={};for(let d=0;d<17;d++)i[d]=t(d);let s=d=>i[d]&&!Vn.prev[d],r=d=>!i[d]&&Vn.prev[d],o=e.axes[0]||0,a=Vn.stick;o<-.55?a=-1:o>.55?a=1:Math.abs(o)<.25&&(a=0);let l=a===-1&&Vn.stick!==-1,c=a===1&&Vn.stick!==1;Vn.stick=a;let h=s(4)||s(6)||s(2)||s(14)||l,u=s(5)||s(7)||s(1)||s(15)||c;if(Pe==="event")h&&Si("L"),u&&Si("R"),s(0)&&lo(),r(0)&&jr(),s(3)&&Be&&Be.pass&&Be.pass(),s(9)&&Be&&Be.stop&&Be.stop();else if(r(0)&&jr(),Pe==="menu"){if(s(0))vn(),gc();else if(h||u)xn=(xn+(u?1:-1)+Rn.length)%Rn.length,_t("ath_char",xn),Wi(),yc(),Ze.beep(990,.08);else if(s(3))An=An==="deca"?"train":"deca",_t("ath_mode",An),Wi(),Ze.beep(660,.08);else if(s(12)||s(13)){let d=Hi.indexOf(gs);gs=Hi[(d+(s(13)?1:-1)+Hi.length)%Hi.length],_t("ath_ev",gs),An!=="train"&&(An="train",_t("ath_mode","train")),Wi(),Ze.beep(880,.08)}}else if(Pe==="lobby")s(0)&&be.host&&Wu(),s(1)&&Ei();else if(Pe==="brief")(s(0)||s(9))&&bc(),s(1)&&Ei();else if(Pe==="results"||Pe==="final"){let d=[...document.querySelectorAll("#rBtns button")];if(s(0)||s(9)){let f=d[0];f&&f.click()}else if(s(1)){let f=d[d.length-1];f&&f.click()}else s(2)&&d.length>2&&d[1].click()}Vn.prev=i}if($s==="win"){let n=()=>fetch("/ping").catch(()=>{});n(),setInterval(n,2e4)}function ym(){window.Appli&&Appli.quitter?Appli.quitter():$s==="win"&&(fetch("/quitter").catch(()=>{}),setTimeout(()=>window.close(),400))}($s==="win"||$s==="android"||window.Appli)&&K("#quitApp").classList.remove("hidden");K("#quitApp").onclick=ym;navigator.xr&&navigator.xr.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(n=>{if(!n)return;let e=K("#vrPlay");e.style.display="block",e.onclick=()=>{vn();let t=document.getElementById("VRButton");t&&t.click()}}).catch(()=>{});Hp&&(Ve.domElement.addEventListener("contextmenu",n=>n.preventDefault()),Ve.domElement.addEventListener("mousedown",n=>{Pe==="event"&&(n.preventDefault(),n.button===0?Si("L"):n.button===2?Si("R"):n.button===1&&lo())}),addEventListener("mouseup",n=>{n.button===1&&jr()}));var Up={};function mb(){let n=Ve.xr.getSession&&Ve.xr.getSession();if(n)for(let e of n.inputSources){let t=e.gamepad;if(!t)continue;let i=e.handedness,s=!!(t.buttons[5]&&t.buttons[5].pressed);s&&!Up[i]&&(Pe==="menu"?n.end():Ei()),Up[i]=s}}K("#vrWrap").appendChild(Dr.createButton(Ve));var Mc=document.createElement("canvas");Mc.width=1024;Mc.height=512;var gb=Mc.getContext("2d"),Yu=new rs(Mc);Yu.colorSpace=wt;var Js=new Ee(new hn(1.5,.75),new Sn({map:Yu,transparent:!0,depthTest:!1}));Js.renderOrder=999;Js.position.set(0,-.38,-1.4);Js.rotation.x=-.25;ri.add(Js);Js.visible=!1;var ja=null,Tu=0;Ve.xr.addEventListener("sessionstart",()=>{Js.visible=!0,K("#touch").classList.add("hidden")});Ve.xr.addEventListener("sessionend",()=>{Js.visible=!1});var xb=[0,1].map(n=>{let e=Ve.xr.getController(n);qs.add(e);let t=new Ee(new Vt(.05,.05,.14),Lt(n?2001125:15022389));return e.add(t),e.addEventListener("selectstart",()=>Np(n)),e.addEventListener("squeezestart",()=>{Pe==="event"?lo():Np(n)}),e.addEventListener("squeezeend",()=>jr()),e.userData={py:null,dir:0,ext:0},e});function Np(n){if(vn(),Pe==="event")Si(n?"R":"L");else if(Pe==="menu")gc();else if(Pe==="lobby"&&be.host)Wu();else if(Pe==="brief")bc();else if(Pe==="results"||Pe==="final"){let e=K("#rBtns button");e&&!/Menu|Quitter/.test(e.textContent)&&e.click()}}function vb(){!Ve.xr.isPresenting||Pe!=="event"||xb.forEach((n,e)=>{let t=n.userData,i=n.position.y;if(t.py==null){t.py=i,t.ext=i;return}let s=i-t.py;t.py=i;let r=s>.003?1:s<-.003?-1:0;r&&r!==t.dir&&(t.dir!==0&&Math.abs(i-t.ext)>.07&&Si(e?"R":"L"),t.dir=r,t.ext=i)})}function _b(){let n=gb;if(n.clearRect(0,0,1024,512),n.fillStyle="rgba(8,16,40,.78)",n.beginPath(),n.roundRect(0,0,1024,512,36),n.fill(),n.textAlign="center",n.fillStyle="#ffd54f",n.font="bold 46px Arial",ja&&Jr()<ja.until)n.font="bold 90px Impact,Arial",n.fillText(ja.t,512,200),n.fillStyle="#fff",n.font="bold 36px Arial",n.fillText(ja.s.slice(0,48),512,290);else if(Pe==="menu"||Pe==="lobby")n.fillText("ATHL\xC9TISME",512,80),n.fillStyle="#fff",n.font="34px Arial",n.fillText(`${Yn} \xB7 ${Rn[xn].nom}`,512,160),n.fillText(Pe==="lobby"?be.host?"G\xE2chette : lancer la partie":"En attente de l\u2019h\xF4te\u2026":`Mode : ${An==="deca"?"D\xE9cathlon":Tt[gs].nom}`,512,230),Pe==="menu"&&n.fillText("G\xE2chette : jouer seul",512,300),n.font="26px Arial",n.fillStyle="#b8c7ee",n.fillText("Courir : g\xE2chettes G/D en alternance ou balancer les bras \xB7 Grip = action",512,400),n.fillText("B ou Y : menu, puis quitter la r\xE9alit\xE9 virtuelle",512,445);else if(Pe==="results"||Pe==="final"||Pe==="wait")n.fillText(K("#rTitle").textContent.slice(0,40),512,70),n.font="32px Arial",n.fillStyle="#fff",n.textAlign="left",[...K("#rBody").querySelectorAll("table:first-child tr")].slice(1,7).forEach((e,t)=>{n.fillText(e.innerText.replace(/\s+/g,"  ").slice(0,52),60,140+t*48)}),n.textAlign="center",n.fillStyle="#ffd54f",n.font="28px Arial",n.fillText(Pe==="wait"?"En attente des autres\u2026":"G\xE2chette : continuer",512,480);else if(Be){n.fillText(Tt[Be.id].ic+" "+Tt[Be.id].nom,512,62),n.fillStyle="#fff",n.font="bold 64px Impact,Arial",n.fillText(Ie.main||"",512,145),Ie.msg&&(n.fillStyle="#ffeb3b",n.font="bold 60px Impact,Arial",Ie.msg.split(`
`).forEach((t,i)=>n.fillText(t,512,235+i*64))),Ie.speed!=null&&(n.fillStyle="#223",n.fillRect(212,370,600,26),n.fillStyle="#4caf50",n.fillRect(212,370,600*Ie.speed,26),n.fillStyle="#fff",n.font="24px Arial",n.fillText(Ie.speedLabel,512,360)),Ie.stam!=null&&(n.fillStyle="#223",n.fillRect(212,410,600,16),n.fillStyle="#ffb300",n.fillRect(212,410,600*Ie.stam,16)),Ie.angle!=null&&(n.fillStyle="#ffd54f",n.font="bold 44px Arial",n.fillText("Angle "+Math.round(Ie.angle)+"\xB0 (id\xE9al \u2248 "+Ie.opt+"\xB0)",512,470));let e=rc(Be.id);n.font="24px Arial",n.fillStyle="#b8c7ee",n.fillText(e?`Record : ${yi(Be.id,e.score)} \u2014 ${e.joueur}`:"Pas encore de record",512,500)}Yu.needsUpdate=!0}var Fp=performance.now(),Op=0;function yb(){let n=innerWidth/innerHeight;n!==Op&&(Op=n,ri.fov=n<1?Math.min(100,2*Math.atan(Math.tan(30*Math.PI/180)/n)*180/Math.PI*.85):60,ri.updateProjectionMatrix())}Ve.setAnimationLoop(()=>{Ve.xr.isPresenting||yb();let n=performance.now(),e=Math.min(.05,(n-Fp)/1e3);Fp=n,Pe==="menu"||Pe==="lobby"?xm(e):(Pe==="event"||Pe==="wait")&&Be?Be.update(e):(Pe==="results"||Pe==="final")&&Uu.forEach((t,i)=>At(t.obj,i===0?"joy":"idle")),pb(),mb(),vb(),$M(e),JM(e),Ve.xr.isPresenting&&(Tu-=e,Tu<=0&&(Tu=.1,_b())),kM(e)});qu();yc();Wi();Bp();xm(0);Vu();var Mb={100:{but:"Cours 100 m le plus vite possible.",etapes:["Attends le coup de pistolet \xAB PARTEZ ! \xBB. Si tu appuies avant : faux d\xE9part, +0,20 s.","Alterne {LR} le plus vite possible : plus tu alternes vite, plus tu cours vite."],astuce:"Le chrono s\u2019arr\xEAte quand tu franchis la ligne d\u2019arriv\xE9e."},400:{but:"Fais un tour de piste complet le plus vite possible.",etapes:["Attends le coup de pistolet, puis alterne {LR}.","Surveille la barre d\u2019endurance (en bas \xE0 gauche) : si elle se vide, tu ralentis beaucoup."],astuce:"Ne tape pas au maximum tout le temps : garde des forces pour la derni\xE8re ligne droite."},"110h":{but:"Cours 110 m en sautant les 10 haies.",etapes:["Alterne {LR} pour courir.","Appuie sur {A} environ 2 m\xE8tres avant chaque haie pour sauter."],astuce:"Une haie touch\xE9e te fait perdre beaucoup de vitesse."},longueur:{but:"Saute le plus loin possible dans le bac \xE0 sable. 3 essais, le meilleur compte.",etapes:["Alterne {LR} pour prendre de l\u2019\xE9lan.","Appuie sur {A} juste AVANT la planche blanche. La jauge \xAB planche \xBB au centre de l\u2019\xE9cran t\u2019aide : vise la zone verte.","Garde {A} appuy\xE9 pour r\xE9gler l\u2019angle (id\xE9al \u2248 40\xB0), puis rel\xE2che pour sauter."],astuce:"Si ton pied d\xE9passe la planche, l\u2019essai est une faute : la mesure part du bord de la planche."},triple:{but:"Encha\xEEne cloche-pied, foul\xE9e et saut. 3 essais.",etapes:["Prends de l\u2019\xE9lan avec {LR}, puis {A} juste avant la planche blanche.","Appuie de nouveau sur {A} au moment o\xF9 tu touches le sol (deux fois).","Au dernier appui, garde {A} appuy\xE9 pour l\u2019angle, puis rel\xE2che."],astuce:"Le bon rythme compte plus que la vitesse : appuie pile \xE0 chaque atterrissage."},hauteur:{but:"Franchis la barre sans la faire tomber. Elle monte apr\xE8s chaque r\xE9ussite.",etapes:["Alterne {LR} pour l\u2019\xE9lan (course en courbe).","Appuie sur {A} sur le rep\xE8re jaune au sol : c\u2019est le point d\u2019appel.","Pendant le saut, appuie sur {A} au sommet pour cambrer le dos au-dessus de la barre."],astuce:"3 \xE9checs de suite et l\u2019\xE9preuve s\u2019arr\xEAte. Tu peux passer une hauteur avec \xAB Passer \xBB."},perche:{but:"Franchis la barre avec la perche. Elle monte apr\xE8s chaque r\xE9ussite.",etapes:["Alterne {LR} pour l\u2019\xE9lan, perche en main.","Appuie sur {A} sur le rep\xE8re jaune pour planter la perche dans le butoir.","Quand tu es en haut, la t\xEAte en bas, appuie sur {A} pour la pouss\xE9e finale."],astuce:"Plus tu arrives vite, plus la perche te propulse haut."},poids:{but:"Lance le poids le plus loin possible. 3 essais.",etapes:["Alterne {LR} pour tourner dans le cercle et prendre de la puissance.","Tu as 3 secondes : apr\xE8s, tu sors du cercle et c\u2019est une faute.","Appuie sur {A} pour lancer : garde-le appuy\xE9 pour l\u2019angle (id\xE9al \u2248 40\xB0), rel\xE2che pour l\xE2cher."],astuce:"Regarde la jauge d\u2019angle \xE0 droite : la zone verte est la meilleure."},disque:{but:"Lance le disque le plus loin possible. 3 essais.",etapes:["Alterne {LR} pour tourner et prendre de la puissance.","Tu as 3 secondes, sinon tu sors du cercle : faute.","{A} maintenu = angle (id\xE9al \u2248 37\xB0), rel\xE2ch\xE9 = lancer."],astuce:"Plus tu tournes vite, plus le disque va loin."},javelot:{but:"Lance le javelot le plus loin possible. 3 essais.",etapes:["Alterne {LR} pour prendre de l\u2019\xE9lan.","Appuie sur {A} AVANT la ligne blanche (la jauge \xAB ligne \xBB t\u2019aide). Si tu la franchis : faute.","Garde {A} appuy\xE9 pour l\u2019angle (id\xE9al \u2248 36\xB0), rel\xE2che pour lancer."],astuce:"Un \xE9lan rapide donne beaucoup de puissance."}};function bb(){return Ve.xr.isPresenting?{LR:"les g\xE2chettes gauche et droite (ou balance les bras)",A:"le bouton grip"}:Vn.pad?{LR:"LB et RB",A:"A"}:matchMedia("(pointer:coarse)").matches?{LR:"les boutons G et D",A:"ACTION"}:{LR:"les fl\xE8ches \u2190 et \u2192 (ou Q et D)",A:"Espace"}}var sc=_t("ath_brief")==="0",jl=null,Sb={100:[qe/2-104,2.5,6,qe/2-96,1,0],400:[qe/2-6,2.5,8,qe/2+6,1,2],"110h":[qe/2-114,2.2,5,qe/2-100,1,1],longueur:[Fu-8,3,Gn+8,us+4,.5,Gn],triple:[Ql-8,3,Gn+8,us,.5,Gn],hauteur:[qn-6,3,Mi+8,qn,1.4,Mi],perche:[Bt-8,4,si+10,Bt+1,2.5,si],poids:[rt.x-5,3,rt.z+8,rt.x+8,1,rt.z],disque:[rt.x-5,3,rt.z+8,rt.x+8,1,rt.z],javelot:[zi-12,3,ki+9,zi+10,1,ki]};function ao(n,e,t){let i=ye.events[n],s=Tt[i],r=Mb[i],o=bb(),a=h=>bt(h).replace("{LR}","<b>"+o.LR+"</b>").replace("{A}","<b>"+o.A+"</b>");if(sc&&!t){e&&e();return}Pe="brief",jl=e,qi("brief"),document.body.classList.add("playing"),K("#quit").classList.remove("hidden"),lc(),xc(),Xi.visible=!1,ye.players.forEach(h=>h.obj.visible=!1);let l=Sb[i];l&&(ai(...l,2),Vu()),K("#bTitle").textContent=s.ic+" "+s.nom,K("#bSub").textContent=ye.mode==="deca"?`D\xE9cathlon \xB7 \xE9preuve ${n+1} / 10`:"\xC9preuve individuelle",K("#bBut").textContent=r.but,K("#bSteps").innerHTML=r.etapes.map(h=>"<li>"+a(h)+"</li>").join(""),K("#bTip").innerHTML="\u{1F4A1} "+a(r.astuce);let c=K("#bGo");c.disabled=!!t,c.textContent=t?"En attente de l\u2019h\xF4te\u2026":"C\u2019est parti ! ("+(o.A==="Espace"?"Entr\xE9e":o.A)+")",K("#bOff").checked=sc,bi("menu")}function bc(){if(Pe!=="brief"||!jl)return;let n=jl;jl=null,vn(),n()}K("#bGo").onclick=bc;K("#bOff").onchange=n=>{sc=n.target.checked,_t("ath_brief",sc?"0":"1")};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
