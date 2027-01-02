var E0=Object.defineProperty;var C0=(i,e)=>{for(var t in e)E0(i,t,{get:e[t],enumerable:!0})};var Ed=0,ih=1,Cd=2;var ws=1,Rd=2,Ar=3,vi=0,nn=1,qt=2,As=0,Er=1,Es=2,sh=3,rh=4,Cl=5;var Cs=100,Id=101,Pd=102,Ld=103,Nd=104,Dd=200,Rl=201,Ud=202,Fd=203,oh=204,Wo=205,Od=206,Bd=207,zd=208,kd=209,Gd=210,Vd=211,Hd=212,Wd=213,qd=214,$a=0,Ja=1,Ka=2,lr=3,ja=4,Qa=5,el=6,tl=7,ah=0,Xd=1,Yd=2,zn=0,lh=1,ch=2,uh=3,hh=4,fh=5,dh=6,ph=7,Hu="attached",Zd="detached",mh=300,Di=301,Ki=302,qo=303,Xo=304,cr=1e3,ui=1001,nl=1002,Gt=1003,Il=1004;var gh=1005;var gn=1006,$d=1007;var Ui=1008;var hn=1009,xh=1010,vh=1011,Cr=1012,Pl=1013,Pn=1014,fn=1015,Ln=1016,Ll=1017,Nl=1018,Rs=1020,_h=35902,yh=35899,bh=1021,Mh=1022,kn=1023,hi=1026,_i=1027,Dl=1028,Ul=1029,ji=1030,Fl=1031;var Ol=1033,Yo=33776,Zo=33777,$o=33778,Jo=33779,Bl=35840,zl=35841,kl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,ql=37488,Xl=37489,Ko=37490,Yl=37491,Zl=37808,$l=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,uc=36495,hc=36283,fc=36284,jo=36285,dc=36286;var ho=2300,il=2301,Xa=2302,Wu=2303,qu=2400,Xu=2401,Yu=2402;var Jd=3200;var pc=0,Kd=1,Fi="",Ut="srgb",fo="srgb-linear",po="linear",wt="srgb";var Ya=7680;var jd=519,Qd=512,ep=513,tp=514,Sh=515,np=516,ip=517,Th=518,wh=519,Ah=35044,Eh=35048;var Ch="300 es",Fn=2e3,ur=2001;function R0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var I0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(I0.Float16Array=Float16Array);function P0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=hr("canvas");return i.style.display="block",i}var Bf={},fr=null;function mo(...i){let e="THREE."+i.shift();fr?fr("log",e,...i):console.log(e,...i)}function rp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=rp(i);let e="THREE."+i.shift();if(fr)fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=rp(i);let e="THREE."+i.shift();if(fr)fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){let e=i.join(" ");e in Bf||(Bf[e]=!0,Xe(...i))}function op(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ap={[$a]:$a,[Ka]:el,[ja]:ja,[lr]:Qa,[Ja]:Ja,[el]:Ka,[tl]:tl,[Qa]:lr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var du=Math.PI/180,go=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function L0(i,e){return(i%e+e)%e}function pu(i,e,t){return(1-t)*i+t*e}function mc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+v*a;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mu.copy(this).projectOnVector(e),this.sub(mu)}reflect(e){return this.sub(mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new X,zf=new xn,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],M=s[4],b=s[7],A=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+l*A,r[3]=o*m+a*M+l*S,r[6]=o*g+a*b+l*x,r[1]=c*v+u*_+h*A,r[4]=c*m+u*M+h*S,r[7]=c*g+u*b+h*x,r[2]=f*v+d*_+p*A,r[5]=f*m+d*M+p*S,r[8]=f*g+d*b+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=h*v,e[1]=(s*c-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gu=new Qe,kf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N0(){let i={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fo]:{primaries:e,whitePoint:n,transfer:po,toXYZ:kf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:kf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var vt=N0();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=hr("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var U0=0,vu=new X,ln=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=gn,o=Ui,a=kn,l=hn,c=i.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Oi(),this.name="",this.source=new dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=mh;ln.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,b=(d+1)/2,A=(g+1)/2,S=(u+f)/4,x=(h+v)/4,y=(p+m)/4;return M>b&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-v)/_,this.z=(f-u)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xo=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f+v*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,v=c*h;t[0]=f-v*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,v=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,O0)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),pa.crossVectors(An,Vi),s[0]=Vi.x,s[4]=pa.x,s[8]=An.x,s[1]=Vi.y,s[5]=pa.y,s[9]=An.y,s[2]=Vi.z,s[6]=pa.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],M=n[7],b=n[11],A=n[15],S=s[0],x=s[4],y=s[8],D=s[12],P=s[1],N=s[5],V=s[9],k=s[13],Y=s[2],Z=s[6],R=s[10],I=s[14],O=s[3],L=s[7],B=s[11],q=s[15];return r[0]=o*S+a*P+l*Y+c*O,r[4]=o*x+a*N+l*Z+c*L,r[8]=o*y+a*V+l*R+c*B,r[12]=o*D+a*k+l*I+c*q,r[1]=u*S+h*P+f*Y+d*O,r[5]=u*x+h*N+f*Z+d*L,r[9]=u*y+h*V+f*R+d*B,r[13]=u*D+h*k+f*I+d*q,r[2]=p*S+v*P+m*Y+g*O,r[6]=p*x+v*N+m*Z+g*L,r[10]=p*y+v*V+m*R+g*B,r[14]=p*D+v*k+m*I+g*q,r[3]=_*S+M*P+b*Y+A*O,r[7]=_*x+M*N+b*Z+A*L,r[11]=_*y+M*V+b*R+A*B,r[15]=_*D+M*k+b*I+A*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*d-c*f,M=a*d-c*h,b=a*f-l*h,A=o*d-c*u,S=o*f-l*u,x=o*h-a*u;return t*(v*_-m*M+g*b)-n*(p*_-m*A+g*S)+s*(p*M-v*A+g*x)-r*(p*b-v*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,M=t*l-s*o,b=t*c-r*o,A=n*l-s*a,S=n*c-r*a,x=s*c-r*l,y=u*v-h*p,D=u*m-f*p,P=u*g-d*p,N=h*m-f*v,V=h*g-d*v,k=f*g-d*m,Y=_*k-M*V+b*N+A*P-S*D+x*y;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/Y;return e[0]=(a*k-l*V+c*N)*Z,e[1]=(s*V-n*k-r*N)*Z,e[2]=(v*x-m*S+g*A)*Z,e[3]=(f*S-h*x-d*A)*Z,e[4]=(l*P-o*k-c*D)*Z,e[5]=(t*k-s*P+r*D)*Z,e[6]=(m*b-p*x-g*M)*Z,e[7]=(u*x-f*b+d*M)*Z,e[8]=(o*V-a*P+c*y)*Z,e[9]=(n*P-t*V-r*y)*Z,e[10]=(p*S-v*b+g*_)*Z,e[11]=(h*b-u*S-d*_)*Z,e[12]=(a*D-o*N-l*y)*Z,e[13]=(t*N-n*D+s*y)*Z,e[14]=(v*M-p*A-m*_)*Z,e[15]=(u*A-h*M+f*_)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,v=o*u,m=o*h,g=a*h,_=l*c,M=l*u,b=l*h,A=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*A,s[1]=(d+b)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(f+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,u=1/a,h=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Fn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Fn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ur)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Fn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Fn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===ur)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new X,Zn=new qe,F0=new X(0,0,0),O0=new X(1,1,1),Vi=new X,pa=new X,An=new X,Vf=new qe,Hf=new xn,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},B0=0,Wf=new X,Ws=new xn,wi=new qe,ma=new X,Kr=new X,z0=new X,k0=new xn,qf=new X(1,0,0),Xf=new X(0,1,0),Yf=new X(0,0,1),Zf={type:"added"},G0={type:"removed"},qs={type:"childadded",child:null},_u={type:"childremoved",child:null},yu=!0,bu=!0,en=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Mn,n=new xn,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Qe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=yu,this.matrixWorldAutoUpdate=bu,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Kr,ma,this.up):wi.lookAt(ma,Kr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(wi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zf),qs.child=e,this.dispatchEvent(qs),qs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),_u.child=e,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zf),qs.child=e,this.dispatchEvent(qs),qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bu=e}};en.DEFAULT_UP=new X(0,1,0);var kt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},V0={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Mu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=L0(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mu(o,r,e+1/3),this.g=Mu(o,r,e),this.b=Mu(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return vt.workingToColorSpace(an.copy(this),e),Math.round(ut(an.r*255,0,255))*65536+Math.round(ut(an.g*255,0,255))*256+Math.round(ut(an.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ut){vt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(fs),$n.s===0&&($n.h=fs.h),fs.s===0&&(fs.h=$n.h);let n=pu($n.h,fs.h,t),s=pu($n.s,fs.s,t),r=pu($n.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ke;ke.NAMES=up;var vs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new X,Ai=new X,Su=new X,Ei=new X,Xs=new X,Ys=new X,$f=new X,Tu=new X,wu=new X,Au=new X,Eu=new it,Cu=new it,Ru=new it,mr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ai.subVectors(n,t),Su.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ai),l=Jn.dot(Su),c=Ai.dot(Ai),u=Ai.dot(Su),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eu.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Eu.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,n),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eu,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ai.subVectors(e,t),Jn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Jn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),Ys.subVectors(r,n),Tu.subVectors(e,n);let l=Xs.dot(Tu),c=Ys.dot(Tu);if(l<=0&&c<=0)return t.copy(n);wu.subVectors(e,s);let u=Xs.dot(wu),h=Ys.dot(wu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Xs,o);Au.subVectors(e,r);let d=Xs.dot(Au),p=Ys.dot(Au);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ys,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return $f.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector($f,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Xs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jr),xa.subVectors(this.max,jr),Zs.subVectors(e.a,jr),$s.subVectors(e.b,jr),Js.subVectors(e.c,jr),!Iu(H0,Zs,$s,Js,xa)))return!1;Hi.subVectors($s,Zs),Wi.subVectors(Js,$s),ds.subVectors(Zs,Js);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return Iu(t,Zs,$s,Js,xa)?(va.crossVectors(Hi,Wi),t=[va.x,va.y,va.z],Iu(t,Zs,$s,Js,xa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new X,new X,new X,new X,new X,new X,new X,new X],Kn=new X,ga=new jn,Zs=new X,$s=new X,Js=new X,Hi=new X,Wi=new X,ds=new X,jr=new X,xa=new X,va=new X,ps=new X,H0=[1,0,0,0,1,0,0,0,1];function Iu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Zt=new X,_a=new ue,W0=0,_t=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.array)}};var gr=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},q0=new jn,Qr=new X,Pu=new X,di=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);let t=Qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Pu)),this.expandByPoint(Qr.copy(e.center).sub(Pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X0=0,Un=new qe,Lu=new en,Ks=new X,En=new jn,eo=new jn,li=new X,ya=new X,ba=new X,Ct=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R0(e)?xr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(ya.addVectors(this.boundingBox.min,En.min),ba.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ya),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(ya.addVectors(En.min,eo.min),ba.addVectors(En.max,eo.max),En.expandByPoint(ya),En.expandByPoint(ba)):(En.expandByPoint(eo.min),En.expandByPoint(eo.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)li.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),li.add(Ks)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new X,l[D]=new X;let u=new X,h=new X,f=new X,d=new ue,p=new ue,v=new ue,m=new X,g=new X;function _(D,P,N){c[D]=c[P]=c[N]=1,u.fromBufferAttribute(n,D),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),v.fromBufferAttribute(r,N),h.sub(u),f.sub(u),p.sub(d),v.sub(d);let V=1/(p.x*v.y-v.x*p.y);isFinite(V)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(V),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(V),a[D].add(m),a[P].add(m),a[N].add(m),l[D].add(g),l[P].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let D=0,P=M.length;D<P;++D){let N=M[D],V=N.start,k=N.count;for(let Y=V,Z=Math.min(e.count,V+k);Y<Z;Y+=3)_(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}let b=new X,A=new X,S=new X,x=new X;function y(D){S.fromBufferAttribute(s,D),x.copy(S);let P=a[D];b.copy(P),b.sub(S.multiplyScalar(S.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,P);let V=A.dot(l[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,V)}for(let D=0,P=n.count;D<P;++D)c[D]&&y(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,u=new X,h=new X;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)li.fromBufferAttribute(e,t),li.normalize(),e.setXYZ(t,li.x,li.y,li.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new _t(f,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new X,pi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.data.array)}},Nu=new X,Y0=new X,Z0=new Qe,Cn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nu.subVectors(n,t).cross(Y0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z0.getNormalMatrix(e),s=this.coplanarPoint(Nu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$0=0,Li=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Er,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=Wo,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vr=class extends Li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,to=new X,Qs=new X,er=new X,tr=new ue,no=new ue,hp=new qe,Ma=new X,io=new X,Sa=new X,Kf=new ue,Du=new ue,jf=new ue,_o=class extends en{constructor(e=new vr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Pi(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new pi(n,3,0,!1)),js.setAttribute("uv",new pi(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ta(Ma.set(-.5,-.5,0),er,o,Qs,s,r),Ta(io.set(.5,-.5,0),er,o,Qs,s,r),Ta(Sa.set(.5,.5,0),er,o,Qs,s,r),Kf.set(0,0),Du.set(1,0),jf.set(1,1);let a=e.ray.intersectTriangle(Ma,io,Sa,!1,to);if(a===null&&(Ta(io.set(-.5,.5,0),er,o,Qs,s,r),Du.set(0,1),a=e.ray.intersectTriangle(Ma,Sa,io,!1,to),a===null))return;let l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:mr.getInterpolation(to,Ma,io,Sa,Kf,Du,jf,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ta(i,e,t,n,s,r){tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(no.x=r*tr.x-s*tr.y,no.y=s*tr.x+r*tr.y):no.copy(tr),i.copy(e),i.x+=no.x,i.y+=no.y,i.applyMatrix4(hp)}var Ri=new X,Uu=new X,wa=new X,Aa=new X,yo=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uu.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(Uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=Aa.dot(this.direction),l=-Aa.dot(wa),c=Aa.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let v=1/u;h*=v,f*=v,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Uu).addScaledVector(wa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(u),x,y,D,P,N,V,k,Y,Z,R,I,O;if(b>=A&&b>=S?(D=l,V=h,Z=p,O=g,l>=0?(x=c,y=u,P=f,N=d,k=v,Y=m,R=_,I=M):(x=u,y=c,P=d,N=f,k=m,Y=v,R=M,I=_)):A>=S?(D=c,V=f,Z=v,O=_,c>=0?(x=u,y=l,P=d,N=h,k=m,Y=p,R=M,I=g):(x=l,y=u,P=h,N=d,k=p,Y=m,R=g,I=M)):(D=u,V=d,Z=m,O=M,u>=0?(x=l,y=c,P=h,N=f,k=p,Y=v,R=g,I=_):(x=c,y=l,P=f,N=h,k=v,Y=p,R=_,I=g)),D===0)return null;let L=x/D,B=y/D,q=1/D,$=P-L*V,se=N-B*V,G=k-L*Z,te=Y-B*Z,re=R-L*O,Se=I-B*O,pe=re*te-Se*G,me=$*Se-se*re,ft=G*se-te*$;if(s){if(pe<0||me<0||ft<0)return null}else if((pe<0||me<0||ft<0)&&(pe>0||me>0||ft>0))return null;let He=pe+me+ft;if(He===0)return null;let Ye=q*(pe*V+me*Z+ft*O);return(He>0?Ye<0:Ye>0)?null:this.at(Ye/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new qe,ms=new yo,Ea=new di,ed=new X,Ca=new X,Ra=new X,Ia=new X,td=new X,nd=new X,id=new X,Pa=new ue,La=new ue,Na=new ue,Fu=new it,Da=new it,sd=new X,Ua=new X,at=class extends en{constructor(e=new Ct,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Da.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Fu.fromBufferAttribute(o[c],t),a?Da.addScaledVector(Fu,h):Da.addScaledVector(Fu.sub(n),h))}n.add(Da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Ea.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ea,ed)===null||ms.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=M;b<A;b+=3){let S=a.getX(b),x=a.getX(b+1),y=a.getX(b+2);s=Fa(this,g,e,n,c,u,h,S,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);s=Fa(this,o,e,n,c,u,h,_,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=_,A=M;b<A;b+=3){let S=b,x=b+1,y=b+2;s=Fa(this,g,e,n,c,u,h,S,x,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,M=m+1,b=m+2;s=Fa(this,o,e,n,c,u,h,_,M,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function J0(i,e,t,n,s,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===vi,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ca),i.getVertexAttribute("position",l,Ra),i.getVertexAttribute("position",c,Ia);let u=J0(i,e,t,n,Ca,Ra,Ia,sd);if(u){let h=new X;mr.getBarycoord(sd,Ca,Ra,Ia,h),s&&(i.getVertexAttribute("uv",a,Pa),i.getVertexAttribute("uv",l,La),i.getVertexAttribute("uv",c,Na),u.uv=new ue().addScaledVector(Pa,h.x).addScaledVector(La,h.y).addScaledVector(Na,h.z)),r&&(i.getVertexAttribute("uv1",a,Pa),i.getVertexAttribute("uv1",l,La),i.getVertexAttribute("uv1",c,Na),u.uv1=new ue().addScaledVector(Pa,h.x).addScaledVector(La,h.y).addScaledVector(Na,h.z)),o&&(i.getVertexAttribute("normal",a,td),i.getVertexAttribute("normal",l,nd),i.getVertexAttribute("normal",c,id),u.normal=new X().addScaledVector(td,h.x).addScaledVector(nd,h.y).addScaledVector(id,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new X,materialIndex:0};mr.getNormal(Ca,Ra,Ia,f.normal),u.face=f,u.barycoord=h}return u}var so=new it,rd=new it,od=new it,ad=new it,ro=new it,Oa=new X,Ou=new di,ld=new qe,Bu=new yo,bo=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hu,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ou.copy(this.boundingSphere),Ou.applyMatrix4(s),e.ray.intersectsSphere(Ou)!==!1&&(ld.copy(s).invert(),Bu.copy(e.ray).applyMatrix4(ld),!(this.boundingBox!==null&&Bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bu)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ro.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ro),n.x=ro.x,n.y=ro.y,n.z=ro.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rd.fromBufferAttribute(s.attributes.skinIndex,e),od.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(so.copy(t),t.set(0,0,0,0)):(so.set(t.x,t.y,t.z,1),t.set(0,0,0)),so.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=od.getComponent(r);if(o!==0){let a=rd.getComponent(r);ad.copy(so).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(ad,o)}}return t.isVector4&&(t.w=so.w),t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ni=class extends ln{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,u=Gt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cd=new qe,K0=new qe,Mo=class i{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:K0;cd.multiplyMatrices(a,t[r]),cd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ni(t,e,e,kn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Xe("Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Qn=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new qe,ud=new qe,Ba=[],hd=new jn,j0=new qe,oo=new at,ao=new di,So=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),hd.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),ao.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oo.geometry=this.geometry,oo.material=this.material,oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(n),e.ray.intersectsSphere(ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),ud.multiplyMatrices(n,nr),oo.matrixWorld=ud,oo.raycast(e,Ba);for(let o=0,a=Ba.length;o<a;o++){let l=Ba[o];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,Dl,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new di,Q0=new ue(.5,.5),za=new X,Xi=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,o=new Cn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],M=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-o,d-u,g-p,A-_).normalize(),s[1].setComponents(c+o,d+u,g+p,A+_).normalize(),s[2].setComponents(c+a,d+h,g+v,A+M).normalize(),s[3].setComponents(c-a,d-h,g-v,A-M).normalize(),n)s[4].setComponents(l,f,m,b).normalize(),s[5].setComponents(c-l,d-f,g-m,A-b).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-b).normalize(),t===Fn)s[5].setComponents(c+l,d+f,g+m,A+b).normalize();else if(t===ur)s[5].setComponents(l,f,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Q0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new qe,al=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xi),n[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var To=class extends ln{constructor(e=[],t=Di,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cn=class extends ln{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class extends ln{constructor(e,t,n=Pn,s,r,o,a=Gt,l=Gt,c,u=hi,h=1){if(u!==hi&&u!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends ei{constructor(e,t=Pn,n=Di,s,r,o=Gt,a=Gt,l,c=hi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function p(v,m,g,_,M,b,A,S,x,y,D){let P=b/x,N=A/y,V=b/2,k=A/2,Y=S/2,Z=x+1,R=y+1,I=0,O=0,L=new X;for(let B=0;B<R;B++){let q=B*N-k;for(let $=0;$<Z;$++){let se=$*P-V;L[v]=se*_,L[m]=q*M,L[g]=Y,c.push(L.x,L.y,L.z),L[v]=0,L[m]=0,L[g]=S>0?1:-1,u.push(L.x,L.y,L.z),h.push($/x),h.push(1-B/y),I+=1}}for(let B=0;B<y;B++)for(let q=0;q<x;q++){let $=f+q+Z*B,se=f+q+Z*(B+1),G=f+(q+1)+Z*(B+1),te=f+(q+1)+Z*B;l.push($,se,te),l.push(se,G,te),O+=6}a.addGroup(d,O,D),d+=O,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _s=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new X,u=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},gi=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,v=[],m=n/2,g=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function _(){let b=new X,A=new X,S=0,x=(t-e)/n;for(let y=0;y<=r;y++){let D=[],P=y/r,N=P*(t-e)+e;for(let V=0;V<=s;V++){let k=V/s,Y=k*l+a,Z=Math.sin(Y),R=Math.cos(Y);A.x=N*Z,A.y=-P*n+m,A.z=N*R,h.push(A.x,A.y,A.z),b.set(Z,x,R).normalize(),f.push(b.x,b.y,b.z),d.push(k,1-P),D.push(p++)}v.push(D)}for(let y=0;y<s;y++)for(let D=0;D<r;D++){let P=v[D][y],N=v[D+1][y],V=v[D+1][y+1],k=v[D][y+1];(e>0||D!==0)&&(u.push(P,N,k),S+=3),(t>0||D!==r-1)&&(u.push(N,V,k),S+=3)}c.addGroup(g,S,0),g+=S}function M(b){let A=p,S=new ue,x=new X,y=0,D=b===!0?e:t,P=b===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),p++;let N=p;for(let V=0;V<=s;V++){let Y=V/s*l+a,Z=Math.cos(Y),R=Math.sin(Y);x.x=D*R,x.y=m*P,x.z=D*Z,h.push(x.x,x.y,x.z),f.push(0,P,0),S.x=Z*.5+.5,S.y=R*.5*P+.5,d.push(S.x,S.y),p++}for(let V=0;V<s;V++){let k=A+V,Y=N+V;b===!0?u.push(Y,Y+1,k):u.push(Y+1,Y,k),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],o=[],a=new X,l=new qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ut(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ut(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends Rn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends yr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var dd=new X,pd=new X,zu=new Rh,ku=new Rh,Gu=new Rh,cl=class extends Rn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(pd.subVectors(s[0],s[1]).add(s[0]),c=pd);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=dd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),zu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,v,m),ku.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,v,m),Gu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),ku.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Gu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(zu.calc(l),ku.calc(l),Gu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function md(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function eg(i,e){let t=1-i;return t*t*e}function tg(i,e){return 2*(1-i)*i*e}function ng(i,e){return i*i*e}function co(i,e,t,n){return eg(i,e)+tg(i,t)+ng(i,n)}function ig(i,e){let t=1-i;return t*t*t*e}function sg(i,e){let t=1-i;return 3*t*t*i*e}function rg(i,e){return 3*(1-i)*i*i*e}function og(i,e){return i*i*i*e}function uo(i,e,t,n,s){return ig(i,e)+sg(i,t)+rg(i,n)+og(i,s)}var Eo=class extends Rn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Rn{constructor(e=new X,t=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(e,s.x,r.x,o.x,a.x),uo(e,s.y,r.y,o.y,a.y),uo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends Rn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Rn{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Rn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(co(e,s.x,r.x,o.x),co(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Rn{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(co(e,s.x,r.x,o.x),co(e,s.y,r.y,o.y),co(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(md(a,l.x,c.x,u.x,h.x),md(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Zu=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:cl,CubicBezierCurve:Eo,CubicBezierCurve3:ul,EllipseCurve:yr,LineCurve:Co,LineCurve3:hl,QuadraticBezierCurve:Ro,QuadraticBezierCurve3:fl,SplineCurve:Io}),dl=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Zu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Po=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ro(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Io(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new yr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yi=class extends Po{constructor(e){super(e),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Po().fromJSON(s))}return this}};function ag(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=fg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Lo(r,o,t,a,l,c,0),o}function fp(i,e,t,n,s){let r;if(s===Sg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=gd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=gd(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(Do(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||zt(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&xg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?cg(i,n,s,r):lg(i)){e.push(l.i,i.i,c.i),Do(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ug(ys(i),e),Lo(i,e,t,n,s,r,2)):o===2&&hg(i,e,t,n,s,r):Lo(ys(i),e,t,n,s,r,1);break}}}function lg(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&lo(s,a,r,l,o,c,p.x,p.y)&&zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function cg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(zt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),v=Math.max(a,l,c),m=Math.max(u,h,f),g=$u(d,p,e,t,n),_=$u(v,m,e,t,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&lo(a,u,l,h,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&lo(a,u,l,h,c,f,b.x,b.y)&&zt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&lo(a,u,l,h,c,f,M.x,M.y)&&zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&lo(a,u,l,h,c,f,b.x,b.y)&&zt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ug(i,e){let t=i;do{let n=t.prev,s=t.next.next;!br(n,s)&&pp(n,t,t.next,s)&&No(n,s)&&No(s,n)&&(e.push(n.i,t.i,s.i),Do(t),Do(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function hg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yg(o,a)){let l=mp(o,a);o=ys(o,o.next),l=ys(l,l.next),Lo(o,e,t,n,s,r,0),Lo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function fg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=fp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(_g(c))}s.sort(dg);for(let r=0;r<s.length;r++)t=pg(s[r],t);return t}function dg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function pg(i,e){let t=mg(i,e);if(!t)return e;let n=mp(t,i);return ys(n,n.next),ys(t,t.next)}function mg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);No(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&gg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function gg(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function xg(i,e,t,n){let s=i;do s.z===0&&(s.z=$u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vg(s)}function vg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _g(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function lo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&dp(i,e,t,n,s,r,o,a)}function yg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bg(i,e)&&(No(i,e)&&No(e,i)&&Mg(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||br(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function pp(i,e,t,n){let s=Ga(zt(i,e,t)),r=Ga(zt(i,e,n)),o=Ga(zt(t,n,i)),a=Ga(zt(t,n,e));return!!(s!==r&&o!==a||s===0&&ka(i,t,e)||r===0&&ka(i,n,e)||o===0&&ka(t,i,n)||a===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ga(i){return i>0?1:i<0?-1:0}function bg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function No(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function Mg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mp(i,e){let t=Ju(i.i,i.x,i.y),n=Ju(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gd(i,e,t,n){let s=Ju(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ju(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ku=class{static triangulate(e,t,n=2){return ag(e,t,n)}},xs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xd(e),vd(n,e);let o=e.length;t.forEach(xd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,vd(n,t[l]);let a=Ku.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function xd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var bs=class i extends Ct{constructor(e=new Yi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Tg,M,b=!1,A,S,x,y;if(g){M=g.getSpacedPoints(u),b=!0,f=!1;let le=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,le),S=new X,x=new X,y=new X}f||(m=0,d=0,p=0,v=0);let D=a.extractPoints(c),P=D.shape,N=D.holes;!xs.isClockWise(P)&&(P=P.reverse());for(let le=0,be=N.length;le<be;le++){let ve=N[le];xs.isClockWise(ve)&&(N[le]=ve.reverse())}function k(le){let ve=10000000000000001e-36,De=le[0];for(let Ee=1;Ee<=le.length;Ee++){let nt=Ee%le.length,Ve=le[nt],dt=Ve.x-De.x,gt=Ve.y-De.y,Mt=dt*dt+gt*gt,W=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(De.x),Math.abs(De.y)),Xt=ve*W*W;if(Mt<=Xt){le.splice(nt,1),Ee--;continue}De=Ve}}k(P),N.forEach(k);let Y=N.length,Z=P;for(let le=0;le<Y;le++){let be=N[le];P=P.concat(be)}function R(le,be,ve){return be||$e("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,ve)}let I=P.length;function O(le,be,ve){let De,Ee,nt,Ve=le.x-be.x,dt=le.y-be.y,gt=ve.x-le.x,Mt=ve.y-le.y,W=Ve*Ve+dt*dt,Xt=Ve*Mt-dt*gt;if(Math.abs(Xt)>Number.EPSILON){let pt=Math.sqrt(W),It=Math.sqrt(gt*gt+Mt*Mt),_e=be.x-dt/pt,Vt=be.y+Ve/pt,Ze=ve.x-Mt/It,et=ve.y+gt/It,U=((Ze-_e)*Mt-(et-Vt)*gt)/(Ve*Mt-dt*gt);De=_e+Ve*U-le.x,Ee=Vt+dt*U-le.y;let w=De*De+Ee*Ee;if(w<=2)return new ue(De,Ee);nt=Math.sqrt(w/2)}else{let pt=!1;Ve>Number.EPSILON?gt>Number.EPSILON&&(pt=!0):Ve<-Number.EPSILON?gt<-Number.EPSILON&&(pt=!0):Math.sign(dt)===Math.sign(Mt)&&(pt=!0),pt?(De=-dt,Ee=Ve,nt=Math.sqrt(W)):(De=Ve,Ee=dt,nt=Math.sqrt(W/2))}return new ue(De/nt,Ee/nt)}let L=[];for(let le=0,be=Z.length,ve=be-1,De=le+1;le<be;le++,ve++,De++)ve===be&&(ve=0),De===be&&(De=0),L[le]=O(Z[le],Z[ve],Z[De]);let B=[],q,$=L.concat();for(let le=0,be=Y;le<be;le++){let ve=N[le];q=[];for(let De=0,Ee=ve.length,nt=Ee-1,Ve=De+1;De<Ee;De++,nt++,Ve++)nt===Ee&&(nt=0),Ve===Ee&&(Ve=0),q[De]=O(ve[De],ve[nt],ve[Ve]);B.push(q),$=$.concat(q)}let se;if(m===0)se=xs.triangulateShape(Z,N);else{let le=[],be=[];for(let ve=0;ve<m;ve++){let De=ve/m,Ee=d*Math.cos(De*Math.PI/2),nt=p*Math.sin(De*Math.PI/2)+v;for(let Ve=0,dt=Z.length;Ve<dt;Ve++){let gt=R(Z[Ve],L[Ve],nt);me(gt.x,gt.y,-Ee),De===0&&le.push(gt)}for(let Ve=0,dt=Y;Ve<dt;Ve++){let gt=N[Ve];q=B[Ve];let Mt=[];for(let W=0,Xt=gt.length;W<Xt;W++){let pt=R(gt[W],q[W],nt);me(pt.x,pt.y,-Ee),De===0&&Mt.push(pt)}De===0&&be.push(Mt)}}se=xs.triangulateShape(le,be)}let G=se.length,te=p+v;for(let le=0;le<I;le++){let be=f?R(P[le],$[le],te):P[le];b?(x.copy(A.normals[0]).multiplyScalar(be.x),S.copy(A.binormals[0]).multiplyScalar(be.y),y.copy(M[0]).add(x).add(S),me(y.x,y.y,y.z)):me(be.x,be.y,0)}for(let le=1;le<=u;le++)for(let be=0;be<I;be++){let ve=f?R(P[be],$[be],te):P[be];b?(x.copy(A.normals[le]).multiplyScalar(ve.x),S.copy(A.binormals[le]).multiplyScalar(ve.y),y.copy(M[le]).add(x).add(S),me(y.x,y.y,y.z)):me(ve.x,ve.y,h/u*le)}for(let le=m-1;le>=0;le--){let be=le/m,ve=d*Math.cos(be*Math.PI/2),De=p*Math.sin(be*Math.PI/2)+v;for(let Ee=0,nt=Z.length;Ee<nt;Ee++){let Ve=R(Z[Ee],L[Ee],De);me(Ve.x,Ve.y,h+ve)}for(let Ee=0,nt=N.length;Ee<nt;Ee++){let Ve=N[Ee];q=B[Ee];for(let dt=0,gt=Ve.length;dt<gt;dt++){let Mt=R(Ve[dt],q[dt],De);b?me(Mt.x,Mt.y+M[u-1].y,M[u-1].x+ve):me(Mt.x,Mt.y,h+ve)}}}re(),Se();function re(){let le=s.length/3;if(f){let be=0,ve=I*be;for(let De=0;De<G;De++){let Ee=se[De];ft(Ee[2]+ve,Ee[1]+ve,Ee[0]+ve)}be=u+m*2,ve=I*be;for(let De=0;De<G;De++){let Ee=se[De];ft(Ee[0]+ve,Ee[1]+ve,Ee[2]+ve)}}else{for(let be=0;be<G;be++){let ve=se[be];ft(ve[2],ve[1],ve[0])}for(let be=0;be<G;be++){let ve=se[be];ft(ve[0]+I*u,ve[1]+I*u,ve[2]+I*u)}}n.addGroup(le,s.length/3-le,0)}function Se(){let le=s.length/3,be=0;pe(Z,be),be+=Z.length;for(let ve=0,De=N.length;ve<De;ve++){let Ee=N[ve];pe(Ee,be),be+=Ee.length}n.addGroup(le,s.length/3-le,1)}function pe(le,be){let ve=le.length;for(;--ve>=0;){let De=ve,Ee=ve-1;Ee<0&&(Ee=le.length-1);for(let nt=0,Ve=u+m*2;nt<Ve;nt++){let dt=I*nt,gt=I*(nt+1),Mt=be+De+dt,W=be+Ee+dt,Xt=be+Ee+gt,pt=be+De+gt;He(Mt,W,Xt,pt)}}}function me(le,be,ve){l.push(le),l.push(be),l.push(ve)}function ft(le,be,ve){Ye(le),Ye(be),Ye(ve);let De=s.length/3,Ee=_.generateTopUV(n,s,De-3,De-2,De-1);rt(Ee[0]),rt(Ee[1]),rt(Ee[2])}function He(le,be,ve,De){Ye(le),Ye(be),Ye(De),Ye(be),Ye(ve),Ye(De);let Ee=s.length/3,nt=_.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);rt(nt[0]),rt(nt[1]),rt(nt[3]),rt(nt[1]),rt(nt[2]),rt(nt[3])}function Ye(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function rt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return wg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zu[s.type]().fromJSON(s)),new i(n,e.options)}},Tg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-h),new ue(f,1-p),new ue(v,1-g)]:[new ue(a,1-l),new ue(u,1-h),new ue(d,1-p),new ue(m,1-g)]}};function wg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Uo=class i extends Ct{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new X,f=new ue,d=new X,p=new X,v=new X,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let M=n+_*u*s,b=Math.sin(M),A=Math.cos(M);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*b,h.y=e[S].y,h.z=e[S].x*A,o.push(h.x,h.y,h.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let x=l[3*S+0]*b,y=l[3*S+1],D=l[3*S+0]*A;c.push(x,y,D)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let b=M+_*e.length,A=b,S=b+e.length,x=b+e.length+1,y=b+1;r.push(A,S,y),r.push(x,y,S)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ti=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*f-o;for(let M=0;M<c;M++){let b=M*h-r;p.push(b,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let M=_+c*g,b=_+c*(g+1),A=_+1+c*(g+1),S=_+1+c*g;d.push(M,b,S),d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fo=class i extends Ct{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new X,p=new ue;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,M=_,b=_+n+1,A=_+n+2,S=_+1;a.push(M,b,S),a.push(b,A,S)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xi=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new X,f=new X,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],M=g/n,b=o+M*a,A=e*Math.cos(b),S=Math.sqrt(e*e-A*A),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let D=y/t,P=s+D*r;h.x=-S*Math.cos(P),h.y=A,h.z=S*Math.sin(P),p.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(D+x,1-M),_.push(c++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let M=u[g][_+1],b=u[g][_],A=u[g+1][_],S=u[g+1][_+1];(g!==0||o>0)&&d.push(M,b,S),(g!==n-1||l<Math.PI)&&d.push(b,A,S)}this.setIndex(d),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(v,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class i extends Ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new X,d=new X,p=new X;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(g,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_d(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function _d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ag(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var gp={clone:Is,merge:dn},Eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pc,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oo=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ml=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=e,a=2*t-n;break;case Yu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=e,l=2*n-t;break;case Yu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,b=d*m-d*v;for(let A=0;A!==a;++A)r[A]=g*o[u+A]+_*o[c+A]+M*o[l+A]+b*o[h+A];return r}},vl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},_l=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*f+p*2,_=h[g],M=h[g+1],b=e*f+p*2,A=u[b],S=u[b+1],x=Ig(n,t,_,A,s);r[p]=xp(x,v,M,S,m)}return r}};function xp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ig(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=xp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Rg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Va(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ho:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth;break;case Wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Va(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Va(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&P0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let v=t[h+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=il;var $i=class extends In{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ho;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};bl.prototype.ValueTypeName="color";var Ml=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="number";var Sl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Bo.prototype.ValueTypeName="quaternion";Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ho;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Tl.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Md(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Md(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Md(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new wl,Mr=class{constructor(e){this.manager=e!==void 0?e:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=new WeakMap,Al=class extends Mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Za.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=sr.get(o);h===void 0&&(h=[],sr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=hr("img");function l(){u(),t&&t(this);let h=sr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Za.remove(`image:${e}`);let f=sr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Za.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var zo=class extends Mr{constructor(e){super(e)}load(e,t,n,s){let r=new ln,o=new Al(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ko=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vu=new qe,Sd=new X,Td=new X,Sr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ur||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ha=new X,Wa=new xn,ci=new X,Go=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Wa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ha,Wa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Wa,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new X,wd=new ue,Ad=new ue,Qt=class extends Go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(du*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return go*2*Math.atan(Math.tan(du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Ad),t.subVectors(Ad,wd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(du*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ju=class extends Sr{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=go*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ss=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qu=class extends Sr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},Vo=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends Go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends Sr{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ho=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rr=-90,or=1,wr=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(rr,or,e,t);s.layers=this.layers,this.add(s);let r=new Qt(rr,or,e,t);r.layers=this.layers,this.add(r);let o=new Qt(rr,or,e,t);o.layers=this.layers,this.add(o);let a=new Qt(rr,or,e,t);a.layers=this.layers,this.add(a);let l=new Qt(rr,or,e,t);l.layers=this.layers,this.add(l);let c=new Qt(rr,or,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},El=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ph="\\[\\]\\.:\\/",Pg=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",Lg="[^"+Ph.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",Lh),Dg=/(WCOD+)?/.source.replace("WCOD",Lg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),Og=new RegExp("^"+Ng+Dg+Ug+Fg+"$"),Bg=["material","materials","bones","map"],qa=["__proto__","constructor","prototype"],th=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){let t=Og.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(qa.includes(n)||qa.includes(t.objectIndex)||qa.includes(s)||qa.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=th;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);var nh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Nh(i,e,t,n){let s=zg(n);switch(t){case bh:return i*e;case Dl:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case Mh:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case kl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Hl:case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Ko:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jo:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zg(i){switch(i){case hn:case xh:return{byteLength:1,components:1};case Cr:case vh:case Ln:return{byteLength:2,components:1};case Ll:case Nl:return{byteLength:2,components:4};case Pn:case Pl:case fn:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qg(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ex=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Px=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ox=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Hx=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Wx=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,u1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,b1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,I1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,N1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,U1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Q1=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,ev=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rv=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,ov=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,av=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,lv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,cv=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,uv=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,hv=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,fv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dv=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,pv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,mv=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,gv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,xv=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,vv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,_v=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,yv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,bv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,Mv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Sv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,Tv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ht={alphahash_fragment:Xg,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:$g,alphatest_fragment:Jg,alphatest_pars_fragment:Kg,aomap_fragment:jg,aomap_pars_fragment:Qg,batching_pars_vertex:ex,batching_vertex:tx,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:cx,clipping_planes_vertex:ux,color_fragment:hx,color_pars_fragment:fx,color_pars_vertex:dx,color_vertex:px,common:mx,defaultnormal_vertex:gx,displacementmap_pars_vertex:xx,displacementmap_vertex:vx,emissivemap_fragment:_x,emissivemap_pars_fragment:yx,colorspace_fragment:bx,colorspace_pars_fragment:Mx,envmap_fragment:Sx,envmap_common_pars_fragment:Tx,envmap_pars_fragment:wx,envmap_pars_vertex:Ax,envmap_physical_pars_fragment:Ox,envmap_vertex:Ex,fog_vertex:Cx,fog_pars_vertex:Rx,fog_fragment:Ix,fog_pars_fragment:Px,gradientmap_pars_fragment:Lx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Dx,lights_lambert_pars_fragment:Ux,lights_pars_begin:Fx,lights_toon_fragment:Bx,lights_toon_pars_fragment:zx,lights_phong_fragment:kx,lights_phong_pars_fragment:Gx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Hx,lights_fragment_begin:Wx,lights_fragment_maps:qx,lights_fragment_end:Xx,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Kx,map_fragment:jx,map_pars_fragment:Qx,map_particle_fragment:e1,map_particle_pars_fragment:t1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:l1,normal_fragment_begin:c1,normal_fragment_maps:u1,normal_pars_fragment:h1,normal_pars_vertex:f1,normal_vertex:d1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:v1,opaque_fragment:_1,packing:y1,premultiplied_alpha_fragment:b1,project_vertex:M1,dithering_fragment:S1,dithering_pars_fragment:T1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:A1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:C1,shadowmap_vertex:R1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:L1,skinning_vertex:N1,skinnormal_vertex:D1,specularmap_fragment:U1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:z1,transmission_pars_fragment:k1,uv_pars_fragment:G1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:W1,background_vert:q1,background_frag:X1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:$1,cube_frag:J1,depth_vert:K1,depth_frag:j1,distance_vert:Q1,distance_frag:ev,equirect_vert:tv,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:ov,meshlambert_vert:av,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:uv,meshnormal_vert:hv,meshnormal_frag:fv,meshphong_vert:dv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:xv,meshtoon_frag:vv,points_vert:_v,points_frag:yv,shadow_vert:bv,shadow_frag:Mv,sprite_vert:Sv,sprite_frag:Tv},ta=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:As});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===Ui&&(t.minFilter=gn),new wr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},_c=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new wr(1,10,null),this._boxMesh=new at(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Di||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yc(i,e,t){return new ta(i,{minFilter:Ui,generateMipmaps:e,type:Ln,colorSpace:fo,depthBuffer:t})}function Pr(i,e,t){return new un({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:nn,blending:As,depthTest:!1,depthWrite:!1})}function _p(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yp(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wv=256,bp=256,Av=512,Fh=class{constructor(e){this._cubeMapGenerator=new _c(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mc(6/r),16),wv),a=Math.min(2*o,bp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=yc(o,!1,!1),n.texture.minFilter=gn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ev());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Di||e.mapping===Ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(mc(s),bp),Av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ev(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pe={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},bi={basic:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:dn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:dn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:dn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ke(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:dn([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:dn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:dn([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:dn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:dn([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:dn([Pe.common,Pe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:dn([Pe.lights,Pe.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};bi.physical={uniforms:dn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var xc={r:0,b:0,g:0},Cv=new qe,Gp=new Qe;Gp.set(-1,0,0,0,1,0,0,0,1);function Rv(i,e,t,n,s,r){let o=new ke(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function v(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Di||x===Ki||x===qo||x===Xo)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,x=d.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==y){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Fh(i)),x.renderTarget=p.fromTexture(S,y,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(A){let S=!1,x=v(A);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new at(new mi(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Is(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gp),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==wt,(u!==x||h!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new ti(2,2),new un({name:"BackgroundMaterial",uniforms:Is(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,S){A.getRGB(xc,Ih(i)),t.buffers.color.setClear(xc.r,xc.g,xc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,M(o,a)},render:g,addToRenderList:_,dispose:b}}function Iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(N,V,k,Y,Z){let R=!1,I=h(N,Y,k,V);r!==I&&(r=I,c(r.object)),R=d(N,Y,k,Z),R&&p(N,Y,k,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,b(N,V,k,Y),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,V,k,Y){let Z=Y.wireframe===!0,R=n[V.id];R===void 0&&(R={},n[V.id]=R);let I=N.isInstancedMesh===!0?N.id:0,O=R[I];O===void 0&&(O={},R[I]=O);let L=O[k.id];L===void 0&&(L={},O[k.id]=L);let B=L[Z];return B===void 0&&(B=f(l()),L[Z]=B),B}function f(N){let V=[],k=[],Y=[];for(let Z=0;Z<t;Z++)V[Z]=0,k[Z]=0,Y[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:Y,object:N,attributes:{},index:null}}function d(N,V,k,Y){let Z=r.attributes,R=V.attributes,I=0,O=k.getAttributes();for(let L in O)if(O[L].location>=0){let q=Z[L],$=R[L];if($===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&($=N.instanceColor)),q===void 0||q.attribute!==$||$&&q.data!==$.data)return!0;I++}return r.attributesNum!==I||r.index!==Y}function p(N,V,k,Y){let Z={},R=V.attributes,I=0,O=k.getAttributes();for(let L in O)if(O[L].location>=0){let q=R[L];q===void 0&&(L==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),L==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));let $={};$.attribute=q,q&&q.data&&($.data=q.data),Z[L]=$,I++}r.attributes=Z,r.attributesNum=I,r.index=Y}function v(){let N=r.newAttributes;for(let V=0,k=N.length;V<k;V++)N[V]=0}function m(N){g(N,0)}function g(N,V){let k=r.newAttributes,Y=r.enabledAttributes,Z=r.attributeDivisors;k[N]=1,Y[N]===0&&(i.enableVertexAttribArray(N),Y[N]=1),Z[N]!==V&&(i.vertexAttribDivisor(N,V),Z[N]=V)}function _(){let N=r.newAttributes,V=r.enabledAttributes;for(let k=0,Y=V.length;k<Y;k++)V[k]!==N[k]&&(i.disableVertexAttribArray(k),V[k]=0)}function M(N,V,k,Y,Z,R,I){I===!0?i.vertexAttribIPointer(N,V,k,Z,R):i.vertexAttribPointer(N,V,k,Y,Z,R)}function b(N,V,k,Y){v();let Z=Y.attributes,R=k.getAttributes(),I=V.defaultAttributeValues;for(let O in R){let L=R[O];if(L.location>=0){let B=Z[O];if(B===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let q=B.normalized,$=B.itemSize,se=e.get(B);if(se===void 0)continue;let G=se.buffer,te=se.type,re=se.bytesPerElement,Se=te===i.INT||te===i.UNSIGNED_INT||B.gpuType===Pl;if(B.isInterleavedBufferAttribute){let pe=B.data,me=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ft=B.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let He=0;He<L.locationSize;He++)g(L.location+He,pe.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let He=0;He<L.locationSize;He++)m(L.location+He);i.bindBuffer(i.ARRAY_BUFFER,G);for(let He=0;He<L.locationSize;He++)M(L.location+He,$/L.locationSize,te,q,me*re,(ft+$/L.locationSize*He)*re,Se)}else{if(B.isInstancedBufferAttribute){for(let pe=0;pe<L.locationSize;pe++)g(L.location+pe,B.meshPerAttribute);N.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let pe=0;pe<L.locationSize;pe++)m(L.location+pe);i.bindBuffer(i.ARRAY_BUFFER,G);for(let pe=0;pe<L.locationSize;pe++)M(L.location+pe,$/L.locationSize,te,q,$*re,$/L.locationSize*pe*re,Se)}}else if(I!==void 0){let q=I[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(L.location,q);break;case 3:i.vertexAttrib3fv(L.location,q);break;case 4:i.vertexAttrib4fv(L.location,q);break;default:i.vertexAttrib1fv(L.location,q)}}}}_()}function A(){D();for(let N in n){let V=n[N];for(let k in V){let Y=V[k];for(let Z in Y){let R=Y[Z];for(let I in R)u(R[I].object),delete R[I];delete Y[Z]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let k in V){let Y=V[k];for(let Z in Y){let R=Y[Z];for(let I in R)u(R[I].object),delete R[I];delete Y[Z]}}delete n[N.id]}function x(N){for(let V in n){let k=n[V];for(let Y in k){let Z=k[Y];if(Z[N.id]===void 0)continue;let R=Z[N.id];for(let I in R)u(R[I].object),delete R[I];delete Z[N.id]}}}function y(N){for(let V in n){let k=n[V],Y=N.isInstancedMesh===!0?N.id:0,Z=k[Y];if(Z!==void 0){for(let R in Z){let I=Z[R];for(let O in I)u(I[O].object),delete I[O];delete Z[R]}delete k[Y],Object.keys(k).length===0&&delete n[V]}}}function D(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Pv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Lv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==hn&&x!==fn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:A,samples:S}}function Nv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Cn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,M=_*4,b=g.clippingState||null;l.value=b,b=u(p,f,M,d);for(let A=0;A!==M;++A)b[A]=t[A];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=d;M!==v;++M,b+=4)o.copy(h[M]).applyMatrix4(_,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Mp=256,Dv=3,Uv=20,Vp=256,Hp=16,Fv=3,Ov=new X,Bv=new ke,Ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ov}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Bv));let m=new wr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mp,mc(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===Ki?this._setSize(e.image.length===0?Mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yc(e,!1,!1),n=Math.log2(e)-Dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=kv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Fv)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Gv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function zv(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function kv(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gv(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qo||d===Xo)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new ta(p.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===qo||d===Xo,v=d===Di||d===Ki;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ir(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Ir(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===qo?f.mapping=Di:d===Xo&&(f.mapping=Ki),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Hv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function Wv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function h(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,M=m.count>=65535?xr:gr,b=new M(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let x=v.array;g=v.version;for(let y=0,D=0;y<_;y+=3){let P=x[y+0],N=x[y+1],V=x[y+2];A[D++]=P,A[D++]=N,A[D++]=N,A[D++]=V,A[D++]=V,A[D++]=P}}else{g=m.version;for(let x=0,y=0;x<_;x+=3){let D=x+0,P=x+1,N=x+2;A[y++]=D,A[y++]=P,A[y++]=P,A[y++]=N,A[y++]=N,A[y++]=D}}b.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,b)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function qv(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yv(i,e,t){let n=new WeakMap,s=new it;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let b=a.attributes.position.count*M,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*A*4*h),x=new xo(S,b,A,h);x.type=fn,x.needsUpdate=!0;let y=M*4;for(let P=0;P<h;P++){let N=m[P],V=g[P],k=_[P],Y=b*A*4*P;for(let Z=0;Z<N.count;Z++){let R=Z*y;d===!0&&(s.fromBufferAttribute(N,Z),S[Y+R+0]=s.x,S[Y+R+1]=s.y,S[Y+R+2]=s.z,S[Y+R+3]=0),p===!0&&(s.fromBufferAttribute(V,Z),S[Y+R+4]=s.x,S[Y+R+5]=s.y,S[Y+R+6]=s.z,S[Y+R+7]=0),v===!0&&(s.fromBufferAttribute(k,Z),S[Y+R+8]=s.x,S[Y+R+9]=s.y,S[Y+R+10]=s.z,S[Y+R+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new ue(b,A)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zv(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var $v={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[ph]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function Jv(i,e,t,n,s,r){let o=new vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ct;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));let h=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new at(u,h),d=new Ts(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,M=[],b=!1,A=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let y=0;y<M.length;y++){let D=M[y];D.setSize&&D.setSize(S,x)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let x=o.width,y=o.height;M.length>0&&a===null&&(a=new vn(x,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new vn(x,y,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&M.some(P=>P.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new ei(x,y),r===!0&&(c.format=_i,c.type=Rs)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let P=0;P<M.length;P++){let N=M[P];N.setSize&&N.setSize(x,y),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===zn&&M.length===0)return!1;if(_=x,x!==null){let y=x.width,D=x.height;(o.width!==y||o.height!==D)&&this.setSize(y,D)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=zn,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let D=o,P=a;for(let N=0;N<M.length;N++){let V=M[N];V.enabled!==!1&&(V.render(S,P,D,y),V.needsSwap!==!1&&(D=P,P=P===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,h.defines={},vt.getTransfer(p)===wt&&(h.defines.SRGB_TRANSFER="");let N=$v[v];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(_),S.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Wp=new ln,qp=new ei(1,1),Xp=new wo(1),Yp=new xo,Zp=new ol,$p=new To,Sp=[],Tp=[],wp=new Float32Array(16),Ap=new Float32Array(9),Ep=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=Tp[e];t===void 0&&(t=new Int32Array(e),Tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Ep.set(n),i.uniformMatrix2fv(this.addr,!1,Ep),Kt(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),Kt(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,n))return;wp.set(n),i.uniformMatrix4fv(this.addr,!1,wp),Kt(t,n)}}function s_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function l_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function c_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Sc(i){return i.version===0&&(i.compareFunction=wh,i.needsUpdate=!0),i}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sc(qp):r=Wp,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Zp,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sc(Xp):r=$p,t.setTextureCube(e||r,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Yp,s)}function g_(i){switch(i){case 5126:return Kv;case 35664:return jv;case 35665:return Qv;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return u_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(i,e){i.uniform1fv(this.addr,e)}function v_(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function b_(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S_(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function T_(i,e){i.uniform1iv(this.addr,e)}function w_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function E_(i,e){i.uniform4iv(this.addr,e)}function C_(i,e){i.uniform1uiv(this.addr,e)}function R_(i,e){i.uniform2uiv(this.addr,e)}function I_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sc(qp):o=Wp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function N_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zp,r[o])}function D_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sc(Xp):o=$p;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function U_(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yp,r[o])}function F_(i){switch(i){case 5126:return x_;case 35664:return v_;case 35665:return __;case 35666:return y_;case 35674:return b_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return A_;case 35669:case 35673:return E_;case 5125:return C_;case 36294:return R_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Cp(i,e){i.seq.push(e),i.map[e.id]=e}function O_(i,e,t){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Cp(t,c===void 0?new Oh(a,i,e):new Bh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new zh(a),Cp(t,h)),t=h}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);O_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Rp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var B_=37297,z_=0;function k_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ip=new Qe;function G_(i){vt._getMatrix(Ip,vt.workingColorSpace,i);let e=`mat3( ${Ip.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+k_(i.getShaderSource(e),a)}else return r}function V_(i,e){let t=G_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var H_={[lh]:"Linear",[ch]:"Reinhard",[uh]:"Cineon",[hh]:"ACESFilmic",[dh]:"AgX",[ph]:"Neutral",[fh]:"Custom"};function W_(i,e){let t=H_[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vc=new X;function q_(){vt.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function Y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ea(i){return i!==""}function Lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace($_,J_)}function J_(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(i){return i.replace(K_,j_)}function j_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Q_={[ws]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function ey(i){return Q_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[Ki]:"ENVMAP_MODE_REFRACTION"};function ny(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function sy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iy[i.combine]||"ENVMAP_BLENDING_NONE"}function ry(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ey(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ny(t),h=sy(t),f=X_(t),d=Y_(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ea).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(v=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[Up(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zn?"#define TONE_MAPPING":"",t.toneMapping!==zn?ht.tonemapping_pars_fragment:"",t.toneMapping!==zn?W_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),q_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=kh(o),o=Lp(o,t),o=Np(o,t),a=kh(a),a=Lp(a,t),a=Np(a,t),o=Dp(o),a=Dp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,M=g+m+a,b=Rp(s,s.VERTEX_SHADER,_),A=Rp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(A)||"",Y=N.trim(),Z=V.trim(),R=k.trim(),I=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,A);else{let L=Pp(s,b,"vertex"),B=Pp(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+L+`
`+B)}else Y!==""?Xe("WebGLProgram: Program Info Log:",Y):(Z===""||R==="")&&(O=!1);O&&(P.diagnostics={runnable:I,programLog:Y,vertexShader:{log:Z,prefix:v},fragmentShader:{log:R,prefix:m}})}s.deleteShader(b),s.deleteShader(A),x=new Rr(s,p),y=Z_(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,B_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var oy=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=oy++,this.code=e,this.usedTimes=0}};function ay(i){return i===ji||i===Ko||i===jo}function ly(i,e,t,n,s,r){let o=new vo,a=new Gh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,y,D,P,N,V){let k=P.fog,Y=N.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,I=e.get(x.envMap||Z,R),O=f[x.type],L=n.precision;x.precision!==null&&(L=n.getMaxPrecision(x.precision),L!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));let B=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,q=B!==void 0?B.length:0,$=0;Y.morphAttributes.position!==void 0&&($=1),Y.morphAttributes.normal!==void 0&&($=2),Y.morphAttributes.color!==void 0&&($=3);let se,G,te,re;if(O){let Ie=bi[O];se=Ie.vertexShader,G=Ie.fragmentShader}else{se=x.vertexShader,G=x.fragmentShader;let Ie=a.getVertexShaderStage(x),ct=a.getFragmentShaderStage(x);a.update(x,Ie,ct),te=Ie.id,re=ct.id}let Se=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),me=N.isInstancedMesh===!0,ft=N.isBatchedMesh===!0,He=!!x.map,Ye=!!x.matcap,rt=!!I,le=rt&&I.isPMREMTexture===!0,be=!!x.aoMap,ve=!!x.lightMap,De=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,nt=!!x.displacementMap,Ve=!!x.emissiveMap,dt=!!x.metalnessMap,gt=!!x.roughnessMap,Mt=x.anisotropy>0,W=x.clearcoat>0,Xt=x.diffuseRoughness>0,pt=x.dispersion>0,It=x.retroreflectivity>0,_e=x.iridescence>0,Vt=x.sheen>0,Ze=x.transmission>0,et=Mt&&!!x.anisotropyMap,U=W&&!!x.clearcoatMap,w=W&&!!x.clearcoatNormalMap,J=W&&!!x.clearcoatRoughnessMap,he=Xt&&!!x.diffuseRoughnessMap,ae=_e&&!!x.iridescenceMap,ye=_e&&!!x.iridescenceThicknessMap,Te=Vt&&!!x.sheenColorMap,ne=Vt&&!!x.sheenRoughnessMap,ie=!!x.specularMap,Me=!!x.specularColorMap,Fe=!!x.specularIntensityMap,z=Ze&&!!x.transmissionMap,ee=Ze&&!!x.thicknessMap,fe=!!x.gradientMap,ge=!!x.alphaMap,Ce=x.alphaTest>0,Re=!!x.alphaHash,Je=!!x.extensions,de=zn;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(de=i.toneMapping);let ot=le?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ge={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:G,defines:x.defines,customVertexShaderID:te,customFragmentShaderID:re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:ft,batchingColor:ft&&N._colorsTexture!==null,instancing:me,instancingColor:me&&N.instanceColor!==null,instancingMorph:me&&N.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:Ye,envMap:rt,envMapMode:rt&&I.mapping,envMapPMREM:le,envMapMaxLod:le?ot.length-1:null,envMapSize:le?ot[0].width:null,aoMap:be,lightMap:ve,bumpMap:De,normalMap:Ee,displacementMap:nt,emissiveMap:Ve,normalMapObjectSpace:Ee&&x.normalMapType===Kd,normalMapTangentSpace:Ee&&x.normalMapType===pc,packedNormalMap:Ee&&x.normalMapType===pc&&ay(x.normalMap.format),metalnessMap:dt,roughnessMap:gt,anisotropy:Mt,anisotropyMap:et,clearcoat:W,clearcoatMap:U,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Xt,diffuseRoughnessMap:he,dispersion:pt,retroreflection:It,iridescence:_e,iridescenceMap:ae,iridescenceThicknessMap:ye,sheen:Vt,sheenColorMap:Te,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:Me,specularIntensityMap:Fe,transmission:Ze,transmissionMap:z,thicknessMap:ee,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Er&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ce,alphaHash:Re,combine:x.combine,mapUv:He&&d(x.map.channel),aoMapUv:be&&d(x.aoMap.channel),lightMapUv:ve&&d(x.lightMap.channel),bumpMapUv:De&&d(x.bumpMap.channel),normalMapUv:Ee&&d(x.normalMap.channel),displacementMapUv:nt&&d(x.displacementMap.channel),emissiveMapUv:Ve&&d(x.emissiveMap.channel),metalnessMapUv:dt&&d(x.metalnessMap.channel),roughnessMapUv:gt&&d(x.roughnessMap.channel),anisotropyMapUv:et&&d(x.anisotropyMap.channel),clearcoatMapUv:U&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(x.sheenRoughnessMap.channel),specularMapUv:ie&&d(x.specularMap.channel),specularColorMapUv:Me&&d(x.specularColorMap.channel),specularIntensityMapUv:Fe&&d(x.specularIntensityMap.channel),transmissionMapUv:z&&d(x.transmissionMap.channel),thicknessMapUv:ee&&d(x.thicknessMap.channel),alphaMapUv:ge&&d(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ee||Mt),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Y.attributes.uv&&(He||ge),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:$,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:Ve&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qt,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function v(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)y.push(D),y.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let y=f[x.type],D;if(y){let P=bi[y];D=gp.clone(P.uniforms)}else D=x.uniforms;return D}function M(x,y){let D=u.get(y);return D!==void 0?++D.usedTimes:(D=new ry(i,y,x,s),c.push(D),u.set(y,D)),D}function b(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function cy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,g){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},i[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),e++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let M=a(f,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,d,p,v,m,g){let _=a(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,d){t.length>1&&t.sort(f||uy),n.length>1&&n.sort(d||Fp),s.length>1&&s.sort(d||Fp)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function hy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Op,i.set(n,[o])):s>=r.length?(o=new Op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function fy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new ke};break;case"SpotLight":t={position:new X,direction:new X,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var py=0;function my(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gy(i){let e=new fy,t=dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new qe,o=new qe;function a(c){let u=0,h=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,M=0,b=0,A=0,S=0,x=0,y=0,D=0;c.sort(my);for(let N=0,V=c.length;N<V;N++){let k=c[N],Y=k.color,Z=k.intensity,R=k.distance,I=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ji?I=k.shadow.map.texture:I=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=Y.r*Z,h+=Y.g*Z,f+=Y.b*Z;else if(k.isSunLight){let O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let L=k.shadow,B=t.get(k);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[p]=B,n.sunShadowMap[p]=I;let q=L.getViewportCount();for(let $=0;$<q;$++)n.sunShadowMatrix[v+$]=L.getMatrix($),n.sunShadowCascade[v+$]=L._cascadeData[$];v+=q,p++}n.sun[d]=O,d++}else if(k.isDirectionalLight){let O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let L=k.shadow,B=t.get(k);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=I,n.directionalShadowMatrix[m]=k.shadow.matrix,A++}n.directional[m]=O,m++}else if(k.isSpotLight){let O=e.get(k);O.position.setFromMatrixPosition(k.matrixWorld),O.color.copy(Y).multiplyScalar(Z),O.distance=R,O.coneCos=Math.cos(k.angle),O.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),O.decay=k.decay,n.spot[_]=O;let L=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,L.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[_]=L.matrix,k.castShadow){let B=t.get(k);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=I,x++}_++}else if(k.isRectAreaLight){let O=e.get(k);O.color.copy(Y).multiplyScalar(Z),O.halfWidth.set(k.width*.5,0,0),O.halfHeight.set(0,k.height*.5,0),n.rectArea[M]=O,M++}else if(k.isPointLight){let O=e.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),O.distance=k.distance,O.decay=k.decay,k.castShadow){let L=k.shadow,B=t.get(k);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=k.shadow.matrix,S++}n.point[g]=O,g++}else if(k.isHemisphereLight){let O=e.get(k);O.skyColor.copy(k.color).multiplyScalar(Z),O.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[b]=O,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==M||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==S||P.numSpotShadows!==x||P.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-D,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=D,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=M,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=S,P.numSpotShadows=x,P.numSpotMaps=y,n.version=py++)}function l(c,u){let h=0,f=0,d=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),h++}else if(b.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(b.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Bp(i){let e=new gy(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bp(i),e.set(s,[a])):r>=o.length?(a=new Bp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yy=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],by=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],zp=new qe,Qo=new X,Uh=new X;function My(i,e,t){let n=new Xi,s=new ue,r=new ue,o=new it,a=new ml,l=new gl,c={},u=t.maxTextureSize,h={[vi]:nn,[nn]:vi,[qt]:qt},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:vy,fragmentShader:_y}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(S,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Rd&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(As),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(Z=>Z.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,Z=S.length;Y<Z;Y++){let R=S[Y],I=R.shadow;if(I===void 0){Xe("WebGLShadowMap:",R,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let O=I.getFrameExtents();s.multiply(O),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,I.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=L,I.map===null||k===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Ar){if(R.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new vn(s.x,s.y,{format:ji,type:Ln,minFilter:gn,magFilter:gn,generateMipmaps:!1}),I.map.texture.name=R.name+".shadowMap",I.map.depthTexture=new ei(s.x,s.y,fn),I.map.depthTexture.name=R.name+".shadowMapDepth",I.map.depthTexture.format=hi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Gt,I.map.depthTexture.magFilter=Gt}else R.isPointLight?(I.map=new ta(s.x),I.map.depthTexture=new wo(s.x,Pn)):(I.map=new vn(s.x,s.y),I.map.depthTexture=new ei(s.x,s.y,Pn)),I.map.depthTexture.name=R.name+".shadowMap",I.map.depthTexture.format=hi,this.type===ws?(I.map.depthTexture.compareFunction=L?Th:Sh,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=Gt,I.map.depthTexture.magFilter=Gt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let B=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();R.isPointLight!==!0&&I.updateMatrices(R,y);let q=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:y.layers;for(let $=0;$<B;$++){let se=I.getCamera($);if(R.isPointLight){let G=I.camera,te=I.matrix,re=R.distance||G.far;re!==G.far&&(G.far=re,G.updateProjectionMatrix()),Qo.setFromMatrixPosition(R.matrixWorld),G.position.copy(Qo),Uh.copy(G.position),Uh.add(yy[$]),G.up.copy(by[$]),G.lookAt(Uh),G.updateMatrixWorld(),te.makeTranslation(-Qo.x,-Qo.y,-Qo.z),zp.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),I._frustum.setFromProjectionMatrix(zp,G.coordinateSystem,G.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,$),i.clear();else{$===0&&(i.setRenderTarget(I.map),i.clear());let G=I.getViewport($);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),V.viewport(o)}n=I.getFrustum($),b(x,y,se,R,q,this.type)}I.isPointLightShadow!==!0&&this.type===Ar&&_(I,y),I.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,N)};function _(S,x){let y=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(s.x,s.y,{format:ji,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,y,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,y,d,v,null)}function M(S,x,y,D){let P=null,N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=P.uuid,k=x.uuid,Y=c[V];Y===void 0&&(Y={},c[V]=Y);let Z=Y[k];Z===void 0&&(Z=P.clone(),Y[k]=Z,x.addEventListener("dispose",A)),P=Z}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Ar?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=i.properties.get(P);V.light=y}return P}function b(S,x,y,D,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ar)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let Y=e.update(S),Z=S.material;if(Array.isArray(Z)){let R=Y.groups;for(let I=0,O=R.length;I<O;I++){let L=R[I],B=Z[L.materialIndex];if(B&&B.visible){let q=M(S,B,D,N);S.onBeforeShadow(i,S,x,y,Y,q,L),i.renderBufferDirect(y,null,Y,q,S,L),S.onAfterShadow(i,S,x,y,Y,q,L)}}}else if(Z.visible){let R=M(S,Z,D,N);S.onBeforeShadow(i,S,x,y,Y,R,null),i.renderBufferDirect(y,null,Y,R,S,null),S.onAfterShadow(i,S,x,y,Y,R,null)}}let k=S.children;for(let Y=0,Z=k.length;Y<Z;Y++)b(k[Y],x,y,D,P,N)}function A(S){S.target.removeEventListener("dispose",A);for(let y in c){let D=c[y],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Sy(i,e){function t(){let z=!1,ee=new it,fe=null,ge=new it(0,0,0,0);return{setMask:function(Ce){fe!==Ce&&!z&&(i.colorMask(Ce,Ce,Ce,Ce),fe=Ce)},setLocked:function(Ce){z=Ce},setClear:function(Ce,Re,Je,de,ot){ot===!0&&(Ce*=de,Re*=de,Je*=de),ee.set(Ce,Re,Je,de),ge.equals(ee)===!1&&(i.clearColor(Ce,Re,Je,de),ge.copy(ee))},reset:function(){z=!1,fe=null,ge.set(-1,0,0,0)}}}function n(){let z=!1,ee=!1,fe=null,ge=null,Ce=null;return{setReversed:function(Re){if(ee!==Re){let Je=e.get("EXT_clip_control");Re?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let de=Ce;Ce=null,this.setClear(de)}},getReversed:function(){return ee},setTest:function(Re){Re?pe(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Re){fe!==Re&&!z&&(i.depthMask(Re),fe=Re)},setFunc:function(Re){if(ee&&(Re=ap[Re]),ge!==Re){switch(Re){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case ja:i.depthFunc(i.EQUAL);break;case Qa:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Ce!==Re&&(Ce=Re,ee&&(Re=1-Re),i.clearDepth(Re))},reset:function(){z=!1,fe=null,ge=null,Ce=null,ee=!1}}}function s(){let z=!1,ee=null,fe=null,ge=null,Ce=null,Re=null,Je=null,de=null,ot=null;return{setTest:function(Ge){z||(Ge?pe(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(Ge){ee!==Ge&&!z&&(i.stencilMask(Ge),ee=Ge)},setFunc:function(Ge,Ie,ct){(fe!==Ge||ge!==Ie||Ce!==ct)&&(i.stencilFunc(Ge,Ie,ct),fe=Ge,ge=Ie,Ce=ct)},setOp:function(Ge,Ie,ct){(Re!==Ge||Je!==Ie||de!==ct)&&(i.stencilOp(Ge,Ie,ct),Re=Ge,Je=Ie,de=ct)},setLocked:function(Ge){z=Ge},setClear:function(Ge){ot!==Ge&&(i.clearStencil(Ge),ot=Ge)},reset:function(){z=!1,ee=null,fe=null,ge=null,Ce=null,Re=null,Je=null,de=null,ot=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,b=null,A=null,S=null,x=null,y=new ke(0,0,0),D=0,P=!1,N=null,V=null,k=null,Y=null,Z=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,O=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(L)[1]),I=O>=1):L.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),I=O>=2);let B=null,q={},$=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),G=new it().fromArray($),te=new it().fromArray(se);function re(z,ee,fe,ge){let Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(z,Re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<fe;Je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ee+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}let Se={};Se[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(lr),Ee(!1),nt(ih),pe(i.CULL_FACE),ve(As);function pe(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function me(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function ft(z,ee){return z===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ee&&f[i.READ_FRAMEBUFFER]===ee?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ee),f[i.DRAW_FRAMEBUFFER]=ee,f[i.READ_FRAMEBUFFER]=ee,!0):f[z]===ee?!1:(i.bindFramebuffer(z,ee),f[z]=ee,!0)}function He(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),f[z]||null}function Ye(z,ee){let fe=p,ge=!1;if(z){fe=d.get(ee),fe===void 0&&(fe=[],d.set(ee,fe));let Ce=z.textures;if(fe.length!==Ce.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=Ce.length;Re<Je;Re++)fe[Re]=i.COLOR_ATTACHMENT0+Re;fe.length=Ce.length,ge=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,ge=!0);ge&&i.drawBuffers(fe)}function rt(z){return v!==z?(i.useProgram(z),v=z,!0):!1}let le={[Cs]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Pd]:i.FUNC_REVERSE_SUBTRACT};le[Ld]=i.MIN,le[Nd]=i.MAX;let be={[Dd]:i.ZERO,[Rl]:i.ONE,[Ud]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[zd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Fd]:i.ONE_MINUS_SRC_COLOR,[Wo]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Wd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(z,ee,fe,ge,Ce,Re,Je,de,ot,Ge){if(z===As){m===!0&&(me(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),z!==Cl){if(z!==g||Ge!==P){if((_!==Cs||A!==Cs)&&(i.blendEquation(i.FUNC_ADD),_=Cs,A=Cs),Ge)switch(z){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",z);break}else switch(z){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",z);break}M=null,b=null,S=null,x=null,y.set(0,0,0),D=0,g=z,P=Ge}return}Ce=Ce||ee,Re=Re||fe,Je=Je||ge,(ee!==_||Ce!==A)&&(i.blendEquationSeparate(le[ee],le[Ce]),_=ee,A=Ce),(fe!==M||ge!==b||Re!==S||Je!==x)&&(i.blendFuncSeparate(be[fe],be[ge],be[Re],be[Je]),M=fe,b=ge,S=Re,x=Je),(de.equals(y)===!1||ot!==D)&&(i.blendColor(de.r,de.g,de.b,ot),y.copy(de),D=ot),g=z,P=!1}function De(z,ee){z.side===qt?me(i.CULL_FACE):pe(i.CULL_FACE);let fe=z.side===nn;ee&&(fe=!fe),Ee(fe),z.blending===Er&&z.transparent===!1?ve(As):ve(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ge=z.stencilWrite;a.setTest(ge),ge&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(z){N!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),N=z)}function nt(z){z!==Ed?(pe(i.CULL_FACE),z!==V&&(z===ih?i.cullFace(i.BACK):z===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),V=z}function Ve(z){z!==k&&(I&&i.lineWidth(z),k=z)}function dt(z,ee,fe){z?(pe(i.POLYGON_OFFSET_FILL),(Y!==ee||Z!==fe)&&(Y=ee,Z=fe,o.getReversed()&&(ee=-ee,fe=-fe),i.polygonOffset(ee,fe))):me(i.POLYGON_OFFSET_FILL)}function gt(z){z?pe(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function Mt(z){z===void 0&&(z=i.TEXTURE0+R-1),B!==z&&(i.activeTexture(z),B=z)}function W(z,ee,fe){fe===void 0&&(B===null?fe=i.TEXTURE0+R-1:fe=B);let ge=q[fe];ge===void 0&&(ge={type:void 0,texture:void 0},q[fe]=ge),(ge.type!==z||ge.texture!==ee)&&(B!==fe&&(i.activeTexture(fe),B=fe),i.bindTexture(z,ee||Se[z]),ge.type=z,ge.texture=ee)}function Xt(){let z=q[B];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function _e(){try{i.texSubImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function U(){try{i.texStorage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function w(){try{i.texStorage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function J(){try{i.texImage2D(...arguments)}catch(z){$e("WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){$e("WebGLState:",z)}}function ae(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function ye(z,ee){h[z]!==ee&&(i.pixelStorei(z,ee),h[z]=ee)}function Te(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function ne(z){te.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),te.copy(z))}function ie(z,ee){let fe=c.get(ee);fe===void 0&&(fe=new WeakMap,c.set(ee,fe));let ge=fe.get(z);ge===void 0&&(ge=i.getUniformBlockIndex(ee,z.name),i.uniformBlockBinding(ee,ge,ge),fe.set(z,ge))}function Me(z,ee,fe){let Ce=c.get(ee).get(z);l[Ce]!==fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,fe),l[Ce]=fe)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},B=null,q={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,M=null,b=null,A=null,S=null,x=null,y=new ke(0,0,0),D=0,P=!1,N=null,V=null,k=null,Y=null,Z=null,G.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:me,bindFramebuffer:ft,getBoundFramebuffer:He,drawBuffers:Ye,useProgram:rt,setBlending:ve,setMaterial:De,setFlipSided:Ee,setCullFace:nt,setLineWidth:Ve,setPolygonOffset:dt,setScissorTest:gt,activeTexture:Mt,bindTexture:W,unbindTexture:Xt,compressedTexImage2D:pt,compressedTexImage3D:It,texImage2D:J,texImage3D:he,pixelStorei:ye,getParameter:ae,updateUBOMapping:ie,uniformBlockBinding:Me,texStorage2D:U,texStorage3D:w,texSubImage2D:_e,texSubImage3D:Vt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:et,scissor:Te,viewport:ne,reset:Fe}}function Ty(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,w){return m?new OffscreenCanvas(U,w):hr("canvas")}function _(U,w,J){let he=1,ae=et(U);if((ae.width>J||ae.height>J)&&(he=J/Math.max(ae.width,ae.height)),he<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ye=Math.floor(he*ae.width),Te=Math.floor(he*ae.height);f===void 0&&(f=g(ye,Te));let ne=w?g(ye,Te):f;return ne.width=ye,ne.height=Te,ne.getContext("2d").drawImage(U,0,0,ye,Te),Xe("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ye+"x"+Te+")."),ne}else return"data"in U&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),U;return U}function M(U){return U.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function b(U){i.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(U,w,J,he,ae,ye=!1){if(U!==null){if(i[U]!==void 0)return i[U];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Te;he&&(Te=e.get("EXT_texture_norm16"),Te||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=w;if(w===i.RED&&(J===i.FLOAT&&(ne=i.R32F),J===i.HALF_FLOAT&&(ne=i.R16F),J===i.UNSIGNED_BYTE&&(ne=i.R8),J===i.UNSIGNED_SHORT&&Te&&(ne=Te.R16_EXT),J===i.SHORT&&Te&&(ne=Te.R16_SNORM_EXT)),w===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.R8UI),J===i.UNSIGNED_SHORT&&(ne=i.R16UI),J===i.UNSIGNED_INT&&(ne=i.R32UI),J===i.BYTE&&(ne=i.R8I),J===i.SHORT&&(ne=i.R16I),J===i.INT&&(ne=i.R32I)),w===i.RG&&(J===i.FLOAT&&(ne=i.RG32F),J===i.HALF_FLOAT&&(ne=i.RG16F),J===i.UNSIGNED_BYTE&&(ne=i.RG8),J===i.UNSIGNED_SHORT&&Te&&(ne=Te.RG16_EXT),J===i.SHORT&&Te&&(ne=Te.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RG8UI),J===i.UNSIGNED_SHORT&&(ne=i.RG16UI),J===i.UNSIGNED_INT&&(ne=i.RG32UI),J===i.BYTE&&(ne=i.RG8I),J===i.SHORT&&(ne=i.RG16I),J===i.INT&&(ne=i.RG32I)),w===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),J===i.UNSIGNED_INT&&(ne=i.RGB32UI),J===i.BYTE&&(ne=i.RGB8I),J===i.SHORT&&(ne=i.RGB16I),J===i.INT&&(ne=i.RGB32I)),w===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),J===i.UNSIGNED_INT&&(ne=i.RGBA32UI),J===i.BYTE&&(ne=i.RGBA8I),J===i.SHORT&&(ne=i.RGBA16I),J===i.INT&&(ne=i.RGBA32I)),w===i.RGB&&(J===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGB16_EXT),J===i.SHORT&&Te&&(ne=Te.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),w===i.RGBA){let ie=ye?po:vt.getTransfer(ae);J===i.FLOAT&&(ne=i.RGBA32F),J===i.HALF_FLOAT&&(ne=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ne=ie===wt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Te&&(ne=Te.RGBA16_EXT),J===i.SHORT&&Te&&(ne=Te.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(U,w){let J;return U?w===null||w===Pn||w===Rs?J=i.DEPTH24_STENCIL8:w===fn?J=i.DEPTH32F_STENCIL8:w===Cr&&(J=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pn||w===Rs?J=i.DEPTH_COMPONENT24:w===fn?J=i.DEPTH_COMPONENT32F:w===Cr&&(J=i.DEPTH_COMPONENT16),J}function y(U,w){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==Gt&&U.minFilter!==gn?Math.log2(Math.max(w.width,w.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?w.mipmaps.length:1}function D(U){let w=new WeakRef(U);n.get(U).__ref=w,p.add(w),v.register(U,w,w)}function P(U){let w=n.get(U).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function N(U){k(U.target)}function V(U){Y(U.target)}function k(U){U.removeEventListener("dispose",N),P(U),R(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function Y(U){U.removeEventListener("dispose",V),P(U),O(U)}function Z(){for(let U of p){let w=U.deref();w!==void 0&&(w.isRenderTarget===!0?Y(w):k(w))}p.clear(),h.clear()}function R(U){let w=n.get(U);if(w.__webglInit===void 0)return;let J=U.source,he=d.get(J);if(he){let ae=he[w.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&I(U),Object.keys(he).length===0&&d.delete(J)}n.remove(U)}function I(U){let w=n.get(U);i.deleteTexture(w.__webglTexture);let J=U.source,he=d.get(J);delete he[w.__cacheKey],o.memory.textures--}function O(U){let w=n.get(U);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&k(J),U.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let ye=0;ye<w.__webglFramebuffer[ae].length;ye++)i.deleteFramebuffer(w.__webglFramebuffer[ae][ye]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let he=U.textures;for(let ae=0,ye=he.length;ae<ye;ae++){let Te=n.get(he[ae]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(he[ae])}n.remove(U)}let L=0;function B(){L=0}function q(){return L}function $(U){L=U}function se(){let U=L;return U>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,U}function G(U){let w=[];return w.push(U.wrapS),w.push(U.wrapT),w.push(U.wrapR||0),w.push(U.magFilter),w.push(U.minFilter),w.push(U.anisotropy),w.push(U.internalFormat),w.push(U.format),w.push(U.type),w.push(U.generateMipmaps),w.push(U.mipmapsAutoUpdate),w.push(U.premultiplyAlpha),w.push(U.flipY),w.push(U.unpackAlignment),w.push(U.colorSpace),w.join()}function te(U,w){let J=n.get(U);if(U.isVideoTexture&&Vt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let he=U.image;if(he===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(J,U,w);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+w)}function re(U,w){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ve(J,U,w);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+w)}function Se(U,w){let J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){ve(J,U,w);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+w)}function pe(U,w){let J=n.get(U);if(U.version>0&&J.__version!==U.version){De(J,U,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+w)}let me={[cr]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},ft={[Gt]:i.NEAREST,[Il]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[$d]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},He={[Qd]:i.NEVER,[wh]:i.ALWAYS,[ep]:i.LESS,[Sh]:i.LEQUAL,[tp]:i.EQUAL,[Th]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function Ye(U,w){let J=w.magFilter,he=w.minFilter;if(w.type===fn&&w.format!==hi&&w.format!==_i&&e.has("OES_texture_float_linear")===!1&&((J!==Gt||he!==Gt&&he!==Il)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Gt,he=he!==Gt&&he!==gn&&w.mipmaps.length>0?Il:Gt),i.texParameteri(U,i.TEXTURE_WRAP_S,me[w.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,me[w.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,me[w.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ft[J]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ft[he]),w.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,He[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==gh&&w.minFilter!==Ui||w.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function rt(U,w){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,w.addEventListener("dispose",N),D(w));let he=w.source,ae=d.get(he);ae===void 0&&(ae={},d.set(he,ae));let ye=G(w);if(ye!==U.__cacheKey){ae[ye]===void 0&&(ae[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ae[ye].usedTimes++;let Te=ae[U.__cacheKey];Te!==void 0&&(ae[U.__cacheKey].usedTimes--,Te.usedTimes===0&&I(w)),U.__cacheKey=ye,U.__webglTexture=ae[ye].texture}return J}function le(U,w,J){return Math.floor(Math.floor(U/J)/w)}function be(U,w,J,he){let ye=U.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,J,he,w.data);else{ye.sort((Fe,z)=>Fe.start-z.start);let Te=0;for(let Fe=1;Fe<ye.length;Fe++){let z=ye[Te],ee=ye[Fe],fe=z.start+z.count,ge=le(ee.start,w.width,4),Ce=le(z.start,w.width,4);ee.start<=fe+1&&ge===Ce&&le(ee.start+ee.count-1,w.width,4)===ge?z.count=Math.max(z.count,ee.start+ee.count-z.start):(++Te,ye[Te]=ee)}ye.length=Te+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Fe=0,z=ye.length;Fe<z;Fe++){let ee=ye[Fe],fe=Math.floor(ee.start/4),ge=Math.ceil(ee.count/4),Ce=fe%w.width,Re=Math.floor(fe/w.width),Je=ge,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Re,Je,de,J,he,w.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function ve(U,w,J){let he=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=i.TEXTURE_3D);let ae=rt(U,w),ye=w.source;t.bindTexture(he,U.__webglTexture,i.TEXTURE0+J);let Te=n.get(ye);if(ye.version!==Te.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let de=vt.getPrimaries(vt.workingColorSpace),ot=w.colorSpace===Fi?null:vt.getPrimaries(w.colorSpace),Ge=w.colorSpace===Fi||de===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=_(w.image,!1,s.maxTextureSize);ie=Ze(w,ie);let Me=r.convert(w.format,w.colorSpace),Fe=r.convert(w.type),z=S(w.internalFormat,Me,Fe,w.normalized,w.colorSpace,w.isVideoTexture);Ye(he,w);let ee,fe=w.mipmaps,ge=w.isVideoTexture!==!0,Ce=Te.__version===void 0||ae===!0,Re=ye.dataReady,Je=y(w,ie);if(w.isDepthTexture)z=x(w.format===_i,w.type),Ce&&(ge?t.texStorage2D(i.TEXTURE_2D,1,z,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,z,ie.width,ie.height,0,Me,Fe,null));else if(w.isDataTexture)if(fe.length>0){ge&&Ce&&t.texStorage2D(i.TEXTURE_2D,Je,z,fe[0].width,fe[0].height);for(let de=0,ot=fe.length;de<ot;de++)ee=fe[de],ge?Re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,Me,Fe,ee.data):t.texImage2D(i.TEXTURE_2D,de,z,ee.width,ee.height,0,Me,Fe,ee.data);w.generateMipmaps=!1}else ge?(Ce&&t.texStorage2D(i.TEXTURE_2D,Je,z,ie.width,ie.height),Re&&be(w,ie,Me,Fe)):t.texImage2D(i.TEXTURE_2D,0,z,ie.width,ie.height,0,Me,Fe,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ge&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,z,fe[0].width,fe[0].height,ie.depth);for(let de=0,ot=fe.length;de<ot;de++)if(ee=fe[de],w.format!==kn)if(Me!==null)if(ge){if(Re)if(w.layerUpdates.size>0){let Ge=Nh(ee.width,ee.height,w.format,w.type);for(let Ie of w.layerUpdates){let ct=ee.data.subarray(Ie*Ge/ee.data.BYTES_PER_ELEMENT,(Ie+1)*Ge/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ie,ee.width,ee.height,1,Me,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,ie.depth,Me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,z,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ee.width,ee.height,ie.depth,Me,Fe,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,z,ee.width,ee.height,ie.depth,0,Me,Fe,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ge&&Ce&&t.texStorage2D(i.TEXTURE_2D,Je,z,fe[0].width,fe[0].height);for(let de=0,ot=fe.length;de<ot;de++)ee=fe[de],w.format!==kn?Me!==null?ge?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,Me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,z,ee.width,ee.height,0,ee.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ee.width,ee.height,Me,Fe,ee.data):t.texImage2D(i.TEXTURE_2D,de,z,ee.width,ee.height,0,Me,Fe,ee.data)}else if(w.isDataArrayTexture)if(ge){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,z,ie.width,ie.height,ie.depth),Re)if(w.layerUpdates.size>0){let de=Nh(ie.width,ie.height,w.format,w.type);for(let ot of w.layerUpdates){let Ge=ie.data.subarray(ot*de/ie.data.BYTES_PER_ELEMENT,(ot+1)*de/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ie.width,ie.height,1,Me,Fe,Ge)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(w.isData3DTexture)ge?(Ce&&t.texStorage3D(i.TEXTURE_3D,Je,z,ie.width,ie.height,ie.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Me,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,z,ie.width,ie.height,ie.depth,0,Me,Fe,ie.data);else if(w.isFramebufferTexture){if(Ce)if(ge)t.texStorage2D(i.TEXTURE_2D,Je,z,ie.width,ie.height);else{let de=ie.width,ot=ie.height;for(let Ge=0;Ge<Je;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,z,de,ot,0,Me,Fe,null),de>>=1,ot>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let de=i.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==de){de.appendChild(ie),h.add(w),de.onpaint=ct=>{let Yt=ct.changedElements;for(let Xn of h)Yt.includes(Xn.image)&&(Xn.needsUpdate=!0)},de.requestPaint();return}let ot;try{ot=de.getElementImageDefaultSize(ie)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;de.requestPaint();return}let Ge=Math.ceil(ot.width),Ie=Math.ceil(ot.height);if(Ge===0||Ie===0)return;(Ce||U.__width!==Ge||U.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=Ge,U.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ge,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ge&&Ce){let de=et(fe[0]);t.texStorage2D(i.TEXTURE_2D,Je,z,de.width,de.height)}for(let de=0,ot=fe.length;de<ot;de++)ee=fe[de],ge?Re&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Me,Fe,ee):t.texImage2D(i.TEXTURE_2D,de,z,Me,Fe,ee);w.generateMipmaps=!1}else if(ge){if(Ce){let de=et(ie);t.texStorage2D(i.TEXTURE_2D,Je,z,de.width,de.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,z,Me,Fe,ie);M(w)&&w.mipmapsAutoUpdate===!0&&b(he),Te.__version=ye.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function De(U,w,J){if(w.image.length!==6)return;let he=rt(U,w),ae=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let ye=n.get(ae);if(ae.version!==ye.__version||he===!0){t.activeTexture(i.TEXTURE0+J);let Te=vt.getPrimaries(vt.workingColorSpace),ne=w.colorSpace===Fi?null:vt.getPrimaries(w.colorSpace),ie=w.colorSpace===Fi||Te===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Me=w.isCompressedTexture||w.image[0].isCompressedTexture,Fe=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Ie=0;Ie<6;Ie++)!Me&&!Fe?z[Ie]=_(w.image[Ie],!0,s.maxCubemapSize):z[Ie]=Fe?w.image[Ie].image:w.image[Ie],z[Ie]=Ze(w,z[Ie]);let ee=z[0],fe=r.convert(w.format,w.colorSpace),ge=r.convert(w.type),Ce=S(w.internalFormat,fe,ge,w.normalized,w.colorSpace),Re=w.isVideoTexture!==!0,Je=ye.__version===void 0||he===!0,de=ae.dataReady,ot=y(w,ee);Ye(i.TEXTURE_CUBE_MAP,w);let Ge;if(w.isDepthTexture){if(Ce=x(w.format===_i,w.type),Je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ee.width,ee.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,ee.width,ee.height,0,fe,ge,null)}else if(Me){Re&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ce,ee.width,ee.height);for(let Ie=0;Ie<6;Ie++){Ge=z[Ie].mipmaps;for(let ct=0;ct<Ge.length;ct++){let Yt=Ge[ct];w.format!==kn?fe!==null?Re?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,Yt.width,Yt.height,fe,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,Ce,Yt.width,Yt.height,0,Yt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,Yt.width,Yt.height,fe,ge,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,Ce,Yt.width,Yt.height,0,fe,ge,Yt.data)}}}else{if(Ge=w.mipmaps,Re&&Je){Ge.length>0&&ot++;let Ie=et(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ce,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Fe){Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,z[Ie].width,z[Ie].height,fe,ge,z[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,z[Ie].width,z[Ie].height,0,fe,ge,z[Ie].data);for(let ct=0;ct<Ge.length;ct++){let Xn=Ge[ct].image[Ie].image;Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,Xn.width,Xn.height,fe,ge,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,Ce,Xn.width,Xn.height,0,fe,ge,Xn.data)}}else{Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,fe,ge,z[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Ce,fe,ge,z[Ie]);for(let ct=0;ct<Ge.length;ct++){let Yt=Ge[ct];Re?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,fe,ge,Yt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,Ce,fe,ge,Yt.image[Ie])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ye.__version=ae.version,w.onUpdate&&w.onUpdate(w)}U.__version=w.version}function Ee(U,w,J,he,ae,ye){let Te=r.convert(J.format,J.colorSpace),ne=r.convert(J.type),ie=S(J.internalFormat,Te,ne,J.normalized,J.colorSpace),Me=n.get(w),Fe=n.get(J);if(Fe.__renderTarget=w,!Me.__hasExternalTextures){let z=Math.max(1,w.width>>ye),ee=Math.max(1,w.height>>ye);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ye,ie,z,ee,w.depth,0,Te,ne,null):t.texImage2D(ae,ye,ie,z,ee,0,Te,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ae,Fe.__webglTexture,0,It(w)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ae,Fe.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(U,w,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),w.depthBuffer){let he=w.depthTexture,ae=he&&he.isDepthTexture?he.type:null,ye=x(w.stencilBuffer,ae),Te=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),ye,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),ye,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,U)}else{let he=w.textures;for(let ae=0;ae<he.length;ae++){let ye=he[ae],Te=r.convert(ye.format,ye.colorSpace),ne=r.convert(ye.type),ie=S(ye.internalFormat,Te,ne,ye.normalized,ye.colorSpace);_e(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(w),ie,w.width,w.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(U,w,J){let he=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(w.depthTexture);ae.__renderTarget=w;let ye=he?w.depthTexture.image[0]:w.depthTexture.image;(!ae.__webglTexture||ye.width!==w.width||ye.height!==w.height)&&(ye.width=w.width,ye.height=w.height,w.depthTexture.needsUpdate=!0),he?pe(w.depthTexture,0):te(w.depthTexture,0);let Te=ae.__webglTexture,ne=It(w),ie=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Me=w.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===hi)_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Te,0);else if(w.depthTexture.format===_i)_e(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ie,Te,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ie,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(U){let w=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==U.depthTexture){let he=U.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){let ae=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),w.__depthDisposeCallback=ae}w.__boundDepthTexture=he}if(U.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let he=0;he<6;he++)Ve(w.__webglFramebuffer[he],U,he);else U.texture.mipmaps.length>0?Ve(w.__webglFramebuffer[0],U,0):Ve(w.__webglFramebuffer,U,0);else if(J){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=i.createRenderbuffer(),nt(w.__webglDepthbuffer[he],U,!1);else{let ae=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ye)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),nt(w.__webglDepthbuffer,U,!1);else{let ae=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(U,w,J){let he=n.get(U);w!==void 0&&Ee(he.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&dt(U)}function Mt(U){let w=U.texture,J=n.get(U),he=n.get(w);U.addEventListener("dispose",V),D(U);let ae=U.textures,ye=U.isWebGLCubeRenderTarget===!0,Te=ae.length>1;if(Te||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=w.version,o.memory.textures++),ye){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)J.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else J.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)J.__webglFramebuffer[ne]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Te)for(let ne=0,ie=ae.length;ne<ie;ne++){let Me=n.get(ae[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&_e(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];J.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);let Me=r.convert(ie.format,ie.colorSpace),Fe=r.convert(ie.type),z=S(ie.internalFormat,Me,Fe,ie.normalized,ie.colorSpace,U.isXRRenderTarget===!0),ee=It(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,z,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(J.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Ee(J.__webglFramebuffer[ne][ie],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else Ee(J.__webglFramebuffer[ne],U,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ne=0,ie=ae.length;ne<ie;ne++){let Me=ae[ne],Fe=n.get(Me),z=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(z=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Fe.__webglTexture),Ye(z,Me),Ee(J.__webglFramebuffer,U,Me,i.COLOR_ATTACHMENT0+ne,z,0),M(Me)&&b(z)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ne=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,he.__webglTexture),Ye(ne,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Ee(J.__webglFramebuffer[ie],U,w,i.COLOR_ATTACHMENT0,ne,ie);else Ee(J.__webglFramebuffer,U,w,i.COLOR_ATTACHMENT0,ne,0);M(w)?b(ne):w.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&dt(U)}function W(U){let w=U.textures;for(let J=0,he=w.length;J<he;J++){let ae=w[J];if(M(ae)&&ae.mipmapsAutoUpdate===!0){let ye=A(U),Te=n.get(ae).__webglTexture;t.bindTexture(ye,Te),b(ye),t.unbindTexture()}}}let Xt=[];function pt(U){if(U.samples>0){if(_e(U)===!1){let w=U.textures,J=U.width,he=U.height,ae=i.COLOR_BUFFER_BIT,ye=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(U),ne=w.length>1;if(ne)for(let Me=0;Me<w.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Me=0;Me<w.length;Me++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let Fe=n.get(w[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,J,he,0,0,J,he,ae,i.NEAREST),l===!0&&(Xt.length=0,Xt.push(i.COLOR_ATTACHMENT0+Me),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Xt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<w.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Te.__webglColorRenderbuffer[Me]);let Fe=n.get(w[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let w=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function It(U){return Math.min(s.maxSamples,U.samples)}function _e(U){let w=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(U){let w=o.render.frame;u.get(U)!==w&&(u.set(U,w),U.update())}function Ze(U,w){let J=U.colorSpace,he=U.format,ae=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==fo&&J!==Fi&&(vt.getTransfer(J)===wt?(he!==kn||ae!==hn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",J)),w}function et(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=$,this.setTexture2D=te,this.setTexture2DArray=re,this.setTexture3D=Se,this.setTextureCube=pe,this.rebindTextures=gt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=_e,this.dispose=Z}function wy(i,e){function t(n,s=Fi){let r,o=vt.getTransfer(s);if(n===hn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return i.BYTE;if(n===vh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Mh)return i.RGB;if(n===kn)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===$o||n===Jo)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===kl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Wl||n===ql||n===Xl||n===Ko||n===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ko)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===fc||n===jo||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ey=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new un({vertexShader:Ay,fragmentShader:Ey,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Hh,g={},_=t.getContextAttributes(),M=null,b=null,A=[],S=[],x=new ue,y=null,D=null,P=new Qt;P.viewport=new it;let N=new Qt;N.viewport=new it;let V=[P,N],k=new El,Y=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let te=A[G];return te===void 0&&(te=new pr,A[G]=te),te.getTargetRaySpace()},this.getControllerGrip=function(G){let te=A[G];return te===void 0&&(te=new pr,A[G]=te),te.getGripSpace()},this.getHand=function(G){let te=A[G];return te===void 0&&(te=new pr,A[G]=te),te.getHandSpace()};function R(G){let te=S.indexOf(G.inputSource);if(te===-1)return;let re=A[te];re!==void 0&&(re.update(G.inputSource,G.frame,c||o),re.dispatchEvent({type:G.type,data:G.inputSource}))}function I(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",O);for(let G=0;G<A.length;G++){let te=S[G];te!==null&&(S[G]=null,A[G].disconnect(te))}Y=null,Z=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(M),d=null,f=null,h=null,s=null,b=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),D!==null){let G=D.camera;G.fov=D.fov,G.zoom=D.zoom,G.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",I),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Se=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?_i:hi,Se=_.stencil?Rs:Pn);let me={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new vn(f.textureWidth,f.textureHeight,{format:kn,type:hn,depthTexture:new ei(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new vn(d.framebufferWidth,d.framebufferHeight,{format:kn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(G){for(let te=0;te<G.removed.length;te++){let re=G.removed[te],Se=S.indexOf(re);Se>=0&&(S[Se]=null,A[Se].disconnect(re))}for(let te=0;te<G.added.length;te++){let re=G.added[te],Se=S.indexOf(re);if(Se===-1){for(let me=0;me<A.length;me++)if(me>=S.length){S.push(re),Se=me;break}else if(S[me]===null){S[me]=re,Se=me;break}if(Se===-1)break}let pe=A[Se];pe&&pe.connect(re)}}function L(G,te){te===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(te.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let te=G.near,re=G.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(re=m.depthFar)),k.near=N.near=P.near=te,k.far=N.far=P.far=re,(Y!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),Y=k.near,Z=k.far),k.layers.mask=G.layers.mask|6,P.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Se=G.parent,pe=k.cameras;L(k,Se);for(let me=0;me<pe.length;me++)L(pe[me],Se);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&G.isPerspectiveCamera&&(D={camera:G,fov:G.fov,zoom:G.zoom}),B(G,k,Se)};function B(G,te,re){re===null?G.matrix.copy(te.matrixWorld):(G.matrix.copy(re.matrixWorld),G.matrix.invert(),G.matrix.multiply(te.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(te.projectionMatrix),G.projectionMatrixInverse.copy(te.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=go*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(G){return g[G]};let q=null;function $(G,te){if(u=te.getViewerPose(c||o),p=te,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let Se=!1;re.length!==k.cameras.length&&(k.cameras.length=0,Se=!0);for(let He=0;He<re.length;He++){let Ye=re[He],rt=null;if(d!==null)rt=d.getViewport(Ye);else{let be=h.getViewSubImage(f,Ye);rt=be.viewport,He===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let le=V[He];le===void 0&&(le=new Qt,le.layers.enable(He),le.viewport=new it,V[He]=le),le.matrix.fromArray(Ye.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ye.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(rt.x,rt.y,rt.width,rt.height),He===0&&(k.matrix.copy(le.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Se===!0&&k.cameras.push(le)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let He=h.getDepthInformation(re[0]);He&&He.isValid&&He.texture&&m.init(He,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<re.length;He++){let Ye=re[He].camera;if(Ye){let rt=g[Ye];rt||(rt=new Ao,g[Ye]=rt);let le=h.getCameraImage(Ye);rt.sourceTexture=le}}}}for(let re=0;re<A.length;re++){let Se=S[re],pe=A[re];Se!==null&&pe!==void 0&&pe.update(Se,te,c||o)}q&&q(G,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let se=new kp;se.setAnimationLoop($),this.setAnimationLoop=function(G){q=G},this.dispose=function(){}}},Cy=new qe,Jp=new Qe;Jp.set(-1,0,0,0,1,0,0,0,1);function Ry(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ih(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=e.get(g),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Jp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,e,t,n){let s={},r={};function o(_,M){let b=M.program;n.uniformBlockBinding(_,b,s[_.id])}function a(_,M){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(_,A);let S=e.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),b=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=b.length;S<x;S++){let y=b[S];if(Array.isArray(y))for(let D=0,P=y.length;D<P;D++)u(y[D],S,D,A);else u(y,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,b,A){if(f(_,M,b,A)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let D=0;D<x.length;D++){let P=x[D],N=v(P,!0);h(P,_.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function h(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function f(_,M,b,A){let S=_.value,x=M+"_"+b;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let y=A[x],D=!1;for(let P=0;P<S.length;P++)d(S[P],y,P)===!0&&(D=!0);return D}return d(S,A,x)}function d(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let A=M[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let M=_.uniforms,b=0,A=16;for(let x=0,y=M.length;x<y;x++){let D=Array.isArray(M[x])?M[x]:[M[x]];for(let P=0,N=D.length;P<N;P++){let V=D[P],k=Array.isArray(V.value)?V.value:[V.value],Y=Array.isArray(M[x])||Array.isArray(V.value),Z=b;for(let I=0,O=k.length;I<O;I++){let L=k[I],B=v(L,Y),q=b%A,$=q%B.boundary,se=q+$;b+=$,se!==0&&A-se<B.storage&&(b+=A-se),I===0&&(Z=b),b+=B.storage}let R=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new R((b-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let S=b%A;return S>0&&(b+=A-S),_.__size=b,_.__cache={},this}function v(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(_){let M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Ly(){return yi===null&&(yi=new Ni(Py,16,16,ji,Ln),yi.name="DFG_LUT",yi.minFilter=gn,yi.magFilter=gn,yi.wrapS=ui,yi.wrapT=ui,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var bc=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Ol,Fl,Ul]),g=new Set([hn,Pn,Cr,Rs,Ll,Nl]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],y=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,V=null,k=null,Y=null,Z=null;this._outputColorSpace=Ut;let R=0,I=0,O=null,L=-1,B=null,q=new it,$=new it,se=null,G=new ke(0),te=0,re=t.width,Se=t.height,pe=1,me=null,ft=null,He=new it(0,0,re,Se),Ye=new it(0,0,re,Se),rt=!1,le=new Xi,be=new al,ve=!1,De=!1,Ee=new qe,nt=new X,Ve=new it,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Mt(){return O===null?pe:1}let W=n;function Xt(C,H){return t.getContext(C,H)}let pt,It,_e,Vt,Ze,et,U,w,J,he,ae,ye,Te,ne,ie,Me,Fe,z,ee,fe,ge,Ce,Re;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),W===null){let H="webgl2";if(W=Xt(H,C),W===null)throw Xt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(C){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),$e("WebGLRenderer: "+C.message),C}function Je(){pt=new Hv(W),pt.init(),ge=new wy(W,pt),It=new Lv(W,pt,e,ge),_e=new Sy(W,pt),It.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),k=W.createFramebuffer(),Y=W.createFramebuffer(),Z=W.createFramebuffer(),Vt=new Xv(W),Ze=new cy,et=new Ty(W,pt,_e,Ze,It,ge,Vt),U=new Vv(P),w=new qg(W),Ce=new Iv(W,w),J=new Wv(W,w,Vt,Ce),he=new Zv(W,J,w,Ce,Vt),z=new Yv(W,It,et),ie=new Nv(Ze),ae=new ly(P,U,pt,It,Ce,ie),ye=new Ry(P,Ze),Te=new hy,ne=new xy(pt),Fe=new Rv(P,U,_e,he,p,l),Me=new My(P,he,It),Re=new Iy(W,Vt,It,_e),ee=new Pv(W,pt,Vt),fe=new qv(W,pt,Vt),Vt.programs=ae.programs,P.capabilities=It,P.extensions=pt,P.properties=Ze,P.renderLists=Te,P.shadowMap=Me,P.state=_e,P.info=Vt}v!==hn&&(D=new Jv(v,t.width,t.height,a,s,r));let de=new Wh(P,W);this.xr=de,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(C){C===void 0||C===pe||(pe=C,this.setSize(re,Se,!1))},this.getSize=function(C){return C.set(re,Se)},this.setSize=function(C,H,Q=!0){if(de.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}re=C,Se=H,t.width=Math.floor(C*pe),t.height=Math.floor(H*pe),Q===!0&&(t.style.width=C+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(re*pe,Se*pe).floor()},this.setDrawingBufferSize=function(C,H,Q){re=C,Se=H,pe=Q,t.width=Math.floor(C*Q),t.height=Math.floor(H*Q),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(v===hn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(He)},this.setViewport=function(C,H,Q,K){C.isVector4?He.set(C.x,C.y,C.z,C.w):He.set(C,H,Q,K),_e.viewport(q.copy(He).multiplyScalar(Mt()).round())},this.getScissor=function(C){return C.copy(Ye)},this.setScissor=function(C,H,Q,K){C.isVector4?Ye.set(C.x,C.y,C.z,C.w):Ye.set(C,H,Q,K),_e.scissor($.copy(Ye).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(C){_e.setScissorTest(rt=C)},this.setOpaqueSort=function(C){me=C},this.setTransparentSort=function(C){ft=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,Q=!0){let K=0;if(C){let j=!1;if(O!==null){let we=O.texture.format;j=m.has(we)}if(j){let we=O.texture.type,Oe=g.has(we),Ae=Fe.getClearColor(),Le=Fe.getClearAlpha(),We=Ae.r,je=Ae.g,xt=Ae.b;Oe?(_[0]=We,_[1]=je,_[2]=xt,_[3]=Le,W.clearBufferuiv(W.COLOR,0,_)):(M[0]=We,M[1]=je,M[2]=xt,M[3]=Le,W.clearBufferiv(W.COLOR,0,M))}else K|=W.COLOR_BUFFER_BIT}H&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),V=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),D!==null&&D.dispose(),Fe.dispose(),Te.dispose(),ne.dispose(),et.dispose(),Ze.dispose(),U.dispose(),he.dispose(),J.dispose(),Ce.dispose(),Re.dispose(),ae.dispose(),de.dispose(),de.removeEventListener("sessionstart",Cf),de.removeEventListener("sessionend",Rf),cs.stop()};function ot(C){C.preventDefault(),mo("WebGLRenderer: Context Lost."),N=!0}function Ge(){mo("WebGLRenderer: Context Restored."),N=!1;let C=Vt.autoReset,H=Me.enabled,Q=Me.autoUpdate,K=Me.needsUpdate,j=Me.type;Je(),Vt.autoReset=C,Me.enabled=H,Me.autoUpdate=Q,Me.needsUpdate=K,Me.type=j}function Ie(C){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let H=C.target;H.removeEventListener("dispose",ct),Yt(H)}function Yt(C){Xn(C),Ze.remove(C)}function Xn(C){let H=Ze.get(C).programs;H!==void 0&&(H.forEach(function(Q){ae.releaseProgram(Q)}),(C.isShaderMaterial||C.isNodeMaterial)&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Q,K,j,we){H===null&&(H=dt);let Oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ae=T0(C,H,Q,K,j);_e.setMaterial(K,Oe);let Le=Q.index,We=1;if(K.wireframe===!0){if(Le=J.getWireframeAttribute(Q),Le===void 0)return;We=2}let je=Q.drawRange,xt=Q.attributes.position,ze=je.start*We,mt=(je.start+je.count)*We;we!==null&&(ze=Math.max(ze,we.start*We),mt=Math.min(mt,(we.start+we.count)*We)),Le!==null?(ze=Math.max(ze,0),mt=Math.min(mt,Le.count)):xt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,xt.count));let Ht=mt-ze;if(Ht<0||Ht===1/0)return;Ce.setup(j,K,Ae,Q,Le);let Lt,Pt=ee;if(Le!==null&&(Lt=w.get(Le),Pt=fe,Pt.setIndex(Lt)),j.isMesh)K.wireframe===!0?(_e.setLineWidth(K.wireframeLinewidth*Mt()),Pt.setMode(W.LINES)):Pt.setMode(W.TRIANGLES);else if(j.isLine){let sn=K.linewidth;sn===void 0&&(sn=1),_e.setLineWidth(sn*Mt()),j.isLineSegments?Pt.setMode(W.LINES):j.isLineLoop?Pt.setMode(W.LINE_LOOP):Pt.setMode(W.LINE_STRIP)}else j.isPoints?Pt.setMode(W.POINTS):j.isSprite&&Pt.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Pt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let sn=j._multiDrawStarts,Be=j._multiDrawCounts,pn=j._multiDrawCount,St=Le?w.get(Le).bytesPerElement:1,us=Ze.get(K).currentProgram.getUniforms();for(let rn=0;rn<pn;rn++)us.setValue(W,"_gl_DrawID",rn),Pt.render(sn[rn]/St,Be[rn])}else if(j.isInstancedMesh)Pt.renderInstances(ze,Ht,j.count);else if(Q.isInstancedBufferGeometry){let sn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Be=Math.min(Q.instanceCount,sn);Pt.renderInstances(ze,Ht,Be)}else Pt.render(ze,Ht)};function Ef(C,H,Q,K){V!==null&&C.isNodeMaterial&&V.setObject(K,C),ve===!0&&ie.setState(C,Q,!1),C.transparent===!0&&C.side===qt&&C.forceSinglePass===!1?(C.side=nn,C.needsUpdate=!0,Jr(C,H,K),C.side=vi,C.needsUpdate=!0,Jr(C,H,K),C.side=qt):Jr(C,H,K)}this.compile=function(C,H,Q=null){Q===null&&(Q=C),V!==null&&V.renderStart(C,H,Q),S=ne.get(Q),S.init(H),y.push(S),Q.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),C!==Q&&C.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),De=this.localClippingEnabled,ve=ie.init(this.clippingPlanes,De),ve===!0&&ie.setGlobalState(this.clippingPlanes,H),V!==null&&Me.render(S.state.shadowsArray,Q,H);let K=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Ae=we[Oe];Ef(Ae,Q,H,j),K.add(Ae)}else Ef(we,Q,H,j),K.add(we)}),S=y.pop(),V!==null&&V.renderEnd(),K},this.compileAsync=function(C,H,Q=null){let K=this.compile(C,H,Q);return new Promise(j=>{function we(){if(K.forEach(function(Oe){let Le=Ze.get(Oe).currentProgram;(Le===void 0||Le.isReady())&&K.delete(Oe)}),K.size===0){j(C);return}setTimeout(we,10)}pt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let hu=null;function M0(C){hu&&hu(C)}function Cf(){cs.stop()}function Rf(){cs.start()}let cs=new kp;cs.setAnimationLoop(M0),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(C){hu=C,de.setAnimationLoop(C),C===null?cs.stop():cs.start()},de.addEventListener("sessionstart",Cf),de.addEventListener("sessionend",Rf),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(C,H);let Q=de.enabled===!0&&de.isPresenting===!0,K=D!==null&&(O===null||Q)&&D.begin(P,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(H),H=de.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,H,O),S=ne.get(C,y.length),S.init(H),S.state.textureUnits=et.getTextureUnits(),y.push(S),Ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?be.setFromArrayCamera(H):le.setFromProjectionMatrix(Ee,Fn,H.reversedDepth),De=this.localClippingEnabled,ve=ie.init(this.clippingPlanes,De),A=Te.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&fu(Oe,H,-1/0,P.sortObjects)}fu(C,H,0,P.sortObjects),A.finish(),V!==null&&V.updateLights(S.state.lightsArray),P.sortObjects===!0&&A.sort(me,ft),gt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,gt&&Fe.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),ve===!0&&ie.beginShadows();let j=S.state.shadowsArray;if(Me.render(j,C,H),ve===!0&&ie.endShadows(),(K&&D.hasRenderPass())===!1){let Oe=A.opaque,Ae=A.transmissive;if(S.setupLights(),H.isArrayCamera){let Le=H.cameras;if(Ae.length>0)for(let We=0,je=Le.length;We<je;We++){let xt=Le[We];Pf(Oe,Ae,C,xt)}gt&&Fe.render(C);for(let We=0,je=Le.length;We<je;We++){let xt=Le[We];If(A,C,xt,xt.viewport)}}else Ae.length>0&&Pf(Oe,Ae,C,H),gt&&Fe.render(C),If(A,C,H)}O!==null&&I===0&&(et.updateMultisampleRenderTarget(O),et.updateRenderTargetMipmap(O)),K&&D.end(P),C.isScene===!0&&C.onAfterRender(P,C,H),Ce.resetDefaultState(),L=-1,B=null,y.pop(),y.length>0?(S=y[y.length-1],et.setTextureUnits(S.state.textureUnits),ve===!0&&ie.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,V!==null&&V.renderEnd()};function fu(C,H,Q,K){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let Oe=H.isArrayCamera?be:le;if(!C.frustumCulled||C.intersectsFrustum(Oe)){K&&Ve.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);let Ae=he.update(C),Le=C.material;Le.visible&&A.push(C,Ae,Le,Q,Ve.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let Oe=H.isArrayCamera?be:le;if(!C.frustumCulled||C.intersectsFrustum(Oe)){let Ae=he.update(C),Le=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ve.copy(C.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ve.copy(Ae.boundingSphere.center)),Ve.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(Le)){let We=Ae.groups;for(let je=0,xt=We.length;je<xt;je++){let ze=We[je],mt=Le[ze.materialIndex];mt&&mt.visible&&A.push(C,Ae,mt,Q,Ve.z,ze,H)}}else Le.visible&&A.push(C,Ae,Le,Q,Ve.z,null,H)}}}let we=C.children;for(let Oe=0,Ae=we.length;Oe<Ae;Oe++)fu(we[Oe],H,Q,K)}function If(C,H,Q,K){let{opaque:j,transmissive:we,transparent:Oe}=C;S.setupLightsView(Q),ve===!0&&ie.setGlobalState(P.clippingPlanes,Q),K&&_e.viewport(q.copy(K)),j.length>0&&fa(j,H,Q),we.length>0&&fa(we,H,Q),Oe.length>0&&fa(Oe,H,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Pf(C,H,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let ze=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new vn(1,1,{generateMipmaps:!0,type:ze?Ln:hn,minFilter:Ui,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let we=S.state.transmissionRenderTarget[K.id],Oe=K.viewport||q;we.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Le=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(we),P.getClearColor(G),te=P.getClearAlpha(),te<1&&P.setClearColor(16777215,.5),P.clear(),gt&&Fe.render(Q);let je=P.toneMapping;P.toneMapping=zn;let xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),ve===!0&&ie.setGlobalState(P.clippingPlanes,K),fa(C,Q,K),et.updateMultisampleRenderTarget(we),et.updateRenderTargetMipmap(we),pt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,Ht=H.length;mt<Ht;mt++){let Lt=H[mt],{object:Pt,geometry:sn,material:Be,group:pn}=Lt;if(Be.side===qt&&Pt.layers.test(K.layers)){let St=Be.side;Be.side=nn,Be.needsUpdate=!0,Lf(Pt,Q,K,sn,Be,pn),Be.side=St,Be.needsUpdate=!0,ze=!0}}ze===!0&&(et.updateMultisampleRenderTarget(we),et.updateRenderTargetMipmap(we))}P.setRenderTarget(Ae,Le,We),P.setClearColor(G,te),xt!==void 0&&(K.viewport=xt),P.toneMapping=je}function fa(C,H,Q){let K=H.isScene===!0?H.overrideMaterial:null;for(let j=0,we=C.length;j<we;j++){let Oe=C[j],{object:Ae,geometry:Le,group:We}=Oe,je=Oe.material;je.allowOverride===!0&&K!==null&&(je=K),Ae.layers.test(Q.layers)&&Lf(Ae,H,Q,Le,je,We)}}function Lf(C,H,Q,K,j,we){V!==null&&j.isNodeMaterial&&V.setObject(C,j),C.onBeforeRender(P,H,Q,K,j,we),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(P,H,Q,K,C,we),j.transparent===!0&&j.side===qt&&j.forceSinglePass===!1?(j.side=nn,j.needsUpdate=!0,P.renderBufferDirect(Q,H,K,j,C,we),j.side=vi,j.needsUpdate=!0,P.renderBufferDirect(Q,H,K,j,C,we),j.side=qt):P.renderBufferDirect(Q,H,K,j,C,we),C.onAfterRender(P,H,Q,K,j,we)}function Nf(C){let H=0;for(let Q of C)Q.texture!==null&&H++;return H}function Jr(C,H,Q){H.isScene!==!0&&(H=dt);let K=Ze.get(C),j=S.state.lights,we=S.state.shadowsArray,Oe=j.state.version,Ae=ae.getParameters(C,j.state,we,H,Q,S.state.lightProbeGridArray),Le=ae.getProgramCacheKey(Ae),We=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;let je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=U.get(C.envMap||K.environment,je),K.envMapRotation=K.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",ct),We=new Map,K.programs=We,K.programVariants=new Map);let xt=We.get(Le);if(xt!==void 0){if(K.currentProgram===xt&&K.lightsStateVersion===Oe)return Uf(C,Ae),xt}else Ae.uniforms=ae.getUniforms(C),V!==null&&C.isNodeMaterial&&V.build(C,Q,Ae),C.onBeforeCompile(Ae,P),xt=ae.acquireProgram(Ae,Le),We.set(Le,xt),K.uniforms=Ae.uniforms;let ze=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=ie.uniform),Uf(C,Ae),K.needsLights=A0(C),K.lightsStateVersion=Oe,K.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.sunLights.value=j.state.sun,ze.sunLightShadows.value=j.state.sunShadow,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.sunShadowMatrix.value=j.state.sunShadowMatrix,ze.sunShadowCascade.value=j.state.sunShadowCascade,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Nf(S.state.lightProbeGridArray),K.currentProgram=xt,K.uniformsList=null,xt}function S0(C,H,Q,K,j){let we=Ze.get(C),Oe=we.currentProgram.id+","+K+","+j,Ae=we.programVariants.get(Oe);return Ae===void 0?(Ae=Jr(C,H,Q),we.programVariants.set(Oe,Ae)):(we.currentProgram=Ae,we.uniformsList=null,we.outputColorSpace=K,we.toneMapping=j),Ae}function Df(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Rr.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Uf(C,H){let Q=Ze.get(C);Q.outputColorSpace=H.outputColorSpace,Q.batching=H.batching,Q.batchingColor=H.batchingColor,Q.instancing=H.instancing,Q.instancingColor=H.instancingColor,Q.instancingMorph=H.instancingMorph,Q.skinning=H.skinning,Q.morphTargets=H.morphTargets,Q.morphNormals=H.morphNormals,Q.morphColors=H.morphColors,Q.morphTargetsCount=H.morphTargetsCount,Q.numClippingPlanes=H.numClippingPlanes,Q.numIntersection=H.numClipIntersection,Q.vertexAlphas=H.vertexAlphas,Q.vertexTangents=H.vertexTangents,Q.toneMapping=H.toneMapping}function T0(C,H,Q,K,j){H.isScene!==!0&&(H=dt),et.resetTextureUnits();let we=H.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Ae=O===null?P.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:vt.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,We=U.get(K.envMap||Oe,Le),je=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,xt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!Q.morphAttributes.position,mt=!!Q.morphAttributes.normal,Ht=!!Q.morphAttributes.color,Lt=zn;K.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,sn=Pt!==void 0?Pt.length:0,Be=Ze.get(K),pn=S.state.lights;if(ve===!0&&(De===!0||C!==B)){let Nt=C===B&&K.id===L;ie.setState(K,C,Nt)}let St=!1,us=!1;K.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==pn.state.version||j.isBatchedMesh&&Be.batching===!1||!j.isBatchedMesh&&Be.batching===!0||j.isBatchedMesh&&Be.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Be.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Be.instancing===!1||!j.isInstancedMesh&&Be.instancing===!0||j.isSkinnedMesh&&Be.skinning===!1||!j.isSkinnedMesh&&Be.skinning===!0||j.isInstancedMesh&&Be.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Be.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Be.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Be.instancingMorph===!1&&j.morphTexture!==null||Be.envMap!==We||K.fog===!0&&Be.fog!==we||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ie.numPlanes||Be.numIntersection!==ie.numIntersection)||Be.vertexAlphas!==je||Be.vertexTangents!==xt||Be.morphTargets!==ze||Be.morphNormals!==mt||Be.morphColors!==Ht||Be.morphTargetsCount!==sn||Be.numLightProbeGrids!==Nf(S.state.lightProbeGridArray)?St=!0:(Be.outputColorSpace!==Ae||Be.toneMapping!==Lt)&&(us=!0):(St=!0,Be.__version=K.version);let rn=Be.currentProgram;(St===!0||us===!0)&&(rn=us===!0?S0(K,H,j,Ae,Lt):Jr(K,H,j),V&&K.isNodeMaterial&&V.onUpdateProgram(K,rn,Be));let da=!1,Gi=!1,hs=!1,bt=rn.getUniforms(),jt=Be.uniforms;if(_e.useProgram(rn.program)&&(da=!0,Gi=!0,hs=!0),K.id!==L&&(L=K.id,Gi=!0),da||B!==C){_e.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),bt.setValue(W,"projectionMatrix",C.projectionMatrix),bt.setValue(W,"viewMatrix",C.matrixWorldInverse);let $t=bt.map.cameraPosition;$t!==void 0&&$t.setValue(W,nt.setFromMatrixPosition(C.matrixWorld)),It.logarithmicDepthBuffer&&bt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&bt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,Gi=!0,hs=!0)}if(Be.needsLights&&(pn.state.sunShadowMap.length>0&&bt.setValue(W,"sunShadowMap",pn.state.sunShadowMap,et),pn.state.directionalShadowMap.length>0&&bt.setValue(W,"directionalShadowMap",pn.state.directionalShadowMap,et),pn.state.spotShadowMap.length>0&&bt.setValue(W,"spotShadowMap",pn.state.spotShadowMap,et),pn.state.pointShadowMap.length>0&&bt.setValue(W,"pointShadowMap",pn.state.pointShadowMap,et)),j.isSkinnedMesh){bt.setOptional(W,j,"bindMatrix"),bt.setOptional(W,j,"bindMatrixInverse");let Nt=j.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(W,"boneTexture",Nt.boneTexture,et))}j.isBatchedMesh&&(bt.setOptional(W,j,"batchingTexture"),bt.setValue(W,"batchingTexture",j._matricesTexture,et),bt.setOptional(W,j,"batchingIdTexture"),bt.setValue(W,"batchingIdTexture",j._indirectTexture,et),bt.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&bt.setValue(W,"batchingColorTexture",j._colorsTexture,et));let Yn=Q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&z.update(j,Q,rn),(Gi||Be.receiveShadow!==j.receiveShadow)&&(Be.receiveShadow=j.receiveShadow,bt.setValue(W,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(jt.envMapIntensity.value=H.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Ly()),Gi){if(bt.setValue(W,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&w0(jt,hs),we&&K.fog===!0&&ye.refreshFogUniforms(jt,we),ye.refreshMaterialUniforms(jt,K,pe,Se,S.state.transmissionRenderTarget[C.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Nt=b,$t=0;for(let ai of S.state.lightProbeGridArray)ai.texture!==null&&(Nt.textures[$t]=ai.texture,Nt.min[$t]=ai.boundingBox.min,Nt.max[$t]=ai.boundingBox.max,Nt.resolution[$t]=ai.resolution,Nt.intensity[$t]=ai.intensity,$t++);for(let ai in Nt)Nt[ai].length=$t;jt.probesSH.value=Nt.textures,jt.probesMin.value=Nt.min,jt.probesMax.value=Nt.max,jt.probesResolution.value=Nt.resolution,jt.probesIntensity.value=Nt.intensity}Rr.upload(W,Df(Be),jt,et)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Rr.upload(W,Df(Be),jt,et),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&bt.setValue(W,"center",j.center),bt.setValue(W,"modelViewMatrix",j.modelViewMatrix),bt.setValue(W,"normalMatrix",j.normalMatrix),bt.setValue(W,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Nt=K.uniformsGroups;for(let $t=0,ai=Nt.length;$t<ai;$t++){let Of=Nt[$t];Re.update(Of,rn),Re.bind(Of,rn)}}return rn}function w0(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function A0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,H,Q){let K=Ze.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ze.get(C.texture).__webglTexture=H,Ze.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let Q=Ze.get(C);Q.__webglFramebuffer=H,Q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,Q=0){O=C,R=H,I=Q;let K=null,j=!1,we=!1;if(C){let Ae=Ze.get(C);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(W.FRAMEBUFFER,Ae.__webglFramebuffer),q.copy(C.viewport),$.copy(C.scissor),se=C.scissorTest,_e.viewport(q),_e.scissor($),_e.setScissorTest(se),L=-1;return}else if(Ae.__webglFramebuffer===void 0)et.setupRenderTarget(C);else if(Ae.__hasExternalTextures)et.rebindTextures(C,Ze.get(C.texture).__webglTexture,Ze.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(Ae.__boundDepthTexture!==je){if(je!==null&&Ze.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(C)}}let Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let We=Ze.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(We[H])?K=We[H][Q]:K=We[H],j=!0):C.samples>0&&et.useMultisampledRTT(C)===!1?K=Ze.get(C).__webglMultisampledFramebuffer:Array.isArray(We)?K=We[Q]:K=We,q.copy(C.viewport),$.copy(C.scissor),se=C.scissorTest}else q.copy(He).multiplyScalar(pe).round(),$.copy(Ye).multiplyScalar(pe).round(),se=rt;if(Q!==0&&(K=k),_e.bindFramebuffer(W.FRAMEBUFFER,K)&&_e.drawBuffers(C,K),_e.viewport(q),_e.scissor($),_e.setScissorTest(se),j){let Ae=Ze.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Q)}else if(we){let Ae=H;for(let Le=0;Le<C.textures.length;Le++){let We=Ze.get(C.textures[Le]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Le,We.__webglTexture,Q,Ae)}}else if(C!==null&&Q!==0){let Ae=Ze.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ae.__webglTexture,Q)}L=-1};function Ff(C){let H=Ze.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=It.textureFormatReadable(C.format),H.__typeReadable=It.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,Q,K,j,we,Oe,Ae=0){if(!(C&&C.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le){let We=_e.getBoundFramebuffer(W.READ_FRAMEBUFFER);_e.bindFramebuffer(W.READ_FRAMEBUFFER,Le);try{let je=C.textures[Ae],xt=je.format,ze=je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ae);let mt=Ff(je);if(mt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-K&&Q>=0&&Q<=C.height-j&&W.readPixels(H,Q,K,j,ge.convert(xt),ge.convert(ze),we)}finally{_e.bindFramebuffer(W.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,H,Q,K,j,we,Oe,Ae=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ze.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(H>=0&&H<=C.width-K&&Q>=0&&Q<=C.height-j){let We=_e.getBoundFramebuffer(W.READ_FRAMEBUFFER);_e.bindFramebuffer(W.READ_FRAMEBUFFER,Le);let je=C.textures[Ae],xt=je.format,ze=je.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ae);let mt=Ff(je);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ht),W.bufferData(W.PIXEL_PACK_BUFFER,we.byteLength,W.STREAM_READ),W.readPixels(H,Q,K,j,ge.convert(xt),ge.convert(ze),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(W.READ_FRAMEBUFFER,We);let Lt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await op(W,Lt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ht),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,we),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ht),W.deleteSync(Lt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,Q=0){let K=Math.pow(2,-Q),j=Math.floor(C.image.width*K),we=Math.floor(C.image.height*K),Oe=H!==null?H.x:0,Ae=H!==null?H.y:0;et.setTexture2D(C,0),_e.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,Q,0,0,Oe,Ae,j,we),_e.unbindTexture()},this.copyTextureToTexture=function(C,H,Q=null,K=null,j=0,we=0){let Oe,Ae,Le,We,je,xt,ze,mt,Ht,Lt=C.isCompressedTexture?C.mipmaps[we]:C.image;if(Q!==null)Oe=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,We=Q.min.x,je=Q.min.y,xt=Q.isBox3?Q.min.z:0;else{let bt=Math.pow(2,-j);Oe=Math.floor(C.width*bt),Ae=Math.floor(C.height*bt),C.isDataArrayTexture?Le=Lt.depth:C.isData3DTexture?Le=Math.floor(Lt.depth*bt):Le=1,We=0,je=0,xt=0}K!==null?(ze=K.x,mt=K.y,Ht=K.z):(ze=0,mt=0,Ht=0);let Pt=ge.convert(H.format),sn=ge.convert(H.type),Be;H.isData3DTexture?(et.setTexture3D(H,0),Be=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(et.setTexture2DArray(H,0),Be=W.TEXTURE_2D_ARRAY):(et.setTexture2D(H,0),Be=W.TEXTURE_2D),_e.activeTexture(W.TEXTURE0),_e.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),_e.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_e.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let pn=_e.getParameter(W.UNPACK_ROW_LENGTH),St=_e.getParameter(W.UNPACK_IMAGE_HEIGHT),us=_e.getParameter(W.UNPACK_SKIP_PIXELS),rn=_e.getParameter(W.UNPACK_SKIP_ROWS),da=_e.getParameter(W.UNPACK_SKIP_IMAGES);_e.pixelStorei(W.UNPACK_ROW_LENGTH,Lt.width),_e.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt.height),_e.pixelStorei(W.UNPACK_SKIP_PIXELS,We),_e.pixelStorei(W.UNPACK_SKIP_ROWS,je),_e.pixelStorei(W.UNPACK_SKIP_IMAGES,xt);let Gi=C.isDataArrayTexture||C.isData3DTexture,hs=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let bt=Ze.get(C),jt=Ze.get(H),Yn=Ze.get(bt.__renderTarget),Nt=Ze.get(jt.__renderTarget);_e.bindFramebuffer(W.READ_FRAMEBUFFER,Yn.__webglFramebuffer),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let $t=0;$t<Le;$t++)Gi&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.get(C).__webglTexture,j,xt+$t),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.get(H).__webglTexture,we,Ht+$t)),W.blitFramebuffer(We,je,We+Oe,je+Ae,ze,mt,ze+Oe,mt+Ae,W.DEPTH_BUFFER_BIT,W.NEAREST);_e.bindFramebuffer(W.READ_FRAMEBUFFER,null),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Ze.has(C)){let bt=Ze.get(C),jt=Ze.get(H);_e.bindFramebuffer(W.READ_FRAMEBUFFER,Y),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,Z);for(let Yn=0;Yn<Le;Yn++)Gi?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,bt.__webglTexture,j,xt+Yn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,bt.__webglTexture,j),hs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,jt.__webglTexture,we,Ht+Yn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,jt.__webglTexture,we),j!==0?W.blitFramebuffer(We,je,We+Oe,je+Ae,ze,mt,ze+Oe,mt+Ae,W.COLOR_BUFFER_BIT,W.NEAREST):hs?W.copyTexSubImage3D(Be,we,ze,mt,Ht+Yn,We,je,Oe,Ae):W.copyTexSubImage2D(Be,we,ze,mt,We,je,Oe,Ae);_e.bindFramebuffer(W.READ_FRAMEBUFFER,null),_e.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else hs?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Be,we,ze,mt,Ht,Oe,Ae,Le,Pt,sn,Lt.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Be,we,ze,mt,Ht,Lt.width,Lt.height,Le,Pt,Lt.data):W.texSubImage3D(Be,we,ze,mt,Ht,Oe,Ae,Le,Pt,sn,Lt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,we,ze,mt,Oe,Ae,Pt,sn,Lt.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,we,ze,mt,Lt.width,Lt.height,Pt,Lt.data):W.texSubImage2D(W.TEXTURE_2D,we,ze,mt,Oe,Ae,Pt,sn,Lt);_e.pixelStorei(W.UNPACK_ROW_LENGTH,pn),_e.pixelStorei(W.UNPACK_IMAGE_HEIGHT,St),_e.pixelStorei(W.UNPACK_SKIP_PIXELS,us),_e.pixelStorei(W.UNPACK_SKIP_ROWS,rn),_e.pixelStorei(W.UNPACK_SKIP_IMAGES,da),we===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Be),_e.unbindTexture()},this.initRenderTarget=function(C){Ze.get(C).__webglFramebuffer===void 0&&et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?et.setTextureCube(C,0):C.isData3DTexture?et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?et.setTexture2DArray(C,0):et.setTexture2D(C,0),_e.unbindTexture()},this.resetState=function(){R=0,I=0,O=null,_e.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var xe=Math.PI,T=(i=0,e=0,t=0)=>new X(i,e,t),Ke=(i,e,t)=>i<e?e:i>t?t:i,tt=(i,e,t)=>i+(e-i)*t,Ot=(i,e,t)=>{let n=Ke((t-i)/(e-i),0,1);return n*n*(3-2*n)},tn=i=>()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ce=(i,e)=>i+Math.random()*(e-i);var Gn=(i,e)=>{let t=(e-i)%(2*xe);return t>xe?t-2*xe:t<-xe?t+2*xe:t},Nn=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},Ny=new Mn,Dy=new xn,Ne=(i,e,t,n=0,s=0,r=0,o=1,a=o,l=o)=>new qe().compose(T(i,e,t),Dy.setFromEuler(Ny.set(s,n,r,"YXZ")),T(o,a,l)),ni=class{constructor(e=0){this.bloc=e,this.g=new Map,this.teinte=[1,1,1],this.M=null}seau(e,t,n){let s=this.bloc?e+"|"+Math.floor(t/this.bloc)+"|"+Math.floor(n/this.bloc):e,r=this.g.get(s);return r||this.g.set(s,r={m:e,p:[],n:[],u:[],c:[],i:[]}),r}quad(e,t,n,s,r,o,a){this.M&&([t,n,s,r]=[t,n,s,r].map(p=>p.clone().applyMatrix4(this.M)));let l=n.clone().sub(t),c=r.clone().sub(t),u=l.clone().cross(c);u.lengthSq()<1e-12&&u.copy(s).sub(t).cross(c),u.normalize();let h=this.seau(e,(t.x+s.x)/2,(t.z+s.z)/2),f=h.p.length/3,d=this.teinte;if(!o)if(Math.abs(u.y)>.75)o=[t,n,s,r].map(p=>[p.x,-p.z]);else{let p=Math.hypot(u.x,u.z)||1,v=u.z/p,m=-u.x/p;o=[t,n,s,r].map(g=>[g.x*v+g.z*m,g.y/Math.max(.35,p)])}return[t,n,s,r].forEach((p,v)=>{h.p.push(p.x,p.y,p.z),h.n.push(u.x,u.y,u.z),h.u.push(o[v][0],o[v][1]);let m=a?a[v]:1;h.c.push(d[0]*m,d[1]*m,d[2]*m)}),h.i.push(f,f+1,f+2,f,f+2,f+3),this}boite(e,t,n,s,r,o,a,l="hbnseo",c=0){let u=(f,d,p)=>T(f,d,p),h=c?[1-c,1-c,1,1]:null;return l.includes("s")&&this.quad(e,u(t,n,a),u(r,n,a),u(r,o,a),u(t,o,a),null,h),l.includes("n")&&this.quad(e,u(r,n,s),u(t,n,s),u(t,o,s),u(r,o,s),null,h),l.includes("e")&&this.quad(e,u(r,n,a),u(r,n,s),u(r,o,s),u(r,o,a),null,h),l.includes("o")&&this.quad(e,u(t,n,s),u(t,n,a),u(t,o,a),u(t,o,s),null,h),l.includes("h")&&this.quad(e,u(t,o,a),u(r,o,a),u(r,o,s),u(t,o,s)),l.includes("b")&&this.quad(e,u(t,n,s),u(r,n,s),u(r,n,a),u(t,n,a)),this}bloc_(e,t,n,s,r,o,a,l=0,c=0,u=0){let h=this.M,f=Ne(t,n,s,l,c,u);return this.M=h?h.clone().multiply(f):f,this.boite(e,-r/2,-o/2,-a/2,r/2,o/2,a/2),this.M=h,this}geo(e,t,n,s=1){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.uv,l=this.M?n?this.M.clone().multiply(n):this.M:n,c=T(),u=l?new Qe().getNormalMatrix(l):null;c.fromBufferAttribute(r,0),l&&c.applyMatrix4(l);let h=this.seau(e,c.x,c.z),f=h.p.length/3,d=this.teinte;for(let v=0;v<r.count;v++)c.fromBufferAttribute(r,v),l&&c.applyMatrix4(l),h.p.push(c.x,c.y,c.z),c.fromBufferAttribute(o,v),u&&c.applyMatrix3(u).normalize(),h.n.push(c.x,c.y,c.z),h.u.push((a?a.getX(v):0)*s,(a?a.getY(v):0)*s),h.c.push(...d);let p=l&&l.determinant()<0;if(t.index)for(let v=0;v<t.index.count;v+=3){let m=t.index.getX(v),g=t.index.getX(v+1),_=t.index.getX(v+2);p?h.i.push(f+m,f+_,f+g):h.i.push(f+m,f+g,f+_)}else for(let v=0;v<r.count;v+=3)h.i.push(f+v,f+v+1,f+v+2);return this}cyl(e,t,n,s,r,o,a,l=12,c=0,u=0,h=0){return this.geo(e,new gi(o,r,a,l),Ne(t,n,s,c,u,h),Math.max(1,r*6))}boule(e,t,n,s,r,o=r,a=r,l=14,c=10){return this.geo(e,new xi(1,l,c),Ne(t,n,s,0,0,0,r,o,a))}tube(e,t,n,s,r=6,o=s){let a=n.clone().sub(t),l=a.length();return this.geo(e,new gi(o,s,l,r),new qe().compose(t.clone().add(n).multiplyScalar(.5),new xn().setFromUnitVectors(T(0,1,0),a.normalize()),T(1,1,1)),Math.max(1,l))}tour(e,t,n,s,r,o=16,a=2){return this.geo(e,new Uo(r.map(l=>new ue(l[0],l[1])),o),Ne(t,n,s),a)}geometrie(e,t=1){let n=new Ct,s=e.p.length/3;n.setAttribute("position",new st(e.p,3));let r=new Int8Array(s*4),o=new Uint8Array(s*4);for(let a=0;a<s;a++){for(let l=0;l<3;l++)r[a*4+l]=Math.round(e.n[a*3+l]*127),o[a*4+l]=Ke(Math.round(e.c[a*3+l]*170),0,255);o[a*4+3]=255}n.setAttribute("normal",new _t(r,4,!0)),n.setAttribute("color",new _t(o,4,!0));for(let a=0;a<e.u.length;a++)e.u[a]*=t;return n.setAttribute("uv",new st(e.u,2)),n.setIndex(e.i),n.computeBoundingSphere(),n}};var At={t:{value:0},pluie:{value:1},refl:{value:null},mRefl:{value:new qe},kRefl:{value:1},det:{value:null},eclair:{value:0},aniso:8},Uy=new zo,qh={},Zh=[],Kp=()=>{let i=Zh;return Zh=[],Promise.all(i)};function Ps(i,e=!0,t=!0){if(qh[i])return qh[i];let n;Zh.push(new Promise(r=>n=r));let s=qh[i]=Uy.load(i,n,void 0,()=>{console.warn("image absente",i),n()});return e&&(s.colorSpace=Ut),t&&(s.wrapS=s.wrapT=cr),s.anisotropy=At.aniso,s}var jp={asphalte:["asphalt_02",4,"#8c8f94",1,0,1.1,1],trottoir:["concrete_tiles_02",1.9,"#b3b5b6",1,0,1,1],bordure:["concrete_wall_008",2,"#a9a79f",.9,0,1,1],paves:["cobblestone_floor_08",2.6,"#a8abb0",.9,0,1.3,1],pavesM:["cobblestone_floor_04",2.6,"#a3a69a",1,0,1.3,1],terre:["sol_foret",2.6,"#a89e92",1,0,1.2,1],herbe:["leafy_grass",2.6,"#76805a",1,0,1,1],gravier:["ballast",1.1,"#9c9a94",1,0,1,1],dalle:["large_grey_tiles",2.4,"#a7abb0",.7,0,1,1],betonSol:["concrete_floor_worn_001",3,"#b9b5ac",.8,0,1,1],brique:["red_brick_03",2,"#c9b8b0"],brique2:["factory_brick",2.2,"#b9aaa0"],pierre:["sandstone_blocks_05",2.6,"#b5b0a4",1,0,1.2],pierreL:["marble_01",2.8,"#a9a293",1,0,1],moellon:["stone_wall",2.4,"#a29f98",1,0,1.2],enduit:["plastered_wall",3,"#b6ac9a"],enduitG:["grey_plaster",3,"#b9b9b2"],enduitS:["white_plaster_02",3,"#c9c2b2"],beton:["concrete_wall_008",3,"#a8a8a2"],ardoise:["roof_slates_02",2.4,"#5d646e",.8],tuiles:["clay_roof_tiles_02",2,"#8a6456"],bois:["dark_wood",1.6,"#8c7f74",.9],planches:["brown_planks_03",1.6,"#b5a898"],planchesB:["weathered_brown_planks",2,"#a8978a"],volet:["wood_shutter",1.2,"#8f9a92"],voletR:["wood_shutter",1.2,"#96685c"],voletB:["wood_shutter",1.2,"#6d7f92"],parquet:["herringbone_parquet",1.8,"#9c8a74",.8,0,1,1],caisse:["plywood",1.4,"#c2ab8c"],noyer:["walnut_veneer",1.6,"#93735c",.6],table:["wood_table_worn",1.2,"#b5aaa0",.8],tole:["corrugated_iron_02",2.2,"#aab2b8",.7,.5],rouille:["rusty_metal_02",2,"#8c7c70",1,.4],fer:["metal_plate_02",1.4,"#3c4046",.55,.8,.6],ferN:["white_stucco",1,"#17181b",.42,.6,.4],acier:["metal_plate_02",1.6,"#8d949a",.5,.9,.5],vert:["green_metal_rust",1.6,"#9aa89c",.7,.3],conteneur:["box_profile_metal_sheet",2.4,"#b98f84",.7,.3],blanc:["white_stucco",2,"#c9c9c4",.7],noir:["white_stucco",2,"#1c1d20",.5],rouge:["white_stucco",2,"#7c1c17",.42,.1],jaune:["white_stucco",2,"#b8862a",.5],creme:["white_stucco",2,"#c7b996",.7],bleu:["white_stucco",2,"#1f3a5f",.5],vertF:["white_stucco",2,"#1f3b30",.42,.1],caoutchouc:["white_stucco",.5,"#131315",.9],tissu:["dirty_carpet",.6,"#4c4a52"],tissuR:["dirty_carpet",.6,"#5d1f22"],toile:["hessian_230",.6,"#97907c"],papier:["papier_damas",1.1,"#8a6a5c"],carrelage:["long_white_tiles",1.6,"#c2c2ba",.5],damier:["floor_tiles_06",2.4,"#a8a49c",.6,0,1,1],tombe:["grey_plaster",1.6,"#8b8f8a"],ecorce:["bark_brown_02",1.1,"#7a736c",1,0,1.3],miroir:["white_stucco",4,"#aab4bc",.05,.95,0],laiton:["white_stucco",1,"#a8803a",.3,1,.2]},Xh={lampe:["#ffd9a0",9],neonR:["#ff2a1c",7],neonV:["#2cff74",6],neonB:["#58b4ff",6],feuR:["#ff1a0c",6],ampoule:["#ffe2b4",6],ecran:["#7fd0ff",1.6],braise:["#ff6a1c",3]},Yh=new Map;function Si(i,e={}){let t=!!e.sol,n=e.dehors!==!1;return i.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT:At.t,uPl:At.pluie,tRe:At.refl,uMR:At.mRefl,uKR:At.kRefl,tDet:At.det,uEc:At.eclair},e.u||{}),e.vert&&(s.vertexShader=e.vert(s.vertexShader)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uT,uPl,uKR,uEc; uniform sampler2D tDet,tRe; uniform mat4 uMR; ${e.decl||""}`).replace("#include <map_fragment>",`#include <map_fragment>
vec3 vOe=(vec4(vViewPosition,0.)*viewMatrix).xyz, wP=cameraPosition-vOe; float dOe=length(vOe); vec3 nPl=normalize(cross(dFdx(wP),dFdy(wP))); float eau=0.,humide=0.;
#ifdef DEHORS
{ vec3 a=abs(nPl); vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy; vec4 gr=texture2D(tDet,q*.071),gg=texture2D(tDet,q*.33+.4); diffuseColor.rgb*=.80+.42*gr.b*(.6+.8*gg.b); humide=uPl;
if(a.y<.5){ float co=texture2D(tDet,vec2(q.x*.9,q.y*.045+.1)).b; diffuseColor.rgb*=1.-.38*smoothstep(.45,.75,co)*uPl; diffuseColor.rgb*=.62+.38*smoothstep(.0,1.1,wP.y); }
else { diffuseColor.rgb*=1.-.35*uPl; }
}
#endif
#ifdef SOL
{ float f=texture2D(tDet,wP.xz*.031).b*.65+texture2D(tDet,wP.zx*.11+.37).b*.35; eau=uPl*smoothstep(.49,.56,f)*smoothstep(.6,.95,nPl.y); diffuseColor.rgb*=1.-.45*eau; }
#endif
${e.couleur||""}`).replace("float roughnessFactor = roughness;","").replace("#include <roughnessmap_fragment>",`float roughnessFactor=roughness*${i.normalMap?"texture2D(normalMap,vNormalMapUv).b":"1."}; roughnessFactor=mix(roughnessFactor,roughnessFactor*.48+.08,humide); roughnessFactor=clamp(mix(roughnessFactor,.05,eau),.045,1.); ${e.rugo||""}`).replace("#include <normal_fragment_maps>",i.normalMap?`{ vec3 mN; mN.xy=(texture2D(normalMap,vNormalMapUv).xy*2.-1.)*normalScale*(1.-.93*eau);
#ifdef SOL
if(eau>.2&&dOe<16.){ vec2 rp=wP.xz*2.6,ce=floor(rp); vec2 on=vec2(0.); for(int i=0;i<2;i++){ vec2 h=fract(sin(vec2(dot(ce+float(i)*7.3,vec2(127.1,311.7)),dot(ce+float(i)*3.1,vec2(269.5,183.3))))*43758.5); float te=fract(uT*1.3+h.x); vec2 d=fract(rp)-.5-(h-.5)*.5; float r=length(d); on+=normalize(d+1e-4)*sin((r-te*.5)*46.)*smoothstep(.07,.0,abs(r-te*.5))*(1.-te); } mN.xy+=on*.22*eau*smoothstep(16.,6.,dOe); }
#endif
mN.z=sqrt(max(.04,1.-dot(mN.xy,mN.xy))); normal=normalize(tbn*mN); }`:"#include <normal_fragment_maps>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${e.emis||""}`).replace("#include <opaque_fragment>",`
#ifdef SOL
{ vec3 nW=inverseTransformDirection(normal,viewMatrix),vd=vOe/dOe; vec4 pr=uMR*vec4(wP.x,0.,wP.z,1.); vec2 uv=pr.xy/pr.w+nW.xz*vec2(.16,.05); float nv=max(dot(nW,vd),0.),ro=roughnessFactor,F=.02+.98*pow(1.-nv,5.); F*=mix(1.,.55,smoothstep(.05,.5,ro)); float l=ro*9.; vec3 r=textureLod(tRe,uv,l).rgb; if(ro>.1){ r=r*.4+(textureLod(tRe,uv+vec2(0.,.02+ro*.06),l).rgb+textureLod(tRe,uv-vec2(0.,.01+ro*.03),l).rgb)*.3; }
outgoingLight+=min(r,vec3(20.))*F*uKR*mix(smoothstep(.75,.2,ro),1.,eau)*1.25; }
#endif
${e.fin||""}
#include <opaque_fragment>`)},i.defines={...i.defines,...t?{SOL:1}:{},...n?{DEHORS:1}:{}},i.customProgramCacheKey=()=>"sv"+t+n+!!i.normalMap+(e.cle||""),i}function Dn(i){if(Yh.has(i))return Yh.get(i);let e=i[0]==="!",t=e?i.slice(1):i,n;if(Xh[t])n=new Bn({color:new ke(Xh[t][0]).multiplyScalar(Xh[t][1])});else if(t==="vitre")n=new Wt({color:"#0a0f14",roughness:.07,metalness:.25,envMapIntensity:2.2});else if(t==="verre")n=new Wt({color:"#9fb4bc",roughness:.05,metalness:0,transparent:!0,opacity:.16,envMapIntensity:2,depthWrite:!1,side:qt});else if(t[0]==="@")n=Si(new Wt({map:Fy(t),alphaTest:.4,side:qt,roughness:.8,color:"#ffffff"}),{dehors:!1});else{let s=jp[t];if(!s)throw Error("mati\xE8re inconnue "+i);n=Si(new Wt({map:Ps(`tex/${s[0]}_c.webp`),normalMap:Ps(`tex/${s[0]}_n.webp`,!1),color:new ke(s[2]).multiplyScalar(1.5),vertexColors:!0,roughness:s[3]??1,metalness:s[4]??0,normalScale:new ue(s[5]??1,s[5]??1)}),{sol:s[6]&&!e,dehors:!e})}return n.userData.id=i,Yh.set(i,n),n}var Qi=i=>{let e=jp[i.replace("!","")];return e?1/e[1]:1},wc={},$h=(i,e)=>{wc[i]=e};function Fy(i){if(wc[i])return wc[i];let e=Oy[i];if(!e)throw Error("dessin "+i);let[t,n]=Nn(512);e(n);let s=new cn(t);return s.colorSpace=Ut,s.anisotropy=4,wc[i]=s}var Tc=i=>()=>(i=i*16807%2147483647)/2147483647,Oy={"@feuille"(i){let e=Tc(5);for(let t=0;t<7;t++){i.save(),i.translate(90+t%3*165,90+(t/3|0)*165),i.rotate(e()*6),i.fillStyle=`hsl(${18+e()*26},${40+e()*22}%,${16+e()*14}%)`,i.beginPath(),i.moveTo(0,-66);for(let n=0;n<10;n++){let s=-1.57+n*.628+.3,r=n%2?62:34;i.lineTo(Math.cos(s)*r,Math.sin(s)*r)}i.fill(),i.strokeStyle="rgba(0,0,0,.4)",i.lineWidth=3,i.beginPath(),i.moveTo(0,-60),i.lineTo(0,70),i.stroke(),i.restore()}},"@brin"(i){let e=Tc(9);for(let t=0;t<70;t++){let n=30+e()*452,s=160+e()*330,r=(e()-.5)*190;i.fillStyle=`hsl(${62+e()*36},${20+e()*18}%,${12+e()*15}%)`,i.beginPath(),i.moveTo(n-6,512),i.quadraticCurveTo(n+r*.25,512-s*.6,n+r,512-s),i.quadraticCurveTo(n+r*.3+5,512-s*.55,n+7,512),i.fill()}},"@lierre"(i){let e=Tc(3);for(let t=0;t<240;t++){let n=e()*512,s=e()*512,r=12+e()*20;Math.hypot(n-256,s-256)>250||(i.save(),i.translate(n,s),i.rotate(e()*6),i.fillStyle=`hsl(${88+e()*30},${26+e()*16}%,${9+e()*13}%)`,i.beginPath(),i.moveTo(0,-r),i.quadraticCurveTo(r,-r*.7,r*.8,0),i.quadraticCurveTo(r*.4,r,0,r*1.1),i.quadraticCurveTo(-r*.4,r,-r*.8,0),i.quadraticCurveTo(-r,-r*.7,0,-r),i.fill(),i.restore())}},"@papier"(i){let e=Tc(8);i.fillStyle="#b9b3a2",i.beginPath(),i.moveTo(40,30);for(let t=1;t<12;t++)i.lineTo(40+t*36,22+e()*22);for(let t=0;t<12;t++)i.lineTo(462+e()*20,30+t*40);for(let t=12;t>0;t--)i.lineTo(30+t*36,470+e()*24);i.fill(),i.fillStyle="#26241f",i.font="900 54px Georgia",i.fillText("LA D\xC9P\xCACHE",76,104),i.font="bold 34px Georgia",i.fillText("QUARANTAINE",76,162);for(let t=190;t<450;t+=14)i.fillStyle="rgba(40,38,34,.65)",i.fillRect(74,t,170-e()*40,5),i.fillRect(270,t,170-e()*40,5);i.fillStyle="rgba(90,70,40,.25)";for(let t=0;t<9;t++)i.beginPath(),i.arc(e()*512,e()*512,20+e()*60,0,7),i.fill()},"@avis"(i){i.fillStyle="#c9bd9c",i.fillRect(70,16,372,480),i.fillStyle="#7e130f",i.fillRect(70,16,372,92),i.fillStyle="#efe6cf",i.font="900 54px Arial",i.textAlign="center",i.fillText("DANGER",256,82),i.fillStyle="#1e1b17",i.font="bold 33px Arial",["COUVRE-FEU TOTAL","RESTEZ CHEZ VOUS","N\u2019OUVREZ","\xC0 PERSONNE"].forEach((e,t)=>i.fillText(e,256,166+t*48)),i.font="24px Arial",i.fillText("Mairie de Sombreval",256,400),i.fillStyle="rgba(70,40,20,.28)",i.fillRect(70,300,372,60)}};var Ac={basse:{nom:"Basse",px:.75,ms:0,ombT:512,ombL:0,ombM:1024,refl:.25,ao:0,vol:10,points:2,spots:2,dist:70,det:1},moyenne:{nom:"Moyenne",px:.85,ms:2,ombT:1024,ombL:512,ombM:1024,refl:.35,ao:0,vol:14,points:3,spots:3,dist:95,det:1},haute:{nom:"Haute",px:1,ms:4,ombT:1024,ombL:1024,ombM:2048,refl:.5,ao:9,vol:20,points:4,spots:4,dist:130,det:0},ultra:{nom:"Ultra",px:1.25,ms:4,ombT:2048,ombL:1024,ombM:4096,refl:.75,ao:16,vol:32,points:4,spots:5,dist:170,det:0}},Ec={cinema:{nom:"Cin\xE9ma",o:[-.01,.004,.022],g:[.97,1,1.04],h:[1.07,1,.9],s:1.04,c:1.1},froid:{nom:"Nuit froide",o:[-.012,0,.03],g:[.92,1,1.1],h:[.95,1,1.06],s:.82,c:1.12},sepia:{nom:"Vieille pellicule",o:[.02,.01,0],g:[1.08,1,.88],h:[1.08,1,.82],s:.55,c:1.08},neutre:{nom:"Neutre",o:[0,0,0],g:[1,1,1],h:[1,1,1],s:1,c:1},noir:{nom:"Noir et blanc",o:[0,0,0],g:[1,1,1],h:[1,1,1],s:0,c:1.22}},By="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",Ti=9,na="uniform sampler2D tD; uniform vec4 pj; float lin(float n){ n=n*2.-1.; return 2.*pj.z*pj.w/(pj.w+pj.z-n*(pj.w-pj.z)); } float z(vec2 q){ return lin(texture2D(tD,q).r); } vec3 P(vec2 q){ float e=z(q); return vec3((q*2.-1.)*pj.xy*e,-e); }",Cc=class{constructor(e){let t=this.R=new bc({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});t.shadowMap.enabled=!0,t.shadowMap.type=ws,t.toneMapping=zn,t.info.autoReset=!1,this.ech=1,this.temps=0,this.S=new vs,this.C=new Qt(58,1,.08,420),this.C.layers.enable(1),this.CM=new Qt,this.CM.matrixAutoUpdate=!1,this.noir=new Ni(new Uint8Array([0,0,0,255]),1,1),this.noir.needsUpdate=!0,this.blanc=new Ni(new Uint8Array([255,255,255,255]),1,1),this.blanc.needsUpdate=!0;let n=this.S;this.amb=new ko("#6f86ad","#2a2c2c",1.15),n.add(this.amb);let s=this.lune=new Ho("#93b2ea",1.25);s.castShadow=!0,s.shadow.camera.near=1,s.shadow.camera.far=150,Object.assign(s.shadow.camera,{left:-38,right:38,top:38,bottom:-38}),s.shadow.bias=-6e-4,s.shadow.normalBias=.05,this.dirL=T(-.48,.74,.47).normalize(),n.add(s,s.target);let r=this.torche=new Ss("#fff1dc",0,42,.46,.55,1.1);r.castShadow=!0,r.shadow.camera.near=.25,r.shadow.bias=-.0012,r.shadow.normalBias=.02,r.shadow.radius=1.6,r.map=this.cookie(),n.add(r,r.target);let o=this.lampeO=new Ss("#ffc98a",0,17,1.02,.75,1.6);o.castShadow=!0,o.shadow.camera.near=.7,o.shadow.bias=-.002,o.shadow.normalBias=.04,o.shadow.radius=2.2,n.add(o,o.target),this.spots=[],this.points=[],this.fentes=[],this.src=[],this.uC={uT:At.t,uE:At.eclair,uL:{value:this.dirL}};let a=this.ciel=new at(new xi(300,32,20),new un({side:nn,depthWrite:!1,uniforms:this.uC,vertexShader:"varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 d; uniform float uT,uE; uniform vec3 uL; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z);} float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);} float fb(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
void main(){ vec3 v=normalize(d); float y=max(v.y,.0); vec2 p=v.xz/(y+.22)*1.5+uT*.012; float f=fb(p+fb(p*.6)*1.2),k=smoothstep(.28,.72,f),m=max(dot(v,uL),0.); vec3 c=mix(vec3(.010,.015,.026),vec3(.030,.038,.056),k); c+=vec3(.20,.25,.34)*pow(m,10.)*.30*(1.1-k*.8)+vec3(.9,.95,1.)*smoothstep(.9990,.9994,m)*2.2*(1.-k)+vec3(.32,.38,.5)*pow(m,180.)*.6; c+=vec3(.55,.62,.95)*uE*(.05+.9*pow(fb(p*1.7+7.),3.)*2.); c=mix(vec3(.018,.023,.032)+uE*vec3(.10,.12,.18),c,smoothstep(-.02,.22,v.y)); gl_FragColor=vec4(c,1.); }`}));a.frustumCulled=!1,a.renderOrder=-5,n.add(a),this.environnement(),this.qs=new vs,this.oc=new Ts(-1,1,1,-1,0,1),this.quad=new at(new Ct().setAttribute("position",new st([-1,-1,0,3,-1,0,-1,3,0],3)).setAttribute("uv",new st([0,0,2,0,0,2],2))),this.quad.frustumCulled=!1,this.qs.add(this.quad);let l=(f,d)=>new un({vertexShader:By,fragmentShader:`varying vec2 u;
`+f,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),c=f=>({value:f}),u=()=>c(new ue),h=()=>c(new it);this.mAO=l(na+`uniform vec2 px; uniform float s; void main(){ float r0=texture2D(tD,u).r; if(r0>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=P(u),a=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(px.x,0.)),c=P(u+vec2(0.,px.y))-p,e=p-P(u-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e)); float R=.7,k=0.,rp=min(.14,R/(-p.z*pj.y*2.)),an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832;
for(int i=0;i<16;i++){ if(float(i)>=s) break; float t=(float(i)+.5)/s,f=an+float(i)*2.3999632; vec2 q=u+vec2(cos(f)*pj.y/pj.x,sin(f))*rp*sqrt(t); vec3 v=P(q)-p; float l=dot(v,v); k+=max(0.,dot(v,n)-.01-.0012*-p.z)/(sqrt(l)+.02)*step(l,R*R)*(1.-l/(R*R)); } gl_FragColor=vec4(mix(clamp(1.-k/s*2.7,0.,1.),1.,smoothstep(24.,42.,-p.z)),0.,0.,1.); }`,{tD:c(null),pj:h(),px:u(),s:c(9)}),this.mV=l(na+`precision highp sampler2DShadow; uniform sampler2D tB; uniform mat4 iV,mT,mL,mM; uniform sampler2DShadow sT,sL,sM; uniform vec3 cT,tP,tW,cL,cM,dM,cam; uniform vec4 lP[${Ti}],lW[${Ti}]; uniform vec3 lC[${Ti}]; uniform float s,den,uT,kT,uE,lO,kV;
float om(sampler2DShadow m,mat4 M,vec3 p){ vec4 q=M*vec4(p,1.); q.xyz/=q.w; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.||q.z>1.) return 1.; return texture(m,vec3(q.xy,q.z-.0015)); }
float hg(float c,float g){ float k=1.+g*g-2.*g*c; return (1.-g*g)/(k*sqrt(k)); }
void main(){ float dz=z(u),far=52.; vec3 v=vec3((u*2.-1.)*pj.xy,-1.); float L=length(v); vec3 d=normalize((iV*vec4(v,0.)).xyz); float D=dz*L; if(texture2D(tD,u).r>.99999) D=160.; float m=min(D,far),j=fract(52.9829189*fract(dot(gl_FragCoord.xy+vec2(mod(uT*60.,4.)*5.58,0.),vec2(.06711056,.00583715)))); vec3 I=vec3(0.); float Tr=1.,t0=0.;
for(int i=0;i<32;i++){ if(float(i)>=s) break; float a=(float(i)+1.)/s,t1=m*a*a*(.35+.65*a)/1.,st=t1-t0; if(st<=0.) continue; vec3 p=cam+d*(t0+st*j); t0=t1;
float b=texture2D(tB,p.xz*.021+vec2(uT*.008,p.y*.05)).b*.6+texture2D(tB,p.zx*.063+vec2(p.y*.11,-uT*.013)).b*.4; float de=den*(.25+1.6*smoothstep(.30,.72,b))*exp(-max(p.y,0.)*.17)*(1.+1.4*exp(-max(p.y,0.)*1.6)); vec3 l=cM*(.25+.9*om(sM,mM,p))*hg(dot(d,dM),.35)*.5+vec3(.0026,.0034,.005)+uE*vec3(.05,.06,.09);
if(kT>0.){ vec3 w=p-tP; float q=length(w); w/=max(q,.01); float c=dot(w,tW); float co=smoothstep(.895,.965,c)*.75+smoothstep(.965,.995,c)*.6; co*=smoothstep(.2,4.5,q); if(co>0.) l+=cT*co/(q*q*.6+1.5)*om(sT,mT,p)*hg(dot(w,-d)*-1.,.45)*kV; }
for(int k=0;k<${Ti};k++){ vec3 w=lP[k].xyz-p; float q=dot(w,w); if(lP[k].w<=0.||q>lP[k].w*lP[k].w) continue; float r=sqrt(q); w/=r; float c=1.; if(lW[k].w>-1.) c=smoothstep(lW[k].w,mix(lW[k].w,1.,.55),dot(-w,lW[k].xyz)); float f=1.-q/(lP[k].w*lP[k].w); vec3 e=lC[k]*c*f*f/(q+.5); if(k==0&&lO>0.) e*=om(sL,mL,p); l+=e*hg(dot(d,w),.3)*kV; }
float e=exp(-de*st); I+=Tr*(1.-e)*l*3.2; Tr*=e; }
float re=D-m; if(re>0.){ float e=exp(-den*.55*re*exp(-max(cam.y+d.y*(m+D)*.35,0.)*.10)); I+=Tr*(1.-e)*(vec3(.014,.018,.026)+uE*vec3(.10,.12,.18)+cM*.22); Tr*=e; } gl_FragColor=vec4(I,Tr); }`,{tD:c(null),pj:h(),tB:At.det,iV:c(new qe),mT:c(r.shadow.matrix),mL:c(o.shadow.matrix),mM:c(s.shadow.matrix),sT:c(null),sL:c(null),sM:c(null),cT:c(new ke),tP:c(T()),tW:c(T()),cL:c(new ke),cM:c(new ke),dM:c(this.dirL),cam:c(T()),lP:c([...Array(Ti)].map(()=>new it)),lW:c([...Array(Ti)].map(()=>new it(0,-1,0,-2))),lC:c([...Array(Ti)].map(()=>new ke)),s:c(20),den:c(.03),uT:At.t,kT:c(0),uE:At.eclair,lO:c(0),kV:c(1)}),this.mVB=l(na+"uniform sampler2D t; uniform vec2 px; void main(){ float c=z(u),w=1.; vec4 s=texture2D(t,u); for(int i=-2;i<=2;i++) for(int j=-2;j<=2;j++){ if(i==0&&j==0) continue; vec2 q=u+vec2(float(i),float(j))*px; float k=exp(-abs(z(q)-c)/(c*.05+.02))*exp(-float(i*i+j*j)*.16); s+=texture2D(t,q)*k; w+=k; } gl_FragColor=s/w; }",{t:c(null),tD:c(null),pj:h(),px:u()}),this.mC=l(na+"uniform sampler2D t,tV,tA; uniform vec2 px; uniform float kA; void main(){ float c=z(u),w=0.,o=0.; vec4 v=vec4(0.); for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){ vec2 q=u+vec2(float(i),float(j))*px; float k=exp(-abs(z(q)-c)/(c*.04+.015))+1e-4; v+=texture2D(tV,q)*k; o+=texture2D(tA,q).r*k; w+=k; } v/=w; o=mix(1.,o/w,kA); vec3 s=texture2D(t,u).rgb; s=s.r<1e4&&s.g<1e4&&s.b<1e4&&s.r>=0.?min(s,vec3(60.)):vec3(0.); gl_FragColor=vec4(s*o*v.a+v.rgb,1.); }",{t:c(null),tV:c(null),tA:c(null),tD:c(null),pj:h(),px:u(),kA:c(1)}),this.mD=l(na+"uniform sampler2D t; uniform vec2 px; uniform float foc,ouv; float co(float e){ return clamp(abs(e-foc)/e*ouv,0.,1.); } void main(){ float c0=co(z(u)),an=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.067,.0058))))*6.28; vec3 s=texture2D(t,u).rgb; float w=1.; for(int i=0;i<28;i++){ float r=sqrt((float(i)+.5)/28.),a=an+float(i)*2.39996; vec2 q=u+vec2(cos(a),sin(a))*r*px*14.; float e=z(q),c=co(e); if(e>z(u)) c=min(c,c0*1.2); float k=smoothstep(r-.15,r+.05,c); s+=min(texture2D(t,q).rgb,vec3(12.))*k; w+=k; } gl_FragColor=vec4(s/w,1.); }",{t:c(null),tD:c(null),pj:h(),px:u(),foc:c(4),ouv:c(0)}),this.mB=l("uniform sampler2D t; uniform vec2 p; uniform float pr; vec3 g(vec2 q){ vec3 c=min(texture2D(t,q).rgb,vec3(30.)); if(pr>0.){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.55,1.8,l)/(1.+l*.04); } return c; } void main(){ vec3 c=g(u)*.25; c+=(g(u+p*vec2(-1,-1))+g(u+p*vec2(1,-1))+g(u+p*vec2(-1,1))+g(u+p))*.125; c+=(g(u+p*vec2(-2,0))+g(u+p*vec2(2,0))+g(u+p*vec2(0,2))+g(u+p*vec2(0,-2)))*.0625; gl_FragColor=vec4(c,1.); }",{t:c(null),p:u(),pr:c(0)}),this.mH=l("uniform sampler2D t,b; uniform vec2 p; uniform float k; void main(){ vec3 c=texture2D(b,u).rgb*4.; c+=(texture2D(b,u+p*vec2(-1,0)).rgb+texture2D(b,u+p*vec2(1,0)).rgb+texture2D(b,u+p*vec2(0,1)).rgb+texture2D(b,u+p*vec2(0,-1)).rgb)*2.; c+=texture2D(b,u+p).rgb+texture2D(b,u-p).rgb+texture2D(b,u+p*vec2(-1,1)).rgb+texture2D(b,u+p*vec2(1,-1)).rgb; gl_FragColor=vec4(texture2D(t,u).rgb+c/16.*k,1.); }",{t:c(null),b:c(null),p:u(),k:c(1)}),this.mF=l(`uniform sampler2D t,b,bf; uniform float T,mal,fond,flou,paup,expo,doub,grain,kB,rap; uniform vec3 eo,eg,eh; uniform vec2 es;
vec3 aces(vec3 c){ c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.432951)+.238081; return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.); }
void main(){ vec2 c=u-.5; float r=dot(c,c); vec2 k=c*r*(.0045+mal*.03); vec2 o=vec2(doub*.02,doub*.006); vec3 q=vec3(texture2D(t,u+k).r,texture2D(t,u).g,texture2D(t,u-k).b); if(doub>.001) q=mix(q,(texture2D(t,u+o).rgb+texture2D(t,u-o).rgb)*.5,.75); vec3 bl=texture2D(b,u).rgb; q=mix(q,texture2D(bf,u).rgb*1.0,flou); q+=bl*kB; q*=expo; q=aces(q*1.35); q=pow(q,vec3(1./2.2));
q=q*(eh+eo*-1.)+eo; q=pow(max(q,0.),1./eg); float l=dot(q,vec3(.3,.59,.11)); q=mix(vec3(l),q,es.x*(1.-mal*.55)); q=clamp((q-.42)*es.y+.42,0.,1.); q*=1.-r*(.85+mal*.9); q=mix(q,vec3(.30,.012,.008),mal*smoothstep(.07,.5,r)*.8);
float n=fract(sin(dot(u*vec2(917.,631.)+fract(T),vec2(12.9898,78.233)))*43758.5453)-.5; q+=n*grain*(1.1-l); float e=abs(u.y-.5)*2.,cb=(1.-paup)*(1.25-c.x*c.x*1.6); q*=1.-smoothstep(cb-.16*paup-.02,cb+.02,e)*step(.001,paup); gl_FragColor=vec4(q*(1.-fond),1.); }`,{t:c(null),b:c(null),bf:c(null),T:c(0),mal:c(0),fond:c(0),flou:c(0),paup:c(0),expo:c(1),doub:c(0),grain:c(.035),kB:c(.075),rap:c(1),eo:c(T()),eg:c(T(1,1,1)),eh:c(T(1,1,1)),es:u()}),this.etalon("cinema")}cookie(){let[e,t]=Nn(512),n=t.createRadialGradient(256,256,0,256,256,250);n.addColorStop(0,"#fff"),n.addColorStop(.2,"#fff"),n.addColorStop(.3,"#b8b4aa"),n.addColorStop(.55,"#8d8a82"),n.addColorStop(.82,"#5d5a54"),n.addColorStop(.93,"#4a4842"),n.addColorStop(1,"#000"),t.fillStyle="#000",t.fillRect(0,0,512,512),t.fillStyle=n,t.fillRect(0,0,512,512),t.globalAlpha=.1;let s=tn(4);for(let o=0;o<26;o++)t.strokeStyle=o%2?"#fff":"#000",t.lineWidth=2+s()*9,t.beginPath(),t.arc(256+(s()-.5)*26,256+(s()-.5)*26,40+s()*200,s()*6,s()*6+2),t.stroke();let r=new cn(e);return r.colorSpace=Ut,r}environnement(){let e=new vs,t=(s,r,o,a,l,c,u,h)=>{let f=new at(new mi(c,u,h),new Bn({color:new ke(s).multiplyScalar(r)}));f.position.set(o,a,l),e.add(f)};e.background=new ke("#0a0e15"),t("#07080a",1,0,-6,0,60,.1,60);for(let s of[-9,9]){t("#0c0d10",1,s*1.3,2,0,2,14,50);for(let r of[-16,-4,8,20])t("#ffb56a",14,s,2.6,r,.6,.4,.6)}t("#9fbdf0",3,-8,16,8,5,.2,5),t("#26344c",1.2,0,18,0,50,.1,50);let n=new Ir(this.R);this.S.environment=n.fromScene(e,.03).texture,this.S.environmentIntensity=.55,n.dispose()}etalon(e){let t=Ec[e]||Ec.cinema,n=this.mF.uniforms;n.eo.value.set(...t.o),n.eg.value.set(...t.g),n.eh.value.set(...t.h),n.es.value.set(t.s,t.c)}qualite(e){let t=this.q=Ac[e]||Ac.haute;for(let[n,s]of[[this.torche,"ombT"],[this.lampeO,"ombL"],[this.lune,"ombM"]])n.castShadow=t[s]>0,n.shadow.mapSize.set(t[s]||256,t[s]||256),n.shadow.map&&(n.shadow.map.depthTexture?.dispose(),n.shadow.map.dispose(),n.shadow.map=null);for(let n of[...this.spots,...this.points])this.S.remove(n,n.target);this.spots=[...Array(t.spots)].map(()=>{let n=new Ss("#ffc98a",0,17,1.02,.75,1.6);return this.S.add(n,n.target),n}),this.points=[...Array(t.points)].map(()=>{let n=new Vo("#fff",0,14,1.6);return this.S.add(n),n}),this.slots=null,this.taille()}taille(){let e=innerWidth,t=innerHeight,n=this.R;n.setPixelRatio(Math.min(devicePixelRatio||1,1.5)*this.q.px*this.ech),n.setSize(e,t,!1);let s=n.getDrawingBufferSize(new ue),r=this.w=s.x,o=this.h=s.y;this.C.aspect=e/t,this.C.updateProjectionMatrix();for(let c in this.rt||{}){let u=this.rt[c];for(let h of[].concat(u))h.depthTexture?.dispose(),h.dispose()}let a=(c,u={})=>new vn(Math.max(2,r*c|0),Math.max(2,o*c|0),{type:Ln,depthBuffer:!1,...u}),l=this.rt={};l.s=a(1,{depthBuffer:!0,samples:this.q.ms}),l.s.depthTexture=new ei(r,o,Pn),l.refl=a(this.q.refl,{depthBuffer:!0,generateMipmaps:!0,minFilter:Ui}),l.ao=a(.5,{type:hn}),l.v=a(.5),l.v2=a(.5),l.c=a(1),l.d=a(1),l.b=[.5,.25,.125,.0625,.03125,.0156].map(c=>a(c)),l.h=[.5,.25,.125,.0625,.03125].map(c=>a(c))}pass(e,t){this.quad.material=e,this.R.setRenderTarget(t),this.R.render(this.qs,this.oc)}lumieres(e,t,n){let s=p=>p.i*(p.prio||1)/(30+(p.x-t.x)**2+(p.z-t.z)**2),r=[],o=[];for(let p of e)p.i<=0||Math.hypot(p.x-t.x,p.z-t.z)>60||(p.d?r:o).push(p);let a=p=>p.map(v=>[v,s(v)]).sort((v,m)=>m[1]-v[1]).map(v=>v[0]),l=a(r),c=a(o);this.slots||(this.slots={s:[this.lampeO,...this.spots].map(p=>({l:p,k:0})),p:this.points.map(p=>({l:p,k:0}))});let u=(p,v)=>{let m=new Set(p.slice(0,v.length));for(let g of v)g.src&&m.has(g.src)?(m.delete(g.src),g.k=Math.min(1,g.k+n*5)):g.src&&(g.k-=n*6,g.k<=0&&(g.src=null,g.k=0));for(let g of v)if(!g.src&&m.size){let _=m.values().next().value;m.delete(_),g.src=_,g.k=n*5}for(let g of v){let _=g.src,M=g.l;if(!_){M.intensity=0;continue}M.position.set(_.x,_.y,_.z),M.color.set(_.c),M.intensity=_.i*Ke(g.k,0,1),M.distance=_.p||15,_.d&&(M.target.position.set(_.x+_.d[0],_.y+_.d[1],_.z+_.d[2]),M.target.updateMatrixWorld(),M.angle=_.a||1.02)}};u(l,this.slots.s),u(c,this.slots.p);let h=this.mV.uniforms,f=0,d=(p,v)=>{let m=p.l;if(h.lP.value[f].set(m.position.x,m.position.y,m.position.z,m.intensity>.01?m.distance:0),h.lC.value[f].copy(m.color).multiplyScalar(m.intensity*.034*(p.src?.vol??1)),v){let g=T().subVectors(m.target.position,m.position).normalize();h.lW.value[f].set(g.x,g.y,g.z,Math.cos(m.angle))}else h.lW.value[f].set(0,-1,0,-2);f++};for(this.slots.s.forEach(p=>f<Ti&&d(p,1)),this.slots.p.forEach(p=>f<Ti&&d(p,0));f<Ti;f++)h.lP.value[f].set(0,0,0,0)}miroir(){let e=this.C,t=this.CM;e.updateMatrixWorld(),t.near=e.near,t.far=Math.min(e.far,95),t.projectionMatrix.copy(e.projectionMatrix);let n=new qe().makeScale(1,-1,1);t.matrixWorld.copy(n).multiply(e.matrixWorld).multiply(new qe().makeScale(1,-1,1)),t.matrixWorldInverse.copy(t.matrixWorld).invert(),At.mRefl.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse);let s=new Cn(T(0,1,0),-.015).applyMatrix4(t.matrixWorldInverse),r=new it(s.normal.x,s.normal.y,s.normal.z,s.constant),o=t.projectionMatrix.elements,a=new it((Math.sign(r.x)+o[8])/o[0],(Math.sign(r.y)+o[9])/o[5],-1,(1+o[10])/o[14]);r.multiplyScalar(2/r.dot(a)),o[2]=r.x,o[6]=r.y,o[10]=r.z+1,o[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.matrixWorldAutoUpdate=!1}rend(e,t){let n=this.R,s=this.rt,r=this.C,o=this.q,a=r.getWorldPosition(T());this.temps+=e,n.info.reset(),this.ciel.position.copy(a);let l=76/(o.ombM||1024),c=this.lune,u=r.getWorldDirection(T()),h=Math.round((a.x+u.x*16)/l)*l,f=Math.round((a.z+u.z*16)/l)*l;c.target.position.set(h,0,f),c.position.copy(c.target.position).addScaledVector(this.dirL,70),c.target.updateMatrixWorld(),t.refl!==!1?(this.miroir(),At.refl.value=this.noir,n.setRenderTarget(s.refl),n.clear(),n.render(this.S,this.CM),At.refl.value=s.refl.texture,At.kRefl.value=1,n.shadowMap.autoUpdate=!1):At.refl.value=this.noir,n.setRenderTarget(s.s),n.render(this.S,r),n.shadowMap.autoUpdate=!0;let d=new it(Math.tan(r.fov*xe/360)*r.aspect,Math.tan(r.fov*xe/360),r.near,r.far),p=s.s.depthTexture;for(let x of[this.mAO,this.mV,this.mVB,this.mC,this.mD])x.uniforms.tD.value=p,x.uniforms.pj.value.copy(d);o.ao&&(this.mAO.uniforms.px.value.set(1/this.w,1/this.h),this.mAO.uniforms.s.value=o.ao,this.pass(this.mAO,s.ao));let v=this.mV.uniforms,m=this.torche,g=T().subVectors(m.target.position,m.position).normalize();v.iV.value.copy(r.matrixWorld),v.cam.value.copy(a),v.s.value=o.vol,v.den.value=t.den??.03,v.kT.value=m.intensity>.01?1:0,v.tP.value.copy(m.position),v.tW.value.copy(g),v.cT.value.copy(m.color).multiplyScalar(m.intensity*.0075),v.cM.value.copy(c.color).multiplyScalar(c.intensity*.055+At.eclair.value*.25),v.sT.value=m.shadow.map?.depthTexture||null,v.sM.value=c.shadow.map?.depthTexture||null,v.sL.value=this.lampeO.shadow.map?.depthTexture||v.sT.value,v.lO.value=this.lampeO.shadow.map&&this.lampeO.castShadow?1:0,v.sT.value&&v.sM.value&&this.pass(this.mV,s.v),this.mVB.uniforms.t.value=s.v.texture,this.mVB.uniforms.px.value.set(1/s.v.width,1/s.v.height),this.pass(this.mVB,s.v2);let _=this.mC.uniforms;_.t.value=s.s.texture,_.tV.value=s.v2.texture,_.tA.value=o.ao?s.ao.texture:this.blanc,_.px.value.set(1/s.v.width,1/s.v.height),_.kA.value=.9,this.pass(this.mC,s.c);let M=s.c;if(t.ouv>.001){let x=this.mD.uniforms;x.t.value=s.c.texture,x.px.value.set(this.h/this.w/1080,1/1080),x.foc.value=t.foc||4,x.ouv.value=t.ouv,this.pass(this.mD,s.d),M=s.d}let b=M.texture;s.b.forEach((x,y)=>{let D=this.mB.uniforms;D.t.value=b,D.p.value.set(.5/x.width,.5/x.height),D.pr.value=y?0:1,this.pass(this.mB,x),b=x.texture});let A=s.b[5];for(let x=4;x>=0;x--){let y=this.mH.uniforms;y.t.value=s.b[x].texture,y.b.value=A.texture,y.p.value.set(1/A.width,1/A.height),y.k.value=.92,this.pass(this.mH,s.h[x]),A=s.h[x]}let S=this.mF.uniforms;if(t.flou>.001){let x=this.mB.uniforms,y=M.texture;for(let D=0;D<4;D++)x.t.value=y,x.p.value.set(.5/s.b[D].width,.5/s.b[D].height),x.pr.value=0,this.pass(this.mB,s.b[D]),y=s.b[D].texture;S.bf.value=y}S.t.value=M.texture,S.b.value=s.h[0].texture,S.T.value=this.temps*7.13;for(let x of["mal","fond","flou","paup","doub"])S[x].value=t[x]||0;S.expo.value=(t.expo??1.5)*(this.lumi||1),S.grain.value=this.grain??.035,this.pass(this.mF,null)}adapte(e){this.auto&&(this.mo=this.mo?this.mo*.96+e*.04:e,this.na=(this.na||0)+1,!(this.na<90)&&(this.mo>21&&this.ech>.5?(this.ech=Math.max(.5,this.ech-.1),this.na=0,this.taille()):this.mo<11&&this.ech<1&&(this.ech=Math.min(1,this.ech+.1),this.na=-120,this.taille())))}};var Vn={pistolet:{nom:"Faucon 9",degats:30,cadence:.24,chargeur:12,recharge:1.7,disp:.03,visee:.006,recul:.028,son:"pistolet",longue:!1,muni:"balles",balles:1},pompe:{nom:"Titan 12",degats:24,cadence:.95,chargeur:6,recharge:.55,parUne:!0,disp:.05,visee:.036,recul:.085,son:"pompe",longue:!0,muni:"cartouches",balles:8}},Qp={gInox:["#5d6064",.36,.85],gInox_u:["#8f9296",.3,.85],noir:["#26282b",.55,0],gPoly:["#131416",.6,0],gPoly_u:["#222427",.5,0],gAcier:["#1c1d20",.46,.55],gAcier_u:["#46484c",.42,.6],gRouge:["#a3261e",.5,0],blancM:["#e8eaec",.4,.1],gLaiton:["#c99a3c",.3,1],gBois:["#4d3423",.5,0],gBois_u:["#6b4a33",.45,0]},Dr,Nr,em={};async function nm(){[Dr,Nr]=await Promise.all([fetch("modeles/armes.json").then(i=>i.json()),fetch("modeles/armes.bin").then(i=>i.arrayBuffer())])}var im=i=>Dr[i].pt;function zy(i){let e=0,t=0;for(let d of i)e+=d[1],t+=d[2];let n=new Float32Array(e*3),s=new Int8Array(e*4),r=new Float32Array(e*3),o=new Float32Array(e*2),a=new Float32Array(e*2),l=new Uint16Array(t),c=new ke,u=0,h=0;for(let[d,p,v,m,g,_,M,b]of i){n.set(new Float32Array(Nr,m,p*3),u*3),s.set(new Int8Array(Nr,g,p*4),u*4),a.set(new Float32Array(Nr,_,p*2),u*2);let A=new Uint8Array(Nr,M,p*4),S=Qp[d]||Qp.noir;c.set(S[0]);for(let y=0;y<p;y++){let D=A[y*4]/255,P=u+y;r[P*3]=c.r*D,r[P*3+1]=c.g*D,r[P*3+2]=c.b*D,o[P*2]=S[1],o[P*2+1]=S[2]}let x=new Uint16Array(Nr,b,v);for(let y=0;y<v;y++)l[h+y]=x[y]+u;u+=p,h+=v}let f=new Ct;return f.setAttribute("position",new _t(n,3)),f.setAttribute("normal",new pi(new Pi(s,4),3,0,!0)),f.setAttribute("uv",new _t(a,2)),f.setAttribute("color",new _t(r,3)),f.setAttribute("aRM",new _t(o,2)),f.setIndex(new _t(l,1)),f}var tm,ky=()=>tm||(tm=Si(new Wt({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:1.3}),{dehors:!1,cle:"arme",decl:"varying vec2 vRM;",vert:i=>i.replace("#include <common>",`#include <common>
attribute vec2 aRM; varying vec2 vRM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRM=aRM;`),rugo:"roughnessFactor=vRM.x;",couleur:""}));function Rc(i){let e=em[i]||(em[i]=Object.fromEntries(Object.entries(Dr[i].g).map(([s,r])=>[s,zy(r)]))),t=new kt,n=ky();t.userData={pt:Dr[i].pt};for(let s in e){let r=new at(e[s],n);r.castShadow=!0,r.name=s,s==="mobile"&&Dr[i].pt.pivot&&r.position.set(...Dr[i].pt.pivot),t.add(r),t.userData[s]=r}return t}function sm(){let i=new kt,e=new Wt({color:"#15161a",roughness:.45,metalness:.7}),t=(n,s,r,o,a=e)=>{let l=new at(new gi(n,s,r,20),a);return l.rotation.x=Math.PI/2,l.position.z=o,l.castShadow=!0,i.add(l),l};t(.016,.016,.15,.03),t(.017,.025,.035,-.06),t(.025,.025,.03,-.092);for(let n=0;n<7;n++)t(.0172,.0172,.005,-.02+n*.016);return i.userData.verre=t(.021,.021,.002,-.1085,new Bn({color:new ke("#fff3dc").multiplyScalar(14)})),i}var ts=xn,Ic=T(1,0,0),rm=T(0,0,1),Tt=Math.sin,Pc=Math.cos,um={};async function hm(i){await Promise.all(i.map(async e=>{let[t,n]=await Promise.all([fetch(`modeles/${e.replace("0","")}.json`).then(h=>h.json()),fetch(`modeles/${e.replace("0","")}.bin`).then(h=>h.arrayBuffer())]),s={},r=[],o=[];t.os.forEach((h,f)=>{s[h[0]]=f,r[f]=h[1],o[f]=T(h[2],h[3],h[4])});let a=t.lod.map(([h,f,d,p,v,m,g,_])=>{let M=new Ct;return M.setAttribute("position",new _t(new Float32Array(n,d,h*3),3)),M.setAttribute("normal",new pi(new Pi(new Int8Array(n,p,h*4),4),3,0,!0)),M.setAttribute("uv",new _t(new Uint16Array(n,v,h*2),2,!0)),M.setAttribute("skinIndex",new _t(new Uint8Array(n,m,h*4),4)),M.setAttribute("skinWeight",new _t(new Uint8Array(n,g,h*4),4,!0)),M.setIndex(new _t(new Uint16Array(n,_,f),1)),M}),l=Ps(`modeles/${e}_c.webp`,!0,!1),c=Ps(`modeles/${e.replace("0","")}_n.webp`,!1,!1);l.flipY=c.flipY=!1;let u=Si(new Wt({map:l,normalMap:c,normalScale:new ue(1,-1),alphaTest:.42,alphaToCoverage:!0,side:qt,roughness:1,color:"#e6e6e6"}),{dehors:!1,cle:"corps",fin:"outgoingLight+=diffuseColor.rgb*vec3(.05,.06,.08)*(.35+.65*clamp(normal.y*.5+.5,0.,1.));",rugo:"roughnessFactor=clamp(roughnessFactor*.74,.1,1.);"});um[e]={D:t,ix:s,PAR:r,J:o,geo:a,m:u,h:Math.max(...o.map(h=>h.y))+.2}}))}var Nc=T(),jh=T(),Gy=T(),yn=T(),Vy=T(),Hy=T(),Jh=new qe,om=new qe,Ls=new ts,Lc=new ts,am=new ts,Ur=new ts,Wy=new ts,qy=new Mn,es=T(),Kh=T(),lm=T(),Xy=T(),Yy=T(),cm=(i,e,t)=>{let n=Nc.copy(i).normalize(),s=jh.copy(e).addScaledVector(n,-e.dot(n)).normalize(),r=Gy.crossVectors(s,n);return t.makeBasis(n,r,s)};function Fr(i,e,t,n,s){return cm(i,e,Jh),cm(t,n,om),Jh.transpose(),s.setFromRotationMatrix(om.multiply(Jh))}var ii=(i,e,t)=>qy.set(i,e,t,"YXZ"),Hn=class{constructor(e){let t=this.mod=um[e];this.nom=e,this.ix=t.ix,this.J=t.J,this.PAR=t.PAR,this.G=new kt,this.det=0,this.os=t.D.os.map(s=>{let r=new _r;return r.name=s[0],r}),this.os.forEach((s,r)=>{let o=t.PAR[r];o<0?s.position.copy(t.J[r]):(s.position.copy(t.J[r]).sub(t.J[o]),this.os[o].add(s))});let n=this.M=new bo(t.geo[0],t.m);n.add(this.os[0]),this.G.add(n),n.updateMatrixWorld(!0),n.bind(new Mo(this.os)),n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,this.W=this.os.map(()=>new ts),this.P=t.J.map(s=>s.clone()),this.ph=Math.random(),this.t=Math.random()*50,this.v=T(),this.yb=0,this.mort=null,this.recul=0,this.cr=1,this.k={}}detail(e){e!==this.det&&(this.det=e,this.M.geometry=this.mod.geo[e])}os3(e,t){return t.copy(this.P[this.ix[e]]).applyQuaternion(this.G.quaternion).add(this.G.position)}fk(e=0){for(let t=e;t<this.os.length;t++){let n=this.PAR[t];n>=0&&this.P[t].copy(this.J[t]).sub(this.J[n]).applyQuaternion(this.W[n]).add(this.P[n])}}membre(e,t,n,s,r,o,a=.55){let{J:l,P:c,W:u,ix:h}=this,f=h[e],d=h[t],p=h[n],v=l[f].distanceTo(l[d]),m=l[d].distanceTo(l[p]),g=c[f],_=yn.copy(s).sub(g),M=Ke(_.length(),.14,(v+m)*.997);_.normalize();let b=Ke((v*v+M*M-m*m)/(2*v*M),-1,1),A=Math.sqrt(1-b*b)*v,S=Vy.copy(r).addScaledVector(_,-r.dot(_)).normalize(),x=Hy.copy(g).addScaledVector(_,b*v).addScaledVector(S,A).clone(),y=T().copy(g).addScaledVector(_,M),D=T().subVectors(x,g),P=T().subVectors(y,x),N=S.clone(),V=/Leg/.test(e)?rm.clone().negate():rm,k=T().subVectors(l[d],l[f]),Y=T().subVectors(l[p],l[d]);if(Fr(k,V,D,N,u[f]),Fr(Y,V,P,N,u[d]),o){u[p].copy(o);let Z=Nc.copy(Y).normalize().applyQuaternion(o);Ls.setFromUnitVectors(Z,jh.copy(P).normalize()),Lc.multiplyQuaternions(Ls,o),u[d].slerp(Lc,a)}c[d].copy(x),c[p].copy(y)}applique(){for(let e=0;e<this.os.length;e++){let t=this.PAR[e],n=this.os[e];t<0?(n.position.copy(this.P[e]),n.quaternion.copy(this.W[e])):n.quaternion.copy(am.copy(this.W[t]).invert()).multiply(this.W[e])}}mainSur(e,t,n,s){let r=this.mod.D.main[e];return Fr(Xy.set(...r.d),Yy.set(...r.p),n,s,Ur),T().copy(t).addScaledVector(Nc.copy(n).normalize(),-.088).addScaledVector(jh.copy(s).normalize(),-.03)}doux(e,t,n,s=8){let r=this.k;return r[e]=r[e]===void 0?t:r[e]+(t-r[e])*Math.min(1,n*s)}setArme(e){this.na!==e&&(this.na=e,this.arme&&(this.arme.visible=!1),this.arm=this.arm||{},e&&!this.arm[e]&&(this.arm[e]=Rc(e),this.G.add(this.arm[e])),this.arme=e?this.arm[e]:null,this.arme&&(this.arme.visible=!0))}setTorche(e){e&&!this.torche&&(this.torche=sm(),this.G.add(this.torche)),this.torche&&(this.torche.visible=e),this.aTorche=e}tronc(e,t,n,s,r,o,a=0){let{W:l,ix:c}=this;[.3,.62,1].forEach((u,h)=>l[c[["Spine","Spine1","Spine2"][h]]].setFromEuler(ii(e*u,a*(1-u)+t*u,n*u))),this.fk(1),l[c.Neck].setFromEuler(ii(e*.5+s*.5,t*.6+r*.4,o*.5)),l[c.Head].setFromEuler(ii(s,t*.3+r,o)),l[c.LeftShoulder].copy(l[c.Spine2]),l[c.RightShoulder].copy(l[c.Spine2]),this.fk(1)}heros(e,t){if(this.mort)return this.chuteMaj(e,t.sol);let{W:n,P:s,J:r,ix:o}=this;this.t+=e,this.recul=Math.max(0,this.recul-e*7),this.v.x+=(t.vx-this.v.x)*Math.min(1,e*9),this.v.z+=(t.vz-this.v.z)*Math.min(1,e*9);let a=Math.hypot(this.v.x,this.v.z),l=Ke(a/1.1,0,1),c=Ke((a-2.2)/2,0,1),u=1.06-.4*Ke(a/5,0,1);this.ph=(this.ph+e/u*l)%1;let h=this.ph,f=this.doux("vi",t.vise?1:0,e,11),d=t.blesse||0,p=Tt(this.t*1.7)*.008*(1+d);this.pas=h*2%1;let v=0;a>.25?(v=Math.atan2(-this.v.x,-this.v.z),v>1.75&&(v-=xe),v<-1.75&&(v+=xe),v=Ke(v,-1.1,1.1)*.62):v=-.25*f,this.yb+=(v-this.yb)*Math.min(1,e*8),v=this.yb;let m=Ke(-this.v.z/4.5,-1,1);s[0].copy(r[0]),s[0].y+=Pc(h*4*xe)*.02*l*(1+c*.9)-.025*l-.02-.03*f-d*.03,s[0].x+=Tt(h*2*xe)*.02*l,n[0].setFromEuler(ii(-.05*m-.03*d,v,Tt(h*2*xe)*.035*l));let g=Ke(t.pitch,-1,1),_=this.na&&Vn[this.na].longue,M=(_?-.42:-.1)*f+Tt(h*2*xe)*.1*l*(1-f)*(1+c);if(this.tronc(-.04-m*(.06+.14*c)-d*.16+g*.55*f+p,M,0,g*.8*tt(.45,1,f)+.02,(t.regY||0)*(1-f),0,v),this.jambes(l,a,u,c,v,d),t.pose){t.pose(this),this.applique();return}let b=T().copy(s[o.Head]).add(yn.set(0,.115,-.1).applyQuaternion(n[o.Head])),A=Tt(h*2*xe),S=t.recharge>=0&&t.recharge<1?t.recharge:-1;if(this.arme){let x=Vn[this.na],y=im(this.na),D=this.recul,P=1-f;Lc.setFromEuler(ii((g+D*.12)*f+(_?-.62:-.95)*P-.05*c*P,(_?.72:.12)*P,(_?.12:0)*P));let N=Lc.clone(),V=T(_?.055:.03,_?-.075:-.035,_?-.13:-.47).applyEuler(new Mn(g,0,0,"YXZ")),k=T(...y.oeil).multiplyScalar(-1).applyQuaternion(N).add(V).add(b),Z=T(_?.17:.23,(_?1.13:1)*this.mod.h/1.84,_?-.16:-.22).add(T(0,A*.018*l+p,A*.045*l*(1+c))).add(T(s[0].x-r[0].x,s[0].y-r[0].y,0)).lerp(k,f);if(Z.z+=D*.05,S>=0){let R=Tt(Math.min(1,Math.min(S,1-S)*6)*xe/2);N.multiply(am.setFromEuler(ii(.35*R,.15*R,.4*R))),Z.y+=.03*R}this.tenir(Z,N,t,S,A*l,f,y,_)}else this.brasLibres(e,A,l,c,t);this.applique()}jambes(e,t,n,s,r,o=0,a=0){let{W:l,J:c,ix:u}=this,h=t>.05?this.v.x/t:0,f=t>.05?this.v.z/t:0,d=t*n*.56,p=1-e;for(let[v,m,g]of[["Left",0,-1],["Right",.5,1]]){let _=(this.ph+m)%1,M=g>0?o:0,b,A=0,S=0;if(_<.56)b=.5-_/.56;else{let D=(_-.56)/.44;b=-.5+D*D*(3-2*D),A=Tt(D*xe)*(.09+.15*s)*(1-M*.6),S=-Tt(D*xe*.9)*(.5+.4*s)+D*D*.35}b*=1-M*.25;let x=T(g*(.1+.02*p)+h*d*b,c[u.LeftFoot].y+A*e,c[u.LeftFoot].z+f*d*b+(g<0?-.09:.09)*p);Ls.setFromEuler(ii(S*e,r*.5+(g<0?.12:-.3)*p,0));let y=Ls.clone();this.membre(v+"UpLeg",v+"Leg",v+"Foot",x,es.set(Tt(-r)*.6+g*.12,.05,-1)),l[u[v+"Foot"]].copy(y),l[u[v+"ToeBase"]].copy(y)}}poseTorche(e,t){let n=this.mainSur("Left",e,T(1,.1,-.25),T(0,-1,.15));return this.torche&&(this.torche.position.copy(e),this.torche.quaternion.setFromUnitVectors(T(0,0,-1),t)),n}tenir(e,t,n,s,r,o,a,l){let c=this.arme,u=c.userData.chargeur,h=c.userData.mobile,f=(b,A)=>T(...b).add(A||T()).applyQuaternion(t).add(e),d=(b,A,S)=>T(b,A,S).applyQuaternion(t);c.position.copy(e),c.quaternion.copy(t),h&&(h.position.z=(l?Tt(Ke(this.cyc||0,0,1)*xe):Ke(this.recul*1.6,0,1))*a.course),this.cyc>0&&(this.cyc=Math.min(1,this.cyc+.045));let p=this.mainSur("Right",f(a.md),d(0,-.22,-1),d(-1,0,0));this.membre("RightArm","RightForeArm","RightHand",p,es.set(.75,-.9,.35),Ur);let v,m,g,_=this.aTorche&&!l&&s<0;if(u&&(u.position.set(0,0,0),u.visible=!0),_){let b=T(-.17,1.17*this.mod.h/1.84+r*.01,-.36).add(T(this.P[0].x-this.J[0].x,this.P[0].y-this.J[0].y,0)),A=f([-.02,-.085,0]),S=b.lerp(A,o),x=T(-Tt(n.lacet||0),-.1+(n.pitch||0)*.8,-Pc(n.lacet||0)).normalize();o>.01&&x.lerp(d(0,0,-1),o).normalize();let y=this.poseTorche(S,x);this.membre("LeftArm","LeftForeArm","LeftHand",y,Kh.set(-.9,-.8,.15),Ur,.4);return}if(this.torche&&this.aTorche&&(this.torche.position.copy(f(l?[0,-.005,-.42]:[-.02,-.06,-.02])),this.torche.quaternion.copy(t),this.torche.visible=!0),v=f(a.mg),m=l?d(.62,.25,-.75):d(.35,-.1,-1),g=l?d(.25,.95,.1):d(.9,.2,.1),l&&h&&v.add(d(0,0,h.position.z)),s>=0){let b=f(l?[0,-.03,-.02]:[0,-.1,.055]),A=T().copy(b).add(T(-.14,-.34,.12)),S;l?(S=Tt(s*xe),v=A.clone().lerp(b,s<.5?s*2:1)):s<.2?v.lerp(b,s/.2):s<.42?(S=(s-.2)/.22,v=T().lerpVectors(b,A,S),u&&(u.position.set(0,-.22*S,.02*S),S>.7&&(u.visible=!1))):s<.68?(S=(s-.42)/.26,v=T().lerpVectors(A,b,S),u&&u.position.set(0,-.22*(1-S),.02*(1-S))):v.lerp(b,Ke((1-s)/.3,0,1)),m=d(.5,.5,-.5),g=d(.4,.9,0)}let M=this.mainSur("Left",v,m,g);this.membre("LeftArm","LeftForeArm","LeftHand",M,Kh.set(-.55,-1,.1),Ur)}brasLibres(e,t,n,s,r){let{W:o,ix:a,P:l}=this;for(let[c,u]of[["Left",-1],["Right",1]]){if(c==="Left"&&this.aTorche){let d=this.poseTorche(T(-.17,1.17*this.mod.h/1.84+t*.01,-.36),T(-Tt(r.lacet||0),-.1+(r.pitch||0)*.8,-Pc(r.lacet||0)).normalize());this.membre("LeftArm","LeftForeArm","LeftHand",d,Kh.set(-.9,-.8,.15),Ur,.4);continue}let h=l[a[c+"Arm"]],f=-u*t*n*(.2+.18*s);this.membre(c+"Arm",c+"ForeArm",c+"Hand",lm.set(h.x+u*.07,h.y-.52+Math.abs(f)*.25+s*.16,h.z-.05-f-s*.12),es.set(u*.35,-.2,1)),o[a[c+"Hand"]].copy(o[a[c+"ForeArm"]])}}zombie(e,t,n){if(this.mort)return this.chuteMaj(e,t.sol);let{W:s,P:r,J:o,ix:a}=this;this.t+=e;let l=this.t,c=this.doux("v",t.v,e,4);this.v.set(0,0,-c);let u=Ke(c/.5,0,1),h=n.pas;this.ph=(this.ph+e/h*u)%1;let f=this.ph,d=Tt(f*2*xe),p=this.doux("br",t.bras||0,e,2.5),v=this.doux("cb",t.courbe||0,e,1.6),m=t.attaque||0,g=Tt(Ke(m,0,1)*xe),_=t.choc||0,M=Tt(Math.sqrt(Ke(_,0,1))*xe)*(_>0?1:0);r[0].copy(o[0]),r[0].y+=Pc(f*4*xe)*.016*u-.045-v*.5-n.bas,r[0].x+=d*.045*u+Tt(l*.7)*.015,r[0].z+=v*.12-g*.1+M*.07,s[0].setFromEuler(ii(-.1-v*.35,d*.1*u+n.tors*.5,d*.07*u+n.pench*.5));let b=Tt(l*1.3+n.k)*.03;this.tronc(-.2-n.voute-v*.75-g*.3+M*.62+b,-d*.16*u+n.tors+(t.chocD||0)*M*.8+Tt(l*.43+n.k)*.08,n.pench+Tt(l*.6+n.k)*.05,-.02+n.voute*.6+M*.5-g*.25+Tt(l*.9+n.k)*.06+v*.2,(t.tete||0)+Tt(l*.5+n.k*2)*.18+(t.chocD||0)*M*.5,n.cou+Tt(l*.8+n.k)*.1+Math.max(0,Tt(l*2.3+n.k*3)-.93)*Tt(l*31)*2.2,0);for(let[A,S,x]of[["Left",0,-1],["Right",.5,1]]){let y=(f+S)%1,D=x===n.traine?1:0,P=D?.68:.52,N,V=0,k=0;if(y<P)N=.5-y/P;else{let I=(y-P)/(1-P);N=-.5+I*I*(3-2*I),V=Tt(I*xe)*(D?.018:.085),k=D?-.35*Tt(I*xe)-.1:-Tt(I*xe)*.45+I*I*.25}let Y=c*h*.56*(D?.8:1.05),Z=T(x*(.115+v*.07),o[a.LeftFoot].y+V*u,o[a.LeftFoot].z-Y*N+(x<0?-.07:.08)*(1-u)+v*(x<0?-.18:.22));v>.3&&x>0&&(Z.y+=.05*v,k-=.8*v);let R=new ts().setFromEuler(ii(k,x*-.15-D*x*.5,0));this.membre(A+"UpLeg",A+"Leg",A+"Foot",Z,es.set(x*(.15+D*.2+v*.5),.05,-1)),s[a[A+"Foot"]].copy(R),s[a[A+"ToeBase"]].copy(R)}for(let[A,S]of[["Left",-1],["Right",1]]){let x=r[a[A+"Arm"]],y=Ke(p*(S===n.bras?1:n.bras2)+g,0,1),D=Tt(l*1.1+S+n.k)*.05,P=lm.set(tt(x.x+S*.09+D*.5,x.x*tt(.9,.35,g)+D,y),tt(x.y-.5,x.y-.06+D+g*.08,y),tt(x.z-.07-S*d*.1*u,x.z-.46-g*.1+Math.abs(D),y));M>.1&&(P.z+=M*.28,P.x+=S*M*.22,P.y+=M*.18),v>.2&&P.lerp(yn.set(S*.1,.42+Math.abs(Tt(l*3+S))*.1,-.52),Ot(.2,1,v)),this.membre(A+"Arm",A+"ForeArm",A+"Hand",P.clone(),es.set(S*.7,-.9,.3));let N=s[a[A+"Hand"]];N.copy(s[a[A+"ForeArm"]]),Ls.setFromAxisAngle(Nc.set(1,0,0),-.45*y+.25*Tt(l*2+S)),N.premultiply(Ls)}this.applique()}libre(e){let{W:t,P:n,J:s,ix:r}=this;n[0].copy(e.bassin),t[0].setFromEuler(ii(...e.rot||[0,0,0])),this.tronc(e.dos||0,e.tourne||0,e.roule||0,e.tete||0,e.teteY||0,e.teteZ||0,e.rot?.[1]||0);for(let[o,a,l]of[["Left",-1,e.pg],["Right",1,e.pd]])if(l){this.membre(o+"UpLeg",o+"Leg",o+"Foot",l[0],l[2]||es.set(a*.15,.8,-1));let c=new ts().setFromEuler(ii(...l[1]||[0,0,0]));t[r[o+"Foot"]].copy(c),t[r[o+"ToeBase"]].copy(c)}for(let[o,a,l]of[["Left",-1,e.mg],["Right",1,e.md]])if(l)if(l[1]){let c=this.mainSur(o,l[0],l[1],l[2]);this.membre(o+"Arm",o+"ForeArm",o+"Hand",c,l[3]||es.set(a*.7,-1,.2),Ur)}else this.membre(o+"Arm",o+"ForeArm",o+"Hand",l[0],l[3]||es.set(a*.7,-1,.2)),t[r[o+"Hand"]].copy(t[r[o+"ForeArm"]]);this.applique()}tombe(e,t,n=.6){this.G.updateMatrixWorld(!0);let s=["Hips","Spine2","Head","LeftArm","RightArm","LeftForeArm","RightForeArm","LeftHand","RightHand","LeftUpLeg","RightUpLeg","LeftLeg","RightLeg","LeftFoot","RightFoot"],r={},o=[],a=s.map((u,h)=>{r[u]=h;let f=this.os3(u,T());return u==="Head"&&(f.y+=.1),{p:f,o:f.clone()}}),l=(u,h)=>o.push([r[u],r[h],a[r[u]].p.distanceTo(a[r[h]].p)]);for(let[u,h]of[["Hips","Spine2"],["Spine2","Head"],["Spine2","LeftArm"],["Spine2","RightArm"],["LeftArm","RightArm"],["LeftArm","Hips"],["RightArm","Hips"],["Head","LeftArm"],["Head","RightArm"],["LeftArm","LeftForeArm"],["LeftForeArm","LeftHand"],["RightArm","RightForeArm"],["RightForeArm","RightHand"],["Hips","LeftUpLeg"],["Hips","RightUpLeg"],["LeftUpLeg","RightUpLeg"],["LeftUpLeg","Spine2"],["RightUpLeg","Spine2"],["LeftUpLeg","RightArm"],["RightUpLeg","LeftArm"],["LeftUpLeg","LeftLeg"],["LeftLeg","LeftFoot"],["RightUpLeg","RightLeg"],["RightLeg","RightFoot"]])l(u,h);let c=[["LeftLeg","RightLeg",.16],["LeftFoot","RightFoot",.18],["LeftHand","Hips",.2],["RightHand","Hips",.2],["LeftFoot","LeftUpLeg",.42],["RightFoot","RightUpLeg",.42],["Head","Hips",.5],["LeftHand","LeftArm",.22],["RightHand","RightArm",.22]].map(([u,h,f])=>[r[u],r[h],f]);a.forEach((u,h)=>{let f=h===2?n*2:h<2?1.1:h>10?.1:.6;u.o.addScaledVector(e,-t*f*.016),u.o.y-=.003}),this.mort={p:a,I:r,L:o,F:c,t:0},this.torche&&(this.torche.visible=!1)}chuteMaj(e,t){let n=this.mort;if(n.t+=e,n.t>4.5)return;let s=Math.min(e,.033)/2;for(let M=0;M<2;M++){for(let b of n.p)yn.subVectors(b.p,b.o).multiplyScalar(.985),b.o.copy(b.p),b.p.add(yn),b.p.y-=9.8*s*s*1.1;for(let b=0;b<7;b++){for(let[A,S,x]of n.L){let y=n.p[A].p,D=n.p[S].p;yn.subVectors(D,y);let P=yn.length()||1e-6;yn.multiplyScalar((P-x)/P*.5),y.add(yn),D.sub(yn)}for(let[A,S,x]of n.F){let y=n.p[A].p,D=n.p[S].p;yn.subVectors(D,y);let P=yn.length()||1e-6;P<x&&(yn.multiplyScalar((P-x)/P*.5),y.add(yn),D.sub(yn))}}n.p.forEach((b,A)=>{let S=A<3?.11:A===9||A===10?.1:.055,x=t.pousse(b.p.x,b.p.z,S*.8,b.p.y);b.p.x=x[0],b.p.z=x[1];let y=t.haut(b.p.x,b.p.z)+S;b.p.y<y&&(b.p.y=y,b.p.x+=(b.o.x-b.p.x)*.45,b.p.z+=(b.o.z-b.p.z)*.45)})}let{W:r,J:o,ix:a}=this,l=Wy.copy(this.G.quaternion).invert(),c=this.G.position,u=M=>T().copy(n.p[n.I[M]].p).sub(c).applyQuaternion(l),h=u("Hips"),f=u("Spine2"),d=u("RightArm").sub(u("LeftArm")),p=u("RightUpLeg").sub(u("LeftUpLeg")),v=f.clone().sub(h),m=T().subVectors(o[a.Spine2],o[0]);Fr(m,Ic,v,p,r[0]),Fr(m,Ic,v,d,r[a.Spine2]),r[a.Spine].copy(r[0]).slerp(r[a.Spine2],.35),r[a.Spine1].copy(r[0]).slerp(r[a.Spine2],.7),this.P[0].copy(h),r[a.LeftShoulder].copy(r[a.Spine2]),r[a.RightShoulder].copy(r[a.Spine2]),Fr(T(0,1,-.05),Ic,u("Head").sub(f),d,r[a.Head]),r[a.Neck].copy(r[a.Spine2]).slerp(r[a.Head],.5),this.fk(1);let g=T(0,0,-1).applyQuaternion(r[0]),_=T(0,0,1).applyQuaternion(r[a.Spine2]);for(let M of["Left","Right"]){let b=u(M+"Leg").sub(this.P[a[M+"UpLeg"]]);this.membre(M+"UpLeg",M+"Leg",M+"Foot",u(M+"Foot"),b.addScaledVector(g,.05)),r[a[M+"Foot"]].copy(r[a[M+"Leg"]]).multiply(Ls.setFromAxisAngle(Ic,-.5)),r[a[M+"ToeBase"]].copy(r[a[M+"Foot"]]);let A=u(M+"ForeArm").sub(this.P[a[M+"Arm"]]);this.membre(M+"Arm",M+"ForeArm",M+"Hand",u(M+"Hand"),A.addScaledVector(_,.05)),r[a[M+"Hand"]].copy(r[a[M+"ForeArm"]])}this.applique(),this.arme&&(this.arme.position.copy(this.P[a.RightHand]),this.arme.quaternion.copy(r[a.RightHand]))}ote(){this.G.removeFromParent(),this.M.skeleton.dispose()}};function dm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0,d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=fm(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][f]);let p=fm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function fm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?fn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new _t(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){let v=u.getComponent(f,p);a.setComponent(f+h,p,v)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var Zy=new Float64Array(1),I2=new Int32Array(Zy.buffer);var Dc,Or;async function pm(){[Dc,Or]=await Promise.all([fetch("modeles/vehicules.json").then(i=>i.json()),fetch("modeles/vehicules.bin").then(i=>i.arrayBuffer())])}var Br={};function Ns(i,e,t){if(!i)return null;if(t&&Br[t])return Br[t];let[n,s,r,o,a,l]=i,c=new Ct,u=new Float32Array(Or,r,n*3),h=n>65535?new Uint32Array(Or,l,s):new Uint16Array(Or,l,s),f=new Int8Array(Or,o,n*4);if(e){let p=e(u,h);u=p[0],h=p[1]}c.setAttribute("position",new _t(u,3)),c.setAttribute("normal",new _t(f,4,!0)),c.setAttribute("color",new _t(new Uint8Array(Or,a,n*4),4,!0)),c.setIndex(new _t(h,1));let d=0;for(let p=0;p<f.length;p+=4)!f[p]&&!f[p+1]&&!f[p+2]&&d++;if(d||e&&e.norm){c.deleteAttribute("normal"),c.computeVertexNormals();let p=c.attributes.normal.array,v=new Int8Array(n*4);for(let m=0;m<n;m++){let g=Math.hypot(p[m*3],p[m*3+1],p[m*3+2]);for(let _=0;_<3;_++)v[m*4+_]=g>.01?p[m*3+_]*127:_===1?127:0}c.setAttribute("normal",new _t(v,4,!0))}return t&&(Br[t]=c),c}var ef={couleur:"diffuseColor.rgb*=pow(vCo0,vec3(2.2));",decl:"varying vec3 vCo0;",vert:i=>i.replace("#include <common>",`#include <common>
attribute vec4 color; varying vec3 vCo0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCo0=color.rgb;`),dehors:!1},$y="float hp(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); } float np(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(hp(i),hp(i+vec3(1,0,0)),f.x),mix(hp(i+vec3(0,1,0)),hp(i+vec3(1,1,0)),f.x),f.y),mix(mix(hp(i+vec3(0,0,1)),hp(i+vec3(1,0,1)),f.x),mix(hp(i+vec3(0,1,1)),hp(i+1.),f.x),f.y),f.z); }",ns={},Qh=()=>ns.d||(ns.d=Si(new Wt({roughness:.52,metalness:.2}),{...ef,cle:"vdet"})),Jy=()=>ns.v||(ns.v=new Wt({color:"#10171b",roughness:.06,metalness:.1,transparent:!0,opacity:.42,envMapIntensity:1.8,depthWrite:!1})),Uc=()=>ns.v2||(ns.v2=new Wt({color:"#a9bcc2",roughness:.05,transparent:!0,opacity:.1,depthWrite:!1,side:qt})),Ky=(i,e,t)=>{let n="p"+i+e+(t?"d":"");return ns[n]||(ns[n]=Si(new Oo({color:i,metalness:.5,roughness:.38,clearcoat:e>.7?0:1,clearcoatRoughness:.08,side:t?qt:vi}),{dehors:!1,cle:"peint"+(e>.7?1:0)+(t?"d":""),decl:"varying vec3 vO;"+$y,u:{uSa:{value:e}},vert:s=>s.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`),couleur:`float rl=np(vO*4.)*.55+np(vO*13.)*.3+np(vO*41.)*.15; float sa=clamp(smoothstep(.62,.16,vO.y)*.75*rl*1.6+smoothstep(.56,.72,rl)*.4,0.,1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.035,.025),sa*.8); ${e>.7?"diffuseColor.rgb=mix(vec3(.012),vec3(.14,.05,.018),smoothstep(.45,.62,rl));":""} ${t?"if(!gl_FrontFacing) diffuseColor.rgb=vec3(.035,.034,.033);":""}`,rugo:"roughnessFactor=mix(roughnessFactor,.9,sa);"+(t?"if(!gl_FrontFacing) roughnessFactor=.95;":"")}))},jy=(i,e,t)=>{let n={uPh:{value:i},uSt:{value:e},uGy:{value:t}},s=Si(new Wt({roughness:.2}),{...ef,cle:"feux",decl:ef.decl+"uniform float uPh,uSt,uGy;",u:n,emis:"vec3 q=vCo0; if(q.b>q.r*2.) totalEmissiveRadiance+=vec3(.05,.2,1.)*uGy*14.*pow(max(0.,sin(uT*9.)),6.); else if(q.r>q.g*3.){ diffuseColor.rgb*=.3; totalEmissiveRadiance+=vec3(1.,.03,.01)*uSt*5.; } else totalEmissiveRadiance+=pow(q,vec3(2.2))*vec3(1.,.93,.8)*uPh*16.;"});return s.userData.u=n,s};function zr(i,e={}){let t=Dc[i],n=new kt,s=e.froisse,r=tn(7),o=s?Object.assign((m,g)=>{let _=new Float32Array(m);for(let M=0;M<_.length;M+=3){let b=_[M],A=_[M+1],S=_[M+2];if(b>1.15){let x=(b-1.15)/1.2,y=Math.sin(b*23+S*9)*Math.sin(A*19+S*13)*.07+Math.sin(S*31+b*7)*.035,D=Math.exp(-Math.pow((S-.25)/.55,2));_[M]=b-x*(.3+.42*D)+y*x,_[M+1]=A+x*y*1.6+(A>.7?Math.sin(x*xe)*.16*(1-.4*Math.abs(S)):0),_[M+2]=S+y*x*.8}}return[_,g]},{norm:!0}):null,a=(m,g,_,M,b)=>{let A=(m[g*3]+m[_*3]+m[M*3])/3,S=(m[g*3+1]+m[_*3+1]+m[M*3+1])/3,x=(m[g*3+2]+m[_*3+2]+m[M*3+2])/3;return A>-.02&&A<1.01&&x<(b?-.45:-.66)&&S>.31&&S<(b?1.36:.955)},l=new kt,c=(m,g,_)=>{let M=m.attributes.position.array,b=m.index.array,A=[],S=[];for(let y=0;y<b.length;y+=3)(a(M,b[y],b[y+1],b[y+2],_)?S:A).push(b[y],b[y+1],b[y+2]);let x=m.clone();return m=m.clone(),m.setIndex(A),x.setIndex(S),x.translate(-1.01,0,.82),[m,x]},u=(m,g,_=!0,M=!1)=>{if(!m)return;if(e.porte){let[A,S]=c(m,0,M),x=new at(S,g);x.castShadow=_,x.receiveShadow=!0,l.add(x),m=A}let b=new at(m,g);return b.castShadow=_,b.receiveShadow=!0,n.add(b),b},h=s||e.porte?null:i;u(Ns(t.g.p,o,h&&h+"p"),Ky(e.coul||"#23262b",e.sale||0,e.double));let f=e.fixe!==0&&!s&&!e.porte&&!e.creve;if(f){let m=i+"dr";if(!Br[m]){let g=Ns(Dc.roues[Math.min(t.st,2)],null,"roue"+Math.min(t.st,2));Br[m]=dm([Ns(t.g.d,null,i+"d"),...t.roues.map(_=>g.clone().applyMatrix4(Ne(_[0],_[1],_[2],0,0,0,t.wr)))].map(_=>{let M=_.clone(),b=M.index.array;return M.setIndex(new _t(b instanceof Uint32Array?b:new Uint32Array(b),1)),M}))}u(Br[m],Qh())}else u(Ns(t.g.d,o,h&&h+"d"),Qh());let d=jy(e.phares||0,e.stop||0,e.gyro||0),p=new at(Ns(t.g.f,o,h&&h+"f"),d);if(n.add(p),n.userData.feux=d.userData.u,!e.brulee){let m=u(Ns(t.g.v,null,h&&h+"v"),e.vitres||Jy(),!1,!0);m&&(m.renderOrder=3)}e.porte&&(l.position.set(1.01,0,-.82),n.add(l),n.userData.porte=l);let v=Ns(Dc.roues[Math.min(t.st,2)],null,"roue"+Math.min(t.st,2));return n.userData.roues=[],f||t.roues.forEach((m,g)=>{let _=new at(v,Qh());_.position.set(...m),_.scale.setScalar(t.wr),_.castShadow=!0,s&&g===0&&(_.position.x-=.22,_.rotation.y=.5),e.creve&&e.creve.includes(g)&&(_.position.y-=.06,_.scale.y*=.84),n.add(_),n.userData.roues.push(_)}),n.userData.d=t,n}function mm(){let[i,e]=Nn(1024,512),t=tn(12),n=330,s=250;e.lineCap="round";for(let l=0;l<30;l++){let c=l/30*2*xe+t()*.2,u=n,h=s,f=120+t()*620;e.strokeStyle=`rgba(215,232,240,${.35+t()*.5})`,e.lineWidth=.8+t()*1.6,e.beginPath(),e.moveTo(u,h);for(let d=0;d<f;d+=24)c+=(t()-.5)*.28,u+=Math.cos(c)*24,h+=Math.sin(c)*24,e.lineTo(u,h);e.stroke()}for(let l=1;l<9;l++){e.strokeStyle=`rgba(215,232,240,${.6-l*.05})`,e.lineWidth=1.1,e.beginPath();for(let c=0;c<=30;c++){let u=c/30*2*xe,h=l*l*4.2+10+t()*9;e.lineTo(n+Math.cos(u)*h,s+Math.sin(u)*h)}e.stroke()}let r=e.createRadialGradient(n,s,2,n,s,46);r.addColorStop(0,"rgba(235,245,250,.85)"),r.addColorStop(1,"rgba(235,245,250,0)"),e.fillStyle=r,e.fillRect(0,0,1024,512);for(let l=0;l<9;l++)e.fillStyle=`rgba(110,8,6,${.5+t()*.4})`,e.beginPath(),e.ellipse(n+(t()-.5)*60,s+(t()-.5)*60,3+t()*11,3+t()*16,0,0,7),e.fill();let o=new cn(i);o.colorSpace=Ut;let a=new at(new ti(1.42,.98),new Bn({map:o,transparent:!0,depthWrite:!1,side:qt,color:"#5a6872"}));return a.renderOrder=5,a}var Fc=class{constructor(e=36){this.mod={},this.ex=new Map,this.bloc=e}modele(e,t,n={}){let s=new ni;t(s);let r=[];for(let o of s.g.values())r.push([o.m,s.geometrie(o,Qi(o.m))]);this.mod[e]={g:r,o:n}}pose(e,t,n){if(!this.mod[e])throw Error("mod\xE8le "+e);let s=t.elements,r=e+"|"+Math.floor(s[12]/this.bloc)+"|"+Math.floor(s[14]/this.bloc),o=this.ex.get(r);return o||this.ex.set(r,o={n:e,m:[],c:[]}),o.m.push(t),o.c.push(n),this}fin(e){let t=0,n=0;for(let{n:s,m:r,c:o}of this.ex.values()){let{g:a,o:l}=this.mod[s];for(let[c,u]of a){let h=new So(u,Dn(c),r.length);r.forEach((f,d)=>{h.setMatrixAt(d,f),o[d]&&h.setColorAt(d,new ke(o[d]))}),h.castShadow=l.ombre!==!1,h.receiveShadow=!0,l.couche&&h.layers.set(1),h.computeBoundingSphere(),h.matrixAutoUpdate=!1,e.add(h),t+=r.length,n++}}return this.ex.clear(),[t,n]}},Oc=(i,e,t,n)=>new qe().makeBasis(T(n,0,-t),T(0,1,0),T(t,0,n)).setPosition(i,0,e);function tf(i,e,t,n,s,r,o=.24,a=null){let l=[...new Set([n,s,...r.flatMap(f=>[f.y,f.y+f.h])])].filter(f=>f>=n&&f<=s).sort((f,d)=>f-d),c=(f,d,p,v)=>i.quad(e,T(f,d,0),T(p,d,0),T(p,v,0),T(f,v,0));for(let f=0;f<l.length-1;f++){let d=l[f],p=l[f+1],v=r.filter(g=>g.y<p-1e-4&&g.y+g.h>d+1e-4).sort((g,_)=>g.x-_.x),m=0;for(let g of v)g.x>m+1e-4&&c(m,d,g.x,p),m=g.x+g.w;m<t-1e-4&&c(m,d,t,p)}let u=a||e,h=i.teinte;for(let{x:f,y:d,w:p,h:v}of r)i.teinte=h.map(m=>m*.72),i.quad(u,T(f,d,0),T(f,d,-o),T(f,d+v,-o),T(f,d+v,0)).quad(u,T(f+p,d,-o),T(f+p,d,0),T(f+p,d+v,0),T(f+p,d+v,-o)).quad(u,T(f,d+v,-o),T(f+p,d+v,-o),T(f+p,d+v,0),T(f,d+v,0)),d>n+.02&&i.quad(u,T(f,d,0),T(f+p,d,0),T(f+p,d,-o),T(f,d,-o));i.teinte=h}function xm(i){let e=(s,r,o,a)=>l=>{l.boite(o,-s/2,0,-.03,-s/2+.055,r,.03).boite(o,s/2-.055,0,-.03,s/2,r,.03).boite(o,-s/2,0,-.03,s/2,.055,.03).boite(o,-s/2,r-.055,-.03,s/2,r,.03).boite(o,-.03,0,-.03,.03,r,.041999999999999996);for(let h=1;h<a;h++)l.boite(o,-s/2,r*h/a-.014,-.018,s/2,r*h/a+.014,.018)},t=(s,r,o)=>a=>a.quad(o,T(-s/2,0,0),T(s/2,0,0),T(s/2,r,0),T(-s/2,r,0),[[0,0],[1,0],[1,1],[0,1]]);for(let[s,r,o,a]of[["A",1.1,1.9,4],["B",1,1.45,3],["C",1.3,2.7,5]]){i.modele("fen"+s,e(r,o,"blanc",a),{ombre:!1}),i.modele("fenN"+s,e(r,o,"bois",a),{ombre:!1}),i.modele("vit"+s,t(r,o,"vitre"),{ombre:!1});for(let l of[1,2,3])i.modele("lum"+s+l,t(r,o,"@lum"+l),{ombre:!1});for(let l of["volet","voletR","voletB"])i.modele(l+s,c=>{c.boite(l,0,0,0,r/2,o,.045),c.boite("ferN",0,o*.2,.045,r/2,o*.2+.03,.055).boite("ferN",0,o*.8,.045,r/2,o*.8+.03,.055)},{ombre:!1})}for(let s of[1,2,3]){let[r,o]=Nn(128,256),a=tn(s*7),l=o.createLinearGradient(0,0,0,256),c=[["#3a2410","#c07a34","#6b4018"],["#14100c","#7a4a22","#241507"],["#2a1210","#8e3420","#3a120c"]][s-1];l.addColorStop(0,c[0]),l.addColorStop(.45,c[1]),l.addColorStop(1,c[2]),o.fillStyle=l,o.fillRect(0,0,128,256);for(let f=0;f<26;f++){o.fillStyle=`rgba(0,0,0,${.05+a()*.22})`;let d=a()*128;o.fillRect(d,0,2+a()*7,256)}s===1&&(o.fillStyle="rgba(0,0,0,.72)",o.beginPath(),o.ellipse(84,176,14,18,0,0,7),o.fill(),o.fillRect(64,194,42,70));let u=new cn(r);u.colorSpace=Ut,$h("@lum"+s,u);let h=Dn("@lum"+s);h.emissive=new ke("#ffffff"),h.emissiveMap=u,h.emissiveIntensity=[1.5,.8,1.1][s-1],h.alphaTest=0,h.color.set("#111")}i.modele("lampadaire",s=>{s.tour("ferN",0,0,0,[[.19,0],[.19,.12],[.13,.2],[.12,.55],[.075,.7],[.06,.8],[.05,2.2],[.065,2.26],[.045,2.32],[.038,3.7],[.07,3.78],[.03,3.84]],14),s.tour("ferN",0,3.84,0,[[.03,0],[.13,.06],[.14,.09],[.13,.1]],6),s.tour("ferN",0,4.36,0,[[.24,0],[.25,.03],[.13,.17],[.05,.24],[.03,.32],[0,.36]],6);for(let r=0;r<6;r++){let o=r*xe/3;s.tube("ferN",T(Math.sin(o)*.135,3.93,Math.cos(o)*.135),T(Math.sin(o)*.235,4.37,Math.cos(o)*.235),.009,4)}}),i.modele("globe",s=>s.tour("lampe",0,3.95,0,[[0,0],[.09,.01],[.16,.36],[0,.38]],8),{ombre:!1}),i.modele("globeE",s=>s.tour("vitre",0,3.95,0,[[0,0],[.1,.01],[.18,.38],[0,.4]],6),{ombre:!1}),i.modele("applique",s=>{s.boite("ferN",-.05,-.1,0,.05,.2,.03).tube("ferN",T(0,.1,0),T(0,.2,.32),.014,5).tour("ferN",0,.02,.34,[[.15,0],[.14,.04],[.03,.15],[0,.17]],10),s.boule("ampoule",0,.01,.34,.06)},{ombre:!1}),i.modele("banc",s=>{for(let r of[-.75,.75])s.boite("ferN",r-.03,0,-.22,r+.03,.42,-.17).boite("ferN",r-.03,0,.17,r+.03,.42,.22).boite("ferN",r-.03,.38,-.24,r+.03,.43,.24).bloc_("ferN",r,.66,-.27,.05,.5,.04,0,-.2);for(let r=0;r<4;r++)s.boite("planches",-.95,.43,-.2+r*.11,.95,.465,-.11+r*.11);for(let r=0;r<3;r++)s.bloc_("planches",0,.58+r*.13,-.245-r*.026,1.9,.1,.03,0,-.2)}),i.modele("poubelle",s=>{s.cyl("vert",0,.42,0,.24,.27,.72,16).tour("ferN",0,.78,0,[[.29,0],[.3,.03],[.2,.1],[0,.12]],16).cyl("ferN",0,.04,0,.2,.2,.08,14)}),i.modele("sac",s=>{let r=new xi(1,14,10),o=r.attributes.position,a=tn(5);for(let l=0;l<o.count;l++){let c=o.getY(l),u=.86+a()*.2;o.setXYZ(l,o.getX(l)*u,c>.7?c*1.25:Math.max(c,-.72)*u,o.getZ(l)*u)}r.computeVertexNormals(),s.geo("noir",r,Ne(0,.26,0,0,0,0,.36,.36,.32))}),i.modele("borne",s=>s.tour("ferN",0,0,0,[[.09,0],[.08,.1],[.06,.15],[.055,.75],[.08,.8],[.07,.9],[0,.96]],12)),i.modele("carton",s=>s.boite("caisse",-.28,0,-.21,.28,.4,.21)),i.modele("caisse",s=>{s.boite("caisse",-.44,.02,-.44,.44,.86,.44);for(let r of[0,.78])for(let o of[-1,1])s.boite("planches",-.47,r,o*.46-.02,.47,r+.1,o*.46+.02).boite("planches",o*.46-.02,r,-.47,o*.46+.02,r+.1,.47)}),i.modele("palette",s=>{for(let r=0;r<7;r++)s.boite("planches",-.6,.11,-.4+r*.12,.6,.13,-.31+r*.12);for(let r of[-.55,0,.5])s.boite("planches",r,0,-.4,r+.08,.11,.41)}),i.modele("baril",s=>{s.cyl("rouille",0,.44,0,.29,.29,.88,20);for(let r of[.02,.3,.58,.86])s.geo("rouille",new _n(.292,.014,6,20),Ne(0,r,0,0,xe/2))}),i.modele("barriere",s=>{let r=(o,a,l=.016)=>s.tube("acier",T(...o),T(...a),l,6);r([-1,.15,0],[-1,1.05,0],.02),r([1,.15,0],[1,1.05,0],.02),r([-1,1.05,0],[1,1.05,0],.02),r([-1,.15,0],[1,.15,0],.02);for(let o=1;o<12;o++)r([-1+o/6,.15,0],[-1+o/6,1.05,0],.008);for(let o of[-.8,.8])r([o,.02,-.28],[o,.02,.28],.018),r([o,.02,0],[o,.15,0],.015)}),i.modele("sableS",s=>{let r=new xi(1,12,8);for(let o=0;o<4;o++)for(let a=0;a<4;a++)s.geo("toile",r,Ne(-.75+a*.5+o%2*.22,.1+o*.17,o%2*.05,.1*(a%3),0,0,.28,.11,.17))}),i.modele("grille",s=>{for(let r=0;r<14;r++){let o=-1+r/7+.07;s.cyl("ferN",o,1.05,0,.011,.011,1.9,5).tour("ferN",o,2,0,[[.011,0],[.026,.03],[0,.15]],4)}for(let r of[.18,1.75])s.boite("ferN",-1,r,-.014,1,r+.035,.014);for(let r of[-1,1])s.boite("ferN",r-.02,0,-.02,r+.02,2.1,.02)}),i.modele("grilleC",s=>{for(let r=0;r<12;r++){let o=-1+r/6+.08;s.boite("ferN",o-.009,.1,-.009,o+.009,1.05,.009)}for(let r of[.14,.95])s.boite("ferN",-1,r,-.012,1,r+.03,.012);for(let r of[-1,1])s.boite("ferN",r-.02,0,-.02,r+.02,1.12,.02)});let n=(s,r,o,a=10)=>{let l=new Yi;l.moveTo(-s/2,0),l.lineTo(s/2,0),l.lineTo(s/2,r-s/2),l.absarc(0,r-s/2,s/2,0,xe),l.lineTo(-s/2,0);let c=new bs(l,{depth:o,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:a});return c.translate(0,0,-o/2),c};i.modele("tombe1",s=>{s.geo("tombe",n(.72,1.05,.12)).boite("tombe",-.45,0,-.14,.45,.12,.14).boite("tombe",-.42,0,.14,.42,.16,1.9)}),i.modele("tombe2",s=>{s.boite("tombe",-.34,0,-.16,.34,.3,.16).boite("tombe",-.07,.3,-.06,.07,1.5,.06).boite("tombe",-.36,1.02,-.055,.36,1.16,.055)}),i.modele("tombe3",s=>s.geo("tombe",n(.6,.78,.1))),i.modele("tombe4",s=>{s.boite("tombe",-.5,0,-.95,.5,.42,.95).boite("tombe",-.57,.42,-1.02,.57,.52,1.02).boite("tombe",-.3,.52,-1,.3,1.15,-.85)}),i.modele("tombe5",s=>{s.boite("tombe",-.36,0,-.36,.36,.35,.36).boite("tombe",-.27,.35,-.27,.27,.8,.27).geo("tombe",new gi(.05,.24,1.6,4),Ne(0,1.6,0,xe/4))}),i.modele("feuilles",s=>{let r=tn(3);for(let o=0;o<26;o++){let a=(r()-.5)*2.2,l=(r()-.5)*2.2,c=r()*6,u=.05+r()*.05,h=Math.cos(c)*u,f=Math.sin(c)*u,d=o%6%3/3.05,p=(o%6/3|0)/3.05+.35,v=.012+r()*.02;s.teinte=[1,1,1].map(()=>.7+r()*.4),s.quad("@feuille",T(a-h,v,l+f),T(a+f,v+r()*.02,l+h),T(a+h,v,l-f),T(a-f,v,l-h),[[d,p],[d+.31,p],[d+.31,p+.31],[d,p+.31]])}},{ombre:!1,couche:1}),i.modele("touffe",s=>{for(let r=0;r<3;r++){let o=r*xe/3,a=Math.cos(o)*.42,l=Math.sin(o)*.42;s.quad("@brin",T(-a,-.02,-l),T(a,-.02,l),T(a,.5,l),T(-a,.5,-l),[[0,0],[1,0],[1,1],[0,1]])}},{ombre:!1,couche:1}),i.modele("papier",s=>s.quad("@papier",T(-.14,.012,.19),T(.14,.012,.19),T(.14,.016,-.19),T(-.14,.012,-.19),[[0,0],[1,0],[1,1],[0,1]]),{ombre:!1,couche:1}),i.modele("avis",s=>s.quad("@avis",T(-.3,0,.01),T(.3,0,.01),T(.3,.6,.01),T(-.3,.6,.01),[[0,0],[1,0],[1,1],[0,1]]),{ombre:!1}),i.modele("lierre",s=>s.quad("@lierre",T(-.8,-.8,.05),T(.8,-.8,.08),T(.8,.8,.05),T(-.8,.8,.08),[[0,0],[1,0],[1,1],[0,1]]),{ombre:!1}),i.modele("gravat",s=>{let r=tn(9);for(let o=0;o<16;o++)s.bloc_(o%3?"brique":"beton",(r()-.5)*1.7,.05+r()*.16,(r()-.5)*1.5,.12+r()*.2,.07+r()*.12,.1+r()*.16,r()*6,r()*.8,r()*.8)});for(let s=0;s<4;s++)i.modele("arbre"+s,r=>Qy(r,31+s*17,s));i.modele("tige",s=>s.cyl("ferN",0,.5,0,.035,.035,1,8))}function Qy(i,e,t){let n=tn(e),s=(o,a,l,c,u)=>{let h=o.clone().addScaledVector(a,l),f=u>3?8:u>2?6:u>1?4:3;if(i.tube("ecorce",o,h,c,f,c*.68),u<=0)return;let d=u>3?3:2+(n()<.55?1:0);for(let p=0;p<d;p++){let v=p/d*2*xe+n()*1.4,m=.32+n()*.5,g=T(Math.cos(v),0,Math.sin(v)),_=a.clone().multiplyScalar(Math.cos(m)).addScaledVector(g,Math.sin(m));_.y+=.08-n()*.12*(4-u),_.normalize(),s(h.clone().addScaledVector(a,-l*n()*.25),_,l*(.62+n()*.22),c*(.52+n()*.14),u-1)}},r=2.6+t*.4;for(let o=0;o<5;o++){let a=o*1.26+n();i.tube("ecorce",T(0,.35,0),T(Math.cos(a)*.6,-.08,Math.sin(a)*.6),.14,5,.05)}s(T(0,-.1,0),T((n()-.5)*.16,1,(n()-.5)*.16).normalize(),r,.24+t*.02,5)}var gm={};function ia(i,e,t,n=0,s=1024,r=128){let o="@ens_"+i;if(gm[o])return o;gm[o]=1;let[a,l]=Nn(s,r);l.fillStyle=e,l.fillRect(0,0,s,r);let c=tn(i.length*31);l.fillStyle=t,l.textAlign="center",l.textBaseline="middle";let u=r*.66;l.font=`700 ${u}px Georgia,serif`;let h=l.measureText(i).width;h>s*.88&&(u*=s*.88/h),l.font=`700 ${u}px Georgia,serif`,l.fillText(i,s/2,r*.53),l.strokeStyle=t,l.globalAlpha=.6,l.lineWidth=3,l.strokeRect(10,10,s-20,r-20),l.globalAlpha=1;for(let p=0;p<260;p++)l.fillStyle=`rgba(${c()<.5?"20,16,12":"90,80,66"},${c()*.3})`,l.fillRect(c()*s,c()*r,2+c()*50,1+c()*5);let f=new cn(a);f.colorSpace=Ut,f.anisotropy=8,$h(o,f);let d=Dn(o);return d.alphaTest=0,n&&(d.emissive=new ke("#fff"),d.emissiveMap=f,d.emissiveIntensity=n),o}function eb(i,e,t,n,s){let r=tn(s.graine),o=s.h0||3.5,a=s.he||3.1,l=o+a*s.etages,c=s.fen||"A",[u,h]=c==="A"?[1.1,1.9]:c==="B"?[1,1.45]:[1.3,2.7],f=Math.max(1,Math.floor((n-.8)/(u+1.5))),d=n/f,p=[],v=(y,D,P,N,V,k=0)=>e.pose(y,t.clone().multiply(Ne(D,P,N,k)),V),m=i.M;i.M=t,i.teinte=s.teinte||[1,1,1];let g=s.rdc||["fen"],_=g.length,M=n/_;g.forEach((y,D)=>{let P=M*(D+.5);if(y==="vitrine"){let N=Math.min(M-.8,4.2);p.push({x:P-N/2,y:.5,w:N,h:2.25,t:y})}else if(y==="ouvert")p.push({x:P-.75,y:0,w:1.5,h:2.55,t:y});else if(y==="porte")p.push({x:P-.6,y:0,w:1.2,h:2.7,t:y});else if(y==="rideau"){let N=Math.min(M-.7,3.4);p.push({x:P-N/2,y:0,w:N,h:2.75,t:y})}else if(y==="grandO")p.push({x:P-2,y:0,w:4,h:2.9,t:y});else if(y==="fen"){let N=Math.max(1,Math.floor(M/(u+1.5)));for(let V=0;V<N;V++)p.push({x:M*D+M/N*(V+.5)-u/2,y:.95,w:u,h,t:"fen"})}});for(let y=0;y<s.etages;y++)for(let D=0;D<f;D++)p.push({x:d*(D+.5)-u/2,y:o+a*y+.55,w:u,h,t:"fen",e:y+1});tf(i,s.mat,n,0,o,p.filter(y=>!y.e),.26),s.etages&&tf(i,s.mat2||s.mat,n,o,l,p.filter(y=>y.e),.24);let b=s.pierre||"pierreL",A=s.volets&&["volet","voletR","voletB"][r()*3|0];i.teinte=[1,1,1];for(let y of p){let D=y.x+y.w/2,{y:P,w:N,h:V}=y;if(y.t==="fen"){let k=r()<(s.allume??.08),Y=!k&&y.e===void 0&&r()<.5;if(v((s.cadre||(r()<.5?"fen":"fenN"))+c,D,P,-.17),v(k?"lum"+c+(1+(r()*3|0)):"vit"+c,D,P,-.19),i.boite(b,y.x-.1,P-.1,-.02,y.x+N+.1,P,.1,"hbseo").boite(b,y.x-.13,P+V,0,y.x+N+.13,P+V+.2,.055,"hbseo"),s.encad&&i.boite(b,y.x-.13,P,0,y.x,P+V,.04,"seo").boite(b,y.x+N,P,0,y.x+N+.13,P+V,.04,"seo"),Y)for(let Z=0;Z<4;Z++)i.bloc_("planches",D+(r()-.5)*.1,P+.22+Z*V/4.2,.03+Z*.004,N+.35,.17,.03,0,0,(r()-.5)*.3);else if(A)for(let Z of[-1,1]){let R=r()<.18?1:0,I=R?0:2.9+r()*.2;e.pose(A+c,t.clone().multiply(Ne(D+Z*N/2,P,.035,0)).multiply(new qe().makeScale(-Z,1,1)).multiply(Ne(0,0,0,R?.05:-I+(r()<.1?.9:0))))}s.balcon&&y.e&&s.balcon.includes(y.e)&&(i.boite(b,y.x-.25,P-.42,0,y.x+N+.25,P-.3,.62),e.pose("grilleC",t.clone().multiply(Ne(D,P-.32,.58,0,0,0,(N+.45)/2,.85,1))))}else if(y.t==="vitrine"){let k=s.bois||"vertF";i.boite(k,y.x-.22,0,0,y.x,3.05,.13).boite(k,y.x+N,0,0,y.x+N+.22,3.05,.13).boite(k,y.x,0,0,y.x+N,.5,.09).boite(k,y.x-.3,2.75,0,y.x+N+.3,3.35,.17).boite(k,y.x-.36,3.35,0,y.x+N+.36,3.45,.3);let Y=Math.round(N/1.2);for(let Z=1;Z<Y;Z++)i.boite(k,y.x+N*Z/Y-.025,.5,-.1,y.x+N*Z/Y+.025,2.75,-.04);if(i.quad(r()<.25?"@lum2":"vitre",T(y.x,.5,-.1),T(y.x+N,.5,-.1),T(y.x+N,2.75,-.1),T(y.x,2.75,-.1),[[0,0],[2,0],[2,1],[0,1]]),s.nom&&i.quad(ia(s.nom,s.fond||"#1c3327",s.encre||"#d8c48c",s.ensL||0),T(y.x-.25,2.8,.175),T(y.x+N+.25,2.8,.175),T(y.x+N+.25,3.3,.175),T(y.x-.25,3.3,.175),[[0,0],[1,0],[1,1],[0,1]]),s.store){let Z=.9+r()*.3;i.quad(s.store,T(y.x-.2,2.75,Z),T(y.x+N+.2,2.75,Z),T(y.x+N+.2,3.3,.18),T(y.x-.2,3.3,.18)).quad(s.store,T(y.x-.2,2.75,Z),T(y.x-.2,3.3,.18),T(y.x+N+.2,3.3,.18),T(y.x+N+.2,2.75,Z)).quad(s.store,T(y.x-.2,2.52,Z+.005),T(y.x+N+.2,2.52,Z+.005),T(y.x+N+.2,2.75,Z),T(y.x-.2,2.75,Z))}}else if(y.t==="porte"){let k=["bois","noyer","vertF","bleu"][r()*4|0];i.boite(k,y.x,.12,-.2,y.x+N,2.25,-.14);for(let Y of[-1,1])for(let[Z,R]of[[.3,1],[1.15,2.1]])i.boite(k,D+Y*.29-.2,Z,-.14,D+Y*.29+.2,R,-.115);i.boite("vitre",y.x,2.3,-.2,y.x+N,2.7,-.17).boite(b,y.x-.05,0,-.26,y.x+N+.05,.12,.22).boite("laiton",D+.03,1.06,-.12,D+.08,1.12,-.05);for(let Y of[-1,1])i.boite(b,D+Y*(N/2+.09)-.09,0,0,D+Y*(N/2+.09)+.09,2.75,.07);i.boite(b,y.x-.25,2.75,0,y.x+N+.25,2.98,.14)}else y.t==="rideau"?(i.quad("tole",T(y.x,0,-.18),T(y.x+N,0,-.18),T(y.x+N,V,-.18),T(y.x,V,-.18),[[0,0],[0,N],[V,N],[V,0]]),i.boite("fer",y.x-.06,V-.25,-.2,y.x+N+.06,V+.1,.1)):(y.t==="grandO"||y.t==="ouvert")&&i.boite(s.bois||"fer",y.x-.12,0,-.28,y.x,V,.06).boite(s.bois||"fer",y.x+N,0,-.28,y.x+N+.12,V,.06).boite(s.bois||"fer",y.x-.12,V,-.28,y.x+N+.12,V+.14,.06)}let S=0;for(let y of p.filter(D=>D.y<.45&&!D.e).sort((D,P)=>D.x-P.x))y.x-.2>S&&i.boite(b,S,0,0,y.x-.2,.45,.05,"hseo"),S=y.x+y.w+.2;if(S<n&&i.boite(b,S,0,0,n,.45,.05,"hseo"),s.chaines)for(let y of[0,1])for(let D=.45,P=0;D<l-.3;D+=.42,P++){let N=P%2?.42:.28;i.boite(b,y?n-N:0,D,0,y?n:N,D+.4,.045,"hbseo")}s.etages&&!g.includes("vitrine")&&i.boite(b,0,o+.02,0,n,o+.18,.09,"hbseo");for(let[y,D,P]of[[.34,.18,.1],[.18,.08,.2],[.08,0,.32]])i.boite(b,0,l-y,0,n,l-D,P,"hbseo");let x=r()<.5?.25:n-.25;i.cyl("fer",x,l/2-.1,.09,.045,.045,l-.4,8);for(let y=1;y<l;y+=2)i.boite("fer",x-.07,y,0,x+.07,y+.04,.14);return i.M=m,l}function Ft(i,e,t,n,s,r,o,a,l){let c=(l.h0||3.5)+(l.he||3.1)*l.etages,u={s:[n,o,0,1,r-n],n:[r,s,0,-1,r-n],e:[r,o,1,0,o-s],o:[n,s,-1,0,o-s]},h=l.graine*10;for(let f in u){let[d,p,v,m,g]=u[f],_=Oc(d,p,v,m);if(a[f])eb(i,e,_,g,{...l,...a[f],graine:++h});else if(!(l.sans||"").includes(f)){let M=i.M;i.M=_,i.teinte=l.teinte||[1,1,1],tf(i,l.dos||l.mat,g,0,c,[]),i.teinte=[1,1,1],i.M=M}}return t&&!l.creux&&t.boite(n,s,r,o,c),tb(i,e,n,s,r,o,c,l),c}function tb(i,e,t,n,s,r,o,a){let l=tn(a.graine*77),c=a.toit||"mansarde",u=a.matT||"ardoise",h=s-t,f=r-n;if(i.teinte=[1,1,1],c==="plat"){i.boite("beton",t,o,n,s,o+.1,r,"h");for(let[p,v,m,g]of[[t,n,s,n+.2],[t,r-.2,s,r],[t,n,t+.2,r],[s-.2,n,s,r]])i.boite("pierreL",p,o,v,m,o+.6,g);return}if(c==="mansarde"){let m=o,g=o+2.7,_=[T(t-.15,m,r+.15),T(s+.15,m,r+.15),T(s+.15,m,n-.15),T(t-.15,m,n-.15)],M=[T(t+1.15,g,r-1.15),T(s-1.15,g,r-1.15),T(s-1.15,g,n+1.15),T(t+1.15,g,n+1.15)];for(let D=0;D<4;D++){let P=(D+1)%4;i.quad(u,_[D],_[P],M[P],M[D])}let b=T((t+s)/2,g+.9,(n+r)/2),A=h>f,S=Math.min(h,f)/2-1.15,x=A?T(t+1.15+S,g+.9,b.z):T(b.x,g+.9,n+1.15+S),y=A?T(s-1.15-S,g+.9,b.z):T(b.x,g+.9,r-1.15-S);A?i.quad(u,M[0],M[1],y,x).quad(u,M[2],M[3],x,y).quad(u,M[1],M[2],y,y).quad(u,M[3],M[0],x,x):i.quad(u,M[1],M[2],x,y).quad(u,M[3],M[0],y,x).quad(u,M[0],M[1],y,y).quad(u,M[2],M[3],x,x);for(let[D,P,N,V,k,Y]of[["s",t,r,0,1,h],["n",s,n,0,-1,h],["e",s,r,1,0,f],["o",t,n,-1,0,f]]){if(!(a.lucarnes||"").includes(D))continue;let Z=Oc(P,N,V,k),R=Math.max(1,Math.floor(Y/3.2)),I=i.M;i.M=Z;for(let O=0;O<R;O++){let L=Y*(O+.5)/R;i.boite("ardoise",L-.68,o+.25,-1.3,L-.52,o+1.95,-.2).boite("ardoise",L+.52,o+.25,-1.3,L+.68,o+1.95,-.2).boite("pierreL",L-.68,o+.2,-.24,L+.68,o+.38,-.08).boite("pierreL",L-.74,o+1.86,-.3,L+.74,o+2,-.02),i.quad("ardoise",T(L-.8,o+2,0),T(L,o+2.5,0),T(L,o+2.5,-1.5),T(L-.8,o+2,-1.5)).quad("ardoise",T(L,o+2.5,0),T(L+.8,o+2,0),T(L+.8,o+2,-1.5),T(L,o+2.5,-1.5)).quad("pierreL",T(L-.74,o+2,-.05),T(L+.74,o+2,-.05),T(L,o+2.46,-.05),T(L,o+2.46,-.05)),e.pose("fenB",Z.clone().multiply(Ne(L,o+.38,-.2))),e.pose(l()<.12?"lumB1":"vitB",Z.clone().multiply(Ne(L,o+.38,-.22)))}i.M=I}}else{let p=a.faite?a.faite==="x":h>f,v=(p?f:h)*.42,m=.35,g=(_,M,b,A)=>i.quad(u,_,M,b,A);if(p){let _=(n+r)/2;g(T(t-.2,o-m*.84,r+m),T(s+.2,o-m*.84,r+m),T(s+.2,o+v,_),T(t-.2,o+v,_)),g(T(s+.2,o-m*.84,n-m),T(t-.2,o-m*.84,n-m),T(t-.2,o+v,_),T(s+.2,o+v,_)),i.teinte=a.teinte||[1,1,1],i.quad(a.mat,T(s,o,r),T(s,o,n),T(s,o+v,_),T(s,o+v,_)).quad(a.mat,T(t,o,n),T(t,o,r),T(t,o+v,_),T(t,o+v,_))}else{let _=(t+s)/2;g(T(s+m,o-m*.84,r+.2),T(s+m,o-m*.84,n-.2),T(_,o+v,n-.2),T(_,o+v,r+.2)),g(T(t-m,o-m*.84,n-.2),T(t-m,o-m*.84,r+.2),T(_,o+v,r+.2),T(_,o+v,n-.2)),i.teinte=a.teinte||[1,1,1],i.quad(a.mat,T(t,o,r),T(s,o,r),T(_,o+v,r),T(_,o+v,r)).quad(a.mat,T(s,o,n),T(t,o,n),T(_,o+v,n),T(_,o+v,n))}i.teinte=[1,1,1]}let d=1+(l()*2|0);for(let p=0;p<d;p++){let v=tt(t+1.4,s-1.4,l()),m=tt(n+1.4,r-1.4,l());i.boite("brique2",v-.45,o+.5,m-.3,v+.45,o+4.6,m+.3).boite("pierreL",v-.52,o+4.6,m-.37,v+.52,o+4.75,m+.37);for(let g of[-.22,.22])i.cyl("tuiles",v+g,o+4.95,m,.1,.085,.42,8)}}var Bc=class{constructor(){this.b=[],this.c=[],this.z=[],this.g=new Map}boite(e,t,n,s,r=9,o=0,a={}){let l={x0:Math.min(e,n),z0:Math.min(t,s),x1:Math.max(e,n),z1:Math.max(t,s),h:r,y0:o,on:!0,...a};return this.b.push(l),this.met(l,l.x0,l.z0,l.x1,l.z1),l}rond(e,t,n,s=3,r={}){let o={x:e,z:t,r:n,h:s,y0:0,on:!0,...r};return this.c.push(o),this.met(o,e-n,t-n,e+n,t+n),o}oblique(e,t,n,s,r,o){let a=Math.ceil(n/s*1.6),l=s/2;for(let c=0;c<a;c++){let u=(c/(a-1)-.5)*(n-s);this.rond(e+Math.cos(r)*u,t-Math.sin(r)*u,l,o)}}met(e,t,n,s,r){for(let o=Math.floor(t/4);o<=Math.floor(s/4);o++)for(let a=Math.floor(n/4);a<=Math.floor(r/4);a++){let l=o*4096+a,c=this.g.get(l);c||this.g.set(l,c=[]),c.push(e)}}pres(e,t){return this.g.get(Math.floor(e/4)*4096+Math.floor(t/4))||[]}plaque(e,t,n,s,r){this.z.push([Math.min(e,n),Math.min(t,s),Math.max(e,n),Math.max(t,s),r])}haut(e,t){let n=0;for(let s of this.z)e>=s[0]&&e<=s[2]&&t>=s[1]&&t<=s[3]&&s[4]>n&&(n=s[4]);return n}pousse(e,t,n,s=.5){for(let r=0;r<2;r++)for(let[o,a]of[[0,0],[n,n],[-n,n],[n,-n],[-n,-n]])for(let l of this.pres(e+o,t+a))if(!(!l.on||s>l.h||s<l.y0-1))if(l.r){let c=e-l.x,u=t-l.z,h=Math.hypot(c,u),f=l.r+n;if(h<f){let d=h>1e-4?f/h:1;e=l.x+(h>1e-4?c*d:f),t=l.z+u*d}}else{let c=Ke(e,l.x0,l.x1),u=Ke(t,l.z0,l.z1),h=e-c,f=t-u,d=h*h+f*f;if(d===0){let p=[e-l.x0,l.x1-e,t-l.z0,l.z1-t],v=p.indexOf(Math.min(...p));v===0?e=l.x0-n:v===1?e=l.x1+n:v===2?t=l.z0-n:t=l.z1+n}else if(d<n*n){let p=Math.sqrt(d);e=c+h/p*n,t=u+f/p*n}}return[e,t]}rayon(e,t,n=60,s=!0){let r=n,o=null,a=new Set;for(let l=0;l<=n+4&&!(l>r+3);l+=1.6)for(let c of this.pres(e.x+t.x*l,e.z+t.z*l)){if(a.has(c)||!c.on||!s&&c.mince)continue;a.add(c);let u=0,h=r,f=-1;if(c.r){let p=e.x-c.x,v=e.z-c.z,m=t.x*t.x+t.z*t.z,g=p*t.x+v*t.z,_=p*p+v*v-c.r*c.r,M=g*g-m*_;if(M<0||m<1e-9||(u=(-g-Math.sqrt(M))/m,u<0))continue;let b=e.y+t.y*u;if(b<c.y0||b>c.h||u>r)continue;r=u,o=[(e.x+t.x*u-c.x)/c.r,0,(e.z+t.z*u-c.z)/c.r];continue}let d=!0;for(let[p,v,m,g,_]of[[e.x,t.x,c.x0,c.x1,0],[e.y,t.y,c.y0,c.h,1],[e.z,t.z,c.z0,c.z1,2]])if(Math.abs(v)<1e-7){if(p<m||p>g){d=!1;break}}else{let M=(m-p)/v,b=(g-p)/v;if(M>b&&([M,b]=[b,M]),M>u&&(u=M,f=_),h=Math.min(h,b),u>h){d=!1;break}}d&&f>=0&&u<r&&(r=u,o=[0,0,0],o[f]=-Math.sign([t.x,t.y,t.z][f]))}if(t.y<-1e-4){let l=(this.haut(e.x,e.z)*0+.07-e.y)/t.y;l>0&&l<r&&(r=l,o=[0,1,0])}return{d:r,n:o}}champ(e,t,n=44){let r=Math.round(n*2/.5),o=this.F||(this.F={d:new Uint16Array(r*r),f:new Int32Array(r*r),M:null}),a=Math.floor(e/.5)*.5-n,l=Math.floor(t/.5)*.5-n;o.n=r,o.ox=a,o.oz=l,o.c=.5,o.d.fill(65535),this.mur||this.carte();let c=(d,p)=>this.bloque(a+(d+.5)*.5,l+(p+.5)*.5),u=0,h=0,f=r/2*r+r/2;for(o.d[f]=0,o.f[h++]=f;u<h;){let d=o.f[u++],p=d%r,v=d/r|0,m=o.d[d];for(let[g,_,M]of[[1,0],[-1,0],[0,1],[0,-1]]){let b=p+g,A=v+_;if(b<0||A<0||b>=r||A>=r)continue;let S=A*r+b;o.d[S]!==65535||c(b,A)||(o.d[S]=m+1,o.f[h++]=S)}}}carte(){this.mur=new Map}bloque(e,t){this.mur||this.carte();let n=Math.floor(e*2)*65536+Math.floor(t*2),s=this.mur.get(n);if(s===void 0){s=!1;for(let r of this.pres(e,t))if(r.on&&(r.r?Math.hypot(e-r.x,t-r.z)<r.r+.28:e>r.x0-.28&&e<r.x1+.28&&t>r.z0-.28&&t<r.z1+.28)){s=!0;break}this.mur.set(n,s)}return s}oublie(){this.mur=null}pente(e,t){let n=this.F;if(!n)return null;let s=Math.floor((e-n.ox)/n.c),r=Math.floor((t-n.oz)/n.c),o=n.n;if(s<1||r<1||s>=o-1||r>=o-1)return null;let a=n.d[r*o+s],l=0,c=0,u=a;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){if(!f&&!d)continue;let p=n.d[(r+d)*o+s+f];f&&d&&(n.d[r*o+s+f]===65535||n.d[(r+d)*o+s]===65535)||p<a&&(a=p,l=f,c=d)}if(!l&&!c)return u===65535?null:{d:u*.5,x:0,z:0};let h=Math.hypot(l,c);return{d:u===65535?99:u*.5,x:l/h,z:c/h}}};function vm(){let i=new kt,e=new ni(56),t=new Fc(56),n=new Bc,s=[],r=tn(42),o=[],a=[],l=[],c={S:i,C:n,L:s,obj:o,zomb:a,morts:l,portes:{},maj:[]};xm(t);let u=(R,I,O,L,B,q=0)=>e.quad(R,T(I,q,B),T(L,q,B),T(L,q,O),T(I,q,O)),h=(R,I,O,L,B="trottoir")=>{e.boite(B,R,0,I,O,.14,L,"h");let q=.16;for(let[$,se,G,te,re]of[[R,I,R+q,L,"oh"],[O-q,I,O,L,"eh"],[R,L-q,O,L,"sh"],[R,I,O,I+q,"nh"]])e.boite("bordure",$,0,se,G,.146,te,re);n.plaque(R,I,O,L,.14)},f=(R,I,O={})=>{if(t.pose("lampadaire",Ne(R,.1,I,0)),n.rond(R,I,.16,4),O.morte)return t.pose("globeE",Ne(R,.1,I)),null;t.pose("globe",Ne(R,.1,I));let L={x:R,y:4.15,z:I,c:O.c||"#ffbd78",i:O.i||46,i0:O.i||46,p:17,d:[0,-1,0],a:1.12,f:O.f};return s.push(L),L},d=(R,I,O,L,B,q=10,$={})=>{let se={x:R,y:I,z:O,c:L,i:B,i0:B,p:q,...$};return s.push(se),se},p=(R,I,O,L,B={})=>{let q=zr(R,B);q.position.set(I,B.y||0,O),q.rotation.set(B.rx||0,L,B.rz||0,"YXZ"),i.add(q);let $=q.userData.d;if(B.libre||n.oblique(I,O,$.L,$.W+.1,L,$.H),B.phares){let se=Math.cos(L),G=-Math.sin(L);s.push({x:I+se*$.L*.5,y:.72,z:O+G*$.L*.5,c:"#ffe9c4",i:60,i0:60,p:22,d:[se,-.1,G],a:.5,f:B.f})}return q},v=(R,I,O,L,B,q,$=0)=>{for(let se=0;se<R;se++)t.pose(I,Ne(O+r()*(B-O),$,L+r()*(q-L),r()*6,0,0,.8+r()*.5))},m=(R,I,O,L=.012)=>{let B=new ti(O,O);B.rotateX(-xe/2);let q=new at(B,_m());q.position.set(R,L+r()*.004,I),q.rotation.y=r()*6,q.receiveShadow=!0,q.layers.set(1),i.add(q)},g=(R,I,O,L,B=0)=>{l.push([R,I,O,L,B]),m(I+(r()-.5)*.4,O+(r()-.5)*.4,1.6+r())},_=(R,I,O={})=>a.push({x:R,z:I,...O});u("asphalte",-4.5,-66,4.5,330);for(let R=322;R>-50;R-=9)e.boite("creme",-.07,.002,R-3,.07,.006,R,"h");for(let R of[-1,1]){u("herbe",R>0?4.5:-40,18,R>0?40:-4.5,330,-.01);for(let I=20;I<330;I+=14)e.boite("blanc",R*4.35-.05,.002,I-11,R*4.35+.05,.006,I,"h")}for(let R=0;R<230;R++){let I=r()<.5?-1:1,O=I*(7.5+Math.pow(r(),1.6)*26),L=22+r()*300;t.pose("arbre"+(r()*4|0),Ne(O,0,L,r()*6,0,0,.85+r()*.6))}v(330,"touffe",-13,20,-4.9,330),v(330,"touffe",4.9,20,13,330),v(60,"feuilles",-5,20,5,120);for(let R=30;R<320;R+=24)t.pose("borne",Ne(-5.2,0,R)),t.pose("borne",Ne(5.2,0,R));h(-7.5,-66,-4.5,17),h(4.5,-66,7.5,17);{let R=ia("SOMBREVAL","#d8d4c6","#1a1a1a",0,512,128);e.quad(R,T(5.2,1.5,21.06),T(7.2,1.5,21.06),T(7.2,2.05,21.06),T(5.2,2.05,21.06),[[0,0],[1,0],[1,1],[0,1]]).boite("rouge",5.14,1.44,21,7.26,2.11,21.05).cyl("acier",5.5,.75,20.98,.03,.03,1.5,8).cyl("acier",6.9,.75,20.98,.03,.03,1.5,8)}let M={etages:2,chaines:1,lucarnes:"",allume:.05};Ft(e,t,n,-19,5,-7.5,17,{e:{rdc:["porte","fen"]}},{...M,graine:1,mat:"enduit",teinte:[1,.95,.86],volets:1,lucarnes:"e"}),Ft(e,t,n,-19,-7,-7.5,5,{e:{rdc:["vitrine","porte"],nom:"BOULANGERIE",fond:"#3a1d14",encre:"#e0c07a",bois:"noyer",store:"toile"}},{...M,graine:2,mat:"brique",encad:1,toit:"pignon",faite:"z",matT:"tuiles",etages:2}),Ft(e,t,n,-19,-21,-7.5,-7,{e:{rdc:["porte","vitrine"],nom:"CAF\xC9 DU COMMERCE",fond:"#14261f",balcon:[1,2]}},{...M,graine:3,mat:"pierre",etages:3,lucarnes:"e",encad:0,fen:"A"}),Ft(e,t,n,-19,-29.5,-7.5,-21,{e:{rdc:["rideau"]}},{...M,graine:4,mat:"enduitG",etages:1,toit:"pignon",faite:"z",volets:1}),Ft(e,t,n,-19,-38,-7.5,-29.5,{e:{rdc:["porte","fen"]},s:0,n:{rdc:["rideau"]}},{...M,graine:5,mat:"brique2",etages:2,lucarnes:"e",encad:1}),Ft(e,t,n,-26.4,-66,-7.5,-41.6,{e:{rdc:["vitrine","porte","vitrine"],nom:"H\xD4TEL DE LA GARE",fond:"#2a1216",encre:"#d8b070"},n:{rdc:["vitrine","porte","vitrine"],nom:"H\xD4TEL DE LA GARE",fond:"#2a1216",encre:"#d8b070",balcon:[1,2,3]},s:{rdc:["rideau","fen"]},o:{rdc:["fen","porte"]}},{...M,graine:6,mat:"pierre",etages:3,lucarnes:"en",dos:"brique2"}),Ft(e,t,n,7.5,4,19,17,{o:{rdc:["fen","porte"]}},{...M,graine:11,mat:"brique",etages:2,encad:1,lucarnes:"o",volets:1}),Ft(e,t,n,7.5,-9,19,4,{o:{rdc:["vitrine","porte"],nom:"PHARMACIE",fond:"#123024",encre:"#bfe6c8",ensL:.5,bois:"blanc"}},{...M,graine:12,mat:"enduitS",teinte:[.95,1,1.02],etages:2,toit:"pignon",faite:"z",volets:1}),Ft(e,t,n,7.5,-20,19,-9,{o:{rdc:["porte","rideau"]}},{...M,graine:13,mat:"pierre",etages:3,lucarnes:"o",balcon:0}),Ft(e,t,n,7.5,-44,19,-31,{o:{rdc:["vitrine","porte"],nom:"TABAC \xB7 PRESSE",fond:"#5a1512",encre:"#f0dcae",bois:"bois"}},{...M,graine:15,mat:"brique2",etages:2,encad:1,lucarnes:"o",matT:"ardoise"}),Ft(e,t,n,7.5,-66,19,-44,{o:{rdc:["porte","vitrine","fen"],nom:"CIN\xC9MA LE REX",fond:"#14151c",encre:"#ffb95e",ensL:.7},n:{rdc:["porte","fen"]}},{...M,graine:16,mat:"enduitG",etages:3,lucarnes:"on",chaines:1}),y(),f(5.15,6,{f:"clign"}),f(-6.7,2,{morte:1}),f(-6.7,-13),f(6.7,-18.6,{f:"clign"}),f(-6.7,-30.5),f(6.7,-37,{morte:1}),f(6.7,-49),d(7,3.2,-4.6,"#34ff7c",9,9,{f:"croix"}),e.boite("ferN",7.02,2.7,-4.75,7.5,3.9,-4.45),e.boite("neonV",6.55,3,-4.62,7.02,3.16,-4.58).boite("neonV",6.71,2.84,-4.62,6.87,3.32,-4.58),c.voitureH={x:3.55,z:9.1,a:1.18},n.oblique(3.55,9.1,4.3,1.8,1.18,1.4);let b=new kt;c.sud=b;{let R=new ni;R.M=Ne(-7,.5,18.4,0,0,-1.52,1.25);let I=r;R.tube("ecorce",T(0,-2,0),T(0,9,.4),.42,10,.26);for(let O=0;O<26;O++){let L=2+I()*7,B=I()*6.28,q=1+I()*2.2,$=T(Math.cos(B)*q,L+1+I(),Math.sin(B)*q);R.tube("ecorce",T(0,L,.1),$,.09,5,.03);for(let se=0;se<3;se++)R.tube("ecorce",$,$.clone().add(T((I()-.5)*1.4,.4+I(),(I()-.5)*1.4)),.03,3,.008)}for(let O of R.g.values()){let L=new at(R.geometrie(O,Qi(O.m)),Dn(O.m));L.castShadow=L.receiveShadow=!0,b.add(L)}i.add(b)}n.boite(-9,17.2,9,30,4);for(let R of[-6,-3.2,.4,5.6])t.pose("gravat",Ne(R,0,17.4+r()*.8,r()*6));p("citadine",-2.9,-9.6,1.9,{coul:"#6d1f1c",sale:.6,creve:[0]}),p("break",2.6,-25.5,-1.25,{coul:"#3c4a57",sale:.6,phares:.5,f:"faible"}),p("camionnette",-3,-33.8,1.35,{coul:"#b9b6a8",sale:.7});{let R=p("bus",1.2,-52,.14,{coul:"#7d1c18",sale:.62,creve:[0,2],libre:1});R.rotation.x=.03,n.boite(-7.5,-54,7.5,-50.2,3.4);for(let I=0;I<5;I++)t.pose(I%2?"caisse":"sac",Ne(-6.9+I*.22,0,-50.4-I*.5,r()*6));for(let I of[-6.6,-5.4])t.pose("sableS",Ne(I,0,-49.9,.1));t.pose("barriere",Ne(-3.5,0,-48.6,.3)),t.pose("barriere",Ne(.5,0,-48.2,-.12)),t.pose("barriere",Ne(4,0,-48.7,.2)),e.boite("planches",-7.4,.7,-51.4,-4.7,.95,-51.3).boite("planches",-7.4,1.4,-51.5,-4.7,1.62,-51.4),d(-2,2.2,-51,"#ff7a2a",15,11,{f:"feu"}),c.feux=[[-2,1.55,-51.6,1.3],[2.5,2.9,-52,1.1]]}for(let[R,I,O,L]of[["banc",-6.9,-3.5,xe/2],["banc",6.9,-14,-xe/2],["poubelle",-5.2,-5.6,0],["poubelle",5.3,-32,0],["sac",6.8,-19.2,1],["sac",6.3,-19.5,3],["sac",-6.9,-22.2,2],["carton",6.9,-32.6,.4],["barril",0,0,0]])R!=="barril"&&(t.pose(R,Ne(I,.14,O,L)),n.rond(I,O,R==="banc"?.45:.3,1));for(let R of[14,9.8,-1.2,-16,-36,-45])t.pose("avis",Ne(-7.43,1.5,R+.6,xe/2));v(24,"feuilles",-7,-60,7,15,.005),v(26,"papier",-7,-60,7,15,.145),v(16,"papier",-4,-60,4,15);for(let R of[3,-17.5,-28,-43])m(-2+r()*5,R,2+r()*1.3);for(let R of[6,-12,-26,-44]){let I=T(-7.5,8.2,R);for(let O=1;O<=8;O++){let L=O/8,B=T(-7.5+15*L,8.2-Math.sin(L*xe)*.9,R+L*2);e.tube("noir",I,B,.014,4),I=B}}u("pavesM",-30,-41.6,-7.5,-38,0),u("pavesM",-30,-66,-26.4,-41.6,0),e.boite("brique2",-31,0,-38,-19,5.2,-37.7,"n"),S(-30.3,-66,-30,-37.7,5.6,"brique2"),S(-30.3,-38,-19,-37.7,5.2,"brique2");for(let[R,I,O,L]of[["sac",-11,-38.6,1],["sac",-11.6,-38.4,2],["baril",-15,-41,0],["baril",-15.7,-41.1,0],["palette",-20.5,-38.7,.2],["caisse",-28.9,-44.2,.2],["carton",-28.8,-46,1],["sac",-27.1,-52,0],["sac",-27.3,-52.6,2],["caisse",-27.1,-60,.1]])t.pose(R,Ne(I,0,O,L)),(R!=="sac"||r()<.5)&&n.rond(I,O,.42,1.1);for(let[R,I,O]of[[-17,-41.55,0],[-26.45,-49,-xe/2],[-29.95,-58,xe/2]])t.pose("applique",Ne(R,3,I,O)),d(R+Math.sin(O)*.5,3,I+Math.cos(O)*.5,"#ffb268",13,11,{f:r()<.5?"clign":0});v(12,"papier",-29,-65,-27,-39),v(8,"feuilles",-29,-65,-27,-39);for(let R=0;R<9;R++)t.pose("lierre",Ne(-29.96,1+r()*3.6,-42-r()*22,xe/2));m(-22,-40,2.4),m(-28,-55,2),g("z_agent",-23.4,-39.4,1.2),u("paves",-48,-112,10,-66),u("asphalte",-4.5,-58,4.5,-54),h(-48,-69,-30,-66),h(-26.4,-69,-7.5,-66),h(7.5,-112,10,-66),h(-48,-84,-45.5,-69),h(-48,-112,-45.5,-98),h(-45.5,-112,-5.5,-109.6),Ft(e,t,n,-48,-66,-30.3,-55,{n:{rdc:["porte","vitrine","fen"],nom:"BRASSERIE DU PARVIS",fond:"#1b2a3a",encre:"#e6d2a0",bois:"bleu",store:"toile",balcon:[1]}},{...M,graine:21,mat:"enduit",teinte:[1.05,.98,.85],etages:2,volets:1,lucarnes:"n"}),Ft(e,t,n,10,-84,21,-66,{o:{rdc:["porte","vitrine","vitrine"],nom:"LIBRAIRIE",fond:"#1f1a2c",encre:"#d9c6e6",balcon:[1,2]}},{...M,graine:22,mat:"pierre",etages:3,lucarnes:"o"}),Ft(e,t,n,10,-98,21,-84,{o:{rdc:["porte","fen"]}},{...M,graine:23,mat:"brique",etages:2,encad:1,toit:"pignon",faite:"z",volets:1}),Ft(e,t,n,10,-112,21,-98,{o:{rdc:["vitrine","porte"],nom:"PHOTO",fond:"#222",encre:"#ddd"}},{...M,graine:24,mat:"enduitS",etages:2,lucarnes:"o",volets:1}),Ft(e,t,n,5.5,-123,21,-112,{s:{rdc:["porte","fen"]},o:0},{...M,graine:25,mat:"moellon",etages:2,lucarnes:"s"}),Ft(e,t,n,-21,-123,-5.5,-112,{s:{rdc:["fen","porte","fen"]}},{...M,graine:26,mat:"pierre",etages:2,lucarnes:"s",encad:1}),Ft(e,t,n,-59,-84,-48,-66,{e:{rdc:["porte","vitrine"],nom:"MERCERIE",fond:"#3b1730",encre:"#eccfe0"}},{...M,graine:27,mat:"brique2",etages:2,lucarnes:"e",encad:1}),Ft(e,t,n,-59,-124,-48,-98,{e:{rdc:["fen","porte","fen"]}},{...M,graine:28,mat:"enduitG",etages:2,lucarnes:"e",volets:1}),k(),D(),P(-19,-88);for(let[R,I,O]of[[-8.6,-70.5,{}],[-29,-71,{f:"clign"}],[-43.5,-80,{}],[-43.6,-101,{morte:1}],[-30.5,-107.6,{}],[7.9,-80,{}],[7.9,-95,{f:"clign"}],[-7.2,-108.2,{}]])f(R,I,O);p("police",-.5,-79,2.5,{coul:"#c9ccd0",sale:.3,gyro:1,phares:.6}),c.gyro=d(-.5,1.95,-79,"#2a62ff",34,22,{f:"gyro",prio:2}),p("berline",-11,-101,.5,{coul:"#1f3b2c",sale:.7,creve:[1,3]}),p("ambulance",-36.5,-75,-.5,{coul:"#c4c4be",sale:.5,phares:0}),p("citadine",5,-103,1.5,{coul:"#111",sale:1,brulee:1}),p("break",-41,-94,1.1,{coul:"#7a6a4c",sale:.6});for(let[R,I,O]of[[-4.5,-72.4,.2],[-2.2,-71.6,-.1],[1.5,-72,.15],[3.8,-72.6,-.25],[-12,-95,1.2],[-13,-93,1.5]])t.pose("barriere",Ne(R,0,I,O)),n.rond(R,I,.7,1);for(let[R,I,O]of[[-25,-79,.6],[-13,-80,-.6],[-25,-97,2.4],[-40.5,-105,0]])t.pose("banc",Ne(R,0,I,O)),n.rond(R,I,.55,1);for(let[R,I]of[[-33,-82],[-7,-88],[-34,-99],[3,-89]])t.pose("arbre"+(r()*4|0),Ne(R,0,I,r()*6,0,0,.8)),n.rond(R,I,.4,6),e.boite("bordure",R-.9,0,I-.9,R+.9,.12,I-.75).boite("bordure",R-.9,0,I+.75,R+.9,.12,I+.9).boite("bordure",R-.9,0,I-.9,R-.75,.12,I+.9).boite("bordure",R+.75,0,I-.9,R+.9,.12,I+.9),u("terre",R-.8,I-.8,R+.8,I+.8,.06),v(3,"feuilles",R-2,I-2,R+2,I+2);V(-28.2,-69.9,0),v(22,"papier",-45,-110,8,-68),v(16,"feuilles",-45,-110,8,-68);for(let[R,I]of[[-3,-77],[1.6,-81],[-35,-77],[-17,-98],[-30,-90],[-45,-91],[0,-106]])m(R,I,1.8+r()*1.5);g("z_agent",-2.6,-76.4,.4),g("z_dame",-34.5,-77.6,2.2),g("z_homme",1.6,-106.6,1);for(let R of[-1,1])e.boite("pierre",R*5.5-.5,0,-113.1,R*5.5+.5,4.2,-112,"hnseo").boite("pierreL",R*5.5-.62,4.2,-113.2,R*5.5+.62,4.45,-111.9);c.portes.nord=x(-5,5,-112.5,3.4,"nord",1),u("asphalte",-4,-190,4,-112),u("terre",-5.3,-190,-4,-112,.01),u("terre",4,-190,5.3,-112,.01),u("herbe",5.3,-190,60,-123,-.01),u("herbe",-60,-190,-5.3,-124,-.01);for(let[R,I]of[[-123,-142],[-146.4,-190]])S(-5.8,I,-5.3,R,2.5,"moellon",1);S(5.3,-190,5.8,-123,2.5,"moellon",1),e.boite("pierre",-6,0,-142,-5.1,3.2,-141.2).boite("pierre",-6,0,-147.2,-5.1,3.2,-146.4).boite("pierreL",-6.1,3.2,-142.1,-5,3.4,-141.1).boite("pierreL",-6.1,3.2,-147.3,-5,3.4,-146.3),n.boite(-6,-142,-5.1,-141.2),n.boite(-6,-147.2,-5.1,-146.4);for(let R=0;R<90;R++){let I=r()<.62?1:-1,O=I>0?8+r()*30:-48-r()*12,L=-126-r()*62;t.pose("arbre"+(r()*4|0),Ne(O,0,L,r()*6,0,0,.9+r()*.6))}for(let R of[-128,-150,-172,-184])t.pose("arbre"+(r()*4|0),Ne(-8.4,0,R,r()*6,0,0,1));f(4.6,-121),f(-4.6,-137,{f:"clign"}),f(4.6,-154,{morte:1}),f(-4.6,-168,{f:"clign"}),f(4.6,-183),p("berline",1.8,-133,1.35,{coul:"#4b4f55",sale:.75,creve:[2]}),p("ambulance",-1.6,-161,1.9,{coul:"#b5b4ac",sale:.7});for(let[R,I]of[[2.4,-147],[-2,-158],[1,-176]])m(R,I,2.2);g("z_ouvrier",2.6,-146.4,.6),v(44,"touffe",-5.2,-188,-4.2,-114),v(44,"touffe",4.2,-188,5.2,-114),v(34,"feuilles",-5,-188,5,-114,.005);for(let R=0;R<36;R++){let I=r()<.5;t.pose("lierre",Ne(I?-5.28:5.28,.7+r()*1.7,-125-r()*62,I?xe/2:-xe/2))}Y();for(let R of[-1,1])e.boite("pierre",R*4.6-.6,0,-190.9,R*4.6+.6,4.4,-189.7,"hnseo").boite("pierreL",R*4.6-.75,4.4,-191.05,R*4.6+.75,4.7,-189.55).tour("pierreL",R*4.6,4.7,-190.3,[[.5,0],[.3,.2],[.42,.55],[.35,.85],[0,1.1]],14);for(let R of[-1,1])n.boite(R*4.6-.6,-190.9,R*4.6+.6,-189.7,4.5);c.portes.manoir=x(-4,4,-190.3,3.6,"manoir");for(let R of[-1,1])for(let I=0;I<17;I++)t.pose("grille",Ne(R*(6.2+I*2),.5,-190.3));for(let R of[-1,1])e.boite("moellon",R>0?5.2:-40,0,-190.55,R>0?40:-5.2,.5,-190.05),n.boite(R>0?5.2:-40,-190.55,R>0?40:-5.2,-190.05,2.6,0,{mince:1}),S(R*40-.3,-262,R*40+.3,-190,3,"moellon",1);f(-6.6,-187.5),Z(),_(5.9,13.2,{t:"z_homme",ev:"voiture"}),_(-5.5,-14.5,{t:"z_homme",a:2.2,mange:1}),_(3.1,-12.6,{t:"z_femme",a:.3}),_(-1.4,-21.5,{t:"z_agent",a:1}),_(5.8,-33,{t:"z_dame",a:-2}),_(.6,-36.2,{t:"z_ouvrier",a:.4}),_(-4.9,-44.6,{t:"z_notable",a:2.8}),_(13.6,-29.3,{t:"z_notable",a:1,mange:1}),_(-20,-40,{t:"z_femme",a:-1.5}),_(-28.4,-50,{t:"z_ouvrier",a:.1}),_(-28,-62.5,{t:"z_homme",a:3}),_(-7,-75,{t:"z_agent",a:-1}),_(-16,-82.5,{t:"z_dame",a:2}),_(-33,-87.5,{t:"z_homme",a:1.2}),_(-36,-78.6,{t:"z_femme",a:0,mange:1}),_(2.5,-93,{t:"z_ouvrier",a:2.2}),_(-20,-101,{t:"z_notable",a:.4}),_(.8,-104.9,{t:"z_femme",a:.5,mange:1}),_(-44.5,-104,{t:"z_dame",a:1}),_(-44.5,-87,{t:"z_ouvrier",ev:"garage"}),_(-43.5,-96.4,{t:"z_homme",ev:"garage"}),_(-40,-90.8,{t:"z_agent",ev:"garage"}),_(2,-126,{t:"z_notable",a:.2}),_(-2.4,-139,{t:"z_femme",a:.2}),_(1.5,-145.2,{t:"z_homme",a:2,mange:1}),_(2.6,-157,{t:"z_dame",a:.4}),_(-1,-171,{t:"z_agent",a:0}),_(2,-180,{t:"z_ouvrier",a:.1}),_(-14,-139,{t:"z_dame",a:-1}),_(-20,-156,{t:"z_notable",a:2}),_(-31,-136,{t:"z_homme",a:2}),_(-27.5,-148.5,{t:"z_femme",ev:"cle",terre:1}),_(-22,-143.5,{t:"z_ouvrier",ev:"cle",terre:1}),_(-17,-149.6,{t:"z_notable",ev:"cle",terre:1}),_(-12,-143.2,{t:"z_homme",ev:"cle",terre:1}),_(-3,-203,{t:"z_agent",a:0}),_(8,-209,{t:"z_femme",a:.6}),_(-10,-213,{t:"z_ouvrier",a:1}),_(3.4,-222,{t:"z_dame",a:.2}),_(-16,-206,{t:"z_homme",ev:"jardin"}),_(17,-207,{t:"z_notable",ev:"jardin"}),_(14,-224,{t:"z_homme",ev:"jardin"}),_(-14,-226,{t:"z_agent",ev:"jardin"}),_(20,-216,{t:"z_ouvrier",ev:"jardin"});let A=(R,I,O,L,B,q={})=>o.push({id:R,x:I,y:O,z:L,t:B,...q});A("mun1",-6.1,.16,-19.6,"balles",{n:10}),A("soin1",17.2,1.02,-27.6,"soin",{n:1}),A("mun2",15.2,1.02,-22.1,"balles",{n:12}),A("note1",12.4,1.02,-22.1,"note",{titre:"Mot sur le comptoir",texte:`Le maire a bloqu\xE9 la rue avec un bus.
Si tu lis ceci, passe par la ruelle derri\xE8re le tabac, elle m\xE8ne \xE0 la place.

Ne fais pas de bruit. Ils sont lents, mais ils entendent tout.

Je monte au manoir avec les autres. On dit que les murs y sont \xE9pais.

Marthe`}),A("mun3",-28.9,.74,-44.2,"balles",{n:10}),A("soin2",-27.1,.9,-60,"soin",{n:1}),A("pompe",.55,.95,-77.1,"pompe",{n:6}),A("mun4",-2.9,.02,-75.6,"balles",{n:14}),A("note2",-2.1,.02,-77.4,"note",{titre:"Carnet du brigadier",texte:`22 h 10. La grille de la rue du Manoir est encha\xEEn\xE9e, ordre du maire.

Le garagiste a une grosse pince coupe-boulons sur son \xE9tabli. Je lui ai dit de la cacher.

22 h 40. Ils sortent du cimeti\xE8re. Pas du cimeti\xE8re : DU SOL du cimeti\xE8re.

23 h 05. Le fusil est dans la voiture. Viser la t\xEAte.`}),A("pince",-59.9,1,-91.4,"pince"),A("cart1",-58.6,1,-96.9,"cartouches",{n:6}),A("soin3",-50.2,.9,-97,"soin",{n:1}),A("mun5",-35.6,.02,-79.8,"balles",{n:12}),A("cart2",3.4,.02,-147.8,"cartouches",{n:4}),A("mun6",-4.7,.02,-131,"balles",{n:12}),A("soin4",-33.4,.5,-141.6,"soin",{n:1}),A("mun7",-38.6,1.06,-143.2,"balles",{n:12}),A("cle",-39.6,1.2,-144.2,"cle"),A("note3",-38.9,1.06,-145.5,"note",{titre:"Registre du gardien",texte:`La cl\xE9 du manoir reste ici, sur l\u2019autel, comme toujours.

Monsieur de Corvain ne re\xE7oit plus personne. La nuit, on voit de la lumi\xE8re sous la maison. SOUS la maison.

Ce soir la terre a boug\xE9 dans l\u2019all\xE9e des anciens. J\u2019ai ferm\xE9 la porte. J\u2019entends gratter.`}),A("cart3",-4.9,.02,-186.6,"cartouches",{n:6}),A("mun8",6,.02,-198,"balles",{n:14}),A("soin5",-6.2,.02,-200,"soin",{n:1}),c.sauv=[{x:-28.2,z:-70.9,nom:"Place de l\u2019\xC9glise"},{x:5.9,z:-116.6,nom:"Rue du Manoir"}],V(5,-116.4,-xe/2,1),c.zones=[{id:"rue",x0:-8,z0:-60,x1:8,z1:20,nom:"Rue de la Gare"},{id:"epicerie",x0:7.5,z0:-31,x1:19,z1:-20,nom:"\xC9picerie Marthe",ded:1},{id:"ruelle",x0:-31,z0:-66,x1:-7.5,z1:-37,nom:"Ruelle des Lavandi\xE8res"},{id:"place",x0:-48,z0:-112,x1:10,z1:-66,nom:"Place de l\u2019\xC9glise"},{id:"garage",x0:-62,z0:-98,x1:-48,z1:-84,nom:"Garage Lemoine",ded:1},{id:"manoirR",x0:-5.5,z0:-190,x1:5.5,z1:-113,nom:"Rue du Manoir"},{id:"cimetiere",x0:-47,z0:-190,x1:-5.6,z1:-124,nom:"Cimeti\xE8re Saint-Aubin"},{id:"chapelle",x0:-43,z0:-148,x1:-34,z1:-140.5,nom:"Chapelle Saint-Aubin",ded:1},{id:"jardin",x0:-40,z0:-240,x1:40,z1:-190,nom:"Manoir de Corvain"}],c.abris=[{x0:-4.5,z0:-241,x1:4.5,z1:-236.7}],c.depart={x:2,z:8.2,a:0},c.fin={x:0,z:-235.5};for(let R of e.g.values()){let I=new at(e.geometrie(R,Qi(R.m)),Dn(R.m));I.castShadow=!/^(vitre|@ens|@papier|neon|lampe|ampoule)/.test(R.m),I.receiveShadow=!0,I.matrixAutoUpdate=!1,/^(asphalte|paves|pavesM|herbe|terre|gravier|dalle)$/.test(R.m)&&(I.castShadow=!1),i.add(I)}return c.stats=t.fin(i),c;function S(R,I,O,L,B,q,$=0){e.boite(q,R,0,I,O,B,L,"hnseo"),$&&e.boite("pierreL",R-.08,B,I,O+.08,B+.14,L,"hbnseo"),n.boite(R,I,O,L,B)}function x(R,I,O,L,B,q){let $=[],se=(I-R)/2;for(let re of[-1,1]){let Se=new kt,pe=new ni;for(let me=0;me<17;me++){let ft=(me+.5)/17*se;pe.cyl("ferN",ft,L*.5+.06,0,.014,.014,L-.2+Math.sin(me/17*xe/2)*.5,6).tour("ferN",ft,L+Math.sin(me/17*xe/2)*.25-.05,0,[[.014,0],[.03,.04],[0,.2]],5)}for(let me of[.12,1.1,L-.35])pe.boite("ferN",0,me,-.02,se,me+.06,.02);for(let me=0;me<4;me++)pe.geo("ferN",new _n(se/9,.012,5,18),Ne(se*(me+.5)/4,1.1+se/7,0));pe.boite("ferN",0,0,-.035,.07,L,.035).boite("ferN",se-.06,0,-.03,se,L+.2,.03).boite("ferN",.07,.18,-.008,se-.06,1.05,.008);for(let me of pe.g.values()){let ft=new at(pe.geometrie(me,1),Dn(me.m));ft.castShadow=!0,Se.add(ft)}Se.position.set(re<0?R:I,0,O),Se.scale.x=re<0?1:-1,i.add(Se),$.push(Se)}let G=null;if(q){G=new kt;for(let Se=0;Se<16;Se++){let pe=new at(new _n(.045,.012,6,12),Dn("acier")),me=Se/16*2*xe;pe.position.set((R+I)/2+Math.cos(me)*.2,1.25+Math.sin(me)*.16,O+.06+Math.sin(me*2)*.03),pe.rotation.set(Se%2*1.57,0,me+1.57),pe.scale.y=1.4,pe.castShadow=!0,G.add(pe)}let re=new at(new mi(.11,.12,.045),Dn("laiton"));re.position.set((R+I)/2,1.04,O+.09),G.add(re),i.add(G)}let te=n.boite(R,O-.15,I,O+.15,L,0,{mince:1});return{G:$,col:te,ouv:0,but:0,chaine:G,x:(R+I)/2,z:O}}function y(){Ft(e,t,null,7.5,-31,19,-20,{o:{rdc:["vitrine","ouvert","vitrine"],nom:"\xC9PICERIE MARTHE",fond:"#2c3a1e",encre:"#e8dcb0",bois:"vertF",store:"toile"}},{...M,graine:14,mat:"enduit",teinte:[1,.93,.8],etages:2,volets:1,lucarnes:"o",creux:1});let B=.2;e.boite("!damier",7.5,0,-31+B,19-B,.15,-20-B,"h"),n.plaque(7.5,-31,19,-20,.15),e.boite("!blanc",7.5+.27,3.3,-31+B,19-B,3.4,-20-B,"b"),e.teinte=[.9,.8,.62];for(let[se,G,te,re,Se]of[[7.5+.26,-20-B,19-B,-20,"n"],[7.5+.26,-31,19-B,-31+B,"s"],[19-B,-31+B,19,-20-B,"o"]])e.boite("!enduit",se,.15,G,te,3.3,re,Se);let q=-51/2;e.boite("!enduit",7.5+.27,2.75,-31+B,7.5+.3,3.3,-20-B,"e").boite("!enduit",7.5+.27,.15,-31+B,7.5+.3,.5,q-.8,"e").boite("!enduit",7.5+.27,.15,q+.8,7.5+.3,.5,-20-B,"e").boite("!enduit",7.5+.27,.15,q-1.25,7.5+.3,3.3,q-.8,"e").boite("!enduit",7.5+.27,.15,q+.8,7.5+.3,3.3,q+1.25,"e"),e.teinte=[1,1,1],n.boite(7.5,-31,7.5+.3,q-.78),n.boite(7.5,q+.78,7.5+.3,-20),n.boite(7.5,-31-.1,19,-31+B),n.boite(7.5,-20-B,19,-20+.1),n.boite(19-B,-31,19+.1,-20);let $=(se,G,te,re)=>{let Se=e.M;e.M=Ne(se,.15,G,re);for(let me of[-te/2,te/2-.04])e.boite("!ferN",me,0,-.24,me+.04,1.9,.24);for(let me=0;me<4;me++){e.boite("!table",-te/2,.12+me*.52,-.24,te/2,.16+me*.52,.24);for(let ft=-te/2+.12;ft<te/2-.1;ft+=.15+r()*.1){if(r()<.42)continue;let He=["!rouge","!jaune","!bleu","!vertF","!creme","!acier","!caisse"][r()*7|0],Ye=.14+r()*.18;r()<.5?e.cyl(He,ft,.16+me*.52+Ye/2,(r()-.5)*.24,.045,.045,Ye,10):e.bloc_(He,ft,.16+me*.52+Ye/2,(r()-.5)*.2,.11,Ye,.09,r()*.6)}}e.M=Se;let pe=Math.abs(Math.cos(re))>.5;n.boite(se-(pe?te/2:.26),G-(pe?.26:te/2),se+(pe?te/2:.26),G+(pe?.26:te/2),2)};$(13.4,-30.5,7.4,0),$(12.2,-28.1,4.2,0),$(12.2,-25.6,4.2,0),$(18.45,-28.4,3.4,xe/2),e.boite("!noyer",10.8,.15,-22.4,16.4,.98,-21.7).boite("!table",10.7,.98,-22.5,16.5,1.03,-21.6).boite("!ferN",14,1.03,-22.2,14.5,1.33,-21.85).boite("!noir",14.05,1.33,-22,14.45,1.5,-21.9),n.boite(10.7,-22.5,16.5,-21.6,1.1),e.boite("!noyer",16.9,.15,-27.9,17.5,.98,-27.2),n.boite(16.9,-27.9,17.5,-27.2,1),t.pose("carton",Ne(9.2,.15,-29.6,.3)),t.pose("carton",Ne(9.4,.55,-29.5,.7)),t.pose("caisse",Ne(17.9,.15,-24,.2)),n.rond(17.9,-24,.5,1),e.cyl("ferN",13,3,-25.4,.01,.01,.6,5).tour("ferN",13,2.55,-25.4,[[.26,0],[.1,.14],[.02,.2]],14).boule("ampoule",13,2.58,-25.4,.06),d(13,2.45,-25.4,"#ffbe7a",11,9,{f:"clign",ded:1}),c.zoneB=1}function D(){Ft(e,t,null,-62,-98,-48,-84,{e:{rdc:["rideau","grandO"]}},{...M,graine:31,mat:"brique2",etages:1,he:2.4,h0:3.9,toit:"pignon",faite:"x",matT:"tole",fen:"B",creux:1,pierre:"beton",chaines:0});let B=.25,q=3.85;e.boite("!betonSol",-62+B,0,-98+B,-48,.03,-84-B,"h"),e.boite("!tole",-62+B,q,-98+B,-48-.27,q+.1,-84-B,"b"),e.boite("!parpaing".replace("parpaing","beton"),-62,0,-98,-48-.27,q,-98+B,"s").boite("!beton",-62,0,-84-B,-48-.27,q,-84,"n").boite("!beton",-62,0,-98,-62+B,q,-84,"e");let $=-94.5;e.boite("!beton",-48-.3,0,-92.45,-48-.27,q,-84-B,"o").boite("!beton",-48-.3,0,-98+B,-48-.27,q,-96.55,"o").boite("!beton",-48-.3,3,-96.55,-48-.27,q,-92.45,"o"),n.boite(-62,-98-.1,-48,-98+B),n.boite(-62,-84-B,-48,-84+.1),n.boite(-62-.1,-98,-62+B,-84),n.boite(-48-.3,-92.5,-48,-84),n.boite(-48-.3,-98,-48,-96.5);{let G=ia("GARAGE LEMOINE","#23272b","#e7a13a",.5);e.quad(G,T(-48+.12,3.25,-87.6),T(-48+.12,3.25,-94.6),T(-48+.12,3.85,-94.6),T(-48+.12,3.85,-87.6),[[0,0],[1,0],[1,1],[0,1]])}let se=p("citadine",-55.6,-88.2,0,{coul:"#35506b",sale:.5,y:0});e.boite("!table",-60.9,.78,-94.6,-60+.4,.86,-87.6).boite("!noir",-60.9,0,-94.5,-60.7,.78,-94.3).boite("!noir",-60.9,0,-87.9,-60.7,.78,-87.7).boite("!noir",-59.8,0,-94.5,-59.65,.78,-94.35).boite("!noir",-59.8,0,-87.9,-59.65,.78,-87.75),n.boite(-61,-94.7,-59.6,-87.5,1),e.boite("!acier",-60.6,.86,-89.6,-60.1,1.05,-89.3).boite("!rouge",-60.7,.86,-93.9,-60.1,1.12,-93.2);for(let G=0;G<9;G++)e.bloc_("!acier",-62+B+.03,1.6+r()*.5,-94+G*.7,.03,.3+r()*.2,.05,0,(r()-.5)*.3);e.boite("!planches",-62+B,1.3,-94.6,-62+B+.02,2.3,-87.6),e.boite("!rouge",-59.4,.03,-97.4,-58.2,.95,-96.6).boite("!acier",-59.2,.3,-96.6,-58.4,.33,-96.55).boite("!acier",-59.2,.55,-96.6,-58.4,.58,-96.55),n.boite(-59.4,-97.7,-58.2,-96.6,1);for(let[G,te]of[[-50.6,-97.2],[-50,-97.3],[-51.2,-97.3]])t.pose("baril",Ne(G,.03,te)),n.rond(G,te,.32,1);for(let G=0;G<4;G++)e.geo("!caoutchouc",new _n(.25,.11,10,22),Ne(-52.6,.14+G*.21,-97,0,xe/2));n.rond(-52.6,-97,.38,1);for(let G of[-94.5,-88])e.boite("!blanc",-55.6,3.62,G-.08,-53.8,3.68,G+.08).boite("neonB",-55.5,3.58,G-.03,-53.9,3.62,G+.03);d(-54.7,3.4,-94.5,"#9fd0ff",15,11,{f:"neon",ded:1}),d(-54.7,3.4,-88.4,"#9fd0ff",9,9,{f:0,ded:1}),m(-53,-93,1.8,.035),m(-49.5,-95,1.5,.035)}function P(R,I){e.tour("pierreL",R,0,I,[[3.1,0],[3.1,.12],[2.85,.14],[2.85,.55],[3,.6],[3,.7],[2.55,.7],[2.55,.25],[0,.25]],32,4);let O=new at(new _s(2.56,32).rotateX(-xe/2),new Wt({color:"#05090a",roughness:.04,metalness:.2,envMapIntensity:2}));O.position.set(R,.52,I),O.receiveShadow=!0,i.add(O),e.tour("pierreL",R,.25,I,[[.75,0],[.6,.2],[.5,1],[.62,1.15],[.3,1.2]],14).tour("pierreL",R,1.4,I,[[.3,0],[1.25,.25],[1.32,.33],[1.2,.32],[.4,.1]],24),N(R,1.55,I,1.15),n.rond(R,I,3.1,1.2)}function N(R,I,O,L){let B=e.M;e.M=Ne(R,I,O,0,0,0,L),e.boite("tombe",-.28,0,-.28,.28,.25,.28).tour("tombe",0,.25,0,[[.3,0],[.27,.2],[.2,.7],[.15,.95],[.2,1.15],[.21,1.32],[.09,1.45],[.07,1.52]],16).boule("tombe",0,1.64,.03,.105,.135,.12);for(let q of[-1,1]){e.tube("tombe",T(q*.19,1.36,0),T(q*.22,1.12,.2),.055,8,.045).tube("tombe",T(q*.22,1.12,.2),T(q*.03,1.28,.32),.045,8,.03);for(let $=0;$<7;$++)e.bloc_("tombe",q*(.18+$*.085),1.28+.26*Math.sin($*.36)-$*.075,-.17-$*.012,.11,.74-$*.04,.035,q*-.3,0,q*(-.28+$*.05))}e.M=B}function V(R,I,O,L=0){let B=e.M;e.M=Ne(R,0,I,O);let q=.14;for(let[G,te]of[[-.45,-.45],[.4,-.45],[-.45,.4],[.4,.4]])e.boite("rouge",G,0,te,G+.05,2.4,te+.05);e.boite("rouge",-.48,2.25,-.48,.48,2.55,.48).boite("rouge",-.5,2.55,-.5,.5,2.6,.5).boite("beton",-.48,0,-.48,.48,.05,.48),e.boite("ferN",-.18,1,-.42,.18,1.65,-.28).boite("noir",-.13,1.3,-.28,-.05,1.6,-.22).boite("acier",0,1.25,-.285,.13,1.45,-.27),e.boite("lampe",-.25,2.2,-.2,.25,2.24,.2);for(let G of[-1,1])e.boite("rouge",G*.44-.012,1.1,-.4,G*.44+.012,1.14,.4).boite("rouge",G*.44-.012,.55,-.4,G*.44+.012,.59,.4),e.quad("verre",T(G*.44,.1,-.4),T(G*.44,.1,.4),T(G*.44,2.25,.4),T(G*.44,2.25,-.4));e.quad("verre",T(-.4,.1,-.44),T(.4,.1,-.44),T(.4,2.25,-.44),T(-.4,2.25,-.44)),e.quad(ia("T\xC9L\xC9PHONE","#7c1c17","#ffe9c0",.9,512,96),T(-.44,2.29,.485),T(.44,2.29,.485),T(.44,2.5,.485),T(-.44,2.5,.485),[[0,0],[1,0],[1,1],[0,1]]),e.M=B,n.boite(R-.5,I-.5,R+.5,I+.5,2.6);let $=Math.cos(O),se=Math.sin(O);d(R+se*.2,2.05,I+$*.2,"#ffd9a0",11,7,{f:0,prio:1.5})}function k(){let B=Oc(-43,-112,0,1),q=e.M,$=12,se=(re,Se,pe,me,ft,He)=>{let Ye=new Yi,rt=pe/2;Ye.moveTo(-rt,0),Ye.lineTo(rt,0),Ye.lineTo(rt,me-pe*.9),Ye.quadraticCurveTo(rt,me-pe*.25,0,me),Ye.quadraticCurveTo(-rt,me-pe*.25,-rt,me-pe*.9);let le=new bs(Ye,{depth:He,bevelEnabled:!1,curveSegments:8});e.geo(ft,le,Ne(re,Se,0),.6)};e.boite("pierre",-43,0,-142,-23,$,-112,"neo").boite("pierre",-43,0,-112-.5,-23,$,-112),e.quad("ardoise",T(-23+.3,$,-112),T(-23+.3,$,-142),T(-33,$+8,-142),T(-33,$+8,-112)).quad("ardoise",T(-43-.3,$,-142),T(-43-.3,$,-112),T(-33,$+8,-112),T(-33,$+8,-142)).quad("pierre",T(-43,$,-112),T(-23,$,-112),T(-33,$+8,-112),T(-33,$+8,-112)),n.boite(-43,-142,-23,-112,$);let G=-33,te=3.4;e.boite("pierre",G-te,0,-117,G+te,21,-112+1.6,"hnseo");for(let re of[-1,1])e.boite("pierreL",G+re*te-.45,0,-112+1.2,G+re*te+.45,15,-112+2.2).boite("pierreL",G+re*te-.35,15,-112+1.3,G+re*te+.35,20,-110);n.boite(G-te-.4,-117,G+te+.4,-112+2.2,20);for(let re of[7.2,13.4,20.7])e.boite("pierreL",G-te-.2,re,-112-5.2,G+te+.2,re+.35,-112+1.85);e.tour("ardoise",G,21,-112-1.7,[[4.6,0],[3.1,2.2],[1.6,8],[.12,15],[0,15.2]],4,6),e.boite("ferN",G-.05,36,-112-1.75,G+.05,38.4,-112-1.65).boite("ferN",G-.6,37.3,-112-1.75,G+.6,37.4,-112-1.65),e.M=Ne(G,0,-112+1.6),se(0,0,3.6,5.4,"pierreL",.25),se(0,0,2.9,4.8,"pierre",.32),se(0,0,2.3,4.2,"bois",.36),e.boite("ferN",-.02,0,.36,.02,3.6,.38);for(let re of[-1,1])for(let Se of[.8,2,3])e.boite("ferN",re*.1,Se,.36,re*1,Se+.07,.385);for(let re=0;re<3;re++)e.boite("dalle",-2.6-re*.35,0,.3,2.6+re*.35,.45-re*.15,.9+re*.35);e.tour("pierreL",0,0,0,[[0,0],[0,0]],4),e.geo("pierreL",new _n(1.55,.2,8,32),Ne(0,10.3,.1)),e.geo("vitre",new _s(1.5,32),Ne(0,10.3,.06));for(let re=0;re<8;re++){let Se=re*xe/4;e.tube("pierreL",T(0,10.3,.12),T(Math.cos(Se)*1.5,10.3+Math.sin(Se)*1.5,.12),.07,5)}e.geo("pierreL",new _n(.5,.1,6,20),Ne(0,10.3,.14)),se(0,15,1.9,4.2,"noir",.05);for(let re=0;re<6;re++)e.bloc_("bois",0,15.5+re*.5,.1,1.7,.05,.3,0,.6);e.M=Ne(-43+3.5,0,-112),se(0,3,1.7,5.6,"pierreL",.1),se(0,3.1,1.3,5.1,"vitre",.14),e.M=Ne(-23-3.5,0,-112),se(0,3,1.7,5.6,"pierreL",.1),se(0,3.1,1.3,5.1,"vitre",.14),e.M=q,n.boite(G-3.3,-112+1.5,G+3.3,-112+2.6,.6)}function Y(){u("terre",-9,-145.4,-5.3,-143,.012),u("gravier",-38,-145.5,-6,-143,.01),u("gravier",-25.5,-172,-23.3,-128,.008),S(-46.3,-178,-45.8,-126,2.6,"moellon",1),S(-46,-178.4,-5.5,-178,2.6,"moellon",1),S(-46,-126,-5.5,-125.6,2.6,"moellon",1);let R=tn(77);for(let se=-43;se<-7;se+=3.4)for(let G=-174;G<-128;G+=4.1){if(Math.abs(G+144.2)<2.6||Math.abs(se+24.4)<2||se<-33&&Math.abs(G+144)<7||R()<.12)continue;let te=1+(R()*5|0),re=se+(R()-.5)*.8,Se=G+(R()-.5)*.8;t.pose("tombe"+te,Ne(re,-.02,Se,(R()-.5)*.25+(R()<.5?0:xe),(R()-.5)*.14,(R()-.5)*.14)),n.rond(re,Se,.42,1.1)}v(240,"touffe",-45,-177,-6,-127),v(46,"feuilles",-45,-177,-6,-127,.02);for(let[se,G]of[[-14,-133],[-37,-131],[-41,-165],[-12,-168],[-29,-172]])t.pose("arbre"+(R()*4|0),Ne(se,0,G,R()*6,0,0,1)),n.rond(se,G,.4,6);for(let[se,G]of[[-27.5,-148.5],[-22,-143.5],[-17,-149.6],[-12,-143.2]])t.pose("gravat",Ne(se,-.08,G,R()*6,0,0,.7));N(-24.4,1,-140.4,1.2),e.boite("pierreL",-25.2,0,-141.2,-23.6,1,-139.6),n.boite(-25.2,-141.2,-23.6,-139.6,2.5);let I=-43,O=-34,L=-148,B=-140.5,q=4.6,$=-144.25;e.boite("pierre",I,0,L,O,q,L+.5,"hnseo").boite("pierre",I,0,B-.5,O,q,B,"hnseo").boite("pierre",I,0,L,I+.5,q,B,"hnseo").boite("pierre",O-.5,0,L,O,q,$-1,"hnseo").boite("pierre",O-.5,0,$+1,O,q,B,"hnseo").boite("pierre",O-.5,2.9,$-1,O,q,$+1,"bnseo");for(let[se,G]of[[O,1],[I,-1]]){let te=T(se,q,G>0?B:L),re=T(se,q,G>0?L:B),Se=T(se,q+4.2,$);e.quad("pierre",te,re,Se,Se).quad("!pierre",T(se-G*.06,q,re.z),T(se-G*.06,q,te.z),T(se-G*.06,q+4.2,$),T(se-G*.06,q+4.2,$))}e.quad("ardoise",T(I-.2,q-.15,B+.3),T(O+.2,q-.15,B+.3),T(O+.2,q+4.3,$),T(I-.2,q+4.3,$)).quad("ardoise",T(O+.2,q-.15,L-.3),T(I-.2,q-.15,L-.3),T(I-.2,q+4.3,$),T(O+.2,q+4.3,$)).quad("!bois",T(O,q,B),T(I,q,B),T(I,q+4.2,$),T(O,q+4.2,$)).quad("!bois",T(I,q,L),T(O,q,L),T(O,q+4.2,$),T(I,q+4.2,$)),u("!dalle",I,L,O,B,.03),e.boite("pierreL",O-.1,0,$-1.25,O+.18,3.1,$-1).boite("pierreL",O-.1,0,$+1,O+.18,3.1,$+1.25).boite("pierreL",O-.1,2.9,$-1.25,O+.18,3.2,$+1.25).boite("ferN",O-.1,q+4.2,$-.04,O-.02,q+5.5,$+.04).boite("ferN",O-.1,q+4.9,$-.35,O-.02,q+4.98,$+.35),n.boite(I,L,O,L+.5),n.boite(I,B-.5,O,B),n.boite(I,L,I+.5,B),n.boite(O-.5,L,O,$-1),n.boite(O-.5,$+1,O,B),e.boite("!pierreL",-40.4,0,$-1.5,-39.1,.95,$+1.5).boite("!pierreL",-40.55,.95,$-1.65,-38.95,1.05,$+1.65),n.boite(-40.5,$-1.6,-39,$+1.6,1.1);for(let se of[-1.25,-1.05,1.1,1.3]){let G=.15+r()*.2;e.cyl("!creme",-39.9+r()*.2,1.05+G/2,$+se,.035,.035,G,10).boule("braise",-39.85,1.07+G+.03,$+se,.014,.03,.014,8,6)}for(let se=0;se<2;se++)for(let G of[-1,1]){let te=-37.6+se*1.5,re=$+G*2.1;e.boite("!bois",te,.03,re-1,te+.4,.5,re+1).boite("!bois",te+.4,.03,re-1,te+.46,.98,re+1),n.boite(te,re-1,te+.46,re+1,1)}d(-39.5,1.75,$,"#ffa04a",14,9,{f:"bougie",ded:1,prio:1.6}),m(-36.3,-144,1.6,.035)}function Z(){u("herbe",-40,-262,40,-190,-.005),u("gravier",-4,-214,4,-190,.006),u("gravier",-4,-238,4,-230,.006);{let L=new Fo(4.2,9.6,40,1);L.rotateX(-xe/2),e.geo("gravier",L,Ne(0,.008,-222),20)}P(0,-222);let R=(L,B,q,$)=>{for(let te=0;te<2;te++)e.boite("herbe",L,0,B,q,1.05,$,"hnseo");n.boite(L,B,q,$,1.1);let se=Math.max(q-L,$-B),G=q-L>$-B;for(let te=0;te<se*2.2;te++){let re=r()*se;t.pose("lierre",Ne(G?L+re:r()<.5?L:q,.3+r()*.75,G?r()<.5?B:$:B+re,G?r()*.6:xe/2+r()*.6,r()*.5,r()*6,.55))}};for(let L of[-1,1]){let B=(q,$,se,G)=>L>0?R(q,$,se,G):R(-se,$,-q,G);B(5,-212,6,-193),B(6,-212,16,-211),B(11,-230,12,-216),B(20,-232,21,-196)}for(let[L,B]of[[-26,-200],[27,-203],[-29,-224],[30,-228],[-33,-212],[34,-215],[25,-193],[-22,-193]])t.pose("arbre"+(r()*4|0),Ne(L,0,B,r()*6,0,0,1.25)),n.rond(L,B,.5,6);v(260,"touffe",-38,-236,-6,-192),v(260,"touffe",6,-236,38,-192),v(34,"feuilles",-12,-236,12,-192,.012),f(-7.5,-213.6,{i:40}),f(7.5,-213.6,{i:40,f:"clign"}),f(-8,-233.5,{i:40}),f(8,-233.5,{i:40}),m(1.5,-211,2.4,.02),m(-2,-232,2.4,.02);let I={graine:91,mat:"pierre",etages:2,h0:5,he:4.3,fen:"C",encad:1,chaines:1,allume:.22,cadre:"fenN",lucarnes:"s",pierre:"pierreL"};Ft(e,t,n,-12,-254,12,-240,{s:{rdc:["fen","fen","vide","fen","fen"]}},I);for(let L of[-1,1]){Ft(e,t,n,L>0?12:-24,-254,L>0?24:-12,-242,{s:{rdc:["fen"]}},{...I,graine:92+L,etages:1,allume:.12});let B=L>0?24:-31,q=L>0?31:-24;Ft(e,t,n,B,-252,q,-238.5,{s:{rdc:["fen"]}},{...I,graine:95+L,etages:2,toit:"plat",allume:.3});let $=5+8.6;e.tour("ardoise",(B+q)/2,$+.3,-245.2,[[6.6,0],[4.6,3.2],[2.2,8],[.15,13],[0,13.2]],4,6),e.tube("ferN",T((B+q)/2,$+13,-245.2),T((B+q)/2,$+16,-245.2),.05,6)}let O=5+8.6;e.boite("pierre",-4.2,O,-240.6,4.2,O+3.2,-239.6,"hnseo").quad("pierreL",T(-4.6,O+3.2,-239.5),T(4.6,O+3.2,-239.5),T(0,O+6.4,-239.5),T(0,O+6.4,-239.5)).quad("ardoise",T(4.9,O+3,-239.3),T(4.9,O+3,-244),T(0,O+6.6,-244),T(0,O+6.6,-239.3)).quad("ardoise",T(-4.9,O+3,-244),T(-4.9,O+3,-239.3),T(0,O+6.6,-239.3),T(0,O+6.6,-244)),e.geo("pierreL",new _n(1.05,.16,8,28),Ne(0,O+1.7,-239.55)).geo("@lum3",new _s(1,28),Ne(0,O+1.7,-239.53));for(let L=0;L<5;L++)e.boite("dalle",-4.2-L*.36,0,-240,4.2+L*.36,.8-L*.16,-236.9+L*.36),n.plaque(-4.2-L*.36,-240,4.2+L*.36,-236.9+L*.36,.8-L*.16);for(let L of[-3.5,-1.9,1.9,3.5])e.boite("pierreL",L-.34,.8,-237.75,L+.34,1.05,-237.05).tour("pierreL",L,1.05,-237.4,[[.3,0],[.31,.08],[.25,.14],[.24,1.5],[.2,3.5],[.28,3.6],[.32,3.75]],18).boite("pierreL",L-.36,4.8,-237.78,L+.36,4.98,-237.02),n.rond(L,-237.4,.33,5);e.boite("pierreL",-4.4,4.98,-240,4.4,5.5,-236.8).boite("pierreL",-4.6,5.5,-240,4.6,5.68,-236.6);for(let L=0;L<5;L++){let B=-3.9+L*1.95;t.pose("grilleC",Ne(B,5.68,-236.8,0,0,0,.96,.95,1))}for(let L of[-1,1])e.boite("ferN",L*2.55-.16,3.1,-237.4+.1,L*2.55+.16,3.16,-237+.1).tour("lampe",L*2.55,2.75,-237.1,[[0,0],[.08,.02],[.11,.3],[0,.34]],8);d(0,3.5,-238,"#ffb46a",26,13,{f:"bougie",prio:2}),e.boite("pierreL",-1.75,.8,-240,-1.3,4.3,-239.75).boite("pierreL",1.3,.8,-240,1.75,4.3,-239.75).boite("pierreL",-1.85,4.3,-240,1.85,4.7,-239.7),e.boite("!noir",-1.3,.8,-240.01,1.3,4.3,-239.99),c.portes.entree={G:[],ouv:0,but:0};for(let L of[-1,1]){let B=new kt,q=new ni;q.boite("noyer",0,0,-.05,1.29,3.5,.05);for(let[$,se]of[[.2,1.1],[1.25,2.2],[2.35,3.3]])q.boite("bois",.15,$,.05,1.14,se,.075).boite("noyer",.24,$+.09,.075,1.05,se-.09,.095);q.geo("laiton",new _n(.09,.016,8,18),Ne(1.08,1.7,.11)).boule("laiton",1.12,1.15,.1,.045);for(let $ of q.g.values()){let se=new at(q.geometrie($,Qi($.m)),Dn($.m));se.castShadow=se.receiveShadow=!0,B.add(se)}B.position.set(L*-1.3,.8,-239.86),B.scale.x=L,i.add(B),c.portes.entree.G.push(B)}for(let L=0;L<24;L++)t.pose("lierre",Ne(-22+r()*9,.8+r()*7,-241.92,0,0,r()*6));for(let L=0;L<18;L++)t.pose("lierre",Ne(5+r()*6.5,.8+r()*8,-239.9,0,0,r()*6));n.boite(-40,-256,40,-254),n.boite(-40,-243,-31,-242),n.boite(31,-243,40,-242),S(-40,-243,-31,-242.4,4,"moellon",1),S(31,-243,40,-242.4,4,"moellon",1)}}var nf;function _m(){if(nf)return nf;let[i,e]=Nn(256),t=tn(6);e.clearRect(0,0,256,256);for(let s=0;s<60;s++){let r=t()*6.28,o=Math.pow(t(),1.5)*92,a=30*(1-o/125)*(.4+t());e.fillStyle=`rgba(${44+t()*26},${4+t()*5},${3+t()*4},.85)`,e.beginPath(),e.arc(128+Math.cos(r)*o,128+Math.sin(r)*o,a,0,7),e.fill()}let n=new cn(i);return n.colorSpace=Ut,nf=new Wt({map:n,transparent:!0,depthWrite:!1,roughness:.16,metalness:0,envMapIntensity:1.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,color:"#c8c8c8"})}var ym=_m;var Ue,Fs,Vc,Us,kc,ra,sf={x:0,y:1.6,z:0},Hc={},Gc={},Vr={sons:.9,musique:.6},nb=["pistolet","pompe","pas_pierre","pas_sable"];for(let i of nb)fetch(`sons/${i}.mp3`).then(e=>e.arrayBuffer()).then(e=>{Gc[i]=e,wm()}).catch(()=>{});var wm=()=>{if(Ue)for(let i in Gc){let e=Gc[i];delete Gc[i],Ue.decodeAudioData(e,t=>Hc[i]=t,()=>{})}};function Wc(){if(!Ue){Ue=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});let i=Ue.createDynamicsCompressor();i.threshold.value=-15,i.ratio.value=5,i.connect(Ue.destination),Fs=Ue.createGain(),Fs.connect(i),Vc=Ue.createGain(),Vc.connect(i),Us=Ue.createGain(),Us.connect(i),ra=Ue.createBuffer(1,Ue.sampleRate*3,Ue.sampleRate);let e=ra.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let t=Ue.createBuffer(2,Ue.sampleRate*2.4,Ue.sampleRate);for(let o=0;o<2;o++){let a=t.getChannelData(o);for(let l=0;l<a.length;l++)a[l]=(Math.random()*2-1)*Math.pow(1-l/a.length,3.2)}kc=Ue.createConvolver(),kc.buffer=t;let n=Ue.createGain();n.gain.value=.32,kc.connect(n),n.connect(Fs);let s=Ue.createGain();s.gain.value=.5;let r=Ue.createConvolver();r.buffer=t,r.connect(s),s.connect(Us),Us.rv=r,rf(),wm(),sb()}Ue.state!=="running"&&Ue.resume().catch(()=>{})}var rf=()=>{Ue&&(Fs.gain.value=Vr.sons,Vc.gain.value=Vr.sons*.8,Us.gain.value=Vr.musique)};function Am(i,e){if(sf=i,!Ue)return;let t=Ue.listener;if(t.positionX){let n=Ue.currentTime;t.positionX.setTargetAtTime(i.x,n,.03),t.positionY.setTargetAtTime(i.y,n,.03),t.positionZ.setTargetAtTime(i.z,n,.03),t.forwardX.value=e.x,t.forwardY.value=e.y,t.forwardZ.value=e.z,t.upY.value=1}}var Os=()=>Ue&&Ue.state==="running";function qc(i,e,t=4,n=.35){let s=Ue.createGain();s.gain.value=e;let r=s;if(i){let o=Ue.createPanner();o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=t,o.rolloffFactor=1.3,o.positionX&&(o.positionX.value=i.x,o.positionY.value=i.y??1,o.positionZ.value=i.z),s.connect(o),r=o}if(r.connect(Fs),n){let o=Ue.createGain();o.gain.value=n,r.connect(o),o.connect(kc)}return s}function lt(i,e,t,n,s={}){if(!Os())return;let r=Ue.createBufferSource(),o=Ue.createBiquadFilter(),a=qc(i,0,s.ref,s.rev),l=Ue.currentTime+(s.dl||0);r.buffer=ra,r.loop=!0,o.type=s.t||"bandpass",o.frequency.setValueAtTime(n,l),s.f2&&o.frequency.exponentialRampToValueAtTime(s.f2,l+e),o.Q.value=s.q||1,a.gain.setValueAtTime(0,Ue.currentTime),a.gain.setValueAtTime(s.at?1e-4:t,l),s.at&&a.gain.exponentialRampToValueAtTime(t,l+s.at),a.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(o),o.connect(a),r.start(l,Math.random()*2),r.stop(l+e+.05)}function Bt(i,e,t,n,s={}){if(!Os())return;let r=Ue.createOscillator(),o=qc(i,0,s.ref,s.rev),a=Ue.currentTime+(s.dl||0);r.type=s.t||"sine",r.frequency.setValueAtTime(e,a),s.f2&&r.frequency.exponentialRampToValueAtTime(s.f2,a+t),o.gain.setValueAtTime(0,Ue.currentTime),o.gain.setValueAtTime(s.at?1e-4:n,a),s.at&&o.gain.exponentialRampToValueAtTime(n,a+s.at),o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o),r.start(a),r.stop(a+t+.05)}function Em(i,e,t,n=1,s=0,r,o){if(!Os()||!Hc[i])return;let a=Ue.createBufferSource();a.buffer=Hc[i],a.playbackRate.value=n,a.connect(qc(e,t,5,o)),a.start(0,s,r)}var Cm=i=>{Em(i,null,i==="pompe"?1:.75,ce(.96,1.04),0,void 0,.9),lt(null,.5,.25,500,{t:"lowpass",f2:80,rev:1})},Xc=()=>lt(null,.03,.35,3300,{q:4,rev:0}),Wn=(i=0)=>{lt(null,.03,.4,[2600,1700,3200][i],{q:3,rev:.1}),lt(null,.05,.2,700,{dl:.015,rev:0})},of=()=>{lt(null,.07,.5,1500,{q:2}),lt(null,.08,.5,1100,{q:2,dl:.16})};function Yc(i,e,t,n=1){let s=t?"pas_sable":"pas_pierre";Hc[s]&&Em(s,e?null:i,(e?.3:.5)*n,ce(.85,1.1)*(e?1:.78),0,.42,.15),lt(e?null:i,.12,.05*n,3800,{t:"highpass",rev:0})}var Rm=i=>lt(i,.55,.16,900,{at:.15,q:.8,rev:.2});function Bi(i,e=0,t=1){if(!Os()||Math.hypot(i.x-sf.x,i.z-sf.z)>34)return;let n=Ue.currentTime,s=[ce(1.3,2.4),ce(.9,1.4),.6,1.5][e],r=[ce(62,84),ce(90,125),ce(110,150),80][e]*t,o=Ue.createOscillator(),a=Ue.createOscillator(),l=Ue.createOscillator(),c=Ue.createGain(),u=Ue.createBufferSource(),h=Ue.createGain(),f=qc(i,0,4,.5),d=Ue.createGain(),p=Ue.createOscillator(),v=Ue.createGain();o.type=a.type="sawtooth";for(let g of[o,a])g.frequency.setValueAtTime(r*(g===a?1.012:1),n),g.frequency.linearRampToValueAtTime(r*ce(1.1,1.5),n+s*.4),g.frequency.linearRampToValueAtTime(r*.7,n+s),c.connect(g.frequency),g.connect(d);l.frequency.value=ce(5,9),c.gain.value=r*.07,l.connect(c),p.type="square",p.frequency.value=ce(22,34),v.gain.value=.45,p.connect(v),v.connect(d.gain),d.gain.value=.55,u.buffer=ra,u.loop=!0,h.gain.value=.5,u.connect(h);for(let[g,_,M,b]of[[520,6,1,380],[980,8,.6,1150],[2300,7,.22,2e3]]){let A=Ue.createBiquadFilter(),S=Ue.createGain();A.type="bandpass",A.Q.value=_,A.frequency.setValueAtTime(g*ce(.9,1.1),n),A.frequency.linearRampToValueAtTime(b,n+s),S.gain.value=M*2.2,d.connect(A),h.connect(A),A.connect(S),S.connect(f)}let m=[.42,.7,.8,.5][e];f.gain.setValueAtTime(1e-4,n),f.gain.exponentialRampToValueAtTime(m,n+s*.22),f.gain.setValueAtTime(m,n+s*.6),f.gain.exponentialRampToValueAtTime(1e-4,n+s);for(let g of[o,a,l,p,u])g.start(n),g.stop(n+s+.05)}var Im=i=>{lt(i,.13,.8,700,{t:"lowpass",f2:200,rev:.2}),lt(i,.06,.35,2400,{q:1.5})},Pm=i=>{lt(i,.3,1.3,1100,{t:"lowpass",f2:160}),lt(i,.12,.7,3e3,{q:.8}),Bt(i,130,.15,.6,{f2:50})},Lm=i=>{lt(i,.07,.5,2500,{q:1}),lt(i,.2,.15,5e3,{t:"highpass",dl:.02})},Zc=i=>{lt(i,.2,.6,240,{t:"lowpass"}),Bt(i,75,.16,.5,{f2:40})},$c=()=>{lt(null,.35,.8,900,{f2:300}),lt(null,.12,.6,2200,{q:2,dl:.1}),Bt(null,180,.4,.25,{t:"sawtooth",f2:120,rev:.3})},af=()=>lt(null,.25,.45,600,{f2:1600,at:.06}),Jc=()=>{Bt(null,520,.12,.12,{t:"triangle"}),Bt(null,780,.22,.1,{t:"triangle",dl:.09}),lt(null,.08,.15,2600,{q:2})},Nm=()=>{lt(null,.7,.3,4200,{at:.05,t:"highpass",rev:0}),Bt(null,440,.5,.07,{f2:660,dl:.5})},Kc=i=>{i&&Bt(null,150,.35,.25,{f2:70}),lt(null,.04,i?.3:.13,i?900:1800,{q:2,rev:.5})},Dm=()=>lt(null,.22,.25,3400,{at:.06,q:.6,rev:.1}),Um=()=>[392,494,587,784].forEach((i,e)=>Bt(null,i,1.2,.07,{dl:e*.13,rev:1})),Fm=()=>{for(let i=0;i<4;i++)Bt(null,[697,941,770,852][i],.09,.08,{dl:i*.12,t:"square",rev:.1})},lf=i=>{for(let e=0;e<5;e++)Bt(i,300+e*90+ce(0,60),1.8,.035,{t:"sawtooth",f2:210+e*70,at:.5,dl:e*.07});lt(i,1.6,.2,420,{q:3,at:.3})},Om=i=>{Bt(i,1900,.4,.3,{t:"triangle",f2:900}),lt(i,.08,.9,2600,{q:3});for(let e=0;e<7;e++)Bt(i,ce(1800,4200),.12,.09,{t:"triangle",dl:.15+e*ce(.05,.1)})},cf=i=>{Bt(i,95,1.7,.18,{t:"sawtooth",f2:62,at:.5}),lt(i,1.5,.3,320,{q:5,at:.4})},Bm=i=>{Bt(i,60,.8,1,{f2:28,rev:1}),lt(i,.25,1,420,{t:"lowpass",rev:1})},zm=()=>{Bt(null,85,.25,.9,{f2:40}),lt(null,.14,.8,600,{t:"lowpass"}),lt(null,.2,.3,2600,{q:3,dl:.03})},km=()=>{lt(null,.04,.6,2500,{q:4}),lt(null,.35,.2,1500,{at:.1,dl:.05})},Gm=i=>{Bt(i,140,.12,.7,{f2:90}),lt(i,.09,.5,900)},ib=()=>{lt(null,.14,1,5200,{t:"highpass"});for(let i=0;i<26;i++)Bt(null,ce(2200,7200),ce(.05,.25),.1,{dl:ce(0,.8)})};function Vm(){lt(null,.5,2.2,1400,{t:"lowpass",f2:90,rev:1}),Bt(null,70,.9,1.8,{f2:24}),lt(null,.3,1.4,3200,{q:.6,dl:.02});for(let i=0;i<8;i++)Bt(null,ce(180,900),ce(.2,.8),.16,{t:"sawtooth",f2:90,dl:ce(0,.35)});ib(),setTimeout(()=>Bt(null,4200,6,.06,{rev:0}),500)}var Hm=i=>{for(let e of[820,1060,1390])Bt(null,e,i,.09,{t:"sawtooth",f2:e*.8,at:.1,rev:.3});lt(null,i,.7,1900,{q:2,at:.08})},jc=(i=.5)=>{Bt(null,58,.16,i,{f2:38,rev:0}),Bt(null,52,.2,i*.8,{f2:34,dl:.2,rev:0})},Wm=()=>{lt(null,.8,.1,1100,{at:.35,q:.7,rev:0}),lt(null,.9,.08,700,{at:.25,q:.7,dl:.95,rev:0})},oa=()=>{[98,104,139,147,208,220].forEach(i=>Bt(null,i,2.2,.12,{t:"sawtooth",f2:i*1.03,at:.02,rev:1})),lt(null,.5,.5,300,{t:"lowpass"})};function Qc(i=1){lt(null,.25,.9*i,2600,{q:.4,rev:1});for(let e=0;e<6;e++)lt(null,ce(1.2,3.6),ce(.5,1.3)*i,ce(70,190),{t:"lowpass",dl:e*ce(.12,.4),at:.08,rev:1})}var qm=()=>lt(null,.22,.07,ce(1200,3500),{q:1.2,rev:0}),Ds;function eu(i,e=1){if(Os()){if(i&&!Ds){let t=Ue.createGain(),n=Ue.createBiquadFilter(),s=[1,1.5,.5].map(r=>{let o=Ue.createOscillator();return o.type="sawtooth",o.frequency.value=62*r,o.connect(n),o.start(),[o,r]});n.type="lowpass",n.frequency.value=260,n.connect(t),t.gain.value=0,t.connect(Fs),Ds={g:t,f:n,o:s}}if(Ds){let t=Ue.currentTime;Ds.g.gain.setTargetAtTime(i?.2*e:0,t,.15);for(let[n,s]of Ds.o)n.frequency.setTargetAtTime((46+26*e)*s,t,.3);if(!i){let n=Ds;Ds=null,setTimeout(()=>n.o.forEach(s=>s[0].stop()),900)}}}}var kr;function Hr(i){if(Os()){if(i&&!kr){let e=Ue.createGain(),t=Ue.createBiquadFilter();t.type="lowpass",t.frequency.value=900,kr={g:e,o:[349,440].map(n=>{let s=Ue.createOscillator();return s.type="square",s.frequency.value=n,s.connect(t),s.start(),s})},t.connect(e),e.gain.value=.055,e.connect(Fs)}else if(!i&&kr){kr.g.gain.setTargetAtTime(0,Ue.currentTime,.05);let e=kr;kr=null,setTimeout(()=>e.o.forEach(t=>t.stop()),400)}}}var ss;function sb(){let i=(e,t,n,s)=>{let r=Ue.createBufferSource(),o=Ue.createBiquadFilter(),a=Ue.createGain();return r.buffer=ra,r.loop=!0,r.playbackRate.value=ce(.8,1.1),o.type=e,o.frequency.value=t,o.Q.value=n,a.gain.value=s,r.connect(o),o.connect(a),a.connect(Vc),r.start(0,Math.random()*2),{b:o,g:a}};ss={p1:i("highpass",2600,.5,.07),p2:i("bandpass",900,.5,.05),v1:i("bandpass",260,2.5,.1),v2:i("bandpass",520,7,.05)}}function Xm(i,e,t=1){if(!ss)return;let n=Ue.currentTime,s=e?.35:1;ss.p1.g.gain.setTargetAtTime(.062*s*t,n,.4),ss.p2.g.gain.setTargetAtTime((e?.09:.05)*t,n,.4),ss.v1.g.gain.setTargetAtTime((.06+.05*Math.sin(i*.23)+.03*Math.sin(i*.71))*s*t,n,.5),ss.v1.b.frequency.setTargetAtTime(230+90*Math.sin(i*.17),n,.5),ss.v2.g.gain.setTargetAtTime(Math.max(0,Math.sin(i*.31)*.05)*s*t,n,.5),ss.v2.b.frequency.setTargetAtTime(520+160*Math.sin(i*.13),n,.5)}var Gr=0,sa=0,bm="",Mm={menu:[[110,130.8,164.8],[98,123.5,146.8],[87.3,110,130.8],[82.4,103.8,123.5]],calme:[[55,82.4,87.3],[51.9,77.8,92.5],[58.3,87.3,92.5]],fin:[[73.4,110,146.8],[65.4,98,130.8]]},Sm={menu:[440,523.3,659.3,587.3,493.9,440,415.3,329.6],calme:[622.3,466.2,440,698.5],fin:[587.3,698.5,880,784]},Tm=0,zc=0,is=(i,e,t,n,s=0)=>{let r=Ue.createOscillator(),o=Ue.createGain(),a=Ue.currentTime+s;r.type=n,r.frequency.value=i,o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(e,a+(t>3?t*.35:.012)),o.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(o),o.connect(Us),o.connect(Us.rv),r.start(a),r.stop(a+t+.1)};function Ym(i,e,t){if(!Os()||(i!==bm&&(bm=i,Gr=sa=0,Tm=zc=0),!i))return;Gr-=t,sa-=t;let n=Mm[i]||Mm.calme,s=Sm[i]||Sm.calme;if(Gr<=0){let r=n[Tm++%n.length];Gr=i==="menu"?5.2:8;for(let o of r)is(o,.06,Gr*1.35,"triangle"),is(o*1.004,.035,Gr*1.35,"sine")}if(sa<=0)if(e>.35)sa=.62-e*.22,is(55,.3*e,.3,"sine"),is(58.3,.1*e,.16,"sawtooth"),zc++%4===0&&is(233,.035*e,1.4,"sawtooth");else{sa=i==="menu"?[1.3,.65,1.95,1.3][zc%4]:ce(4,9);let r=s[zc++%s.length];is(r,i==="menu"?.075:.035,2.8,"sine"),is(r*2,.014,1.6,"sine"),is(r*3.01,.005,.8,"sine")}}var nu=class{constructor(e,t,n){this.J=e,this.i=n,this.d=t,this.x=t.x,this.z=t.z,this.a=t.a||0,this.type=t.t,this.et=t.ev?"dort":t.mange?"mange":"erre",this.pv=ce(85,115)*e.dif.pv,this.t=ce(0,6),this.vr=ce(.85,1.15),this.A={k:ce(0,9),pas:ce(1.35,1.8),bas:ce(0,.05),tors:ce(-.14,.14),pench:ce(-.11,.11),voute:ce(.02,.22),cou:ce(-.35,.35),traine:Math.random()<.5?-1:1,bras:Math.random()<.5?-1:1,bras2:Math.random()<.55?1:ce(0,.4)},this.rt=ce(1,9),this.cible=null,this.choc=0,this.att=0,this.sous=0,this.jambe=1}get vivant(){return this.et!=="mort"&&this.et!=="dort"}corps_(){return this.c||(this.c=new Hn(this.type),this.J.R.S.add(this.c.G),this.pose()),this.c}cache(){this.c&&(this.c.ote(),this.c=null)}pose(){let e=this.c.G;e.position.set(this.x,this.J.N.C.haut(this.x,this.z)-this.sous,this.z),e.rotation.y=this.a}eveille(e){(this.et==="erre"||this.et==="mange")&&(this.et="chasse",this.reac=ce(.2,.9),e!==!1&&Bi(this,1))}reveille(){this.et==="dort"&&(this.d.terre?(this.et="sort",this.sous=1.95,this.t=-ce(0,1.6)):(this.et="chasse",this.reac=ce(0,.6)))}touche(e,t,n,s){if(!this.vivant)return!1;let r=this.J,o=this.corps_(),a=e==="tete"?ce(2,3.6):e==="jambe"?.55:1;return this.pv-=t*a,r.fx.sang(s,n,e==="tete"?20:12),Im(s),e==="jambe"&&(this.jambe=Math.max(.35,this.jambe-.22)),this.eveille(!1),this.et=this.et==="sort"?"sort":"chasse",this.recentB=(this.recentB||0)+t*a,(this.recentB>34||e==="tete"||t>60)&&(this.choc=.001,this.chD=ce(-1,1),this.att=0,this.recentB=0),this.pv<=0?(this.et="mort",r.tues++,o.tombe(n,t>60?5:2.4,e==="tete"?1.3:.6),e==="tete"&&(t>40||Math.random()<.35)&&(o.os[o.ix.Head].scale.setScalar(.001),Pm(s),r.fx.sang(s,n,46,1.9),r.fx.sang(s,T(0,1,0),20,1.5)),setTimeout(()=>Zc(this),480),r.sangSol(this.x+n.x*.6,this.z+n.z*.6,1.6),!0):!1}maj(e,t){let n=this.J,s=n.H,r=n.N;if(this.et==="dort")return;if(t>62){this.cache();return}if(this.et==="mort"&&!this.c)return;let o=this.corps_();if(o.detail(Math.min(2,(t>9?1:0)+(t>22?1:0)+(n.R.q.det&&t>5?1:0))),o.M.castShadow=t<30,this.et==="mort"){o.zombie(e,{sol:r.C},this.A);return}this.t+=e;let a=0,l=0,c=0,u=0,h=s.x-this.x,f=s.z-this.z,d=Math.atan2(-h,-f),p=Gn(this.a,d),v=s.pv>0&&!n.cineOn;if(this.choc>0)this.choc+=e/.75,this.choc>=1?this.choc=0:a=-.35*(1-this.choc);else if(this.et==="sort")this.t>0&&(this.sous=Math.max(0,this.sous-e*.62),l=1,Math.random()<e*9&&n.fx.une("eclat",{x:this.x+ce(-.4,.4),y:.1,z:this.z+ce(-.4,.4)},T(ce(-1,1),ce(1,2.4),ce(-1,1)),ce(.02,.05),.8),this.sous===0&&(this.et="chasse"));else if(this.et==="mange"||this.et==="erre"){if(this.et==="mange"?c=1:((!this.cible||this.t>this.fin)&&(this.fin=this.t+ce(2,7),this.cible=Math.random()<.45?null:ce(-xe,xe),this.cible===null&&(this.cible=void 0)),typeof this.cible=="number"&&(this.a+=Ke(Gn(this.a,this.cible),-1,1)*e*.9,a=.32*this.vr,Math.hypot(this.x-this.d.x,this.z-this.d.z)>4&&(this.cible=Math.atan2(this.x-this.d.x,this.z-this.d.z)))),v){let m=Math.abs(p)<1.1,g=s.torche&&t<13&&n.eclaire(this);(t<(m?9.5:3)*n.dif.vue||g&&m||s.bruit>t)&&(t<4||n.voit(this))&&this.eveille()}}else if(this.et==="chasse")if(l=t<9?1:.35,u=Ke(p,-.7,.7),this.reac>0)this.reac-=e,c=0;else if(this.att>0)this.att+=e/1.05,this.a+=Ke(p,-1,1)*e*1.6,a=this.att<.45?.8:.1,this.att>.48&&!this.mordu&&(this.mordu=1,t<1.25&&Math.abs(p)<.8&&v&&n.saisi(this)),this.att>=1&&(this.att=0,this.pause=ce(.5,1.1));else if(this.pause>0)this.pause-=e;else if(v&&t<1.15&&!n.prise)this.att=.001,this.mordu=0,Bi(this,2);else if(v){let m=h,g=f;if(t>1.4){let b=r.C.pente(this.x,this.z);b&&(b.x||b.z)&&t>1.8&&(m=b.x,g=b.z)}let _=Math.atan2(-m,-g),M=Gn(this.a,_);this.a+=Ke(M*3,-1.5,1.5)*e,a=n.dif.vit*this.vr*this.jambe*(Math.abs(M)>1?.35:1)*(t>40?0:1)}else a=.2;if(this.rt-=e,this.rt<0&&(this.rt=this.et==="chasse"?ce(2.5,6):ce(6,14),Bi(this,this.et==="mange"?3:0)),a){let m=this.x-Math.sin(this.a)*a*e,g=this.z-Math.cos(this.a)*a*e;for(let b of n.Z)if(b!==this&&b.vivant){let A=m-b.x,S=g-b.z,x=Math.hypot(A,S);x<.62&&x>.001&&(m+=A/x*(.62-x)*.5,g+=S/x*(.62-x)*.5)}let _=Math.hypot(m-s.x,g-s.z);_<.55&&_>.01&&(m=s.x+(m-s.x)/_*.55,g=s.z+(g-s.z)/_*.55),[this.x,this.z]=r.C.pousse(m,g,.28);let M=Math.floor(o.ph*2);M!==this.phA&&a>.2&&t<16&&(this.phA=M,M===(this.A.traine<0?0:1)?Rm(this):Yc(this,!1,!1,.5))}this.pose(),o.zombie(e,{v:Math.abs(a),bras:l,courbe:c,attaque:this.att,choc:this.choc,chocD:this.chD,tete:u},this.A)}vise(e,t,n){if(!this.vivant||!this.c||this.sous>1.4)return null;let s=null,r=(u,h,f,d)=>{let p=T().subVectors(h,u),v=T().subVectors(e,u),m=t.dot(t),g=t.dot(p),_=p.dot(p),M=t.dot(v),b=p.dot(v),A=m*_-g*g,S=A<1e-6?0:Ke((m*b-g*M)/A,0,1),x=(g*S-M)/m;if(x<0||x>n)return;T().copy(e).addScaledVector(t,x).sub(T().copy(u).addScaledVector(p,S)).length()<f&&(!s||x<s.d)&&(s={d:x,zone:d,z:this})},o=this.c,a=u=>o.os3(u,T()),l=a("Head"),c=l.clone();if(c.y+=.1,r(l,c,.135,"tete"),s)return s;r(a("Hips"),a("Neck"),.21,"corps");for(let u of["Left","Right"])r(a(u+"UpLeg"),a(u+"Leg"),.1,"jambe"),r(a(u+"Leg"),a(u+"Foot"),.085,"jambe"),r(a(u+"Arm"),a(u+"ForeArm"),.07,"corps");return s}};var iu=class{constructor(e,t,n=5200){let s=new Tr;s.setAttribute("position",new st([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);let r=new Float32Array(n*4);for(let l=0;l<r.length;l++)r[l]=Math.random();s.setAttribute("al",new Qn(r,4)),s.instanceCount=n;let o=this.u={uT:At.t,uC:{value:T()},uP:At.pluie,uE:At.eclair,lP:e.mV.uniforms.lP,lW:e.mV.uniforms.lW,lC:e.mV.uniforms.lC,tP:e.mV.uniforms.tP,tW:e.mV.uniforms.tW,cT:e.mV.uniforms.cT,kT:e.mV.uniforms.kT,ded:{value:[...Array(4)].map((l,c)=>{let u=[...t.zones.filter(h=>h.ded),...t.abris][c];return u?new it(u.x0,u.z0,u.x1,u.z1):new it(0,0,0,0)})}},a=new un({uniforms:o,transparent:!0,depthWrite:!1,blending:Es,side:qt,vertexShader:`attribute vec4 al; uniform float uT,kT,uE; uniform vec3 uC,tP,tW,cT; uniform vec4 lP[9],lW[9],ded[4]; uniform vec3 lC[9]; varying vec3 vC; varying vec2 vU; void main(){ float ec=step(.82,al.w); vec3 b=vec3(22.,12.,22.); vec3 p=vec3(al.x*b.x,0.,al.z*b.z)-vec3(mod(uC.x,b.x),0.,mod(uC.z,b.z)); p.xz=mod(p.xz,b.xz)-b.xz*.5+uC.xz; float vit=11.+al.w*4.; float y=mod(al.y*b.y-uT*vit,b.y); float dans=0.; p.y=uC.y-5.+y; for(int i=0;i<4;i++) if(p.x>ded[i].x&&p.x<ded[i].z&&p.z>ded[i].y&&p.z<ded[i].w) dans=1.;
vec3 q=p; float al1=.5; vU=position.xy; if(ec>.5){ float t=fract(uT*2.2+al.y*7.); q.y=.03; vec3 dr=cameraPosition-q; vec3 X=normalize(cross(vec3(0.,1.,0.),dr)); q+=X*position.x*.035*(.4+t)+vec3(0.,position.y*.07*sin(t*3.14),0.); al1=(1.-t)*.9; } else { vec3 v=normalize(vec3(.10,-1.,.05)); vec3 X=normalize(cross(v,cameraPosition-q)); q+=X*position.x*.0042-v*position.y*.42; }
vec3 L=vec3(.020,.026,.036)+uE*vec3(.3,.34,.45); for(int k=0;k<9;k++){ vec3 w=lP[k].xyz-p; float d=dot(w,w); if(lP[k].w>0.&&d<lP[k].w*lP[k].w){ w/=sqrt(d); float c=lW[k].w>-1.?smoothstep(lW[k].w,mix(lW[k].w,1.,.5),dot(-w,lW[k].xyz)):1.; L+=lC[k]*c/(d+.6)*1.5; } } if(kT>0.){ vec3 w=p-tP; float d=length(w); L+=cT*smoothstep(.89,.97,dot(w/d,tW))*smoothstep(.3,1.5,d)/(d*d*.25+1.)*.8; } vC=L*al1; vec4 mp=viewMatrix*vec4(q,1.); vC*=smoothstep(.5,1.6,-mp.z); gl_Position=dans>.5||p.y<0.&&ec<.5?vec4(2.,2.,2.,1.):projectionMatrix*mp; }`,fragmentShader:"varying vec3 vC; varying vec2 vU; uniform float uP; void main(){ float a=(1.-abs(vU.x))*sin(clamp(vU.y,0.,1.)*3.14); gl_FragColor=vec4(vC*a*uP*1.6,1.); }"});this.m=new at(s,a),this.m.frustumCulled=!1,this.m.layers.set(1),this.m.renderOrder=8,e.S.add(this.m)}maj(e){this.u.uC.value.copy(e)}},rb={sang:0,etinc:1,fumee:2,feu:3,eclat:4,flash:5},su=class{constructor(e,t=420){this.n=t,this.l=[...Array(t)].map(()=>({v:0})),this.i=0;let n=new Tr;n.setAttribute("position",new st([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.a=new Qn(new Float32Array(t*4),4),this.b=new Qn(new Float32Array(t*4),4),this.c=new Qn(new Float32Array(t*4),4),this.a.usage=this.b.usage=this.c.usage=Eh,n.setAttribute("pa",this.a),n.setAttribute("pb",this.b),n.setAttribute("pc",this.c);let s=new un({transparent:!0,depthWrite:!1,blending:Cl,blendSrc:Rl,blendDst:Wo,uniforms:{lP:e.mV.uniforms.lP,lC:e.mV.uniforms.lC,tP:e.mV.uniforms.tP,tW:e.mV.uniforms.tW,cT:e.mV.uniforms.cT},vertexShader:"attribute vec4 pa,pb,pc; varying vec2 u; varying vec4 vB; varying vec3 vL; uniform vec4 lP[9]; uniform vec3 lC[9],tP,tW,cT; void main(){ u=position.xy; vB=pb; vec4 p=viewMatrix*vec4(pa.xyz,1.); vec2 q=position.xy; if(pb.x<1.5||pb.x>3.5&&pb.x<4.5){ vec2 d=(viewMatrix*vec4(pc.xyz,0.)).xy; float l=length(d); d=l>.01?d/l:vec2(0.,1.); q=vec2(q.x*d.y+q.y*d.x*(1.+l*.16),-q.x*d.x+q.y*d.y*(1.+l*.16)); } else { float a=pb.w; q=mat2(cos(a),sin(a),-sin(a),cos(a))*q; } p.xy+=q*pa.w; vec3 L=vec3(.03,.04,.055); for(int k=0;k<9;k++){ vec3 w=lP[k].xyz-pa.xyz; float e=dot(w,w); if(lP[k].w>0.&&e<lP[k].w*lP[k].w) L+=lC[k]/(e+1.)*2.; } vec3 w=pa.xyz-tP; float d=length(w); L+=cT*smoothstep(.89,.97,dot(w/d,tW))/(d*d*.25+1.)*1.5; vL=min(L,vec3(1.6)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec2 u; varying vec4 vB; varying vec3 vL; float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y); } void main(){ float r=length(u),t=vB.y; if(r>1.) discard; float b=n(u*2.3+vB.z*9.)*.6+n(u*5.+vB.z*5.)*.4; vec4 c; if(vB.x<.5){ float a=smoothstep(.95,.3,r+b*.4)*(1.-t*t); c=vec4(vec3(.16,.008,.005)*(vL+.05)*a*1.6,a*.95); } else if(vB.x<1.5){ float a=pow(1.-r,2.)*(1.-t); c=vec4(vec3(9.,4.2,1.1)*a,0.); } else if(vB.x<2.5){ float a=smoothstep(1.,.1,r)*b*(1.-t)*min(1.,t*6.)*.42; c=vec4(vec3(.5,.52,.56)*vL*a,a); } else if(vB.x<3.5){ float a=smoothstep(1.,.0,r+b*.75-.2)*(1.-t)*min(1.,t*8.); c=vec4(mix(vec3(5.,1.0,.12),vec3(7.,3.6,.9),a)*a*1.1,a*.15); } else if(vB.x<4.5){ float a=step(max(abs(u.x),abs(u.y)),.6)*(1.-t); c=vec4(vec3(.5)*vL*a,a); } else { float an=atan(u.y,u.x),a=pow(max(0.,1.-r*(1.1-.45*pow(abs(cos(an*2.5+vB.z*6.)),3.))),1.6)*(1.-t); c=vec4(vec3(12.,6.4,2.2)*a,0.); } gl_FragColor=c; }"}),r=this.m=new at(n,s);r.frustumCulled=!1,r.layers.set(1),r.renderOrder=7,e.S.add(r)}une(e,t,n,s,r,o={}){let a=this.l[this.i=(this.i+1)%this.n];Object.assign(a,{t:rb[e],x:t.x,y:t.y,z:t.z,vx:n.x,vy:n.y,vz:n.z,s,d:r,v:1e-4,g:o.g??9,k:o.k??1,gr:o.gr||0,h:Math.random(),a:Math.random()*6,w:ce(-.6,.6),sol:o.sol})}sang(e,t,n=14,s=1){for(let r=0;r<n;r++)this.une("sang",e,T(t.x*ce(.3,2.6)*s+ce(-1,1),ce(-.3,2.2)*s,t.z*ce(.3,2.6)*s+ce(-1,1)),ce(.014,.05),ce(.35,.8));for(let r=0;r<4;r++)this.une("sang",e,T(t.x*.5+ce(-.4,.4),ce(0,.5),t.z*.5+ce(-.4,.4)),ce(.08,.17)*s,ce(.2,.4),{g:2,gr:.5})}impact(e,t){for(let n=0;n<7;n++)this.une("etinc",e,T(t[0]*3+ce(-2,2),t[1]*3+ce(0,2.5),t[2]*3+ce(-2,2)),.012,ce(.12,.4));for(let n=0;n<3;n++)this.une("fumee",e,T(t[0]*.5+ce(-.2,.2),.3,t[2]*.5+ce(-.2,.2)),.07,.8,{g:-.1,gr:.3})}feu(e,t=1){this.une("feu",{x:e.x+ce(-.3,.3)*t,y:e.y,z:e.z+ce(-.15,.15)*t},T(ce(-.1,.1),ce(.7,1.3),ce(-.1,.1)),ce(.16,.32)*t,ce(.5,.9),{g:-.6,gr:-.12}),Math.random()<.35&&this.une("fumee",{x:e.x,y:e.y+.7*t,z:e.z},T(ce(-.1,.3),ce(.6,1),.1),.3*t,2.6,{g:-.1,gr:.4}),Math.random()<.12&&this.une("etinc",e,T(ce(-.5,.5),ce(1,2.6),ce(-.5,.5)),.009,ce(.6,1.4),{g:-.3})}maj(e){let t=0,n=this.a.array,s=this.b.array,r=this.c.array;for(let o of this.l)if(o.v){if(o.v+=e/o.d,o.v>=1){o.v=0;continue}o.vy-=o.g*e,o.x+=o.vx*e,o.y+=o.vy*e,o.z+=o.vz*e,o.s=Math.max(.002,o.s+o.gr*e),o.a+=o.w*e,o.y<.03&&o.g>0&&(o.y=.03,o.vx*=.5,o.vz*=.5,o.vy*=-.2),n.set([o.x,o.y,o.z,o.s],t*4),s.set([o.t,o.v,o.h,o.a],t*4),r.set([o.vx,o.vy,o.vz,0],t*4),t++}this.m.geometry.instanceCount=t,this.m.visible=t>0,this.a.needsUpdate=this.b.needsUpdate=this.c.needsUpdate=!0}};var $m={KeyW:"av",ArrowUp:"av",KeyS:"ar",ArrowDown:"ar",KeyA:"ga",ArrowLeft:"ga",KeyD:"dr",ArrowRight:"dr",ShiftLeft:"court",ShiftRight:"court",KeyE:"agir",Enter:"agir",KeyR:"rech",KeyF:"torche",KeyH:"soin",KeyV:"volte",Tab:"inv",KeyI:"inv",Escape:"pause",KeyP:"pause",Digit1:"a1",Digit2:"a2",Space:"pousse",KeyQ:"pousse"},ob=["agir","volte","rech","inv","soin","pousse","vise","tir","carte","pause","court","pousse","torche","arme","a1","a2"],oe={k:{},neuf:{},mx:0,my:0,x:0,y:0,rx:0,ry:0,manette:!1,nom:"",sens:1,inv:!1,vib:!0,verrou:!1,court:!1,molette:0,nav:{x:0,y:0,ok:0,ret:0}},uf={},hf=0,ff=0,df=0,Wr=()=>!!document.pointerLockElement;addEventListener("keydown",i=>{if((i.code==="Tab"||i.code==="Space"||/^Arrow/.test(i.code))&&i.target.tagName!=="INPUT"&&i.preventDefault(),i.repeat)return;let e=$m[i.code];oe.manette=!1,e&&(oe.k[e]=1,oe.neuf[e]=1),i.code==="Enter"&&(oe.neuf.ok=1),oe.neuf.touche=1});addEventListener("keyup",i=>{let e=$m[i.code];e&&(oe.k[e]=0)});addEventListener("blur",()=>{oe.k={}});addEventListener("mousedown",i=>{if(oe.manette=!1,!Wr())return;let e=i.button===0?"tir":i.button===2?"vise":"pousse";oe.k[e]=1,oe.neuf[e]=1});addEventListener("mouseup",i=>{oe.k[i.button===0?"tir":i.button===2?"vise":"pousse"]=0});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("mousemove",i=>{Wr()&&(oe.mx+=Math.max(-300,Math.min(300,i.movementX)),oe.my+=Math.max(-300,Math.min(300,i.movementY)))});addEventListener("wheel",i=>{Wr()&&(oe.neuf.arme=1)},{passive:!0});var Zm=(i,e,t=.16)=>{let n=Math.hypot(i,e);if(n<t)return[0,0];let s=Math.min(1,(n-t)/(1-t))/n;return[i*s,e*s]};function Jm(i){let e=oe.nav;e.x=e.y=e.ok=e.ret=0,oe.x=(oe.k.dr?1:0)-(oe.k.ga?1:0),oe.y=(oe.k.ar?1:0)-(oe.k.av?1:0);let t=Math.hypot(oe.x,oe.y);t>1&&(oe.x/=t,oe.y/=t),oe.court=!!oe.k.court,oe.rx=oe.ry=0,oe.pv=oe.pt=0,oe.neuf.av&&(e.y=-1),oe.neuf.ar&&(e.y=1),oe.neuf.ga&&(e.x=-1),oe.neuf.dr&&(e.x=1),oe.neuf.ok&&(e.ok=1),oe.neuf.pause&&(e.ret=1);let n=null;for(let c of navigator.getGamepads?.()||[])c&&c.connected&&c.buttons.length>9&&(!n||c.timestamp>n.timestamp)&&(n=c);if(!n){uf={};return}oe.g=n;let s=c=>n.buttons[c]?n.buttons[c].value:0,[r,o]=Zm(n.axes[0]||0,n.axes[1]||0),[a,l]=Zm(n.axes[2]||0,n.axes[3]||0,.12);if(Math.abs(r)+Math.abs(o)+Math.abs(a)+Math.abs(l)>.3&&(oe.manette=!0),oe.manette){(r||o)&&(oe.x=r,oe.y=o);let c=u=>Math.sign(u)*Math.pow(Math.abs(u),1.7);oe.rx=c(a),oe.ry=c(l)}if(ob.forEach((c,u)=>{let h=s(u)>.35;h&&!uf[u]&&(oe.neuf[c]=1,oe.neuf.touche=1,oe.manette=!0,oe.nom=n.id,c==="court"&&(oe.verrou=!oe.verrou),u===0&&(e.ok=1),u===1&&(e.ret=1),u===12&&(e.y=-1),u===13&&(e.y=1),u===14&&(e.x=-1),u===15&&(e.x=1)),uf[u]=h,oe.manette&&(oe.k[c]=c==="pousse"?s(5)>.35||s(11)>.35?1:0:h?1:0)}),oe.manette){Math.hypot(oe.x,oe.y)<.5&&(oe.verrou=!1),oe.court=oe.verrou;let c=Math.abs(r)>.6?Math.sign(r):0,u=Math.abs(o)>.6?Math.sign(o):0;df-=i,(c||u)&&(c!==hf||u!==ff||df<=0)&&(df=c!==hf||u!==ff?.38:.14,e.x=e.x||c,e.y=e.y||u),hf=c,ff=u}}var Km=()=>{oe.neuf={},oe.mx=oe.my=0};function rs(i,e,t){if(!(!oe.vib||!oe.manette))try{oe.g?.vibrationActuator?.playEffect("dual-rumble",{duration:t,strongMagnitude:i,weakMagnitude:e})}catch{}}var ab=()=>!/xbox/i.test(oe.nom)&&/sony|dualsense|dualshock|054c|wireless controller/i.test(oe.nom),ru=i=>oe.manette?(ab()?{agir:"\u2715",pousse:"R1",tir:"R2",vise:"L2",rech:"\u25A1",torche:"\u2191",soin:"L1",inv:"\u25B3",pause:"Options",court:"L3"}:{agir:"A",pousse:"RB",tir:"RT",vise:"LT",rech:"X",torche:"\u2191",soin:"LB",inv:"Y",pause:"Menu",court:"LS"})[i]||i:{agir:"E",pousse:"Espace",tir:"Clic gauche",vise:"Clic droit",rech:"R",torche:"F",soin:"H",inv:"Tab",pause:"\xC9chap",court:"Maj"}[i]||i;var ou={};C0(ou,{$:()=>Et,OPT:()=>Sn,action:()=>si,aide:()=>qn,carton:()=>qr,cle:()=>pf,etat:()=>os,ferme:()=>ks,gagne:()=>as,lieu:()=>_f,navigue:()=>xf,objectif:()=>aa,options:()=>vf,ouvert:()=>zs,qte:()=>ri,retour:()=>gf,sous:()=>zi,va:()=>bn});var Et=i=>document.getElementById(i),pf=i=>`<kbd>${ru(i)}</kbd>`;var Bs=[],zs=()=>Bs[Bs.length-1],mf=()=>{for(let e of document.querySelectorAll(".ec"))e.hidden=e.id!==zs();let i=zs();if(i){let e=[...Et(i).querySelectorAll("button")].find(t=>!t.hidden&&!t.disabled);e&&e.focus({preventScroll:!0}),document.exitPointerLock?.()}document.body.classList.toggle("joue",!i)},bn=(i,e)=>{e&&(Bs.length=0),i&&Bs.push(i),mf()},gf=()=>Bs.length>1?(Bs.pop(),mf(),Kc(0),!0):!1,ks=()=>{Bs.length=0,mf()};function xf(i){let e=zs();if(!e)return;let t=[...Et(e).querySelectorAll("button")].filter(s=>!s.hidden&&!s.disabled&&s.offsetParent),n=t.indexOf(document.activeElement);if(i.y){let s=t[(n+i.y+t.length)%t.length];s&&s.focus(),Kc(0)}i.x&&document.activeElement?.regle&&document.activeElement.regle(i.x),i.ok&&oe.manette&&n>=0&&t[n].click()}document.addEventListener("mouseover",i=>{let e=i.target.closest?.("button");e&&!e.disabled&&document.activeElement!==e&&e.focus({preventScroll:!0})});document.addEventListener("click",i=>{Wc();let e=i.target.closest?.("button");e&&Kc(1),e?.classList.contains("ret")&&e.dispatchEvent(new CustomEvent("ret",{bubbles:!0}))});var Sn={qualite:"haute",auto:1,etal:"cinema",lumi:1,grain:1,sons:.9,musique:.6,sens:1,inv:0,vib:1,plein:0,visee:1};try{Object.assign(Sn,JSON.parse(localStorage.getItem("sombrevil.opt")||"{}"))}catch{}var lb=[["qualite","Qualit\xE9 des images",Object.entries(Ac).map(([i,e])=>[i,e.nom])],["auto","Adapter la d\xE9finition",[[0,"Non"],[1,"Oui"]]],["etal","\xC9talonnage des couleurs",Object.entries(Ec).map(([i,e])=>[i,e.nom])],["lumi","Luminosit\xE9",.6,2,.1],["grain","Grain d\u2019image",[[0,"Non"],[1,"Oui"]]],["sons","Bruitages",0,1,.1],["musique","Musique",0,1,.1],["sens","Sensibilit\xE9 du regard",.3,2.5,.1],["inv","Axe vertical invers\xE9",[[0,"Non"],[1,"Oui"]]],["visee","Aide \xE0 la vis\xE9e (manette)",[[0,"Non"],[1,"Oui"]]],["vib","Vibrations",[[0,"Non"],[1,"Oui"]]],["plein","Plein \xE9cran",[[0,"Non"],[1,"Oui"]]]];function vf(i){let e=Et("opt").querySelector("nav");e.innerHTML="";for(let[n,s,r,o,a]of lb){let l=document.createElement("button");l.className="op";let c=()=>{l.innerHTML=`<span>${s}</span><span>${Array.isArray(r)?"\u2039 "+(r.find(u=>u[0]===Sn[n])||r[0])[1]+" \u203A":`<input type="range" tabindex="-1" min="${r}" max="${o}" step="${a}" value="${Sn[n]}"> ${Math.round(Sn[n]*100)} %`}</span>`};l.regle=u=>{if(Array.isArray(r)){let h=r.findIndex(f=>f[0]===Sn[n]);Sn[n]=r[(h+u+r.length)%r.length][0]}else Sn[n]=Math.round(Math.max(r,Math.min(o,Sn[n]+u*a))*100)/100;localStorage.setItem("sombrevil.opt",JSON.stringify(Sn)),c(),i(n)},l.onclick=u=>{let h=l.lastElementChild.getBoundingClientRect();l.regle(u.detail&&!Array.isArray(r)&&u.clientX<h.left+h.width*.42?-1:1)},c(),e.append(l)}let t=document.createElement("button");t.className="ret",t.textContent="Retour",e.append(t)}var jm,Qm,e0,qn=(i,e=6)=>{let t=Et("aide");t.innerHTML=i,t.style.opacity=1,clearTimeout(jm),jm=setTimeout(()=>t.style.opacity=0,e*1e3)},aa=(i,e=8)=>{let t=Et("obj");t.textContent=i,Et("obLong").textContent=i,t.style.opacity=1,clearTimeout(Qm),Qm=setTimeout(()=>t.style.opacity=0,e*1e3)},_f=i=>{let e=Et("lieu");e.textContent=i,e.style.opacity=1,clearTimeout(e0),e0=setTimeout(()=>e.style.opacity=0,3200)},as=i=>{let e=document.createElement("div");e.textContent=i,Et("inv0").append(e),setTimeout(()=>e.remove(),3500)},t0="",si=i=>{i!==t0&&(t0=i,Et("act").innerHTML=i)},n0="",zi=i=>{i!==n0&&(n0=i,Et("st").textContent=i)},qr=(i,e)=>{let t=Et("carton");i&&(t.children[0].textContent=i,t.children[1].textContent=e||""),t.style.opacity=i?1:0},ri=(i,e,t)=>{let n=Et("qte");n.hidden=!i,i&&(n.firstElementChild.innerHTML=t,n.querySelector("i").style.width=e*100+"%")},i0=0;function os(i,e){let t=i.H;if(i0+=e*(t.pv>60?1:t.pv>30?1.5:2.2),os.n=(os.n||0)+1,os.n%3===0){let a="M";for(let c=0;c<=120;c+=3){let u=((c/46-i0*1.1)%1+1)%1,h=20;u>.4&&u<.44?h=16:u>.47&&u<.51?h=3:u>.51&&u<.56?h=31:u>.66&&u<.76&&(h=15),a+=`${c} ${h} `}let l=Et("ecg");l.setAttribute("d",a),l.style.stroke=t.pv>60?"#58c98a":t.pv>30?"#d9a83a":"#d8382c"}let n=t.arme,s=i.inv,r=n?[t.chg[n],s[i.ARMES[n].muni]||0]:["",""],o=[t.pv>60?"Bon":t.pv>30?"Bless\xE9":"Critique",...r,n?i.ARMES[n].nom:""].join("|");o!==os.s&&(os.s=o,Et("sante").textContent=o.split("|")[0],Et("mun").textContent=r[0],Et("res").textContent=n?"/ "+r[1]:"",Et("anom").textContent=n?i.ARMES[n].nom:"",Et("mun").style.color=n&&r[0]===0?"#e0483a":"")}var Rt=Math.sin;function r0(i,e,t={}){let n=Rt(e*9)*.003,s=t.volant||0,r=.178,o=l=>{let c=s+(l<0?xe-.25:.25);return T(Math.cos(c)*r,.9+Rt(c)*r*.9,-.4+Rt(c)*.05)},a=t.affale||0;i.libre({bassin:T(0,.67,.1),rot:[.28,0,0],dos:.02-a*.62+n,tourne:t.tourne||0,roule:a*.1,tete:-.1-a*.55+(t.tete||0),teteY:t.ty||0,teteZ:a*.3,pg:[T(-.13,.44,-.66),[.5,.1,0],T(-.2,1,-.3)],pd:[T(.1,.44,-.7),[.55,-.1,0],T(.2,1,-.3)],mg:a>.5?[T(-.22,.72,-.18)]:[o(-1),T(.25,.55,-.8),T(1,-.2,0)],md:t.md?[t.md]:a>.5?[T(.2,.74,-.24)]:[o(1),T(-.25,.55,-.8),T(-1,-.2,0)]})}var s0=[[1.2,5.2,""],[7,11,"\xAB \u2026 la pr\xE9fecture confirme la mise en quarantaine de Sombreval\u2026 \xBB"],[11.3,15.2,"\xAB \u2026 n\u2019ouvrez \xE0 personne, pas m\xEAme \xE0 vos proches\u2026 \xBB"],[15.6,18.6,"Thomas : Tiens bon, Claire. J\u2019arrive."],[19,21.6,"\xAB \u2026 si vous les voyez, restez silencieux. Ils ent\u2026 \xBB"],[22.4,24.4,"Thomas : Qu\u2019est-ce que\u2026"]],Gs=class{constructor(e){this.J=e,this.t=0;let t=e.N;t.sud.visible=!1,e.H.c.G.visible=!1;let n=this.A=zr("berline",{coul:"#2a3038",phares:1,vitres:Uc(),fixe:0,double:1});e.R.S.add(n),this.c=new Hn("heros0"),n.add(this.c.G),this.c.G.position.set(-.02,0,-.38),this.c.G.rotation.y=-xe/2,this.z=new Hn("z_homme"),e.R.S.add(this.z.G),this.z.G.position.set(-.4,0,21),this.z.G.rotation.y=-2.9,this.zA={k:1,pas:1.6,bas:.03,tors:.1,pench:.1,voute:.18,cou:.3,traine:1,bras:1,bras2:0},this.tab={x:0,y:.9,z:0,c:"#7fb8ff",i:0,p:2.2,prio:30,vol:0},t.L.push(this.tab),this.sus=0,e.voitC.visible=!1,e.cineOn=!0,e.R.torche.angle=.62,Et("cine").hidden=!1}fin(){let e=this.J;this.A.removeFromParent(),this.c.ote(),this.z.ote(),e.N.L.splice(e.N.L.indexOf(this.tab),1),e.N.sud.visible=!0,e.voitC.visible=!0,e.R.torche.angle=.46,e.R.torche.intensity=0,e.H.c.G.visible=!0,e.R.C.fov=58,e.R.C.up.set(0,1,0),e.R.C.updateProjectionMatrix(),eu(!1),qr(),zi(""),Et("passe").textContent="",e.fx0={}}maj(e){let t=this.J,n=this.t+=e,s=t.R.C,r=t.fx0={ouv:.5,foc:6,den:.022},o=this.A;if(Et("passe").textContent="Maintenir "+ru("agir")+" pour passer",this.sus=oe.k.agir||oe.k.ok?this.sus+e:0,this.sus>.9)return this.fin(),!0;let a=t.N.voitureH,l=26.2,c=28.1,u=2.1,h=322-11.1*n,f=xe/2,d=Rt(n*.9)*.04,p=Rt(n*7)*.004;if(n>l){let S=Ke((n-l)/(c-l),0,1),x=322-11.1*l;h=tt(x,a.z,1-Math.pow(1-S,1.35)),u=2.1-Rt(S*xe)*2.9+(a.x-2.1)*S*S,f=xe/2+Rt(S*xe*1.1)*.75+(a.a-xe/2)*S*S,d=Rt(S*5)*1.6,p=Rt(S*xe)*-.06}o.position.set(u,Math.abs(Rt(n*11))*.006,h),o.rotation.set(p,f,Rt(n*5.3)*.004,"YXZ");for(let S of o.userData.roues)S.rotation.z-=e*30;o.userData.feux.uSt.value=n>l?1:0;let v=T(Math.cos(f),0,-Rt(f)),m=t.R.torche;m.position.set(u,.78,h).addScaledVector(v,2.45),m.target.position.copy(m.position).addScaledVector(v,10).add(T(0,-.55,0)),m.intensity=110,m.distance=70;let g=(S,x)=>(o.updateMatrixWorld(),S.applyMatrix4(o.matrixWorld));r0(this.c,n,{volant:d,ty:n>15.5&&n<18?.25:Rt(n*.6)*.06,tete:n>15&&n<17.5?-.12:0,md:n>14.2&&n<17.4?T(.33,.8,-.5):0}),this.tab.x=u+v.x*.55,this.tab.z=h+v.z*.55,this.tab.y=.92,this.tab.i=n>6.4&&n<22.4?.8:0,this.z.zombie(e,{v:0,bras:n>24.3?.7:0},this.zA),n>24.2&&(this.z.G.rotation.y+=Ke(xe-0-this.z.G.rotation.y-2*xe*(this.z.G.rotation.y>xe?1:0),-1,1)*e*1.2),eu(n<c,n<l?1:1.5);for(let[S,x,y]of s0)n>S&&n<x&&zi(y);s0.some(S=>n>S[0]&&n<S[1])||zi(""),n>6.9&&n<21.8&&Math.random()<e*5&&qm(),qr(n>1.2&&n<5.2?"Route de Sombreval, 23 h 47":"");let _,M,b=42;if(n<6.2)_=T(u-2.2-n*.9,3.2+n*1.5,h+9+n*1.3),M=T(u,.9,h-6),r.fond=1-Ot(.2,3,n),r.ouv=0;else if(n<9.8){let S=n-6.2;_=T(u-2.4+S*.1,.48,h-1.9+S*.75),M=T(u,.62,h-.9+S*.3),b=50,r.foc=2.1,r.ouv=.8}else if(n<15.4){let S=(n-9.8)/5.6;_=g(T(.86-S*.1,1.16,.42-S*.06)),M=g(T(.02,1.1,-.4)),b=44,r.foc=1.15,r.ouv=.55}else if(n<19)_=g(T(1,1.02,-.02)),M=g(T(-.05,1.1,-.38)),b=36,r.foc=1.1,r.ouv=.7;else if(n<24){let S=(n-19)/5;_=g(T(-.62+S*.18,1.24,-.06-S*.05)),M=g(T(6,.86,-.25)),b=52-S*9,r.foc=tt(1,16,Ot(2.2,3.4,n-19)),r.ouv=.45}else n<25.1?(_=T(.35,1.35,23.1+(n-24)*.2),M=T(-.38,1.56,21),b=34,r.foc=2.2,r.ouv=.8):n<l?(_=g(T(1.02,1.12,-.46)),M=g(T(0,1.13,-.38)),b=48,r.foc=1,r.ouv=.5,this.cr||(this.cr=1)):(_=T(-6.2,1.1,14.5),M=T(u,.8,h),b=50,r.foc=9,r.ouv=.25,this.sk||(this.sk=1,Hm(1.7)),Math.random()<e*40&&t.fx.une("fumee",{x:u-v.x*1.3,y:.15,z:h-v.z*1.3},T(ce(-.5,.5),.6,ce(-.5,.5)),.25,1,{g:-.1,gr:.6}));let A=n>l?.03:.006;return s.position.copy(_).add(T(Rt(n*17)*A,Rt(n*23)*A,Rt(n*19)*A)),s.up.set(n>l?Rt(n*9)*.04:0,1,0),s.lookAt(M),s.fov!==b&&(s.fov=b,s.updateProjectionMatrix()),n>24&&!this.ch&&(this.ch=1,oa()),n>c&&(r.fond=1,this.ac||(this.ac=1,Vm(),eu(!1),rs(1,1,700)),m.intensity=0),n>c+3.6?(this.fin(),!0):!1}},Xr=class{constructor(e){this.J=e,this.t=0,this.e=0,this.k=0,this.lx=.1,this.ly=-.5,this.tx=0,this.ty=0;let t=e.voitC;this.A=t,e.cineOn=!0;let n=e.H.c;n.setArme(null),n.setTorche(!1),t.add(n.G),n.G.position.set(-.02,0,-.38),n.G.rotation.y=-xe/2,this.f=mm(),this.f.position.set(.93,1.16,-.05),this.f.rotation.set(0,-xe/2,0,"YXZ"),this.f.rotateX(-.86),t.add(this.f),this.z=new Hn("z_homme"),e.R.S.add(this.z.G),this.zA={k:1,pas:1.6,bas:.03,tors:0,pench:0,voute:.25,cou:.2,traine:1,bras:1,bras2:1},e.N.sud.visible=!0,Hr(!0),Et("cine").hidden=!0,Et("hud").hidden=!1,Et("etat").style.opacity=0,this.tab={x:0,y:0,z:0,c:"#ffb26a",i:1.1,p:3,prio:30,vol:0},e.N.L.push(this.tab),this.coups=0,this.co=0}fin(e){let t=this.J,n=t.H.c;Hr(!1),t.R.S.add(n.G),n.G.rotation.set(0,0,0),this.f.removeFromParent(),this.z.ote(),t.N.L.splice(t.N.L.indexOf(this.tab),1),this.A.userData.porte.rotation.y=-1.15,t.R.C.fov=58,t.R.C.up.set(0,1,0),t.R.C.updateProjectionMatrix(),ri(!1),si(""),Et("etat").style.opacity=1,t.fx0={},t.cineOn=!1,t.H.c.M.visible=!0,t.commence()}maj(e){let t=this.J,n=this.t+=e,s=t.R.C,r=this.A,o=t.H.c,a=t.fx0={den:.03};r.updateMatrixWorld();let l=(b,A,S)=>T(b,A,S).applyMatrix4(r.matrixWorld),c=l(.5,.84,-.1);this.tab.x=c.x,this.tab.y=c.y,this.tab.z=c.z,this.tab.i=.8+Rt(n*13)*.25;let u=Ke((n-11)/7,0,1),h=l(.15-(1-u)*1.2,0,1.3+(1-u)*3.2),f=l(0,1,-.2);this.z.G.position.set(h.x,0,h.z),this.z.G.rotation.y=Math.atan2(h.x-f.x,h.z-f.z),this.z.G.visible=n>9;let d=u>=1?Math.max(0,Rt(n*3.1)):0;if(this.z.zombie(e,{v:u<1&&n>11?.5:0,bras:u>.8?1:.3,attaque:d},this.zA),u>=1&&(d>.9&&!this.bt&&(this.bt=1,Gm(h),this.sec=.5,rs(.4,.2,120)),d<.3&&(this.bt=0),this.peur||(this.peur=1,oa(),Bi(h,2),zi("")),Math.random()<e*.6&&Bi(h,0)),Math.random()<e*9&&t.fx.une("fumee",l(1.5,.95,ce(-.4,.4)),T(ce(-.15,.15),.7,ce(-.1,.1)),.16,2.6,{g:-.08,gr:.34}),n<14&&(this.hb=(this.hb||0)-e)<0&&(this.hb=tt(1,.8,Ke(n/10,0,1)),jc(.55*(1-n/18))),(this.so=(this.so||2)-e)<0&&(this.so=2.7,Wm()),this.sortie!==void 0)return this.dehors(e,a,l);let p=Ot(3,8,n);a.paup=Ke(1-Ot(1.2,2.2,n)*.55+Rt(Ot(2.4,3.3,n)*xe)*.5-Ot(3.6,5.6,n)*.5,0,1),n>6&&(a.paup=0),a.flou=1-Ot(3,8.5,n),a.doub=1-Ot(4,10,n),a.mal=.6*(1-Ot(4,14,n))+.12,n>7.5&&Hr(!1),this.sec=Math.max(0,(this.sec||0)-e*2);let v=n>5?1:0;this.lx+=(-(oe.mx*.0016*Sn.sens)-oe.rx*e*1.9)*v,this.ly+=(-(oe.my*.0016*Sn.sens)-oe.ry*e*1.4)*(Sn.inv?-1:1)*v,this.lx=Ke(this.lx,-1.75,1.5),this.ly=Ke(this.ly,-.95,.6),n<5&&(this.ly=tt(-.75,-.12,Ot(2.6,5,n)),this.lx=tt(.3,0,Ot(2.6,5,n))),r0(o,n,{affale:1-p,ty:0,md:this.e===1&&this.k>0?T(.55,.82,-.52):0});let m=l(0+.06*(1-p),tt(1.02,1.2,p),-.38);o.M.visible=!0,o.os[o.ix.Head].scale.setScalar(.001),s.position.copy(m).add(T(Rt(n*1.6)*.004,Rt(n*2.1)*.006+Rt(n*40)*.01*this.sec,0));let g=r.rotation.y-xe/2+this.lx,_=T(-Rt(g)*Math.cos(this.ly),Rt(this.ly),-Math.cos(g)*Math.cos(this.ly));if(s.up.set(Rt(n*.9)*.05*(1-p)+.03,1,0),s.lookAt(s.position.clone().add(_)),s.fov!==66&&(s.fov=66,s.updateProjectionMatrix()),n<6)return si(""),!1;let M=[["pour d\xE9tacher la ceinture",1.1],["pour fouiller la bo\xEEte \xE0 gants",1.2],["pour forcer la porti\xE8re",0]][this.e];if(this["d"+this.e]||(this["d"+this.e]=1,zi(""),aa(["D\xE9tacher la ceinture","Prendre la lampe et le pistolet dans la bo\xEEte \xE0 gants","Sortir de la voiture"][this.e],7)),si(pf("agir")+(this.e<2?"Maintenir ":"Appuyer 3 fois ")+M[0]),this.e<2)oe.k.agir?(this.k+=e,this.e===1&&(this.lx+=(-.85-this.lx)*e*3,this.ly+=(-.45-this.ly)*e*3)):this.k=Math.max(0,this.k-e*2),ri(this.k>0,this.k/M[1],""),this.k>=M[1]&&(this.k=0,ri(!1),this.e===0?km():(Jc(),Wn(1),as("Lampe torche"),as("Pistolet Faucon 9"),as("12 balles")),this.e++);else{let b=r.userData.porte;if(this.co=Math.max(0,this.co-e*3),b.rotation.y=-(this.coups*.05+this.co*.07),oe.neuf.agir&&(this.coups++,this.co=1,this.sec=1,zm(),rs(.9,.6,200),this.lx+=(1.1-this.lx)*.6,this.coups>=3)){this.sortie=0,cf(l(0,1,-1)),si(""),o.os[o.ix.Head].scale.setScalar(1);let A=o.G.getWorldPosition(T());t.R.S.add(o.G),this.p0=l(-.02,0,-.38),this.a0=r.rotation.y-xe/2}}return!1}dehors(e,t,n){let s=this.J,r=s.H.c,o=this.sortie+=e,a=Ot(.5,1.7,o),l=Ot(1.2,2.9,o),c=s.N.depart,u=T().lerpVectors(this.p0,n(.15,0,-1.15),a).lerp(T(c.x,0,c.z),l);this.A.userData.porte.rotation.y=-.15-Ot(0,.8,o)*1,r.G.position.copy(u),r.G.rotation.y=this.a0+a*1.2-l*(this.a0+1.2-c.a);let h=r.J,f=tt(.67,tt(.8,h[0].y-.03,l),a),d=(m,g,_,M,b)=>T(tt(m,M,l),tt(g,h[r.ix.LeftFoot].y,a),tt(_,b,a));r.libre({bassin:T(0,f,tt(.1,0,l)),rot:[tt(.28,-.05,l),0,0],dos:-.55*Rt(Math.min(1,o/2.9)*xe)-.05,tete:.1,teteY:Rt(o*1.4)*.3,pg:[d(-.13,.44,-.66,-.11,-.12),[0,.1,0],T(-.2,a<.6?.8:.05,-1)],pd:[d(.1,.44,-.7,.11,.06),[0,-.2,0],T(.2,a<.6?.8:.05,-1)],mg:[T(tt(-.3,-.3,l),tt(1,.88,l),tt(-.4,-.05,l))],md:[T(.3,tt(.85,.9,l),tt(-.3,-.06,l))]});let p=s.R.C,v=T(c.x-2.5+o*.18,1.15+o*.09,c.z-2.9+o*.2);return p.position.copy(v),p.up.set(0,1,0),p.lookAt(u.x,tt(.9,1.2,l),u.z),p.fov!==48&&(p.fov=48,p.updateProjectionMatrix()),t.foc=p.position.distanceTo(T(u.x,1,u.z)),t.ouv=.5,o>3.5?(this.fin(),!0):!1}},Yr=class{constructor(e){this.J=e,this.t=0,e.cineOn=!0,this.c=e.H.c,e.R.torche.intensity=0,this.x0=e.H.x,this.z0=e.H.z,Et("hud").hidden=!0,Et("cine").hidden=!1,Et("passe").textContent="",cf({x:0,y:2,z:-239}),this.l={x:0,y:2.6,z:-240.8,c:"#ff8a3c",i:0,p:15,prio:40},e.N.L.push(this.l)}maj(e){let t=this.J,n=this.t+=e,s=t.H,r=t.R.C,o=t.N.portes.entree,a=t.fx0={ouv:.35,foc:5,den:.035},l=Ot(.5,2.8,n)*(1-Ot(5.2,5.6,n));o.G.forEach((h,f)=>h.rotation.y=(f?-1:1)*l*1.45),this.l.i=46*l;let c=Ot(2.2,5.2,n),u=c>0&&c<1?1.15:0;return s.x=tt(this.x0,0,Ot(0,2.2,n)),s.z=tt(this.z0,-240.6,c),s.a=0,this.c.G.position.set(s.x,t.N.C.haut(s.x,s.z),s.z),this.c.G.rotation.y=0,this.c.heros(e,{vx:0,vz:-u,vise:!1,pitch:0,sol:t.N.C}),this.c.G.visible=n<5.5,n>5.5&&!this.k&&(this.k=1,Bm({x:0,y:2,z:-239}),rs(1,.5,400),t.eclair(1)),r.position.set(tt(1.5,.4,n/9),tt(2.2,2.9,n/9),tt(-231.6,-228.5,n/9)),r.up.set(0,1,0),r.lookAt(0,2.3,-240),r.fov!==44&&(r.fov=44,r.updateProjectionMatrix()),a.fond=Ot(7,9,n),n>9.3?(t.N.L.splice(t.N.L.indexOf(this.l),1),!0):!1}};var{$:yt,OPT:Tn,cle:ki}=ou,Mf={facile:{pv:.75,vit:.58,deg:.6,muni:1.5,vue:.8,moins:4},normal:{pv:1,vit:.72,deg:1,muni:1,vue:1,moins:0},dur:{pv:1.25,vit:.9,deg:1.5,muni:.75,vue:1.25,moins:0}},l0={debut:"Traverser la ville et rejoindre le manoir, au nord",bus:"Le bus bloque la rue. Passer par la ruelle, c\xF4t\xE9 ouest",grille:"La grille nord est encha\xEEn\xE9e. Trouver de quoi couper la cha\xEEne",pince:"Couper la cha\xEEne de la grille nord",rue:"Remonter la rue du Manoir",cle:"Le portail du manoir est ferm\xE9 \xE0 cl\xE9. Fouiller la chapelle du cimeti\xE8re",ouvrir:"Ouvrir le portail du manoir",porte:"Atteindre la porte du manoir"},E=window.J={ARMES:Vn,etat:"charge",dif:Mf.normal,Z:[],fx0:{},tues:0,tps:0,tirs:0,touches:0,pris:new Set,lus:[],inv:{},sangs:[]},F=E.H={x:0,z:0,a:0,ya:0,pi:0,pv:100,arme:null,chg:{pistolet:0,pompe:0},torche:!1,bruit:0,rech:-1,cad:0,secou:0,vis:0,dist:2},la=(i,e)=>{yt("charge").querySelector("i").style.width=i*100+"%",e&&(yt("charge").querySelector("p").textContent=e)},yf=()=>new Promise(i=>setTimeout(i,20));async function cb(){At.det.value=Ps("tex/detail.webp",!1),la(.1),await Promise.all([pm(),nm(),hm(["heros","heros0","z_homme","z_ouvrier","z_notable","z_femme","z_dame","z_agent"])]),la(.45,"Construction des rues"),await yf();let i=E.R=new Cc(yt("c")),e=E.N=vm();i.S.add(e.S),la(.65,"Pose des mati\xE8res"),await Kp(),E.pluie=new iu(i,e),E.fx=new su(i);let t=e.voitureH;E.voitC=zr("berline",{coul:"#2a3038",sale:.3,double:1,froisse:1,porte:1,phares:.5,vitres:Uc()}),E.voitC.position.set(t.x,0,t.z),E.voitC.rotation.set(0,t.a,.01,"YXZ"),i.S.add(E.voitC),e.L.push({x:t.x+Math.cos(t.a)*2,y:.6,z:t.z-Math.sin(t.a)*2,c:"#ffe3b4",i:30,i0:30,p:18,d:[Math.cos(t.a),-.12,-Math.sin(t.a)],a:.55,f:"faible"}),F.c=new Hn("heros"),i.S.add(F.c.G);for(let[n,s,r,o,a]of e.morts){let l=new Hn(n);l.detail(1),l.G.position.set(s,0,r),l.G.rotation.y=o,i.S.add(l.G),l.libre({bassin:T(0,.95,0),rot:[0,0,0]}),l.tombe(T(Math.sin(o*3),0,Math.cos(o*3)),2.2);for(let c=0;c<150;c++)l.chuteMaj(.033,e.C);l.mort.t=99,l.M.skeleton.update(),l.G.updateMatrixWorld(!0)}fb(),vf(o0);for(let n of["qualite","etal","lumi","grain","sons","musique","sens","auto"])o0(n,1);i.qualite(Tn.qualite),addEventListener("resize",()=>i.taille()),la(.85,"R\xE9veil des morts"),await yf(),ha([]),F.c.libre({bassin:T(0,1,0)}),E.etat="menu",p0(),yb();for(let n=0;n<2;n++)Af(.016);la(1),await yf(),yt("charge").classList.add("f"),bn("menu",1),E.pret=1}function o0(i,e){let t=E.R;i==="qualite"&&!e&&(E.R.ech=1,t.qualite(Tn.qualite)),i==="etal"&&t.etalon(Tn.etal),i==="lumi"&&(t.lumi=Tn.lumi),i==="grain"&&(t.grain=Tn.grain?.035:0),i==="auto"&&(t.auto=!!Tn.auto,!e&&!Tn.auto&&(t.ech=1,t.taille())),(i==="sons"||i==="musique")&&(Vr.sons=Tn.sons,Vr.musique=Tn.musique,rf()),i==="vib"&&(oe.vib=!!Tn.vib),i==="plein"&&ub(Tn.plein)}var ub=i=>{i&&!document.fullscreenElement?document.documentElement.requestFullscreen?.().catch(()=>{}):!i&&document.fullscreenElement&&document.exitFullscreen()};function ha(i){for(let e of E.Z)e.cache();for(let e of E.sangs)e.removeFromParent();E.sangs=[],E.Z=E.N.zomb.map((e,t)=>new nu(E,e,t)).filter(e=>!i.includes(e.i)&&!(E.dif.moins&&e.i%E.dif.moins===1))}var hb={balles:i=>{i.boite("!jaune",-.06,0,-.04,.06,.07,.04).boite("!noir",-.061,.02,-.041,.061,.05,.041)},cartouches:i=>{i.boite("!rouge",-.07,0,-.05,.07,.08,.05).boite("!creme",-.071,.025,-.051,.071,.055,.051)},soin:i=>{i.boite("!blanc",-.13,0,-.09,.13,.15,.09).boite("!rouge",-.018,.03,.09,.018,.12,.094).boite("!rouge",-.045,.057,.09,.045,.093,.094).boite("!ferN",-.04,.15,-.01,.04,.18,.01)},note:i=>i.quad("!creme",T(-.1,.01,.14),T(.1,.01,.14),T(.1,.012,-.14),T(-.1,.01,-.14)),pince:i=>{i.tube("!rouge",T(-.03,.03,.32),T(-.02,.03,0),.016,8).tube("!rouge",T(.03,.03,.32),T(.02,.03,0),.016,8).boite("!acier",-.045,.01,-.12,.045,.05,0).bloc_("!acier",-.02,.03,-.16,.03,.03,.1,.2).bloc_("!acier",.02,.03,-.16,.03,.03,.1,-.2)},cle:i=>{i.geo("laiton",new _n(.03,.008,8,18).rotateX(xe/2),new qe().setPosition(0,.01,.06)).boite("laiton",-.006,.004,-.06,.006,.016,.03).boite("laiton",.006,.004,-.06,.026,.016,-.045).boite("laiton",.006,.004,-.035,.022,.016,-.022)}},c0={balles:"Balles de pistolet",cartouches:"Cartouches",soin:"Trousse de soin",note:"Note",pince:"Pince coupe-boulons",cle:"Cl\xE9 du manoir",pompe:"Fusil \xE0 pompe Titan 12"};function fb(){let[i,e]=Nn(64),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.2,"rgba(255,240,210,.5)"),t.addColorStop(1,"rgba(255,230,190,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),e.fillStyle="rgba(255,255,255,.9)",e.fillRect(31,4,2,56),e.fillRect(4,31,56,2);let n=new cn(i);for(let s of E.N.obj){let r=new kt;if(s.t==="pompe"){let a=Rc("pompe");a.rotation.set(0,.9,xe/2),r.add(a)}else{let a=new ni;hb[s.t](a);for(let l of a.g.values()){let c=new at(a.geometrie(l,Qi(l.m)),Dn(l.m));c.castShadow=!0,r.add(c)}}let o=new _o(new vr({map:n,color:new ke("#ffe6bc").multiplyScalar(1.7),transparent:!0,blending:Es,depthWrite:!1}));o.position.y=.14,o.layers.set(1),r.add(o),r.position.set(s.x,s.y,s.z),r.rotation.y=s.x*3,s.g=r,s.s=o,E.R.S.add(r)}}var db=(i,e=1)=>{E.inv[i]=(E.inv[i]||0)+e};function pb(i){if(E.pris.add(i.id),i.g.visible=!1,i.t==="note"){E.lus.includes(i.id)||E.lus.push(i.id),u0(i);return}let e=i.t==="balles"||i.t==="cartouches",t=e?Math.max(1,Math.round(i.n*E.dif.muni)):i.n||1;i.t==="pompe"?(F.chg.pompe=Vn.pompe.chargeur,E.inv.pompe=1,ca("pompe")):db(i.t,t),as((e?t+" \xD7 ":"")+c0[i.t]),Jc(),F.geste=.5,i.t==="pince"&&(oi("pince"),ua("garage")),i.t==="cle"&&(oi("ouvrir"),ua("cle")),i.t==="pompe"&&qn(ki("a2")+"ou molette pour changer d\u2019arme"),i.t==="soin"&&!E.ditS&&(E.ditS=1,qn(ki("soin")+"pour se soigner"))}function u0(i){let e=yt("note");e.querySelector("h2").textContent=i.titre,e.querySelector("p").textContent=i.texte,Dm(),E.etat==="jeu"&&(E.etat="pause"),bn("note")}var oi=i=>{E.but!==i&&(E.but=i,aa(l0[i]))};function ua(i){if(!E.evts.has(i)){E.evts.add(i);for(let e of E.Z)e.d.ev===i&&e.reveille();i!=="voiture"&&(oa(),E.eclair(1)),i==="cle"&&zi("")}}E.sangSol=(i,e,t)=>{let n=new at(E.gs||(E.gs=new ti(1,1).rotateX(-xe/2)),ym());n.scale.setScalar(t*ce(.7,1.1)),n.position.set(i,E.N.C.haut(i,e)+.014+Math.random()*.006,e),n.rotation.y=ce(0,6),n.receiveShadow=!0,n.layers.set(1),E.R.S.add(n),E.sangs.push(n),E.sangs.length>60&&E.sangs.shift().removeFromParent()};E.eclair=i=>{E.ec=.9,setTimeout(()=>Qc(i),250+(1-i)*1800)};E.eclaire=i=>{let e=E.R.torche,t=T().subVectors(e.target.position,e.position).normalize(),n=T(i.x,1.3,i.z).sub(e.position).normalize();return t.dot(n)>.93};E.voit=i=>{let e=T(i.x,1.5,i.z),t=T(F.x,1.4,F.z).sub(e),n=t.length();return E.N.C.rayon(e,t.normalize(),n,!1).d>=n-.3};var h0="sombrevil.sauv",Zr=()=>{try{return JSON.parse(localStorage.getItem(h0))||{}}catch{return{}}};function au(i,e){let t=Zr();t[i]={date:Date.now(),lieu:e||E.zone?.nom||"Sombreval",x:F.x,z:F.z,a:F.ya,pv:F.pv,arme:F.arme,chg:{...F.chg},torche:F.torche,inv:{...E.inv},pris:[...E.pris],lus:E.lus,evts:[...E.evts],but:E.but,dif:E.nd,tues:E.tues,tps:E.tps,tirs:E.tirs,touches:E.touches,nord:E.N.portes.nord.but,manoir:E.N.portes.manoir.but,morts:E.N.zomb.map((n,s)=>s).filter(n=>!E.Z.some(s=>s.i===n&&s.et!=="mort"))};try{localStorage.setItem(h0,JSON.stringify(t))}catch{qn("Sauvegarde impossible")}}var f0=i=>{i|=0;let e=i/3600|0,t=(i/60|0)%60;return e?e+" h "+t+" min":t+" min "+i%60+" s"};function Sf(i){let e=Zr(),t=yt("slots").querySelector("nav");yt("slots").querySelector("h2").textContent=i==="sauver"?"Sauvegarder":"Charger une partie",t.innerHTML="";for(let s of i==="sauver"?["1","2","3"]:["auto","1","2","3"]){let r=e[s],o=document.createElement("button");o.innerHTML=`${s==="auto"?"Dernier point":"Emplacement "+s}<small>${r?`Niveau 1, ${r.lieu} \xB7 ${f0(r.tps)} \xB7 ${new Date(r.date).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"})}`:"Vide"}</small>`,o.disabled=i!=="sauver"&&!r,o.onclick=()=>{i==="sauver"?(au(s),Um(),qn("Partie sauvegard\xE9e"),Tf()):cu(r)},t.append(o)}let n=document.createElement("button");n.className="ret",n.textContent="Retour",t.append(n),bn("slots")}function lu(i){E.nd=i,E.dif=Mf[i]||Mf.normal,E.pris=new Set,E.lus=[],E.evts=new Set,E.inv={},E.tues=E.tps=E.tirs=E.touches=0,E.but="",E.zone=null,E.vues=new Set,E.prise=null,E.seq=null,E.cineOn=!1,E.fx0={},E.ditS=0;for(let e of E.N.obj)e.g.visible=!0;for(let e of["nord","manoir"]){let t=E.N.portes[e];t.but=t.ouv=0,t.col.on=!0,t.chaine&&(t.chaine.visible=!0),t.G.forEach(n=>n.rotation.y=0)}E.N.C.oublie(),Object.assign(F,{pv:100,arme:null,chg:{pistolet:0,pompe:0},torche:!1,rech:-1,cad:0,bruit:0,pi:0,vis:0,secou:0,mal:0,tm:0}),F.c.ote(),F.c=new Hn("heros"),E.R.S.add(F.c.G),E.R.C.fov=58,E.R.C.up.set(0,1,0),E.R.C.updateProjectionMatrix(),yt("hud").hidden=!0,yt("cine").hidden=!0,qr(),ri(!1),si(""),E.voitC.userData.porte.rotation.y=0}function d0(i){lu(i),ha([]),ks(),$r(),E.etat="cine",F.x=E.N.depart.x,F.z=E.N.depart.z,E.seq=new Gs(E),E.suite=()=>{E.etat="cine",E.seq=new Xr(E),E.suite=null}}E.commence=()=>{Object.assign(F,{x:E.N.depart.x,z:E.N.depart.z,a:0,ya:-.1,pi:-.05,arme:"pistolet",torche:!0}),F.chg.pistolet=12,E.inv.balles=0,F.c.setArme("pistolet"),F.c.setTorche(!0),E.etat="jeu",E.seq=null,yt("hud").hidden=!1,oi("debut"),ua("voiture"),qn(ki("vise")+"viser &nbsp; "+ki("tir")+"tirer &nbsp; "+ki("court")+"courir",9),au("auto","Rue de la Gare")};function cu(i){lu(i.dif),E.pris=new Set(i.pris),E.lus=i.lus||[],E.evts=new Set(i.evts),E.inv={...i.inv},Object.assign(E,{tues:i.tues,tps:i.tps,tirs:i.tirs||0,touches:i.touches||0});for(let e of E.N.obj)e.g.visible=!E.pris.has(e.id);ha(i.morts);for(let e of E.Z)e.d.ev&&E.evts.has(e.d.ev)&&(e.et="chasse");for(let e of["nord","manoir"])if(i[e]){let t=E.N.portes[e];t.but=t.ouv=1,t.col.on=!1,t.chaine&&(t.chaine.visible=!1)}Object.assign(F,{x:i.x,z:i.z,a:i.a,ya:i.a,pv:Math.max(i.pv,35),arme:i.arme,chg:{...i.chg},torche:i.torche}),F.c.setArme(F.arme),F.c.setTorche(F.torche),E.voitC.userData.porte.rotation.y=-1.15,E.N.C.oublie(),E.etat="jeu",yt("hud").hidden=!1,yt("etat").style.opacity=1,ks(),$r(),E.but="",oi(i.but||"debut"),E.fonduE=1}function p0(){E.etat="menu",E.seq=null,yt("hud").hidden=!0,yt("cine").hidden=!0,E.R.torche.intensity=0,E.voitC.visible=!0,E.N.sud.visible=!0;let i=Zr();yt("bCont").hidden=!Object.keys(i).length,yt("bChar").disabled=!Object.keys(i).length}var $r=()=>{if(!oe.manette)try{yt("c").requestPointerLock({unadjustedMovement:!0})?.catch?.(()=>yt("c").requestPointerLock())}catch{}};function Tf(){ks(),$r(),E.etat="jeu",E.tv=.4}var wf=()=>{E.etat!=="jeu"&&E.etat!=="cine"||(E.avant=E.etat,E.etat="pause",bn("pause",1),Hr(!1))};document.addEventListener("pointerlockchange",()=>{!Wr()&&!oe.manette&&E.etat==="jeu"&&!(E.tv>0)&&wf()});yt("c").addEventListener("click",()=>{Wc(),(E.etat==="jeu"||E.etat==="cine")&&!Wr()&&$r()});var wn=(i,e)=>yt(i).onclick=e;wn("bNouv",()=>bn("dif"));wn("bCont",()=>{let i=Object.values(Zr()).sort((e,t)=>t.date-e.date)[0];i&&cu(i)});wn("bChar",()=>Sf());wn("bOpt",()=>bn("opt"));wn("bCmd",()=>bn("cmd"));wn("bQuit",()=>{fetch("/fermer").catch(()=>{}),window.close(),setTimeout(()=>location.replace("https://johnmooz.github.io/news/"),400)});for(let i of document.querySelectorAll("[data-d]"))i.onclick=()=>d0(i.dataset.d);wn("pRep",()=>{ks(),$r(),E.etat=E.avant||"jeu",E.tv=.4});wn("pChar",()=>Sf());wn("pOpt",()=>bn("opt"));wn("pCmd",()=>bn("cmd"));var uu=()=>{E.seq?.fin&&E.seq instanceof Gs&&E.seq.fin(),lu(E.nd||"normal"),ha([]),p0(),bn("menu",1)};wn("pMenu",uu);wn("mMenu",uu);wn("fMenu",uu);wn("mRep",()=>{let i=Zr().auto;i?cu(i):uu()});document.addEventListener("ret",()=>m0());function m0(){let i=zs();i&&(gf()||(i==="pause"?(ks(),$r(),E.etat=E.avant||"jeu",E.tv=.4):(i==="sac"||i==="note"||i==="slots")&&Tf()))}function g0(){E.etat="pause",E.avant="jeu";let i=yt("items");i.innerHTML="";let e=(n,s,r)=>{let o=document.createElement("button");o.textContent=n,o.onfocus=()=>yt("idesc").textContent=s,o.onclick=r||(()=>{}),i.append(o)},t=E.inv;t.soin&&e(`Trousse de soin \xD7 ${t.soin}`,"Rend 55 points de vie. Valider pour l\u2019utiliser.",()=>{x0()&&g0()});for(let n of["pistolet","pompe"])(n==="pistolet"?F.arme||F.chg.pistolet:t.pompe)&&e(Vn[n].nom+` : ${F.chg[n]} / ${t[Vn[n].muni]||0}`,n==="pompe"?"D\xE9vastateur de pr\xE8s.":"Pr\xE9cis. Viser la t\xEAte.",()=>{ca(n),Tf()});t.pince&&e("Pince coupe-boulons","Coupe les cha\xEEnes et les cadenas."),t.cle&&e("Cl\xE9 du manoir","Une lourde cl\xE9 de laiton, marqu\xE9e d\u2019un C.");for(let n of E.lus){let s=E.N.obj.find(r=>r.id===n);s&&e("Note : "+s.titre,"Valider pour relire.",()=>u0(s))}bn("sac",1),yt("obLong").textContent=l0[E.but]||"",mb()}function mb(){let i=yt("plan"),e=i.getContext("2d"),t=i.width,n=i.height,s=n/285,r=a=>t/2+(a+14)*s*1.15;e.fillStyle="#0c0e11",e.fillRect(0,0,t,n);let o=a=>n+(a-24)*s;e.fillStyle="#2a2e33";for(let a of E.N.C.b){let l=(a.x1-a.x0)*(a.z1-a.z0);(l>3||a.h>2)&&(e.fillStyle=l>30?"#33383f":"#555c64",e.fillRect(r(a.x0),o(a.z0),Math.max(1.5,(a.x1-a.x0)*s*1.15),Math.max(1.5,(a.z1-a.z0)*s)))}e.font="15px Texte",e.textAlign="center";for(let a of E.N.zones)(E.vues.has(a.id)||a.id==="jardin")&&(e.fillStyle=a.id==="jardin"?"#c2554d":"#a8a396",e.fillText(a.nom,Ke(r((a.x0+a.x1)/2),90,t-90),o((a.z0+a.z1)/2)));e.save(),e.translate(r(F.x),o(F.z)),e.rotate(-F.ya),e.fillStyle="#fff",e.beginPath(),e.moveTo(0,-11),e.lineTo(7,8),e.lineTo(-7,8),e.fill(),e.restore()}function x0(){return!E.inv.soin||F.pv>=100?(Xc(),!1):(E.inv.soin--,F.pv=Math.min(100,F.pv+55),Nm(),as("Blessures pans\xE9es"),!0)}function ca(i){!i||F.arme===i||i==="pompe"&&!E.inv.pompe||(F.arme=i,F.rech=-1,F.c.setArme(i),F.c.setTorche(F.torche),Wn(2))}var ls=T();function v0(i){let e=Vn[F.arme],t=E.R.C;if(F.chg[F.arme]<=0){Xc(),F.cad=.25,E.inv[e.muni]&&_0();return}F.chg[F.arme]--,E.tirs++,F.cad=e.cadence,F.c.recul=1,F.c.cyc=.01,Cm(e.son),e.longue&&setTimeout(of,330),rs(e.longue?1:.5,.7,e.longue?220:90),F.bruit=34;let n=t.getWorldPosition(T()),s=t.getWorldDirection(T()),r=T(1,0,0).applyQuaternion(t.quaternion),o=T(0,1,0).applyQuaternion(t.quaternion),a=tt(e.disp,e.visee,F.vis)*(1+Math.hypot(oe.x,oe.y)*.6),l=F.dist+.2,c=F.c.arme.localToWorld(T(...F.c.arme.userData.pt.canon));E.fx.une("flash",c,T(),e.longue?.24:.12,.06,{g:0}),E.fx.une("fumee",c,T(s.x,.5,s.z),.05,.8,{g:-.1,gr:.25}),E.flash=.07,E.fp=c;let u=0,h=new Map;for(let f=0;f<e.balles;f++){let d=Math.sqrt(Math.random())*a,p=Math.random()*2*xe;ls.copy(s).addScaledVector(r,Math.cos(p)*d).addScaledVector(o,Math.sin(p)*d).normalize();let v=T().copy(n).addScaledVector(ls,l),m=E.N.C.rayon(v,ls,70,!1),g=null;for(let _ of E.Z){if(Math.hypot(_.x-F.x,_.z-F.z)>45)continue;let M=_.vise(v,ls,m.d);M&&(!g||M.d<g.d)&&(g=M)}if(g){u=1;let _=T().copy(v).addScaledVector(ls,g.d),M=e.degats*(e.longue?Ke(1.6-g.d/9,.25,1.3):Ke(1.3-g.d/40,.6,1.1))*ce(.9,1.1),b=h.get(g.z)||{deg:0,p:_,zone:g.zone,d:ls.clone()};b.deg+=M,g.zone==="tete"&&(b.zone="tete",b.p=_),h.set(g.z,b)}else m.n&&(E.fx.impact(T().copy(v).addScaledVector(ls,m.d),m.n),f===0&&Lm(T().copy(v).addScaledVector(ls,m.d)))}for(let[f,d]of h)f.touche(d.zone,d.deg,T(d.d.x,0,d.d.z).normalize(),d.p);u&&(E.touches++,yt("mire").classList.add("t"),setTimeout(()=>yt("mire").classList.remove("t"),110)),F.pi+=e.recul,F.ya+=ce(-.5,.5)*e.recul,F.secou=e.longue?.6:.22,!F.chg[F.arme]&&E.inv[e.muni]&&qn(ki("rech")+"recharger",3)}function _0(){let i=Vn[F.arme];if(!(F.rech>=0||!i||F.chg[F.arme]>=i.chargeur)){if(!E.inv[i.muni]){Xc();return}F.rech=0,Wn(0)}}E.saisi=i=>{E.prise||F.pv<=0||(E.prise={z:i,t:0,v:0},Bi(i,2),$c(),rs(1,1,500),F.rech=-1,E.mal(8*E.dif.deg))};E.mal=i=>{F.pv-=i,F.mal=1,F.secou=.6,F.pv<=0&&gb()};function gb(){F.pv=0,E.prise=null,ri(!1),si(""),F.c.tombe(T(Math.sin(F.a),0,Math.cos(F.a)),1.6),$c(),E.etat="agonie",F.tm=0,yt("etat").style.opacity=0;for(let i of E.Z)i.et==="chasse"&&Math.hypot(i.x-F.x,i.z-F.z)<5&&(i.et="mange")}function bf(){for(let i of E.Z){let e=Math.hypot(i.x-F.x,i.z-F.z);if(i.vivant&&e<1.5){let t=Math.atan2(-(i.x-F.x),-(i.z-F.z));Math.abs(Gn(F.a,t))<1.2&&(i.choc=.001,i.chD=ce(-.5,.5),i.att=0,i.pause=1.2,[i.x,i.z]=E.N.C.pousse(i.x+(i.x-F.x)/e*.5,i.z+(i.z-F.z)/e*.5,.28),Zc(i))}}}function y0(){let i=[],e=E.N,t=T(-Math.sin(F.ya),0,-Math.cos(F.ya)),n=(o,a,l,c,u)=>{let h=o-F.x,f=a-F.z,d=Math.hypot(h,f);d<l&&(d<.9||(h*t.x+f*t.z)/d>.1)&&i.push([d,c,u])};for(let o of e.obj)E.pris.has(o.id)||n(o.x,o.z,1.9,o.t==="note"?"Lire":"Prendre : "+c0[o.t],()=>pb(o));for(let o of e.sauv)n(o.x,o.z,1.9,"T\xE9l\xE9phone : sauvegarder",()=>{Fm(),E.etat="pause",E.avant="jeu",Sf("sauver")});let s=e.portes.nord;s.but||n(0,s.z,2.6,E.inv.pince?"Couper la cha\xEEne":"Examiner la grille",()=>{E.inv.pince?(s.but=1,s.chaine.visible=!1,s.col.on=!1,e.C.oublie(),Om({x:0,y:1,z:s.z}),setTimeout(()=>lf({x:0,y:1,z:s.z}),600),F.bruit=18,oi("rue")):(Wn(0),qn("Une cha\xEEne \xE9paisse. Il faudrait une pince coupe-boulons."),oi("grille"))});let r=e.portes.manoir;return r.but||n(0,r.z,2.6,E.inv.cle?"Ouvrir avec la cl\xE9":"Examiner le portail",()=>{E.inv.cle?(r.but=1,r.col.on=!1,e.C.oublie(),Wn(1),lf({x:0,y:1,z:r.z}),F.bruit=18,oi("porte")):(Wn(0),qn("Ferm\xE9 \xE0 cl\xE9. Un blason : trois corbeaux."),oi("cle"))}),n(0,-239.4,2.8,"Pousser la porte",b0),i.sort((o,a)=>o[0]-a[0]),i[0]}function b0(){si(""),E.etat="cine",E.prise=null,F.c.setTorche(!1),E.seq=new Yr(E),E.suite=()=>{yt("cine").hidden=!0,E.etat="fin",E.seq=null;let i=E.tirs?Math.round(E.touches/E.tirs*100):0;yt("bilan").innerHTML=`<dt>Temps</dt><dd>${f0(E.tps)}</dd><dt>Morts abattus</dt><dd>${E.tues}</dd><dt>Pr\xE9cision</dt><dd>${i} %</dd><dt>Notes trouv\xE9es</dt><dd>${E.lus.length} sur 3</dd><dt>Difficult\xE9</dt><dd>${{facile:"Facile",normal:"Normal",dur:"Cauchemar"}[E.nd]}</dd>`;try{localStorage.setItem("sombrevil.niv","1")}catch{}bn("fin",1)}}function xb(i){let e=E.N,t=E.R.C,n=F.arme&&Vn[F.arme];E.tv=Math.max(0,(E.tv||0)-i),E.tps+=i,F.cad-=i,F.bruit=Math.max(0,F.bruit-i*60),F.mal=Math.max(0,(F.mal||0)-i*1.3),F.secou=Math.max(0,F.secou-i*2.4),F.geste=Math.max(0,(F.geste||0)-i);let s=!!n&&!!oe.k.vise&&!E.prise&&F.rech<0;F.vis+=((s?1:0)-F.vis)*Math.min(1,i*11);let r=Tn.sens*tt(1,.55,F.vis),o=1;if(oe.manette&&Tn.visee&&s){let N=null;for(let V of E.Z)if(V.vivant){let k=V.x-F.x,Y=V.z-F.z,Z=Math.hypot(k,Y),R=Math.abs(Gn(F.ya,Math.atan2(-k,-Y)));Z<18&&R<.16&&(!N||R<N.e)&&(N={e:R,z:V,d:Z,s:Gn(F.ya,Math.atan2(-k,-Y))})}N&&(o=.55,F.acc||(F.acc=1,F.ya+=N.s*.75))}if(s||(F.acc=0),F.ya-=oe.mx*.0021*r+oe.rx*i*3*r*o,F.pi=Ke(F.pi-(oe.my*.0019*r+oe.ry*i*2*r*o)*(Tn.inv?-1:1),-1,.85),oe.neuf.volte&&(F.ya+=xe),E.prise){let N=E.prise;N.t+=i,(oe.neuf.agir||oe.neuf.pousse)&&(N.v+=.13),N.v=Math.max(0,N.v-i*.12),ri(!0,N.v,ki("agir")+"Se d\xE9gager !"),F.secou=.25;let V=Math.atan2(-(N.z.x-F.x),-(N.z.z-F.z));F.a+=Gn(F.a,V)*Math.min(1,i*8),N.v>=1?(E.prise=null,ri(!1),af(),bf(),N.z.choc=.001,N.z.pause=2):N.t>2.3&&(E.prise=null,ri(!1),E.fx.sang(T(F.x,1.45,F.z),T(0,.2,0),16),$c(),E.mal(22*E.dif.deg),F.pv>0&&(bf(),N.z.pause=2.4))}let a=E.prise?0:Math.min(1,Math.hypot(oe.x,oe.y)),l=oe.court&&!s&&a>.5&&F.rech<0&&oe.y<.5,c=F.pv<30?1:F.pv<60?.35:0,u=a*(l?3.9:s?1.15:1.85)*(1-c*.22),h=Math.atan2(-oe.x,-oe.y)+F.ya,f=s||F.rech>=0||E.prise?F.ya:a>.05?h:F.a;E.prise||(F.a+=Gn(F.a,f)*Math.min(1,i*(s?16:9)));let d=a?-Math.sin(h)*u:0,p=a?-Math.cos(h)*u:0,[v,m]=e.C.pousse(F.x+d*i,F.z+p*i,.3);for(let N of E.Z)if(N.vivant){let V=v-N.x,k=m-N.z,Y=Math.hypot(V,k);Y<.5&&Y>.01&&(v=N.x+V/Y*.5,m=N.z+k/Y*.5)}let g=Math.hypot(v-F.x,m-F.z)/Math.max(i,.001);F.x=v,F.z=m,l&&(F.bruit=Math.max(F.bruit,7.5));let _=Math.cos(F.a),M=Math.sin(F.a),b=d*_-p*M,A=d*M+p*_,S=Ke(g/Math.max(u,.01),0,1);F.y=tt(F.y??0,e.C.haut(F.x,F.z),Math.min(1,i*12)),F.c.G.position.set(F.x,F.y,F.z),F.c.G.rotation.y=F.a;let x=Gn(F.a,F.ya);if(F.rech>=0)if(F.rech+=i/n.recharge,F.rech>=1){let N=E.inv;if(n.parUne)F.chg[F.arme]++,N[n.muni]--,Wn(1),F.rech=F.chg[F.arme]<n.chargeur&&N[n.muni]&&!oe.k.tir&&!oe.k.vise?0:-1,F.rech<0&&of();else{let V=Math.min(n.chargeur-F.chg[F.arme],N[n.muni]);F.chg[F.arme]+=V,N[n.muni]-=V,F.rech=-1,Wn(2)}}else!n.parUne&&F.rech>.55&&!F.cl&&(F.cl=1,Wn(1));else F.cl=0;F.c.heros(i,{vx:b*S,vz:A*S,vise:s||F.rech>=0&&F.vis>.5,pitch:F.pi,recharge:F.rech,blesse:c,sol:e.C,lacet:Ke(x,-.9,.9),regY:Ke(x,-1,1)*.7});let y=Math.floor(F.c.ph*2);if(a&&g>.4&&y!==F.pn){F.pn=y;let N=E.zone&&/cimetiere|jardin/.test(E.zone.id)&&Math.abs(F.x)>4;Yc(F,!0,N,l?1.5:.8),E.zone?.ded||E.fx.une("fumee",{x:F.x,y:F.y+.04,z:F.z},T(ce(-.3,.3),.3,ce(-.3,.3)),.05,.3,{gr:.2})}(oe.neuf.tir||oe.k.tir&&F.cad<-.5&&!1)&&(s&&F.cad<=0?v0(i):!s&&n&&F.rech<0&&qn(ki("vise")+"viser d\u2019abord",2)),oe.neuf.rech&&n&&_0(),oe.neuf.torche&&(F.torche=!F.torche,F.c.setTorche(F.torche),Wn(2)),oe.neuf.soin&&x0(),oe.neuf.a1&&ca("pistolet"),oe.neuf.a2&&ca("pompe"),oe.neuf.arme&&ca(F.arme==="pistolet"?"pompe":"pistolet"),oe.neuf.pousse&&!E.prise&&F.cad<=0&&(F.cad=.8,F.secou=.15,af(),bf());let D=E.prise?null:y0();si(D?ki("agir")+D[1]:""),D&&oe.neuf.agir&&D[2](),oe.neuf.inv&&E.etat==="jeu"&&g0(),oe.neuf.pause&&E.etat==="jeu"&&wf();let P=null;for(let N of e.zones)F.x>N.x0&&F.x<N.x1&&F.z>N.z0&&F.z<N.z1&&(!P||N.ded)&&(P=N);P&&P!==E.zone&&(E.zone=P,E.vues.has(P.id)||(E.vues.add(P.id),_f(P.nom),["place","manoirR","jardin"].includes(P.id)&&E.etat==="jeu"&&(au("auto",P.nom),qn("Point de passage enregistr\xE9",3)),P.id==="jardin"&&oi("porte"))),E.but==="debut"&&F.z<-41&&P?.id==="rue"&&oi("bus"),P?.id==="jardin"&&F.z<-203&&ua("jardin"),E.but==="bus"&&P?.id==="place"&&oi("debut"),F.pv<30&&(F.co=(F.co||0)-i)<0&&(F.co=.95,jc(.35))}function vb(i){let e=E.R.C,t=F.vis,n=F.secou*F.secou,s=E.T,r=tt(2.05,1.02,t)-(E.zone?.ded?.35*(1-t):0),o=tt(.46,.44,t),a=tt(1.58,1.6,t)+F.y;e.rotation.set(F.pi+Math.sin(s*47)*n*.03,F.ya+Math.sin(s*39)*n*.03,Math.sin(s*31)*n*.02,"YXZ");let l=e.quaternion,c=T(F.x,a,F.z),u=T(1,0,0).applyQuaternion(l),h=E.N.C.rayon(c,u,o+.2,!1),f=Math.min(o,h.d-.2),d=c.clone().addScaledVector(u,Math.max(0,f)),p=T(0,.04,1).applyQuaternion(l).normalize(),v=E.N.C.rayon(d,p,r+.25,!1),m=Math.max(.35,Math.min(r,v.d-.25));F.dist+=(m-F.dist)*Math.min(1,i*(m<F.dist?30:6)),e.position.copy(d).addScaledVector(p,F.dist),e.position.y=Math.max(e.position.y,.2),F.c.M.visible=F.dist>.5;let g=tt(58,F.arme==="pompe"?48:44,t);Math.abs(g-e.fov)>.05&&(e.fov=g,e.updateProjectionMatrix()),yt("mire").style.opacity=t>.5&&!E.prise?1:0;let _=Vn[F.arme];_&&yt("mire").style.setProperty("--e",5+tt(_.disp,_.visee,t)*420+Math.hypot(oe.x,oe.y)*8+F.c.recul*16+"px");let M=E.R.torche;if(F.torche&&F.c.torche){let b=F.c.G.localToWorld(F.c.torche.position.clone()),A=e.getWorldDirection(T()),S=T(-Math.sin(F.a),A.y,-Math.cos(F.a)).normalize(),x=Ke((Math.abs(Gn(F.a,F.ya))-.8)/.8,0,1),y=A.lerp(S,x).normalize();M.position.copy(b).addScaledVector(y,.16);let D=e.position.clone().addScaledVector(e.getWorldDirection(T()),14),P=x>.01?y:D.sub(M.position).normalize();E.td=E.td?E.td.lerp(P,Math.min(1,i*14)).normalize():P.clone(),M.target.position.copy(M.position).addScaledVector(E.td,5),M.intensity=46*(Math.random()<.004?.3:1),M.distance=42}else M.intensity=0;M.target.updateMatrixWorld()}function _b(i){let e=E.T,t=E.N;for(let s of t.L){if(!s.f)continue;let r=s.i0;s.i=s.f==="clign"?r*(Math.sin(e*1.3+s.x)*Math.sin(e*.73+s.z)>.35?Math.random()<.35?.12:.8:1):s.f==="feu"?r*(.75+Math.sin(e*11+s.x)*.12+Math.sin(e*17.3)*.1+Math.random()*.1):s.f==="bougie"?r*(.88+Math.sin(e*7+s.x)*.06+Math.sin(e*13.1)*.05):s.f==="gyro"?r*Math.pow(Math.max(0,Math.sin(e*9)),4):s.f==="neon"?r*(Math.sin(e*2.1)>.7&&Math.random()<.5?.1:1):s.f==="croix"?r*(e%2.4<1.7?1:.15):s.f==="faible"?r*(.45+Math.random()*.12):r}E.ec=Math.max(0,(E.ec||0)-i*1.9),At.eclair.value=E.ec>0?E.ec*(Math.sin(e*60)>-.3?1:.25):0,E.R.amb.intensity=1.15+At.eclair.value*4,E.R.lune.intensity=1.25+At.eclair.value*5,(E.or=(E.or??12)-i)<0&&(E.or=ce(16,42),E.ec=ce(.5,1),Qc&&setTimeout(()=>Qc(ce(.35,.8)),ce(500,2600)));for(let s of["nord","manoir"]){let r=t.portes[s];r.ouv+=(r.but-r.ouv)*Math.min(1,i*.9),r.G.forEach((o,a)=>o.rotation.y=(a?1:-1)*r.ouv*-1.45*1)}let n=E.R.C.position;for(let[s,r,o,a]of t.feux)Math.hypot(s-n.x,o-n.z)<55&&Math.random()<i*22&&E.fx.feu({x:s,y:r,z:o},a);for(let s of t.obj)if(s.g.visible){let r=Math.hypot(s.x-n.x,s.z-n.z);s.g.visible=r<60,s.s.scale.setScalar(.16+.1*Math.pow(Math.max(0,Math.sin(e*2.2+s.x)),6)*3),s.s.material.opacity=.25+.75*Math.pow(Math.max(0,Math.sin(e*2.2+s.x)),6)}else E.pris.has(s.id)||(s.g.visible=Math.hypot(s.x-n.x,s.z-n.z)<60);E.flash=Math.max(0,(E.flash||0)-i),E.lf||(E.lf={x:0,y:1,z:0,c:"#ffb45a",i:0,p:13,prio:50,vol:1.5},t.L.push(E.lf)),E.lf.i=E.flash>0?70:0,E.fp&&(E.lf.x=E.fp.x,E.lf.y=E.fp.y,E.lf.z=E.fp.z)}function Af(i){let e=E.R,t=e.C;E.T=(E.T||0)+i,At.t.value=E.T,Jm(i);let n=E.etat==="pause"||E.etat==="mort"||E.etat==="fin";zs()&&(xf(oe.nav),oe.nav.ret&&m0());let r=navigator.getGamepads&&oe.manette;E.etat==="menu"&&(yt("pad").textContent=r?"Manette connect\xE9e":"");let o=n?0:i,a={};if(E.etat==="menu"){let c=E.T*.05;t.position.set(-1.2+Math.sin(c)*1.5,1.35+Math.sin(c*1.7)*.25,-198.5-2*Math.sin(c*.8)),t.lookAt(-9+Math.sin(c*.6),6.5,-240),F.x=0,F.z=-198,F.c.G.visible=!1,t.fov!==42&&(t.fov=42,t.updateProjectionMatrix()),a={den:.026,expo:1.9},E.cineOn=!0}else E.etat!=="cine"&&(F.c.G.visible=E.etat!=="fin");if(E.etat==="cine"&&E.seq){if(oe.neuf.pause&&!(E.seq instanceof Yr)&&!(E.seq instanceof Gs))wf();else if(E.seq.maj(i)&&E.suite){let c=E.suite;E.suite=null,c()}a=E.fx0}else if(E.etat==="jeu")xb(i),E.etat!=="cine"&&vb(i),os(E,i);else if(E.etat==="agonie"){F.tm+=i,F.vis=0,F.c.heros(i,{sol:E.N.C});let c=F.c.os3("Spine2",T());t.position.lerp(T(F.x+1.2,2.3,F.z+1.6),i*.8),t.lookAt(c),a={mal:Ke(F.tm/2,0,1),fond:Ot(3,4.6,F.tm),ouv:.3,foc:2.5,expo:2},yt("mire").style.opacity=0,F.tm>4.6&&(E.etat="mort",yt("hud").hidden=!0,bn("mort",1))}else(E.etat==="mort"||E.etat==="fin")&&(a={fond:1});if((E.etat==="jeu"||E.etat==="pause")&&(a={mal:Ke((1-F.pv/45)*.7,0,.7)+(F.mal||0)*.5,ouv:F.vis*.1,foc:9,fond:E.fonduE=Math.max(0,(E.fonduE||0)-i),den:E.zone?.id==="cimetiere"?.05:E.zone?.ded?.016:.03}),E.etat==="pause"&&E.avant==="cine"&&(a=E.fx0),!n){_b(i);let c=99;if(E.etat!=="cine"||E.seq instanceof Yr||E.seq instanceof Xr){(E.tc=(E.tc||0)-i)<0&&E.etat==="jeu"&&(E.tc=.35,E.N.C.champ(F.x,F.z));for(let u of E.Z){let h=E.etat==="menu"||E.cineOn?Math.hypot(u.x-t.position.x,u.z-t.position.z):Math.hypot(u.x-F.x,u.z-F.z);u.maj(i,h),u.vivant&&u.et==="chasse"&&(c=Math.min(c,h))}}E.fx.maj(i),E.ten=tt(E.ten||0,E.etat==="jeu"?Ke(1.15-c/13,0,1):0,Math.min(1,i*.8))}E.etat==="fin"&&(E.ten=0),Ym(E.etat==="menu"?"menu":E.etat==="cine"?E.seq instanceof Gs?"":"calme":E.etat==="fin"||E.etat==="mort"?"fin":"calme",E.ten||0,i);let l=E.zone?.ded&&E.etat==="jeu";Xm(E.T,l||E.seq instanceof Xr),t.updateMatrixWorld(),Am(t.position,t.getWorldDirection(T())),e.lumieres(E.N.L,E.etat==="jeu"?{x:tt(t.position.x,F.x,.7),z:tt(t.position.z,F.z,.7)}:t.position,i||.016),E.pluie.maj(t.position),e.torche.target.updateMatrixWorld(),e.rend(i,a),Km()}var a0=0;function yb(){let i=e=>{if(window.__arret)return;requestAnimationFrame(i);let t=e-a0;a0=e,!document.hidden&&(Af(Math.min(.05,t/1e3||.016)),E.etat,E.R.adapte(t))};window.__essai||requestAnimationFrame(i)}E.image=Af;E.nouvelle=d0;E.chargeP=cu;E.sauvs=Zr;E.sauve=au;E.actions=y0;E.E=oe;E.tire=v0;E.fin=b0;E.evenement=ua;E.peuple=ha;E.zero=lu;cb().catch(i=>{console.error(i),yt("charge").querySelector("p").textContent="Erreur au chargement : "+i.message});
