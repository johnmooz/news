(()=>{var Wm=0,xf=1,Xm=2;var sp=1,_h=2,Hi=3,fs=0,$t=1,qt=2;var xi=0,us=1,Wi=2,vf=3,_f=4,qm=5,Hs=100,Ym=101,$m=102,yf=103,Mf=104,Zm=200,Jm=201,jm=202,Km=203,Pu=204,Lu=205,Qm=206,e0=207,t0=208,n0=209,i0=210,s0=211,r0=212,a0=213,o0=214,l0=0,c0=1,u0=2,hl=3,h0=4,f0=5,d0=6,p0=7,rp=0,m0=1,g0=2,vi=0,yh=1,Mh=2,bh=3,io=4,x0=5,Sh=6,bf="attached",v0="detached",ap=300,Nr=301,Fr=302,Iu=303,Du=304,Xl=306,_i=1e3,ni=1001,Uu=1002,nn=1003,Sf=1004;var Yc=1005;var Hn=1006,_0=1007;var qs=1008;var hs=1009,y0=1010,M0=1011,Eh=1012,op=1013,cs=1014,Vi=1015,wn=1016,lp=1017,cp=1018,Gs=1020,b0=1021,kn=1023,S0=1024,E0=1025,Ws=1026,Or=1027,Th=1028,up=1029,T0=1030,hp=1031,fp=1033,$c=33776,Zc=33777,Jc=33778,jc=33779,Ef=35840,Tf=35841,wf=35842,Af=35843,dp=36196,Rf=37492,Cf=37496,Pf=37808,Lf=37809,If=37810,Df=37811,Uf=37812,Nf=37813,Ff=37814,Of=37815,Bf=37816,zf=37817,Hf=37818,kf=37819,Vf=37820,Gf=37821,Kc=36492,Wf=36494,Xf=36495,w0=36283,qf=36284,Yf=36285,$f=36286;var fl=2300,dl=2301,Qc=2302,Zf=2400,Jf=2401,jf=2402;var pp=3e3,Xs=3001,A0=3200,R0=3201,wh=0,C0=1,Vn="",Rt="srgb",Xi="srgb-linear",Ah="display-p3",ql="display-p3-linear",pl="linear",yt="srgb",ml="rec709",gl="p3";var cr=7680;var Kf=519,P0=512,L0=513,I0=514,mp=515,D0=516,U0=517,N0=518,F0=519,Nu=35044;var Qf="300 es",Fu=1035,Gi=2e3,xl=2001,ds=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,Ta=Math.PI/180,Ia=180/Math.PI;function ii(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function sn(n,e,t){return Math.max(e,Math.min(t,n))}function Rh(n,e){return(n%e+e)%e}function O0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function B0(n,e,t){return n!==e?(t-n)/(e-n):0}function wa(n,e,t){return(1-t)*n+t*e}function z0(n,e,t,i){return wa(n,e,1-Math.exp(-t*i))}function H0(n,e=1){return e-Math.abs(Rh(n,e*2)-e)}function k0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function V0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function G0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function W0(n,e){return n+Math.random()*(e-n)}function X0(n){return n*(.5-Math.random())}function q0(n){n!==void 0&&(ed=n);let e=ed+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y0(n){return n*Ta}function $0(n){return n*Ia}function Ou(n){return(n&n-1)===0&&n!==0}function Z0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function J0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*x,l*d,o*c);break;case"YXY":n.set(l*d,o*u,l*x,o*c);break;case"ZYZ":n.set(l*x,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ch={DEG2RAD:Ta,RAD2DEG:Ia,generateUUID:ii,clamp:sn,euclideanModulo:Rh,mapLinear:O0,inverseLerp:B0,lerp:wa,damp:z0,pingpong:H0,smoothstep:k0,smootherstep:V0,randInt:G0,randFloat:W0,randFloatSpread:X0,seededRandom:q0,degToRad:Y0,radToDeg:$0,isPowerOfTwo:Ou,ceilPowerOfTwo:Z0,floorPowerOfTwo:vl,setQuaternionFromProperEuler:J0,normalize:vt,denormalize:gi},re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],g=s[0],p=s[3],m=s[6],_=s[1],v=s[4],M=s[7],P=s[2],R=s[5],C=s[8];return r[0]=a*g+o*_+l*P,r[3]=a*p+o*v+l*R,r[6]=a*m+o*M+l*C,r[1]=c*g+u*_+h*P,r[4]=c*p+u*v+h*R,r[7]=c*m+u*M+h*C,r[2]=f*g+d*_+x*P,r[5]=f*p+d*v+x*R,r[8]=f*m+d*M+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,x=t*h+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=h*g,e[1]=(s*c-u*i)*g,e[2]=(o*i-s*a)*g,e[3]=f*g,e[4]=(u*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=d*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eu.makeScale(e,t)),this}rotate(e){return this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eu=new it;function gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _l(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function j0(){let n=_l("canvas");return n.style.display="block",n}var td={};function Aa(n){n in td||(td[n]=!0,console.warn(n))}var nd=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),id=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Io={[Xi]:{transfer:pl,primaries:ml,toReference:n=>n,fromReference:n=>n},[Rt]:{transfer:yt,primaries:ml,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ql]:{transfer:pl,primaries:gl,toReference:n=>n.applyMatrix3(id),fromReference:n=>n.applyMatrix3(nd)},[Ah]:{transfer:yt,primaries:gl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(id),fromReference:n=>n.applyMatrix3(nd).convertLinearToSRGB()}},K0=new Set([Xi,ql]),pt={enabled:!0,_workingColorSpace:Xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!K0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Io[e].toReference,s=Io[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Io[n].primaries},getTransfer:function(n){return n===Vn?pl:Io[n].transfer}};function Dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function tu(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ur,yl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ur===void 0&&(ur=_l("canvas")),ur.width=e.width,ur.height=e.height;let i=ur.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ur}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_l("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Dr(t[i]/255)*255):t[i]=Dr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q0=0,Ml=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ii(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nu(s[a].image)):r.push(nu(s[a]))}else r=nu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var eg=0,Fn=class n extends ds{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=Hn,a=qs,o=kn,l=hs,c=n.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=ii(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Aa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Xs?Rt:Vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ap)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Uu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Uu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Aa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Rt?Xs:pp}set encoding(e){Aa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Xs?Rt:Vn}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=ap;Fn.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(d+1)/2,P=(m+1)/2,R=(u+f)/4,C=(h+g)/4,I=(x+p)/4;return v>M&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=R/i,r=C/i):M>P?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=R/s,r=I/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=C/r,s=I/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-x)*(p-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(p-x)/_,this.y=(h-g)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bu=class extends ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Aa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Xs?Rt:Vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Fn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ml(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Bu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bl=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zu=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=g;return}if(h!==g||l!==f||c!==d||u!==x){let p=1-o,m=l*f+c*d+u*x+h*g,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),R=Math.atan2(P,m*_);p=Math.sin(p*R)/P,o=Math.sin(o*R)/P}let M=o*_;if(l=l*p+f*M,c=c*p+d*M,u=u*p+x*M,h=h*p+g*M,p===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*d-c*f,e[t+1]=l*x+u*f+c*h-o*d,e[t+2]=c*x+u*d+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(sn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new A,sd=new Gn,yi=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),Uo.subVectors(this.max,ma),hr.subVectors(e.a,ma),fr.subVectors(e.b,ma),dr.subVectors(e.c,ma),ss.subVectors(fr,hr),rs.subVectors(dr,fr),Ns.subVectors(hr,dr);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ns.z,Ns.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ns.z,0,-Ns.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ns.y,Ns.x,0];return!su(t,hr,fr,dr,Uo)||(t=[1,0,0,0,1,0,0,0,1],!su(t,hr,fr,dr,Uo))?!1:(No.crossVectors(ss,rs),t=[No.x,No.y,No.z],su(t,hr,fr,dr,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new A,new A,new A,new A,new A,new A,new A,new A],Qn=new A,Do=new yi,hr=new A,fr=new A,dr=new A,ss=new A,rs=new A,Ns=new A,ma=new A,Uo=new A,No=new A,Fs=new A;function su(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Fs.fromArray(n,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=e.dot(Fs),c=t.dot(Fs),u=i.dot(Fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var tg=new yi,ga=new A,ru=new A,Mi=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(ru)),this.expandByPoint(ga.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new A,au=new A,Fo=new A,as=new A,ou=new A,Oo=new A,lu=new A,Da=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){au.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),as.copy(this.origin).sub(au);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fo),o=as.dot(this.direction),l=-as.dot(Fo),c=as.lengthSq(),u=Math.abs(1-a*a),h,f,d,x;if(u>0)if(h=a*l-o,f=a*o-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(au).addScaledVector(Fo,f),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,s,r){ou.subVectors(t,e),Oo.subVectors(i,e),lu.crossVectors(ou,Oo);let a=this.direction.dot(lu),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;as.subVectors(this.origin,e);let l=o*this.direction.dot(Oo.crossVectors(as,Oo));if(l<0)return null;let c=o*this.direction.dot(ou.cross(as));if(c<0||l+c>a)return null;let u=-o*as.dot(lu);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class n{constructor(e,t,i,s,r,a,o,l,c,u,h,f,d,x,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,f,d,x,g,p)}set(e,t,i,s,r,a,o,l,c,u,h,f,d,x,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=x+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,x=c*u,g=c*h;t[0]=f+g*o,t[4]=x*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-x,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,x=c*u,g=c*h;t[0]=f-g*o,t[4]=-a*h,t[8]=x+d*o,t[1]=d+x*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,x=o*u,g=o*h;t[0]=l*u,t[4]=x*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=g-f*h,t[8]=x*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+x,t[10]=f-g*h}else if(e.order==="XZY"){let f=a*l,d=a*c,x=o*l,g=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=a*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=o*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ng,e,ig)}lookAt(e,t,i){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),os.crossVectors(i,Un),os.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),os.crossVectors(i,Un)),os.normalize(),Bo.crossVectors(Un,os),s[0]=os.x,s[4]=Bo.x,s[8]=Un.x,s[1]=os.y,s[5]=Bo.y,s[9]=Un.y,s[2]=os.z,s[6]=Bo.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],g=i[6],p=i[10],m=i[14],_=i[3],v=i[7],M=i[11],P=i[15],R=s[0],C=s[4],I=s[8],y=s[12],S=s[1],N=s[5],H=s[9],Y=s[13],L=s[2],B=s[6],G=s[10],J=s[14],Z=s[3],$=s[7],ne=s[11],ie=s[15];return r[0]=a*R+o*S+l*L+c*Z,r[4]=a*C+o*N+l*B+c*$,r[8]=a*I+o*H+l*G+c*ne,r[12]=a*y+o*Y+l*J+c*ie,r[1]=u*R+h*S+f*L+d*Z,r[5]=u*C+h*N+f*B+d*$,r[9]=u*I+h*H+f*G+d*ne,r[13]=u*y+h*Y+f*J+d*ie,r[2]=x*R+g*S+p*L+m*Z,r[6]=x*C+g*N+p*B+m*$,r[10]=x*I+g*H+p*G+m*ne,r[14]=x*y+g*Y+p*J+m*ie,r[3]=_*R+v*S+M*L+P*Z,r[7]=_*C+v*N+M*B+P*$,r[11]=_*I+v*H+M*G+P*ne,r[15]=_*y+v*Y+M*J+P*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],x=e[3],g=e[7],p=e[11],m=e[15];return x*(+r*l*h-s*c*h-r*o*f+i*c*f+s*o*d-i*l*d)+g*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*u-r*l*u)+p*(+t*c*h-t*o*d-r*a*h+i*a*d+r*o*u-i*c*u)+m*(-s*o*u-t*l*h+t*o*f+s*a*h-i*a*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],x=e[12],g=e[13],p=e[14],m=e[15],_=h*p*c-g*f*c+g*l*d-o*p*d-h*l*m+o*f*m,v=x*f*c-u*p*c-x*l*d+a*p*d+u*l*m-a*f*m,M=u*g*c-x*h*c+x*o*d-a*g*d-u*o*m+a*h*m,P=x*h*l-u*g*l-x*o*f+a*g*f+u*o*p-a*h*p,R=t*_+i*v+s*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=_*C,e[1]=(g*f*r-h*p*r-g*s*d+i*p*d+h*s*m-i*f*m)*C,e[2]=(o*p*r-g*l*r+g*s*c-i*p*c-o*s*m+i*l*m)*C,e[3]=(h*l*r-o*f*r-h*s*c+i*f*c+o*s*d-i*l*d)*C,e[4]=v*C,e[5]=(u*p*r-x*f*r+x*s*d-t*p*d-u*s*m+t*f*m)*C,e[6]=(x*l*r-a*p*r-x*s*c+t*p*c+a*s*m-t*l*m)*C,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*d+t*l*d)*C,e[8]=M*C,e[9]=(x*h*r-u*g*r-x*i*d+t*g*d+u*i*m-t*h*m)*C,e[10]=(a*g*r-x*o*r+x*i*c-t*g*c-a*i*m+t*o*m)*C,e[11]=(u*o*r-a*h*r-u*i*c+t*h*c+a*i*d-t*o*d)*C,e[12]=P*C,e[13]=(u*g*s-x*h*s+x*i*f-t*g*f-u*i*p+t*h*p)*C,e[14]=(x*o*s-a*g*s-x*i*l+t*g*l+a*i*p-t*o*p)*C,e[15]=(a*h*s-u*o*s+u*i*l-t*h*l-a*i*f+t*o*f)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,x=r*h,g=a*u,p=a*h,m=o*h,_=l*c,v=l*u,M=l*h,P=i.x,R=i.y,C=i.z;return s[0]=(1-(g+m))*P,s[1]=(d+M)*P,s[2]=(x-v)*P,s[3]=0,s[4]=(d-M)*R,s[5]=(1-(f+m))*R,s[6]=(p+_)*R,s[7]=0,s[8]=(x+v)*C,s[9]=(p-_)*C,s[10]=(1-(f+g))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),o=pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let c=1/r,u=1/a,h=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Gi){let l=this.elements,c=2*r/(t-e),u=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),d,x;if(o===Gi)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===xl)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Gi){let l=this.elements,c=1/(t-e),u=1/(i-s),h=1/(a-r),f=(t+e)*c,d=(i+s)*u,x,g;if(o===Gi)x=(a+r)*h,g=-2*h;else if(o===xl)x=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pr=new A,ei=new st,ng=new A(0,0,0),ig=new A(1,1,1),os=new A,Bo=new A,Un=new A,rd=new st,ad=new Gn,Sl=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(sn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ad.setFromEuler(this),this.setFromQuaternion(ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sl.DEFAULT_ORDER="XYZ";var El=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sg=0,od=new A,mr=new Gn,Oi=new st,zo=new A,xa=new A,rg=new A,ag=new Gn,ld=new A(1,0,0),cd=new A(0,1,0),ud=new A(0,0,1),og={type:"added"},lg={type:"removed"},Bt=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new A,t=new Sl,i=new Gn,s=new A(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new it}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(ud,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zo.copy(e):zo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(xa,zo,this.up):Oi.lookAt(zo,xa,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Oi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(og)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,rg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new A(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new A,Bi=new A,cu=new A,zi=new A,gr=new A,xr=new A,hd=new A,uu=new A,hu=new A,fu=new A,Ho=!1,Vs=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ti.subVectors(s,t),Bi.subVectors(i,t),cu.subVectors(e,t);let a=ti.dot(ti),o=ti.dot(Bi),l=ti.dot(cu),c=Bi.dot(Bi),u=Bi.dot(cu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,x=(a*u-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getUV(e,t,i,s,r,a,o,l){return Ho===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ho=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(a,zi.y),l.addScaledVector(o,zi.z),l)}static isFrontFacing(e,t,i,s){return ti.subVectors(i,t),Bi.subVectors(e,t),ti.cross(Bi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ti.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Ho===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ho=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gr.subVectors(s,i),xr.subVectors(r,i),uu.subVectors(e,i);let l=gr.dot(uu),c=xr.dot(uu);if(l<=0&&c<=0)return t.copy(i);hu.subVectors(e,s);let u=gr.dot(hu),h=xr.dot(hu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(gr,a);fu.subVectors(e,r);let d=gr.dot(fu),x=xr.dot(fu);if(x>=0&&d<=x)return t.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(xr,o);let p=u*x-d*h;if(p<=0&&h-u>=0&&d-x>=0)return hd.subVectors(r,s),o=(h-u)/(h-u+(d-x)),t.copy(s).addScaledVector(hd,o);let m=1/(p+g+f);return a=g*m,o=f*m,t.copy(i).addScaledVector(gr,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ko={h:0,s:0,l:0};function du(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=Rh(e,1),t=sn(t,0,1),i=sn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=du(a,r,e+1/3),this.g=du(a,r,e),this.b=du(a,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let i=xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}copyLinearToSRGB(e){return this.r=tu(e.r),this.g=tu(e.g),this.b=tu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return pt.fromWorkingColorSpace(vn.copy(this),e),Math.round(sn(vn.r*255,0,255))*65536+Math.round(sn(vn.g*255,0,255))*256+Math.round(sn(vn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Rt){pt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(ko);let i=wa(ls.h,ko.h,t),s=wa(ls.s,ko.s,t),r=wa(ls.l,ko.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Le;Le.NAMES=xp;var cg=0,Wn=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=us,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Lu,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=hl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pu&&(i.blendSrc=this.blendSrc),this.blendDst!==Lu&&(i.blendDst=this.blendDst),this.blendEquation!==Hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==hl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},An=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new A,Vo=new re,Zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}};var Br=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Tl=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ke=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var ug=0,zn=new st,pu=new Bt,vr=new A,Nn=new yi,va=new yi,un=new A,xt=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?Tl:Br)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];va.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Nn.min,va.min),Nn.expandByPoint(un),un.addVectors(Nn.max,va.max),Nn.expandByPoint(un)):(Nn.expandByPoint(va.min),Nn.expandByPoint(va.max))}Nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)un.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(e,c),un.add(vr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let S=0;S<o;S++)c[S]=new A,u[S]=new A;let h=new A,f=new A,d=new A,x=new re,g=new re,p=new re,m=new A,_=new A;function v(S,N,H){h.fromArray(s,S*3),f.fromArray(s,N*3),d.fromArray(s,H*3),x.fromArray(a,S*2),g.fromArray(a,N*2),p.fromArray(a,H*2),f.sub(h),d.sub(h),g.sub(x),p.sub(x);let Y=1/(g.x*p.y-p.x*g.y);isFinite(Y)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(Y),_.copy(d).multiplyScalar(g.x).addScaledVector(f,-p.x).multiplyScalar(Y),c[S].add(m),c[N].add(m),c[H].add(m),u[S].add(_),u[N].add(_),u[H].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let S=0,N=M.length;S<N;++S){let H=M[S],Y=H.start,L=H.count;for(let B=Y,G=Y+L;B<G;B+=3)v(i[B+0],i[B+1],i[B+2])}let P=new A,R=new A,C=new A,I=new A;function y(S){C.fromArray(r,S*3),I.copy(C);let N=c[S];P.copy(N),P.sub(C.multiplyScalar(C.dot(N))).normalize(),R.crossVectors(I,N);let Y=R.dot(u[S])<0?-1:1;l[S*4]=P.x,l[S*4+1]=P.y,l[S*4+2]=P.z,l[S*4+3]=Y}for(let S=0,N=M.length;S<N;++S){let H=M[S],Y=H.start,L=H.count;for(let B=Y,G=Y+L;B<G;B+=3)y(i[B+0]),y(i[B+1]),y(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*u;for(let m=0;m<u;m++)f[x++]=c[d++]}return new Zt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fd=new st,Os=new Da,Go=new Mi,dd=new A,_r=new A,yr=new A,Mr=new A,mu=new A,Wo=new A,Xo=new re,qo=new re,Yo=new re,pd=new A,md=new A,gd=new A,$o=new A,Zo=new A,Se=class extends Bt{constructor(e=new xt,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(mu.fromBufferAttribute(h,e),a?Wo.addScaledVector(mu,u):Wo.addScaledVector(mu.sub(t),u))}t.add(Wo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Go.copy(i.boundingSphere),Go.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(Go.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Go,dd)===null||Os.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(fd.copy(r).invert(),Os.copy(e.ray).applyMatrix4(fd),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=a[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,P=v;M<P;M+=3){let R=o.getX(M),C=o.getX(M+1),I=o.getX(M+2);s=Jo(this,m,e,i,c,u,h,R,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let _=o.getX(p),v=o.getX(p+1),M=o.getX(p+2);s=Jo(this,a,e,i,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=a[p.materialIndex],_=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,P=v;M<P;M+=3){let R=M,C=M+1,I=M+2;s=Jo(this,m,e,i,c,u,h,R,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let _=p,v=p+1,M=p+2;s=Jo(this,a,e,i,c,u,h,_,v,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function hg(n,e,t,i,s,r,a,o){let l;if(e.side===$t?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===fs,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zo);return c<t.near||c>t.far?null:{distance:c,point:Zo.clone(),object:n}}function Jo(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,_r),n.getVertexPosition(l,yr),n.getVertexPosition(c,Mr);let u=hg(n,e,t,i,_r,yr,Mr,$o);if(u){s&&(Xo.fromBufferAttribute(s,o),qo.fromBufferAttribute(s,l),Yo.fromBufferAttribute(s,c),u.uv=Vs.getInterpolation($o,_r,yr,Mr,Xo,qo,Yo,new re)),r&&(Xo.fromBufferAttribute(r,o),qo.fromBufferAttribute(r,l),Yo.fromBufferAttribute(r,c),u.uv1=Vs.getInterpolation($o,_r,yr,Mr,Xo,qo,Yo,new re),u.uv2=u.uv1),a&&(pd.fromBufferAttribute(a,o),md.fromBufferAttribute(a,l),gd.fromBufferAttribute(a,c),u.normal=Vs.getInterpolation($o,_r,yr,Mr,pd,md,gd,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new A,materialIndex:0};Vs.getNormal(_r,yr,Mr,h.normal),u.face=h}return u}var wt=class n extends xt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function x(g,p,m,_,v,M,P,R,C,I,y){let S=M/C,N=P/I,H=M/2,Y=P/2,L=R/2,B=C+1,G=I+1,J=0,Z=0,$=new A;for(let ne=0;ne<G;ne++){let ie=ne*N-Y;for(let xe=0;xe<B;xe++){let W=xe*S-H;$[g]=W*_,$[p]=ie*v,$[m]=L,c.push($.x,$.y,$.z),$[g]=0,$[p]=0,$[m]=R>0?1:-1,u.push($.x,$.y,$.z),h.push(xe/C),h.push(1-ne/I),J+=1}}for(let ne=0;ne<I;ne++)for(let ie=0;ie<C;ie++){let xe=f+ie+B*ne,W=f+ie+B*(ne+1),ee=f+(ie+1)+B*(ne+1),Me=f+(ie+1)+B*ne;l.push(xe,W,Me),l.push(W,ee,Me),Z+=6}o.addGroup(d,Z,y),d+=Z,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=zr(n[t]);for(let s in i)e[s]=i[s]}return e}function fg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vp(n){return n.getRenderTarget()===null?n.outputColorSpace:pt.workingColorSpace}var bi={clone:zr,merge:Sn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wl=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hn=class extends wl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},br=-90,Sr=1,Ua=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(br,Sr,e,t);s.layers=this.layers,this.add(s);let r=new hn(br,Sr,e,t);r.layers=this.layers,this.add(r);let a=new hn(br,Sr,e,t);a.layers=this.layers,this.add(a);let o=new hn(br,Sr,e,t);o.layers=this.layers,this.add(o);let l=new hn(br,Sr,e,t);l.layers=this.layers,this.add(l);let c=new hn(br,Sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Al=class extends Fn{constructor(e,t,i,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Nr,super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Na=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Aa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Xs?Rt:Vn),this.texture=new Al(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wt(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$t,blending:xi});r.uniforms.tEquirect.value=t;let a=new Se(s,r),o=t.minFilter;return t.minFilter===qs&&(t.minFilter=Hn),new Ua(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},gu=new A,mg=new A,gg=new it,ki=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=gu.subVectors(i,t).cross(mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(gu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gg.getNormalMatrix(e),s=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bs=new Mi,jo=new A,Fa=class{constructor(e=new ki,t=new ki,i=new ki,s=new ki,r=new ki,a=new ki){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],d=s[8],x=s[9],g=s[10],p=s[11],m=s[12],_=s[13],v=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,p-d,M-m).normalize(),i[1].setComponents(l+r,f+c,p+d,M+m).normalize(),i[2].setComponents(l+a,f+u,p+x,M+_).normalize(),i[3].setComponents(l-a,f-u,p-x,M-_).normalize(),i[4].setComponents(l-o,f-h,p-g,M-v).normalize(),t===Gi)i[5].setComponents(l+o,f+h,p+g,M+v).normalize();else if(t===xl)i[5].setComponents(o,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){return Bs.center.set(0,0,0),Bs.radius=.7071067811865476,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(jo.x=s.normal.x>0?e.max.x:e.min.x,jo.y=s.normal.y>0?e.max.y:e.min.y,jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _p(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function xg(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,d=h.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,u,h){let f=u.array,d=u._updateRange,x=u.updateRanges;if(n.bindBuffer(h,c),d.count===-1&&x.length===0&&n.bufferSubData(h,0,f),x.length!==0){for(let g=0,p=x.length;g<p;g++){let m=x[g];t?n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(h,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:a,remove:o,update:l}}var fn=class n extends xt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],x=[],g=[],p=[];for(let m=0;m<u;m++){let _=m*f-a;for(let v=0;v<c;v++){let M=v*h-r;x.push(M,-_,0),g.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,M=_+c*(m+1),P=_+1+c*(m+1),R=_+1+c*m;d.push(v,M,R),d.push(M,P,R)}this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_g=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,kg=`#define PI 3.141592653589793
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
} // validated`,Vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$g="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`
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
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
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
}`,ax=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,px=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gx=`PhysicalMaterial material;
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
#endif`,xx=`struct PhysicalMaterial {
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
}`,vx=`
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bx=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ex=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rx=`#if defined( USE_POINTS_UV )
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
#endif`,Cx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lx=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ix=`#ifdef USE_MORPHNORMALS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ux=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$x=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Uv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,Xv=`uniform float size;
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
}`,qv=`uniform vec3 diffuse;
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
}`,Yv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Zv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:vg,alphahash_pars_fragment:_g,alphamap_fragment:yg,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Sg,aomap_fragment:Eg,aomap_pars_fragment:Tg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Dg,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Fg,color_fragment:Og,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:Hg,common:kg,cube_uv_reflection_fragment:Vg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:Yg,colorspace_fragment:$g,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Kg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:hx,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_fragment:ax,lightmap_pars_fragment:ox,lights_lambert_fragment:lx,lights_lambert_pars_fragment:cx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:dx,lights_phong_fragment:px,lights_phong_pars_fragment:mx,lights_physical_fragment:gx,lights_physical_pars_fragment:xx,lights_fragment_begin:vx,lights_fragment_maps:_x,lights_fragment_end:yx,logdepthbuf_fragment:Mx,logdepthbuf_pars_fragment:bx,logdepthbuf_pars_vertex:Sx,logdepthbuf_vertex:Ex,map_fragment:Tx,map_pars_fragment:wx,map_particle_fragment:Ax,map_particle_pars_fragment:Rx,metalnessmap_fragment:Cx,metalnessmap_pars_fragment:Px,morphcolor_vertex:Lx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Dx,morphtarget_vertex:Ux,normal_fragment_begin:Nx,normal_fragment_maps:Fx,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:zx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:Vx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:$x,dithering_fragment:Zx,dithering_pars_fragment:Jx,roughnessmap_fragment:jx,roughnessmap_pars_fragment:Kx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:ev,shadowmap_vertex:tv,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:ov,specularmap_pars_fragment:lv,tonemapping_fragment:cv,tonemapping_pars_fragment:uv,transmission_fragment:hv,transmission_pars_fragment:fv,uv_pars_fragment:dv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:xv,background_frag:vv,backgroundCube_vert:_v,backgroundCube_frag:yv,cube_vert:Mv,cube_frag:bv,depth_vert:Sv,depth_frag:Ev,distanceRGBA_vert:Tv,distanceRGBA_frag:wv,equirect_vert:Av,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Pv,meshbasic_vert:Lv,meshbasic_frag:Iv,meshlambert_vert:Dv,meshlambert_frag:Uv,meshmatcap_vert:Nv,meshmatcap_frag:Fv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:zv,meshphong_frag:Hv,meshphysical_vert:kv,meshphysical_frag:Vv,meshtoon_vert:Gv,meshtoon_frag:Wv,points_vert:Xv,points_frag:qv,shadow_vert:Yv,shadow_frag:$v,sprite_vert:Zv,sprite_frag:Jv},me={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},mi={basic:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Sn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Sn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Sn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Le(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Sn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Sn([me.points,me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Sn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Sn([me.common,me.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Sn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Sn([me.sprite,me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Sn([me.common,me.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Sn([me.lights,me.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};mi.physical={uniforms:Sn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Ko={r:0,b:0,g:0};function jv(n,e,t,i,s,r,a){let o=new Le(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function x(p,m){let _=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?g(o,l):v&&v.isColor&&(g(v,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Xl)?(u===void 0&&(u=new Se(new wt(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:zr(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.toneMapped=pt.getTransfer(v.colorSpace)!==yt,(h!==v||f!==v.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Se(new fn(2,2),new Ct({name:"BackgroundMaterial",uniforms:zr(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=pt.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function g(p,m){p.getRGB(Ko,vp(n)),i.buffers.color.setClear(Ko.r,Ko.g,Ko.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,g(o,l)},render:x}}function Kv(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),c=l,u=!1;function h(L,B,G,J,Z){let $=!1;if(a){let ne=g(J,G,B);c!==ne&&(c=ne,d(c.object)),$=m(L,J,G,Z),$&&_(L,J,G,Z)}else{let ne=B.wireframe===!0;(c.geometry!==J.id||c.program!==G.id||c.wireframe!==ne)&&(c.geometry=J.id,c.program=G.id,c.wireframe=ne,$=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),($||u)&&(u=!1,I(L,B,G,J),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(L){return i.isWebGL2?n.bindVertexArray(L):r.bindVertexArrayOES(L)}function x(L){return i.isWebGL2?n.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function g(L,B,G){let J=G.wireframe===!0,Z=o[L.id];Z===void 0&&(Z={},o[L.id]=Z);let $=Z[B.id];$===void 0&&($={},Z[B.id]=$);let ne=$[J];return ne===void 0&&(ne=p(f()),$[J]=ne),ne}function p(L){let B=[],G=[],J=[];for(let Z=0;Z<s;Z++)B[Z]=0,G[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:J,object:L,attributes:{},index:null}}function m(L,B,G,J){let Z=c.attributes,$=B.attributes,ne=0,ie=G.getAttributes();for(let xe in ie)if(ie[xe].location>=0){let ee=Z[xe],Me=$[xe];if(Me===void 0&&(xe==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),xe==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),ee===void 0||ee.attribute!==Me||Me&&ee.data!==Me.data)return!0;ne++}return c.attributesNum!==ne||c.index!==J}function _(L,B,G,J){let Z={},$=B.attributes,ne=0,ie=G.getAttributes();for(let xe in ie)if(ie[xe].location>=0){let ee=$[xe];ee===void 0&&(xe==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),xe==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let Me={};Me.attribute=ee,ee&&ee.data&&(Me.data=ee.data),Z[xe]=Me,ne++}c.attributes=Z,c.attributesNum=ne,c.index=J}function v(){let L=c.newAttributes;for(let B=0,G=L.length;B<G;B++)L[B]=0}function M(L){P(L,0)}function P(L,B){let G=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;G[L]=1,J[L]===0&&(n.enableVertexAttribArray(L),J[L]=1),Z[L]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,B),Z[L]=B)}function R(){let L=c.newAttributes,B=c.enabledAttributes;for(let G=0,J=B.length;G<J;G++)B[G]!==L[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function C(L,B,G,J,Z,$,ne){ne===!0?n.vertexAttribIPointer(L,B,G,Z,$):n.vertexAttribPointer(L,B,G,J,Z,$)}function I(L,B,G,J){if(i.isWebGL2===!1&&(L.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Z=J.attributes,$=G.getAttributes(),ne=B.defaultAttributeValues;for(let ie in $){let xe=$[ie];if(xe.location>=0){let W=Z[ie];if(W===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let ee=W.normalized,Me=W.itemSize,Ee=t.get(W);if(Ee===void 0)continue;let Ae=Ee.buffer,Oe=Ee.type,Fe=Ee.bytesPerElement,Te=i.isWebGL2===!0&&(Oe===n.INT||Oe===n.UNSIGNED_INT||W.gpuType===op);if(W.isInterleavedBufferAttribute){let Ke=W.data,w=Ke.stride,pe=W.offset;if(Ke.isInstancedInterleavedBuffer){for(let q=0;q<xe.locationSize;q++)P(xe.location+q,Ke.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let q=0;q<xe.locationSize;q++)M(xe.location+q);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let q=0;q<xe.locationSize;q++)C(xe.location+q,Me/xe.locationSize,Oe,ee,w*Fe,(pe+Me/xe.locationSize*q)*Fe,Te)}else{if(W.isInstancedBufferAttribute){for(let Ke=0;Ke<xe.locationSize;Ke++)P(xe.location+Ke,W.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ke=0;Ke<xe.locationSize;Ke++)M(xe.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let Ke=0;Ke<xe.locationSize;Ke++)C(xe.location+Ke,Me/xe.locationSize,Oe,ee,Me*Fe,Me/xe.locationSize*Ke*Fe,Te)}}else if(ne!==void 0){let ee=ne[ie];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(xe.location,ee);break;case 3:n.vertexAttrib3fv(xe.location,ee);break;case 4:n.vertexAttrib4fv(xe.location,ee);break;default:n.vertexAttrib1fv(xe.location,ee)}}}}R()}function y(){H();for(let L in o){let B=o[L];for(let G in B){let J=B[G];for(let Z in J)x(J[Z].object),delete J[Z];delete B[G]}delete o[L]}}function S(L){if(o[L.id]===void 0)return;let B=o[L.id];for(let G in B){let J=B[G];for(let Z in J)x(J[Z].object),delete J[Z];delete B[G]}delete o[L.id]}function N(L){for(let B in o){let G=o[B];if(G[L.id]===void 0)continue;let J=G[L.id];for(let Z in J)x(J[Z].object),delete J[Z];delete G[L.id]}}function H(){Y(),u=!0,c!==l&&(c=l,d(c.object))}function Y(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:H,resetDefaultState:Y,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:M,disableUnusedAttributes:R}}function Qv(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,h){n.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,f){if(f===0)return;let d,x;if(s)d=n,x="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[x](r,u,h,f),t.update(h,r,f)}function c(u,h,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<f;x++)this.render(u[x],h[x]);else{d.multiDrawArraysWEBGL(r,u,0,h,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function e_(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=f>0,M=a||e.has("OES_texture_float"),P=v&&M,R=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:R}}function t_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ki,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,v=_*4,M=m.clippingState||null;l.value=M,M=u(x,f,v,d);for(let P=0;P!==v;++P)M[P]=t[P];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,x){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let m=d+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,M=d;v!==g;++v,M+=4)a.copy(h[v]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function n_(n){let e=new WeakMap;function t(a,o){return o===Iu?a.mapping=Nr:o===Du&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Iu||o===Du)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Na(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Hr=class extends wl{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pr=4,xd=[.125,.215,.35,.446,.526,.582],ks=20,xu=new Hr,vd=new Le,vu=null,_u=0,yu=0,zs=(1+Math.sqrt(5))/2,Er=1/zs,_d=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,zs,Er),new A(0,zs,-Er),new A(Er,0,zs),new A(-Er,0,zs),new A(zs,Er,0),new A(-zs,Er,0)],kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){vu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vu,_u,yu),e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vu=this._renderer.getRenderTarget(),_u=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:wn,format:kn,colorSpace:Xi,depthBuffer:!1},s=yd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yd(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i_(r)),this._blurMaterial=s_(r,e,t)}return s}_compileMaterial(e){let t=new Se(this._lodPlanes[0],e);this._renderer.compile(t,xu)}_sceneToCubeUV(e,t,i,s){let o=new hn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(vd),u.toneMapping=vi,u.autoClear=!1;let d=new An({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),x=new Se(new wt,d),g=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,g=!0):(d.color.copy(vd),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;Qo(s,_*v,m>2?v:0,v,v),u.setRenderTarget(s),g&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Nr||e.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Se(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,xu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_d[(s-1)%_d.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Se(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ks-1),g=r/x,p=isFinite(r)?1+Math.floor(u*g):ks;p>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ks}`);let m=[],_=0;for(let C=0;C<ks;++C){let I=C/g,y=Math.exp(-I*I/2);m.push(y),C===0?_+=y:C<p&&(_+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-i;let M=this._sizeLods[s],P=3*M*(s>v-Pr?s-v+Pr:0),R=4*(this._cubeSize-M);Qo(t,P,R,3*M,2*M),l.setRenderTarget(t),l.render(h,xu)}};function i_(n){let e=[],t=[],i=[],s=n,r=n-Pr+1+xd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Pr?l=xd[a-n+Pr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,g=3,p=2,m=1,_=new Float32Array(g*x*d),v=new Float32Array(p*x*d),M=new Float32Array(m*x*d);for(let R=0;R<d;R++){let C=R%3*2/3-1,I=R>2?0:-1,y=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];_.set(y,g*x*R),v.set(f,p*x*R);let S=[R,R,R,R,R,R];M.set(S,m*x*R)}let P=new xt;P.setAttribute("position",new Zt(_,g)),P.setAttribute("uv",new Zt(v,p)),P.setAttribute("faceIndex",new Zt(M,m)),e.push(P),s>Pr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function yd(n,e,t){let i=new rn(n,e,t);return i.texture.mapping=Xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function s_(n,e,t){let i=new Float32Array(ks),s=new A(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Md(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function bd(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function r_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Iu||l===Du,u=l===Nr||l===Fr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let h=e.get(o);return t===null&&(t=new kr(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),e.set(o,h),h.texture}else{if(e.has(o))return e.get(o).texture;{let h=o.image;if(c&&h&&h.height>0||u&&h&&s(h)){t===null&&(t=new kr(n));let f=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function a_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function o_(n,e,t,i){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);for(let x in f.morphAttributes){let g=f.morphAttributes[x];for(let p=0,m=g.length;p<m;p++)e.remove(g[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let x in f)e.update(f[x],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let x in d){let g=d[x];for(let p=0,m=g.length;p<m;p++)e.update(g[p],n.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,x=h.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let v=0,M=_.length;v<M;v+=3){let P=_[v+0],R=_[v+1],C=_[v+2];f.push(P,R,R,C,C,P)}}else if(x!==void 0){let _=x.array;g=x.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let P=v+0,R=v+1,C=v+2;f.push(P,R,R,C,C,P)}}else return;let p=new(gp(f)?Tl:Br)(f,1);p.version=g;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function l_(n,e,t,i){let s=i.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function u(d,x){n.drawElements(r,x,o,d*l),t.update(x,r,1)}function h(d,x,g){if(g===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,x,o,d*l,g),t.update(x,r,g)}function f(d,x,g){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<g;m++)this.render(d[m]/l,x[m]);else{p.multiDrawElementsWEBGL(r,x,0,o,d,0,g);let m=0;for(let _=0;_<g;_++)m+=x[_];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function c_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u_(n,e){return n[0]-e[0]}function h_(n,e){return Math.abs(e[1])-Math.abs(n[1])}function f_(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Mt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=d!==void 0?d.length:0,g=r.get(u);if(g===void 0||g.count!==x){let L=function(){H.dispose(),r.delete(u),u.removeEventListener("dispose",L)};g!==void 0&&g.texture.dispose();let _=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,P=u.morphAttributes.position||[],R=u.morphAttributes.normal||[],C=u.morphAttributes.color||[],I=0;_===!0&&(I=1),v===!0&&(I=2),M===!0&&(I=3);let y=u.attributes.position.count*I,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let N=new Float32Array(y*S*4*x),H=new bl(N,y,S,x);H.type=Vi,H.needsUpdate=!0;let Y=I*4;for(let B=0;B<x;B++){let G=P[B],J=R[B],Z=C[B],$=y*S*4*B;for(let ne=0;ne<G.count;ne++){let ie=ne*Y;_===!0&&(a.fromBufferAttribute(G,ne),N[$+ie+0]=a.x,N[$+ie+1]=a.y,N[$+ie+2]=a.z,N[$+ie+3]=0),v===!0&&(a.fromBufferAttribute(J,ne),N[$+ie+4]=a.x,N[$+ie+5]=a.y,N[$+ie+6]=a.z,N[$+ie+7]=0),M===!0&&(a.fromBufferAttribute(Z,ne),N[$+ie+8]=a.x,N[$+ie+9]=a.y,N[$+ie+10]=a.z,N[$+ie+11]=Z.itemSize===4?a.w:1)}}g={count:x,texture:H,size:new re(y,S)},r.set(u,g),u.addEventListener("dispose",L)}let p=0;for(let _=0;_<f.length;_++)p+=f[_];let m=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",m),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let d=f===void 0?0:f.length,x=i[u.id];if(x===void 0||x.length!==d){x=[];for(let v=0;v<d;v++)x[v]=[v,0];i[u.id]=x}for(let v=0;v<d;v++){let M=x[v];M[0]=v,M[1]=f[v]}x.sort(h_);for(let v=0;v<8;v++)v<d&&x[v][1]?(o[v][0]=x[v][0],o[v][1]=x[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(u_);let g=u.morphAttributes.position,p=u.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let M=o[v],P=M[0],R=M[1];P!==Number.MAX_SAFE_INTEGER&&R?(g&&u.getAttribute("morphTarget"+v)!==g[P]&&u.setAttribute("morphTarget"+v,g[P]),p&&u.getAttribute("morphNormal"+v)!==p[P]&&u.setAttribute("morphNormal"+v,p[P]),s[v]=R,m+=R):(g&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),p&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),s[v]=0)}let _=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",_),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function d_(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Rl=class extends Fn{constructor(e,t,i,s,r,a,o,l,c,u){if(u=u!==void 0?u:Ws,u!==Ws&&u!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ws&&(i=cs),i===void 0&&u===Or&&(i=Gs),super(null,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yp=new Fn,Mp=new Rl(1,1);Mp.compareFunction=mp;var bp=new bl,Sp=new zu,Ep=new Al,Sd=[],Ed=[],Td=new Float32Array(16),wd=new Float32Array(9),Ad=new Float32Array(4);function Xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sd[s];if(r===void 0&&(r=new Float32Array(s),Sd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yl(n,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Ad.set(i),n.uniformMatrix2fv(this.addr,!1,Ad),on(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;wd.set(i),n.uniformMatrix3fv(this.addr,!1,wd),on(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Td.set(i),n.uniformMatrix4fv(this.addr,!1,Td),on(t,i)}}function M_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Mp:yp;t.setTexture2D(e||r,s)}function P_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sp,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ep,s)}function I_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||bp,s)}function D_(n){switch(n){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return x_;case 35674:return v_;case 35675:return __;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return b_;case 35668:case 35672:return S_;case 35669:case 35673:return E_;case 5125:return T_;case 36294:return w_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return I_}}function U_(n,e){n.uniform1fv(this.addr,e)}function N_(n,e){let t=Xr(e,this.size,2);n.uniform2fv(this.addr,t)}function F_(n,e){let t=Xr(e,this.size,3);n.uniform3fv(this.addr,t)}function O_(n,e){let t=Xr(e,this.size,4);n.uniform4fv(this.addr,t)}function B_(n,e){let t=Xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z_(n,e){let t=Xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function H_(n,e){let t=Xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k_(n,e){n.uniform1iv(this.addr,e)}function V_(n,e){n.uniform2iv(this.addr,e)}function G_(n,e){n.uniform3iv(this.addr,e)}function W_(n,e){n.uniform4iv(this.addr,e)}function X_(n,e){n.uniform1uiv(this.addr,e)}function q_(n,e){n.uniform2uiv(this.addr,e)}function Y_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function Z_(n,e,t){let i=this.cache,s=e.length,r=Yl(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yp,r[a])}function J_(n,e,t){let i=this.cache,s=e.length,r=Yl(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sp,r[a])}function j_(n,e,t){let i=this.cache,s=e.length,r=Yl(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ep,r[a])}function K_(n,e,t){let i=this.cache,s=e.length,r=Yl(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bp,r[a])}function Q_(n){switch(n){case 5126:return U_;case 35664:return N_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return H_;case 5124:case 35670:return k_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return K_}}var Hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=D_(t.type)}},ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q_(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function Rd(n,e){n.seq.push(e),n.map[e.id]=e}function ey(n,e,t){let i=n.name,s=i.length;for(Mu.lastIndex=0;;){let r=Mu.exec(i),a=Mu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rd(t,c===void 0?new Hu(o,n,e):new ku(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Vu(o),Rd(t,h)),t=h}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);ey(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Cd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ty=37297,ny=0;function iy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function sy(n){let e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(n),i;switch(e===t?i="":e===gl&&t===ml?i="LinearDisplayP3ToLinearSRGB":e===ml&&t===gl&&(i="LinearSRGBToLinearDisplayP3"),n){case Xi:case ql:return[i,"LinearTransferOETF"];case Rt:case Ah:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Pd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+iy(n.getShaderSource(e),a)}else return s}function ry(n,e){let t=sy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ay(n,e){let t;switch(e){case yh:t="Linear";break;case Mh:t="Reinhard";break;case bh:t="OptimizedCineon";break;case io:t="ACESFilmic";break;case Sh:t="AgX";break;case x0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function oy(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Lr).join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Lr).join(`
`)}function cy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Lr(n){return n!==""}function Ld(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(n){return n.replace(hy,dy)}var fy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function dy(n,e){let t=et[e];if(t===void 0){let i=fy.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gu(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(n){return n.replace(py,my)}function my(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===sp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_h?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function xy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:e="ENVMAP_TYPE_CUBE";break;case Xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fr&&(e="ENVMAP_MODE_REFRACTION"),e}function _y(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case rp:e="ENVMAP_BLENDING_MULTIPLY";break;case m0:e="ENVMAP_BLENDING_MIX";break;case g0:e="ENVMAP_BLENDING_ADD";break}return e}function yy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function My(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gy(t),c=xy(t),u=vy(t),h=_y(t),f=yy(t),d=t.isWebGL2?"":oy(t),x=ly(t),g=cy(r),p=s.createProgram(),m,_,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),_=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Lr).join(`
`),_.length>0&&(_+=`
`)):(m=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),_=[d,Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?et.tonemapping_pars_fragment:"",t.toneMapping!==vi?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,ry("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Gu(a),a=Ld(a,t),a=Id(a,t),o=Gu(o),o=Ld(o,t),o=Id(o,t),a=Dd(a),o=Dd(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,_=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=v+m+a,P=v+_+o,R=Cd(s,s.VERTEX_SHADER,M),C=Cd(s,s.FRAGMENT_SHADER,P);s.attachShader(p,R),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(H){if(n.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p).trim(),L=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(C).trim(),G=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,R,C);else{let Z=Pd(s,R,"vertex"),$=Pd(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Y+`
`+Z+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(L===""||B==="")&&(J=!1);J&&(H.diagnostics={runnable:G,programLog:Y,vertexShader:{log:L,prefix:m},fragmentShader:{log:B,prefix:_}})}s.deleteShader(R),s.deleteShader(C),y=new Ur(s,p),S=uy(s,p)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,ty)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=R,this.fragmentShader=C,this}var by=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Xu(e),t.set(e,i)),i}},Xu=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function Sy(n,e,t,i,s,r,a){let o=new El,l=new Wu,c=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return y===0?"uv":`uv${y}`}function p(y,S,N,H,Y){let L=H.fog,B=Y.geometry,G=y.isMeshStandardMaterial?H.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||G),Z=J&&J.mapping===Xl?J.image.height:null,$=x[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=ne!==void 0?ne.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let W,ee,Me,Ee;if($){let ln=mi[$];W=ln.vertexShader,ee=ln.fragmentShader}else W=y.vertexShader,ee=y.fragmentShader,l.update(y),Me=l.getVertexShaderID(y),Ee=l.getFragmentShaderID(y);let Ae=n.getRenderTarget(),Oe=Y.isInstancedMesh===!0,Fe=Y.isBatchedMesh===!0,Te=!!y.map,Ke=!!y.matcap,w=!!J,pe=!!y.aoMap,q=!!y.lightMap,j=!!y.bumpMap,U=!!y.normalMap,Re=!!y.displacementMap,Ue=!!y.emissiveMap,E=!!y.metalnessMap,b=!!y.roughnessMap,z=y.anisotropy>0,se=y.clearcoat>0,K=y.iridescence>0,oe=y.sheen>0,Pe=y.transmission>0,he=z&&!!y.anisotropyMap,Ce=se&&!!y.clearcoatMap,Be=se&&!!y.clearcoatNormalMap,$e=se&&!!y.clearcoatRoughnessMap,ae=K&&!!y.iridescenceMap,te=K&&!!y.iridescenceThicknessMap,ce=oe&&!!y.sheenColorMap,ue=oe&&!!y.sheenRoughnessMap,le=!!y.specularMap,fe=!!y.specularColorMap,Xe=!!y.specularIntensityMap,ft=Pe&&!!y.transmissionMap,Dt=Pe&&!!y.thicknessMap,Qe=!!y.gradientMap,de=!!y.alphaMap,D=y.alphaTest>0,ve=!!y.alphaHash,be=!!y.extensions,Ve=!!B.attributes.uv1,ze=!!B.attributes.uv2,ct=!!B.attributes.uv3,ht=vi;return y.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ht=n.toneMapping),{isWebGL2:u,shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:ee,defines:y.defines,customVertexShaderID:Me,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Fe,instancing:Oe,instancingColor:Oe&&Y.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ae===null?n.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Xi,map:Te,matcap:Ke,envMap:w,envMapMode:w&&J.mapping,envMapCubeUVHeight:Z,aoMap:pe,lightMap:q,bumpMap:j,normalMap:U,displacementMap:f&&Re,emissiveMap:Ue,normalMapObjectSpace:U&&y.normalMapType===C0,normalMapTangentSpace:U&&y.normalMapType===wh,metalnessMap:E,roughnessMap:b,anisotropy:z,anisotropyMap:he,clearcoat:se,clearcoatMap:Ce,clearcoatNormalMap:Be,clearcoatRoughnessMap:$e,iridescence:K,iridescenceMap:ae,iridescenceThicknessMap:te,sheen:oe,sheenColorMap:ce,sheenRoughnessMap:ue,specularMap:le,specularColorMap:fe,specularIntensityMap:Xe,transmission:Pe,transmissionMap:ft,thicknessMap:Dt,gradientMap:Qe,opaque:y.transparent===!1&&y.blending===us,alphaMap:de,alphaTest:D,alphaHash:ve,combine:y.combine,mapUv:Te&&g(y.map.channel),aoMapUv:pe&&g(y.aoMap.channel),lightMapUv:q&&g(y.lightMap.channel),bumpMapUv:j&&g(y.bumpMap.channel),normalMapUv:U&&g(y.normalMap.channel),displacementMapUv:Re&&g(y.displacementMap.channel),emissiveMapUv:Ue&&g(y.emissiveMap.channel),metalnessMapUv:E&&g(y.metalnessMap.channel),roughnessMapUv:b&&g(y.roughnessMap.channel),anisotropyMapUv:he&&g(y.anisotropyMap.channel),clearcoatMapUv:Ce&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Be&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:te&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ue&&g(y.sheenRoughnessMap.channel),specularMapUv:le&&g(y.specularMap.channel),specularColorMapUv:fe&&g(y.specularColorMap.channel),specularIntensityMapUv:Xe&&g(y.specularIntensityMap.channel),transmissionMapUv:ft&&g(y.transmissionMap.channel),thicknessMapUv:Dt&&g(y.thicknessMap.channel),alphaMapUv:de&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(U||z),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:ze,vertexUv3s:ct,pointsUvs:Y.isPoints===!0&&!!B.attributes.uv&&(Te||de),fog:!!L,useFog:y.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:Y.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ht,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Te&&y.map.isVideoTexture===!0&&pt.getTransfer(y.map.colorSpace)===yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===qt,flipSided:y.side===$t,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:be&&y.extensions.derivatives===!0,extensionFragDepth:be&&y.extensions.fragDepth===!0,extensionDrawBuffers:be&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:be&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:be&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function m(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)S.push(N),S.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(_(S,y),v(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function _(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function M(y){let S=x[y.type],N;if(S){let H=mi[S];N=bi.clone(H.uniforms)}else N=y.uniforms;return N}function P(y,S){let N;for(let H=0,Y=c.length;H<Y;H++){let L=c[H];if(L.cacheKey===S){N=L,++N.usedTimes;break}}return N===void 0&&(N=new My(n,S,y,r),c.push(N)),N}function R(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),y.destroy()}}function C(y){l.remove(y)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:C,programs:c,dispose:I}}function Ey(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function Ty(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h,f,d,x,g,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=g,m.group=p),e++,m}function o(h,f,d,x,g,p){let m=a(h,f,d,x,g,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(h,f,d,x,g,p){let m=a(h,f,d,x,g,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||Ty),i.length>1&&i.sort(f||Nd),s.length>1&&s.sort(f||Nd)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function wy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fd,n.set(i,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ay(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Le};break;case"SpotLight":t={position:new A,direction:new A,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function Ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cy=0;function Py(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ly(n,e){let t=new Ay,i=Ry(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new A);let r=new A,a=new st,o=new st;function l(u,h){let f=0,d=0,x=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let g=0,p=0,m=0,_=0,v=0,M=0,P=0,R=0,C=0,I=0,y=0;u.sort(Py);let S=h===!0?Math.PI:1;for(let H=0,Y=u.length;H<Y;H++){let L=u[H],B=L.color,G=L.intensity,J=L.distance,Z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=B.r*G*S,d+=B.g*G*S,x+=B.b*G*S;else if(L.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(L.sh.coefficients[$],G);y++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let ne=L.shadow,ie=i.get(L);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.directionalShadow[g]=ie,s.directionalShadowMap[g]=Z,s.directionalShadowMatrix[g]=L.shadow.matrix,M++}s.directional[g]=$,g++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(B).multiplyScalar(G*S),$.distance=J,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,s.spot[m]=$;let ne=L.shadow;if(L.map&&(s.spotLightMap[C]=L.map,C++,ne.updateMatrices(L),L.castShadow&&I++),s.spotLightMatrix[m]=ne.matrix,L.castShadow){let ie=i.get(L);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.spotShadow[m]=ie,s.spotShadowMap[m]=Z,R++}m++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(B).multiplyScalar(G),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),s.rectArea[_]=$,_++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*S),$.distance=L.distance,$.decay=L.decay,L.castShadow){let ne=L.shadow,ie=i.get(L);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,s.pointShadow[p]=ie,s.pointShadowMap[p]=Z,s.pointShadowMatrix[p]=L.shadow.matrix,P++}s.point[p]=$,p++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(G*S),$.groundColor.copy(L.groundColor).multiplyScalar(G*S),s.hemi[v]=$,v++}}_>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=me.LTC_FLOAT_1,s.rectAreaLTC2=me.LTC_FLOAT_2):(s.rectAreaLTC1=me.LTC_HALF_1,s.rectAreaLTC2=me.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=me.LTC_FLOAT_1,s.rectAreaLTC2=me.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=me.LTC_HALF_1,s.rectAreaLTC2=me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=x;let N=s.hash;(N.directionalLength!==g||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==_||N.hemiLength!==v||N.numDirectionalShadows!==M||N.numPointShadows!==P||N.numSpotShadows!==R||N.numSpotMaps!==C||N.numLightProbes!==y)&&(s.directional.length=g,s.spot.length=m,s.rectArea.length=_,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=R+C-I,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=y,N.directionalLength=g,N.pointLength=p,N.spotLength=m,N.rectAreaLength=_,N.hemiLength=v,N.numDirectionalShadows=M,N.numPointShadows=P,N.numSpotShadows=R,N.numSpotMaps=C,N.numLightProbes=y,s.version=Cy++)}function c(u,h){let f=0,d=0,x=0,g=0,p=0,m=h.matrixWorldInverse;for(let _=0,v=u.length;_<v;_++){let M=u[_];if(M.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),f++}else if(M.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let P=s.rectArea[g];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),o.identity(),a.copy(M.matrixWorld),a.premultiply(m),o.extractRotation(a),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let P=s.point[d];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let P=s.hemi[p];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:s}}function Od(n,e){let t=new Ly(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(h){i.push(h)}function o(h){s.push(h)}function l(h){t.setup(i,h)}function c(h){t.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iy(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Od(n,e),t.set(r,[l])):a>=o.length?(l=new Od(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var qu=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=A0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yu=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uy=`uniform sampler2D shadow_pass;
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
}`;function Ny(n,e,t){let i=new Fa,s=new re,r=new re,a=new Mt,o=new qu({depthPacking:R0}),l=new Yu,c={},u=t.maxTextureSize,h={[fs]:$t,[$t]:fs,[qt]:qt},f=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Dy,fragmentShader:Uy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new xt;x.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Se(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sp;let m=this.type;this.render=function(R,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;let y=n.getRenderTarget(),S=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),H=n.state;H.setBlending(xi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=m!==Hi&&this.type===Hi,L=m===Hi&&this.type!==Hi;for(let B=0,G=R.length;B<G;B++){let J=R[B],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let $=Z.getFrameExtents();if(s.multiply($),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,Z.mapSize.y=r.y)),Z.map===null||Y===!0||L===!0){let ie=this.type!==Hi?{minFilter:nn,magFilter:nn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new rn(s.x,s.y,ie),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ne=Z.getViewportCount();for(let ie=0;ie<ne;ie++){let xe=Z.getViewport(ie);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),H.viewport(a),Z.updateMatrices(J,ie),i=Z.getFrustum(),M(C,I,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===Hi&&_(Z,I),Z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,S,N)};function _(R,C){let I=e.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new rn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(C,null,I,f,g,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(C,null,I,d,g,null)}function v(R,C,I,y){let S=null,N=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)S=N;else if(S=I.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=S.uuid,Y=C.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let B=L[Y];B===void 0&&(B=S.clone(),L[Y]=B,C.addEventListener("dispose",P)),S=B}if(S.visible=C.visible,S.wireframe=C.wireframe,y===Hi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=n.properties.get(S);H.light=I}return S}function M(R,C,I,y,S){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Hi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let Y=e.update(R),L=R.material;if(Array.isArray(L)){let B=Y.groups;for(let G=0,J=B.length;G<J;G++){let Z=B[G],$=L[Z.materialIndex];if($&&$.visible){let ne=v(R,$,y,S);R.onBeforeShadow(n,R,C,I,Y,ne,Z),n.renderBufferDirect(I,null,Y,ne,R,Z),R.onAfterShadow(n,R,C,I,Y,ne,Z)}}}else if(L.visible){let B=v(R,L,y,S);R.onBeforeShadow(n,R,C,I,Y,B,null),n.renderBufferDirect(I,null,Y,B,R,null),R.onAfterShadow(n,R,C,I,Y,B,null)}}let H=R.children;for(let Y=0,L=H.length;Y<L;Y++)M(H[Y],C,I,y,S)}function P(R){R.target.removeEventListener("dispose",P);for(let I in c){let y=c[I],S=R.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}function Fy(n,e,t){let i=t.isWebGL2;function s(){let D=!1,ve=new Mt,be=null,Ve=new Mt(0,0,0,0);return{setMask:function(ze){be!==ze&&!D&&(n.colorMask(ze,ze,ze,ze),be=ze)},setLocked:function(ze){D=ze},setClear:function(ze,ct,ht,Wt,ln){ln===!0&&(ze*=Wt,ct*=Wt,ht*=Wt),ve.set(ze,ct,ht,Wt),Ve.equals(ve)===!1&&(n.clearColor(ze,ct,ht,Wt),Ve.copy(ve))},reset:function(){D=!1,be=null,Ve.set(-1,0,0,0)}}}function r(){let D=!1,ve=null,be=null,Ve=null;return{setTest:function(ze){ze?Fe(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(ze){ve!==ze&&!D&&(n.depthMask(ze),ve=ze)},setFunc:function(ze){if(be!==ze){switch(ze){case l0:n.depthFunc(n.NEVER);break;case c0:n.depthFunc(n.ALWAYS);break;case u0:n.depthFunc(n.LESS);break;case hl:n.depthFunc(n.LEQUAL);break;case h0:n.depthFunc(n.EQUAL);break;case f0:n.depthFunc(n.GEQUAL);break;case d0:n.depthFunc(n.GREATER);break;case p0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=ze}},setLocked:function(ze){D=ze},setClear:function(ze){Ve!==ze&&(n.clearDepth(ze),Ve=ze)},reset:function(){D=!1,ve=null,be=null,Ve=null}}}function a(){let D=!1,ve=null,be=null,Ve=null,ze=null,ct=null,ht=null,Wt=null,ln=null;return{setTest:function(gt){D||(gt?Fe(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(gt){ve!==gt&&!D&&(n.stencilMask(gt),ve=gt)},setFunc:function(gt,Tt,mn){(be!==gt||Ve!==Tt||ze!==mn)&&(n.stencilFunc(gt,Tt,mn),be=gt,Ve=Tt,ze=mn)},setOp:function(gt,Tt,mn){(ct!==gt||ht!==Tt||Wt!==mn)&&(n.stencilOp(gt,Tt,mn),ct=gt,ht=Tt,Wt=mn)},setLocked:function(gt){D=gt},setClear:function(gt){ln!==gt&&(n.clearStencil(gt),ln=gt)},reset:function(){D=!1,ve=null,be=null,Ve=null,ze=null,ct=null,ht=null,Wt=null,ln=null}}}let o=new s,l=new r,c=new a,u=new WeakMap,h=new WeakMap,f={},d={},x=new WeakMap,g=[],p=null,m=!1,_=null,v=null,M=null,P=null,R=null,C=null,I=null,y=new Le(0,0,0),S=0,N=!1,H=null,Y=null,L=null,B=null,G=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,$=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=$>=1):ne.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=$>=2);let ie=null,xe={},W=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),Me=new Mt().fromArray(W),Ee=new Mt().fromArray(ee);function Ae(D,ve,be,Ve){let ze=new Uint8Array(4),ct=n.createTexture();n.bindTexture(D,ct),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ht=0;ht<be;ht++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(ve,0,n.RGBA,1,1,Ve,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(ve+ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return ct}let Oe={};Oe[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Oe[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Fe(n.DEPTH_TEST),l.setFunc(hl),Ue(!1),E(xf),Fe(n.CULL_FACE),U(xi);function Fe(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function Te(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function Ke(D,ve){return d[D]!==ve?(n.bindFramebuffer(D,ve),d[D]=ve,i&&(D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ve),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ve)),!0):!1}function w(D,ve){let be=g,Ve=!1;if(D)if(be=x.get(ve),be===void 0&&(be=[],x.set(ve,be)),D.isWebGLMultipleRenderTargets){let ze=D.texture;if(be.length!==ze.length||be[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,ht=ze.length;ct<ht;ct++)be[ct]=n.COLOR_ATTACHMENT0+ct;be.length=ze.length,Ve=!0}}else be[0]!==n.COLOR_ATTACHMENT0&&(be[0]=n.COLOR_ATTACHMENT0,Ve=!0);else be[0]!==n.BACK&&(be[0]=n.BACK,Ve=!0);Ve&&(t.isWebGL2?n.drawBuffers(be):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(be))}function pe(D){return p!==D?(n.useProgram(D),p=D,!0):!1}let q={[Hs]:n.FUNC_ADD,[Ym]:n.FUNC_SUBTRACT,[$m]:n.FUNC_REVERSE_SUBTRACT};if(i)q[yf]=n.MIN,q[Mf]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(q[yf]=D.MIN_EXT,q[Mf]=D.MAX_EXT)}let j={[Zm]:n.ZERO,[Jm]:n.ONE,[jm]:n.SRC_COLOR,[Pu]:n.SRC_ALPHA,[i0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[Lu]:n.ONE_MINUS_SRC_ALPHA,[n0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[s0]:n.CONSTANT_COLOR,[r0]:n.ONE_MINUS_CONSTANT_COLOR,[a0]:n.CONSTANT_ALPHA,[o0]:n.ONE_MINUS_CONSTANT_ALPHA};function U(D,ve,be,Ve,ze,ct,ht,Wt,ln,gt){if(D===xi){m===!0&&(Te(n.BLEND),m=!1);return}if(m===!1&&(Fe(n.BLEND),m=!0),D!==qm){if(D!==_||gt!==N){if((v!==Hs||R!==Hs)&&(n.blendEquation(n.FUNC_ADD),v=Hs,R=Hs),gt)switch(D){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wi:n.blendFunc(n.ONE,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _f:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,P=null,C=null,I=null,y.set(0,0,0),S=0,_=D,N=gt}return}ze=ze||ve,ct=ct||be,ht=ht||Ve,(ve!==v||ze!==R)&&(n.blendEquationSeparate(q[ve],q[ze]),v=ve,R=ze),(be!==M||Ve!==P||ct!==C||ht!==I)&&(n.blendFuncSeparate(j[be],j[Ve],j[ct],j[ht]),M=be,P=Ve,C=ct,I=ht),(Wt.equals(y)===!1||ln!==S)&&(n.blendColor(Wt.r,Wt.g,Wt.b,ln),y.copy(Wt),S=ln),_=D,N=!1}function Re(D,ve){D.side===qt?Te(n.CULL_FACE):Fe(n.CULL_FACE);let be=D.side===$t;ve&&(be=!be),Ue(be),D.blending===us&&D.transparent===!1?U(xi):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Ve=D.stencilWrite;c.setTest(Ve),Ve&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),z(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Fe(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(D){H!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),H=D)}function E(D){D!==Wm?(Fe(n.CULL_FACE),D!==Y&&(D===xf?n.cullFace(n.BACK):D===Xm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),Y=D}function b(D){D!==L&&(Z&&n.lineWidth(D),L=D)}function z(D,ve,be){D?(Fe(n.POLYGON_OFFSET_FILL),(B!==ve||G!==be)&&(n.polygonOffset(ve,be),B=ve,G=be)):Te(n.POLYGON_OFFSET_FILL)}function se(D){D?Fe(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function K(D){D===void 0&&(D=n.TEXTURE0+J-1),ie!==D&&(n.activeTexture(D),ie=D)}function oe(D,ve,be){be===void 0&&(ie===null?be=n.TEXTURE0+J-1:be=ie);let Ve=xe[be];Ve===void 0&&(Ve={type:void 0,texture:void 0},xe[be]=Ve),(Ve.type!==D||Ve.texture!==ve)&&(ie!==be&&(n.activeTexture(be),ie=be),n.bindTexture(D,ve||Oe[D]),Ve.type=D,Ve.texture=ve)}function Pe(){let D=xe[ie];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $e(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function fe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(D){Me.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Me.copy(D))}function ft(D){Ee.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ee.copy(D))}function Dt(D,ve){let be=h.get(ve);be===void 0&&(be=new WeakMap,h.set(ve,be));let Ve=be.get(D);Ve===void 0&&(Ve=n.getUniformBlockIndex(ve,D.name),be.set(D,Ve))}function Qe(D,ve){let Ve=h.get(ve).get(D);u.get(ve)!==Ve&&(n.uniformBlockBinding(ve,Ve,D.__bindingPointIndex),u.set(ve,Ve))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ie=null,xe={},d={},x=new WeakMap,g=[],p=null,m=!1,_=null,v=null,M=null,P=null,R=null,C=null,I=null,y=new Le(0,0,0),S=0,N=!1,H=null,Y=null,L=null,B=null,G=null,Me.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Fe,disable:Te,bindFramebuffer:Ke,drawBuffers:w,useProgram:pe,setBlending:U,setMaterial:Re,setFlipSided:Ue,setCullFace:E,setLineWidth:b,setPolygonOffset:z,setScissorTest:se,activeTexture:K,bindTexture:oe,unbindTexture:Pe,compressedTexImage2D:he,compressedTexImage3D:Ce,texImage2D:le,texImage3D:fe,updateUBOMapping:Dt,uniformBlockBinding:Qe,texStorage2D:ce,texStorage3D:ue,texSubImage2D:Be,texSubImage3D:$e,compressedTexSubImage2D:ae,compressedTexSubImage3D:te,scissor:Xe,viewport:ft,reset:de}}function Oy(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return d?new OffscreenCanvas(E,b):_l("canvas")}function g(E,b,z,se){let K=1;if((E.width>se||E.height>se)&&(K=se/Math.max(E.width,E.height)),K<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let oe=b?vl:Math.floor,Pe=oe(K*E.width),he=oe(K*E.height);h===void 0&&(h=x(Pe,he));let Ce=z?x(Pe,he):h;return Ce.width=Pe,Ce.height=he,Ce.getContext("2d").drawImage(E,0,0,Pe,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Pe+"x"+he+")."),Ce}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function p(E){return Ou(E.width)&&Ou(E.height)}function m(E){return o?!1:E.wrapS!==ni||E.wrapT!==ni||E.minFilter!==nn&&E.minFilter!==Hn}function _(E,b){return E.generateMipmaps&&b&&E.minFilter!==nn&&E.minFilter!==Hn}function v(E){n.generateMipmap(E)}function M(E,b,z,se,K=!1){if(o===!1)return b;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe=b;if(b===n.RED&&(z===n.FLOAT&&(oe=n.R32F),z===n.HALF_FLOAT&&(oe=n.R16F),z===n.UNSIGNED_BYTE&&(oe=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(oe=n.R8UI),z===n.UNSIGNED_SHORT&&(oe=n.R16UI),z===n.UNSIGNED_INT&&(oe=n.R32UI),z===n.BYTE&&(oe=n.R8I),z===n.SHORT&&(oe=n.R16I),z===n.INT&&(oe=n.R32I)),b===n.RG&&(z===n.FLOAT&&(oe=n.RG32F),z===n.HALF_FLOAT&&(oe=n.RG16F),z===n.UNSIGNED_BYTE&&(oe=n.RG8)),b===n.RGBA){let Pe=K?pl:pt.getTransfer(se);z===n.FLOAT&&(oe=n.RGBA32F),z===n.HALF_FLOAT&&(oe=n.RGBA16F),z===n.UNSIGNED_BYTE&&(oe=Pe===yt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function P(E,b,z){return _(E,z)===!0||E.isFramebufferTexture&&E.minFilter!==nn&&E.minFilter!==Hn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function R(E){return E===nn||E===Sf||E===Yc?n.NEAREST:n.LINEAR}function C(E){let b=E.target;b.removeEventListener("dispose",C),y(b),b.isVideoTexture&&u.delete(b)}function I(E){let b=E.target;b.removeEventListener("dispose",I),N(b)}function y(E){let b=i.get(E);if(b.__webglInit===void 0)return;let z=E.source,se=f.get(z);if(se){let K=se[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(E),Object.keys(se).length===0&&f.delete(z)}i.remove(E)}function S(E){let b=i.get(E);n.deleteTexture(b.__webglTexture);let z=E.source,se=f.get(z);delete se[b.__cacheKey],a.memory.textures--}function N(E){let b=E.texture,z=i.get(E),se=i.get(b);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(z.__webglFramebuffer[K]))for(let oe=0;oe<z.__webglFramebuffer[K].length;oe++)n.deleteFramebuffer(z.__webglFramebuffer[K][oe]);else n.deleteFramebuffer(z.__webglFramebuffer[K]);z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer[K])}else{if(Array.isArray(z.__webglFramebuffer))for(let K=0;K<z.__webglFramebuffer.length;K++)n.deleteFramebuffer(z.__webglFramebuffer[K]);else n.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&n.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&n.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let K=0;K<z.__webglColorRenderbuffer.length;K++)z.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(z.__webglColorRenderbuffer[K]);z.__webglDepthRenderbuffer&&n.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let K=0,oe=b.length;K<oe;K++){let Pe=i.get(b[K]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),a.memory.textures--),i.remove(b[K])}i.remove(b),i.remove(E)}let H=0;function Y(){H=0}function L(){let E=H;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),H+=1,E}function B(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function G(E,b){let z=i.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){let se=E.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Me(z,E,b);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function J(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Me(z,E,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Z(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Me(z,E,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function $(E,b){let z=i.get(E);if(E.version>0&&z.__version!==E.version){Ee(z,E,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}let ne={[_i]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Uu]:n.MIRRORED_REPEAT},ie={[nn]:n.NEAREST,[Sf]:n.NEAREST_MIPMAP_NEAREST,[Yc]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[_0]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},xe={[P0]:n.NEVER,[F0]:n.ALWAYS,[L0]:n.LESS,[mp]:n.LEQUAL,[I0]:n.EQUAL,[N0]:n.GEQUAL,[D0]:n.GREATER,[U0]:n.NOTEQUAL};function W(E,b,z){if(z?(n.texParameteri(E,n.TEXTURE_WRAP_S,ne[b.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,ne[b.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,ne[b.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ie[b.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ie[b.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==ni||b.wrapT!==ni)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,R(b.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,R(b.minFilter)),b.minFilter!==nn&&b.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,xe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===nn||b.minFilter!==Yc&&b.minFilter!==qs||b.type===Vi&&e.has("OES_texture_float_linear")===!1||o===!1&&b.type===wn&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(E,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function ee(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",C));let se=b.source,K=f.get(se);K===void 0&&(K={},f.set(se,K));let oe=B(b);if(oe!==E.__cacheKey){K[oe]===void 0&&(K[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),K[oe].usedTimes++;let Pe=K[E.__cacheKey];Pe!==void 0&&(K[E.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(b)),E.__cacheKey=oe,E.__webglTexture=K[oe].texture}return z}function Me(E,b,z){let se=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(se=n.TEXTURE_3D);let K=ee(E,b),oe=b.source;t.bindTexture(se,E.__webglTexture,n.TEXTURE0+z);let Pe=i.get(oe);if(oe.version!==Pe.__version||K===!0){t.activeTexture(n.TEXTURE0+z);let he=pt.getPrimaries(pt.workingColorSpace),Ce=b.colorSpace===Vn?null:pt.getPrimaries(b.colorSpace),Be=b.colorSpace===Vn||he===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let $e=m(b)&&p(b.image)===!1,ae=g(b.image,$e,!1,s.maxTextureSize);ae=Ue(b,ae);let te=p(ae)||o,ce=r.convert(b.format,b.colorSpace),ue=r.convert(b.type),le=M(b.internalFormat,ce,ue,b.colorSpace,b.isVideoTexture);W(se,b,te);let fe,Xe=b.mipmaps,ft=o&&b.isVideoTexture!==!0&&le!==dp,Dt=Pe.__version===void 0||K===!0,Qe=P(b,ae,te);if(b.isDepthTexture)le=n.DEPTH_COMPONENT,o?b.type===Vi?le=n.DEPTH_COMPONENT32F:b.type===cs?le=n.DEPTH_COMPONENT24:b.type===Gs?le=n.DEPTH24_STENCIL8:le=n.DEPTH_COMPONENT16:b.type===Vi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ws&&le===n.DEPTH_COMPONENT&&b.type!==Eh&&b.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=cs,ue=r.convert(b.type)),b.format===Or&&le===n.DEPTH_COMPONENT&&(le=n.DEPTH_STENCIL,b.type!==Gs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Gs,ue=r.convert(b.type))),Dt&&(ft?t.texStorage2D(n.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,ce,ue,null));else if(b.isDataTexture)if(Xe.length>0&&te){ft&&Dt&&t.texStorage2D(n.TEXTURE_2D,Qe,le,Xe[0].width,Xe[0].height);for(let de=0,D=Xe.length;de<D;de++)fe=Xe[de],ft?t.texSubImage2D(n.TEXTURE_2D,de,0,0,fe.width,fe.height,ce,ue,fe.data):t.texImage2D(n.TEXTURE_2D,de,le,fe.width,fe.height,0,ce,ue,fe.data);b.generateMipmaps=!1}else ft?(Dt&&t.texStorage2D(n.TEXTURE_2D,Qe,le,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,ce,ue,ae.data)):t.texImage2D(n.TEXTURE_2D,0,le,ae.width,ae.height,0,ce,ue,ae.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ft&&Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,le,Xe[0].width,Xe[0].height,ae.depth);for(let de=0,D=Xe.length;de<D;de++)fe=Xe[de],b.format!==kn?ce!==null?ft?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,fe.width,fe.height,ae.depth,ce,fe.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,le,fe.width,fe.height,ae.depth,0,fe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,fe.width,fe.height,ae.depth,ce,ue,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,le,fe.width,fe.height,ae.depth,0,ce,ue,fe.data)}else{ft&&Dt&&t.texStorage2D(n.TEXTURE_2D,Qe,le,Xe[0].width,Xe[0].height);for(let de=0,D=Xe.length;de<D;de++)fe=Xe[de],b.format!==kn?ce!==null?ft?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,fe.width,fe.height,ce,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,de,le,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?t.texSubImage2D(n.TEXTURE_2D,de,0,0,fe.width,fe.height,ce,ue,fe.data):t.texImage2D(n.TEXTURE_2D,de,le,fe.width,fe.height,0,ce,ue,fe.data)}else if(b.isDataArrayTexture)ft?(Dt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,le,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ce,ue,ae.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,ce,ue,ae.data);else if(b.isData3DTexture)ft?(Dt&&t.texStorage3D(n.TEXTURE_3D,Qe,le,ae.width,ae.height,ae.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ce,ue,ae.data)):t.texImage3D(n.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,ce,ue,ae.data);else if(b.isFramebufferTexture){if(Dt)if(ft)t.texStorage2D(n.TEXTURE_2D,Qe,le,ae.width,ae.height);else{let de=ae.width,D=ae.height;for(let ve=0;ve<Qe;ve++)t.texImage2D(n.TEXTURE_2D,ve,le,de,D,0,ce,ue,null),de>>=1,D>>=1}}else if(Xe.length>0&&te){ft&&Dt&&t.texStorage2D(n.TEXTURE_2D,Qe,le,Xe[0].width,Xe[0].height);for(let de=0,D=Xe.length;de<D;de++)fe=Xe[de],ft?t.texSubImage2D(n.TEXTURE_2D,de,0,0,ce,ue,fe):t.texImage2D(n.TEXTURE_2D,de,le,ce,ue,fe);b.generateMipmaps=!1}else ft?(Dt&&t.texStorage2D(n.TEXTURE_2D,Qe,le,ae.width,ae.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,ue,ae)):t.texImage2D(n.TEXTURE_2D,0,le,ce,ue,ae);_(b,te)&&v(se),Pe.__version=oe.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ee(E,b,z){if(b.image.length!==6)return;let se=ee(E,b),K=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let oe=i.get(K);if(K.version!==oe.__version||se===!0){t.activeTexture(n.TEXTURE0+z);let Pe=pt.getPrimaries(pt.workingColorSpace),he=b.colorSpace===Vn?null:pt.getPrimaries(b.colorSpace),Ce=b.colorSpace===Vn||Pe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Be=b.isCompressedTexture||b.image[0].isCompressedTexture,$e=b.image[0]&&b.image[0].isDataTexture,ae=[];for(let de=0;de<6;de++)!Be&&!$e?ae[de]=g(b.image[de],!1,!0,s.maxCubemapSize):ae[de]=$e?b.image[de].image:b.image[de],ae[de]=Ue(b,ae[de]);let te=ae[0],ce=p(te)||o,ue=r.convert(b.format,b.colorSpace),le=r.convert(b.type),fe=M(b.internalFormat,ue,le,b.colorSpace),Xe=o&&b.isVideoTexture!==!0,ft=oe.__version===void 0||se===!0,Dt=P(b,te,ce);W(n.TEXTURE_CUBE_MAP,b,ce);let Qe;if(Be){Xe&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,fe,te.width,te.height);for(let de=0;de<6;de++){Qe=ae[de].mipmaps;for(let D=0;D<Qe.length;D++){let ve=Qe[D];b.format!==kn?ue!==null?Xe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,ve.width,ve.height,ue,ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,fe,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,ve.width,ve.height,ue,le,ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,fe,ve.width,ve.height,0,ue,le,ve.data)}}}else{Qe=b.mipmaps,Xe&&ft&&(Qe.length>0&&Dt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Dt,fe,ae[0].width,ae[0].height));for(let de=0;de<6;de++)if($e){Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ae[de].width,ae[de].height,ue,le,ae[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,ae[de].width,ae[de].height,0,ue,le,ae[de].data);for(let D=0;D<Qe.length;D++){let be=Qe[D].image[de].image;Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,be.width,be.height,ue,le,be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,fe,be.width,be.height,0,ue,le,be.data)}}else{Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ue,le,ae[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,ue,le,ae[de]);for(let D=0;D<Qe.length;D++){let ve=Qe[D];Xe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,ue,le,ve.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,fe,ue,le,ve.image[de])}}}_(b,ce)&&v(n.TEXTURE_CUBE_MAP),oe.__version=K.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Ae(E,b,z,se,K,oe){let Pe=r.convert(z.format,z.colorSpace),he=r.convert(z.type),Ce=M(z.internalFormat,Pe,he,z.colorSpace);if(!i.get(b).__hasExternalTextures){let $e=Math.max(1,b.width>>oe),ae=Math.max(1,b.height>>oe);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,oe,Ce,$e,ae,b.depth,0,Pe,he,null):t.texImage2D(K,oe,Ce,$e,ae,0,Pe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),U(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,K,i.get(z).__webglTexture,0,j(b)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,K,i.get(z).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(E,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let se=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(z||U(b)){let K=b.depthTexture;K&&K.isDepthTexture&&(K.type===Vi?se=n.DEPTH_COMPONENT32F:K.type===cs&&(se=n.DEPTH_COMPONENT24));let oe=j(b);U(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,se,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,se,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){let se=j(b);z&&U(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,b.width,b.height):U(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let se=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let K=0;K<se.length;K++){let oe=se[K],Pe=r.convert(oe.format,oe.colorSpace),he=r.convert(oe.type),Ce=M(oe.internalFormat,Pe,he,oe.colorSpace),Be=j(b);z&&U(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ce,b.width,b.height):U(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ce,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let se=i.get(b.depthTexture).__webglTexture,K=j(b);if(b.depthTexture.format===Ws)U(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(b.depthTexture.format===Or)U(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Te(E){let b=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Fe(b.__webglFramebuffer,E)}else if(z){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]=n.createRenderbuffer(),Oe(b.__webglDepthbuffer[se],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Oe(b.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(E,b,z){let se=i.get(E);b!==void 0&&Ae(se.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Te(E)}function w(E){let b=E.texture,z=i.get(E),se=i.get(b);E.addEventListener("dispose",I),E.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=b.version,a.memory.textures++);let K=E.isWebGLCubeRenderTarget===!0,oe=E.isWebGLMultipleRenderTargets===!0,Pe=p(E)||o;if(K){z.__webglFramebuffer=[];for(let he=0;he<6;he++)if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[he]=[];for(let Ce=0;Ce<b.mipmaps.length;Ce++)z.__webglFramebuffer[he][Ce]=n.createFramebuffer()}else z.__webglFramebuffer[he]=n.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)z.__webglFramebuffer[he]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(oe)if(s.drawBuffers){let he=E.texture;for(let Ce=0,Be=he.length;Ce<Be;Ce++){let $e=i.get(he[Ce]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&U(E)===!1){let he=oe?b:[b];z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Ce=0;Ce<he.length;Ce++){let Be=he[Ce];z.__webglColorRenderbuffer[Ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Ce]);let $e=r.convert(Be.format,Be.colorSpace),ae=r.convert(Be.type),te=M(Be.internalFormat,$e,ae,Be.colorSpace,E.isXRRenderTarget===!0),ce=j(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,te,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,z.__webglColorRenderbuffer[Ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),W(n.TEXTURE_CUBE_MAP,b,Pe);for(let he=0;he<6;he++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)Ae(z.__webglFramebuffer[he][Ce],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce);else Ae(z.__webglFramebuffer[he],E,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);_(b,Pe)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let he=E.texture;for(let Ce=0,Be=he.length;Ce<Be;Ce++){let $e=he[Ce],ae=i.get($e);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),W(n.TEXTURE_2D,$e,Pe),Ae(z.__webglFramebuffer,E,$e,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,0),_($e,Pe)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?he=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(he,se.__webglTexture),W(he,b,Pe),o&&b.mipmaps&&b.mipmaps.length>0)for(let Ce=0;Ce<b.mipmaps.length;Ce++)Ae(z.__webglFramebuffer[Ce],E,b,n.COLOR_ATTACHMENT0,he,Ce);else Ae(z.__webglFramebuffer,E,b,n.COLOR_ATTACHMENT0,he,0);_(b,Pe)&&v(he),t.unbindTexture()}E.depthBuffer&&Te(E)}function pe(E){let b=p(E)||o,z=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let se=0,K=z.length;se<K;se++){let oe=z[se];if(_(oe,b)){let Pe=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,he=i.get(oe).__webglTexture;t.bindTexture(Pe,he),v(Pe),t.unbindTexture()}}}function q(E){if(o&&E.samples>0&&U(E)===!1){let b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],z=E.width,se=E.height,K=n.COLOR_BUFFER_BIT,oe=[],Pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(E),Ce=E.isWebGLMultipleRenderTargets===!0;if(Ce)for(let Be=0;Be<b.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Be=0;Be<b.length;Be++){oe.push(n.COLOR_ATTACHMENT0+Be),E.depthBuffer&&oe.push(Pe);let $e=he.__ignoreDepthValues!==void 0?he.__ignoreDepthValues:!1;if($e===!1&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),Ce&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[Be]),$e===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Pe]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Pe])),Ce){let ae=i.get(b[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,z,se,0,0,z,se,K,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ce)for(let Be=0;Be<b.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,he.__webglColorRenderbuffer[Be]);let $e=i.get(b[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}}function j(E){return Math.min(s.maxSamples,E.samples)}function U(E){let b=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Re(E){let b=a.render.frame;u.get(E)!==b&&(u.set(E,b),E.update())}function Ue(E,b){let z=E.colorSpace,se=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===Fu||z!==Xi&&z!==Vn&&(pt.getTransfer(z)===yt?o===!1?e.has("EXT_sRGB")===!0&&se===kn?(E.format=Fu,E.minFilter=Hn,E.generateMipmaps=!1):b=yl.sRGBToLinear(b):(se!==kn||K!==hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}this.allocateTextureUnit=L,this.resetTextureUnits=Y,this.setTexture2D=G,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=$,this.rebindTextures=Ke,this.setupRenderTarget=w,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=U}function By(n,e,t){let i=t.isWebGL2;function s(r,a=Vn){let o,l=pt.getTransfer(a);if(r===hs)return n.UNSIGNED_BYTE;if(r===lp)return n.UNSIGNED_SHORT_4_4_4_4;if(r===cp)return n.UNSIGNED_SHORT_5_5_5_1;if(r===y0)return n.BYTE;if(r===M0)return n.SHORT;if(r===Eh)return n.UNSIGNED_SHORT;if(r===op)return n.INT;if(r===cs)return n.UNSIGNED_INT;if(r===Vi)return n.FLOAT;if(r===wn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===b0)return n.ALPHA;if(r===kn)return n.RGBA;if(r===S0)return n.LUMINANCE;if(r===E0)return n.LUMINANCE_ALPHA;if(r===Ws)return n.DEPTH_COMPONENT;if(r===Or)return n.DEPTH_STENCIL;if(r===Fu)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Th)return n.RED;if(r===up)return n.RED_INTEGER;if(r===T0)return n.RG;if(r===hp)return n.RG_INTEGER;if(r===fp)return n.RGBA_INTEGER;if(r===$c||r===Zc||r===Jc||r===jc)if(l===yt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===$c)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Zc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Jc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===jc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===$c)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Zc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Jc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===jc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ef||r===Tf||r===wf||r===Af)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ef)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Af)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dp)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rf||r===Cf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Rf)return l===yt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Cf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Pf||r===Lf||r===If||r===Df||r===Uf||r===Nf||r===Ff||r===Of||r===Bf||r===zf||r===Hf||r===kf||r===Vf||r===Gf)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Pf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Lf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===If)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Df)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ff)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Of)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===zf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Gf)return l===yt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Kc||r===Wf||r===Xf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Kc)return l===yt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Wf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Xf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===w0||r===qf||r===Yf||r===$f)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Kc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===qf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Yf)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$f)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Gs?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var $u=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zy={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zu=class extends ds{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,g=t.getContextAttributes(),p=null,m=null,_=[],v=[],M=new re,P=null,R=new hn;R.layers.enable(1),R.viewport=new Mt;let C=new hn;C.layers.enable(2),C.viewport=new Mt;let I=[R,C],y=new $u;y.layers.enable(1),y.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=_[W];return ee===void 0&&(ee=new Ra,_[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=_[W];return ee===void 0&&(ee=new Ra,_[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=_[W];return ee===void 0&&(ee=new Ra,_[W]=ee),ee.getHandSpace()};function H(W){let ee=v.indexOf(W.inputSource);if(ee===-1)return;let Me=_[ee];Me!==void 0&&(Me.update(W.inputSource,W.frame,c||a),Me.dispatchEvent({type:W.type,data:W.inputSource}))}function Y(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",L);for(let W=0;W<_.length;W++){let ee=v[W];ee!==null&&(v[W]=null,_[W].disconnect(ee))}S=null,N=null,e.setRenderTarget(p),d=null,f=null,h=null,s=null,m=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new rn(d.framebufferWidth,d.framebufferHeight,{format:kn,type:hs,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ee=null,Me=null,Ee=null;g.depth&&(Ee=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?Or:Ws,Me=g.stencil?Gs:cs);let Ae={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new rn(f.textureWidth,f.textureHeight,{format:kn,type:hs,depthTexture:new Rl(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Oe=e.properties.get(m);Oe.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function L(W){for(let ee=0;ee<W.removed.length;ee++){let Me=W.removed[ee],Ee=v.indexOf(Me);Ee>=0&&(v[Ee]=null,_[Ee].disconnect(Me))}for(let ee=0;ee<W.added.length;ee++){let Me=W.added[ee],Ee=v.indexOf(Me);if(Ee===-1){for(let Oe=0;Oe<_.length;Oe++)if(Oe>=v.length){v.push(Me),Ee=Oe;break}else if(v[Oe]===null){v[Oe]=Me,Ee=Oe;break}if(Ee===-1)break}let Ae=_[Ee];Ae&&Ae.connect(Me)}}let B=new A,G=new A;function J(W,ee,Me){B.setFromMatrixPosition(ee.matrixWorld),G.setFromMatrixPosition(Me.matrixWorld);let Ee=B.distanceTo(G),Ae=ee.projectionMatrix.elements,Oe=Me.projectionMatrix.elements,Fe=Ae[14]/(Ae[10]-1),Te=Ae[14]/(Ae[10]+1),Ke=(Ae[9]+1)/Ae[5],w=(Ae[9]-1)/Ae[5],pe=(Ae[8]-1)/Ae[0],q=(Oe[8]+1)/Oe[0],j=Fe*pe,U=Fe*q,Re=Ee/(-pe+q),Ue=Re*-pe;ee.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ue),W.translateZ(Re),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let E=Fe+Re,b=Te+Re,z=j-Ue,se=U+(Ee-Ue),K=Ke*Te/b*E,oe=w*Te/b*E;W.projectionMatrix.makePerspective(z,se,K,oe,E,b),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function Z(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;y.near=C.near=R.near=W.near,y.far=C.far=R.far=W.far,(S!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,N=y.far);let ee=W.parent,Me=y.cameras;Z(y,ee);for(let Ee=0;Ee<Me.length;Ee++)Z(Me[Ee],ee);Me.length===2?J(y,R,C):y.projectionMatrix.copy(R.projectionMatrix),$(W,y,ee)};function $(W,ee,Me){Me===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(Me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ia*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)};let ne=null;function ie(W,ee){if(u=ee.getViewerPose(c||a),x=ee,u!==null){let Me=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Ee=!1;Me.length!==y.cameras.length&&(y.cameras.length=0,Ee=!0);for(let Ae=0;Ae<Me.length;Ae++){let Oe=Me[Ae],Fe=null;if(d!==null)Fe=d.getViewport(Oe);else{let Ke=h.getViewSubImage(f,Oe);Fe=Ke.viewport,Ae===0&&(e.setRenderTargetTextures(m,Ke.colorTexture,f.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(m))}let Te=I[Ae];Te===void 0&&(Te=new hn,Te.layers.enable(Ae),Te.viewport=new Mt,I[Ae]=Te),Te.matrix.fromArray(Oe.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Oe.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),Ae===0&&(y.matrix.copy(Te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Ee===!0&&y.cameras.push(Te)}}for(let Me=0;Me<_.length;Me++){let Ee=v[Me],Ae=_[Me];Ee!==null&&Ae!==void 0&&Ae.update(Ee,ee,c||a)}ne&&ne(W,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),x=null}let xe=new _p;xe.setAnimationLoop(ie),this.setAnimationLoop=function(W){ne=W},this.dispose=function(){}}};function Hy(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,vp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$t&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$t&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m).envMap;if(_&&(p.envMap.value=_,p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ky(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(_,v){let M=v.program;i.uniformBlockBinding(_,M)}function c(_,v){let M=s[_.id];M===void 0&&(x(_),M=u(_),s[_.id]=M,_.addEventListener("dispose",p));let P=v.program;i.updateUBOMapping(_,P);let R=e.render.frame;r[_.id]!==R&&(f(_),r[_.id]=R)}function u(_){let v=h();_.__bindingPointIndex=v;let M=n.createBuffer(),P=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function h(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],M=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let R=0,C=M.length;R<C;R++){let I=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,S=I.length;y<S;y++){let N=I[y];if(d(N,R,y,P)===!0){let H=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value],L=0;for(let B=0;B<Y.length;B++){let G=Y[B],J=g(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+L,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,M,P){let R=_.value,C=v+"_"+M;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{let I=P[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return P[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function x(_){let v=_.uniforms,M=0,P=16;for(let C=0,I=v.length;C<I;C++){let y=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,N=y.length;S<N;S++){let H=y[S],Y=Array.isArray(H.value)?H.value:[H.value];for(let L=0,B=Y.length;L<B;L++){let G=Y[L],J=g(G),Z=M%P;Z!==0&&P-Z<J.boundary&&(M+=P-Z),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=J.storage}}}let R=M%P;return R>0&&(M+=P-R),_.__size=M,_.__cache={},this}function g(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Oa=class{constructor(e={}){let{canvas:t=j0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rt,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let v=this,M=!1,P=0,R=0,C=null,I=-1,y=null,S=new Mt,N=new Mt,H=null,Y=new Le(0),L=0,B=t.width,G=t.height,J=1,Z=null,$=null,ne=new Mt(0,0,B,G),ie=new Mt(0,0,B,G),xe=!1,W=new Fa,ee=!1,Me=!1,Ee=null,Ae=new st,Oe=new re,Fe=new A,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return C===null?J:1}let w=i;function pe(T,O){for(let V=0;V<T.length;V++){let X=T[V],k=t.getContext(X,O);if(k!==null)return k}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",ve,!1),w===null){let O=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&O.shift(),w=pe(O,T),w===null)throw pe(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&w instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),w.getShaderPrecisionFormat===void 0&&(w.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let q,j,U,Re,Ue,E,b,z,se,K,oe,Pe,he,Ce,Be,$e,ae,te,ce,ue,le,fe,Xe,ft;function Dt(){q=new a_(w),j=new e_(w,q,e),q.init(j),fe=new By(w,q,j),U=new Fy(w,q,j),Re=new c_(w),Ue=new Ey,E=new Oy(w,q,U,Ue,j,fe,Re),b=new n_(v),z=new r_(v),se=new xg(w,j),Xe=new Kv(w,q,se,j),K=new o_(w,se,Re,Xe),oe=new d_(w,K,se,Re),ce=new f_(w,j,E),$e=new t_(Ue),Pe=new Sy(v,b,z,q,j,Xe,$e),he=new Hy(v,Ue),Ce=new wy,Be=new Iy(q,j),te=new jv(v,b,z,U,oe,f,l),ae=new Ny(v,oe,j),ft=new ky(w,Re,j,U),ue=new Qv(w,q,Re,j),le=new l_(w,q,Re,j),Re.programs=Pe.programs,v.capabilities=j,v.extensions=q,v.properties=Ue,v.renderLists=Ce,v.shadowMap=ae,v.state=U,v.info=Re}Dt();let Qe=new Zu(v,w);this.xr=Qe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let T=q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(T){T!==void 0&&(J=T,this.setSize(B,G,!1))},this.getSize=function(T){return T.set(B,G)},this.setSize=function(T,O,V=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,G=O,t.width=Math.floor(T*J),t.height=Math.floor(O*J),V===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(B*J,G*J).floor()},this.setDrawingBufferSize=function(T,O,V){B=T,G=O,J=V,t.width=Math.floor(T*V),t.height=Math.floor(O*V),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(ne)},this.setViewport=function(T,O,V,X){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,O,V,X),U.viewport(S.copy(ne).multiplyScalar(J).floor())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,O,V,X){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,O,V,X),U.scissor(N.copy(ie).multiplyScalar(J).floor())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){U.setScissorTest(xe=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(T=!0,O=!0,V=!0){let X=0;if(T){let k=!1;if(C!==null){let we=C.texture.format;k=we===fp||we===hp||we===up}if(k){let we=C.texture.type,Ne=we===hs||we===cs||we===Eh||we===Gs||we===lp||we===cp,Ge=te.getClearColor(),qe=te.getClearAlpha(),tt=Ge.r,Je=Ge.g,je=Ge.b;Ne?(d[0]=tt,d[1]=Je,d[2]=je,d[3]=qe,w.clearBufferuiv(w.COLOR,0,d)):(x[0]=tt,x[1]=Je,x[2]=je,x[3]=qe,w.clearBufferiv(w.COLOR,0,x))}else X|=w.COLOR_BUFFER_BIT}O&&(X|=w.DEPTH_BUFFER_BIT),V&&(X|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ce.dispose(),Be.dispose(),Ue.dispose(),b.dispose(),z.dispose(),oe.dispose(),Xe.dispose(),ft.dispose(),Pe.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",ln),Qe.removeEventListener("sessionend",gt),Ee&&(Ee.dispose(),Ee=null),Tt.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=Re.autoReset,O=ae.enabled,V=ae.autoUpdate,X=ae.needsUpdate,k=ae.type;Dt(),Re.autoReset=T,ae.enabled=O,ae.autoUpdate=V,ae.needsUpdate=X,ae.type=k}function ve(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let O=T.target;O.removeEventListener("dispose",be),Ve(O)}function Ve(T){ze(T),Ue.remove(T)}function ze(T){let O=Ue.get(T).programs;O!==void 0&&(O.forEach(function(V){Pe.releaseProgram(V)}),T.isShaderMaterial&&Pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,V,X,k,we){O===null&&(O=Te);let Ne=k.isMesh&&k.matrixWorld.determinant()<0,Ge=Hm(T,O,V,X,k);U.setMaterial(X,Ne);let qe=V.index,tt=1;if(X.wireframe===!0){if(qe=K.getWireframeAttribute(V),qe===void 0)return;tt=2}let Je=V.drawRange,je=V.attributes.position,Yt=Je.start*tt,Dn=(Je.start+Je.count)*tt;we!==null&&(Yt=Math.max(Yt,we.start*tt),Dn=Math.min(Dn,(we.start+we.count)*tt)),qe!==null?(Yt=Math.max(Yt,0),Dn=Math.min(Dn,qe.count)):je!=null&&(Yt=Math.max(Yt,0),Dn=Math.min(Dn,je.count));let cn=Dn-Yt;if(cn<0||cn===1/0)return;Xe.setup(k,X,Ge,V,qe);let Ui,Ft=ue;if(qe!==null&&(Ui=se.get(qe),Ft=le,Ft.setIndex(Ui)),k.isMesh)X.wireframe===!0?(U.setLineWidth(X.wireframeLinewidth*Ke()),Ft.setMode(w.LINES)):Ft.setMode(w.TRIANGLES);else if(k.isLine){let nt=X.linewidth;nt===void 0&&(nt=1),U.setLineWidth(nt*Ke()),k.isLineSegments?Ft.setMode(w.LINES):k.isLineLoop?Ft.setMode(w.LINE_LOOP):Ft.setMode(w.LINE_STRIP)}else k.isPoints?Ft.setMode(w.POINTS):k.isSprite&&Ft.setMode(w.TRIANGLES);if(k.isBatchedMesh)Ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)Ft.renderInstances(Yt,cn,k.count);else if(V.isInstancedBufferGeometry){let nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Gc=Math.min(V.instanceCount,nt);Ft.renderInstances(Yt,cn,Gc)}else Ft.render(Yt,cn)};function ct(T,O,V){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,Lo(T,O,V),T.side=fs,T.needsUpdate=!0,Lo(T,O,V),T.side=qt):Lo(T,O,V)}this.compile=function(T,O,V=null){V===null&&(V=T),p=Be.get(V),p.init(),_.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==V&&T.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(v._useLegacyLights);let X=new Set;return T.traverse(function(k){let we=k.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let Ge=we[Ne];ct(Ge,V,k),X.add(Ge)}else ct(we,V,k),X.add(we)}),_.pop(),p=null,X},this.compileAsync=function(T,O,V=null){let X=this.compile(T,O,V);return new Promise(k=>{function we(){if(X.forEach(function(Ne){Ue.get(Ne).currentProgram.isReady()&&X.delete(Ne)}),X.size===0){k(T);return}setTimeout(we,10)}q.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ht=null;function Wt(T){ht&&ht(T)}function ln(){Tt.stop()}function gt(){Tt.start()}let Tt=new _p;Tt.setAnimationLoop(Wt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(T){ht=T,Qe.setAnimationLoop(T),T===null?Tt.stop():Tt.start()},Qe.addEventListener("sessionstart",ln),Qe.addEventListener("sessionend",gt),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(O),O=Qe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,C),p=Be.get(T,_.length),p.init(),_.push(p),Ae.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(Ae),Me=this.localClippingEnabled,ee=$e.init(this.clippingPlanes,Me),g=Ce.get(T,m.length),g.init(),m.push(g),mn(T,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,$),this.info.render.frame++,ee===!0&&$e.beginShadows();let V=p.state.shadowsArray;if(ae.render(V,T,O),ee===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset(),te.render(g,T),p.setupLights(v._useLegacyLights),O.isArrayCamera){let X=O.cameras;for(let k=0,we=X.length;k<we;k++){let Ne=X[k];Ls(g,T,Ne,Ne.viewport)}}else Ls(g,T,O);C!==null&&(E.updateMultisampleRenderTarget(C),E.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,O),Xe.resetDefaultState(),I=-1,y=null,_.pop(),_.length>0?p=_[_.length-1]:p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function mn(T,O,V,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){X&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);let Ne=oe.update(T),Ge=T.material;Ge.visible&&g.push(T,Ne,Ge,V,Fe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let Ne=oe.update(T),Ge=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Fe.copy(Ne.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Ge)){let qe=Ne.groups;for(let tt=0,Je=qe.length;tt<Je;tt++){let je=qe[tt],Yt=Ge[je.materialIndex];Yt&&Yt.visible&&g.push(T,Ne,Yt,V,Fe.z,je)}}else Ge.visible&&g.push(T,Ne,Ge,V,Fe.z,null)}}let we=T.children;for(let Ne=0,Ge=we.length;Ne<Ge;Ne++)mn(we[Ne],O,V,X)}function Ls(T,O,V,X){let k=T.opaque,we=T.transmissive,Ne=T.transparent;p.setupLightsView(V),ee===!0&&$e.setGlobalState(v.clippingPlanes,V),we.length>0&&Co(k,we,O,V),X&&U.viewport(S.copy(X)),k.length>0&&Is(k,O,V),we.length>0&&Is(we,O,V),Ne.length>0&&Is(Ne,O,V),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Co(T,O,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let we=j.isWebGL2;Ee===null&&(Ee=new rn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")?wn:hs,minFilter:qs,samples:we?4:0})),v.getDrawingBufferSize(Oe),we?Ee.setSize(Oe.x,Oe.y):Ee.setSize(vl(Oe.x),vl(Oe.y));let Ne=v.getRenderTarget();v.setRenderTarget(Ee),v.getClearColor(Y),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear();let Ge=v.toneMapping;v.toneMapping=vi,Is(T,V,X),E.updateMultisampleRenderTarget(Ee),E.updateRenderTargetMipmap(Ee);let qe=!1;for(let tt=0,Je=O.length;tt<Je;tt++){let je=O[tt],Yt=je.object,Dn=je.geometry,cn=je.material,Ui=je.group;if(cn.side===qt&&Yt.layers.test(X.layers)){let Ft=cn.side;cn.side=$t,cn.needsUpdate=!0,Po(Yt,V,X,Dn,cn,Ui),cn.side=Ft,cn.needsUpdate=!0,qe=!0}}qe===!0&&(E.updateMultisampleRenderTarget(Ee),E.updateRenderTargetMipmap(Ee)),v.setRenderTarget(Ne),v.setClearColor(Y,L),v.toneMapping=Ge}function Is(T,O,V){let X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,we=T.length;k<we;k++){let Ne=T[k],Ge=Ne.object,qe=Ne.geometry,tt=X===null?Ne.material:X,Je=Ne.group;Ge.layers.test(V.layers)&&Po(Ge,O,V,qe,tt,Je)}}function Po(T,O,V,X,k,we){T.onBeforeRender(v,O,V,X,k,we),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,O,V,X,T,we),k.transparent===!0&&k.side===qt&&k.forceSinglePass===!1?(k.side=$t,k.needsUpdate=!0,v.renderBufferDirect(V,O,X,k,T,we),k.side=fs,k.needsUpdate=!0,v.renderBufferDirect(V,O,X,k,T,we),k.side=qt):v.renderBufferDirect(V,O,X,k,T,we),T.onAfterRender(v,O,V,X,k,we)}function Lo(T,O,V){O.isScene!==!0&&(O=Te);let X=Ue.get(T),k=p.state.lights,we=p.state.shadowsArray,Ne=k.state.version,Ge=Pe.getParameters(T,k.state,we,O,V),qe=Pe.getProgramCacheKey(Ge),tt=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?z:b).get(T.envMap||X.environment),tt===void 0&&(T.addEventListener("dispose",be),tt=new Map,X.programs=tt);let Je=tt.get(qe);if(Je!==void 0){if(X.currentProgram===Je&&X.lightsStateVersion===Ne)return pf(T,Ge),Je}else Ge.uniforms=Pe.getUniforms(T),T.onBuild(V,Ge,v),T.onBeforeCompile(Ge,v),Je=Pe.acquireProgram(Ge,qe),tt.set(qe,Je),X.uniforms=Ge.uniforms;let je=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(je.clippingPlanes=$e.uniform),pf(T,Ge),X.needsLights=Vm(T),X.lightsStateVersion=Ne,X.needsLights&&(je.ambientLightColor.value=k.state.ambient,je.lightProbe.value=k.state.probe,je.directionalLights.value=k.state.directional,je.directionalLightShadows.value=k.state.directionalShadow,je.spotLights.value=k.state.spot,je.spotLightShadows.value=k.state.spotShadow,je.rectAreaLights.value=k.state.rectArea,je.ltc_1.value=k.state.rectAreaLTC1,je.ltc_2.value=k.state.rectAreaLTC2,je.pointLights.value=k.state.point,je.pointLightShadows.value=k.state.pointShadow,je.hemisphereLights.value=k.state.hemi,je.directionalShadowMap.value=k.state.directionalShadowMap,je.directionalShadowMatrix.value=k.state.directionalShadowMatrix,je.spotShadowMap.value=k.state.spotShadowMap,je.spotLightMatrix.value=k.state.spotLightMatrix,je.spotLightMap.value=k.state.spotLightMap,je.pointShadowMap.value=k.state.pointShadowMap,je.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Je,X.uniformsList=null,Je}function df(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ur.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function pf(T,O){let V=Ue.get(T);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Hm(T,O,V,X,k){O.isScene!==!0&&(O=Te),E.resetTextureUnits();let we=O.fog,Ne=X.isMeshStandardMaterial?O.environment:null,Ge=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xi,qe=(X.isMeshStandardMaterial?z:b).get(X.envMap||Ne),tt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Je=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),je=!!V.morphAttributes.position,Yt=!!V.morphAttributes.normal,Dn=!!V.morphAttributes.color,cn=vi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(cn=v.toneMapping);let Ui=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ft=Ui!==void 0?Ui.length:0,nt=Ue.get(X),Gc=p.state.lights;if(ee===!0&&(Me===!0||T!==y)){let Bn=T===y&&X.id===I;$e.setState(X,T,Bn)}let Xt=!1;X.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Gc.state.version||nt.outputColorSpace!==Ge||k.isBatchedMesh&&nt.batching===!1||!k.isBatchedMesh&&nt.batching===!0||k.isInstancedMesh&&nt.instancing===!1||!k.isInstancedMesh&&nt.instancing===!0||k.isSkinnedMesh&&nt.skinning===!1||!k.isSkinnedMesh&&nt.skinning===!0||k.isInstancedMesh&&nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&nt.instancingColor===!1&&k.instanceColor!==null||nt.envMap!==qe||X.fog===!0&&nt.fog!==we||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==$e.numPlanes||nt.numIntersection!==$e.numIntersection)||nt.vertexAlphas!==tt||nt.vertexTangents!==Je||nt.morphTargets!==je||nt.morphNormals!==Yt||nt.morphColors!==Dn||nt.toneMapping!==cn||j.isWebGL2===!0&&nt.morphTargetsCount!==Ft)&&(Xt=!0):(Xt=!0,nt.__version=X.version);let Ds=nt.currentProgram;Xt===!0&&(Ds=Lo(X,O,k));let mf=!1,pa=!1,Wc=!1,gn=Ds.getUniforms(),Us=nt.uniforms;if(U.useProgram(Ds.program)&&(mf=!0,pa=!0,Wc=!0),X.id!==I&&(I=X.id,pa=!0),mf||y!==T){gn.setValue(w,"projectionMatrix",T.projectionMatrix),gn.setValue(w,"viewMatrix",T.matrixWorldInverse);let Bn=gn.map.cameraPosition;Bn!==void 0&&Bn.setValue(w,Fe.setFromMatrixPosition(T.matrixWorld)),j.logarithmicDepthBuffer&&gn.setValue(w,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gn.setValue(w,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,pa=!0,Wc=!0)}if(k.isSkinnedMesh){gn.setOptional(w,k,"bindMatrix"),gn.setOptional(w,k,"bindMatrixInverse");let Bn=k.skeleton;Bn&&(j.floatVertexTextures?(Bn.boneTexture===null&&Bn.computeBoneTexture(),gn.setValue(w,"boneTexture",Bn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(gn.setOptional(w,k,"batchingTexture"),gn.setValue(w,"batchingTexture",k._matricesTexture,E));let Xc=V.morphAttributes;if((Xc.position!==void 0||Xc.normal!==void 0||Xc.color!==void 0&&j.isWebGL2===!0)&&ce.update(k,V,Ds),(pa||nt.receiveShadow!==k.receiveShadow)&&(nt.receiveShadow=k.receiveShadow,gn.setValue(w,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Us.envMap.value=qe,Us.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),pa&&(gn.setValue(w,"toneMappingExposure",v.toneMappingExposure),nt.needsLights&&km(Us,Wc),we&&X.fog===!0&&he.refreshFogUniforms(Us,we),he.refreshMaterialUniforms(Us,X,J,G,Ee),Ur.upload(w,df(nt),Us,E)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ur.upload(w,df(nt),Us,E),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gn.setValue(w,"center",k.center),gn.setValue(w,"modelViewMatrix",k.modelViewMatrix),gn.setValue(w,"normalMatrix",k.normalMatrix),gn.setValue(w,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Bn=X.uniformsGroups;for(let qc=0,Gm=Bn.length;qc<Gm;qc++)if(j.isWebGL2){let gf=Bn[qc];ft.update(gf,Ds),ft.bind(gf,Ds)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ds}function km(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Vm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,O,V){Ue.get(T.texture).__webglTexture=O,Ue.get(T.depthTexture).__webglTexture=V;let X=Ue.get(T);X.__hasExternalTextures=!0,X.__hasExternalTextures&&(X.__autoAllocateDepthBuffer=V===void 0,X.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,O){let V=Ue.get(T);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,V=0){C=T,P=O,R=V;let X=!0,k=null,we=!1,Ne=!1;if(T){let qe=Ue.get(T);qe.__useDefaultFramebuffer!==void 0?(U.bindFramebuffer(w.FRAMEBUFFER,null),X=!1):qe.__webglFramebuffer===void 0?E.setupRenderTarget(T):qe.__hasExternalTextures&&E.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);let tt=T.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ne=!0);let Je=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Je[O])?k=Je[O][V]:k=Je[O],we=!0):j.isWebGL2&&T.samples>0&&E.useMultisampledRTT(T)===!1?k=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?k=Je[V]:k=Je,S.copy(T.viewport),N.copy(T.scissor),H=T.scissorTest}else S.copy(ne).multiplyScalar(J).floor(),N.copy(ie).multiplyScalar(J).floor(),H=xe;if(U.bindFramebuffer(w.FRAMEBUFFER,k)&&j.drawBuffers&&X&&U.drawBuffers(T,k),U.viewport(S),U.scissor(N),U.setScissorTest(H),we){let qe=Ue.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+O,qe.__webglTexture,V)}else if(Ne){let qe=Ue.get(T.texture),tt=O||0;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,qe.__webglTexture,V||0,tt)}I=-1},this.readRenderTargetPixels=function(T,O,V,X,k,we,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ge=Ge[Ne]),Ge){U.bindFramebuffer(w.FRAMEBUFFER,Ge);try{let qe=T.texture,tt=qe.format,Je=qe.type;if(tt!==kn&&fe.convert(tt)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let je=Je===wn&&(q.has("EXT_color_buffer_half_float")||j.isWebGL2&&q.has("EXT_color_buffer_float"));if(Je!==hs&&fe.convert(Je)!==w.getParameter(w.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===Vi&&(j.isWebGL2||q.has("OES_texture_float")||q.has("WEBGL_color_buffer_float")))&&!je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&V>=0&&V<=T.height-k&&w.readPixels(O,V,X,k,fe.convert(tt),fe.convert(Je),we)}finally{let qe=C!==null?Ue.get(C).__webglFramebuffer:null;U.bindFramebuffer(w.FRAMEBUFFER,qe)}}},this.copyFramebufferToTexture=function(T,O,V=0){let X=Math.pow(2,-V),k=Math.floor(O.image.width*X),we=Math.floor(O.image.height*X);E.setTexture2D(O,0),w.copyTexSubImage2D(w.TEXTURE_2D,V,0,0,T.x,T.y,k,we),U.unbindTexture()},this.copyTextureToTexture=function(T,O,V,X=0){let k=O.image.width,we=O.image.height,Ne=fe.convert(V.format),Ge=fe.convert(V.type);E.setTexture2D(V,0),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,V.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,V.unpackAlignment),O.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,X,T.x,T.y,k,we,Ne,Ge,O.image.data):O.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,X,T.x,T.y,O.mipmaps[0].width,O.mipmaps[0].height,Ne,O.mipmaps[0].data):w.texSubImage2D(w.TEXTURE_2D,X,T.x,T.y,Ne,Ge,O.image),X===0&&V.generateMipmaps&&w.generateMipmap(w.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(T,O,V,X,k=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let we=T.max.x-T.min.x+1,Ne=T.max.y-T.min.y+1,Ge=T.max.z-T.min.z+1,qe=fe.convert(X.format),tt=fe.convert(X.type),Je;if(X.isData3DTexture)E.setTexture3D(X,0),Je=w.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)E.setTexture2DArray(X,0),Je=w.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,X.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,X.unpackAlignment);let je=w.getParameter(w.UNPACK_ROW_LENGTH),Yt=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Dn=w.getParameter(w.UNPACK_SKIP_PIXELS),cn=w.getParameter(w.UNPACK_SKIP_ROWS),Ui=w.getParameter(w.UNPACK_SKIP_IMAGES),Ft=V.isCompressedTexture?V.mipmaps[k]:V.image;w.pixelStorei(w.UNPACK_ROW_LENGTH,Ft.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ft.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,T.min.x),w.pixelStorei(w.UNPACK_SKIP_ROWS,T.min.y),w.pixelStorei(w.UNPACK_SKIP_IMAGES,T.min.z),V.isDataTexture||V.isData3DTexture?w.texSubImage3D(Je,k,O.x,O.y,O.z,we,Ne,Ge,qe,tt,Ft.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),w.compressedTexSubImage3D(Je,k,O.x,O.y,O.z,we,Ne,Ge,qe,Ft.data)):w.texSubImage3D(Je,k,O.x,O.y,O.z,we,Ne,Ge,qe,tt,Ft),w.pixelStorei(w.UNPACK_ROW_LENGTH,je),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Yt),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Dn),w.pixelStorei(w.UNPACK_SKIP_ROWS,cn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Ui),k===0&&X.generateMipmaps&&w.generateMipmap(Je),U.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),U.unbindTexture()},this.resetState=function(){P=0,R=0,C=null,U.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ah?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===ql?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Rt?Xs:pp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Xs?Rt:Xi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ju=class extends Oa{};Ju.prototype.isWebGL1Renderer=!0;var Cl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ps=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Pl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new A,Ba=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),i=vt(i,this.array),s=vt(s,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},za=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,_a=new A,wr=new A,Ar=new A,Rr=new re,ya=new re,Tp=new st,el=new A,Ma=new A,tl=new A,Bd=new re,bu=new re,zd=new re,Ll=class extends Bt{constructor(e=new za){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Ba(i,3,0,!1)),Tr.setAttribute("uv",new Ba(i,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),Tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;nl(el.set(-.5,-.5,0),Ar,a,wr,s,r),nl(Ma.set(.5,-.5,0),Ar,a,wr,s,r),nl(tl.set(.5,.5,0),Ar,a,wr,s,r),Bd.set(0,0),bu.set(1,0),zd.set(1,1);let o=e.ray.intersectTriangle(el,Ma,tl,!1,_a);if(o===null&&(nl(Ma.set(-.5,.5,0),Ar,a,wr,s,r),bu.set(0,1),o=e.ray.intersectTriangle(el,tl,Ma,!1,_a),o===null))return;let l=e.ray.origin.distanceTo(_a);l<e.near||l>e.far||t.push({distance:l,point:_a.clone(),uv:Vs.getInterpolation(_a,el,Ma,tl,Bd,bu,zd,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function nl(n,e,t,i,s,r){Rr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(ya.x=r*Rr.x-s*Rr.y,ya.y=s*Rr.x+r*Rr.y):ya.copy(Rr),n.copy(e),n.x+=ya.x,n.y+=ya.y,n.applyMatrix4(Tp)}var Hd=new A,kd=new Mt,Vd=new Mt,Vy=new A,Gd=new st,il=new A,Su=new Mi,Wd=new st,Eu=new Da,Il=class extends Se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bf,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,il),this.boundingBox.expandByPoint(il)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,il),this.boundingSphere.expandByPoint(il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(s),e.ray.intersectsSphere(Su)!==!1&&(Wd.copy(s).invert(),Eu.copy(e.ray).applyMatrix4(Wd),!(this.boundingBox!==null&&Eu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Eu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===v0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;kd.fromBufferAttribute(s.attributes.skinIndex,e),Vd.fromBufferAttribute(s.attributes.skinWeight,e),Hd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Vd.getComponent(r);if(a!==0){let o=kd.getComponent(r);Gd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Vy.copy(Hd).applyMatrix4(Gd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Ha=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ka=class extends Fn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=nn,u=nn,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xd=new st,Gy=new st,Dl=class n{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new st;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Gy;Xd.multiplyMatrices(o,t[r]),Xd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ka(t,e,e,kn,Vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ha),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},qi=class extends Zt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new st,qd=new st,sl=[],Yd=new yi,Wy=new st,ba=new Se,Sa=new Mi,Ys=class extends Se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qi(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),Yd.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),Sa.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),e.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),qd.multiplyMatrices(i,Cr),ba.matrixWorld=qd,ba.raycast(e,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qi(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var $s=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$d=new st,ju=new Da,rl=new Mi,al=new A,ms=class extends Bt{constructor(e=new xt,t=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,e.ray.intersectsSphere(rl)===!1)return;$d.copy(s).invert(),ju.copy(e.ray).applyMatrix4($d);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=f,g=d;x<g;x++){let p=c.getX(x);al.fromBufferAttribute(h,p),Zd(al,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=f,g=d;x<g;x++)al.fromBufferAttribute(h,x),Zd(al,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zd(n,e,t,i,s,r,a){let o=ju.distanceSqToPoint(n);if(o<t){let l=new A;ju.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Yi=class extends Fn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new A,s=[],r=[],a=[],o=new A,l=new st;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(sn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(sn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Va=class extends Xn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new re,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ku=class extends Va{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ol=new A,Tu=new Lh,wu=new Lh,Au=new Lh,Qu=class extends Xn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new A){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ol.subVectors(s[0],s[1]).add(s[0]),c=ol);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ol.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),Tu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,g,p),wu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,g,p),Au.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,g,p)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),wu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Au.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Tu.calc(l),wu.calc(l),Au.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Xy(n,e){let t=1-n;return t*t*e}function qy(n,e){return 2*(1-n)*n*e}function Yy(n,e){return n*n*e}function Ca(n,e,t,i){return Xy(n,e)+qy(n,t)+Yy(n,i)}function $y(n,e){let t=1-n;return t*t*t*e}function Zy(n,e){let t=1-n;return 3*t*t*n*e}function Jy(n,e){return 3*(1-n)*n*n*e}function jy(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return $y(n,e)+Zy(n,t)+Jy(n,i)+jy(n,s)}var Ul=class extends Xn{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eh=class extends Xn{constructor(e=new A,t=new A,i=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Pa(e,s.x,r.x,a.x,o.x),Pa(e,s.y,r.y,a.y,o.y),Pa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Xn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends Xn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Xn{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Xn{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ca(e,s.x,r.x,a.x),Ca(e,s.y,r.y,a.y),Ca(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Jd(o,l.x,c.x,u.x,h.x),Jd(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:Ku,CatmullRomCurve3:Qu,CubicBezierCurve:Ul,CubicBezierCurve3:eh,EllipseCurve:Va,LineCurve:Nl,LineCurve3:th,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Vr,SplineCurve:Ol}),ih=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new nh[s.type]().fromJSON(s))}return this}},Ga=class extends ih{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Nl(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Fl(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ul(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ol(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Va(e,t,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wa=class n extends xt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=sn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new A,f=new re,d=new A,x=new A,g=new A,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(x)}for(let _=0;_<=t;_++){let v=i+_*u*s,M=Math.sin(v),P=Math.cos(v);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*M,h.y=e[R].y,h.z=e[R].x*P,a.push(h.x,h.y,h.z),f.x=_/t,f.y=R/(e.length-1),o.push(f.x,f.y);let C=l[3*R+0]*M,I=l[3*R+1],y=l[3*R+0]*P;c.push(C,I,y)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let M=v+_*e.length,P=M,R=M+e.length,C=M+e.length+1,I=M+1;r.push(P,R,I),r.push(C,I,R)}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("uv",new ke(o,2)),this.setAttribute("normal",new ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},si=class n extends Wa{constructor(e=1,t=1,i=4,s=8){let r=new Ga;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Xa=class n extends xt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,u=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},dn=class n extends xt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,g=[],p=i/2,m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(d,2));function _(){let M=new A,P=new A,R=0,C=(t-e)/i;for(let I=0;I<=r;I++){let y=[],S=I/r,N=S*(t-e)+e;for(let H=0;H<=s;H++){let Y=H/s,L=Y*l+o,B=Math.sin(L),G=Math.cos(L);P.x=N*B,P.y=-S*i+p,P.z=N*G,h.push(P.x,P.y,P.z),M.set(B,C,G).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-S),y.push(x++)}g.push(y)}for(let I=0;I<s;I++)for(let y=0;y<r;y++){let S=g[y][I],N=g[y+1][I],H=g[y+1][I+1],Y=g[y][I+1];u.push(S,N,Y),u.push(N,H,Y),R+=6}c.addGroup(m,R,0),m+=R}function v(M){let P=x,R=new re,C=new A,I=0,y=M===!0?e:t,S=M===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),x++;let N=x;for(let H=0;H<=s;H++){let L=H/s*l+o,B=Math.cos(L),G=Math.sin(L);C.x=y*G,C.y=p*S,C.z=y*B,h.push(C.x,C.y,C.z),f.push(0,S,0),R.x=B*.5+.5,R.y=G*.5*S+.5,d.push(R.x,R.y),x++}for(let H=0;H<s;H++){let Y=P+H,L=N+H;M===!0?u.push(L,L+1,Y):u.push(L+1,L,Y),I+=3}c.addGroup(m,I,M===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gr=class n extends dn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sh=class n extends xt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new A,M=new A,P=new A;for(let R=0;R<t.length;R+=3)d(t[R+0],v),d(t[R+1],M),d(t[R+2],P),l(v,M,P,_)}function l(_,v,M,P){let R=P+1,C=[];for(let I=0;I<=R;I++){C[I]=[];let y=_.clone().lerp(M,I/R),S=v.clone().lerp(M,I/R),N=R-I;for(let H=0;H<=N;H++)H===0&&I===R?C[I][H]=y:C[I][H]=y.clone().lerp(S,H/N)}for(let I=0;I<R;I++)for(let y=0;y<2*(R-I)-1;y++){let S=Math.floor(y/2);y%2===0?(f(C[I][S+1]),f(C[I+1][S]),f(C[I][S])):(f(C[I][S+1]),f(C[I+1][S+1]),f(C[I+1][S]))}}function c(_){let v=new A;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){let _=new A;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=p(_)/2/Math.PI+.5,P=m(_)/Math.PI+.5;a.push(M,1-P)}x(),h()}function h(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],P=a[_+4],R=Math.max(v,M,P),C=Math.min(v,M,P);R>.9&&C<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),P<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,v){let M=_*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function x(){let _=new A,v=new A,M=new A,P=new A,R=new re,C=new re,I=new re;for(let y=0,S=0;y<r.length;y+=9,S+=6){_.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),R.set(a[S+0],a[S+1]),C.set(a[S+2],a[S+3]),I.set(a[S+4],a[S+5]),P.copy(_).add(v).add(M).divideScalar(3);let N=p(P);g(R,S+0,_,N),g(C,S+2,v,N),g(I,S+4,M,N)}}function g(_,v,M,P){P<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=P/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var qa=class extends Ga{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ga().fromJSON(s))}return this}},Ky={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=wp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,h,f,d;if(i&&(r=iM(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let x=t;x<s;x+=t)h=n[x],f=n[x+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);d=Math.max(c-o,u-l),d=d!==0?32767/d:0}return Ya(r,a,t,o,l,d,0),a}};function wp(n,e,t,i,s){let r,a;if(s===pM(n,e,t,i)>0)for(r=e;r<t;r+=i)a=jd(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=jd(r,n[r],n[r+1],a);return a&&$l(a,a.next)&&(Za(a),a=a.next),a}function Zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($l(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ya(n,e,t,i,s,r,a){if(!n)return;!a&&r&&lM(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?eM(n,i,s,r):Qy(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Za(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=tM(Zs(n),e,t),Ya(n,e,t,i,s,r,2)):a===2&&nM(n,e,t,i,s,r):Ya(Zs(n),e,t,i,s,r,1);break}}}function Qy(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=s<r?s<a?s:a:r<a?r:a,h=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c,x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=d&&Ir(s,o,r,l,a,c,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function eM(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,x=u<h?u<f?u:f:h<f?h:f,g=o>l?o>c?o:c:l>c?l:c,p=u>h?u>f?u:f:h>f?h:f,m=rh(d,x,e,t,i),_=rh(g,p,e,t,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=m&&M&&M.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&Ir(o,u,l,h,c,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Ir(o,u,l,h,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=g&&v.y>=x&&v.y<=p&&v!==s&&v!==a&&Ir(o,u,l,h,c,f,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&Ir(o,u,l,h,c,f,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function tM(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!$l(s,r)&&Ap(s,i,i.next,r)&&$a(s,r)&&$a(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Za(i),Za(i.next),i=n=r),i=i.next}while(i!==n);return Zs(i)}function nM(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hM(a,o)){let l=Rp(a,o);a=Zs(a,a.next),l=Zs(l,l.next),Ya(a,e,t,i,s,r,0),Ya(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function iM(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=wp(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(uM(c));for(s.sort(sM),r=0;r<s.length;r++)t=rM(s[r],t);return t}function sM(n,e){return n.x-e.x}function rM(n,e){let t=aM(n,e);if(!t)return e;let i=Rp(t,n);return Zs(i,i.next),Zs(t,t.next)}function aM(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,h;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ir(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(r-t.x),$a(t,n)&&(h<u||h===u&&(t.x>s.x||t.x===s.x&&oM(s,t)))&&(s=t,u=h)),t=t.next;while(t!==o);return s}function oM(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function lM(n,e,t,i){let s=n;do s.z===0&&(s.z=rh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,cM(s)}function cM(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function rh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function uM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ir(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function hM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fM(n,e)&&($a(n,e)&&$a(e,n)&&dM(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||$l(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $l(n,e){return n.x===e.x&&n.y===e.y}function Ap(n,e,t,i){let s=cl(Ot(n,e,t)),r=cl(Ot(n,e,i)),a=cl(Ot(t,i,n)),o=cl(Ot(t,i,e));return!!(s!==r&&a!==o||s===0&&ll(n,t,e)||r===0&&ll(n,i,e)||a===0&&ll(t,n,i)||o===0&&ll(t,e,i))}function ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cl(n){return n>0?1:n<0?-1:0}function fM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $a(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function dM(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Rp(n,e){let t=new ah(n.i,n.x,n.y),i=new ah(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function jd(n,e,t,i){let s=new ah(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ah(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function pM(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var La=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Kd(e),Qd(i,e);let a=e.length;t.forEach(Kd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Qd(i,t[l]);let o=Ky.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Kd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Qd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ja=class n extends sh{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ja=class n extends xt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new A,x=new re;for(let g=0;g<=s;g++){for(let p=0;p<=i;p++){let m=r+p/i*a;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let g=0;g<s;g++){let p=g*(i+1);for(let m=0;m<i;m++){let _=m+p,v=_,M=_+i+1,P=_+i+2,R=_+1;o.push(v,M,R),o.push(M,P,R)}}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bl=class n extends xt{constructor(e=new qa([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(r,3)),this.setAttribute("uv",new ke(a,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,x=f.holes;La.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=x.length;p<m;p++){let _=x[p];La.isClockWise(_)===!0&&(x[p]=_.reverse())}let g=La.triangulateShape(d,x);for(let p=0,m=x.length;p<m;p++){let _=x[p];d=d.concat(_)}for(let p=0,m=d.length;p<m;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=g.length;p<m;p++){let _=g[p],v=_[0]+h,M=_[1]+h,P=_[2]+h;i.push(v,M,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return mM(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function mM(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Qt=class n extends xt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new A,f=new A,d=[],x=[],g=[],p=[];for(let m=0;m<=i;m++){let _=[],v=m/i,M=0;m===0&&a===0?M=.5/t:m===i&&l===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){let R=P/t;h.x=-e*Math.cos(s+R*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+R*r)*Math.sin(a+v*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(R+M,1-v),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=u[m][_+1],M=u[m][_],P=u[m+1][_],R=u[m+1][_+1];(m!==0||a>0)&&d.push(v,M,R),(m!==i-1||l<Math.PI)&&d.push(M,P,R)}this.setIndex(d),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(g,3)),this.setAttribute("uv",new ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ka=class n extends xt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new A,h=new A,f=new A;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,p=d/i*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(g),h.y=(e+t*Math.cos(p))*Math.sin(g),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,_=(s+1)*d+x;a.push(g,p,_),a.push(p,m,_)}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zl=class n extends xt{constructor(e=new Vr(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new re,u=new A,h=[],f=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(d,2));function g(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),_(),m()}function p(v){u=e.getPointAt(v/t,u);let M=a.normals[v],P=a.binormals[v];for(let R=0;R<=s;R++){let C=R/s*Math.PI*2,I=Math.sin(C),y=-Math.cos(C);l.x=y*M.x+I*P.x,l.y=y*M.y+I*P.y,l.z=y*M.z+I*P.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=t;v++)for(let M=1;M<=s;M++){let P=(s+1)*(v-1)+(M-1),R=(s+1)*v+(M-1),C=(s+1)*v+M,I=(s+1)*(v-1)+M;x.push(P,R,I),x.push(R,C,I)}}function _(){for(let v=0;v<=t;v++)for(let M=0;M<=s;M++)c.x=v/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new nh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Hl=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rt=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gs=class extends rt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var kl=class extends Wn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};function ul(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function gM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Wr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends Wr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jf:r=e,o=2*t-i;break;case jf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jf:a=e,l=2*i-t;break;case jf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(s-t),g=x*x,p=g*x,m=-f*p+2*f*g-f*x,_=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*x+1,v=(-1-d)*p+(1.5+d)*g+.5*x,M=d*p-d*g;for(let P=0;P!==o;++P)r[P]=m*a[u+P]+_*a[c+P]+v*a[l+P]+M*a[h+P];return r}},lh=class extends Wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},ch=class extends Wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ul(t,this.TimeBufferType),this.values=ul(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ul(e.times,Array),values:ul(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fl:t=this.InterpolantFactoryMethodDiscrete;break;case dl:t=this.InterpolantFactoryMethodLinear;break;case Qc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fl;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&gM(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let g=t[h+x];if(g!==t[f+x]||g!==t[d+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=dl;var Js=class extends ri{};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=fl;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ri{};uh.prototype.ValueTypeName="color";var hh=class extends ri{};hh.prototype.ValueTypeName="number";var fh=class extends Wr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Qa=class extends ri{InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.DefaultInterpolation=dl;Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends ri{};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=fl;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends ri{};dh.prototype.ValueTypeName="vector";var ph=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null}}},xM=new ph,mh=class{constructor(e){this.manager=e!==void 0?e:xM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},to=class extends eo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ru=new st,ep=new A,tp=new A,Vl=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var np=new st,Ea=new A,Cu=new A,gh=class extends Vl{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ea),Cu.copy(i.position),Cu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Cu),i.updateMatrixWorld(),s.makeTranslation(-Ea.x,-Ea.y,-Ea.z),np.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(np)}},Gl=class extends eo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xh=class extends Vl{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Wl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ip(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=ip();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function ip(){return(typeof performance>"u"?Date:performance).now()}var Ih="\\[\\]\\.:\\/",vM=new RegExp("["+Ih+"]","g"),Dh="[^"+Ih+"]",_M="[^"+Ih.replace("\\.","")+"]",yM=/((?:WC+[\/:])*)/.source.replace("WC",Dh),MM=/(WCOD+)?/.source.replace("WCOD",_M),bM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),SM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),EM=new RegExp("^"+yM+MM+bM+SM+"$"),TM=["material","materials","bones","map"],vh=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vM,"")}static parseTrackName(e){let t=EM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);TM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=vh;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var qr=class n{static createButton(e){let t=document.createElement("button");function i(){let l=null;async function c(f){f.addEventListener("end",u),await e.xr.setSession(f),t.textContent="EXIT VR",l=f}function u(){l.removeEventListener("end",u),t.textContent="ENTER VR",l=null}t.style.display="",t.style.cursor="pointer",t.style.left="calc(50% - 50px)",t.style.width="100px",t.textContent="ENTER VR";let h={optionalFeatures:["local-floor","bounded-floor","hand-tracking","layers"]};t.onmouseenter=function(){t.style.opacity="1.0"},t.onmouseleave=function(){t.style.opacity="0.5"},t.onclick=function(){l===null?navigator.xr.requestSession("immersive-vr",h).then(c):(l.end(),navigator.xr.offerSession!==void 0&&navigator.xr.offerSession("immersive-vr",h).then(c))},navigator.xr.offerSession!==void 0&&navigator.xr.offerSession("immersive-vr",h).then(c)}function s(){t.style.display="",t.style.cursor="auto",t.style.left="calc(50% - 75px)",t.style.width="150px",t.onmouseenter=null,t.onmouseleave=null,t.onclick=null}function r(){s(),t.textContent="VR NOT SUPPORTED"}function a(l){s(),console.warn("Exception when trying to call xr.isSessionSupported",l),t.textContent="VR NOT ALLOWED"}function o(l){l.style.position="absolute",l.style.bottom="20px",l.style.padding="12px 6px",l.style.border="1px solid #fff",l.style.borderRadius="4px",l.style.background="rgba(0,0,0,0.1)",l.style.color="#fff",l.style.font="normal 13px sans-serif",l.style.textAlign="center",l.style.opacity="0.5",l.style.outline="none",l.style.zIndex="999"}if("xr"in navigator)return t.id="VRButton",t.style.display="none",o(t),navigator.xr.isSessionSupported("immersive-vr").then(function(l){l?i():r(),l&&n.xrSessionIsGranted&&t.click()}).catch(a),t;{let l=document.createElement("a");return window.isSecureContext===!1?(l.href=document.location.href.replace(/^http:/,"https:"),l.innerHTML="WEBXR NEEDS HTTPS"):(l.href="https://immersiveweb.dev/",l.innerHTML="WEBXR NOT AVAILABLE"),l.style.left="calc(50% - 90px)",l.style.width="180px",l.style.textDecoration="none",o(l),l}}static registerSessionGrantedListener(){if(typeof navigator<"u"&&"xr"in navigator){if(/WebXRViewer\//i.test(navigator.userAgent))return;navigator.xr.addEventListener("sessiongranted",()=>{n.xrSessionIsGranted=!0})}}};qr.xrSessionIsGranted=!1;qr.registerSessionGrantedListener();var Yr=class n extends Se{constructor(){let e=n.SkyShader,t=new Ct({name:e.name,uniforms:bi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:$t,depthWrite:!1});super(new wt(1,1,1),t),this.isSky=!0}};Yr.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new A},up:{value:new A(0,1,0)}},vertexShader:`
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

		}`};var Zl=class extends ps{constructor(e=null){super();let t=new wt;t.deleteAttribute("uv");let i=new rt({side:$t}),s=new rt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Gl(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new Se(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Se(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Se(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let u=new Se(t,s);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let h=new Se(t,s);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let f=new Se(t,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let d=new Se(t,s);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let x=new Se(t,$r(50));x.position.set(-16.116,14.37,8.208),x.scale.set(.1,2.428,2.739),this.add(x);let g=new Se(t,$r(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let p=new Se(t,$r(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let m=new Se(t,$r(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let _=new Se(t,$r(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let v=new Se(t,$r(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $r(n){let e=new An;return e.color.setScalar(n),e}var On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},AM=new Hr(-1,1,1,-1,0,1),Uh=class extends xt{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}},RM=new Uh,xs=class{constructor(e){this._mesh=new Se(RM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,AM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var vs=class extends On{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Ct?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=bi.clone(e.uniforms),this.material=new Ct({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new xs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var so=class extends On{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends On{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Kl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new re);this._width=i.width,this._height=i.height,t=new rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vs(Jl),this.copyPass.material.blending=xi,this.clock=new Wl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}so!==void 0&&(a instanceof so?i=!0:a instanceof jl&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ql=class extends On{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Le}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Cp={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zr=class n extends On{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new Le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new rn(r,a,{type:wn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new rn(r,a,{type:wn});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new rn(r,a,{type:wn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Cp;this.highPassUniforms=bi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ct({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Jl;this.copyUniforms=bi.clone(u.uniforms),this.blendMaterial=new Ct({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Wi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Le,this.oldClearAlpha=1,this.basic=new An,this.fsQuad=new xs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Ct({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Ct({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Zr.BlurDirectionX=new re(1,0);Zr.BlurDirectionY=new re(0,1);var Pp={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ec=class extends On{constructor(){super();let e=Pp;this.uniforms=bi.clone(e.uniforms),this.material=new Hl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new xs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Mh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===io?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sh&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function ro(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new xt,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=Lp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let g=0;g<a[u].length;++g)d.push(a[u][g][f]);let x=Lp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Lp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new Zt(a,t,i);return s!==void 0&&(l.gpuType=s),l}var Q=n=>document.querySelector(n),bt=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),_t=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},Nt=(n,e,t)=>Math.max(e,Math.min(t,n)),ot=(n,e)=>n+Math.random()*(e-n),_n=(n,e,t)=>n+(e-n)*t,pn=n=>(n=Nt(n,0,1),n*n*(3-2*n)),oa=()=>performance.now()/1e3,Zn=(n,e=2)=>Number(n).toFixed(e).replace(".",","),In=[{nom:"Max \xAB l\u2019\xC9clair \xBB",sexe:"h",taille:1.86,carrure:1.08,peau:"#c68642",cheveux:"#1b1b1b",coupe:"court",maillot:"#e53935",short:"#1a237e",V:10,F:6,S:6,E:5,T:6,perso:"Sprinteur explosif et un peu frimeur. Imbattable sur 100 m."},{nom:"L\xE9a \xAB la Fus\xE9e \xBB",sexe:"f",taille:1.7,carrure:.86,peau:"#f1c27d",cheveux:"#e0a526",coupe:"queue",maillot:"#ff7043",short:"#263238",V:9,F:3,S:7,E:8,T:7,perso:"Mince et vive, elle ne l\xE2che rien dans le dernier virage du 400 m."},{nom:"Bruno \xAB le Costaud \xBB",sexe:"h",taille:1.9,carrure:1.42,peau:"#e0ac69",cheveux:"#5d4037",coupe:"rase",maillot:"#2e7d32",short:"#111111",V:4,F:10,S:3,E:5,T:7,perso:"Une montagne de muscles, calme et puissant. Le roi des lancers."},{nom:"In\xE8s \xAB la Girafe \xBB",sexe:"f",taille:1.94,carrure:.9,peau:"#8d5524",cheveux:"#141414",coupe:"chignon",maillot:"#8e24aa",short:"#f5f5f5",V:7,F:4,S:10,E:6,T:7,perso:"Tr\xE8s grande et l\xE9g\xE8re, elle survole la barre du saut en hauteur."},{nom:"Tom \xAB la Perche \xBB",sexe:"h",taille:1.91,carrure:.9,peau:"#ffdbac",cheveux:"#c0392b",coupe:"court",maillot:"#0288d1",short:"#0d47a1",V:7,F:5,S:8,E:6,T:10,perso:"Grand, mince et perfectionniste : la technique avant tout."},{nom:"Nadia \xAB Marathon \xBB",sexe:"f",taille:1.65,carrure:.8,peau:"#c68642",cheveux:"#3e2723",coupe:"queue",maillot:"#fdd835",short:"#1b5e20",V:6,F:3,S:5,E:10,T:8,perso:"Infatigable, elle g\xE8re sa course comme une horloge suisse."},{nom:"Gus \xAB le Petit Malin \xBB",sexe:"h",taille:1.62,carrure:.95,peau:"#f1c27d",cheveux:"#212121",coupe:"herisse",maillot:"#00897b",short:"#004d40",V:8,F:4,S:6,E:7,T:9,perso:"Petit mais rus\xE9 : il a toujours le bon timing."},{nom:"Olga \xAB la Lanceuse \xBB",sexe:"f",taille:1.81,carrure:1.32,peau:"#ffe0bd",cheveux:"#f2f2f2",coupe:"tresse",maillot:"#1565c0",short:"#b71c1c",V:5,F:9,S:5,E:6,T:7,perso:"La force tranquille venue du froid. Le disque est son meilleur ami."},{nom:"Sam \xAB l\u2019\xC9quilibr\xE9 \xBB",sexe:"h",taille:1.81,carrure:1.1,peau:"#8d5524",cheveux:"#111111",coupe:"afro",maillot:"#f4511e",short:"#3e2723",V:7,F:7,S:7,E:7,T:7,perso:"Bon partout, excellent nulle part : le d\xE9cathlonien parfait."},{nom:"Jade \xAB Ninja \xBB",sexe:"f",taille:1.68,carrure:.92,peau:"#f3d2b3",cheveux:"#101010",coupe:"carre",maillot:"#212121",short:"#c62828",V:8,F:5,S:8,E:6,T:8,perso:"Souple et silencieuse, elle bondit comme un ressort."},{nom:"Hugo \xAB Grand Gaillard \xBB",sexe:"h",taille:2.01,carrure:1.25,peau:"#ffe0bd",cheveux:"#8d6e63",coupe:"court",maillot:"#5e35b1",short:"#212121",V:6,F:8,S:7,E:5,T:5,perso:"Deux m\xE8tres de bonne humeur. Un peu pataud mais costaud."},{nom:"Papy \xAB Turbo \xBB",sexe:"h",taille:1.72,carrure:1.05,peau:"#ffdbac",cheveux:"#e0e0e0",coupe:"chauve",maillot:"#6d4c41",short:"#795548",V:5,F:6,S:5,E:6,T:10,perso:"70 ans, moustache et malice : l\u2019exp\xE9rience compense tout !"}],CM=n=>n.nom.replace(/\s*«.*$/,""),At={100:{nom:"100 m",ic:"\u26A1",kind:"run",dist:100,unit:" s",lower:!0,pts:[25.4347,18,1.81,"t"]},longueur:{nom:"Saut en longueur",ic:"\u{1F998}",kind:"runup",sub:"lj",unit:" m",pts:[.14354,220,1.4,"cm"]},poids:{nom:"Lancer du poids",ic:"\u26AB",kind:"spin",sub:"shot",unit:" m",pts:[51.39,1.5,1.05,"m"]},hauteur:{nom:"Saut en hauteur",ic:"\u{1F4CF}",kind:"height",sub:"hj",unit:" m",pts:[.8465,75,1.42,"cm"]},400:{nom:"400 m",ic:"\u{1F3DF}\uFE0F",kind:"run",dist:400,unit:" s",lower:!0,pts:[1.53775,82,1.81,"t"]},"110h":{nom:"110 m haies",ic:"\u{1F6A7}",kind:"run",dist:110,haies:!0,unit:" s",lower:!0,pts:[5.74352,28.5,1.92,"t"]},disque:{nom:"Lancer du disque",ic:"\u{1F94F}",kind:"spin",sub:"discus",unit:" m",pts:[12.91,4,1.1,"m"]},perche:{nom:"Saut \xE0 la perche",ic:"\u{1F38B}",kind:"height",sub:"pv",unit:" m",pts:[.2797,100,1.35,"cm"]},javelot:{nom:"Lancer du javelot",ic:"\u{1F5E1}\uFE0F",kind:"runup",sub:"jav",unit:" m",pts:[10.14,7,1.08,"m"]},triple:{nom:"Triple saut",ic:"\u{1F463}",kind:"runup",sub:"tj",unit:" m",pts:[.0552,500,1.4,"cm"]}},ji=["100","longueur","poids","hauteur","400","110h","disque","perche","javelot","triple"];function PM(n,e){if(e==null||!(e>0))return 0;let[t,i,s,r]=At[n].pts,a=r==="t"?i-e:r==="cm"?e*100-i:e-i;return a>0?Math.floor(t*Math.pow(a,s)):0}function Ri(n,e){return n==="deca"?e==null?"\u2014":Math.round(e).toLocaleString("fr-FR")+" pts":e==null?"\u2014":e>0?Zn(e)+At[n].unit:n&&At[n].lower?"Abandon":"Aucune marque"}var Ts=n=>n==="deca"?"D\xE9cathlon":At[n].nom;var ws=window.HighScore||null,xo={},sa="load";ws&&ws.init({jeu:"athletisme",titre:"Athl\xE9tisme",page:"athletisme/",mode:"100 m",unite:" s",plusGrandEstMieux:!1,decimales:2,position:"aucun"});async function tm(){if(!ws){sa="off",Ec();return}try{let n=await ws.tousLesRecords();xo={},(n||[]).filter(e=>e&&e.jeu==="athletisme").forEach(e=>xo[e.mode||""]=e),sa="ok"}catch{sa="err"}Ec()}function Ac(n){let e=xo[Ts(n)];return e&&e.scores&&e.scores[0]||null}var Nh=Promise.resolve();function nm(n,e,t){return Nh=Nh.then(async()=>{if(!ws||!(e>0))return;let i=n==="deca";try{await ws.regler({mode:Ts(n),unite:i?" pts":At[n].unit,plusGrandEstMieux:i?!0:!At[n].lower,decimales:i?0:2});let s=await ws.envoyer(jn,i?Math.round(e):+e.toFixed(2),Ts(n),t);xo[Ts(n)]={jeu:"athletisme",mode:Ts(n),scores:ws.top5()},Ec(),Tm(),s===1?Yp(!0,n,e):s>1&&Yp(!1,n,e,s)}catch(s){console.warn(s)}}),Nh}var dt=null,ao,Pn,Qi,vc,er=null,nr=_t("ath_music")!=="0",Qr=_t("ath_sound")!=="0";function Mn(){if(dt){dt.state==="suspended"&&dt.resume();return}try{dt=new(window.AudioContext||window.webkitAudioContext)}catch{return}ao=dt.createGain(),ao.gain.value=.9,ao.connect(dt.destination),Pn=dt.createGain(),Pn.gain.value=nr?.2:0,Pn.connect(ao),Qi=dt.createGain(),Qi.gain.value=Qr?.9:0,Qi.connect(ao),vc=dt.createBuffer(1,dt.sampleRate*2,dt.sampleRate);let n=vc.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;LM(),es&&Pi(es,!0)}var en=()=>dt?dt.currentTime:0;function Rn(n,e,t={}){if(!dt)return null;let{type:i="bandpass",f:s=1e3,q:r=1,g:a=.5,a:o=.002,out:l=Qi}=t,c=dt.createBufferSource();c.buffer=vc,c.loop=!0;let u=dt.createBiquadFilter();u.type=i,u.frequency.value=s,u.Q.value=r;let h=dt.createGain();return h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(a,n+o),h.gain.exponentialRampToValueAtTime(8e-4,n+e),c.connect(u),u.connect(h),h.connect(l),c.start(n,Math.random()*1.5),c.stop(n+e+.05),u}function tn(n,e,t,i={}){if(!dt)return;let{type:s="sine",g:r=.3,a=.005,out:o=Qi,f2:l=null}=i,c=dt.createOscillator();c.type=s,c.frequency.setValueAtTime(e,n),l&&c.frequency.exponentialRampToValueAtTime(l,n+t);let u=dt.createGain();u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r,n+a),u.gain.exponentialRampToValueAtTime(8e-4,n+t),c.connect(u),u.connect(o),c.start(n),c.stop(n+t+.05)}var Ze={gun(){let n=en();Rn(n,.35,{type:"highpass",f:900,g:1}),Rn(n,.7,{type:"lowpass",f:320,g:.9}),tn(n,130,.3,{g:.6,f2:40})},beep(n=880,e=.16){tn(en(),n,e,{type:"square",g:.1})},step(){Rn(en(),.06,{f:2400,q:.8,g:.1})},whoosh(){let n=en(),e=Rn(n,.55,{f:350,q:1.5,g:.35,a:.12});e&&e.frequency.exponentialRampToValueAtTime(2600,n+.5)},thud(){let n=en();Rn(n,.35,{type:"lowpass",f:500,g:.8}),tn(n,95,.3,{g:.45,f2:45})},sand(){Rn(en(),.6,{type:"lowpass",f:1400,g:.7,a:.01})},mat(){let n=en();Rn(n,.4,{type:"lowpass",f:260,g:.9}),tn(n,70,.3,{g:.4,f2:40})},clang(){let n=en();[523,1250,2010,2890].forEach((e,t)=>tn(n+t*.02,e,1.2-t*.2,{type:"triangle",g:.16})),Rn(n,.15,{f:3200,g:.3}),tn(n+.35,300,.4,{type:"triangle",g:.12})},knock(){let n=en();tn(n,190,.16,{type:"square",g:.22,f2:90}),Rn(n,.14,{f:900,g:.45})},buzz(){tn(en(),110,.55,{type:"sawtooth",g:.22}),tn(en(),116,.55,{type:"sawtooth",g:.18})},whistle(){tn(en(),2300,.4,{g:.14})},ok(){let n=en();tn(n,660,.12,{type:"square",g:.08}),tn(n+.1,990,.2,{type:"square",g:.08})},clap(n=3,e=45,t=.28){if(!dt)return;let i=en(),s=Math.floor(n*e);for(let r=0;r<s;r++){let a=Math.random(),o=i+a*n,l=a<.6?1:1-(a-.6)/.4;Rn(o,.04+Math.random()*.05,{f:800+Math.random()*2200,q:1.3,g:t*l*(.45+Math.random()*.55),a:.001})}Rn(i,n,{type:"lowpass",f:900,g:t*.5,a:.25})},cheer(n=2.6,e=.4){if(!dt)return;let t=en(),i=Rn(t,n,{f:650,q:.8,g:e,a:.35});i&&(i.frequency.setValueAtTime(500,t),i.frequency.linearRampToValueAtTime(900,t+n*.4))},fanfare(){if(!dt)return;let n=en();[[0,523],[.14,659],[.28,784],[.42,1047],[.7,784],[.84,1047]].forEach(([e,t])=>{tn(n+e,t,.45,{type:"sawtooth",g:.08,out:Qi}),tn(n+e,t*1.004,.45,{type:"square",g:.035})}),[1047,1319,1568].forEach(e=>tn(n+1,e,1.4,{type:"sawtooth",g:.07}))}};function LM(){if(!dt||er)return;let n=dt.createBufferSource();n.buffer=vc,n.loop=!0;let e=dt.createBiquadFilter();e.type="bandpass",e.frequency.value=520,e.Q.value=.6,er=dt.createGain(),er.gain.value=.05,n.connect(e),e.connect(er),er.connect(Qi),n.start()}function Rc(n){er&&er.gain.setTargetAtTime(n,en(),.35)}var IM={menu:{bpm:124,chords:[[48,52,55],[45,48,52],[41,45,48],[43,47,50]],mel:[72,0,76,79,81,0,79,76,72,0,76,0,74,72,69,0,69,0,72,77,76,0,74,72,71,0,74,0,79,0,0,0]},event:{bpm:138,chords:[[45,48,52],[41,45,48],[43,47,50],[40,44,47]],mel:[69,0,0,72,0,0,76,0,77,0,76,0,72,0,74,0,65,0,0,69,0,0,72,0,71,0,72,0,74,0,76,0]},podium:{bpm:100,chords:[[48,52,55],[53,57,60],[43,47,50],[48,52,55]],mel:[72,0,72,74,76,0,72,0,77,0,76,74,72,0,0,0,74,0,74,76,77,0,74,0,72,0,79,0,84,0,0,0]}},es=null,jr=null,Gh=0,lc=0,tc=n=>440*Math.pow(2,(n-69)/12);function Pi(n,e){es===n&&jr&&!e||(es=n,jr&&(clearInterval(jr),jr=null),dt&&(Gh=0,lc=dt.currentTime+.1,jr=setInterval(DM,50),Pn&&Pn.gain.setTargetAtTime(nr?n==="event"?.11:.2:0,en(),.3)))}function DM(){let n=IM[es];if(!n||!dt)return;let e=60/n.bpm/2;for(;lc<dt.currentTime+.25;){let t=Gh%32,i=n.chords[Math.floor(t/8)],s=lc;t%2===0&&tn(s,tc(i[0]-12+(t%4===2?12:0)),e*1.6,{type:"triangle",g:.34,out:Pn}),t%4===2&&i.forEach(a=>tn(s,tc(a+12),e*.9,{type:"square",g:.03,out:Pn}));let r=n.mel[t];r&&(tn(s,tc(r),e*1.7,{type:"square",g:.06,out:Pn}),tn(s,tc(r+12),e*1.2,{g:.03,out:Pn})),t%4===0&&tn(s,150,.18,{g:.55,f2:45,out:Pn}),t%8===4&&Rn(s,.14,{f:1800,q:.7,g:.3,out:Pn}),Rn(s,.03,{type:"highpass",f:7e3,g:.1,out:Pn}),lc+=e,Gh++}}var rr=new URLSearchParams(location.search).get("app")||"",Kh=!!window.ATH_PC||rr==="win",im=matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent),pi={basse:{pr:1,sh:0,bloom:!1,crowd:.18,screen:!1,outline:!1,label:"L\xE9g\xE8re",probe:0,god:0,cones:0,flare:0,grain:0,chairs:0},moyenne:{pr:1.5,sh:1024,bloom:!0,crowd:.4,screen:!0,outline:!1,label:"Moyenne",probe:-1,god:0,cones:1,flare:0,grain:0,chairs:0},haute:{pr:2,sh:2048,bloom:!0,crowd:.75,screen:!0,outline:!1,label:"Haute",probe:90,god:40,cones:1,flare:1,grain:0,chairs:1},ultra:{pr:2,sh:4096,bloom:!0,crowd:1,screen:!0,outline:!1,label:"Ultra (AAA)",probe:24,god:72,cones:1,flare:1,grain:1,chairs:1}},fa={jour:{label:"\u2600\uFE0F Jour",el:50,az:150,exp:.62,sun:3.6,sunC:16773590,hemi:.45,bloom:.22,fog:12576511,flood:0,top:2779864,hor:12180211,bot:10469260,sky:16774080,clouds:16777215},soir:{label:"\u{1F307} Coucher de soleil",el:7,az:245,exp:.6,sun:3,sunC:16754784,hemi:.35,bloom:.45,fog:16167818,flood:.5,top:3882906,hor:16752746,bot:9071226,sky:16760944,clouds:16761e3},nuit:{label:"\u{1F319} Nuit (projecteurs)",el:-10,az:200,exp:.9,sun:2.6,sunC:15660287,hemi:.25,bloom:.5,fog:792112,flood:1,top:198684,hor:1452122,bot:659488,sky:14674175,clouds:2766176}},sm=Kh||!im?1024:512,Kn=_t("athhd_q");pi[Kn]||(Kn=Kh?"ultra":rr==="quest"||rr==="android"||im?"moyenne":"haute");var Lt=_t("athhd_amb");fa[Lt]||(Lt="jour");var We=new Oa({antialias:!0,powerPreference:"high-performance"});We.setPixelRatio(Math.min(devicePixelRatio,pi[Kn].pr));We.setSize(innerWidth,innerHeight);We.outputColorSpace=Rt;We.toneMapping=io;We.toneMappingExposure=.95;We.shadowMap.enabled=!0;We.shadowMap.type=_h;We.xr.enabled=!0;document.body.prepend(We.domElement);var _e=new ps;_e.fog=new Cl(13164528,220,900);var Tn=new hn(55,innerWidth/innerHeight,.1,6e3),ir=new Kt;ir.add(Tn);_e.add(ir);var cc=new to(14675967,4020782,.55);_e.add(cc);var Jt=new no(16774112,3);Jt.castShadow=!0;Jt.shadow.camera.left=-34;Jt.shadow.camera.right=34;Jt.shadow.camera.top=34;Jt.shadow.camera.bottom=-34;Jt.shadow.camera.near=1;Jt.shadow.camera.far=420;Jt.shadow.bias=-4e-4;Jt.shadow.normalBias=.02;_e.add(Jt);_e.add(Jt.target);var li=new A(0,1,0),UM=new rn(innerWidth,innerHeight,{type:wn,samples:4}),fi=new Kl(We,UM);fi.addPass(new Ql(_e,Tn));var _c=new Zr(new re(innerWidth,innerHeight),.2,.55,.92);fi.addPass(_c);fi.addPass(new ec);var rm=new vs({uniforms:{tDiffuse:{value:null},sat:{value:1.08},con:{value:1.04},vig:{value:.22}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;uniform float sat,con,vig;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(l),c.rgb,sat);c.rgb=(c.rgb-.5)*con+.5;float d=distance(vUv,vec2(.5));c.rgb*=1.-vig*smoothstep(.42,.9,d);gl_FragColor=c;}"});fi.addPass(rm);addEventListener("resize",()=>{Tn.aspect=innerWidth/innerHeight,Tn.updateProjectionMatrix(),We.setSize(innerWidth,innerHeight),fi.setSize(innerWidth,innerHeight)});var Gt=(n,e={})=>new rt(Object.assign({color:n,roughness:.75,metalness:0},e)),NM=(()=>{let n=new ka(new Uint8Array([105,175,235,255]),4,1,Th);return n.minFilter=n.magFilter=nn,n.needsUpdate=!0,n})(),Ai=(n,e={})=>{let t=new rt(Object.assign({color:n,roughness:.45,metalness:0},e));return e.side&&(t.side=e.side),t},am=new An({color:2233395,side:$t});am.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
transformed+=normalize(normal)*.011;`)};var om=[];function Ip(n){n.traverse(e=>{if(e.isMesh&&!e.userData.noOut&&!e.userData.isOut&&e.geometry.attributes.position.count>24){let t=new Se(e.geometry,am);t.userData.isOut=!0,t.visible=pi[Kn].outline,e.add(t),om.push(t)}})}function Cn(n,e,t,i){let s=document.createElement("canvas");s.width=n,s.height=e,t(s.getContext("2d"),n,e);let r=new Yi(s);return r.colorSpace=Rt,i&&(r.wrapS=r.wrapT=_i,r.repeat.set(i[0],i[1])),r.anisotropy=We.capabilities.getMaxAnisotropy(),r}function or(n,e,t=2,i=[1,1],s=null){let r=document.createElement("canvas");r.width=r.height=n;let a=r.getContext("2d");e(a,n);let o=a.getImageData(0,0,n,n).data,l=document.createElement("canvas");l.width=l.height=n;let c=l.getContext("2d"),u=c.createImageData(n,n),h=(M,P)=>{M=(M+n)%n,P=(P+n)%n;let R=(P*n+M)*4;return(o[R]+o[R+1]+o[R+2])/765};for(let M=0;M<n;M++)for(let P=0;P<n;P++){let R=(h(P+1,M)-h(P-1,M))*t,C=(h(P,M+1)-h(P,M-1))*t,I=Math.hypot(R,C,1),y=(M*n+P)*4;u.data[y]=(-R/I*.5+.5)*255,u.data[y+1]=(C/I*.5+.5)*255,u.data[y+2]=(1/I*.5+.5)*255,u.data[y+3]=255}c.putImageData(u,0,0);let f=document.createElement("canvas");f.width=f.height=n;let d=f.getContext("2d"),x=d.createImageData(n,n),[g,p]=s||[.6,1];for(let M=0;M<n;M++)for(let P=0;P<n;P++){let R=h(P,M),C=Nt(((h(P-2,M)+h(P+2,M)+h(P,M-2)+h(P,M+2))/4-R)*t*2.2,0,1),I=(M*n+P)*4;x.data[I]=(1-C*.85)*255,x.data[I+1]=Nt(p-(p-g)*R+C*.15,0,1)*255,x.data[I+2]=0,x.data[I+3]=255}d.putImageData(x,0,0);let m=new Yi(r),_=new Yi(l),v=new Yi(f);return m.colorSpace=Rt,[m,_,v].forEach(M=>{M.wrapS=M.wrapT=_i,M.repeat.set(i[0],i[1]),M.anisotropy=We.capabilities.getMaxAnisotropy()}),{map:m,normalMap:_,roughnessMap:v,aoMap:v}}function Qh(n,e,t,i,s,r=1){n.fillStyle=t,n.fillRect(0,0,e,e);for(let a=0;a<i;a++){let o=(Math.random()-.5)*s;n.fillStyle=o>0?`rgba(255,255,255,${o})`:`rgba(0,0,0,${-o})`,n.fillRect(Math.random()*e,Math.random()*e,r,r)}}var nc=or(sm/2,(n,e)=>{Qh(n,e,"#c24a2c",e*e*.5,.3,1.2);for(let t=0;t<e*e*.06;t++){let i=Math.random();n.fillStyle=i<.08?"rgba(40,20,18,.55)":i<.55?"rgba(120,30,18,.35)":"rgba(240,130,100,.28)";let s=ot(.6,1.8);n.beginPath(),n.arc(Math.random()*e,Math.random()*e,s,0,7),n.fill()}},3,[1,6],[.72,1]),Ks=or(sm,(n,e)=>{n.fillStyle="#3d8f2e",n.fillRect(0,0,e,e),n.fillStyle="#47a136";for(let t=0;t<4;t+=2)n.fillRect(t*e/4,0,e/4,e);for(let t=0;t<e*e*.25;t++){let i=Math.random();n.fillStyle=i<.5?"rgba(20,90,15,.18)":"rgba(200,255,140,.15)",n.save(),n.translate(Math.random()*e,Math.random()*e),n.rotate(ot(-.5,.5)),n.fillRect(0,0,1,ot(2,4.5)),n.restore()}for(let t=0;t<30;t++){let i=Math.random()*e,s=Math.random()*e,r=ot(20,70),a=n.createRadialGradient(i,s,0,i,s,r);a.addColorStop(0,"rgba(90,70,20,.07)"),a.addColorStop(1,"rgba(90,70,20,0)"),n.fillStyle=a,n.fillRect(i-r,s-r,2*r,2*r)}},2,[.05,.05],[.8,1]),ic=or(256,(n,e)=>{Qh(n,e,"#e3c98a",3e4,.35,1.2),n.strokeStyle="rgba(120,90,40,.18)";for(let t=0;t<e;t+=9){n.beginPath(),n.moveTo(0,t);for(let i=0;i<=e;i+=16)n.lineTo(i,t+Math.sin(i*.2)*1.5);n.stroke()}},4,[3,1]),sc=or(256,(n,e)=>{Qh(n,e,"#9da3a8",2e4,.25,1.5);for(let t=0;t<14;t++){let i=Math.random()*e,s=Math.random()*e,r=ot(10,50),a=n.createRadialGradient(i,s,0,i,s,r);a.addColorStop(0,"rgba(60,55,50,.12)"),a.addColorStop(1,"rgba(60,55,50,0)"),n.fillStyle=a,n.fillRect(i-r,s-r,2*r,2*r)}n.strokeStyle="rgba(40,40,40,.35)",n.lineWidth=1.5,n.beginPath(),n.moveTo(0,e-1),n.lineTo(e,e-1),n.moveTo(e-1,0),n.lineTo(e-1,e),n.stroke()},2.5,[1,1],[.75,.98]),Fh=or(256,(n,e)=>{n.fillStyle="#b4bac2",n.fillRect(0,0,e,e);for(let t=0;t<2500;t++)n.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${ot(.03,.1)})`,n.fillRect(0,Math.random()*e,e,ot(.5,1.5))},1,[2,2],[.22,.42]),Jr=new rt({color:16777215,map:nc.map,normalMap:nc.normalMap,normalScale:new re(1.4,1.4),roughnessMap:nc.roughnessMap,aoMap:nc.aoMap,aoMapIntensity:.8,roughness:1,side:qt}),sr=Gt(16119285,{roughness:.6,side:qt}),FM=new rt({color:16777215,map:ic.map,normalMap:ic.normalMap,roughnessMap:ic.roughnessMap,aoMap:ic.aoMap,roughness:1}),Dp=Gt(3107839,{roughness:.6}),ai=new rt({color:16777215,map:Fh.map,normalMap:Fh.normalMap,normalScale:new re(.3,.3),roughnessMap:Fh.roughnessMap,roughness:1,metalness:.9}),Kr=Gt(2303790,{roughness:.6}),_s=new rt({color:16777215,map:sc.map,normalMap:sc.normalMap,roughnessMap:sc.roughnessMap,aoMap:sc.aoMap,roughness:1,side:qt}),Ye=84.39,lt=(400-2*Ye)/(2*Math.PI),ea=1.22,Wh=8,ut=Wh*ea,ta=n=>.61+n*ea;function Pt(n){n=(n%400+400)%400;let e=Math.PI*lt;if(n<e){let t=n/lt;return{x:Ye/2+lt*Math.sin(t),z:-lt+lt*Math.cos(t),tx:Math.cos(t),tz:-Math.sin(t),nx:Math.sin(t),nz:Math.cos(t)}}if(n-=e,n<Ye)return{x:Ye/2-n,z:-2*lt,tx:-1,tz:0,nx:0,nz:-1};if(n-=Ye,n<e){let t=n/lt;return{x:-Ye/2-lt*Math.sin(t),z:-lt-lt*Math.cos(t),tx:-Math.cos(t),tz:Math.sin(t),nx:-Math.sin(t),nz:-Math.cos(t)}}return n-=e,{x:-Ye/2+n,z:0,tx:1,tz:0,nx:0,nz:1}}var oo=n=>({x:n,z:0,tx:1,tz:0,nx:0,nz:1});function zt(n,e,t,i,s,r,a,o=0,l=o,c=1,u=_e){let h=[],f=[],d=[];for(let p=0;p<=r;p++){let m=e+(t-e)*p/r,_=n(m);if(h.push(_.x+_.nx*i,o,_.z+_.nz*i,_.x+_.nx*s,l,_.z+_.nz*s),f.push(p/r*c,0,p/r*c,1),p<r){let v=p*2;d.push(v,v+1,v+2,v+1,v+3,v+2)}}let x=new xt;x.setAttribute("position",new ke(h,3)),x.setAttribute("uv",new ke(f,2)),x.setIndex(d),x.computeVertexNormals();let g=new Se(x,a);return g.receiveShadow=!0,u.add(g),g}function Ht(n,e,t,i,s,r,a,o=_e){let l=new Se(new wt(n,e,t),i);return l.position.set(s,r,a),l.castShadow=l.receiveShadow=!0,o.add(l),l}function $i(n,e,t,i,s,r,a=_e,o=12){let l=new Se(new dn(n,n,e,o),t);return l.position.set(i,s,r),l.castShadow=l.receiveShadow=!0,a.add(l),l}var Yn=-2*lt-ut-3.2,ui=-2*lt-ut-9.5,Ki=-lt,Ci=-57.5,Jn=-55,at={x:-25,z:-16},ef=11,yc=0,bs=12,co=25,kt=20,Ji=-36,lm=[],fo=null,po=null,Ss=null,Ti=null,uo=null,vo=null,Xh=null,uc=null,cm=null,ar=[],Ei=null,hc=new hn(28,16/9,.5,1500),As={cheer:0,base:.08};(function(){let e=new Se(new fn(1400,1400),new rt({color:9083552,map:Ks.map,roughness:1}));e.rotation.x=-Math.PI/2,e.position.y=-.06,e.receiveShadow=!0,_e.add(e);let t=new qa;t.moveTo(-Ye/2,0),t.lineTo(Ye/2,0),t.absarc(Ye/2,lt,lt,-Math.PI/2,Math.PI/2,!1),t.lineTo(-Ye/2,2*lt),t.absarc(-Ye/2,lt,lt,Math.PI/2,Math.PI*1.5,!1);let i=new Se(new Bl(t,64),new rt({color:16777215,map:Ks.map,normalMap:Ks.normalMap,roughnessMap:Ks.roughnessMap,aoMap:Ks.aoMap,roughness:1}));i.rotation.x=-Math.PI/2,i.position.y=.004,i.receiveShadow=!0,_e.add(i),zt(Pt,0,400,-.3,ut+.8,320,Jr,.01,.01,200),zt(oo,-Ye/2-32,-Ye/2+.5,-.3,ut+.8,6,Jr,.014,.014,16),zt(Pt,0,400,ut+.8,ut+15,320,new rt({color:12108976,map:Ks.map,normalMap:Ks.normalMap,roughness:.95}),.006,.006,40);let s=Gt(16777215,{roughness:.35,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});for(let w=0;w<=Wh;w++)zt(Pt,0,400,w*ea-.025,w*ea+.025,320,s,.02),zt(oo,-Ye/2-32,-Ye/2,w*ea-.025,w*ea+.025,2,s,.024);zt(Pt,0,400,-.42,-.3,320,ai,.08),zt(Pt,0,400,-.42,-.42,320,ai,0,.08),zt(Pt,0,400,-.3,-.3,320,ai,0,.08);let r=Cn(64,512,(w,pe,q)=>{w.fillStyle="#fff",w.fillRect(0,0,pe,q),w.fillStyle="#111";for(let j=0;j<q;j+=16)for(let U=0;U<pe;U+=16)(U+j)/16%2&&w.fillRect(U,j,16,16)}),a=new Se(new fn(.5,ut),new rt({map:r,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-3}));a.rotation.x=-Math.PI/2,a.position.set(Ye/2+.25,.025,ut/2),a.receiveShadow=!0,_e.add(a),Ht(.08,.01,ut,s,Ye/2-100,.025,ut/2).castShadow=!1,Ht(.08,.01,ut,Gt(16766464),Ye/2-110,.025,ut/2).castShadow=!1;for(let w=0;w<Wh;w++){let pe=Cn(128,128,U=>{U.fillStyle="#fff",U.font="bold 100px Arial",U.textAlign="center",U.textBaseline="middle",U.fillText(w+1,64,70)}),q=new Se(new fn(.9,.9),new rt({map:pe,transparent:!0,roughness:.6}));q.rotation.set(-Math.PI/2,0,Math.PI/2),q.position.set(Ye/2+1.4,.03,ta(w)),_e.add(q);let j=q.clone();j.position.x=Ye/2-100-1.2,j.rotation.z=-Math.PI/2,_e.add(j)}$i(.06,4,ai,Ye/2+.2,2,ut+1.6),Ht(.35,.35,.35,Kr,Ye/2+.2,4.1,ut+1.6),po=Cn(512,128,()=>{});let o=new Se(new fn(4,1),new An({map:po,toneMapped:!1}));o.position.set(Ye/2+6,2.4,-3.2),o.rotation.y=-.35,_e.add(o),Ht(4.2,1.2,.2,Kr,Ye/2+6.05,2.4,-3.3).rotation.y=-.35,$i(.08,1.8,ai,Ye/2+6,.9,-3.4);let l=Cn(256,64,(w,pe,q)=>{w.fillStyle="#5a616b",w.fillRect(0,0,pe,q);for(let j=0;j<pe;j+=16)w.fillStyle=["#ff4757","#ffa502","#ffd32a","#2ed573","#1e90ff","#a55eea","#ff6b81"][Math.floor(j/16)%7],w.fillRect(j+2,8,12,40),w.fillStyle="rgba(0,0,0,.25)",w.fillRect(j+2,40,12,8)},[1,1]);l.wrapS=_i;let c=new rt({map:l,roughness:.6,side:qt}),u=[],h=(w,pe,q,j,U)=>{for(let Re=0;Re<q;Re++){let Ue=w+Re*j,E=pe+Re*U;zt(Pt,0,400,Ue,Ue+j,200,c,E+U,E+U,(400+2*Math.PI*Ue)/1.2),zt(Pt,0,400,Ue,Ue,200,_s,E,E+U,40),u.push([Ue+j*.45,E+U])}};h(ut+17,.9,18,.85,.48);let f=ut+17+18*.85;zt(Pt,0,400,f,f+3.5,200,_s,.9+18*.48,.9+18*.48,60);let d=Cn(256,64,(w,pe,q)=>{w.fillStyle="#1c2430",w.fillRect(0,0,pe,q);for(let j=4;j<pe;j+=32){let U=w.createLinearGradient(0,8,0,56);U.addColorStop(0,"#ffe9b8"),U.addColorStop(1,"#c98a3c"),w.fillStyle=U,w.fillRect(j,10,26,44),w.fillStyle="rgba(255,255,255,.35)",w.fillRect(j+2,12,8,40)}},[1,1]);d.wrapS=_i,zt(Pt,0,400,f+3.5,f+3.5,200,new rt({map:d,emissive:16777215,emissiveMap:d,emissiveIntensity:.25,roughness:.15,metalness:.3,side:qt}),.9+18*.48,.9+18*.48+3.2,90),h(f+3.5,.9+18*.48+3.2,16,.85,.56);let x=f+3.5+16*.85,g=.9+18*.48+3.2+16*.56;for(let w=6;w<400;w+=22)zt(Pt,w,w+1.3,ut+17,f,1,_s,1,.9+18*.48+.02,1),zt(Pt,w,w+1.3,f+3.5,x,1,_s,.9+18*.48+3.3,g+.05,1);zt(Pt,0,400,x,x,200,_s,0,g+2.5,60),zt(Pt,0,400,ut+16.2,ut+16.2,200,_s,0,1.38,60),Ss=Cn(1024,64,(w,pe,q)=>{let j=[["ATHL\xC9TISME","#ffd600","#0d47a1"],["D\xC9CATHLON","#fff","#c62828"],["NEW WORLD RECORD","#111","#ffd600"],["ALLEZ !","#fff","#2e7d32"],["10 \xC9PREUVES","#fff","#6a1b9a"],["RECORD !","#ffd600","#111"]],U=0;j.forEach(([Re,Ue,E])=>{let b=pe/j.length;w.fillStyle=E,w.fillRect(U,0,b,q),w.fillStyle=Ue,w.font="bold 34px Impact,Arial",w.textAlign="center",w.fillText(Re,U+b/2,45),U+=b})},[1,1]),Ss.wrapS=_i,Ss.repeat.set(-1,1),zt(Pt,0,400,ut+15,ut+15,240,new rt({map:Ss,emissive:16777215,emissiveMap:Ss,emissiveIntensity:.55,roughness:.4,side:qt}),.05,1.05,46),zt(Pt,0,400,ut+15,ut+15.15,240,Kr,1.05,1.05);let p=Gt(16054011,{roughness:.6,metalness:.05,side:qt,emissive:8028822,emissiveIntensity:.55}),m=Math.PI*lt;[[m-6,m+Ye+6],[2*m+Ye-6,406]].forEach(([w,pe])=>{zt(Pt,w,pe,ut+30,x+1,40,p,g+7,g+4),zt(Pt,w,pe,ut+30,ut+30,40,p,g+6.2,g+7);for(let q=w+4;q<pe-2;q+=12){let j=Pt(q),U=j.x+j.nx*(x+.5),Re=j.z+j.nz*(x+.5);$i(.35,g+4.5,ai,U,(g+4.5)/2,Re)}for(let q=w+3;q<pe-2;q+=7){let j=Pt(q),U=new Se(new wt(2.4,.3,1.1),new rt({color:2236962,emissive:16774880,emissiveIntensity:0}));U.position.set(j.x+j.nx*(ut+31),g+6.6,j.z+j.nz*(ut+31)),U.rotation.y=Math.atan2(j.tx,j.tz),_e.add(U),ar.push(U)}}),[[Ye/2+lt+ut+44,-lt+30],[Ye/2+lt+ut+44,-lt-30],[-Ye/2-lt-ut-44,-lt+30],[-Ye/2-lt-ut-44,-lt-30]].forEach(([w,pe])=>{$i(.7,g+22,ai,w,(g+22)/2,pe);let q=new Se(new wt(9,5,.6),new rt({color:3355443,emissive:16774880,emissiveIntensity:0}));q.position.set(w,g+23,pe),q.lookAt(0,0,-lt),_e.add(q),ar.push(q)});let _=(w,pe)=>(w=w.toNonIndexed(),w.setAttribute("part",new ke(new Float32Array(w.attributes.position.count).fill(pe),1)),w.deleteAttribute("uv"),w),v=new dn(.16,.2,.46,8);v.translate(0,.44,0);let M=new Qt(.2,8,4,0,Math.PI*2,0,Math.PI/2);M.scale(1.05,.35,.8),M.translate(0,.66,0);let P=new wt(.34,.18,.44);P.translate(0,.13,.14);let R=new wt(.3,.34,.14);R.translate(0,-.05,.34);let C=new Ja(.115,1);C.scale(.92,1.05,.98),C.translate(0,.82,.02);let I=new dn(.05,.045,.44,6);I.translate(-.225,.43,0);let y=I.clone();y.translate(.45,0,0);let S=ro([_(v,0),_(M,0),_(P,0),_(R,0),_(C,1),_(I,2),_(y,3)]),N=[];u.forEach(([w,pe])=>{let q=400+2*Math.PI*w,j=Math.floor(q/.62);for(let U=0;U<j;U++)Math.random()<.18||N.push([U/j*400+ot(-.08,.08),w,pe])}),N.sort(()=>Math.random()-.5);let H=N.length;uo=new rt({roughness:.8}),uo.onBeforeCompile=w=>{w.uniforms.uTime={value:0},w.uniforms.uCheer={value:0},uo.userData.sh=w,w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
attribute float part;attribute float aPhase;attribute vec3 aSkin;varying float vPart;varying vec3 vSkin;varying float vY;varying float vHand;uniform float uTime;uniform float uCheer;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
float sd=part>2.5?1.:-1.;float isArm=step(1.5,part);float jmp=max(0.,sin(uTime*(7.+aPhase*4.)+aPhase*50.));float up=isArm*clamp(uCheer*1.6-aPhase*.5,0.,1.)*(2.5+.4*sin(uTime*9.+aPhase*40.));float ca=cos(up*sd),sa=sin(up*sd);objectNormal.xy=mat2(ca,sa,-sa,ca)*objectNormal.xy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPart=part;vSkin=aSkin;vY=position.y;vHand=isArm*step(position.y,.27);vec2 pv=vec2(.225*sd,.64);transformed.xy=mat2(ca,sa,-sa,ca)*(transformed.xy-pv)*isArm+pv*isArm+transformed.xy*(1.-isArm);transformed.y+=uCheer*jmp*.28+sin(uTime*1.3+aPhase*30.)*.015;transformed.x+=sin(uTime*.9+aPhase*20.)*.02;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying float vPart;varying vec3 vSkin;varying float vY;varying float vHand;`).replace("#include <color_fragment>",`#include <color_fragment>
float hd=1.-step(.5,abs(vPart-1.));diffuseColor.rgb=mix(diffuseColor.rgb,vSkin,max(hd,vHand));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.11,.16),step(vY,.24)*(1.-hd)*(1.-step(1.5,vPart)));diffuseColor.rgb=mix(diffuseColor.rgb,vSkin*.22,step(.86,vY)*hd);`)},Ti=new Ys(S,uo,H);let Y=new Float32Array(H),L=new Float32Array(H*3),B=[[.95,.78,.62],[.78,.55,.38],[.55,.36,.22],[.98,.86,.74],[.4,.26,.16]],G=[15022389,16635957,2001125,16777215,4431943,16485376,9315498,15483002,2236962,9489145,44225,14172949],J=new st,Z=new Gn,$=new Le;N.forEach(([w,pe,q],j)=>{let U=Pt(w);Z.setFromAxisAngle(new A(0,1,0),Math.atan2(-U.nx,-U.nz));let Re=ot(.9,1.1);J.compose(new A(U.x+U.nx*pe,q,U.z+U.nz*pe),Z,new A(Re,Re,Re)),Ti.setMatrixAt(j,J),$.setHex(G[Math.random()*G.length|0]),Ti.setColorAt(j,$),Y[j]=Math.random();let Ue=B[Math.random()*B.length|0];L.set(Ue,j*3)}),S.setAttribute("aPhase",new qi(Y,1)),S.setAttribute("aSkin",new qi(L,3)),Ti.frustumCulled=!1,_e.add(Ti),Ti.userData.max=H;{let w=ro([new wt(.44,.05,.38).translate(0,.03,.08),new wt(.44,.46,.05).translate(0,.26,-.15),new wt(.06,.3,.06).translate(0,-.13,.05)].map(E=>(E.deleteAttribute("uv"),E))),pe=[];u.forEach(([E,b])=>{let z=400+2*Math.PI*E,se=Math.floor(z/.62);for(let K=0;K<se;K++)pe.push([K/se*400,E,b])});let q=new rt({roughness:.38,metalness:0});Ei=new Ys(w,q,pe.length);let j=new st,U=new Gn,Re=new Le,Ue=[1402304,1668818,870305,16777215,16498733];pe.forEach(([E,b,z],se)=>{let K=Pt(E);U.setFromAxisAngle(new A(0,1,0),Math.atan2(-K.nx,-K.nz)),j.compose(new A(K.x+K.nx*(b-.08),z-.02,K.z+K.nz*(b-.08)),U,new A(1,1,1)),Ei.setMatrixAt(se,j);let oe=Math.floor(E/25)%5;Re.setHex(Ue[oe===3&&Math.floor(z)%3?0:oe]),Ei.setColorAt(se,Re)}),Ei.frustumCulled=!1,Ei.receiveShadow=!0,_e.add(Ei),Ei.userData.max=pe.length}let ne=[];for(let w=0;w<500;w++){let[pe,q,j]=N[Math.random()*H|0],U=Pt(pe);ne.push(U.x+U.nx*q,j+.75,U.z+U.nz*q)}let ie=new xt;ie.setAttribute("position",new ke(ne,3)),ie.setAttribute("ph",new ke(Array.from({length:500},()=>Math.random()*100),1)),vo=new ms(ie,new Ct({uniforms:{uTime:{value:0},uAmt:{value:.3}},transparent:!0,depthWrite:!1,blending:Wi,vertexShader:"attribute float ph;uniform float uTime;varying float vA;void main(){vA=pow(max(0.,sin(uTime*1.7+ph)),400.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=(7.*vA)*(300./-mv.z)+.0;gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float uAmt;varying float vA;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(1.,1.,.95)*6.,smoothstep(.5,0.,d)*vA*uAmt);}"})),_e.add(vo);let xe=[];for(let w=0;w<1500;w++){let pe=new A().randomDirection();pe.y<.1&&(pe.y=Math.abs(pe.y)+.1),pe.normalize().multiplyScalar(3e3),xe.push(pe.x,pe.y,pe.z)}let W=new xt;W.setAttribute("position",new ke(xe,3)),Xh=new ms(W,new $s({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.85})),_e.add(Xh),uc=new rn(640,360,{samples:2}),uc.texture.colorSpace=Rt,fo=Cn(1024,448,()=>{}),[[-1,uc.texture],[1,fo]].forEach(([w,pe])=>{let q=w*(Ye/2+lt+x-2),j=-lt,U=new Se(new fn(30,13.5),new An({map:pe,toneMapped:!1}));U.position.set(q-w*.4,g+9,j),U.rotation.y=w<0?Math.PI/2:-Math.PI/2,_e.add(U),w<0&&(cm=U),Ht(1,15,32,Kr,q,g+9,j),$i(.6,g+4,ai,q+w*.6,(g+4)/2,j-10),$i(.6,g+4,ai,q+w*.6,(g+4)/2,j+10)}),zt(oo,yc-42,bs,-.61,.61,6,Jr,.012,.012,27).position.z=Yn;let ee=new Se(new wt(co-bs,.1,2.9),FM);ee.position.set((bs+co)/2,.02,Yn),ee.receiveShadow=!0,_e.add(ee),[[-1.5],[1.5]].forEach(([w])=>Ht(co-bs+.3,.12,.12,_s,(bs+co)/2,.04,Yn+w)),[ef,yc].forEach(w=>{Ht(.2,.03,1.22,Gt(16777215,{roughness:.5}),w,.03,Yn),Ht(.1,.031,1.22,Gt(9268835),w+.15,.03,Yn)}),zt(oo,kt-42,kt,-.61,.61,6,Jr,.012,.012,27).position.z=ui,Ht(.6,.05,.4,Kr,kt,.02,ui);let Me=Ht(6,.8,6,Dp,kt+3.5,.4,ui);Ht(6.05,.06,6.05,Gt(867471),kt+3.5,.81,ui),Ht(5,.6,6,Dp,Jn+2.7,.3,Ci),Ht(5.05,.05,6.05,Gt(867471),Jn+2.7,.61,Ci);let Ee=new Se(new Xa(16,64),Jr);Ee.rotation.x=-Math.PI/2,Ee.position.set(Jn-6,.008,Ci),Ee.receiveShadow=!0,_e.add(Ee),zt(oo,Ji-32,Ji,-2,2,6,Jr,.012,.012,20).position.z=Ki;let Ae=new Se(new ja(7.9,8,32,1,-.5,1),sr);Ae.rotation.x=-Math.PI/2,Ae.position.set(Ji-8,.03,Ki),_e.add(Ae),Up(Ji-8,Ki,.25,100);for(let w=50;w<=90;w+=10)Np(Ji+w,Ki,w,(w+8)*Math.tan(.25)+2);let Oe=new Se(new ja(1.25,1.32,48),sr);Oe.rotation.x=-Math.PI/2,Oe.position.set(at.x,.03,at.z),_e.add(Oe);let Fe=new Se(new Xa(1.25,48),_s);Fe.rotation.x=-Math.PI/2,Fe.position.set(at.x,.02,at.z),Fe.receiveShadow=!0,_e.add(Fe);let Te=Cn(128,128,(w,pe,q)=>{w.strokeStyle="rgba(30,30,30,.9)",w.lineWidth=3;for(let j=0;j<=pe;j+=16)w.beginPath(),w.moveTo(j,0),w.lineTo(j,q),w.stroke(),w.beginPath(),w.moveTo(0,j),w.lineTo(pe,j),w.stroke()},[1,1]);Te.wrapS=Te.wrapT=_i;let Ke=[];for(let w=0;w<9;w++){let pe=Math.PI*.33+w*(Math.PI*1.34/8);Ke.push([at.x+Math.cos(pe)*3.5,at.z+Math.sin(pe)*3.5]),$i(.06,5.5,ai,Ke[w][0],2.75,Ke[w][1],_e,8)}for(let w=0;w<8;w++){let[pe,q]=[Ke[w],Ke[w+1]],j=Math.hypot(q[0]-pe[0],q[1]-pe[1]),U=Te.clone();U.repeat.set(j*1.5,8),U.needsUpdate=!0;let Re=new Se(new fn(j,5.4),new rt({map:U,transparent:!0,alphaTest:.3,side:qt,roughness:.9}));Re.position.set((pe[0]+q[0])/2,2.75,(pe[1]+q[1])/2),Re.rotation.y=-Math.atan2(q[1]-pe[1],q[0]-pe[0]),_e.add(Re)}Up(at.x,at.z,.305,80);for(let w=20;w<=60;w+=10)Np(at.x+1.25+w,at.z,w,(w+1.25)*Math.tan(.305)+2)})();function Up(n,e,t,i){[-t,t].forEach(s=>{let r=Ht(i,.015,.06,sr,n+Math.cos(s)*i/2,.02,e+Math.sin(s)*i/2);r.rotation.y=-s,r.castShadow=!1})}function Np(n,e,t,i){let s=Cn(128,64,r=>{r.fillStyle="#fff",r.fillRect(0,0,128,64),r.fillStyle="#111",r.font="bold 40px Arial",r.textAlign="center",r.fillText(t,64,46)});(e===Ki?[-1,1]:[-1]).forEach(r=>{let a=new Se(new wt(1.2,.6,.05),[sr,sr,sr,sr,new rt({map:s,roughness:.6}),new rt({map:s,roughness:.6})]);a.position.set(n,.45,e+r*i),a.rotation.y=Math.PI/2*r+Math.PI/2,a.castShadow=!0,_e.add(a)})}function So(n){if(!fo)return;let e=fo.image,t=e.getContext("2d"),i=e.width,s=e.height;t.fillStyle="#04060a",t.fillRect(0,0,i,s),t.fillStyle="#ffb300",t.font="bold 62px Impact,Arial",t.textAlign="center",t.fillText(n[0]||"ATHL\xC9TISME",i/2,74),t.font='bold 42px "Courier New",monospace',t.textAlign="left",n.slice(1,7).forEach((r,a)=>{t.fillStyle=a===0?"#4dd0e1":"#e0f7fa",t.fillText(String(r).slice(0,38),40,140+a*50)}),t.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<s;r+=4)t.fillRect(0,r,i,1.5);for(let r=0;r<i;r+=4)t.fillRect(r,0,1.5,s);fo.needsUpdate=!0}So(["ATHL\xC9TISME","Bienvenue au stade !","10 \xE9preuves \xB7 D\xE9cathlon"]);var Fp="";function OM(n){if(!po||n===Fp)return;Fp=n;let e=po.image,t=e.getContext("2d");t.fillStyle="#050505",t.fillRect(0,0,512,128),t.fillStyle="#ff3d00",t.font='bold 92px "Courier New",monospace',t.textAlign="center",t.fillText(n,256,98),po.needsUpdate=!0}var En=new Kt;_e.add(En);function Cc(){for(;En.children.length;)En.remove(En.children[0])}function um(n){let e=new Kt,t=new Se(new dn(.03,.03,n,12),Ai(16769354));t.rotation.x=Math.PI/2,t.castShadow=!0,e.add(t);for(let i=-2;i<=2;i++){let s=new Se(new dn(.032,.032,.3,12),Ai(16726843));s.rotation.x=Math.PI/2,s.position.z=i*n/5,e.add(s)}return e}var la=um(4);la.position.set(Jn,1.6,Ci);_e.add(la);var ca=um(4.5);ca.position.set(kt+.6,4,ui);_e.add(ca);[[Jn,Ci,2.05,3],[kt+.6,ui,2.3,7]].forEach(([n,e,t,i])=>{[-1,1].forEach(s=>{Ht(.09,i,.09,ai,n,i/2,e+s*t),Ht(.5,.04,.5,Kr,n,.02,e+s*t);let r=Cn(32,512,o=>{o.fillStyle="#fff",o.fillRect(0,0,32,512),o.fillStyle="#111";for(let l=0;l<512;l+=16)o.fillRect(0,l,l%64?12:28,2)}),a=new Se(new fn(.08,i),new rt({map:r}));a.position.set(n-.05,i/2,e+s*t),a.rotation.y=-Math.PI/2,_e.add(a)})});function BM(){let n=new Kt,e=new Kt;n.add(e);let t=1,i=1.067,s=Ai(2959934),r=Cn(128,16,o=>{for(let l=0;l<8;l++)o.fillStyle=l%2?"#111":"#fff",o.fillRect(l*16,0,16,16)});Ht(.04,i,.04,s,-t/2,i/2,0,e),Ht(.04,i,.04,s,t/2,i/2,0,e),Ht(.05,.04,.7,s,-t/2,.02,-.3,e),Ht(.05,.04,.7,s,t/2,.02,-.3,e);let a=new Se(new wt(t+.04,.12,.025),new kl({map:r,gradientMap:NM}));return a.position.y=i-.06,a.castShadow=!0,e.add(a),{outer:n,inner:e}}function zM(n,e,t){let i=new Kt,s=Gt(10395294,{metalness:.6,roughness:.4}),r=Gt(2503224,{roughness:.8});return Ht(.08,.05,.8,s,0,.025,0,i).rotation.y=0,[[.12,.05],[-.12,-.25]].forEach(([a,o])=>{let l=Ht(.14,.2,.08,r,a,.12,o,i);l.rotation.x=-.8}),i.rotation.y=t,i.position.set(n,0,e),En.add(i),i}function tf(n){let e=t=>(t.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),t);if(n==="shot"){let t=e(new Se(new Qt(.1,24,16),Ai(16748319)));return Ip(t),t}if(n==="discus"){let t=new Kt,i=new Se(new dn(.12,.12,.04,32),Ai(3113215));i.scale.y=1,t.add(i);let s=new Se(new Ka(.11,.012,8,32),Gt(13621468,{metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,t.add(s);let r=new Se(new dn(.045,.045,.05,20),Ai(16769354));return t.add(r),Ip(t),e(t)}if(n==="jav"){let t=new Kt,i=new Se(new dn(.013,.016,2.6,10),Gt(15527921,{metalness:.7,roughness:.3}));i.rotation.x=Math.PI/2,t.add(i);let s=new Se(new Gr(.016,.28,10),Gt(3622735,{metalness:.9,roughness:.2}));s.rotation.x=Math.PI/2,s.position.z=1.44,t.add(s);let r=new Se(new dn(.024,.024,.3,10),Ai(16726906));return r.rotation.x=Math.PI/2,r.position.z=.1,t.add(r),e(t)}if(n==="pole"){let t=new Kt,i=new Se(new dn(.022,.026,4.6,10),Ai(8146431));i.position.y=2.3,t.add(i);let s=new Se(new dn(.026,.026,.5,10),Gt(1118481));return s.position.y=4.2,t.add(s),e(t)}}function hm(n){let e=new Kt;$i(.015,.8,Gt(16777215),0,.4,0,e,6);let t=new Se(new fn(.35,.25),Gt(n,{side:qt}));return t.position.set(.18,.68,0),t.castShadow=!0,e.add(t),e}var fc=[];function fm(n,e){let t=e?e==="sand":Math.abs(n.z-Yn)<2&&n.x>bs-1,i=t?70:40,s=new xt,r=new Float32Array(i*3),a=[];for(let l=0;l<i;l++)r.set([n.x,.1,n.z],l*3),a.push(new A(ot(-1.5,1.5),ot(1.5,3.5),ot(-1.5,1.5)));s.setAttribute("position",new Zt(r,3));let o=new ms(s,new $s({color:t?14928266:6000442,size:.06,transparent:!0,opacity:1}));_e.add(o),fc.push({pts:o,vel:a,t:0})}function HM(n){for(let e=fc.length-1;e>=0;e--){let t=fc[e];t.t+=n;let i=t.pts.geometry.attributes.position;for(let s=0;s<t.vel.length;s++){let r=t.vel[s];r.y-=9.8*n,i.array[s*3]+=r.x*n,i.array[s*3+1]=Math.max(.02,i.array[s*3+1]+r.y*n),i.array[s*3+2]+=r.z*n}i.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/1.2),t.t>1.2&&(_e.remove(t.pts),t.pts.geometry.dispose(),fc.splice(e,1))}}var kM=(n,e=20)=>new Wa(n.map(([t,i])=>new re(t,i)),e);function VM(n,e){return Cn(256,192,t=>{t.fillStyle="#fafafa",t.fillRect(0,0,256,192),t.fillStyle=e,t.fillRect(0,0,256,30),t.fillStyle="#fff",t.font="bold 22px Arial",t.textAlign="center",t.fillText("ATHL\xC9TISME",128,23),t.fillStyle="#111",t.font="bold 110px Arial",t.fillText(n,128,160)})}var GM=100,WM=or(128,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=2)n.fillStyle=t%4?"rgba(255,255,255,.18)":"rgba(0,0,0,.18)",n.fillRect(0,t,e,1);for(let t=0;t<e;t+=2)n.fillStyle=t%4?"rgba(255,255,255,.1)":"rgba(0,0,0,.1)",n.fillRect(t,0,1,e)},1.2,[6,6]),Op=or(256,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<900;t++){let i=Math.random()*e;n.strokeStyle=Math.random()<.5?"rgba(255,255,255,.35)":"rgba(0,0,0,.35)",n.lineWidth=1,n.beginPath(),n.moveTo(i,0),n.bezierCurveTo(i+ot(-8,8),e*.33,i+ot(-8,8),e*.66,i+ot(-6,6),e),n.stroke()}},2.5,[3,2]);function XM(n){return Cn(64,64,e=>{let t=e.createRadialGradient(32,32,4,32,32,30);t.addColorStop(0,"#050505"),t.addColorStop(.32,"#050505"),t.addColorStop(.36,n),t.addColorStop(.85,n),t.addColorStop(1,"#1a1208"),e.fillStyle="#f4f1ec",e.fillRect(0,0,64,64),e.fillStyle=t,e.beginPath(),e.arc(32,32,30,0,7),e.fill();for(let i=0;i<40;i++){let s=i/40*Math.PI*2;e.strokeStyle="rgba(255,255,255,.15)",e.beginPath(),e.moveTo(32+Math.cos(s)*11,32+Math.sin(s)*11),e.lineTo(32+Math.cos(s)*28,32+Math.sin(s)*28),e.stroke()}})}function Pc(n){let e=n.taille/1.8,t=n.carrure,i=n.sexe==="f",s=!!n.pantalon,r=new gs({color:n.peau,roughness:.52,sheen:.35,sheenRoughness:.6,sheenColor:new Le(16767432)}),a=te=>new rt({color:te,roughness:.72,normalMap:WM.normalMap,normalScale:new re(.35,.35)}),o=a(n.maillot),l=a(n.short),c=s?a(n.pantalon):r,u=s?o:r,h=new rt({color:n.cheveux,roughness:.55,normalMap:Op.normalMap,normalScale:new re(.8,.8)}),f=new gs({color:s?1842204:16777215,roughness:.35,clearcoat:.6}),d=Gt(s?1118481:3159100,{roughness:.6}),x=new gs({color:n.maillot,roughness:.3,clearcoat:.8}),g=["#5d4037","#1e88e5","#2e7d32","#6d4c41","#00897b"][(n.nom||"").length%5],p=.9*e,m=p*.5,_=p*.5,v=.58*e,M=.62*e,P=M*.52,R=M*.48,C=new Kt,I=()=>new Ha,y=I(),S=I(),N=I(),H=I(),Y=I(),L=I(),B=I(),G=I(),J=I(),Z=I(),$=I(),ne=I(),ie=I(),xe=I(),W=I();C.add(y),y.position.y=p,y.add(S),S.add(N),N.position.y=v-.01,[[H,Y,L,1],[B,G,J,-1]].forEach(([te,ce,ue,le])=>{S.add(te),te.position.set(le*.2*t,v-.085,0),te.add(ce),ce.position.y=-P,ce.add(ue),ue.position.y=-R}),[[Z,$,ne,1],[ie,xe,W,-1]].forEach(([te,ce,ue,le])=>{y.add(te),te.position.set(le*.092*t,-.02,0),te.add(ce),ce.position.y=-m,ce.add(ue),ue.position.y=-_+.035});let ee=[y,S,N,H,Y,L,B,G,J,Z,$,ne,ie,xe,W],Me=te=>ee.indexOf(te);C.updateMatrixWorld(!0);let Ee=[],Ae=[],Oe=new A;function Fe(te,ce,ue,le,fe,Xe,ft={}){let{down:Dt=!0,sx:Qe=1,sz:de=1,blendP:D=.22,blendC:ve=.2,yOff:be=0,seg:Ve=22,tMin:ze=0}=ft,ct=kM(te.map(([Tt,mn])=>[Tt,mn*ce]),Ve);ct.scale(Qe,1,de);let ht=ct.attributes.position,Wt=ht.count,ln=new Uint16Array(Wt*4),gt=new Float32Array(Wt*4);le.getWorldPosition(Oe);for(let Tt=0;Tt<Wt;Tt++){let mn=ht.getY(Tt),Ls=Nt((Dt?-mn:mn)/ce,0,1),Co=ue&&Ls<D?.5*(1-Ls/D):0,Is=fe&&Ls>1-ve?.5*(Ls-(1-ve))/ve:0,Po=1-Co-Is;ln.set([Me(le),ue?Me(ue):0,fe?Me(fe):0,0],Tt*4),gt.set([Po,Co,Is,0],Tt*4),ht.setXYZ(Tt,ht.getX(Tt)+Oe.x,mn+Oe.y+be,ht.getZ(Tt)+Oe.z)}ct.setAttribute("skinIndex",new Br(ln,4)),ct.setAttribute("skinWeight",new ke(gt,4)),ct.computeVertexNormals(),Ee.push(ct),Ae.push(Xe)}let Te=t;Fe((i?[[.15,-.04],[.165,0],[.168,.07],[.135,.2],[.128,.29],[.15,.39],[.162,.46],[.165,.53],[.13,.58],[.06,.61],[0,.615]]:[[.14,-.04],[.155,0],[.158,.08],[.14,.2],[.145,.3],[.172,.42],[.19,.5],[.185,.56],[.14,.595],[.06,.615],[0,.62]]).map(([te,ce])=>[te*Te,ce/.6]),v,y,S,null,o,{down:!1,sz:.64,blendP:.35,seg:28}),Fe([[0,-.17],[.13,-.16],[.165,-.1],[.175,-.02],[.168,.06],[.15,.12],[0,.13]].map(([te,ce])=>[te*Te*(i?1.06:1),ce]),1,null,y,null,l,{down:!1,sz:.7,seg:28}),[[Z,$,ne],[ie,xe,W]].forEach(([te,ce,ue])=>{s||Fe([[0,-.46],[.094,-.44],[.1,-.3],[.102,-.1],[.1,0],[0,.02]].map(([le,fe])=>[le*Te,fe]),m,y,te,null,l,{seg:20}),Fe([[0,-1.04],[.055,-1.02],[.06,-.92],[.072,-.7],[.085,-.48],[.091,-.28],[.089,-.08],[.085,0],[0,.02]].map(([le,fe])=>[le*Te,fe]),m,y,te,ce,c,{seg:20}),Fe([[0,-1],[.034,-.99],[.036,-.9],[.042,-.75],[.058,-.5],[.066,-.33],[.06,-.15],[.054,-.03],[.052,.02],[0,.05]].map(([le,fe])=>[le*Te,fe]),_,te,ce,ue,c,{seg:20,blendP:.18,blendC:.1})}),[[H,Y,L],[B,G,J]].forEach(([te,ce,ue])=>{Fe([[0,-1.03],[.04,-1],[.045,-.85],[.054,-.55],[.06,-.3],[.062,-.1],[.058,0],[0,.06]].map(([le,fe])=>[le*Te,fe]),P,S,te,ce,u,{seg:18}),Fe([[0,-1.03],[.03,-1],[.032,-.85],[.042,-.55],[.047,-.25],[.045,-.05],[0,.04]].map(([le,fe])=>[le*Te,fe]),R,te,ce,ue,u,{seg:18,blendC:.08})}),Fe([[0,-.02],[.055*Te+.012,0],[.052*Te+.012,.08],[.05*Te+.012,.13],[0,.14]],1,S,N,null,r,{down:!1,seg:18,blendP:.5});let w=ro(Ee,!0),pe=new Il(w,Ae);pe.castShadow=!0,pe.frustumCulled=!1,C.add(pe),pe.bind(new Dl(ee));let q=(te,ce,ue)=>{let le=new Se(te,ce);return le.castShadow=!0,ue.add(le),le};[H,B].forEach(te=>q(new Qt(.066*Te,18,14),s?o:r,te).scale.set(1,.92,1));let j=VM(GM++,n.maillot);[1,-1].forEach(te=>{let ce=q(new fn(.17*Te,.13),new rt({map:j,roughness:.8}),S);ce.position.set(0,v*.52,te*(.138*Te*.64+.016)),te<0&&(ce.rotation.y=Math.PI)});let U=.118*Math.min(e,1.08),Re=.12+U*.95,Ue=q(new Qt(U,36,28),r,N);Ue.position.y=Re,Ue.scale.set(.88,1.06,.98);let E=q(new Qt(U*.74,28,20),r,N);E.position.set(0,Re-U*.42,U*.2),E.scale.set(i?.92:1,.82,1);let b=q(new Qt(U*.16,16,12),r,N);b.position.set(0,Re-U*.1,U*.92),b.scale.set(.75,1.15,.9),q(new Qt(U*.11,12,10),r,N).position.set(0,Re-U*.24,U*.93);let z=new gs({color:new Le(n.peau).lerp(new Le(11684940),.45),roughness:.35,clearcoat:.3}),se=q(new si(U*.05,U*.26,4,10),z,N);se.rotation.z=Math.PI/2,se.position.set(0,Re-U*.43,U*.84);let K=q(new si(U*.055,U*.22,4,10),z,N);K.rotation.z=Math.PI/2,K.position.set(0,Re-U*.52,U*.8);let oe=new gs({map:XM(g),roughness:.05,clearcoat:1,clearcoatRoughness:.02});[-1,1].forEach(te=>{let ce=q(new Qt(U*.23,16,12),r,N);ce.position.set(te*U*.88,Re-U*.05,-U*.02),ce.scale.set(.4,1,.7);let ue=q(new Qt(U*.17,24,18),oe,N);ue.position.set(te*U*.33,Re+U*.08,U*.74),ue.rotation.y=te*.12;let le=q(new Qt(U*.185,20,10,0,Math.PI*2,0,Math.PI*.42),r,N);le.position.copy(ue.position),le.rotation.x=.25;let fe=q(new si(U*.04,U*.25,4,8),h,N);fe.rotation.z=Math.PI/2+te*.12,fe.position.set(te*U*.34,Re+U*.36,U*.84),q(new Qt(U*.3,16,12),r,N).position.set(te*U*.42,Re-U*.18,U*.55)});let Pe=(te=1.06,ce=.55)=>{let ue=q(new Qt(U*te,40,24,0,Math.PI*2,0,Math.PI*ce),h,N);return ue.position.y=Re+U*.04,ue.rotation.x=-.3,ue.scale.set(.93,1.05,1.04),ue};switch(n.coupe){case"court":{Pe(1.08,.5);let te=q(new Qt(U*.5,16,12),h,N);te.position.set(U*.12,Re+U*.8,U*.5),te.scale.set(1.3,.45,.8);break}case"rase":Pe(1.025,.47);break;case"queue":{Pe(1.09,.56);let te=q(new si(U*.22,U*1.5,8,14),h,N);te.position.set(0,Re-U*.45,-U*1.12),te.rotation.x=.45,q(new Ka(U*.2,U*.06,8,16),Gt(16727423,{roughness:.4}),N).position.set(0,Re+U*.25,-U*1);break}case"chignon":{Pe(1.09,.56),q(new Qt(U*.48,22,16),h,N).position.set(0,Re+U*.8,-U*.58);break}case"tresse":{Pe(1.09,.56);for(let te=0;te<7;te++){let ce=q(new Qt(U*.2,14,10),h,N);ce.position.set(Math.sin(te*1.6)*U*.04,Re-U*(.15+te*.33),-U*(1-te*.03)),ce.scale.set(1,1.15,1)}break}case"herisse":{Pe(1.05,.5);for(let te=0;te<14;te++){let ce=q(new Gr(U*.16,U*.6,8),h,N),ue=te/14*Math.PI*2;ce.position.set(Math.cos(ue)*U*.42,Re+U*.93,Math.sin(ue)*U*.42-U*.12),ce.rotation.set(Math.sin(ue)*.6,0,-Math.cos(ue)*.6)}break}case"afro":{let te=new Ja(U*1.38,4),ce=te.attributes.position;for(let ue=0;ue<ce.count;ue++){let le=new A().fromBufferAttribute(ce,ue);le.multiplyScalar(1+Math.sin(le.x*120)*Math.cos(le.y*110)*Math.sin(le.z*115)*.045),ce.setXYZ(ue,le.x,le.y,le.z)}te.computeVertexNormals(),q(te,new rt({color:n.cheveux,roughness:.95}),N).position.set(0,Re+U*.38,-U*.2);break}case"carre":{Pe(1.1,.62),q(new dn(U*1.06,U*1.12,U*1.15,36,1,!0,Math.PI*.72,Math.PI*1.56),new rt({color:n.cheveux,roughness:.55,side:qt,normalMap:Op.normalMap}),N).position.set(0,Re-U*.12,0);break}case"chauve":{let te=q(new si(U*.07,U*.6,4,10),h,N);te.rotation.z=Math.PI/2,te.position.set(0,Re-U*.3,U*.88),[-1,1].forEach(ce=>{let ue=q(new Qt(U*.32,14,10),h,N);ue.position.set(ce*U*.8,Re+U*.06,-U*.25),ue.scale.set(.6,1,1)});break}}[[L,1],[J,-1]].forEach(([te,ce])=>{let ue=q(new wt(.065,.075,.028,2,2,2),r,te);ue.position.y=-.04,ue.geometry.translate(0,0,0);for(let fe=0;fe<4;fe++){let Xe=q(new si(.0095,.035,4,8),r,te);Xe.position.set((fe-1.5)*.016,-.088,.008),Xe.rotation.x=-.5}let le=q(new si(.011,.03,4,8),r,te);le.position.set(-ce*.036,-.04,.018),le.rotation.z=ce*.7}),[ne,W].forEach(te=>{if(!s){let le=q(new dn(.045*Te,.043*Te,.1,16),Gt(16777215,{roughness:.85}),te);le.position.y=.045}let ce=q(new si(.05,.17,8,16),f,te);if(ce.rotation.x=Math.PI/2,ce.position.set(0,-.005,.065),ce.scale.set(1,1,.72),q(new wt(.1,.024,.29,2,1,4),d,te).position.set(0,-.04,.065),!s){let le=q(new wt(.104,.022,.12),x,te);le.position.set(0,.008,.06),le.rotation.z=.5}});let he=(te,ce)=>{let ue=new Bt;return ue.position.y=ce,te.add(ue),ue},Ce=new Bt;Ce.position.y=Re+U*1.1,N.add(Ce);let Be=new Bt;Be.position.y=v,S.add(Be);let $e=new Bt;$e.position.set(0,v*.5,-.15*Te*.64-.02),S.add($e);let ae=[Ue,Ce,Be,$e,L,J,ne,W,$,xe,Y,G,y,Z,ie,he($,-_/2),he(xe,-_/2),he(Z,-m/2),he(ie,-m/2),he(Y,-R/2),he(G,-R/2),he(H,-P/2),he(B,-P/2),he(S,v*.3),he(S,v*.7)];return C.userData={body:y,torso:S,head:N,hipL:Z,hipR:ie,kneeL:$,kneeR:xe,shL:H,shR:B,elL:Y,elR:G,handL:L,handR:J,leg:p,torsoL:v,hs:e,pts:ae},C}function qM(){[[Ye/2+3,-2.5,-2.3],[Ye/2+4.2,-3.2,-2],[co+1.5,Yn+2.6,-2.4],[at.x+28,at.z+11,-2.6],[Jn+3,Ci-5,0],[kt+5,ui+4.5,-2.6],[Ji+60,Ki+20,-2.2]].forEach(([n,e,t],i)=>{let s=Pc({taille:1.75,carrure:1.05,peau:["#f1c27d","#c68642","#8d5524"][i%3],cheveux:["#3e2723","#212121","#bdbdbd"][i%3],coupe:["court","rase","chauve"][i%3],maillot:"#1a2a52",short:"#30343a",pantalon:"#30343a",sexe:"h"});s.userData.official=!0,Ps(s,n,0,e,t),It(s,"idle"),_e.add(s),lm.push(s)})}qM();var dm=new kr(We),pm=dm.fromScene(new Zl,.04).texture;_e.environment=pm;var ys={top:{value:new Le},hor:{value:new Le},bot:{value:new Le},sunCol:{value:new Le},sunDir:{value:li},night:{value:0}},Eo=new Se(new Qt(3e3,32,16),new Ct({side:$t,depthWrite:!1,fog:!1,uniforms:ys,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,bot,sunCol,sunDir;uniform float night;varying vec3 vP;void main(){float h=vP.y;vec3 c=h>0.?mix(hor,top,pow(min(1.,h*1.5),.6)):mix(hor,bot,min(1.,-h*5.));float s=dot(vP,normalize(sunDir));float disc=smoothstep(.9985-night*.0008,.9992-night*.0008,s);c+=sunCol*(disc*(night>.5?1.2:14.)+pow(max(0.,s),48.)*(night>.5?.08:.45));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Eo.renderOrder=-1;_e.add(Eo);var To=new Yr;To.scale.setScalar(4500);_e.add(To);var oi=To.material.uniforms;oi.turbidity.value=3.2;oi.rayleigh.value=1.25;oi.mieCoefficient.value=.004;oi.mieDirectionalG.value=.86;var rc=null,Lc=new Kt;_e.add(Lc);var YM=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");for(let i=0;i<42;i++){let s=ot(50,206),r=ot(95,170),a=ot(22,58),o=e.createRadialGradient(s,r,0,s,r,a),l=r>145?.9:1;o.addColorStop(0,`rgba(${255*l|0},${255*l|0},${255*l+8|0},.8)`),o.addColorStop(.6,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=o,e.beginPath(),e.arc(s,r,a,0,7),e.fill()}let t=new Yi(n);return t.colorSpace=Rt,t})(),mm=new za({map:YM,color:16777215,fog:!1,transparent:!0,depthWrite:!1,opacity:.95});for(let n=0;n<34;n++){let e=new Ll(mm),t=ot(0,Math.PI*2),i=ot(900,1900);e.position.set(Math.cos(t)*i,ot(320,620),-lt+Math.sin(t)*i);let s=ot(260,520);e.scale.set(s,s*.55,1),Lc.add(e)}var gm={value:0},xm=new fn(2.4,1.5,12,4);xm.translate(1.2,0,0);var Bp=[16729943,16753922,16765738,3069299,2003199,10837738];(function(){let n=ut+17+15.299999999999999+3.5+13.6,e=.9+18*.48+3.2+16*.56,t=0;for(let i=0;i<400;i+=13){let s=Pt(i),r=s.x+s.nx*(n+.5),a=s.z+s.nz*(n+.5);$i(.08,6,Ai(16777215),r,e+5.5,a,_e,6);let o=Ai(Bp[t++%Bp.length],{side:qt});o.onBeforeCompile=c=>{c.uniforms.uT=gm,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float w=position.x/2.4;transformed.z+=sin(uT*5.+position.x*2.6+float(`+t+"))*.35*w;transformed.y+=sin(uT*3.+position.x*2.)*.08*w;")};let l=new Se(xm,o);l.position.set(r,e+7.7,a),l.rotation.y=Math.atan2(s.tx,s.tz)+Math.PI/2,_e.add(l)}})();var dc=[];function zp(n,e,t,i,s,r,a,o,l){let c=new xt,u=new Float32Array(i*3),h=new Float32Array(i*3),f=[],d=new Le;for(let g=0;g<i;g++){u.set([n,e,t],g*3);let p=new A().randomDirection().multiplyScalar(s*ot(.4,1));f.push(p),d.setHex(r[g%r.length]),h.set([d.r,d.g,d.b],g*3)}c.setAttribute("position",new Zt(u,3)),c.setAttribute("color",new Zt(h,3));let x=new ms(c,new $s({size:o,vertexColors:!0,transparent:!0,depthWrite:!1,blending:l?Wi:us}));_e.add(x),dc.push({pts:x,vel:f,t:0,life:a,g:l?2:5})}function $M(){let n=mt.l,e=[16729943,16753922,16765738,3069299,2003199,10837738,16777215];for(let t=0;t<4;t++)zp(n.x+ot(-8,8),n.y+12,n.z+ot(-8,8),300,7,e,5,.18,!1);if(Lt!=="jour")for(let t=0;t<7;t++)setTimeout(()=>{Ze.thud(),zp(n.x+ot(-60,60),ot(45,80),n.z+ot(-90,-30),400,22,[e[t%e.length],16777215],2.4,1.2,!0)},t*450)}function ZM(n){for(let e=dc.length-1;e>=0;e--){let t=dc[e];t.t+=n;let i=t.pts.geometry.attributes.position;for(let s=0;s<t.vel.length;s++){let r=t.vel[s];r.y-=t.g*n,r.multiplyScalar(1-n*.9),i.array[s*3]+=r.x*n+Math.sin(Es*4+s)*n*.3,i.array[s*3+1]+=r.y*n,i.array[s*3+2]+=r.z*n}i.needsUpdate=!0,t.pts.material.opacity=Math.max(0,1-t.t/t.life),t.t>t.life&&(_e.remove(t.pts),t.pts.geometry.dispose(),dc.splice(e,1))}}var Oh={},na=new ps;na.add(new to(16777215,8952268,1.6));var vm=new no(16777215,2.4);vm.position.set(2,3,4);na.add(vm);var nf=new hn(24,280/220,.1,50);nf.position.set(.45,1.15,4.4);nf.lookAt(0,1.02,0);var qh=new rn(280,220,{samples:4});qh.texture.colorSpace=Rt;function JM(n){if(Oh[n.nom])return Oh[n.nom];let e=Pc(n);It(e,"idle"),e.rotation.y=-.35,e.traverse(o=>{o.userData.isOut&&(o.visible=!0)}),na.add(e),na.background=null;let t=We.toneMapping;We.toneMapping=vi,We.setRenderTarget(qh),We.setClearColor(0,0),We.clear(),We.render(na,nf);let i=new Uint8Array(280*220*4);We.readRenderTargetPixels(qh,0,0,280,220,i),We.setRenderTarget(null),We.toneMapping=t,na.remove(e);let s=document.createElement("canvas");s.width=280,s.height=220;let r=s.getContext("2d"),a=r.createImageData(280,220);for(let o=0;o<220;o++)a.data.set(i.subarray((219-o)*280*4,(220-o)*280*4),o*280*4);return r.putImageData(a,0,0),Oh[n.nom]=s,s}function _m(){let n=fa[Lt],e=Lt==="nuit";if(li.setFromSphericalCoords(1,Ch.degToRad(90-n.el),Ch.degToRad(n.az)),e&&li.set(.35,.55,-.75).normalize(),ys.top.value.setHex(n.top),ys.hor.value.setHex(n.hor),ys.bot.value.setHex(n.bot),ys.sunCol.value.setHex(n.sky),ys.night.value=e?1:0,Xh.visible=e,_e.background=null,Eo.visible=!0,To.visible=!1,e)_e.environment=pm;else{oi.sunPosition.value.copy(li),Lt==="soir"?(oi.turbidity.value=6,oi.rayleigh.value=2.2):(oi.turbidity.value=3.2,oi.rayleigh.value=1.25);let t=new ps,i=new Yr;i.scale.setScalar(1e3),Object.keys(oi).forEach(s=>{let r=oi[s].value;i.material.uniforms[s].value=r&&r.clone?r.clone():r}),t.add(i),rc&&rc.dispose(),rc=dm.fromScene(t,.02),_e.environment=rc.texture}mm.color.setHex(e?1712704:Lt==="soir"?16763056:16777215),Lc.visible=!e,_e.environmentIntensity=e?.25:Lt==="soir"?.7:.85,We.toneMappingExposure=n.exp,e&&li.set(-.25,1,.35).normalize(),Jt.intensity=n.sun,Jt.color.setHex(n.sunC),cc.intensity=n.hemi,cc.color.setHex(e?8952268:15267071),cc.groundColor.setHex(e?1712704:9083514),_e.fog.color.setHex(n.fog),_e.fog.near=e?160:260,_e.fog.far=e?750:1300,ar.forEach(t=>t.material.emissiveIntensity=n.flood*2.6),Ss&&_e.traverse(t=>{t.material&&t.material.emissiveMap===Ss&&(t.material.emissiveIntensity=e?.85:.6)}),_c.strength=n.bloom,vo.material.uniforms.uAmt.value=e?1:Lt==="soir"?.5:0,vo.visible=Lt!=="jour",e?ys.sunDir.value=new A(.35,.55,-.75).normalize():ys.sunDir.value=li,window.__fx&&__fx.amb()}function ym(){let n=pi[Kn];We.setPixelRatio(Math.min(devicePixelRatio,n.pr)),fi.setPixelRatio(Math.min(devicePixelRatio,n.pr)),fi.setSize(innerWidth,innerHeight),Jt.castShadow=n.sh>0,n.sh&&(Jt.shadow.mapSize.set(n.sh,n.sh),Jt.shadow.map&&(Jt.shadow.map.dispose(),Jt.shadow.map=null)),We.shadowMap.needsUpdate=!0,Ti.count=Math.floor(Ti.userData.max*n.crowd),Ei.visible=!!n.chairs,om.forEach(e=>e.visible=n.outline),_e.traverse(e=>{e.material&&(e.material.needsUpdate=!0)}),window.__fx&&__fx.qual()}_m();ym();function jM(n){pi[n]&&(Kn=n,_t("athhd_q",n),ym())}function KM(n){fa[n]&&(Lt=n,_t("athhd_amb",n),_m())}(function(){let n=Q("#qual"),e=Q("#amb");!n||!e||(Object.entries(pi).forEach(([t,i])=>n.insertAdjacentHTML("beforeend",`<option value="${t}">${i.label}</option>`)),Object.entries(fa).forEach(([t,i])=>e.insertAdjacentHTML("beforeend",`<option value="${t}">${i.label}</option>`)),n.value=Kn,e.value=Lt,n.onchange=()=>jM(n.value),e.onchange=()=>KM(e.value))})();var QM=Ze.cheer,eb=Ze.clap,B1=Ze.sand,tb=Ze.fanfare;Ze.fanfare=()=>{tb(),$M()};Ze.cheer=(n=2.6,e=.4)=>{QM(n,e),As.cheer=Math.max(As.cheer,Math.min(1,e*2.2))};Ze.clap=(n=3,e=45,t=.28)=>{eb(n,e,t),As.cheer=Math.max(As.cheer,Math.min(1,t*2.5))};var Es=0,nb=0,Bh=0,wi=new A,Qs=new A;function ib(n){Es+=n,As.cheer=Math.max(0,As.cheer-n*.25);let e=uo.userData.sh;e&&(e.uniforms.uTime.value=Es,e.uniforms.uCheer.value=Math.max(As.base,As.cheer)),vo.material.uniforms.uTime.value=Es,Bh=(Bh+n*.025)%1,Ss.offset.x=Bh,HM(n),ZM(n),gm.value=Es,Tn.getWorldPosition(wi),Eo.position.copy(wi),Lc.rotation.y+=n*.004,rb(n),lm.forEach(s=>It(s,"idle")),wi.copy(mt.l),Jt.target.position.copy(wi),Jt.position.copy(wi).addScaledVector(li,180),(Lt==="nuit"||li.y<.12)&&Jt.position.copy(wi).add(Qs.copy(li).setY(Math.max(.35,li.y)).normalize().multiplyScalar(180)),OM(Ie==="event"&&He&&He.kind==="run"?(De.main||"0,00 s").replace(" s",""):Ie==="menu"?"GO !":"--,--");let t=We.xr.isPresenting,i=pi[Kn];if(i.screen&&!t&&++nb%3===0){Qs.copy(mt.l).sub(mt.p).setY(0),Qs.lengthSq()<1&&Qs.set(1,0,0),Qs.normalize();let s=Math.sin(Es*.15)*.6+2.3;Qs.applyAxisAngle(new A(0,1,0),s),hc.position.copy(mt.l).addScaledVector(Qs,9).setY(mt.l.y+1.6),hc.lookAt(mt.l),We.setRenderTarget(uc),We.render(_e,hc),We.setRenderTarget(null)}window.__fx&&__fx.frame(n,t),t||!i.bloom?We.render(_e,Tn):fi.render()}var Zi=document.getElementById("speed"),Si=Zi?Zi.getContext("2d"):null,zh=!1,sb=Array.from({length:46},()=>({a:Math.random()*Math.PI*2,r:Math.random(),l:Math.random()}));function rb(n){if(!Si)return;let e=Ie==="event"&&He&&F&&!We.xr.isPresenting?F.v:0,t=Nt((e-8.3)/3,0,1);if(t<=0){zh&&(Si.clearRect(0,0,Zi.width,Zi.height),zh=!1);return}Zi.width!==innerWidth&&(Zi.width=innerWidth,Zi.height=innerHeight),zh=!0;let i=Zi.width,s=Zi.height,r=i/2,a=s*.45,o=Math.hypot(i,s)/2;Si.clearRect(0,0,i,s),Si.strokeStyle=`rgba(255,255,255,${.35*t})`,Si.lineCap="round",sb.forEach(l=>{l.r+=n*(2+3*t),l.r>1&&(l.r=.55+Math.random()*.1,l.a=Math.random()*Math.PI*2,l.l=Math.random());let c=o*l.r,u=c+o*(.08+.12*l.l)*t;Si.lineWidth=1.5+3*l.l,Si.beginPath(),Si.moveTo(r+Math.cos(l.a)*c,a+Math.sin(l.a)*c),Si.lineTo(r+Math.cos(l.a)*u,a+Math.sin(l.a)*u),Si.stroke()})}var St={baseEnv:null,probeDirty:!0,probeN:0,stats:{}};(function(){let e=new Set([cm,...ar,Ti,Ei,Eo,To,la,ca]),t=Wn.prototype.onBeforeCompile,i=_e.children.filter(f=>f.isMesh&&!f.isInstancedMesh&&!f.isSkinnedMesh&&f.children.length===0&&!e.has(f)&&f.visible&&f.material&&!Array.isArray(f.material)&&f.material.isMeshStandardMaterial&&f.material.onBeforeCompile===t),s=f=>f?f.uuid:"",r=f=>[f.type,f.color.getHex(),f.emissive.getHex(),f.emissiveIntensity,f.roughness,f.metalness,s(f.map),s(f.normalMap),s(f.roughnessMap),s(f.emissiveMap),f.transparent,f.opacity,f.side,f.polygonOffset,f.polygonOffsetFactor].join("|"),a={},o={};i.forEach(f=>{let d=r(f.material);a[d]=a[d]||f.material;let x=f.geometry,p=(x.type!=="BufferGeometry"&&x.parameters?x.type+JSON.stringify(x.parameters):"U"+x.uuid)+"#"+d+"#"+f.castShadow+f.receiveShadow;(o[p]=o[p]||[]).push(f)});let l=0,c=0,u=0,h={};Object.values(o).forEach(f=>{let d=f[0],x=r(d.material);if(f.length>=3){let g=new Ys(d.geometry,a[x],f.length);f.forEach((p,m)=>{p.updateMatrix(),g.setMatrixAt(m,p.matrix),_e.remove(p),m&&p.geometry.dispose()}),g.castShadow=d.castShadow,g.receiveShadow=d.receiveShadow,g.computeBoundingSphere(),_e.add(g),l+=f.length,c++}else f.forEach(g=>{let p=x+"#"+g.castShadow+g.receiveShadow;(h[p]=h[p]||[]).push(g)})}),Object.values(h).forEach(f=>{if(f.length<2)return;let d=f.map(p=>{p.updateMatrix();let m=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();m.applyMatrix4(p.matrix);let _=m.attributes.position.count;return m.attributes.uv||m.setAttribute("uv",new ke(new Float32Array(_*2),2)),m.attributes.normal||m.computeVertexNormals(),Object.keys(m.attributes).forEach(v=>{["position","normal","uv"].includes(v)||m.deleteAttribute(v)}),m.morphAttributes={},m}),x=ro(d);if(!x)return;let g=new Se(x,f[0].material);g.castShadow=f[0].castShadow,g.receiveShadow=f[0].receiveShadow,_e.add(g),f.forEach(p=>{_e.remove(p),p.geometry.dispose()}),u+=f.length}),St.stats={candidats:i.length,instancies:l,groupes:c,fusionnes:u}})();Ti.layers.set(3);Ei.layers.set(3);Tn.layers.enable(3);hc.layers.enable(3);var Ic={uT:{value:0},uI:{value:0},uCol:{value:new Le(16773848)}},mo=(function(){let n=new Gr(1,1,28,8,!0);n.translate(0,-.5,0);let e=new Ct({uniforms:Ic,transparent:!0,depthWrite:!1,blending:Wi,side:qt,fog:!1,vertexShader:`attribute float aK;varying float vT;varying float vF;varying vec3 vW;varying float vK;
   void main(){vT=-position.y;vK=aK;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;
    vec3 n=normalize(mat3(modelMatrix*instanceMatrix)*normal);vec3 v=normalize(cameraPosition-w.xyz);vF=abs(dot(n,v));
    gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform float uT,uI;uniform vec3 uCol;varying float vT;varying float vF;varying vec3 vW;varying float vK;
   float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
   float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
   void main(){float t=clamp(vT,0.,1.);float fall=pow(max(1.-t,0.),1.6)*smoothstep(0.,.04,t);float edge=pow(clamp(vF,0.,1.),2.2);
    float dust=.55+.45*n3(vW*.35+vec3(0.,-uT*.6,uT*.25))*n3(vW*.9-vec3(uT*.3,0.,0.));
    float a=clamp(uI*vK*fall*edge*dust*.28,0.,1.);gl_FragColor=vec4(uCol*a,a);}`}),t=[];ar.forEach(l=>{let c=l.geometry.parameters.width>5,u=l.position.clone(),h;if(c)h=new A(u.x*.35,0,-lt+(u.z+lt)*.2);else{h=u.clone();let f=new A(-u.x*.15,0,-lt-u.z).normalize();h.addScaledVector(f,34),h.y=0}t.push([u,h,c?16:6.5,c?1:.55])});let i=new Ys(n,e,t.length),s=new Float32Array(t.length),r=new st,a=new Gn,o=new A(0,-1,0);return t.forEach(([l,c,u,h],f)=>{let d=c.clone().sub(l),x=d.length();a.setFromUnitVectors(o,d.normalize()),r.compose(l,a,new A(u,x,u)),i.setMatrixAt(f,r),s[f]=h}),n.setAttribute("aK",new qi(s,1)),i.frustumCulled=!1,i.renderOrder=5,_e.add(i),i})(),_o={uT:{value:0},uI:{value:0},uC:{value:new A}},go=(function(){let e=new Float32Array(2700);for(let s=0;s<900*3;s++)e[s]=Math.random()*40-20;let t=new xt;t.setAttribute("position",new Zt(e,3));let i=new ms(t,new Ct({uniforms:_o,transparent:!0,depthWrite:!1,blending:Wi,fog:!1,vertexShader:`uniform float uT;uniform vec3 uC;varying float vA;void main(){vec3 p=position;p.y+=uT*.25;p.x+=sin(uT*.3+position.z)*.6;p=mod(p-uC+20.,40.)-20.+uC;p.y=mod(p.y,14.);
   vec4 mv=viewMatrix*vec4(p,1.);vA=smoothstep(30.,6.,-mv.z)*(.5+.5*sin(uT*2.+position.x*9.));gl_PointSize=clamp(90./max(.5,-mv.z),1.,6.);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uI;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d)*vA*uI;gl_FragColor=vec4(vec3(1.,.95,.85)*a,a);}"}));return i.frustumCulled=!1,_e.add(i),i})(),ra=new Na(128,{type:wn,generateMipmaps:!0,minFilter:qs}),Yh=new Ua(.5,5e3,ra);_e.add(Yh);function ab(){let n=pi[Kn];if(!n.probe||!St.baseEnv)return;let e=n.probe>0&&n.probe<40?256:128;ra.width!==e&&ra.setSize(e,e),Yh.position.set(mt.l.x,2.4,mt.l.z);let t=mo.visible,i=go.visible;mo.visible=go.visible=!1,_e.environment=St.baseEnv,Yh.update(We,_e),_e.environment=ra.texture,mo.visible=t,go.visible=i,St.probeDirty=!1,St.captured=!0}var lo=5,hi=new vs({uniforms:{tDiffuse:{value:null},uSrc:{value:Array.from({length:lo},()=>new A)},uCol:{value:Array.from({length:lo},()=>new Le)},uThr:{value:5},uDens:{value:.9},uDecay:{value:.965},uWeight:{value:.5},uExpo:{value:.07},uFlare:{value:1},uAsp:{value:1},uN:{value:48}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform vec3 uSrc[${lo}];uniform vec3 uCol[${lo}];uniform float uThr,uDens,uDecay,uWeight,uExpo,uFlare,uAsp;uniform int uN;varying vec2 vUv;
  float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
  vec3 bright(vec2 p){vec3 s=texture2D(tDiffuse,clamp(p,.001,.999)).rgb;float l=lum(s);return s*max(0.,l-uThr)/(l+.0001);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec3 add=vec3(0.);
   for(int i=0;i<${lo};i++){vec3 S=uSrc[i];if(S.z<=0.)continue;vec2 sp=S.xy;
    // visibilit\xE9 de la source (cach\xE9e par le toit, un athl\xE8te\u2026 ?)
    float vis=0.;for(int k=0;k<5;k++){vec2 o=vec2(float(k/2)-.5,float(k%2)-.5)*.004;if(k==4)o=vec2(0.);vis+=step(uThr,lum(texture2D(tDiffuse,clamp(sp+o,.001,.999)).rgb));}vis/=5.;
    // rayons : on remonte vers la source en accumulant la lumi\xE8re vive
    vec2 d=(vUv-sp)*uDens/float(uN);vec2 p=vUv;float il=1.;vec3 acc=vec3(0.);
    for(int k=0;k<96;k++){if(k>=uN)break;p-=d;acc+=bright(p)*il*uWeight;il*=uDecay;}
    float fade=1.-smoothstep(.0,1.1,length((vUv-sp)*vec2(uAsp,1.)));
    add+=acc*uExpo*S.z*uCol[i]*(.35+.65*fade);
    // reflets d'objectif : fant\xF4mes color\xE9s sur l'axe source \u2192 centre, halo, tra\xEEn\xE9e horizontale
    if(uFlare>0.&&vis>0.){vec2 ax=vec2(.5)-sp;
     for(int g=0;g<6;g++){float fk=float(g);float t=.35+fk*.33;if(g==5)t=2.1;float r=.025+mod(fk*.037,.09);vec2 gp=sp+ax*t;float dd=length((vUv-gp)*vec2(uAsp,1.));
      vec3 tint=vec3(.55+.45*sin(fk*1.9),.55+.45*sin(fk*1.9+2.1),.55+.45*sin(fk*1.9+4.2));
      add+=tint*(smoothstep(r,r*.55,dd)*.5+smoothstep(r*1.05,r*.95,dd)*smoothstep(r*.8,r*.95,dd))*.06*vis*S.z*uFlare;}
     float dc=length((vUv-sp)*vec2(uAsp,1.));
     add+=uCol[i]*(exp(-dc*9.)*.45+smoothstep(.36,.34,dc)*smoothstep(.31,.34,dc)*.025)*vis*S.z*uFlare;
     add+=uCol[i]*vec3(.7,.85,1.)*exp(-abs(vUv.y-sp.y)*220.)*exp(-abs(vUv.x-sp.x)*uAsp*4.)*.6*vis*S.z*uFlare;}
   }
   gl_FragColor=vec4(c+add,1.);}`});fi.insertPass(hi,1);var ob={jour:{temp:.06,tint:0,lift:[.004,.006,.016],gamma:[1,1,1.01],gain:[1.03,1.015,.99],sat:1.05,vib:.3,con:.2,sS:[0,.02,.05],sH:[.03,.02,0],sA:.5,vig:.24},soir:{temp:.32,tint:.04,lift:[.02,.008,.03],gamma:[1.02,1,.97],gain:[1.07,.98,.9],sat:1.1,vib:.25,con:.24,sS:[.02,0,.07],sH:[.1,.045,0],sA:1,vig:.34},nuit:{temp:-.22,tint:0,lift:[0,.012,.03],gamma:[1,1,1.02],gain:[1.02,1.02,1.04],sat:.96,vib:.2,con:.26,sS:[0,.02,.08],sH:[.06,.045,.02],sA:.8,vig:.4}},Mc=new vs({uniforms:{tDiffuse:{value:null},uTemp:{value:0},uTint:{value:0},uLift:{value:new A},uGamma:{value:new A(1,1,1)},uGain:{value:new A(1,1,1)},uSat:{value:1},uVib:{value:0},uCon:{value:0},uSS:{value:new A},uSH:{value:new A},uSA:{value:0},uVig:{value:.2},uGrain:{value:0},uCA:{value:0},uTime:{value:0}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float uTemp,uTint,uSat,uVib,uCon,uSA,uVig,uGrain,uCA,uTime;uniform vec3 uLift,uGamma,uGain,uSS,uSH;varying vec2 vUv;
  void main(){vec2 dv=vUv-.5;float r2=dot(dv,dv);vec3 c;
   if(uCA>0.){c.r=texture2D(tDiffuse,vUv-dv*uCA*r2*4.).r;c.g=texture2D(tDiffuse,vUv).g;c.b=texture2D(tDiffuse,vUv+dv*uCA*r2*4.).b;}else c=texture2D(tDiffuse,vUv).rgb;
   c*=vec3(1.+uTemp*.1+uTint*.02,1.-uTint*.04,1.-uTemp*.1+uTint*.02);
   c=pow(max(vec3(0.),c*uGain+uLift*(1.-c)),1./uGamma);
   c=mix(c,c*c*(3.-2.*c),uCon);
   float l=dot(c,vec3(.2126,.7152,.0722));
   c+=(uSS*(1.-smoothstep(0.,.5,l))+uSH*smoothstep(.5,1.,l))*uSA;
   l=dot(c,vec3(.2126,.7152,.0722));float mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b));
   c=mix(vec3(l),c,uSat*(1.+uVib*(1.-clamp((mx-mn)*2.,0.,1.))));
   c*=1.-uVig*smoothstep(.08,.5,r2*1.4);
   float n=fract(sin(dot(vUv*vec2(12.9898,78.233)+fract(uTime*7.31),vec2(1.,1.7)))*43758.5453);c+=(n-.5)*uGrain*.03;
   gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});fi.removePass(rm);fi.addPass(Mc);var lb=ar.filter(n=>n.geometry.parameters.width>5);St.amb=function(){let n=fa[Lt],e=ob[Lt],t=Mc.uniforms,i=pi[Kn];St.baseEnv=_e.environment,St.probeDirty=!0,i.probe&&St.captured&&(_e.environment=ra.texture),t.uTemp.value=e.temp,t.uTint.value=e.tint,t.uLift.value.fromArray(e.lift),t.uGamma.value.fromArray(e.gamma),t.uGain.value.fromArray(e.gain),t.uSat.value=e.sat,t.uVib.value=e.vib,t.uCon.value=e.con,t.uSS.value.fromArray(e.sS),t.uSH.value.fromArray(e.sH),t.uSA.value=e.sA,t.uVig.value=e.vig,ar.forEach(s=>s.material.emissiveIntensity=n.flood*(s.geometry.parameters.width>5?11:8)),Ic.uI.value=Lt==="nuit"?1:Lt==="soir"?.35:0,_o.uI.value=Lt==="nuit"?.55:Lt==="soir"?.3:0,hi.uniforms.uThr.value=Lt==="nuit"?6:5.5,_c.threshold=Lt==="nuit"?.95:1.4,_c.radius=.55,St.qualVis()};St.qualVis=function(){let n=pi[Kn];mo.visible=!!n.cones&&Ic.uI.value>0,go.visible=!!n.cones&&_o.uI.value>0,hi.enabled=!!n.god,hi.uniforms.uN.value=n.god||48,hi.uniforms.uFlare.value=n.flare?1:0,Mc.uniforms.uGrain.value=n.grain?.55:0,Mc.uniforms.uCA.value=n.grain?.005:0,n.probe||(_e.environment=St.baseEnv)};St.qual=function(){St.probeDirty=!0,St.qualVis()};var Ms=new A,Hp=new A;function kp(n,e,t,i){let s=hi.uniforms.uSrc.value[n];if(Tn.getWorldDirection(Hp),Ms.copy(e).sub(wi),t<=0||Ms.dot(Hp)<=0){s.z=0;return}Ms.copy(e).project(Tn);let r=Math.max(Math.abs(Ms.x),Math.abs(Ms.y));s.set(Ms.x*.5+.5,Ms.y*.5+.5,t*(1-pn((r-1)/.6))),hi.uniforms.uCol.value[n].setHex(i)}St.frame=function(n,e){let t=pi[Kn];if(Ic.uT.value=Es,_o.uT.value=Es,Tn.getWorldPosition(wi),_o.uC.value.copy(wi),t.probe&&(St.probeN++,(St.probeDirty&&St.probeN>2||t.probe>0&&St.probeN%t.probe===0)&&ab()),e||!hi.enabled)return;hi.uniforms.uAsp.value=innerWidth/innerHeight;let i=fa[Lt];kp(0,Ms.copy(wi).addScaledVector(li,2e3).clone(),Lt==="nuit"?0:Lt==="soir"?1.25:1,Lt==="soir"?16756848:16774364);for(let s=0;s<4;s++){let r=lb[s];if(!r){hi.uniforms.uSrc.value[s+1].z=0;continue}kp(s+1,r.position,i.flood>.6?.8:i.flood*.5,16773334)}};St.cone=mo;St.dust=go;St.god=hi;St.probe=ra;window.__fx=St;St.amb();St.qual();function $h(n,e=0,t=0){let i=Math.sin(e),s=0,r=0,a=.05,o=.05,l=0,c=0,u=-.3,h=-.3,f=0,d=0,x=.12,g=-.12,p=0;switch(n){case"idle":{f=Math.sin(oa()*1.7)*.03,u=h=-.25;break}case"run":case"carry":case"jrun":{let m=.3+.6*t;s=-m*i,r=m*i,a=.2+.2*t+1.25*t*Math.max(0,Math.sin(e+.8)),o=.2+.2*t+1.25*t*Math.max(0,-Math.sin(e+.8)),l=m*.9*i,c=-m*.9*i,u=h=-1.35,f=.06+.24*t,d=-.04*t+Math.abs(Math.cos(e))*.05*t,n==="carry"&&(l=-.9,c=-.6,u=h=-1.1),n==="jrun"&&(c=-2.7,h=.5,g=-.25);break}case"set":f=1.2,s=-1.5,a=2,r=-.55,o=1.25,l=c=-1.2,u=h=0,d=-.48,p=-.4;break;case"air":s=-1.35,r=-1.15,a=.35,o=.5,l=c=-2.5,u=h=-.2,f=.25;break;case"hop":s=-.9,r=.5,a=.3,o=1.2,l=.7,c=-.9,f=.15;break;case"hurdle":s=-1.5,a=.05,r=.5,o=1.7,g=-.5,l=.5,c=-1.3,f=.5;break;case"windup":f=-.12,c=.7,h=-.2,l=-1.4,u=-.2,s=-.35,r=.3,a=.4,o=.2;break;case"throw":f=.35,c=-2.7,h=-.1,l=.5,s=.25,r=-.6,a=.1,o=.5;break;case"spin":x=1.4,g=-1.4,u=h=-.15,s=-.25,r=.25,a=o=.5,d=-.08,f=.12;break;case"land":s=r=-1.55,a=o=1.5,f=.85,l=c=-1.3,d=-.5;break;case"flop":s=r=-.35,a=o=.25,l=c=-.15,x=.35,g=-.35;break;case"flopTake":s=-1.4,a=1.7,r=.35,o=.5,l=c=-2.3,u=h=-.4,f=-.05;break;case"flopArch":s=r=.6,a=o=1.55,f=-.6,l=c=.3,x=.55,g=-.55,u=h=-.2,p=.65;break;case"flopKick":s=r=-1.4,a=o=.12,f=.4,l=c=-.35,x=.35,g=-.35,p=-.55;break;case"flopLand":s=r=-1.05,a=o=.45,f=.55,l=c=-.25,x=.6,g=-.6,p=-.45;break;case"vault":l=c=-2.95,u=h=0,s=-.5,r=-.7,a=.6,o=.4;break;case"vRock":l=c=-2.95,u=h=0,s=r=-2.15,a=o=.95,f=-.1;break;case"vExtend":l=c=-2.95,u=h=0,s=r=-.12,a=o=.04;break;case"vOver":l=c=-2.6,u=h=-.25,s=r=-1.5,a=o=.15,f=.28,p=-.35;break;case"joy":{let m=Math.sin(oa()*9);l=c=-2.8+m*.2,u=h=-.2,x=.4,g=-.4,d=Math.max(0,m)*.08;break}}return[s,r,a,o,l,c,u,h,f,d,x,g,p]}function Mm(n,e){let t=n.userData,[i,s,r,a,o,l,c,u,h,f,d,x,g]=e;t.hipL.rotation.set(i,0,0),t.hipR.rotation.set(s,0,0),t.kneeL.rotation.x=r,t.kneeR.rotation.x=a,t.shL.rotation.set(o,0,d),t.shR.rotation.set(l,0,x),t.elL.rotation.x=c,t.elR.rotation.x=u,t.torso.rotation.set(h,0,0),t.head.rotation.x=g,t.body.position.y=t.leg+f,t.body.rotation.set(0,0,0)}function It(n,e,t=0,i=0){Mm(n,$h(e,t,i))}function cb(n,e,t,i){let s=$h(e),r=$h(t),a=pn(i);Mm(n,s.map((o,l)=>o+(r[l]-o)*a))}function Vp(n,e,t){for(let i=0;i<e.length-1;i++){let[s,r]=e[i],[a,o]=e[i+1];if(t<=a){cb(n,r,o,(t-s)/(a-s));return}}It(n,e[e.length-1][1])}var Hh=new A;function ub(n,e,t,i=1){n.updateMatrixWorld(!0);let s=0;for(let r of n.userData.pts){r.getWorldPosition(Hh);let a=t+.14-Hh.y-1*Math.max(0,Math.abs(Hh.x-e)-.15);a>s&&(s=a)}return n.position.y+=s*i,s}function Ps(n,e,t,i,s){n.position.set(e,t,i),s!=null&&(n.rotation.y=s)}var Gp=["\xC9clair","Fus\xE9e","Turbo","Gazelle","Com\xE8te","Tornade","Fl\xE8che","Puma","Z\xE8bre","Bolide","Jaguar","Mustang"],sf=()=>Gp[Math.random()*Gp.length|0]+(10+Math.floor(Math.random()*90)),Ie="menu",jn=_t("ath_name")||sf(),yn=+(_t("ath_char")||0);yn>=0&&yn<In.length||(yn=0);var Ln=_t("ath_mode")==="deca"?"deca":"train",Rs=At[_t("ath_ev")]?_t("ath_ev"):"100",ge=null,He=null,F=null,Et={taps:[],last:null,act:!1},Cs=n=>9.2+.22*n.V,Dc=n=>.85+.05*n.F+.03*n.V,ac=n=>.9+.01*n.S,pc=(n,e,t)=>Math.max(.15,Math.cos((n-e)*Math.PI/180*(1.75-.05*t))),bm=[1.6,1.7,1.8,1.9,2,2.05,2.1,2.15,2.2,2.25,2.3,2.35,2.4,2.45,2.5],Sm=[3.5,3.8,4.1,4.4,4.6,4.8,5,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.9,6,6.1,6.2,6.3,6.4],Wp=(n,e)=>{let t=0;for(let i of n)i<=e&&(t=i);return t};function hb(n,e){let t=ot,i;switch(n){case"100":i=12.25-.21*e.V+t(-.15,.3);break;case"400":i=57-.5*e.V-.45*e.E+t(-.8,1.5);break;case"110h":i=17.8-.22*e.V-.12*e.T+t(-.2,.45);break;case"longueur":i=5+.21*e.V+.12*e.S+t(-.35,.2);break;case"triple":i=11.2+.33*e.V+.25*e.S+t(-.5,.3);break;case"poids":i=7.5+1.2*e.F+.1*e.T+t(-.8,.5);break;case"disque":i=24+3.8*e.F+.3*e.T+t(-3,2);break;case"javelot":i=40+3.6*e.F+1.5*e.V+t(-4,3);break;case"hauteur":return Wp(bm,1.42+.065*e.S+.02*e.T+t(-.06,.04));case"perche":return Wp(Sm,3.1+.13*e.V+.1*e.S+.09*e.T+t(-.2,.15))}return+i.toFixed(2)}function bc(n,e,t){n.perf[e]=t>0?+(+t).toFixed(2):0,n.pts[e]=PM(e,n.perf[e])}var tr=n=>Object.values(n.pts).reduce((e,t)=>e+t,0);function Li(n){Mn(),!(Ie!=="event"||!He)&&(!We.xr.isPresenting&&Et.last===n||(Et.last=n,Et.taps.push(oa()),He.onStep&&He.onStep(n)))}function fb(){let n=oa();for(;Et.taps.length&&n-Et.taps[0]>.6;)Et.taps.shift();return Et.taps.length/.6}function wo(){Mn(),!Et.act&&(Et.act=!0,Ie==="event"&&He&&He.onAct&&He.onAct(!0))}function ua(){Et.act&&(Et.act=!1,Ie==="event"&&He&&He.onAct&&He.onAct(!1))}function Uc(n,e,t,i){let s=t*Math.pow(Math.min(1,fb()/7),.75);n.v+=(s-n.v)*Math.min(1,e*(s>n.v?i:.9))}function rf(n,e){let t=n.ph;n.ph+=n.v*e/(1.05+.1*n.v)*Math.PI,n.isMe&&n.y<.02&&n.v>1&&Math.floor(n.ph/Math.PI)!==Math.floor(t/Math.PI)&&Ze.step()}var De={main:"",msg:"",msgT:0,speed:null,speedTxt:"",speedLabel:"Vitesse",stam:null,angle:null,opt:40};function Vt(n,e=1.6){De.msg=n,De.msgT=e;let t=Q("#hMsg");t.textContent=n,t.classList.toggle("long",String(n).length>34)}var aa=_t("ath_help")==="1",Sc=0;function Ao(n){let e=Q("#hHelp");e.textContent=n||"",Em(!!n)}function Em(n){let e=Q("#hHelp");clearTimeout(Sc),e.classList.toggle("off",!n),n&&!aa&&(Sc=setTimeout(()=>e.classList.add("off"),5e3)),af()}function af(){let n=Q("#bHelp");n&&(n.style.opacity=aa?1:.55)}var Zh={};function kh(n,e){Zh[n]!==e&&(Zh[n]=e,Q(n).textContent=e)}function db(n){if(De.msgT>0&&(De.msgT-=n,De.msgT<=0&&(De.msg="",Q("#hMsg").textContent="")),Ie!=="event"&&Ie!=="wait")return;kh("#hMain",De.main||"");let e=Q("#mSpeed");De.speed==null?e.classList.add("hidden"):(e.classList.remove("hidden"),e.querySelector("i").style.width=Math.round(De.speed*100)+"%",kh("#mSpeedL",De.speedLabel+(De.speedTxt?" \xB7 "+De.speedTxt:"")));let t=Q("#mStam");De.stam==null?t.classList.add("hidden"):(t.classList.remove("hidden"),t.querySelector("i").style.width=Math.round(De.stam*100)+"%");let i=Q("#gauge"),s=Q("#mBoard");if(!De.board)s.classList.add("hidden");else{s.classList.remove("hidden");let r=De.board,a=-1.5,o=10,l=u=>Nt((o-u)/(o-a),0,1)*100;kh("#mBoardL",r.label+" : "+(r.d>=0?Zn(Math.max(0,r.d))+" m":"d\xE9pass\xE9 !"));let c=r.g||[-.3,.3];s.querySelector("s").style.cssText=`left:${l(c[1])}%;width:${l(c[0])-l(c[1])}%`,s.querySelector("i").style.left=l(r.d)+"%",s.classList.toggle("near",r.d>=c[0]&&r.d<=c[1])}De.angle==null?i.classList.add("hidden"):(i.classList.remove("hidden"),pb(De.angle,De.opt))}function pb(n,e){let t=Q("#gauge").getContext("2d");t.clearRect(0,0,340,210);let i=30,s=192,r=160;t.lineCap="butt",t.lineWidth=28,t.strokeStyle="rgba(8,16,40,.75)",t.beginPath(),t.arc(i,s,r,-Math.PI/2,0),t.stroke(),t.strokeStyle="#4caf50",t.beginPath(),t.arc(i,s,r,-(e+7)*Math.PI/180,-(e-7)*Math.PI/180),t.stroke();let a=-n*Math.PI/180;t.strokeStyle="#ffd54f",t.lineWidth=7,t.beginPath(),t.moveTo(i,s),t.lineTo(i+Math.cos(a)*(r+18),s+Math.sin(a)*(r+18)),t.stroke(),t.fillStyle="#fff",t.font="bold 38px Arial",t.fillText(Math.round(n)+"\xB0",i+70,s-24)}function Tm(){if(!He)return;let n=He.id,e=Ac(n),t=e?`\u{1F3C6} Record du monde<br><b style="color:#ffd54f">${bt(Ri(n,e.score))}</b> \u2014 ${bt(e.joueur)}${e.remarque?"<br><small>"+bt(e.remarque)+"</small>":""}`:`\u{1F3C6} Pas encore de record${sa==="ok"?"<br><small>\xC0 toi de l\u2019\xE9tablir !</small>":""}`;Q("#hRec").innerHTML=t}function Nc(){let n=Q("#others");if(!ge||!ge.net||!He){n.classList.add("hidden");return}n.classList.remove("hidden");let e=He.id;n.innerHTML=ge.players.map(t=>`${bt(t.name)}${t.isMe?" (vous)":""} : ${t.perf[e]!==void 0?'<b style="color:#ffd54f">'+bt(Ri(e,t.perf[e]))+"</b>":"\u2026"}`).join("<br>")}var mt={p:new A(30,8,30),l:new A(0,1,0),tp:new A(30,8,30),tl:new A,k:4};function di(n,e,t,i,s,r,a=4){mt.tp.set(n,e,t),mt.tl.set(i,s,r),mt.k=a}function of(){mt.p.copy(mt.tp),mt.l.copy(mt.tl)}function mb(n){let e=1-Math.exp(-n*mt.k);mt.p.lerp(mt.tp,e),mt.l.lerp(mt.tl,e),We.xr.isPresenting?(ir.position.set(mt.p.x,Math.max(0,mt.p.y-1.55),mt.p.z),ir.rotation.set(0,Math.atan2(-(mt.l.x-mt.p.x),-(mt.l.z-mt.p.z)),0)):(ir.position.set(0,0,0),ir.rotation.set(0,0,0),Tn.position.copy(mt.p),Tn.lookAt(mt.l))}function gb(n){let e=Object.assign({perf:{},pts:{},s:0,v:0,y:0,ph:0,x:0},n);return e.c=In[e.ch]||In[0],e.obj=Pc(e.c),e.obj.visible=!1,_e.add(e.obj),e}function da(){ge&&ge.players.forEach(n=>_e.remove(n.obj)),ge=null,He=null,F=null,Cc(),Oc(),ns.visible=!1}function wm(n,e,t,i){da(),ci&&(ci.visible=!1),ge={mode:n,events:e,idx:0,net:i,players:[],gun:2.8,finalSent:!1};let s=i?ye.id:"me";t.forEach(r=>ge.players.push(gb({id:r.id,name:r.name,ch:r.ch,isMe:r.id===s,cpu:!!r.cpu}))),F=ge.players.find(r=>r.isMe)}function Fc(){Mn(),zc();let n=[...In.keys()].filter(i=>i!==yn).sort(()=>Math.random()-.5).slice(0,3),e=[{id:"me",name:jn,ch:yn},...n.map((i,s)=>({id:"cpu"+s,name:CM(In[i])+" (ordi)",ch:i,cpu:!0}))];wm(Ln,Ln==="deca"?ji.slice():[Rs],e,!1);let t=ot(2.4,3.4);bo(0,()=>Bc(0,t))}function Oc(){la.position.set(Jn,1.6,Ci),la.rotation.set(0,0,0),ca.position.set(kt+.6,4,ui),ca.rotation.set(0,0,0)}function is(n){["menu","lobby","results","brief"].forEach(e=>Q("#"+e).classList.toggle("hidden",e!==n)),Q("#hud").classList.toggle("hidden",n!=="hud")}function Bc(n,e){if(!ge)return;ge.idx=n,ge.gun=e;let t=ge.events[n],i=At[t];Cc(),Oc(),ns.visible=!1,Et.taps=[],Et.last=null,Et.act=!1,ge.players.forEach(s=>{s.obj.visible=!1,delete s.perf[t],delete s.pts[t],s.obj.rotation.set(0,0,0),s.obj.position.set(0,0,0);let r=s.obj.userData;[r.handR,r.torso].forEach(a=>{for(let o of[...a.children])o.userData.imp&&a.remove(o)}),s.cpu&&(s.cpuPerf=hb(t,s.c))}),Ie="event",is("hud"),document.body.classList.add("playing"),Q("#quit").classList.remove("hidden"),Q("#hBtns").classList.add("hidden"),Object.assign(De,{board:null,main:"",speed:null,speedTxt:"",speedLabel:"Vitesse",stam:null,angle:null,opt:40}),Zh={},Ao(""),Vt(""),He=i.kind==="run"?Mb(t):i.kind==="runup"?bb(t):i.kind==="spin"?Sb(t):Eb(t),He.id=t,He.over=!1,Q("#hEv").innerHTML=`<b>${i.ic} ${bt(i.nom)}</b><br>${ge.mode==="deca"?`D\xE9cathlon \xB7 \xE9preuve ${n+1}/10${n?" \xB7 "+tr(F)+" pts":""}`:"\xC9preuve individuelle"}<br><small>${bt(F.name)} \xB7 ${bt(F.c.nom)}</small>`,Tm(),Nc(),Pi("event"),Rc(.06),So([i.nom.toUpperCase(),...ge.players.slice(0,6).map((s,r)=>`${r+1}. ${s.name}`)]),He.update(0),of()}function xb(n){return"Perso : "+F.c.nom+(ge&&ge.mode==="deca"&&n!=="deca"?" (d\xE9cathlon)":"")}function yo(n){if(!He||He.over||!ge)return;He.over=!0;let e=He.id;bc(F,e,n),De.angle=null,F.perf[e]>0&&nm(e,F.perf[e],xb(e)),ge.net?(Di({t:"res",id:ye.id,ev:e,perf:F.perf[e]}),ye.host?lf():ha()):(ge.players.forEach(t=>{t.cpu&&bc(t,e,t.cpuPerf)}),setTimeout(ha,500))}var vb=[3,4,2,5,1,6,0,7],_b=.5,yb=n=>1.36+.03*n.T;function Mb(n){let e=At[n],t=e.dist,i=n==="400",s=!!e.haies,r=i?(o,l)=>{let c=Pt(o);return{x:c.x+c.nx*l,z:c.z+c.nz*l,tx:c.tx,tz:c.tz,nx:c.nx,nz:c.nz}}:(o,l)=>({x:Ye/2-t+Math.min(o,t+30),z:l,tx:1,tz:0,nx:0,nz:1}),a={kind:"run",t:0,gun:ge.gun||2.8,fired:!1,shown:!1,hurd:{},sendT:0,fs:!1};return ge.players.forEach((o,l)=>{if(o.lane=vb[l%8],Object.assign(o,{s:0,v:0,y:0,ph:0,st:100,jt:-1,fin:null,react:null,pen:0,knock:0,hn:0,ts:0}),o.obj.visible=!0,o.cpu){o.cr=ot(.13,.21),o.tau=.85;let c=o.cpuPerf-o.cr;o.vc=t/(c-o.tau*(1-Math.exp(-c/o.tau)))}if(s){a.hurd[o.lane]=[];for(let c=0;c<10;c++){let u=13.72+9.14*c,h=BM(),f=r(u,ta(o.lane));h.outer.position.set(f.x,0,f.z),h.outer.rotation.y=Math.atan2(f.tx,f.tz),En.add(h.outer),a.hurd[o.lane].push({s:u,h,down:!1,a:0})}}}),ge.players.forEach(o=>{let l=r(0,ta(o.lane));zM(l.x-l.tx*.5,l.z-l.tz*.5,Math.atan2(l.tx,l.tz))}),Ao(s?"Alternez \u2190 \u2192 (G / D) pour courir \xB7 ACTION pour sauter chaque haie":i?"Alternez \u2190 \u2192 pour courir \xB7 surveillez l\u2019endurance : si elle se vide, vous ralentissez !":"Attendez le coup de pistolet\u2026 puis alternez \u2190 \u2192 (G / D) le plus vite possible !"),De.speedLabel="Vitesse",a.onStep=()=>{if(!a.fired){F.pen||(F.pen=.2,a.fs=!0,Vt(`FAUX D\xC9PART !
+0,20 s de p\xE9nalit\xE9`,2.2),Ze.buzz());return}F.react==null&&F.fin==null&&(F.react=a.t-a.gun,F.react<.25&&Vt("Super d\xE9part !",.8))},a.onAct=o=>{o&&s&&a.fired&&F.react!=null&&F.jt<0&&F.fin==null&&(F.jt=0,Ze.whoosh())},a.update=o=>{if(a.t+=o,!a.fired){if(!a.fs){let u=a.t<1.2?"\xC0 vos marques\u2026":"Pr\xEAts\u2026";De.msg!==u&&Vt(u,9)}a.t>=a.gun&&(a.fired=!0,Ze.gun(),Tc(180,.8),Vt("PARTEZ !",1.1),Et.taps=[],Rc(.16))}let l=a.fired?a.t-a.gun:0;for(let u of ge.players){let h=u.c,f=Cs(h)*(i?.93:s?.9:1);if(u.isMe){if(a.fired&&u.fin==null&&u.react!=null){let g=f;i&&u.st<30&&(g*=.55+.45*u.st/30),Uc(u,o,g,Dc(h)),i&&(u.st=Nt(u.st-Math.pow(u.v/f,3)*(4.4-.22*h.E)*o+(u.v<f*.6?1.5*o:0),0,100))}else u.fin!=null&&(u.v*=Math.exp(-o*1.1));if(u.s+=u.v*o,u.fin==null&&u.s>=t){u.fin=Math.max(.01,l+u.pen-(u.s-t)/Math.max(u.v,1)),Ze.cheer(2.2,.35),Ze.clap(2,30,.15);let g=1;ge.players.forEach(p=>{p!==u&&(p.cpu&&p.cpuPerf<u.fin||!p.cpu&&p.fin!=null&&p.fin<u.fin)&&g++}),Vt(Zn(u.fin)+` s
`+(g===1?"\u{1F947} 1er !":g+"e"),3),setTimeout(()=>{He===a&&yo(u.fin)},2600)}}else if(u.cpu){let g=l-u.cr;if(g>0)if(g<u.cpuPerf-u.cr){let p=u.vc*(g-u.tau*(1-Math.exp(-g/u.tau)));u.v=(p-u.s)/Math.max(o,.001),u.s=p}else u.v*=Math.exp(-o*1.1),u.s+=u.v*o,u.fin==null&&(u.fin=u.cpuPerf);if(s&&u.jt<0){let p=a.hurd[u.lane];for(;u.hn<p.length&&p[u.hn].s<u.s;)u.hn++;u.hn<p.length&&p[u.hn].s-u.s<2.5&&u.v>3&&(u.jt=0)}}else u.ts+=u.v*o,u.s+=(u.ts-u.s)*Math.min(1,o*10);if(u.jt>=0){u.jt+=o;let g=u.jt/_b;g>=1?(u.jt=-1,u.y=0):u.y=yb(h)*4*g*(1-g)}if(s&&u.isMe){let g=a.hurd[u.lane];for(;u.hn<g.length&&u.s>=g[u.hn].s;){let p=g[u.hn];u.y<1&&(p.down=!0,u.v*=.55,u.knock++,Ze.knock(),Tc(150,.7),Vt("Haie touch\xE9e !",.8)),u.hn++}}rf(u,o);let d=r(u.s,ta(u.lane));Ps(u.obj,d.x,u.y,d.z,Math.atan2(d.tx,d.tz));let x=u.s<.05&&(!a.fired||u.isMe&&u.react==null||u.cpu&&l<u.cr||!u.isMe&&!u.cpu&&u.v<.1);It(u.obj,x?"set":s&&(u.jt>=0||u.y>.15)?"hurdle":u.fin!=null&&u.v<2?"idle":"run",u.ph,Nt(u.v/11,0,1))}if(s)for(let u in a.hurd)for(let h of a.hurd[u])h.down&&h.a<1.45&&(h.a=Math.min(1.45,h.a+o*7),h.h.inner.rotation.x=h.a);ge.net&&a.fired&&(a.sendT-=o,a.sendT<=0&&(a.sendT=1/12,Di({t:"st",id:ye.id,s:+F.s.toFixed(2),v:+F.v.toFixed(2),y:+F.y.toFixed(2)}))),De.main=a.fired?Zn(F.fin!=null?F.fin:Math.max(0,l+F.pen))+" s":"",De.speed=Nt(F.v/Cs(F.c),0,1),De.speedTxt=Math.round(F.v*3.6)+" km/h",De.stam=i?F.st/100:null;let c=r(F.s,ta(F.lane));!a.fired&&a.t<1.6?di(c.x-c.tx*7+c.nx*2.5,1.9,c.z-c.tz*7+c.nz*2.5,c.x+c.tx*12,1,c.z+c.tz*12,3):di(c.x+c.nx*8.5-c.tx*4,2.9,c.z+c.nz*8.5-c.tz*4,c.x+c.tx*3,1.1,c.z+c.tz*3,5)},a}function bb(n){let e=At[n].sub,t=F.c,i=e==="jav",s=e==="tj",r=i?Ki:Yn,a=i?Ji:e==="lj"?ef:yc,o=a-(i?26:40),l=i?.74:.98,c={kind:"field",att:0,best:0,ph:"ready",t:0},u=i?tf("jav"):null;u&&(u.userData.imp=!0),F.obj.visible=!0,De.opt=i?36:40,De.speedLabel="\xC9lan";function h(){c.att++,Object.assign(c,{ph:"ready",t:0,foul:!1,fl:null,ang:0,seg:0,pend:null,qq3:1,lastOk:!1}),Object.assign(F,{x:o,v:0,y:0,ph:0}),Et.taps=[],Et.last=null,De.angle=null,u&&(F.obj.userData.torso.add(u),u.position.set(-.24,F.obj.userData.torsoL+.2,-.25),u.rotation.set(-.15,0,0)),Vt(`Essai ${c.att} / 3`,1.5),Ao(i?"Alternez \u2190 \u2192 pour l\u2019\xE9lan \xB7 ACTION avant la ligne blanche (maintenir = angle, rel\xE2cher = lancer)":s?"\xC9lan avec \u2190 \u2192 \xB7 ACTION sur la planche, puis ACTION \xE0 chaque appui (cloche-pied, foul\xE9e, saut final : maintenir pour l\u2019angle)":"\xC9lan avec \u2190 \u2192 \xB7 ACTION juste avant la planche blanche (maintenir = angle, rel\xE2cher = sauter)")}function f(){let g=c.ang;if(De.angle=null,i){let p=Nt(c.vt/(Cs(t)*l),0,1),m=97*(.3+.7*p)*pc(g,36,t.T)*(.82+.018*t.F);c.dist=m;let _=new A;u.getWorldPosition(_),En.add(u),u.rotation.set(0,0,0),c.jf={x0:_.x,y0:_.y,x1:a+m,T:1+m/32,h:Math.max(2,m*Math.tan(g*Math.PI/180)/4*.8),t:0},u.position.copy(_),c.ph="jfly",c.t=0,Ze.whoosh()}else if(s){let p=c.vt*1.55*.33*c.qq3*pc(g,40,t.T)*ac(t);c.fl={x0:F.x,x1:F.x+p,T:.62,h:.95,t:0,y0:F.y},c.seg=3,c.ph="fly"}else{let p=c.vt*c.vt/9.81*.66*pc(g,40,t.T)*ac(t);c.fl={x0:F.x,x1:Math.max(F.x+1,c.take+p),T:.5+p*.045,h:.55+p*.08,t:0,y0:F.y},c.seg=3,c.ph="fly"}}function d(g){let p=Nt(1-Math.abs(g)/.3,0,1),m=.55+.45*p;Vt(p>.8?"Parfait !":p>.5?"Bien":"Bof\u2026",.7),Ze.step(),F.y=0,c.seg===1?(c.seg=2,c.fl={x0:F.x,x1:F.x+c.vt*1.55*.3*m*ac(t),T:.42,h:.45,t:0,y0:0},c.ph="fly",c.pend=null):(c.seg=3,c.qq3=m,c.ph="angle",c.ang=0,Et.act||f())}function x(){c.ph="show",c.t=0,F.y=0;let g=i?c.foul?0:c.dist:c.foul?0:Math.max(0,F.x-a);g=+g.toFixed(2);let p=i?a+c.dist:F.x;i?Ze.thud():Ze.sand();let m=hm(g<=0?15022389:g>=c.best?16766287:16777215);if(m.position.set(p,0,r+(i?1.5:1.6)),En.add(m),fm(new A(p,0,r),i?"turf":"sand"),c.lastOk=g>0,g>0){let _=g>c.best;_&&(c.best=g),Vt(Zn(g)+" m"+(_&&c.att>1?`
Meilleur essai !`:""),2.4),Ze.clap(1.6,26,.16)}else if(c.why==="over"){let _=Math.max(4,Math.round(c.over*100));Vt(`FAUTE \u2717
Ton pied a d\xE9pass\xE9 `+(i?"la ligne":"la planche")+" de "+_+` cm.
Appuie un peu plus t\xF4t (zone verte de la jauge).`,3.2)}else c.why==="mordu"?Vt(i?`FAUTE \u2717
Ligne franchie`:`FAUTE \u2717
Pas d\u2019appel sur la planche`,2.6):Vt("Essai nul \u2717",2.2)}return c.onAct=g=>{if(g)if(c.ph==="run"){if(c.vt=F.v,c.take=F.x,c.over=F.x-a,c.foul=c.over>.03,c.why=c.foul?"over":"",c.foul){let p=new Se(new wt(.06,.02,1.2),new rt({color:15022389,emissive:5570560}));p.position.set(F.x,.03,r),En.add(p)}s?(c.seg=1,c.fl={x0:F.x,x1:F.x+c.vt*1.55*.37*ac(t),T:.45,h:.55,t:0,y0:0},c.ph="fly",c.pend=null,Ze.step()):(c.ph="angle",c.ang=0)}else c.ph==="fly"&&s&&c.seg<3&&c.pend==null?c.pend=Math.min(.3,c.fl.T-c.fl.t):c.ph==="wait"&&d(-c.t);else c.ph==="angle"&&f()},c.update=g=>{switch(c.t+=g,c.ph){case"ready":F.v=0,It(F.obj,"idle"),Et.taps.length&&(c.ph="run");break;case"run":Uc(F,g,Cs(t)*l,Dc(t)),F.x+=F.v*g,rf(F,g),It(F.obj,i?"jrun":"run",F.ph,Nt(F.v/11,0,1)),F.x>a+(i?1:.6)&&(c.foul=!0,Ze.buzz(),c.why="mordu",i?(Vt(`FAUTE !
Tu as franchi la ligne blanche sans lancer.
Appuie sur ACTION avant la ligne.`,3),c.dist=0,c.ph="show",c.t=0,c.lastOk=!1):(Vt(`MORDU !
Tu as couru au-del\xE0 de la planche sans appuyer.`,2.2),c.vt=F.v,c.fl={x0:F.x,x1:F.x+2.2,T:.45,h:.4,t:0,y0:0},c.seg=3,c.ph="fly"));break;case"angle":Et.act&&(c.ang=Math.min(85,c.ang+82*g)),F.x+=F.v*g*(i?.08:.2),i?It(F.obj,"windup"):(F.y=Math.min(.45,F.y+g*1.1),It(F.obj,"hop")),De.angle=c.ang,c.ang>=85&&f();break;case"fly":{let p=c.fl;p.t+=g;let m=Math.min(1,p.t/p.T);F.x=_n(p.x0,p.x1,m),F.y=_n(p.y0,0,m)+p.h*4*m*(1-m),It(F.obj,s&&c.seg<3?"hop":m>.85?"land":"air"),m>=1&&(s&&c.seg<3?c.pend!=null?d(c.pend):(c.ph="wait",c.t=0,F.y=0):x());break}case"wait":F.y=0,It(F.obj,"land"),c.t>.3&&d(.3);break;case"jfly":{let p=c.jf;p.t+=g;let m=Math.min(1,p.t/p.T),_=M=>new A(_n(p.x0,p.x1,M),_n(p.y0,0,M)+p.h*4*M*(1-M),r),v=_(m);u.position.copy(v),u.lookAt(_(Math.min(1.02,m+.01))),m>=1&&(u.position.y=.4,x()),F.v*=Math.exp(-g*3),F.x+=F.v*g,It(F.obj,c.t<.5?"throw":"idle");break}case"show":F.v=0,It(F.obj,c.lastOk&&c.t>.6?"joy":c.t>.6||i?"idle":"land"),c.t>3.2&&(c.att<3?h():(c.ph="done",yo(c.best)));break}if(De.board=c.ph==="run"||c.ph==="ready"?{d:a-F.x,label:i?"Ligne de lancer":"Planche d\u2019appel",g:[0,.6]}:null,Ps(F.obj,F.x,F.y,r,Math.PI/2),De.speed=Nt(F.v/Cs(t),0,1),De.speedTxt=Math.round(F.v*3.6)+" km/h",De.main=c.best>0?"Meilleur : "+Zn(c.best)+" m":"",c.ph==="jfly"||i&&c.ph==="show"&&c.dist>0){let p=u.position;di(p.x-9,3+p.y*.45,r+13,p.x+3,p.y*.55,r,3)}else di(F.x-2.5,2.5,r+7.5,F.x+4,1,r,c.ph==="fly"?3.5:5)},h(),c}function Sb(n){let e=At[n].sub,t=F.c,i=e==="discus",s=i?1.25:1.067,r=i?72.5:22.8,a=i?37:40,o={kind:"field",att:0,best:0,ph:"ready",t:0},l=tf(e);l.userData.imp=!0,F.obj.visible=!0,De.opt=a,De.speedLabel="Puissance";function c(){o.att++,Object.assign(o,{ph:"ready",t:0,foul:!1,rot:0,ang:0,pw:0,lastOk:!1}),Object.assign(F,{x:at.x-s*.6,v:0,y:0,ph:0}),Et.taps=[],Et.last=null,De.angle=null,F.obj.userData.handR.add(l),l.position.set(0,-.06,.04),l.rotation.set(i?Math.PI/2:0,0,0),Vt(`Essai ${o.att} / 3`,1.5),Ao("Alternez \u2190 \u2192 pour tourner et prendre de la puissance \xB7 ACTION pour lancer (maintenir = angle, rel\xE2cher = l\xE2cher l\u2019engin)")}function u(){let h=o.ang;De.angle=null;let f=r*(.3+.7*o.pw)*pc(h,a,t.T)*(.82+.018*t.F)*(.97+.006*t.T);o.dist=f;let d=new A;l.getWorldPosition(d),En.add(l),l.position.copy(d),o.jf={x0:d.x,y0:d.y,x1:at.x+s+f,T:i?.9+f/28:.55+f/14,h:Math.max(1,f*Math.tan(h*Math.PI/180)/4*(i?.6:.9)),t:0},o.ph="fly",o.t=0,Ze.whoosh()}return o.onAct=h=>{h&&o.ph==="spin"?(o.ph="angle",o.ang=0,o.pw=Nt(F.v/10,0,1)):!h&&o.ph==="angle"&&u()},o.update=h=>{o.t+=h;let f=-Math.PI/2;switch(o.ph){case"ready":It(F.obj,"idle"),F.v=0,Et.taps.length&&(o.ph="spin",o.t=0);break;case"spin":Uc(F,h,10,Dc(t)*1.2),o.pw=Nt(F.v/10,0,1),o.rot+=(2.5+10*o.pw)*h,F.x=_n(at.x-s*.6,at.x+s*.4,Nt(o.t/3.2,0,1)),It(F.obj,"spin"),f=-Math.PI/2+o.rot,o.t>3.4&&(o.foul=!0,o.dist=0,Vt(`FAUTE !
Tu es rest\xE9 plus de 3 s dans le cercle.
Appuie sur ACTION plus t\xF4t pour lancer.`,3),Ze.buzz(),o.ph="show",o.t=0);break;case"angle":Et.act&&(o.ang=Math.min(85,o.ang+80*h)),It(F.obj,"windup"),f=Math.PI/2,De.angle=o.ang,o.ang>=85&&u();break;case"fly":{let d=o.jf;d.t+=h;let x=Math.min(1,d.t/d.T);if(l.position.set(_n(d.x0,d.x1,x),_n(d.y0,0,x)+d.h*4*x*(1-x)+(i?.02:.09),at.z),i&&(l.rotation.y+=h*20,l.rotation.z=.25),It(F.obj,o.t<.5?"throw":"idle"),f=Math.PI/2,x>=1){o.ph="show",o.t=0,Ze.thud();let g=+o.dist.toFixed(2);o.lastOk=g>0;let p=hm(g>=o.best?16766287:16777215);p.position.set(at.x+s+g,0,at.z+1.2),En.add(p),fm(new A(at.x+s+g,0,at.z),"turf");let m=g>o.best;m&&(o.best=g),Vt(Zn(g)+" m"+(m&&o.att>1?`
Meilleur essai !`:""),2.4),Ze.clap(1.6,26,.16)}break}case"show":f=Math.PI/2,It(F.obj,o.lastOk&&o.t>.6?"joy":"idle"),o.t>2.6&&(o.att<3?c():(o.ph="done",yo(o.best)));break}if(Ps(F.obj,F.x,0,at.z,f),De.speed=o.ph==="spin"||o.ph==="angle"?o.pw:null,De.speedTxt="",De.main=o.best>0?"Meilleur : "+Zn(o.best)+" m":"",o.ph==="fly"||o.ph==="show"&&!o.foul){let d=l.position;di(d.x-6,2.6+d.y*.4,at.z+(i?15:9),d.x+3,d.y*.5,at.z,3)}else di(at.x-2.5,2.6,at.z+7,at.x+2,1.2,at.z,4)},c(),o}function Eb(n){let e=At[n].sub==="pv",t=F.c,i=e?Sm:bm,s=e?ui:Ci,r=e?kt+.6:Jn,a=e?kt-3.4:Jn-1.3,o=e?kt-36:Jn-15,l=e?.92:.66,c=e?ca:la,u=e?.8:.6,h={kind:"height",hi:0,fails:0,best:0,ph:"ready",t:0,ok:!1},f=e?tf("pole"):null;f&&(f.userData.imp=!0);let d=null,x=f?f.children[0].material:null;F.obj.visible=!0,De.speedLabel="\xC9lan";let g=new Se(new fn(.12,e?1.22:2.2),new rt({color:16766464,roughness:.5}));g.rotation.x=-Math.PI/2,g.position.set(a,.03,s),En.add(g);let p=()=>h.hi<i.length?i[h.hi]:+(i[i.length-1]+.05*(h.hi-i.length+1)).toFixed(2),m=C=>{if(e)return s;let I=a-7;if(C<I)return s+3.2;let y=Nt((C-I)/7,0,1);return s+3.2*(1-y)*(1-y)};function _(){Object.assign(h,{ph:"ready",t:0,ok:!1,up:null,barFall:0,lk:1,why:""}),Object.assign(F,{x:o,v:0,y:0,ph:0}),Et.taps=[],Et.last=null,c.position.set(r,p(),s),c.rotation.set(0,0,0),d&&(En.remove(d),d.geometry.dispose(),d=null),f&&(f.visible=!0,F.obj.userData.torso.add(f),f.position.set(-.25,.3,.15),f.rotation.set(1,0,0),f.scale.set(1,1,1)),Vt(`Barre \xE0 ${Zn(p())} m
Essai ${h.fails+1} / 3`,2),Ao(e?"\xC9lan avec \u2190 \u2192 \xB7 ACTION sur le rep\xE8re jaune pour planter la perche \xB7 ACTION en haut pour la pouss\xE9e":"\xC9lan avec \u2190 \u2192 \xB7 ACTION sur le rep\xE8re jaune (appel) \xB7 ACTION au sommet du saut pour cambrer le dos"),Q("#hBtns").classList.remove("hidden")}function v(){h.ok?(h.best=p(),h.hi++,h.fails=0):h.fails++,h.fails>=3?(h.ph="done",Q("#hBtns").classList.add("hidden"),yo(h.best)):_()}h.pass=()=>{h.ph==="ready"&&(h.hi++,Ze.beep(660),_())},h.stop=()=>{He.over||(h.ph="done",Q("#hBtns").classList.add("hidden"),yo(h.best))},h.onAct=C=>{if(C){if(h.ph==="run"){let I=F.x-a,y=Nt(1-Math.abs(I)/1.1,0,1),S=Nt(F.v/(Cs(t)*l),0,1),N=e?2.75+2.9*S*(.35+.65*y)+.05*(t.S-5)+.03*(t.T-5)+ot(-.03,.03):1.22+.95*S*(.35+.65*y)+.02*(t.S-5)+.01*(t.T-5)+ot(-.02,.02);h.up={t:0,T:e?1.9:1.2,x0:F.x,z0:m(F.x),apex:e?.6:.45,q1:y,pvv:S,d:I,q2:0,pressed:!1,hb:N,decided:!1,peak:Math.max(1.25,Math.min(N+.05,p()+.12))},h.ph="up",h.t=0,Ze.step(),Vt(y>.8?"Appel parfait !":y>.5?I<0?"Appel un peu t\xF4t":"Appel un peu tard":I<0?"Appel trop t\xF4t !":"Appel trop tard !",.7),f&&(f.visible=!1)}else if(h.ph==="up"&&!h.up.pressed){let I=h.up,y=I.t/I.T;I.pressed=!0,I.q2=Nt(1-Math.abs(y-I.apex)/.14,0,1),Vt(e?I.q2>.6?"Belle pouss\xE9e !":y<I.apex?"Pouss\xE9e trop t\xF4t":"Pouss\xE9e trop tard":I.q2>.6?"Belle cambrure !":y<I.apex?"Cambrure trop t\xF4t":"Cambrure trop tard",.7)}}};let M=new A,P=new A;function R(C,I){let y=new A(kt,.02,s),S=C.clone().sub(y),N=S.length();S.normalize();let H=new A(S.y,-S.x,0),Y=y.clone().add(C).multiplyScalar(.5).addScaledVector(H,I*N*.32),L=new Vr(y,Y,C);d&&(En.remove(d),d.geometry.dispose()),d=new Se(new zl(L,24,.024,8,!1),x),d.castShadow=!0,En.add(d)}return h.update=C=>{h.t+=C;let I=F.obj.userData,y=Math.PI/2,S=0,N=0,H=s;switch(h.ph){case"ready":F.v=0,It(F.obj,"idle"),H=m(F.x),Et.taps.length&&(h.ph="run",Q("#hBtns").classList.add("hidden"));break;case"run":{if(Uc(F,C,Cs(t)*l,Dc(t)),F.x+=F.v*C,rf(F,C),It(F.obj,e?"carry":"run",F.ph,Nt(F.v/11,0,1)),H=m(F.x),!e){let Y=m(F.x+.05)-H;y=Math.atan2(.05,Y)}e&&(f.rotation.x=_n(1,1.42,Nt((F.x-o)/(a-o),0,1))),F.x>a+1.2&&(h.ok=!1,h.ph="show",h.t=0,h.why="refus",Vt(`REFUS !
Tu n\u2019as pas appuy\xE9 sur le rep\xE8re jaune`,2.6),Ze.buzz());break}case"up":{let Y=h.up;Y.t+=C;let L=Math.min(1,Y.t/Y.T),B=Y.apex+.14;if(!Y.decided&&L>=B){Y.decided=!0;let G=Y.hb+(e?.35:.12)*Y.q2;h.ok=G>=p(),h.ok?Ze.cheer(1.6,.3):(h.barFall=.001,Ze.clang(),Tc(200,.6),h.why=Y.q1<.5?Y.d<0?"appel trop t\xF4t":"appel trop tard":Y.q2<.4?e?"pouss\xE9e rat\xE9e (appuie en haut du saut)":"cambrure rat\xE9e (appuie au sommet)":Y.pvv<.75?"pas assez de vitesse":"il manquait quelques centim\xE8tres")}if(Y.decided&&!h.ok&&(h.lk=Math.max(0,h.lk-C*6)),e){let G=[[0,Y.x0,1],[.12,kt-2.7,1.45],[.32,kt-1.6,2.5],[.5,kt-.75,Y.peak-1],[.6,kt-.2,Y.peak-.45],[.72,r+.15,Y.peak],[1,kt+2.9,u+.25]],J=0;for(;J<G.length-2&&L>G[J+1][0];)J++;let[Z,$,ne]=G[J],[ie,xe,W]=G[J+1],ee=pn((L-Z)/(ie-Z));F.x=_n($,xe,ee);let Me=_n(ne,W,ee);if(F.y=Me-I.leg,Vp(F.obj,[[0,"vault"],[.12,"vault"],[.3,"vRock"],[.42,"vRock"],[.55,"vExtend"],[.62,"vExtend"],[.72,"vOver"],[.88,"flopKick"],[1,"flop"]],L),S=L<.12?-.25*pn(L/.12):L<.55?-.25-2.85*pn((L-.12)/.43):L<.72?-3.1-.7*pn((L-.55)/.17):-3.8-.9*pn((L-.72)/.28),N=Math.PI*pn((L-.48)/.14),L<.6){Ps(F.obj,F.x,F.y,H,y),I.body.rotation.set(S,N,0),F.obj.updateMatrixWorld(!0),I.handL.getWorldPosition(M),I.handR.getWorldPosition(P);let Ee=M.add(P).multiplyScalar(.5);Ee.z=s;let Ae=L<.12?.45*pn(L/.12):L<.32?.45+.1*pn((L-.12)/.2):L<.55?.55*(1-pn((L-.32)/.23)):0;R(Ee,Ae),h.poleDir=Ee.clone().sub(new A(kt,.02,s)).normalize(),h.poleLen=Ee.distanceTo(new A(kt,.02,s))}else if(h.poleDir){let Ee=Math.atan2(-h.poleDir.x,h.poleDir.y),Ae=Math.min(1.45,Ee+(L-.6)*5.5),Oe=Math.max(4.2,h.poleLen);R(new A(kt-Math.sin(Ae)*Oe,.02+Math.cos(Ae)*Oe,s),0)}}else{let G=r+2.2;F.x=L<Y.apex?_n(Y.x0,r,pn(L/Y.apex)):_n(r,G,pn((L-Y.apex)/(1-Y.apex))),H=_n(Y.z0,s,pn(L/.3));let J=L<Y.apex?_n(1,Y.peak,Math.sin(L/Y.apex*Math.PI/2)):_n(Y.peak,u+.2,Math.pow((L-Y.apex)/(1-Y.apex),1.6));Vp(F.obj,[[0,"flopTake"],[.22,"flopTake"],[.38,"flopArch"],[.5,"flopArch"],[.66,"flopKick"],[.86,"flopLand"],[1,"flopLand"]],L),y=_n(Math.PI/2,-Math.PI/2,pn(L/.32)),S=-Math.PI/2*pn((L-.08)/.34)-.35*pn((L-.75)/.25),F.y=J-I.leg}h.endRy=S,h.endTw=N,h.endYaw=y,L>=1&&(h.ph="show",h.t=0,Ze.mat());break}case"show":h.t<.9&&h.up?(It(F.obj,"flopLand"),S=h.endRy,y=h.endYaw,N=h.endTw,F.y=u+.18-I.leg):h.up?(It(F.obj,h.ok?"joy":"idle"),F.y=u,y=e?Math.PI*.4:-Math.PI*.1):(It(F.obj,"idle"),F.v*=.9,H=m(F.x)),h.t>.9&&h.t-C<=.9&&!h.ok&&h.why&&Vt((h.why==="refus"?"REFUS":"Barre tomb\xE9e")+`
`+(h.why==="refus"?"Appuie sur ACTION sur le rep\xE8re jaune":h.why),2.2),h.t>2.8&&v();break}if(h.barFall>0&&(h.barFall+=C,c.position.y=Math.max(u+.05,p()-6*h.barFall*h.barFall),c.position.x=r+Math.min(1.2,h.barFall*2.5),c.rotation.z=-Math.min(.5,h.barFall)),Ps(F.obj,F.x,F.y,H,y),I.body.rotation.set(S,N,0),h.ph==="up"&&h.lk>0&&ub(F.obj,r,p(),h.lk),De.speed=h.ph==="run"?Nt(F.v/(Cs(t)*l),0,1):null,De.speedTxt="",De.board=h.ph==="run"?{d:a-F.x,label:e?"Rep\xE8re de plantage":"Rep\xE8re d\u2019appel"}:null,De.main=`Barre ${Zn(p())} m \xB7 ${"\u2717".repeat(Math.min(3,h.fails))}${"\u25CB".repeat(Math.max(0,3-h.fails))}`+(h.best?` \xB7 Meilleur ${Zn(h.best)} m`:""),h.ph==="up"||h.ph==="show"){let Y=e?Math.min(F.x,r+.5):Math.min(F.x,r+.8),L=Math.max(.6,F.y+(F.obj.userData.leg||.9));di(Y-1.6,L*.75+1.1,s+(e?7.2:5.6),Y+.6,L*.9+.2,s,e?3.5:4)}else di(F.x-2.5,2.4,H+8,F.x+4,1.2,s,5)},_(),h}var ns=new Kt;_e.add(ns);ns.visible=!1;var mc=Ye/2-28,gc=-7,Jh=[[0,1,16766287],[-1.6,.7,13621468],[1.6,.45,14128475]];Jh.forEach(([n,e,t],i)=>{Ht(1.5,e,1.5,Gt(t),n,e/2,0,ns);let s=Cn(64,64,a=>{a.fillStyle="#fff",a.font="bold 48px Arial",a.textAlign="center",a.fillText(i+1,32,50)}),r=new Se(new fn(.8,.8),new An({map:s,transparent:!0}));r.position.set(n,e/2,.76),ns.add(r)});ns.position.set(mc,0,gc);var jh=[];function Am(n){ns.visible=!0,Cc(),Oc(),ge.players.forEach(e=>{e.obj.visible=!1,e.obj.userData.body.rotation.set(0,0,0)}),jh=n.slice(0,3),jh.forEach((e,t)=>{e.obj.visible=!0,Ps(e.obj,mc+Jh[t][0],Jh[t][1],gc,0)}),di(mc+1.5,2.6,gc+7.5,mc,1.5,gc,2.5)}function Tb(n,e,t){let i=e===void 0,s=t===void 0;if(i||s)return i-s;let r=!(e>0),a=!(t>0);return r||a?r-a:At[n].lower?e-t:t-e}function ha(){if(!ge)return;let n=ge.events[ge.idx],e=At[n],t=ge.mode==="deca",i=ge.players.every(u=>u.perf[n]!==void 0);Ie=i?"results":"wait",i&&Q("#hud").classList.add("hidden"),is("results"),i||Q("#hud").classList.remove("hidden");let s=ge.players.slice().sort((u,h)=>Tb(n,u.perf[n],h.perf[n]));Q("#rTitle").textContent=e.ic+" "+e.nom,Q("#rSub").textContent=t?`D\xE9cathlon \xB7 \xE9preuve ${ge.idx+1} / 10`:"\xC9preuve individuelle";let r='<table class="rec"><tr><th>#</th><th>Athl\xE8te</th><th>Perf.</th><th>Points</th>'+(t?"<th>Total</th>":"")+"</tr>";s.forEach((u,h)=>{let f=u.perf[n];r+=`<tr class="${u.isMe?"me":""}"><td>${f===void 0?"\u2026":["\u{1F947}","\u{1F948}","\u{1F949}"][h]||h+1}</td><td><b>${bt(u.name)}</b><br><small class="muted">${bt(u.c.nom)}</small></td><td class="v">${f===void 0?"en cours\u2026":bt(Ri(n,f))}</td><td>${f===void 0?"":u.pts[n]}</td>`+(t?`<td><b>${tr(u)}</b></td>`:"")+"</tr>"}),r+="</table>";let a=Ac(n);r+=`<p class="muted" style="text-align:center">\u{1F3C6} Record du monde du jeu : ${a?`<b style="color:#ffd54f">${bt(Ri(n,a.score))}</b> par ${bt(a.joueur)}${a.remarque?" ("+bt(a.remarque.replace(/^Perso : /,""))+")":""}`:"aucun pour l\u2019instant"}</p>`,Q("#rBody").innerHTML=r;let o=!ge.net||ye.host,l=Q("#rBtns");l.innerHTML="";let c=(u,h,f)=>{let d=document.createElement("button");d.textContent=u,h&&(d.className=h),d.onclick=()=>{Mn(),f()},l.appendChild(d)};if(Q("#rWait").textContent=i?o?"":"L\u2019h\xF4te va lancer la suite\u2026":"En attente de : "+ge.players.filter(u=>u.perf[n]===void 0).map(u=>u.name).join(", ")+"\u2026",i){if(o)if(t)if(ge.idx<9){let u=At[ge.events[ge.idx+1]];c(`\xC9preuve suivante : ${u.ic} ${u.nom} \u25B6`,"gold",()=>Xp(ge.idx+1))}else c("\u{1F3C5} Classement final du d\xE9cathlon","gold",wb);else c("\u{1F501} Rejouer","gold",()=>Xp(ge.idx)),c(ge.net?"\u21A9 Salon (changer d\u2019\xE9preuve)":"\u21A9 Changer d\u2019\xE9preuve",null,ge.net?Dm:Ii);Am(s.filter(u=>u.perf[n]>0)),Pi("podium"),Rc(.1),So([e.nom.toUpperCase(),...s.slice(0,6).map((u,h)=>`${h+1}. ${u.name.slice(0,16).padEnd(17)}${Ri(n,u.perf[n])}`)])}c(ge.net?"Quitter":"Menu",null,Ii),Nc()}function Xp(n){let e=ot(2.4,3.4);ge.net&&Di({t:"brief",idx:n}),bo(n,()=>{ge.net&&Di({t:"ev",idx:n,gun:e}),Bc(n,e)})}function wb(){ge.net&&Di({t:"final"}),Rm()}function Rm(){if(!ge)return;Ie="final",is("results");let n=ge.players.slice().sort((r,a)=>tr(a)-tr(r));Q("#rTitle").textContent="\u{1F3C5} D\xE9cathlon \u2013 classement final",Q("#rSub").textContent="Bar\xE8me officiel (triple saut : bar\xE8me adapt\xE9)";let e='<table class="rec"><tr><th>#</th><th>Athl\xE8te</th><th>Total</th></tr>';n.forEach((r,a)=>{e+=`<tr class="${r.isMe?"me":""}"><td>${["\u{1F947}","\u{1F948}","\u{1F949}"][a]||a+1}</td><td><b>${bt(r.name)}</b><br><small class="muted">${bt(r.c.nom)}</small></td><td class="v">${tr(r).toLocaleString("fr-FR")} pts</td></tr>`}),e+='</table><h3>Ton d\xE9tail</h3><table class="rec"><tr><th>\xC9preuve</th><th>Perf.</th><th>Points</th></tr>',ge.events.forEach(r=>{e+=`<tr><td>${At[r].ic} ${bt(At[r].nom)}</td><td class="v">${bt(Ri(r,F.perf[r]))}</td><td>${F.pts[r]||0}</td></tr>`});let t=Ac("deca");e+=`</table><p class="muted" style="text-align:center">\u{1F3C6} Record du monde du d\xE9cathlon : ${t?`<b style="color:#ffd54f">${bt(Ri("deca",t.score))}</b> par ${bt(t.joueur)}`:"aucun pour l\u2019instant"}</p>`,Q("#rBody").innerHTML=e,Q("#rWait").textContent="";let i=Q("#rBtns");i.innerHTML="";let s=(r,a,o)=>{let l=document.createElement("button");l.textContent=r,a&&(l.className=a),l.onclick=()=>{Mn(),o()},i.appendChild(l)};if(ge.net?ye.host&&s("\u21A9 Retour au salon","gold",Dm):s("\u{1F501} Nouveau d\xE9cathlon","gold",()=>{let r=yn;Fc()}),s(ge.net?"Quitter":"Menu",null,Ii),!ge.finalSent){ge.finalSent=!0;let r=tr(F);r>0&&nm("deca",r,"Perso : "+F.c.nom)}Am(n),Pi("podium"),Ze.cheer(3,.45),Ze.clap(3,50,.2),So(["D\xC9CATHLON \u2013 FINAL",...n.slice(0,6).map((r,a)=>`${a+1}. ${r.name.slice(0,16).padEnd(17)}${tr(r)} pts`)])}var qp=null;function Yp(n,e,t,i){let s=Q("#nwr");s.classList.add("hidden"),s.offsetWidth,s.classList.remove("hidden"),s.classList.toggle("small",!n),Q("#nwrT").textContent=n?"NEW WORLD RECORD !":`TOP 5 MONDIAL ! (${i}e)`,Q("#nwrTxt").textContent=`${Ts(e)} \xB7 ${Ri(e,t)} \xB7 ${jn}${F?" ("+F.c.nom+")":""}`,ho={t:n?"NEW WORLD RECORD !":"TOP 5 ! ("+i+"e)",s:Q("#nwrTxt").textContent,until:oa()+(n?6:3.5)},n?(Tc(600,1),Ze.fanfare(),Ze.clap(5,70,.3),Ze.cheer(3.5,.55),$p(140)):(Ze.clap(2.6,45,.22),Ze.cheer(1.8,.3),$p(50)),clearTimeout(qp),qp=setTimeout(()=>s.classList.add("hidden"),n?6e3:3500)}function $p(n){let e=["#ffd54f","#e53935","#43a047","#1e88e5","#fff","#ff9800","#ab47bc"];for(let t=0;t<n;t++){let i=document.createElement("div");i.className="conf",i.style.left=Math.random()*100+"vw",i.style.background=e[t%e.length];let s=2.5+Math.random()*3;i.style.animationDuration=s+"s",i.style.animationDelay=Math.random()*1.2+"s",document.body.appendChild(i),setTimeout(()=>i.remove(),(s+1.5)*1e3)}}function Ii(){zc(),da(),Ie="menu",document.body.classList.remove("playing"),Q("#quit").classList.add("hidden"),is("menu"),Q("#nwr").classList.add("hidden"),Pi("menu"),Rc(.05),Hc(),ts(),tm(),So(["ATHL\xC9TISME","Bienvenue au stade !","10 \xE9preuves \xB7 D\xE9cathlon"])}var ye={peer:null,host:!1,conns:new Map,conn:null,code:"",id:"me",players:[],mode:"train",ev:"100",on:!1,cnt:0},Ab=()=>{let n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",e="";for(let t=0;t<5;t++)e+=n[Math.floor(Math.random()*n.length)];return e};function zc(){ye.on=!1;try{ye.peer&&ye.peer.destroy()}catch{}ye.peer=null,ye.conns=new Map,ye.conn=null,ye.host=!1,ye.id="me"}function Di(n){if(ye.on)if(ye.host)for(let e of ye.conns.values())e.open&&e.send(n);else ye.conn&&ye.conn.open&&ye.conn.send(n)}function Zp(n,e){for(let[t,i]of ye.conns)t!==e&&i.open&&i.send(n)}function $n(n){Q("#status").textContent=n}function Ro(){Q("#lcode").textContent=ye.code||"-----",Q("#lplayers").innerHTML=ye.players.map(t=>`<div class="pl">${t.id==="h"?"\u{1F451} ":""}<b>${bt(t.name)}</b> \u2014 ${bt((In[t.ch]||In[0]).nom)}${t.id===ye.id?' <span class="muted">(vous)</span>':""}</div>`).join("")||'<p class="muted">\u2026</p>';let n=Q("#lmodes");n.innerHTML="",[["train","\u{1F3AF} \xC9preuve individuelle"],["deca","\u{1F3C5} D\xE9cathlon"]].forEach(([t,i])=>{let s=document.createElement("button");s.textContent=i,s.className=ye.mode===t?"sel":"",s.disabled=!ye.host,s.onclick=()=>{ye.mode=t,Mo()},n.appendChild(s)});let e=Q("#levs");e.innerHTML="",ye.mode==="train"&&ji.forEach(t=>{let i=document.createElement("button");i.textContent=At[t].ic+" "+At[t].nom,i.className=ye.ev===t?"sel":"",i.disabled=!ye.host,i.onclick=()=>{ye.ev=t,Mo()},e.appendChild(i)}),Q("#lhint").textContent=ye.host?"(vous choisissez)":"(choisi par l\u2019h\xF4te)",Q("#lstart").style.display=ye.host?"":"none"}function Mo(){Di({t:"lobby",players:ye.players,mode:ye.mode,ev:ye.ev}),Ie==="lobby"&&Ro()}function Cm(){Mn(),zc(),da(),ye.host=!0,ye.on=!0,ye.code=Ab(),ye.id="h",ye.mode=Ln,ye.ev=Rs,ye.cnt=0,ye.players=[{id:"h",name:jn,ch:yn}],Ie="lobby",Ro(),is("lobby"),$n("Cr\xE9ation de la partie\u2026");let n=ye.peer=new Peer("athletisme-"+ye.code);n.on("open",()=>$n("Partie pr\xEAte ! Partagez le code avec vos amis.")),n.on("error",e=>{e.type==="unavailable-id"?Cm():$n("Erreur r\xE9seau : "+e.type)}),n.on("connection",e=>{e.on("data",t=>Rb(e,t)),e.on("close",()=>{if(!e.pid)return;ye.conns.delete(e.pid);let t=ye.players.find(i=>i.id===e.pid);ye.players=ye.players.filter(i=>i.id!==e.pid),Di({t:"left",id:e.pid}),Pm(e.pid),Ie==="lobby"&&Mo(),t&&$n(t.name+" est parti.")})})}function Pm(n){if(!ge)return;let e=ge.players.find(t=>t.id===n);e&&(_e.remove(e.obj),ge.players=ge.players.filter(t=>t!==e),ye.host&&(Ie==="wait"||Ie==="results")?lf():Ie==="wait"&&ha(),Nc())}function Rb(n,e){if(e.t==="hello"){if(Ie!=="lobby"){n.send({t:"busy"}),setTimeout(()=>n.close(),600);return}if(ye.players.length>=8){n.send({t:"full"}),setTimeout(()=>n.close(),600);return}let t="p"+ ++ye.cnt;n.pid=t,ye.conns.set(t,n),ye.players.push({id:t,name:String(e.name||"Joueur").slice(0,16),ch:Nt(e.ch|0,0,In.length-1)}),n.send({t:"welcome",id:t,code:ye.code}),Mo()}else e.t==="st"?(e.id=n.pid,Im(e),Zp(e,n.pid)):e.t==="res"&&(e.id=n.pid,Zp(e,n.pid),Lm(e),lf())}function Lm(n){if(!ge)return;let e=ge.players.find(t=>t.id===n.id);!e||ge.events[ge.idx]!==n.ev||(bc(e,n.ev,n.perf),e.fin=n.perf,Nc(),Ie==="wait"&&ha())}function Im(n){if(!ge||!He)return;let e=ge.players.find(t=>t.id===n.id);!e||e.isMe||(e.ts=n.s,e.s===0&&n.s>3&&(e.s=n.s),e.v=n.v,e.y=n.y)}function lf(){if(!ge)return;let n=ge.events[ge.idx];F.perf[n]!==void 0&&(ge.players.every(e=>e.perf[n]!==void 0)&&Di({t:"evres",idx:ge.idx,res:ge.players.map(e=>({id:e.id,perf:e.perf[n]}))}),ha())}function Dm(){da(),Ie="lobby",is("lobby"),document.body.classList.remove("playing"),Q("#quit").classList.add("hidden"),Pi("menu"),Ro(),Mo(),$n("Choisissez le mode puis lancez.")}function cf(){if(!ye.host||Ie!=="lobby")return;let n=ye.mode==="deca"?ji.slice():[ye.ev],e=ot(2.4,3.4),t={t:"start",mode:ye.mode,events:n,players:ye.players,gun:e};Di(t),Um(t)}function Um(n){Mn(),wm(n.mode,n.events,n.players,!0),ye.host?bo(0,()=>{Di({t:"ev",idx:0,gun:n.gun}),Bc(0,n.gun)}):bo(0,null,!0)}function Nm(n){if(n=String(n||"").toUpperCase().trim(),n.length<4){Jp("Entrez le code de la partie.");return}Mn(),zc(),da(),ye.on=!0,ye.code=n,ye.players=[],Ie="lobby",Ro(),is("lobby"),$n("Connexion\u2026");let e=ye.peer=new Peer;e.on("open",()=>{let t=ye.conn=e.connect("athletisme-"+n,{reliable:!0});t.on("open",()=>{t.send({t:"hello",name:jn,ch:yn}),$n("Connect\xE9 ! En attente du lancement par l\u2019h\xF4te\u2026")}),t.on("data",Cb),t.on("close",()=>{ye.on&&(Ii(),Jp("L\u2019h\xF4te a quitt\xE9 la partie."))})}),e.on("error",t=>$n(t.type==="peer-unavailable"?"Code introuvable \u{1F615} V\xE9rifiez le code.":"Erreur r\xE9seau : "+t.type))}function Cb(n){switch(n.t){case"welcome":ye.id=n.id;break;case"lobby":ye.players=n.players,ye.mode=n.mode,ye.ev=n.ev,Ie!=="lobby"&&(da(),Ie="lobby",is("lobby"),document.body.classList.remove("playing"),Q("#quit").classList.add("hidden"),Pi("menu"),$n("En attente du lancement par l\u2019h\xF4te\u2026")),Ro();break;case"start":Um(n);break;case"ev":ge&&Bc(n.idx,n.gun);break;case"brief":ge&&bo(n.idx,null,!0);break;case"st":Im(n);break;case"res":Lm(n);break;case"evres":if(ge){let e=ge.events[n.idx];n.res.forEach(t=>{let i=ge.players.find(s=>s.id===t.id);i&&!i.isMe&&bc(i,e,t.perf)}),F.perf[e]!==void 0&&ha()}break;case"final":Rm();break;case"left":Pm(n.id);break;case"busy":$n("Une partie est en cours, r\xE9essayez quand l\u2019h\xF4te sera revenu au salon.");break;case"full":$n("Partie compl\xE8te (8 joueurs maximum).");break}}function Jp(n){Q("#menuMsg").textContent=n}function Pb(n,e){let t=JM(e);if(t){let m=n.getContext("2d"),_=m.createLinearGradient(0,0,0,n.height);_.addColorStop(0,"#d9f1ff"),_.addColorStop(1,"#7cc0ff"),m.fillStyle=_,m.fillRect(0,0,n.width,n.height),m.fillStyle="rgba(255,255,255,.5)",m.beginPath(),m.ellipse(n.width/2,n.height-8,n.width*.28,7,0,0,7),m.fill(),m.drawImage(t,0,0,n.width,n.height);return}let i=n.getContext("2d"),s=n.width,r=n.height;i.clearRect(0,0,s,r);let a=i.createLinearGradient(0,0,0,r);a.addColorStop(0,"#2a4a9a"),a.addColorStop(1,"#0f1d44"),i.fillStyle=a,i.fillRect(0,0,s,r);let o=(e.taille-1.5)/.55,l=r*(.62+.3*o),c=e.carrure,u=s/2,h=r-6,f=h-l,d=l*.13,x=l*.46,g=l*.32;i.lineCap="round",i.strokeStyle=e.peau,i.lineWidth=7*c,i.beginPath(),i.moveTo(u-6*c,h-x),i.lineTo(u-9*c,h),i.moveTo(u+6*c,h-x),i.lineTo(u+11*c,h-3),i.stroke(),i.fillStyle=e.short,i.fillRect(u-12*c,h-x-4,24*c,x*.3),i.fillStyle=e.maillot,i.beginPath(),i.roundRect(u-13*c,h-x-g,26*c,g+2,7),i.fill(),i.fillStyle="#fff",i.fillRect(u-6*c,h-x-g*.7,12*c,9),i.strokeStyle=e.peau,i.lineWidth=5.5*c,i.beginPath(),i.moveTo(u-14*c,h-x-g+6),i.lineTo(u-22*c,h-x-g*.35),i.moveTo(u+14*c,h-x-g+6),i.lineTo(u+20*c,h-x-g-8),i.stroke();let p=f+d;if(i.fillStyle=e.peau,i.beginPath(),i.arc(u,p,d,0,7),i.fill(),i.fillStyle=e.cheveux,e.coupe==="afro"?(i.beginPath(),i.arc(u,p-d*.3,d*1.35,Math.PI*.9,Math.PI*2.1),i.fill()):e.coupe!=="chauve"&&(i.beginPath(),i.arc(u,p-d*.15,d*1.05,Math.PI,0),i.fill()),(e.coupe==="queue"||e.coupe==="tresse")&&i.fillRect(u+d*.7,p-d*.4,d*.45,d*(e.coupe==="tresse"?2.2:1.4)),e.coupe==="chignon"&&(i.beginPath(),i.arc(u,p-d*1.25,d*.45,0,7),i.fill()),e.coupe==="herisse")for(let m=-2;m<=2;m++)i.beginPath(),i.moveTo(u+m*d*.4-4,p-d*.8),i.lineTo(u+m*d*.45,p-d*1.6),i.lineTo(u+m*d*.4+4,p-d*.8),i.fill();e.coupe==="carre"&&(i.fillRect(u-d*1.05,p-d*.2,d*.35,d*1.1),i.fillRect(u+d*.7,p-d*.2,d*.35,d*1.1)),e.coupe==="chauve"&&(i.fillRect(u-d*.55,p+d*.3,d*1.1,d*.18),i.beginPath(),i.arc(u-d*.95,p,d*.35,0,7),i.arc(u+d*.95,p,d*.35,0,7),i.fill()),i.fillStyle="#111",i.beginPath(),i.arc(u-d*.35,p-d*.05,1.8,0,7),i.arc(u+d*.35,p-d*.05,1.8,0,7),i.fill()}function ts(){Q("#name").value=jn;let n=Q("#chars");n.innerHTML="",In.forEach((i,s)=>{let r=document.createElement("div");r.className="ch"+(s===yn?" sel":"");let a=document.createElement("canvas");a.width=280,a.height=220,Pb(a,i),r.appendChild(a);let o=document.createElement("b");o.textContent=i.nom,r.appendChild(o);let l=document.createElement("div");l.className="st",[["Vitesse","V"],["Force","F"],["Saut","S"],["Endurance","E"],["Technique","T"]].forEach(([c,u])=>{l.insertAdjacentHTML("beforeend",`<span>${c}</span><div class="bar"><i style="width:${i[u]*10}%"></i></div>`)}),r.appendChild(l),r.onclick=()=>{yn=s,_t("ath_char",s),ts(),Hc(),Ze.beep(990,.08)},n.appendChild(r)});let e=In[yn];Q("#chDesc").textContent=`${e.nom} \u2014 ${e.sexe==="f"?"femme":"homme"}, ${Zn(e.taille)} m. ${e.perso}`,Q("#mTrain").className=Ln==="train"?"sel":"",Q("#mDeca").className=Ln==="deca"?"sel":"",Q("#evPick").classList.toggle("hidden",Ln!=="train");let t=Q("#evs");t.innerHTML="",ji.forEach(i=>{let s=document.createElement("button");s.textContent=At[i].ic+" "+At[i].nom,s.className=Rs===i?"sel":"",s.onclick=()=>{Rs=i,_t("ath_ev",i),ts()},t.appendChild(s)}),Ec()}function Ec(){let n=Q("#recTab");if(!n)return;if(sa==="load"){n.innerHTML='<tr><td class="muted">Chargement des records\u2026</td></tr>';return}let e=sa==="ok"?"":'<tr><td colspan="3" class="muted">Records en ligne indisponibles pour le moment (ils s\u2019affichent quand la page est sur GitHub avec scores.js).</td></tr>';e+="<tr><th>\xC9preuve</th><th>Record</th><th>Athl\xE8te</th></tr>",[...ji,"deca"].forEach(t=>{let i=xo[Ts(t)],s=i&&i.scores&&i.scores[0];e+=`<tr><td>${t==="deca"?"\u{1F3C5}":At[t].ic} ${bt(Ts(t))}</td><td class="v">${s?bt(Ri(t,s.score)):"\u2014"}</td><td>${s?`<b>${bt(s.joueur)}</b>${s.remarque?'<br><small class="muted">'+bt(s.remarque.replace(/^Perso : /,""))+"</small>":""}`:'<span class="muted">\xE0 battre !</span>'}</td></tr>`}),n.innerHTML=e}var ci=null,oc=0,ia={x:Ye/2-26,z:ta(3)};function Hc(){ci&&_e.remove(ci),ci=Pc(In[yn]),_e.add(ci),Ps(ci,ia.x,0,ia.z,0)}function Fm(n){oc+=n*.25,ci&&(ci.visible=!0,It(ci,"idle"),ci.rotation.y=Math.sin(oc*.7)*.6),di(ia.x+Math.sin(oc)*4.6,1.8,ia.z+Math.cos(oc)*4.6+1,ia.x,1.15,ia.z,3)}var Lb=["arrowleft","q","a"],Ib=["arrowright","d"],Om=[" ","arrowup","z","w","enter"];addEventListener("keydown",n=>{if(n.target.tagName==="INPUT")return;let e=n.key.toLowerCase();if(e==="escape"){Ie!=="menu"?Ii():window.Appli&&zm();return}if(Ie==="brief"){(e==="enter"||e===" ")&&!n.repeat&&(n.preventDefault(),Vc());return}if(Ie==="results"||Ie==="final"){if(e==="enter"&&!n.repeat){let t=Q("#rBtns button");t&&t.click()}return}if(!n.repeat){if(Lb.includes(e))Li("L");else if(Ib.includes(e))Li("R");else if(Om.includes(e))n.preventDefault(),wo();else if(e==="p"&&He&&He.pass)He.pass();else if(e==="f")try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch{}}});addEventListener("keyup",n=>{let e=n.key.toLowerCase();Om.includes(e)&&ua()});function uf(n,e,t){let i=Q(n);i.addEventListener("pointerdown",r=>{r.preventDefault(),i.classList.add("on"),e()});let s=()=>{i.classList.contains("on")&&(i.classList.remove("on"),t&&t())};["pointerup","pointercancel","pointerleave"].forEach(r=>i.addEventListener(r,s))}uf("#tL",()=>Li("L"));uf("#tR",()=>Li("R"));uf("#tA",wo,ua);Q("#bPass").onclick=()=>{He&&He.pass&&He.pass()};Q("#bStop").onclick=()=>{He&&He.stop&&He.stop()};Q("#quit").onclick=Ii;Q("#bHelp").onclick=()=>{let n=Q("#hHelp");n.classList.contains("off")?(aa=!0,Em(!0)):(aa=!1,clearTimeout(Sc),n.classList.add("off")),_t("ath_help",aa?"1":"0"),af()};Q("#hHelp").onclick=()=>{aa=!1,_t("ath_help","0"),clearTimeout(Sc),Q("#hHelp").classList.add("off"),af()};Q("#name").oninput=n=>{jn=n.target.value.trim().slice(0,16)||sf(),_t("ath_name",jn)};Q("#rnd").onclick=()=>{jn=sf(),_t("ath_name",jn),Q("#name").value=jn};Q("#mTrain").onclick=()=>{Ln="train",_t("ath_mode","train"),ts()};Q("#mDeca").onclick=()=>{Ln="deca",_t("ath_mode","deca"),ts()};Q("#solo").onclick=Fc;Q("#host").onclick=Cm;Q("#join").onclick=()=>Nm(Q("#joincode").value);Q("#joincode").onkeydown=n=>{n.key==="Enter"&&Nm(n.target.value)};Q("#lstart").onclick=cf;Q("#lquit").onclick=Ii;Q("#copy").onclick=()=>{try{navigator.clipboard.writeText(ye.code).then(()=>$n("Code copi\xE9 !"),()=>{})}catch{}};function hf(){Q("#bMusic").style.opacity=nr?1:.4,Q("#bSound").textContent=Qr?"\u{1F50A}":"\u{1F507}"}Q("#bMusic").onclick=()=>{Mn(),nr=!nr,_t("ath_music",nr?"1":"0"),Pn&&Pn.gain.setTargetAtTime(nr?es==="event"?.11:.2:0,en(),.1),hf()};Q("#bSound").onclick=()=>{Mn(),Qr=!Qr,_t("ath_sound",Qr?"1":"0"),Qi&&Qi.gain.setTargetAtTime(Qr?.9:0,en(),.05),hf()};addEventListener("pointerdown",()=>{Mn(),Ie==="menu"&&!es?Pi("menu"):!jr&&es&&Pi(es,!0)},{once:!1});matchMedia("(pointer:coarse)").matches||Q("#touch").classList.add("hidden");var qn={prev:{},stick:0,pad:null,toastT:0};function Tc(n=120,e=.6){try{let t=qn.pad;t&&t.vibrationActuator&&t.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:e,weakMagnitude:e*.6})}catch{}}function Bm(n){let e=Q("#padToast");e.textContent=n,e.classList.remove("hidden"),clearTimeout(qn.toastT),qn.toastT=setTimeout(()=>e.classList.add("hidden"),3500)}addEventListener("gamepadconnected",n=>{Bm("\u{1F3AE} Manette connect\xE9e : A = action \xB7 LB/RB (ou g\xE2chettes, X/B, croix, stick) = courir"),Mn()});addEventListener("gamepaddisconnected",()=>Bm("\u{1F3AE} Manette d\xE9connect\xE9e"));function Db(){let n=navigator.getGamepads?navigator.getGamepads():[],e=null;for(let f of n)if(f&&f.connected){e=f;break}if(qn.pad=e,!e)return;let t=f=>{let d=e.buttons[f];return!!d&&(d.pressed||d.value>.5)},i={};for(let f=0;f<17;f++)i[f]=t(f);let s=f=>i[f]&&!qn.prev[f],r=f=>!i[f]&&qn.prev[f],a=e.axes[0]||0,o=qn.stick;a<-.55?o=-1:a>.55?o=1:Math.abs(a)<.25&&(o=0);let l=o===-1&&qn.stick!==-1,c=o===1&&qn.stick!==1;qn.stick=o;let u=s(4)||s(6)||s(2)||s(14)||l,h=s(5)||s(7)||s(1)||s(15)||c;if(Ie==="event")u&&Li("L"),h&&Li("R"),s(0)&&wo(),r(0)&&ua(),s(3)&&He&&He.pass&&He.pass(),s(9)&&He&&He.stop&&He.stop();else if(r(0)&&ua(),Ie==="menu"){if(s(0))Mn(),Fc();else if(u||h)yn=(yn+(h?1:-1)+In.length)%In.length,_t("ath_char",yn),ts(),Hc(),Ze.beep(990,.08);else if(s(3))Ln=Ln==="deca"?"train":"deca",_t("ath_mode",Ln),ts(),Ze.beep(660,.08);else if(s(12)||s(13)){let f=ji.indexOf(Rs);Rs=ji[(f+(s(13)?1:-1)+ji.length)%ji.length],_t("ath_ev",Rs),Ln!=="train"&&(Ln="train",_t("ath_mode","train")),ts(),Ze.beep(880,.08)}}else if(Ie==="lobby")s(0)&&ye.host&&cf(),s(1)&&Ii();else if(Ie==="brief")(s(0)||s(9))&&Vc(),s(1)&&Ii();else if(Ie==="results"||Ie==="final"){let f=[...document.querySelectorAll("#rBtns button")];if(s(0)||s(9)){let d=f[0];d&&d.click()}else if(s(1)){let d=f[f.length-1];d&&d.click()}else s(2)&&f.length>2&&f[1].click()}qn.prev=i}if(rr==="win"){let n=()=>fetch("/ping").catch(()=>{});n(),setInterval(n,2e4)}function zm(){window.Appli&&Appli.quitter?Appli.quitter():rr==="win"&&(fetch("/quitter").catch(()=>{}),setTimeout(()=>window.close(),400))}(rr==="win"||rr==="android"||window.Appli)&&Q("#quitApp").classList.remove("hidden");Q("#quitApp").onclick=zm;navigator.xr&&navigator.xr.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(n=>{if(!n)return;let e=Q("#vrPlay");e.style.display="block",e.onclick=()=>{Mn();let t=document.getElementById("VRButton");t&&t.click()}}).catch(()=>{});Kh&&(We.domElement.addEventListener("contextmenu",n=>n.preventDefault()),We.domElement.addEventListener("mousedown",n=>{Ie==="event"&&(n.preventDefault(),n.button===0?Li("L"):n.button===2?Li("R"):n.button===1&&wo())}),addEventListener("mouseup",n=>{n.button===1&&ua()}));var jp={};function Ub(){let n=We.xr.getSession&&We.xr.getSession();if(n)for(let e of n.inputSources){let t=e.gamepad;if(!t)continue;let i=e.handedness,s=!!(t.buttons[5]&&t.buttons[5].pressed);s&&!jp[i]&&(Ie==="menu"?n.end():Ii()),jp[i]=s}}Q("#vrWrap").appendChild(qr.createButton(We));var kc=document.createElement("canvas");kc.width=1024;kc.height=512;var Nb=kc.getContext("2d"),ff=new Yi(kc);ff.colorSpace=Rt;var lr=new Se(new fn(1.5,.75),new An({map:ff,transparent:!0,depthTest:!1}));lr.renderOrder=999;lr.position.set(0,-.38,-1.4);lr.rotation.x=-.25;Tn.add(lr);lr.visible=!1;var ho=null,Vh=0;We.xr.addEventListener("sessionstart",()=>{lr.visible=!0,Q("#touch").classList.add("hidden")});We.xr.addEventListener("sessionend",()=>{lr.visible=!1});var Fb=[0,1].map(n=>{let e=We.xr.getController(n);ir.add(e);let t=new Se(new wt(.05,.05,.14),Gt(n?2001125:15022389));return e.add(t),e.addEventListener("selectstart",()=>Kp(n)),e.addEventListener("squeezestart",()=>{Ie==="event"?wo():Kp(n)}),e.addEventListener("squeezeend",()=>ua()),e.userData={py:null,dir:0,ext:0},e});function Kp(n){if(Mn(),Ie==="event")Li(n?"R":"L");else if(Ie==="menu")Fc();else if(Ie==="lobby"&&ye.host)cf();else if(Ie==="brief")Vc();else if(Ie==="results"||Ie==="final"){let e=Q("#rBtns button");e&&!/Menu|Quitter/.test(e.textContent)&&e.click()}}function Ob(){!We.xr.isPresenting||Ie!=="event"||Fb.forEach((n,e)=>{let t=n.userData,i=n.position.y;if(t.py==null){t.py=i,t.ext=i;return}let s=i-t.py;t.py=i;let r=s>.003?1:s<-.003?-1:0;r&&r!==t.dir&&(t.dir!==0&&Math.abs(i-t.ext)>.07&&Li(e?"R":"L"),t.dir=r,t.ext=i)})}function Bb(){let n=Nb;if(n.clearRect(0,0,1024,512),n.fillStyle="rgba(8,16,40,.78)",n.beginPath(),n.roundRect(0,0,1024,512,36),n.fill(),n.textAlign="center",n.fillStyle="#ffd54f",n.font="bold 46px Arial",ho&&oa()<ho.until)n.font="bold 90px Impact,Arial",n.fillText(ho.t,512,200),n.fillStyle="#fff",n.font="bold 36px Arial",n.fillText(ho.s.slice(0,48),512,290);else if(Ie==="menu"||Ie==="lobby")n.fillText("ATHL\xC9TISME",512,80),n.fillStyle="#fff",n.font="34px Arial",n.fillText(`${jn} \xB7 ${In[yn].nom}`,512,160),n.fillText(Ie==="lobby"?ye.host?"G\xE2chette : lancer la partie":"En attente de l\u2019h\xF4te\u2026":`Mode : ${Ln==="deca"?"D\xE9cathlon":At[Rs].nom}`,512,230),Ie==="menu"&&n.fillText("G\xE2chette : jouer seul",512,300),n.font="26px Arial",n.fillStyle="#b8c7ee",n.fillText("Courir : g\xE2chettes G/D en alternance ou balancer les bras \xB7 Grip = action",512,400),n.fillText("B ou Y : menu, puis quitter la r\xE9alit\xE9 virtuelle",512,445);else if(Ie==="results"||Ie==="final"||Ie==="wait")n.fillText(Q("#rTitle").textContent.slice(0,40),512,70),n.font="32px Arial",n.fillStyle="#fff",n.textAlign="left",[...Q("#rBody").querySelectorAll("table:first-child tr")].slice(1,7).forEach((e,t)=>{n.fillText(e.innerText.replace(/\s+/g,"  ").slice(0,52),60,140+t*48)}),n.textAlign="center",n.fillStyle="#ffd54f",n.font="28px Arial",n.fillText(Ie==="wait"?"En attente des autres\u2026":"G\xE2chette : continuer",512,480);else if(He){n.fillText(At[He.id].ic+" "+At[He.id].nom,512,62),n.fillStyle="#fff",n.font="bold 64px Impact,Arial",n.fillText(De.main||"",512,145),De.msg&&(n.fillStyle="#ffeb3b",n.font="bold 60px Impact,Arial",De.msg.split(`
`).forEach((t,i)=>n.fillText(t,512,235+i*64))),De.speed!=null&&(n.fillStyle="#223",n.fillRect(212,370,600,26),n.fillStyle="#4caf50",n.fillRect(212,370,600*De.speed,26),n.fillStyle="#fff",n.font="24px Arial",n.fillText(De.speedLabel,512,360)),De.stam!=null&&(n.fillStyle="#223",n.fillRect(212,410,600,16),n.fillStyle="#ffb300",n.fillRect(212,410,600*De.stam,16)),De.angle!=null&&(n.fillStyle="#ffd54f",n.font="bold 44px Arial",n.fillText("Angle "+Math.round(De.angle)+"\xB0 (id\xE9al \u2248 "+De.opt+"\xB0)",512,470));let e=Ac(He.id);n.font="24px Arial",n.fillStyle="#b8c7ee",n.fillText(e?`Record : ${Ri(He.id,e.score)} \u2014 ${e.joueur}`:"Pas encore de record",512,500)}ff.needsUpdate=!0}var Qp=performance.now(),em=0;function zb(){let n=innerWidth/innerHeight;n!==em&&(em=n,Tn.fov=n<1?Math.min(100,2*Math.atan(Math.tan(30*Math.PI/180)/n)*180/Math.PI*.85):60,Tn.updateProjectionMatrix())}We.setAnimationLoop(()=>{We.xr.isPresenting||zb();let n=performance.now(),e=Math.min(.05,(n-Qp)/1e3);Qp=n,Ie==="menu"||Ie==="lobby"?Fm(e):(Ie==="event"||Ie==="wait")&&He?He.update(e):(Ie==="results"||Ie==="final")&&jh.forEach((t,i)=>It(t.obj,i===0?"joy":"idle")),Db(),Ub(),Ob(),db(e),mb(e),We.xr.isPresenting&&(Vh-=e,Vh<=0&&(Vh=.1,Bb())),ib(e)});hf();Hc();ts();tm();Fm(0);of();var Hb={100:{but:"Cours 100 m le plus vite possible.",etapes:["Attends le coup de pistolet \xAB PARTEZ ! \xBB. Si tu appuies avant : faux d\xE9part, +0,20 s.","Alterne {LR} le plus vite possible : plus tu alternes vite, plus tu cours vite."],astuce:"Le chrono s\u2019arr\xEAte quand tu franchis la ligne d\u2019arriv\xE9e."},400:{but:"Fais un tour de piste complet le plus vite possible.",etapes:["Attends le coup de pistolet, puis alterne {LR}.","Surveille la barre d\u2019endurance (en bas \xE0 gauche) : si elle se vide, tu ralentis beaucoup."],astuce:"Ne tape pas au maximum tout le temps : garde des forces pour la derni\xE8re ligne droite."},"110h":{but:"Cours 110 m en sautant les 10 haies.",etapes:["Alterne {LR} pour courir.","Appuie sur {A} environ 2 m\xE8tres avant chaque haie pour sauter."],astuce:"Une haie touch\xE9e te fait perdre beaucoup de vitesse."},longueur:{but:"Saute le plus loin possible dans le bac \xE0 sable. 3 essais, le meilleur compte.",etapes:["Alterne {LR} pour prendre de l\u2019\xE9lan.","Appuie sur {A} juste AVANT la planche blanche. La jauge \xAB planche \xBB au centre de l\u2019\xE9cran t\u2019aide : vise la zone verte.","Garde {A} appuy\xE9 pour r\xE9gler l\u2019angle (id\xE9al \u2248 40\xB0), puis rel\xE2che pour sauter."],astuce:"Si ton pied d\xE9passe la planche, l\u2019essai est une faute : la mesure part du bord de la planche."},triple:{but:"Encha\xEEne cloche-pied, foul\xE9e et saut. 3 essais.",etapes:["Prends de l\u2019\xE9lan avec {LR}, puis {A} juste avant la planche blanche.","Appuie de nouveau sur {A} au moment o\xF9 tu touches le sol (deux fois).","Au dernier appui, garde {A} appuy\xE9 pour l\u2019angle, puis rel\xE2che."],astuce:"Le bon rythme compte plus que la vitesse : appuie pile \xE0 chaque atterrissage."},hauteur:{but:"Franchis la barre sans la faire tomber. Elle monte apr\xE8s chaque r\xE9ussite.",etapes:["Alterne {LR} pour l\u2019\xE9lan (course en courbe).","Appuie sur {A} sur le rep\xE8re jaune au sol : c\u2019est le point d\u2019appel.","Pendant le saut, appuie sur {A} au sommet pour cambrer le dos au-dessus de la barre."],astuce:"3 \xE9checs de suite et l\u2019\xE9preuve s\u2019arr\xEAte. Tu peux passer une hauteur avec \xAB Passer \xBB."},perche:{but:"Franchis la barre avec la perche. Elle monte apr\xE8s chaque r\xE9ussite.",etapes:["Alterne {LR} pour l\u2019\xE9lan, perche en main.","Appuie sur {A} sur le rep\xE8re jaune pour planter la perche dans le butoir.","Quand tu es en haut, la t\xEAte en bas, appuie sur {A} pour la pouss\xE9e finale."],astuce:"Plus tu arrives vite, plus la perche te propulse haut."},poids:{but:"Lance le poids le plus loin possible. 3 essais.",etapes:["Alterne {LR} pour tourner dans le cercle et prendre de la puissance.","Tu as 3 secondes : apr\xE8s, tu sors du cercle et c\u2019est une faute.","Appuie sur {A} pour lancer : garde-le appuy\xE9 pour l\u2019angle (id\xE9al \u2248 40\xB0), rel\xE2che pour l\xE2cher."],astuce:"Regarde la jauge d\u2019angle \xE0 droite : la zone verte est la meilleure."},disque:{but:"Lance le disque le plus loin possible. 3 essais.",etapes:["Alterne {LR} pour tourner et prendre de la puissance.","Tu as 3 secondes, sinon tu sors du cercle : faute.","{A} maintenu = angle (id\xE9al \u2248 37\xB0), rel\xE2ch\xE9 = lancer."],astuce:"Plus tu tournes vite, plus le disque va loin."},javelot:{but:"Lance le javelot le plus loin possible. 3 essais.",etapes:["Alterne {LR} pour prendre de l\u2019\xE9lan.","Appuie sur {A} AVANT la ligne blanche (la jauge \xAB ligne \xBB t\u2019aide). Si tu la franchis : faute.","Garde {A} appuy\xE9 pour l\u2019angle (id\xE9al \u2248 36\xB0), rel\xE2che pour lancer."],astuce:"Un \xE9lan rapide donne beaucoup de puissance."}};function kb(){return We.xr.isPresenting?{LR:"les g\xE2chettes gauche et droite (ou balance les bras)",A:"le bouton grip"}:qn.pad?{LR:"LB et RB",A:"A"}:matchMedia("(pointer:coarse)").matches?{LR:"les boutons G et D",A:"ACTION"}:{LR:"les fl\xE8ches \u2190 et \u2192 (ou Q et D)",A:"Espace"}}var wc=_t("ath_brief")==="0",xc=null,Vb={100:[Ye/2-104,2.5,6,Ye/2-96,1,0],400:[Ye/2-6,2.5,8,Ye/2+6,1,2],"110h":[Ye/2-114,2.2,5,Ye/2-100,1,1],longueur:[ef-8,3,Yn+8,bs+4,.5,Yn],triple:[yc-8,3,Yn+8,bs,.5,Yn],hauteur:[Jn-6,3,Ci+8,Jn,1.4,Ci],perche:[kt-8,4,ui+10,kt+1,2.5,ui],poids:[at.x-5,3,at.z+8,at.x+8,1,at.z],disque:[at.x-5,3,at.z+8,at.x+8,1,at.z],javelot:[Ji-12,3,Ki+9,Ji+10,1,Ki]};function bo(n,e,t){let i=ge.events[n],s=At[i],r=Hb[i],a=kb(),o=u=>bt(u).replace("{LR}","<b>"+a.LR+"</b>").replace("{A}","<b>"+a.A+"</b>");if(wc&&!t){e&&e();return}Ie="brief",xc=e,is("brief"),document.body.classList.add("playing"),Q("#quit").classList.remove("hidden"),Cc(),Oc(),ns.visible=!1,ge.players.forEach(u=>u.obj.visible=!1);let l=Vb[i];l&&(di(...l,2),of()),Q("#bTitle").textContent=s.ic+" "+s.nom,Q("#bSub").textContent=ge.mode==="deca"?`D\xE9cathlon \xB7 \xE9preuve ${n+1} / 10`:"\xC9preuve individuelle",Q("#bBut").textContent=r.but,Q("#bSteps").innerHTML=r.etapes.map(u=>"<li>"+o(u)+"</li>").join(""),Q("#bTip").innerHTML="\u{1F4A1} "+o(r.astuce);let c=Q("#bGo");c.disabled=!!t,c.textContent=t?"En attente de l\u2019h\xF4te\u2026":"C\u2019est parti ! ("+(a.A==="Espace"?"Entr\xE9e":a.A)+")",Q("#bOff").checked=wc,Pi("menu")}function Vc(){if(Ie!=="brief"||!xc)return;let n=xc;xc=null,Mn(),n()}Q("#bGo").onclick=Vc;Q("#bOff").onchange=n=>{wc=n.target.checked,_t("ath_brief",wc?"0":"1")};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
