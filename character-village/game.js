(()=>{var Ip=0,Zh=1,Lp=2;var dr=1,Dp=2,Qr=3,zs=0,Un=1,gi=2,ur=0,ta=1,Jh=2,Kh=3,jh=4,Np=5;var pr=100,Up=101,Fp=102,Op=103,Bp=104,zp=200,kp=201,Vp=202,Gp=203,Qh=204,td=205,Hp=206,Wp=207,Xp=208,qp=209,$p=210,Yp=211,Zp=212,Jp=213,Kp=214,kl=0,Vl=1,Gl=2,kr=3,Hl=4,Wl=5,Xl=6,ql=7,Ec=0,jp=1,Qp=2,Ki=0,ed=1,nd=2,id=3,sd=4,rd=5,ad=6,uo=7,zh="attached",t0="detached",od=300,ms=301,ks=302,po=303,mo=304,$l=1e3,qi=1001,Yl=1002,an=1003,Cc=1004;var ld=1005;var qn=1006,e0=1007;var mr=1008;var ti=1009,cd=1010,fd=1011,ea=1012,Rc=1013,Fi=1014,ei=1015,Oi=1016,Pc=1017,Ic=1018,gr=1020,hd=35902,dd=35899,ud=1021,pd=1022,xi=1023,Yi=1026,ji=1027,Lc=1028,Dc=1029,Vs=1030,Nc=1031;var Uc=1033,go=33776,xo=33777,yo=33778,_o=33779,Fc=35840,Oc=35841,Bc=35842,zc=35843,kc=36196,Vc=37492,Gc=37496,Hc=37488,Wc=37489,vo=37490,Xc=37491,qc=37808,$c=37809,Yc=37810,Zc=37811,Jc=37812,Kc=37813,jc=37814,Qc=37815,tf=37816,ef=37817,nf=37818,sf=37819,rf=37820,af=37821,of=36492,lf=36494,cf=36495,ff=36283,hf=36284,bo=36285,df=36286;var za=2300,Zl=2301,Bl=2302,kh=2303,Vh=2400,Gh=2401,Hh=2402;var n0=3200;var uf=0,i0=1,gs="",mn="srgb",ka="srgb-linear",Va="linear",Be="srgb";var zl=7680;var s0=519,r0=512,a0=513,o0=514,md=515,l0=516,c0=517,gd=518,xd=519,f0=35044;var yd="300 es",pi=2e3,Vr=2001;function fg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var hg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hg.Float16Array=Float16Array);function dg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function h0(){let i=Ga("canvas");return i.style.display="block",i}var Vu={},Gr=null;function _d(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function d0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=d0(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=d0(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $i(...i){let t=i.join(" ");t in Vu||(Vu[t]=!0,Kt(...i))}function u0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var p0={[kl]:kl,[Gl]:Xl,[Hl]:Hl,[kr]:Wl,[Vl]:Vl,[Xl]:Gl,[ql]:ql,[Wl]:kr},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ch=Math.PI/180,Jl=180/Math.PI;function na(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function ug(i,t){return(i%t+t)%t}function fh(i,t,e){return(1-e)*i+e*t}function pf(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function mg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=vd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ad=class Ad{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ad.prototype.isVector2=!0;var Ot=Ad,$n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],d=r[a+0],m=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==m||f!==p){let g=l*d+c*m+f*p+h*x;g<0&&(d=-d,m=-m,p=-p,x=-x,g=-g);let u=1-o;if(g<.9995){let v=Math.acos(g),A=Math.sin(v);u=Math.sin(u*v)/A,o=Math.sin(o*v)/A,l=l*u+d*o,c=c*u+m*o,f=f*u+p*o,h=h*u+x*o}else{l=l*u+d*o,c=c*u+m*o,f=f*u+p*o,h=h*u+x*o;let v=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=v,c*=v,f*=v,h*=v}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],d=r[a+1],m=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*m-c*d,t[e+1]=l*p+f*d+c*h-o*m,t[e+2]=c*p+f*m+o*d-l*h,t[e+3]=f*p-o*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),d=l(n/2),m=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*f*h+c*m*p,this._y=c*m*h-d*f*p,this._z=c*f*p+d*m*h,this._w=c*f*h-d*m*p;break;case"YXZ":this._x=d*f*h+c*m*p,this._y=c*m*h-d*f*p,this._z=c*f*p-d*m*h,this._w=c*f*h+d*m*p;break;case"ZXY":this._x=d*f*h-c*m*p,this._y=c*m*h+d*f*p,this._z=c*f*p+d*m*h,this._w=c*f*h-d*m*p;break;case"ZYX":this._x=d*f*h-c*m*p,this._y=c*m*h+d*f*p,this._z=c*f*p-d*m*h,this._w=c*f*h+d*m*p;break;case"YZX":this._x=d*f*h+c*m*p,this._y=c*m*h+d*f*p,this._z=c*f*p-d*m*h,this._w=c*f*h-d*m*p;break;case"XZY":this._x=d*f*h-c*m*p,this._y=c*m*h-d*f*p,this._z=c*f*p+d*m*h,this._w=c*f*h+d*m*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],d=n+o+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(f-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(f-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+f)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ed=class Ed{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ed.prototype.isVector3=!0;var F=Ed,hh=new F,Gu=new $n,Cd=class Cd{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],d=n[2],m=n[5],p=n[8],x=s[0],g=s[3],u=s[6],v=s[1],A=s[4],b=s[7],E=s[2],M=s[5],_=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*g+o*A+l*M,r[6]=a*u+o*b+l*_,r[1]=c*x+f*v+h*E,r[4]=c*g+f*A+h*M,r[7]=c*u+f*b+h*_,r[2]=d*x+m*v+p*E,r[5]=d*g+m*A+p*M,r[8]=d*u+m*b+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,d=o*l-f*r,m=c*r-a*l,p=e*h+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dh.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dh.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cd.prototype.isMatrix3=!0;var jt=Cd,dh=new jt,Hu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:t,whitePoint:n,transfer:Va,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Hu,fromXYZ:Wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Te=gg();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,Kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Ga("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ga("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xg=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uh(s[a].image)):r.push(uh(s[a]))}else r=uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var yg=0,ph=new F,Yn=class i extends Zi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=qn,a=mr,o=xi,l=ti,c=i.DEFAULT_ANISOTROPY,f=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=na(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ph).x}get height(){return this.source.getSize(ph).y}get depth(){return this.source.getSize(ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $l:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $l:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=od;Yn.DEFAULT_ANISOTROPY=1;var Rd=class Rd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],d=l[1],m=l[5],p=l[9],x=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(m+1)/2,E=(u+1)/2,M=(f+d)/4,_=(h+x)/4,S=(p+g)/4;return A>b&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=_/n):b>E?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(h-x)/v,this.z=(d-f)/v,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rd.prototype.isVector4=!0;var Ue=Rd,jl=class extends Zi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends jl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends Yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ac=class Ac{constructor(t,e,n,s,r,a,o,l,c,f,h,d,m,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,d,m,p,x,g)}set(t,e,n,s,r,a,o,l,c,f,h,d,m,p,x,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=h,u[14]=d,u[3]=m,u[7]=p,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ar.setFromMatrixColumn(t,0).length(),r=1/Ar.setFromMatrixColumn(t,1).length(),a=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*f,m=a*h,p=o*f,x=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=m+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+m*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*f,m=l*h,p=c*f,x=c*h;e[0]=d+x*o,e[4]=p*o-m,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=m*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*f,m=l*h,p=c*f,x=c*h;e[0]=d-x*o,e[4]=-a*h,e[8]=p+m*o,e[1]=m+p*o,e[5]=a*f,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*f,m=a*h,p=o*f,x=o*h;e[0]=l*f,e[4]=p*c-m,e[8]=d*c+x,e[1]=l*h,e[5]=x*c+d,e[9]=m*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,m=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=x-d*h,e[8]=p*h+m,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=m*h+p,e[10]=d-x*h}else if(t.order==="XZY"){let d=a*l,m=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=d*h+x,e[5]=a*f,e[9]=m*h-p,e[2]=p*h-m,e[6]=o*f,e[10]=x*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_g,t,vg)}lookAt(t,e,n){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Ts.crossVectors(n,si),Ts.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ts.crossVectors(n,si)),Ts.normalize(),ol.crossVectors(si,Ts),s[0]=Ts.x,s[4]=ol.x,s[8]=si.x,s[1]=Ts.y,s[5]=ol.y,s[9]=si.y,s[2]=Ts.z,s[6]=ol.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],d=n[9],m=n[13],p=n[2],x=n[6],g=n[10],u=n[14],v=n[3],A=n[7],b=n[11],E=n[15],M=s[0],_=s[4],S=s[8],L=s[12],C=s[1],B=s[5],G=s[9],O=s[13],H=s[2],J=s[6],N=s[10],U=s[14],X=s[3],W=s[7],K=s[11],ft=s[15];return r[0]=a*M+o*C+l*H+c*X,r[4]=a*_+o*B+l*J+c*W,r[8]=a*S+o*G+l*N+c*K,r[12]=a*L+o*O+l*U+c*ft,r[1]=f*M+h*C+d*H+m*X,r[5]=f*_+h*B+d*J+m*W,r[9]=f*S+h*G+d*N+m*K,r[13]=f*L+h*O+d*U+m*ft,r[2]=p*M+x*C+g*H+u*X,r[6]=p*_+x*B+g*J+u*W,r[10]=p*S+x*G+g*N+u*K,r[14]=p*L+x*O+g*U+u*ft,r[3]=v*M+A*C+b*H+E*X,r[7]=v*_+A*B+b*J+E*W,r[11]=v*S+A*G+b*N+E*K,r[15]=v*L+A*O+b*U+E*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],d=t[10],m=t[14],p=t[3],x=t[7],g=t[11],u=t[15],v=l*m-c*d,A=o*m-c*h,b=o*d-l*h,E=a*m-c*f,M=a*d-l*f,_=a*h-o*f;return e*(x*v-g*A+u*b)-n*(p*v-g*E+u*M)+s*(p*A-x*E+u*_)-r*(p*b-x*M+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],d=t[10],m=t[11],p=t[12],x=t[13],g=t[14],u=t[15],v=e*o-n*a,A=e*l-s*a,b=e*c-r*a,E=n*l-s*o,M=n*c-r*o,_=s*c-r*l,S=f*x-h*p,L=f*g-d*p,C=f*u-m*p,B=h*g-d*x,G=h*u-m*x,O=d*u-m*g,H=v*O-A*G+b*B+E*C-M*L+_*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/H;return t[0]=(o*O-l*G+c*B)*J,t[1]=(s*G-n*O-r*B)*J,t[2]=(x*_-g*M+u*E)*J,t[3]=(d*M-h*_-m*E)*J,t[4]=(l*C-a*O-c*L)*J,t[5]=(e*O-s*C+r*L)*J,t[6]=(g*b-p*_-u*A)*J,t[7]=(f*_-d*b+m*A)*J,t[8]=(a*G-o*C+c*S)*J,t[9]=(n*C-e*G-r*S)*J,t[10]=(p*M-x*b+u*v)*J,t[11]=(h*b-f*M-m*v)*J,t[12]=(o*L-a*B-l*S)*J,t[13]=(e*B-n*L+s*S)*J,t[14]=(x*A-p*E-g*v)*J,t[15]=(f*E-h*A+d*v)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,d=r*c,m=r*f,p=r*h,x=a*f,g=a*h,u=o*h,v=l*c,A=l*f,b=l*h,E=n.x,M=n.y,_=n.z;return s[0]=(1-(x+u))*E,s[1]=(m+b)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(m-b)*M,s[5]=(1-(d+u))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+A)*_,s[9]=(g-v)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,f=1/o,h=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=f,Ri.elements[5]*=f,Ri.elements[6]*=f,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,e.setFromRotationMatrix(Ri),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=pi,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===pi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ac.prototype.isMatrix4=!0;var re=Ac,Ar=new F,Ri=new re,_g=new F(0,0,0),vg=new F(1,1,1),Ts=new F,ol=new F,si=new F,Xu=new re,qu=new $n,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qu.setFromEuler(this),this.setFromQuaternion(qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bg=0,$u=new F,Er=new $n,ls=new re,ll=new F,Ca=new F,Mg=new F,Sg=new $n,Yu=new F(1,0,0),Zu=new F(0,1,0),Ju=new F(0,0,1),Ku={type:"added"},wg={type:"removed"},Cr={type:"childadded",child:null},mh={type:"childremoved",child:null},gh=!0,xh=!0,Nn=class i extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Ni,n=new $n,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=gh,this.matrixWorldAutoUpdate=xh,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis(Ju,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis(Ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ll.copy(t):ll.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Ca,ll,this.up):ls.lookAt(ll,Ca,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(ls),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wg),mh.child=t,this.dispatchEvent(mh),mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,Mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Sg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),d=a(t.skeletons),m=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xh=t}};Nn.DEFAULT_UP=new F(0,1,0);var bn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),u=this._getHandJoint(c,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=f.position.distanceTo(h.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},er={h:0,s:0,l:0};function yh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=ug(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yh(a,r,t+1/3),this.g=yh(a,r,t),this.b=yh(a,r,t-1/3)}return Te.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=m0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Te.workingToColorSpace(Vn.copy(this),t),Math.round(xe(Vn.r*255,0,255))*65536+Math.round(xe(Vn.g*255,0,255))*256+Math.round(xe(Vn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Vn.copy(this),e);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=mn){Te.workingToColorSpace(Vn.copy(this),t);let e=Vn.r,n=Vn.g,s=Vn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(er),Pi.s===0&&(Pi.h=er.h),er.s===0&&(er.h=Pi.h);let n=fh(Pi.h,er.h,e),s=fh(Pi.s,er.s,e),r=fh(Pi.l,er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new qt;qt.NAMES=m0;var ar=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new F,cs=new F,_h=new F,fs=new F,Rr=new F,Pr=new F,ju=new F,vh=new F,bh=new F,Mh=new F,Sh=new Ue,wh=new Ue,Th=new Ue,Wa=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ii.subVectors(s,e),cs.subVectors(n,e),_h.subVectors(t,e);let a=Ii.dot(Ii),o=Ii.dot(cs),l=Ii.dot(_h),c=cs.dot(cs),f=cs.dot(_h),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-o*f)*d,p=(a*f-o*l)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sh.setScalar(0),wh.setScalar(0),Th.setScalar(0),Sh.fromBufferAttribute(t,e),wh.fromBufferAttribute(t,n),Th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sh,r.x),a.addScaledVector(wh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(t,e,n,s){return Ii.subVectors(n,e),cs.subVectors(t,e),Ii.cross(cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Ii.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rr.subVectors(s,n),Pr.subVectors(r,n),vh.subVectors(t,n);let l=Rr.dot(vh),c=Pr.dot(vh);if(l<=0&&c<=0)return e.copy(n);bh.subVectors(t,s);let f=Rr.dot(bh),h=Pr.dot(bh);if(f>=0&&h<=f)return e.copy(s);let d=l*h-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Rr,a);Mh.subVectors(t,r);let m=Rr.dot(Mh),p=Pr.dot(Mh);if(p>=0&&m<=p)return e.copy(r);let x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Pr,o);let g=f*p-m*h;if(g<=0&&h-f>=0&&m-p>=0)return ju.subVectors(r,s),o=(h-f)/(h-f+(m-p)),e.copy(s).addScaledVector(ju,o);let u=1/(g+x+d);return a=x*u,o=d*u,e.copy(n).addScaledVector(Rr,a).addScaledVector(Pr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Li.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Li.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Li.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Li):Li.fromBufferAttribute(r,a),Li.applyMatrix4(t.matrixWorld),this.expandByPoint(Li);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)),cl.applyMatrix4(t.matrixWorld),this.union(cl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Li),Li.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),fl.subVectors(this.max,Ra),Ir.subVectors(t.a,Ra),Lr.subVectors(t.b,Ra),Dr.subVectors(t.c,Ra),!Ah(Ag,Ir,Lr,Dr,fl)))return!1;As.subVectors(Lr,Ir),Es.subVectors(Dr,Lr),nr.subVectors(Ir,Dr);let e=[0,-As.z,As.y,0,-Es.z,Es.y,0,-nr.z,nr.y,As.z,0,-As.x,Es.z,0,-Es.x,nr.z,0,-nr.x,-As.y,As.x,0,-Es.y,Es.x,0,-nr.y,nr.x,0];return Ah(e,Ir,Lr,Dr,fl)?(hl.crossVectors(As,Es),e=[hl.x,hl.y,hl.z],Ah(e,Ir,Lr,Dr,fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Li).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Li).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new F,new F,new F,new F,new F,new F,new F,new F],Li=new F,cl=new Gn,Ir=new F,Lr=new F,Dr=new F,As=new F,Es=new F,nr=new F,Ra=new F,fl=new F,hl=new F,ir=new F,Ag=[1,0,0,0,1,0,0,0,1];function Ah(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ir.fromArray(i,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),f=n.dot(ir);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var pn=new F,dl=new Ot,Eg=0,Cn=class extends Zi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=f0,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?vd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dl.fromBufferAttribute(this,e),dl.applyMatrix3(t),this.setXY(e,dl.x,dl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mg(t,this.array)}};var lr=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xa=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cg=new Gn,Pa=new F,Eh=new F,Qn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(Eh)),this.expandByPoint(Pa.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rg=0,ui=new re,Ch=new Nn,Nr=new F,ri=new Gn,Ia=new Gn,Wi=new F,ul=new F,pl=new F,$e=class i extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fg(t)?Xa:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return Ch.lookAt(t),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,ri.min),pl.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ul),this.boundingBox.expandByPoint(pl)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(ul.addVectors(ri.min,Ia.min),pl.addVectors(ri.max,Ia.max),ri.expandByPoint(ul),ri.expandByPoint(pl)):(ri.expandByPoint(Ia.min),ri.expandByPoint(Ia.max))}ri.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Wi.fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(t,c),Wi.add(Nr)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new F,l[L]=new F;let f=new F,h=new F,d=new F,m=new Ot,p=new Ot,x=new Ot,g=new F,u=new F;function v(L,C,B){c[L]=c[C]=c[B]=1,f.fromBufferAttribute(n,L),h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,B),m.fromBufferAttribute(r,L),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,B),h.sub(f),d.sub(f),p.sub(m),x.sub(m);let G=1/(p.x*x.y-x.x*p.y);isFinite(G)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(G),u.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(G),o[L].add(g),o[C].add(g),o[B].add(g),l[L].add(u),l[C].add(u),l[B].add(u))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,C=A.length;L<C;++L){let B=A[L],G=B.start,O=B.count;for(let H=G,J=Math.min(t.count,G+O);H<J;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let b=new F,E=new F,M=new F,_=new F;function S(L){M.fromBufferAttribute(s,L),_.copy(M);let C=o[L];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),E.crossVectors(_,C);let G=E.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,G)}for(let L=0,C=n.count;L<C;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,f=new F,h=new F;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,d=new c.constructor(l.length*f),m=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*f;for(let u=0;u<f;u++)d[p++]=c[m++]}return new Cn(d,f,h)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let d=c[f],m=t(d,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];f.push(m.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let d=0,m=h.length;d<m;d++)f.push(h[d].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Rh=new F,Pg=new F,Ig=new jt,Di=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Rh.subVectors(n,e).cross(Pg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ig.getNormalMatrix(t),s=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lg=0,Ji=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=na(),this.name="",this.type="Material",this.blending=ta,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=td,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Di().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ds=new F,Ph=new F,ml=new F,gl=new F,Rs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ds.copy(this.origin).addScaledVector(this.direction,e),ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ph.copy(t).add(e).multiplyScalar(.5),ml.copy(e).sub(t).normalize(),gl.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ml),o=gl.dot(this.direction),l=-gl.dot(ml),c=gl.lengthSq(),f=Math.abs(1-a*a),h,d,m,p;if(f>0)if(h=a*l-o,d=a*o-l,p=r*f,h>=0)if(d>=-p)if(d<=p){let x=1/f;h*=x,d*=x,m=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),m=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ph).addScaledVector(ml,d),m}intersectSphere(t,e){if(t.radius<0)return null;ds.subVectors(t.center,this.origin);let n=ds.dot(this.direction),s=ds.dot(ds)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(r=(t.min.y-d.y)*f,a=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,a=(t.min.y-d.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ds)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,d=t.y-a.y,m=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,u=n.x-a.x,v=n.y-a.y,A=n.z-a.z,b=Math.abs(l),E=Math.abs(c),M=Math.abs(f),_,S,L,C,B,G,O,H,J,N,U,X;if(b>=E&&b>=M?(L=l,G=h,J=p,X=u,l>=0?(_=c,S=f,C=d,B=m,O=x,H=g,N=v,U=A):(_=f,S=c,C=m,B=d,O=g,H=x,N=A,U=v)):E>=M?(L=c,G=d,J=x,X=v,c>=0?(_=f,S=l,C=m,B=h,O=g,H=p,N=A,U=u):(_=l,S=f,C=h,B=m,O=p,H=g,N=u,U=A)):(L=f,G=m,J=g,X=A,f>=0?(_=l,S=c,C=h,B=d,O=p,H=x,N=u,U=v):(_=c,S=l,C=d,B=h,O=x,H=p,N=v,U=u)),L===0)return null;let W=_/L,K=S/L,ft=1/L,q=C-W*G,j=B-K*G,I=O-W*J,ct=H-K*J,ot=N-W*X,Pt=U-K*X,mt=ot*ct-Pt*I,Nt=q*Pt-j*ot,$t=I*j-ct*q;if(s){if(mt<0||Nt<0||$t<0)return null}else if((mt<0||Nt<0||$t<0)&&(mt>0||Nt>0||$t>0))return null;let zt=mt+Nt+$t;if(zt===0)return null;let ce=ft*(mt*G+Nt*J+$t*X);return(zt>0?ce<0:ce>0)?null:this.at(ce/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new re,sr=new Rs,xl=new Qn,tp=new F,yl=new F,_l=new F,vl=new F,ep=new F,np=new F,ip=new F,bl=new Ot,Ml=new Ot,Sl=new Ot,Ih=new Ue,wl=new Ue,sp=new F,Tl=new F,Ke=class extends Nn{constructor(t=new $e,e=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wl.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Ih.fromBufferAttribute(a[c],e),o?wl.addScaledVector(Ih,h):wl.addScaledVector(Ih.sub(n),h))}n.add(wl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),sr.copy(t.ray).recast(t.near),!(xl.containsPoint(sr.origin)===!1&&(sr.intersectSphere(xl,tp)===null||sr.origin.distanceToSquared(tp)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),sr.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],u=a[g.materialIndex],v=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let b=v,E=A;b<E;b+=3){let M=o.getX(b),_=o.getX(b+1),S=o.getX(b+2);s=Al(this,u,t,n,c,f,h,M,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let g=p,u=x;g<u;g+=3){let v=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=Al(this,a,t,n,c,f,h,v,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],u=a[g.materialIndex],v=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let b=v,E=A;b<E;b+=3){let M=b,_=b+1,S=b+2;s=Al(this,u,t,n,c,f,h,M,_,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=p,u=x;g<u;g+=3){let v=g,A=g+1,b=g+2;s=Al(this,a,t,n,c,f,h,v,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Dg(i,t,e,n,s,r,a,o){let l;if(t.side===Un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===zs,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tl);return c<e.near||c>e.far?null:{distance:c,point:Tl.clone(),object:i}}function Al(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,yl),i.getVertexAttribute("position",l,_l),i.getVertexAttribute("position",c,vl);let f=Dg(i,t,e,n,yl,_l,vl,sp);if(f){let h=new F;Wa.getBarycoord(sp,yl,_l,vl,h),s&&(i.getVertexAttribute("uv",o,bl),i.getVertexAttribute("uv",l,Ml),i.getVertexAttribute("uv",c,Sl),f.uv=new Ot().addScaledVector(bl,h.x).addScaledVector(Ml,h.y).addScaledVector(Sl,h.z)),r&&(i.getVertexAttribute("uv1",o,bl),i.getVertexAttribute("uv1",l,Ml),i.getVertexAttribute("uv1",c,Sl),f.uv1=new Ot().addScaledVector(bl,h.x).addScaledVector(Ml,h.y).addScaledVector(Sl,h.z)),a&&(i.getVertexAttribute("normal",o,ep),i.getVertexAttribute("normal",l,np),i.getVertexAttribute("normal",c,ip),f.normal=new F().addScaledVector(ep,h.x).addScaledVector(np,h.y).addScaledVector(ip,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};Wa.getNormal(yl,_l,vl,d.normal),f.face=d,f.barycoord=h}return f}var La=new Ue,rp=new Ue,ap=new Ue,op=new Ue,Da=new Ue,El=new F,Lh=new Qn,lp=new re,Dh=new Rs,qa=class extends Ke{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new re,this.bindMatrixInverse=new re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,El),this.boundingSphere.expandByPoint(El)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lh.copy(this.boundingSphere),Lh.applyMatrix4(s),t.ray.intersectsSphere(Lh)!==!1&&(lp.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(lp),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Da.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Da),n.x=Da.x,n.y=Da.y,n.z=Da.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;rp.fromBufferAttribute(s.attributes.skinIndex,t),ap.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(La.copy(e),e.set(0,0,0,0)):(La.set(e.x,e.y,e.z,1),e.set(0,0,0)),La.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ap.getComponent(r);if(a!==0){let o=rp.getComponent(r);op.copy(La).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(op,a)}}return e.isVector4&&(e.w=La.w),e.applyMatrix4(this.bindMatrixInverse)}},$r=class extends Nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yr=class extends Yn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=an,f=an,h,d){super(null,a,o,l,c,f,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=new re,Ng=new re,$a=class i{constructor(t=[],e=[]){this.uuid=na(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new re)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new re;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ng;cp.multiplyMatrices(o,e[r]),cp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Yr(e,t,t,xi,ei);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(Kt("Skeleton: No bone found with UUID:",r),a=new $r),this.bones.push(a),this.boneInverses.push(new re().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ya=class extends Cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ur=new re,fp=new re,Cl=[],hp=new Gn,Ug=new re,Na=new Ke,Ua=new Qn,Za=class extends Ke{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ug)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),hp.copy(t.boundingBox).applyMatrix4(Ur),this.boundingBox.union(hp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ur),Ua.copy(t.boundingSphere).applyMatrix4(Ur),this.boundingSphere.union(Ua)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Na.geometry=this.geometry,Na.material=this.material,Na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(n),t.ray.intersectsSphere(Ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ur),fp.multiplyMatrices(n,Ur),Na.matrixWorld=fp,Na.raycast(t,Cl);for(let a=0,o=Cl.length;a<o;a++){let l=Cl[a];l.instanceId=r,l.object=this,e.push(l)}Cl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(s*this.count),s,this.count,Lc,ei));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rr=new Qn,Fg=new Ot(.5,.5),Rl=new F,Ps=class{constructor(t=new Di,e=new Di,n=new Di,s=new Di,r=new Di,a=new Di){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],d=r[6],m=r[7],p=r[8],x=r[9],g=r[10],u=r[11],v=r[12],A=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,m-f,u-p,E-v).normalize(),s[1].setComponents(c+a,m+f,u+p,E+v).normalize(),s[2].setComponents(c+o,m+h,u+x,E+A).normalize(),s[3].setComponents(c-o,m-h,u-x,E-A).normalize(),n)s[4].setComponents(l,d,g,b).normalize(),s[5].setComponents(c-l,m-d,u-g,E-b).normalize();else if(s[4].setComponents(c-l,m-d,u-g,E-b).normalize(),e===pi)s[5].setComponents(c+l,m+d,u+g,E+b).normalize();else if(e===Vr)s[5].setComponents(l,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(t){rr.center.set(0,0,0);let e=Fg.distanceTo(t.center);return rr.radius=.7071067811865476+e,rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rl.x=s.normal.x>0?t.max.x:t.min.x,Rl.y=s.normal.y>0?t.max.y:t.min.y,Rl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dp=new re,tc=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zr=class extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ec=new F,nc=new F,up=new re,Fa=new Rs,Pl=new Qn,Nh=new F,pp=new F,ic=class extends Nn{constructor(t=new $e,e=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ec.fromBufferAttribute(e,s-1),nc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ec.distanceTo(nc);t.setAttribute("lineDistance",new ae(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,t.ray.intersectsSphere(Pl)===!1)return;up.copy(s).invert(),Fa.copy(t.ray).applyMatrix4(up);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){let m=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=m,g=p-1;x<g;x+=c){let u=f.getX(x),v=f.getX(x+1),A=Il(this,t,Fa,l,u,v,x);A&&e.push(A)}if(this.isLineLoop){let x=f.getX(p-1),g=f.getX(m),u=Il(this,t,Fa,l,x,g,p-1);u&&e.push(u)}}else{let m=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=m,g=p-1;x<g;x+=c){let u=Il(this,t,Fa,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){let x=Il(this,t,Fa,l,p-1,m,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Il(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ec.fromBufferAttribute(o,s),nc.fromBufferAttribute(o,r),e.distanceSqToSegment(ec,nc,Nh,pp)>n)return;Nh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nh);if(!(c<t.near||c>t.far))return{distance:c,point:pp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var mp=new F,gp=new F,Ja=class extends ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)mp.fromBufferAttribute(e,s),gp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+mp.distanceTo(gp);t.setAttribute("lineDistance",new ae(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sc=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xp=new re,Wh=new Rs,Ll=new Qn,Dl=new F,Ka=class extends Nn{constructor(t=new $e,e=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,t.ray.intersectsSphere(Ll)===!1)return;xp.copy(s).invert(),Wh.copy(t.ray).applyMatrix4(xp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let p=d,x=m;p<x;p++){let g=c.getX(p);Dl.fromBufferAttribute(h,g),yp(Dl,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let p=d,x=m;p<x;p++)Dl.fromBufferAttribute(h,p),yp(Dl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function yp(i,t,e,n,s,r,a){let o=Wh.distanceSqToPoint(i);if(o<e){let l=new F;Wh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends Yn{constructor(t=[],e=ms,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Yn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Yn{constructor(t,e,n=Fi,s,r,a,o=an,l=an,c,f=Yi,h=1){if(f!==Yi&&f!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},to=class extends ps{constructor(t,e=Fi,n=ms,s,r,a=an,o=an,l,c=Yi){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},eo=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Is=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(h,2));function p(x,g,u,v,A,b,E,M,_,S,L){let C=b/_,B=E/S,G=b/2,O=E/2,H=M/2,J=_+1,N=S+1,U=0,X=0,W=new F;for(let K=0;K<N;K++){let ft=K*B-O;for(let q=0;q<J;q++){let j=q*C-G;W[x]=j*v,W[g]=ft*A,W[u]=H,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[u]=M>0?1:-1,f.push(W.x,W.y,W.z),h.push(q/_),h.push(1-K/S),U+=1}}for(let K=0;K<S;K++)for(let ft=0;ft<_;ft++){let q=d+ft+J*K,j=d+ft+J*(K+1),I=d+(ft+1)+J*(K+1),ct=d+(ft+1)+J*K;l.push(q,j,ct),l.push(j,I,ct),X+=6}o.addGroup(m,X,L),m+=X,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var no=class i extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,f=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let m=n+h/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[d]/t+1)/2,f.y=(a[d+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cr=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],d=[],m=[],p=0,x=[],g=n/2,u=0;v(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(m,2));function v(){let b=new F,E=new F,M=0,_=(e-t)/n;for(let S=0;S<=r;S++){let L=[],C=S/r,B=C*(e-t)+t;for(let G=0;G<=s;G++){let O=G/s,H=O*l+o,J=Math.sin(H),N=Math.cos(H);E.x=B*J,E.y=-C*n+g,E.z=B*N,h.push(E.x,E.y,E.z),b.set(J,_,N).normalize(),d.push(b.x,b.y,b.z),m.push(O,1-C),L.push(p++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let C=x[L][S],B=x[L+1][S],G=x[L+1][S+1],O=x[L][S+1];(t>0||L!==0)&&(f.push(C,B,O),M+=3),(e>0||L!==r-1)&&(f.push(B,G,O),M+=3)}c.addGroup(u,M,0),u+=M}function A(b){let E=p,M=new Ot,_=new F,S=0,L=b===!0?t:e,C=b===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,g*C,0),d.push(0,C,0),m.push(.5,.5),p++;let B=p;for(let G=0;G<=s;G++){let H=G/s*l+o,J=Math.cos(H),N=Math.sin(H);_.x=L*N,_.y=g*C,_.z=L*J,h.push(_.x,_.y,_.z),d.push(0,C,0),M.x=J*.5+.5,M.y=N*.5*C+.5,m.push(M.x,M.y),p++}for(let G=0;G<s;G++){let O=E+G,H=B+G;b===!0?f.push(H,H+1,O):f.push(H+1,H,O),S+=3}c.addGroup(u,S,b===!0?1:2),u+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],d=n[s+1]-f,m=(a-f)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new re;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,p))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(xe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},io=class extends mi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ot){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*f-m*h+this.aX,c=d*h+m*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends io{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let d=(a-r)/c-(o-r)/(c+f)+(o-a)/f,m=(o-a)/f-(l-a)/(f+h)+(l-o)/h;d*=f,m*=f,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var _p=new F,vp=new F,Uh=new bd,Fh=new bd,Oh=new bd,Jr=class extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(vp.subVectors(s[0],s[1]).add(s[0]),c=vp);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(_p.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=_p),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(f),m);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Uh.initNonuniformCatmullRom(c.x,h.x,d.x,f.x,p,x,g),Fh.initNonuniformCatmullRom(c.y,h.y,d.y,f.y,p,x,g),Oh.initNonuniformCatmullRom(c.z,h.z,d.z,f.z,p,x,g)}else this.curveType==="catmullrom"&&(Uh.initCatmullRom(c.x,h.x,d.x,f.x,this.tension),Fh.initCatmullRom(c.y,h.y,d.y,f.y,this.tension),Oh.initCatmullRom(c.z,h.z,d.z,f.z,this.tension));return n.set(Uh.calc(l),Fh.calc(l),Oh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Og(i,t){let e=1-i;return e*e*t}function Bg(i,t){return 2*(1-i)*i*t}function zg(i,t){return i*i*t}function Oa(i,t,e,n){return Og(i,t)+Bg(i,e)+zg(i,n)}function kg(i,t){let e=1-i;return e*e*e*t}function Vg(i,t){let e=1-i;return 3*e*e*i*t}function Gg(i,t){return 3*(1-i)*i*i*t}function Hg(i,t){return i*i*i*t}function Ba(i,t,e,n,s){return kg(i,t)+Vg(i,e)+Gg(i,n)+Hg(i,s)}var ac=class extends mi{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ba(t,s.x,r.x,a.x,o.x),Ba(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends mi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ba(t,s.x,r.x,a.x,o.x),Ba(t,s.y,r.y,a.y,o.y),Ba(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends mi{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends mi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends mi{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends mi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y),Oa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(bp(o,l.x,c.x,f.x,h.x),bp(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}},Wg=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Jr,CubicBezierCurve:ac,CubicBezierCurve3:oc,EllipseCurve:io,LineCurve:lc,LineCurve3:cc,QuadraticBezierCurve:fc,QuadraticBezierCurve3:so,SplineCurve:Kr});var ro=class i extends $e{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=xe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,h=new F,d=new Ot,m=new F,p=new F,x=new F,g=0,u=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,m.x=u*1,m.y=-g,m.z=u*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,u=t[v+1].y-t[v].y,m.x=u*1,m.y=-g,m.z=u*0,p.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(p)}for(let v=0;v<=e;v++){let A=n+v*f*s,b=Math.sin(A),E=Math.cos(A);for(let M=0;M<=t.length-1;M++){h.x=t[M].x*b,h.y=t[M].y,h.z=t[M].x*E,a.push(h.x,h.y,h.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);let _=l[3*M+0]*b,S=l[3*M+1],L=l[3*M+0]*E;c.push(_,S,L)}}for(let v=0;v<e;v++)for(let A=0;A<t.length-1;A++){let b=A+v*t.length,E=b,M=b+t.length,_=b+t.length+1,S=b+1;r.push(E,M,S),r.push(_,S,M)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ao=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,d=e/l,m=[],p=[],x=[],g=[];for(let u=0;u<f;u++){let v=u*d-a;for(let A=0;A<c;A++){let b=A*h-r;p.push(b,-v,0),x.push(0,0,1),g.push(A/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){let A=v+c*u,b=v+c*(u+1),E=v+1+c*(u+1),M=v+1+c*u;m.push(A,b,M),m.push(b,E,M)}this.setIndex(m),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},fr=class i extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],f=[],h=t,d=(e-t)/s,m=new F,p=new Ot;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let u=r+g/n*a;m.x=h*Math.cos(u),m.y=h*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,f.push(p.x,p.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let u=0;u<n;u++){let v=u+g,A=v,b=v+n+1,E=v+n+2,M=v+1;o.push(A,b,M),o.push(b,E,M)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ls=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new F,d=new F,m=[],p=[],x=[],g=[];for(let u=0;u<=n;u++){let v=[],A=u/n,b=a+A*o,E=t*Math.cos(b),M=Math.sqrt(t*t-E*E),_=0;u===0&&a===0?_=.5/e:u===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let L=S/e,C=s+L*r;h.x=-M*Math.cos(C),h.y=E,h.z=M*Math.sin(C),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(L+_,1-A),v.push(c++)}f.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){let A=f[u][v+1],b=f[u][v],E=f[u+1][v],M=f[u+1][v+1];(u!==0||a>0)&&m.push(A,b,M),(u!==n-1||l<Math.PI)&&m.push(b,E,M)}this.setIndex(m),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oo=class i extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],h=[],d=new F,m=new F,p=new F;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let u=0;u<=s;u++){let v=u/s*r;m.x=(t+e*Math.cos(g))*Math.cos(v),m.y=(t+e*Math.cos(g))*Math.sin(v),m.z=e*Math.sin(g),c.push(m.x,m.y,m.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(m,d).normalize(),f.push(p.x,p.y,p.z),h.push(u/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let u=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,b=(s+1)*x+g;l.push(u,v,b),l.push(v,A,b)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var lo=class i extends $e{constructor(t=new so(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new Ot,f=new F,h=[],d=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(m,2));function x(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),v(),u()}function g(A){f=t.getPointAt(A/e,f);let b=a.normals[A],E=a.binormals[A];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);l.x=L*b.x+S*E.x,l.y=L*b.y+S*E.y,l.z=L*b.z+S*E.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,h.push(o.x,o.y,o.z)}}function u(){for(let A=1;A<=e;A++)for(let b=1;b<=s;b++){let E=(s+1)*(A-1)+(b-1),M=(s+1)*A+(b-1),_=(s+1)*A+b,S=(s+1)*(A-1)+b;p.push(E,M,S),p.push(M,_,S)}}function v(){for(let A=0;A<=e;A++)for(let b=0;b<=s;b++)c.x=A/e,c.y=b/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mp(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function Mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var g0={clone:xr,merge:Hn},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=Xg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hc=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ui=class extends Ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dc=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-n;break;case Hh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*n-e;break;case Hh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,u=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-m)*g+(1.5+m)*x+.5*p,b=m*g-m*x;for(let E=0;E!==o;++E)r[E]=u*a[f+E]+v*a[c+E]+A*a[l+E]+b*a[h+E];return r}},mc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*f;return r}},gc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,m=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],u=m*d+p*2,v=h[u],A=h[u+1],b=t*d+p*2,E=f[b],M=f[b+1],_=Zg(n,e,v,E,s);r[p]=x0(_,x,A,M,g)}return r}};function x0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=x0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Nl(t.settings)&&(n.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case Zl:e=this.InterpolantFactoryMethodLinear;break;case Bl:e=this.InterpolantFactoryMethodSmooth;break;case kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Nl(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Nl(this.settings)&&(wp(this.settings.inTangents,t),wp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&dg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,d=h-n,m=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[d+p]||x!==e[m+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[h+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Zl;var Ns=class extends oi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=za;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="color";var _c=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="number";var vc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},co=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends oi{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=za;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],p=c[h+1];if(m.global&&(m.lastIndex=0),m.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},y0=new Mc,Sc=class{constructor(t){this.manager=t!==void 0?t:y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fs=class extends fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bh=new re,Tp=new F,Ap=new F,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ap),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ul=new F,Fl=new $n,Xi=new F,ho=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ul,Fl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ul,Fl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Fl,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new F,Ep=new Ot,Cp=new Ot,Dn=class extends ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ch*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(ch*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Ep,Cp),e.subVectors(Cp,Ep)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ch*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hr=class extends ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xh=class extends wc{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Or=-90,Br=1,jr=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Or,Br,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Or,Br,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Or,Br,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Or,Br,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Or,Br,t,e);l.layers=this.layers,this.add(l);let c=new Dn(Or,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sd="\\[\\]\\.:\\/",Jg=new RegExp("["+Sd+"]","g"),wd="[^"+Sd+"]",Kg="[^"+Sd.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",wd),Qg=/(WCOD+)?/.source.replace("WCOD",Kg),t1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),e1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),n1=new RegExp("^"+jg+Qg+t1+e1+"$"),i1=["material","materials","bones","map"],Ol=["__proto__","constructor","prototype"],qh=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=n1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ol.includes(n)||Ol.includes(e.objectIndex)||Ol.includes(s)||Ol.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=qh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _2=new Float32Array(1);var Rp=new re,Bs=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Rp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rp),this}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(Pp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$h(t[s],this,n,e);return n.sort(Pp),n}};function Pp(i,t){return i.distance-t.distance}function $h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)$h(r[a],t,e,!0)}}var Pd=class Pd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Pd.prototype.isMatrix2=!0;var Yh=Pd;function Td(i,t,e,n){let s=s1(n);switch(e){case ud:return i*t;case Lc:return i*t/s.components*s.byteLength;case Dc:return i*t/s.components*s.byteLength;case Vs:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case pd:return i*t*3/s.components*s.byteLength;case xi:return i*t*4/s.components*s.byteLength;case Uc:return i*t*4/s.components*s.byteLength;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case kc:case Vc:case Hc:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:case vo:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ef:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case af:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case of:case lf:case cf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ff:case hf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bo:case df:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s1(i){switch(i){case ti:case cd:return{byteLength:1,components:1};case ea:case fd:case Oi:return{byteLength:2,components:1};case Pc:case Ic:return{byteLength:2,components:4};case Fi:case Rc:case ei:return{byteLength:4,components:1};case hd:case dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function k0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a1(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,d=f.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,f){let h=c.array,d=c.updateRanges;if(i.bindBuffer(f,l),d.length===0)i.bufferSubData(f,0,h);else{d.sort(s);let m=0;for(let p=1;p<d.length;p++){let x=d[m],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++m,d[m]=g)}d.length=m+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var o1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u1=`#ifdef USE_AOMAP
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
#endif`,p1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m1=`#ifdef USE_BATCHING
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
#endif`,g1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v1=`#ifdef USE_IRIDESCENCE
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
#endif`,b1=`#ifdef USE_BUMPMAP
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
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P1=`#define PI 3.141592653589793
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
} // validated`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F1="gl_FragColor = linearToOutputTexel( gl_FragColor );",O1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$1=`#ifdef USE_GRADIENTMAP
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
}`,Y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j1=`#ifdef USE_ANISOTROPY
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
#endif`,Q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ix=`PhysicalMaterial material;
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
#endif`,sx=`uniform sampler2D dfgLUT;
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
}`,rx=`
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
#endif`,ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gx=`#if defined( USE_POINTS_UV )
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
#endif`,xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,Sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rx=`#ifdef USE_NORMALMAP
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
#endif`,Px=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,qx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oy=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,by=`uniform vec3 diffuse;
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Cy=`#define PHONG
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
}`,Ry=`#define PHONG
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
}`,Py=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Dy=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:o1,alphahash_pars_fragment:l1,alphamap_fragment:c1,alphamap_pars_fragment:f1,alphatest_fragment:h1,alphatest_pars_fragment:d1,aomap_fragment:u1,aomap_pars_fragment:p1,batching_pars_vertex:m1,batching_vertex:g1,begin_vertex:x1,beginnormal_vertex:y1,bsdfs:_1,iridescence_fragment:v1,bumpmap_pars_fragment:b1,clipping_planes_fragment:M1,clipping_planes_pars_fragment:S1,clipping_planes_pars_vertex:w1,clipping_planes_vertex:T1,color_fragment:A1,color_pars_fragment:E1,color_pars_vertex:C1,color_vertex:R1,common:P1,defaultnormal_vertex:I1,displacementmap_pars_vertex:L1,displacementmap_vertex:D1,emissivemap_fragment:N1,emissivemap_pars_fragment:U1,colorspace_fragment:F1,colorspace_pars_fragment:O1,envmap_fragment:B1,envmap_common_pars_fragment:z1,envmap_pars_fragment:k1,envmap_pars_vertex:V1,envmap_physical_pars_fragment:j1,envmap_vertex:G1,fog_vertex:H1,fog_pars_vertex:W1,fog_fragment:X1,fog_pars_fragment:q1,gradientmap_pars_fragment:$1,lightmap_pars_fragment:Y1,lights_lambert_fragment:Z1,lights_lambert_pars_fragment:J1,lights_pars_begin:K1,lights_toon_fragment:Q1,lights_toon_pars_fragment:tx,lights_phong_fragment:ex,lights_phong_pars_fragment:nx,lights_physical_fragment:ix,lights_physical_pars_fragment:sx,lights_fragment_begin:rx,lights_fragment_maps:ax,lights_fragment_end:ox,lightprobes_pars_fragment:lx,logdepthbuf_fragment:cx,logdepthbuf_pars_fragment:fx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:dx,map_fragment:ux,map_pars_fragment:px,map_particle_fragment:mx,map_particle_pars_fragment:gx,metalnessmap_fragment:xx,metalnessmap_pars_fragment:yx,morphinstance_vertex:_x,morphcolor_vertex:vx,morphnormal_vertex:bx,morphtarget_pars_vertex:Mx,morphtarget_vertex:Sx,normal_fragment_begin:wx,normal_fragment_maps:Tx,normal_pars_fragment:Ax,normal_pars_vertex:Ex,normal_vertex:Cx,normalmap_pars_fragment:Rx,clearcoat_normal_fragment_begin:Px,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Lx,iridescence_pars_fragment:Dx,opaque_fragment:Nx,packing:Ux,premultiplied_alpha_fragment:Fx,project_vertex:Ox,dithering_fragment:Bx,dithering_pars_fragment:zx,roughnessmap_fragment:kx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Hx,shadowmap_vertex:Wx,shadowmask_pars_fragment:Xx,skinbase_vertex:qx,skinning_pars_vertex:$x,skinning_vertex:Yx,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:Kx,tonemapping_fragment:jx,tonemapping_pars_fragment:Qx,transmission_fragment:ty,transmission_pars_fragment:ey,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:ay,background_frag:oy,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:fy,cube_frag:hy,depth_vert:dy,depth_frag:uy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:yy,linedashed_frag:_y,meshbasic_vert:vy,meshbasic_frag:by,meshlambert_vert:My,meshlambert_frag:Sy,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ey,meshphong_vert:Cy,meshphong_frag:Ry,meshphysical_vert:Py,meshphysical_frag:Iy,meshtoon_vert:Ly,meshtoon_frag:Dy,points_vert:Ny,points_frag:Uy,shadow_vert:Fy,shadow_frag:Oy,sprite_vert:By,sprite_frag:zy},wo=class extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:ur});r.uniforms.tEquirect.value=e;let a=new Ke(s,r),o=e.minFilter;return e.minFilter===mr&&(e.minFilter=qn),new jr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Ke(new Is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ms||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yf(i,t,e){return new wo(i,{minFilter:mr,generateMipmaps:t,type:Oi,colorSpace:ka,depthBuffer:e})}function sa(i,t,e){return new Zn({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Un,blending:ur,depthTest:!1,depthWrite:!1})}function _0(i){return sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(i){return sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ky=256,b0=256,Vy=512,Dd=class{constructor(t){this._cubeMapGenerator=new xf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pf(6/r),16),ky),o=Math.min(2*a,b0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yf(a,!1,!1),n.texture.minFilter=qn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gy());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ms||t.mapping===ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pf(s),b0),Vy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gy(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ts={basic:{uniforms:Hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Hn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Hn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Hn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Hn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Hn([Dt.points,Dt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Hn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Hn([Dt.common,Dt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Hn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Hn([Dt.sprite,Dt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Hn([Dt.common,Dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Hn([Dt.lights,Dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ts.physical={uniforms:Hn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var mf={r:0,b:0,g:0},Hy=new re,V0=new jt;V0.set(-1,0,0,0,1,0,0,0,1);function Wy(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,f=null,h=0,d=null,m=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ms||_===ks||_===po||_===mo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,_=m.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},m.set(E,_));let S=E.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Dd(i)),_.renderTarget=p.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function u(E){let M=!1,_=x(E);_===null?A(a,o):_&&_.isColor&&(A(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ke(new Is(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:xr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(V0),c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Be,(f!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ke(new ao(2,2),new Zn({name:"BackgroundMaterial",uniforms:xr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Te.getTransfer(_.colorSpace)!==Be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,M){E.getRGB(mf,Md(i)),e.buffers.color.setClear(mf.r,mf.g,mf.b,M,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:u,addToRenderList:v,dispose:b}}function Xy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(B,G,O,H,J){let N=!1,U=h(B,H,O,G);r!==U&&(r=U,c(r.object)),N=m(B,H,O,J),N&&p(B,H,O,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,b(B,G,O,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function h(B,G,O,H){let J=H.wireframe===!0,N=n[G.id];N===void 0&&(N={},n[G.id]=N);let U=B.isInstancedMesh===!0?B.id:0,X=N[U];X===void 0&&(X={},N[U]=X);let W=X[O.id];W===void 0&&(W={},X[O.id]=W);let K=W[J];return K===void 0&&(K=d(l()),W[J]=K),K}function d(B){let G=[],O=[],H=[];for(let J=0;J<e;J++)G[J]=0,O[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:H,object:B,attributes:{},index:null}}function m(B,G,O,H){let J=r.attributes,N=G.attributes,U=0,X=O.getAttributes();for(let W in X)if(X[W].location>=0){let ft=J[W],q=N[W];if(q===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(q=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(q=B.instanceColor)),ft===void 0||ft.attribute!==q||q&&ft.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==H}function p(B,G,O,H){let J={},N=G.attributes,U=0,X=O.getAttributes();for(let W in X)if(X[W].location>=0){let ft=N[W];ft===void 0&&(W==="instanceMatrix"&&B.instanceMatrix&&(ft=B.instanceMatrix),W==="instanceColor"&&B.instanceColor&&(ft=B.instanceColor));let q={};q.attribute=ft,ft&&ft.data&&(q.data=ft.data),J[W]=q,U++}r.attributes=J,r.attributesNum=U,r.index=H}function x(){let B=r.newAttributes;for(let G=0,O=B.length;G<O;G++)B[G]=0}function g(B){u(B,0)}function u(B,G){let O=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;O[B]=1,H[B]===0&&(i.enableVertexAttribArray(B),H[B]=1),J[B]!==G&&(i.vertexAttribDivisor(B,G),J[B]=G)}function v(){let B=r.newAttributes,G=r.enabledAttributes;for(let O=0,H=G.length;O<H;O++)G[O]!==B[O]&&(i.disableVertexAttribArray(O),G[O]=0)}function A(B,G,O,H,J,N,U){U===!0?i.vertexAttribIPointer(B,G,O,J,N):i.vertexAttribPointer(B,G,O,H,J,N)}function b(B,G,O,H){x();let J=H.attributes,N=O.getAttributes(),U=G.defaultAttributeValues;for(let X in N){let W=N[X];if(W.location>=0){let K=J[X];if(K===void 0&&(X==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),X==="instanceColor"&&B.instanceColor&&(K=B.instanceColor)),K!==void 0){let ft=K.normalized,q=K.itemSize,j=t.get(K);if(j===void 0)continue;let I=j.buffer,ct=j.type,ot=j.bytesPerElement,Pt=ct===i.INT||ct===i.UNSIGNED_INT||K.gpuType===Rc;if(K.isInterleavedBufferAttribute){let mt=K.data,Nt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,$t=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let zt=0;zt<W.locationSize;zt++)u(W.location+zt,mt.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let zt=0;zt<W.locationSize;zt++)g(W.location+zt);i.bindBuffer(i.ARRAY_BUFFER,I);for(let zt=0;zt<W.locationSize;zt++)A(W.location+zt,q/W.locationSize,ct,ft,Nt*ot,($t+q/W.locationSize*zt)*ot,Pt)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)u(W.location+mt,K.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt);i.bindBuffer(i.ARRAY_BUFFER,I);for(let mt=0;mt<W.locationSize;mt++)A(W.location+mt,q/W.locationSize,ct,ft,q*ot,q/W.locationSize*mt*ot,Pt)}}else if(U!==void 0){let ft=U[X];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(W.location,ft);break;case 3:i.vertexAttrib3fv(W.location,ft);break;case 4:i.vertexAttrib4fv(W.location,ft);break;default:i.vertexAttrib1fv(W.location,ft)}}}}v()}function E(){L();for(let B in n){let G=n[B];for(let O in G){let H=G[O];for(let J in H){let N=H[J];for(let U in N)f(N[U].object),delete N[U];delete H[J]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let O in G){let H=G[O];for(let J in H){let N=H[J];for(let U in N)f(N[U].object),delete N[U];delete H[J]}}delete n[B.id]}function _(B){for(let G in n){let O=n[G];for(let H in O){let J=O[H];if(J[B.id]===void 0)continue;let N=J[B.id];for(let U in N)f(N[U].object),delete N[U];delete J[B.id]}}}function S(B){for(let G in n){let O=n[G],H=B.isInstancedMesh===!0?B.id:0,J=O[H];if(J!==void 0){for(let N in J){let U=J[N];for(let X in U)f(U[X].object),delete U[X];delete J[N]}delete O[H],Object.keys(O).length===0&&delete n[G]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function qy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $y(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==xi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ti&&_!==ei&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Kt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:b,maxSamples:E,samples:M}}function Yy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Di,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||n!==0||s;return s=d,n=h.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,m){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,u=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let v=r?0:n,A=v*4,b=u.clippingState||null;l.value=b,b=f(p,d,A,m);for(let E=0;E!==A;++E)b[E]=e[E];u.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,m,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let u=m+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let A=0,b=m;A!==x;++A,b+=4)a.copy(h[A]).applyMatrix4(v,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var M0=256,Zy=3,Jy=20,G0=256,H0=16,Ky=3,jy=new F,Qy=new qt,_f=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=jy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Qy));let g=new jr(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(M0,pf(t))}_fromTexture(t,e){t.mapping===ms||t.mapping===ks?this._setSize(t.image.length===0?M0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yf(t,!1,!1),n=Math.log2(t)-Zy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t_(),this._integrationMaterial=e_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/H0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ky)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(G0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function t_(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G0}u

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
	`)}function e_(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:H0}},`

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
	`)}function n_(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function i_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?a(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===po||m===mo)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new wo(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,p=m===po||m===mo,x=m===ms||m===ks;if(p||x){let g=e.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return n===null&&(n=new _f(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new _f(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,m){return m===po?d.mapping=ms:m===mo&&(d.mapping=ks),d}function l(d){let m=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&m++;return m===p}function c(d){let m=d.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function f(d){let m=d.target;m.removeEventListener("dispose",f);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function s_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("WebGLRenderer: "+n+" extension not supported."),s}}}function r_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,u=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,A=g.count>=65535?Xa:lr,b=new A(Math.ceil(v/3)*6,1),E=b.array;if(x!==null){let _=x.array;u=x.version;for(let S=0,L=0;S<v;S+=3){let C=_[S+0],B=_[S+1],G=_[S+2];E[L++]=C,E[L++]=B,E[L++]=B,E[L++]=G,E[L++]=G,E[L++]=C}}else{u=g.version;for(let _=0,S=0;_<v;_+=3){let L=_+0,C=_+1,B=_+2;E[S++]=L,E[S++]=C,E[S++]=C,E[S++]=B,E[S++]=B,E[S++]=L}}b.version=u;let M=r.get(p);M&&t.remove(M),r.set(p,b)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function m(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:d,dispose:m}}function a_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),e.update(d,n,1)}function c(h,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,h*a,m),e.update(d,n,m))}function f(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,m);let x=0;for(let g=0;g<m;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function o_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function l_(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,d=n.get(o);if(d===void 0||d.count!==h){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;m===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let b=o.attributes.position.count*A,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*E*4*h),_=new Ha(M,b,E,h);_.type=ei,_.needsUpdate=!0;let S=A*4;for(let C=0;C<h;C++){let B=g[C],G=u[C],O=v[C],H=b*E*4*C;for(let J=0;J<B.count;J++){let N=J*S;m===!0&&(s.fromBufferAttribute(B,J),M[H+N+0]=s.x,M[H+N+1]=s.y,M[H+N+2]=s.z,M[H+N+3]=0),p===!0&&(s.fromBufferAttribute(G,J),M[H+N+4]=s.x,M[H+N+5]=s.y,M[H+N+6]=s.z,M[H+N+7]=0),x===!0&&(s.fromBufferAttribute(O,J),M[H+N+8]=s.x,M[H+N+9]=s.y,M[H+N+10]=s.z,M[H+N+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Ot(b,E)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let p=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function c_(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return d}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var f_={[ed]:"LINEAR_TONE_MAPPING",[nd]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[sd]:"ACES_FILMIC_TONE_MAPPING",[ad]:"AGX_TONE_MAPPING",[uo]:"NEUTRAL_TONE_MAPPING",[rd]:"CUSTOM_TONE_MAPPING"};function h_(i,t,e,n,s,r){let a=new ai(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new $e;f.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ae([0,2,0,0,2,0],2));let h=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(f,h),m=new hr(-1,1,1,-1,0,1),p=null,x=null,g=!1,u,v=null,A=[],b=!1,E=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let S=0;S<A.length;S++){let L=A[S];L.setSize&&L.setSize(M,_)}},this.setEffects=function(M){A=M,b=A.length>0&&A[0].isRenderPass===!0;let _=a.width,S=a.height;A.length>0&&o===null&&(o=new ai(_,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new ai(_,S,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ps(_,S),r===!0&&(c.format=ji,c.type=gr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<A.length;C++){let B=A[C];B.setSize&&B.setSize(_,S),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,_){if(g||M.toneMapping===Ki&&A.length===0)return!1;if(v=_,_!==null){let S=_.width,L=_.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return b===!1&&M.setRenderTarget(a),u=M.toneMapping,M.toneMapping=Ki,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=u,g=!0;let _=performance.now(),S=(_-E)/1e3;E=_;let L=a,C=o;for(let B=0;B<A.length;B++){let G=A[B];G.enabled!==!1&&(G.render(M,C,L,S),G.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,h.defines={},Te.getTransfer(p)===Be&&(h.defines.SRGB_TRANSFER="");let B=f_[x];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(v),M.render(d,m),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var W0=new Yn,X0=new ps(1,1),q0=new to(1),$0=new Ha,Y0=new Ql,Z0=new ja,S0=[],w0=[],T0=new Float32Array(16),A0=new Float32Array(9),E0=new Float32Array(4);function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bf(i,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function g_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;E0.set(n),i.uniformMatrix2fv(this.addr,!1,E0),Sn(e,n)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;A0.set(n),i.uniformMatrix3fv(this.addr,!1,A0),Sn(e,n)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;T0.set(n),i.uniformMatrix4fv(this.addr,!1,T0),Sn(e,n)}}function __(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function S_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function Mf(i){return i.version===0&&(i.compareFunction=xd,i.needsUpdate=!0),i}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mf(X0):r=W0,e.setTexture2D(t||r,s)}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Y0,s)}function R_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mf(q0):r=Z0,e.setTextureCube(t||r,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$0,s)}function I_(i){switch(i){case 5126:return d_;case 35664:return u_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return b_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return w_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return E_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return P_}}function L_(i,t){i.uniform1fv(this.addr,t)}function D_(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function N_(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function U_(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function F_(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O_(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function B_(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function z_(i,t){i.uniform1iv(this.addr,t)}function k_(i,t){i.uniform2iv(this.addr,t)}function V_(i,t){i.uniform3iv(this.addr,t)}function G_(i,t){i.uniform4iv(this.addr,t)}function H_(i,t){i.uniform1uiv(this.addr,t)}function W_(i,t){i.uniform2uiv(this.addr,t)}function X_(i,t){i.uniform3uiv(this.addr,t)}function q_(i,t){i.uniform4uiv(this.addr,t)}function $_(i,t,e){let n=this.cache,s=t.length,r=bf(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mf(X0):a=W0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Y_(i,t,e){let n=this.cache,s=t.length,r=bf(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Y0,r[a])}function Z_(i,t,e){let n=this.cache,s=t.length,r=bf(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mf(q0):a=Z0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=bf(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$0,r[a])}function K_(i){switch(i){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return O_;case 35676:return B_;case 5124:case 35670:return z_;case 35667:case 35671:return k_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return H_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return $_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return J_}}var Nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},Ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K_(e.type)}},Fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Id=/(\w+)(\])?(\[|\.)?/g;function C0(i,t){i.seq.push(t),i.map[t.id]=t}function j_(i,t,e){let n=i.name,s=n.length;for(Id.lastIndex=0;;){let r=Id.exec(n),a=Id.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){C0(e,c===void 0?new Nd(o,i,t):new Ud(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Fd(o),C0(e,h)),e=h}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);j_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function R0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Q_=37297,tv=0;function ev(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var P0=new jt;function nv(i){Te._getMatrix(P0,Te.workingColorSpace,i);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Va:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function I0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(t),o)}else return r}function iv(i,t){let e=nv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[ed]:"Linear",[nd]:"Reinhard",[id]:"Cineon",[sd]:"ACESFilmic",[ad]:"AgX",[uo]:"Neutral",[rd]:"Custom"};function rv(i,t){let e=sv[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gf=new F;function av(){Te.getLuminanceCoefficients(gf);let i=gf.x.toFixed(4),t=gf.y.toFixed(4),e=gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function lv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function So(i){return i!==""}function L0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function D0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Od(i){return i.replace(fv,hv)}function hv(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Od(e)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N0(i){return i.replace(dv,uv)}function uv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var pv={[dr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function mv(i){return pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[ks]:"ENVMAP_MODE_REFRACTION"};function xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[jp]:"ENVMAP_BLENDING_MIX",[Qp]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function vv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=mv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xv(e),h=_v(e),d=ov(e),m=lv(r),p=s.createProgram(),x,g,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(So).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(So).join(`
`),g.length>0&&(g+=`
`)):(x=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),g=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?ge.tonemapping_pars_fragment:"",e.toneMapping!==Ki?rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,iv("linearToOutputTexel",e.outputColorSpace),av(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),a=Od(a),a=L0(a,e),a=D0(a,e),o=Od(o),o=L0(o,e),o=D0(o,e),a=N0(a),o=N0(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===yd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=u+x+a,A=u+g+o,b=R0(s,s.VERTEX_SHADER,v),E=R0(s,s.FRAGMENT_SHADER,A);s.attachShader(p,b),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(E)||"",H=B.trim(),J=G.trim(),N=O.trim(),U=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,E);else{let W=I0(s,b,"vertex"),K=I0(s,E,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+W+`
`+K)}else H!==""?Kt("WebGLProgram: Program Info Log:",H):(J===""||N==="")&&(X=!1);X&&(C.diagnostics={runnable:U,programLog:H,vertexShader:{log:J,prefix:x},fragmentShader:{log:N,prefix:g}})}s.deleteShader(b),s.deleteShader(E),_=new ia(s,p),S=cv(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Q_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=E,this}var bv=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zd(t),e.set(t,n)),n}},zd=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function Mv(i){return i===Vs||i===vo||i===bo}function Sv(i,t,e,n,s,r){let a=new Wr,o=new Bd,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,L,C,B,G){let O=C.fog,H=B.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||J,N),X=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let K=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ft=K!==void 0?K.length:0,q=0;H.morphAttributes.position!==void 0&&(q=1),H.morphAttributes.normal!==void 0&&(q=2),H.morphAttributes.color!==void 0&&(q=3);let j,I,ct,ot;if(X){let Lt=ts[X];j=Lt.vertexShader,I=Lt.fragmentShader}else{j=_.vertexShader,I=_.fragmentShader;let Lt=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,Lt,me),ct=Lt.id,ot=me.id}let Pt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Nt=B.isInstancedMesh===!0,$t=B.isBatchedMesh===!0,zt=!!_.map,ce=!!_.matcap,Ne=!!U,wt=Ne&&U.isPMREMTexture===!0,Ee=!!_.aoMap,Pe=!!_.lightMap,Fe=!!_.bumpMap&&_.wireframe===!1,Yt=!!_.normalMap,oe=!!_.displacementMap,Ie=!!_.emissiveMap,fe=!!_.metalnessMap,Le=!!_.roughnessMap,Ve=_.anisotropy>0,k=_.clearcoat>0,di=_.diffuseRoughness>0,nn=_.dispersion>0,sn=_.retroreflectivity>0,Tt=_.iridescence>0,_n=_.sheen>0,ee=_.transmission>0,le=Ve&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,w=k&&!!_.clearcoatNormalMap,$=k&&!!_.clearcoatRoughnessMap,ht=di&&!!_.diffuseRoughnessMap,lt=Tt&&!!_.iridescenceMap,Mt=Tt&&!!_.iridescenceThicknessMap,At=_n&&!!_.sheenColorMap,st=_n&&!!_.sheenRoughnessMap,rt=!!_.specularMap,St=!!_.specularColorMap,kt=!!_.specularIntensityMap,D=ee&&!!_.transmissionMap,nt=ee&&!!_.thicknessMap,dt=!!_.gradientMap,_t=!!_.alphaMap,Rt=_.alphaTest>0,It=!!_.alphaHash,ne=!!_.extensions,ut=Ki;_.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let de=wt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Xt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:I,defines:_.defines,customVertexShaderID:ct,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:$t,batchingColor:$t&&B._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&B.instanceColor!==null,instancingMorph:Nt&&B.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:ce,envMap:Ne,envMapMode:Ne&&U.mapping,envMapPMREM:wt,envMapMaxLod:wt?de.length-1:null,envMapSize:wt?de[0].width:null,aoMap:Ee,lightMap:Pe,bumpMap:Fe,normalMap:Yt,displacementMap:oe,emissiveMap:Ie,normalMapObjectSpace:Yt&&_.normalMapType===i0,normalMapTangentSpace:Yt&&_.normalMapType===uf,packedNormalMap:Yt&&_.normalMapType===uf&&Mv(_.normalMap.format),metalnessMap:fe,roughnessMap:Le,anisotropy:Ve,anisotropyMap:le,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:di,diffuseRoughnessMap:ht,dispersion:nn,retroreflection:sn,iridescence:Tt,iridescenceMap:lt,iridescenceThicknessMap:Mt,sheen:_n,sheenColorMap:At,sheenRoughnessMap:st,specularMap:rt,specularColorMap:St,specularIntensityMap:kt,transmission:ee,transmissionMap:D,thicknessMap:nt,gradientMap:dt,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Rt,alphaHash:It,combine:_.combine,mapUv:zt&&m(_.map.channel),aoMapUv:Ee&&m(_.aoMap.channel),lightMapUv:Pe&&m(_.lightMap.channel),bumpMapUv:Fe&&m(_.bumpMap.channel),normalMapUv:Yt&&m(_.normalMap.channel),displacementMapUv:oe&&m(_.displacementMap.channel),emissiveMapUv:Ie&&m(_.emissiveMap.channel),metalnessMapUv:fe&&m(_.metalnessMap.channel),roughnessMapUv:Le&&m(_.roughnessMap.channel),anisotropyMapUv:le&&m(_.anisotropyMap.channel),clearcoatMapUv:R&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:st&&m(_.sheenRoughnessMap.channel),specularMapUv:rt&&m(_.specularMap.channel),specularColorMapUv:St&&m(_.specularColorMap.channel),specularIntensityMapUv:kt&&m(_.specularIntensityMap.channel),transmissionMapUv:D&&m(_.transmissionMap.channel),thicknessMapUv:nt&&m(_.thicknessMap.channel),alphaMapUv:_t&&m(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Yt||Ve),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(zt||_t),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&Yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&Te.getTransfer(_.map.colorSpace)===Be,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&Te.getTransfer(_.emissiveMap.colorSpace)===Be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===gi,flipSided:_.side===Un,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(S,_),u(S,_)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function u(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=d[_.type],L;if(S){let C=ts[S];L=g0.clone(C.uniforms)}else L=_.uniforms;return L}function A(_,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new vv(i,S,_,s),c.push(L),f.set(S,L)),L}function b(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:M}}function wv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Tv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function F0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function O0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,p,x,g,u){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:m,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:u},i[t]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=g,v.group=u),t++,v}function l(d,m,p,x,g,u,v){v.reversedDepth===!0&&(g=-g);let A=o(d,m,p,x,g,u);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function c(d,m,p,x,g,u){let v=o(d,m,p,x,g,u);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function f(d,m){e.length>1&&e.sort(d||Tv),n.length>1&&n.sort(m||F0),s.length>1&&s.sort(m||F0)}function h(){for(let d=t,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Av(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new O0,i.set(n,[a])):s>=r.length?(a=new O0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new qt};break;case"SpotLight":e={position:new F,direction:new F,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Cv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Rv=0;function Pv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iv(i){let t=new Ev,e=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new re,a=new re;function o(c){let f=0,h=0,d=0,m=0,p=0,x=0,g=0,u=0,v=0,A=0,b=0,E=0,M=0,_=0,S=0,L=0;c.sort(Pv);for(let B=0,G=c.length;B<G;B++){let O=c[B],H=O.color,J=O.intensity,N=O.distance,U=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Vs?U=O.shadow.map.texture:U=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=H.r*J,h+=H.g*J,d+=H.b*J;else if(O.isSunLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,K=e.get(O);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=U;let ft=W.getViewportCount();for(let q=0;q<ft;q++)n.sunShadowMatrix[x+q]=W.getMatrix(q),n.sunShadowCascade[x+q]=W._cascadeData[q];x+=ft,p++}n.sun[m]=X,m++}else if(O.isDirectionalLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,K=e.get(O);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=U,n.directionalShadowMatrix[g]=O.shadow.matrix,E++}n.directional[g]=X,g++}else if(O.isSpotLight){let X=t.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(H).multiplyScalar(J),X.distance=N,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,n.spot[v]=X;let W=O.shadow;if(O.map&&(n.spotLightMap[S]=O.map,S++,W.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[v]=W.matrix,O.castShadow){let K=e.get(O);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=U,_++}v++}else if(O.isRectAreaLight){let X=t.get(O);X.color.copy(H).multiplyScalar(J),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),n.rectArea[A]=X,A++}else if(O.isPointLight){let X=t.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){let W=O.shadow,K=e.get(O);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[u]=K,n.pointShadowMap[u]=U,n.pointShadowMatrix[u]=O.shadow.matrix,M++}n.point[u]=X,u++}else if(O.isHemisphereLight){let X=t.get(O);X.skyColor.copy(O.color).multiplyScalar(J),X.groundColor.copy(O.groundColor).multiplyScalar(J),n.hemi[b]=X,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.sunLength!==m||C.directionalLength!==g||C.pointLength!==u||C.spotLength!==v||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=g,n.spot.length=v,n.rectArea.length=A,n.point.length=u,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,C.sunLength=m,C.directionalLength=g,C.pointLength=u,C.spotLength=v,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=S,n.version=Rv++)}function l(c,f){let h=0,d=0,m=0,p=0,x=0,g=0,u=f.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let b=c[v];if(b.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(u),h++}else if(b.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),d++}else if(b.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),p++}else if(b.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(u),a.identity(),r.copy(b.matrixWorld),r.premultiply(u),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(u),m++}else if(b.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:n}}function B0(i){let t=new Iv(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new B0(i),t.set(s,[o])):r>=a.length?(o=new B0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Fv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],z0=new re,Mo=new F,Ld=new F;function Ov(i,t,e){let n=new Ps,s=new Ot,r=new Ot,a=new Ue,o=new dc,l=new uc,c={},f=e.maxTextureSize,h={[zs]:Un,[Un]:zs,[gi]:gi},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new $e;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let u=this.type;this.render=function(M,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Dp&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ur),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=u!==this.type;O&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(J=>J.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,J=M.length;H<J;H++){let N=M[H],U=N.shadow;if(U===void 0){Kt("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let X=U.getFrameExtents();s.multiply(X),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,U.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=W,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Qr){if(N.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ai(s.x,s.y,{format:Vs,type:Oi,minFilter:qn,magFilter:qn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new ps(s.x,s.y,ei),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=Yi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an}else N.isPointLight?(U.map=new wo(s.x),U.map.depthTexture=new to(s.x,Fi)):(U.map=new ai(s.x,s.y),U.map.depthTexture=new ps(s.x,s.y,Fi)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=Yi,this.type===dr?(U.map.depthTexture.compareFunction=W?gd:md,U.map.depthTexture.minFilter=qn,U.map.depthTexture.magFilter=qn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=an,U.map.depthTexture.magFilter=an);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,S);let ft=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let q=0;q<K;q++){let j=U.getCamera(q);if(N.isPointLight){let I=U.camera,ct=U.matrix,ot=N.distance||I.far;ot!==I.far&&(I.far=ot,I.updateProjectionMatrix()),Mo.setFromMatrixPosition(N.matrixWorld),I.position.copy(Mo),Ld.copy(I.position),Ld.add(Uv[q]),I.up.copy(Fv[q]),I.lookAt(Ld),I.updateMatrixWorld(),ct.makeTranslation(-Mo.x,-Mo.y,-Mo.z),z0.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),U._frustum.setFromProjectionMatrix(z0,I.coordinateSystem,I.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,q),i.clear();else{q===0&&(i.setRenderTarget(U.map),i.clear());let I=U.getViewport(q);a.set(r.x*I.x,r.y*I.y,r.x*I.z,r.y*I.w),G.viewport(a)}n=U.getFrustum(q),b(_,S,j,N,ft,this.type)}U.isPointLightShadow!==!0&&this.type===Qr&&v(U,S),U.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(L,C,B)};function v(M,_){let S=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new ai(s.x,s.y,{format:Vs,type:Oi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,S,m,x,null)}function A(M,_,S,L){let C=null,B=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)C=B;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let G=C.uuid,O=_.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let J=H[O];J===void 0&&(J=C.clone(),H[O]=J,_.addEventListener("dispose",E)),C=J}if(C.visible=_.visible,C.wireframe=_.wireframe,L===Qr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:h[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=i.properties.get(C);G.light=S}return C}function b(M,_,S,L,C,B){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Qr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let H=t.update(M),J=M.material;if(Array.isArray(J)){let N=H.groups;for(let U=0,X=N.length;U<X;U++){let W=N[U],K=J[W.materialIndex];if(K&&K.visible){let ft=A(M,K,L,B);M.onBeforeShadow(i,M,_,S,H,ft,W),i.renderBufferDirect(S,null,H,ft,M,W),M.onAfterShadow(i,M,_,S,H,ft,W)}}}else if(J.visible){let N=A(M,J,L,B);M.onBeforeShadow(i,M,_,S,H,N,null),i.renderBufferDirect(S,null,H,N,M,null),M.onAfterShadow(i,M,_,S,H,N,null)}}let O=M.children;for(let H=0,J=O.length;H<J;H++)b(O[H],_,S,L,C,B)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let L=c[S],C=M.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Bv(i,t){function e(){let D=!1,nt=new Ue,dt=null,_t=new Ue(0,0,0,0);return{setMask:function(Rt){dt!==Rt&&!D&&(i.colorMask(Rt,Rt,Rt,Rt),dt=Rt)},setLocked:function(Rt){D=Rt},setClear:function(Rt,It,ne,ut,de){de===!0&&(Rt*=ut,It*=ut,ne*=ut),nt.set(Rt,It,ne,ut),_t.equals(nt)===!1&&(i.clearColor(Rt,It,ne,ut),_t.copy(nt))},reset:function(){D=!1,dt=null,_t.set(-1,0,0,0)}}}function n(){let D=!1,nt=!1,dt=null,_t=null,Rt=null;return{setReversed:function(It){if(nt!==It){let ne=t.get("EXT_clip_control");It?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),nt=It;let ut=Rt;Rt=null,this.setClear(ut)}},getReversed:function(){return nt},setTest:function(It){It?mt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(It){dt!==It&&!D&&(i.depthMask(It),dt=It)},setFunc:function(It){if(nt&&(It=p0[It]),_t!==It){switch(It){case kl:i.depthFunc(i.NEVER);break;case Vl:i.depthFunc(i.ALWAYS);break;case Gl:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case Xl:i.depthFunc(i.GREATER);break;case ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=It}},setLocked:function(It){D=It},setClear:function(It){Rt!==It&&(Rt=It,nt&&(It=1-It),i.clearDepth(It))},reset:function(){D=!1,dt=null,_t=null,Rt=null,nt=!1}}}function s(){let D=!1,nt=null,dt=null,_t=null,Rt=null,It=null,ne=null,ut=null,de=null;return{setTest:function(Xt){D||(Xt?mt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Xt){nt!==Xt&&!D&&(i.stencilMask(Xt),nt=Xt)},setFunc:function(Xt,Lt,me){(dt!==Xt||_t!==Lt||Rt!==me)&&(i.stencilFunc(Xt,Lt,me),dt=Xt,_t=Lt,Rt=me)},setOp:function(Xt,Lt,me){(It!==Xt||ne!==Lt||ut!==me)&&(i.stencilOp(Xt,Lt,me),It=Xt,ne=Lt,ut=me)},setLocked:function(Xt){D=Xt},setClear:function(Xt){de!==Xt&&(i.clearStencil(Xt),de=Xt)},reset:function(){D=!1,nt=null,dt=null,_t=null,Rt=null,It=null,ne=null,ut=null,de=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},d={},m=new WeakMap,p=[],x=null,g=!1,u=null,v=null,A=null,b=null,E=null,M=null,_=null,S=new qt(0,0,0),L=0,C=!1,B=null,G=null,O=null,H=null,J=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),U=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),U=X>=2);let K=null,ft={},q=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),I=new Ue().fromArray(q),ct=new Ue().fromArray(j);function ot(D,nt,dt,_t){let Rt=new Uint8Array(4),It=i.createTexture();i.bindTexture(D,It),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<dt;ne++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(nt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return It}let Pt={};Pt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(kr),Yt(!1),oe(Zh),mt(i.CULL_FACE),Pe(ur);function mt(D){f[D]!==!0&&(i.enable(D),f[D]=!0)}function Nt(D){f[D]!==!1&&(i.disable(D),f[D]=!1)}function $t(D,nt){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[D]===nt?!1:(i.bindFramebuffer(D,nt),d[D]=nt,!0)}function zt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function ce(D,nt){let dt=p,_t=!1;if(D){dt=m.get(nt),dt===void 0&&(dt=[],m.set(nt,dt));let Rt=D.textures;if(dt.length!==Rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,ne=Rt.length;It<ne;It++)dt[It]=i.COLOR_ATTACHMENT0+It;dt.length=Rt.length,_t=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(dt)}function Ne(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let wt={[pr]:i.FUNC_ADD,[Up]:i.FUNC_SUBTRACT,[Fp]:i.FUNC_REVERSE_SUBTRACT};wt[Op]=i.MIN,wt[Bp]=i.MAX;let Ee={[zp]:i.ZERO,[kp]:i.ONE,[Vp]:i.SRC_COLOR,[Qh]:i.SRC_ALPHA,[$p]:i.SRC_ALPHA_SATURATE,[Xp]:i.DST_COLOR,[Hp]:i.DST_ALPHA,[Gp]:i.ONE_MINUS_SRC_COLOR,[td]:i.ONE_MINUS_SRC_ALPHA,[qp]:i.ONE_MINUS_DST_COLOR,[Wp]:i.ONE_MINUS_DST_ALPHA,[Yp]:i.CONSTANT_COLOR,[Zp]:i.ONE_MINUS_CONSTANT_COLOR,[Jp]:i.CONSTANT_ALPHA,[Kp]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(D,nt,dt,_t,Rt,It,ne,ut,de,Xt){if(D===ur){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),D!==Np){if(D!==u||Xt!==C){if((v!==pr||E!==pr)&&(i.blendEquation(i.FUNC_ADD),v=pr,E=pr),Xt)switch(D){case ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",D);break}else switch(D){case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",D);break}A=null,b=null,M=null,_=null,S.set(0,0,0),L=0,u=D,C=Xt}return}Rt=Rt||nt,It=It||dt,ne=ne||_t,(nt!==v||Rt!==E)&&(i.blendEquationSeparate(wt[nt],wt[Rt]),v=nt,E=Rt),(dt!==A||_t!==b||It!==M||ne!==_)&&(i.blendFuncSeparate(Ee[dt],Ee[_t],Ee[It],Ee[ne]),A=dt,b=_t,M=It,_=ne),(ut.equals(S)===!1||de!==L)&&(i.blendColor(ut.r,ut.g,ut.b,de),S.copy(ut),L=de),u=D,C=!1}function Fe(D,nt){D.side===gi?Nt(i.CULL_FACE):mt(i.CULL_FACE);let dt=D.side===Un;nt&&(dt=!dt),Yt(dt),D.blending===ta&&D.transparent===!1?Pe(ur):Pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let _t=D.stencilWrite;o.setTest(_t),_t&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(D){B!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),B=D)}function oe(D){D!==Ip?(mt(i.CULL_FACE),D!==G&&(D===Zh?i.cullFace(i.BACK):D===Lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),G=D}function Ie(D){D!==O&&(U&&i.lineWidth(D),O=D)}function fe(D,nt,dt){D?(mt(i.POLYGON_OFFSET_FILL),(H!==nt||J!==dt)&&(H=nt,J=dt,a.getReversed()&&(nt=-nt,dt=-dt),i.polygonOffset(nt,dt))):Nt(i.POLYGON_OFFSET_FILL)}function Le(D){D?mt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Ve(D){D===void 0&&(D=i.TEXTURE0+N-1),K!==D&&(i.activeTexture(D),K=D)}function k(D,nt,dt){dt===void 0&&(K===null?dt=i.TEXTURE0+N-1:dt=K);let _t=ft[dt];_t===void 0&&(_t={type:void 0,texture:void 0},ft[dt]=_t),(_t.type!==D||_t.texture!==nt)&&(K!==dt&&(i.activeTexture(dt),K=dt),i.bindTexture(D,nt||Pt[D]),_t.type=D,_t.texture=nt)}function di(){let D=ft[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function nn(){try{i.compressedTexImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function sn(){try{i.compressedTexImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function _n(){try{i.texSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function le(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function $(){try{i.texImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function ht(){try{i.texImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function lt(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function Mt(D,nt){h[D]!==nt&&(i.pixelStorei(D,nt),h[D]=nt)}function At(D){I.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),I.copy(D))}function st(D){ct.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function rt(D,nt){let dt=c.get(nt);dt===void 0&&(dt=new WeakMap,c.set(nt,dt));let _t=dt.get(D);_t===void 0&&(_t=i.getUniformBlockIndex(nt,D.name),i.uniformBlockBinding(nt,_t,_t),dt.set(D,_t))}function St(D,nt,dt){let Rt=c.get(nt).get(D);l[Rt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,dt),l[Rt]=dt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},K=null,ft={},d={},l={},m=new WeakMap,p=[],x=null,g=!1,u=null,v=null,A=null,b=null,E=null,M=null,_=null,S=new qt(0,0,0),L=0,C=!1,B=null,G=null,O=null,H=null,J=null,I.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:$t,getBoundFramebuffer:zt,drawBuffers:ce,useProgram:Ne,setBlending:Pe,setMaterial:Fe,setFlipSided:Yt,setCullFace:oe,setLineWidth:Ie,setPolygonOffset:fe,setScissorTest:Le,activeTexture:Ve,bindTexture:k,unbindTexture:di,compressedTexImage2D:nn,compressedTexImage3D:sn,texImage2D:$,texImage3D:ht,pixelStorei:Mt,getParameter:lt,updateUBOMapping:rt,uniformBlockBinding:St,texStorage2D:R,texStorage3D:w,texSubImage2D:Tt,texSubImage3D:_n,compressedTexSubImage2D:ee,compressedTexSubImage3D:le,scissor:At,viewport:st,reset:kt}}function zv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,f=new WeakMap,h=new Set,d,m=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,w){return g?new OffscreenCanvas(R,w):Ga("canvas")}function v(R,w,$){let ht=1,lt=le(R);if((lt.width>$||lt.height>$)&&(ht=$/Math.max(lt.width,lt.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Mt=Math.floor(ht*lt.width),At=Math.floor(ht*lt.height);d===void 0&&(d=u(Mt,At));let st=w?u(Mt,At):d;return st.width=Mt,st.height=At,st.getContext("2d").drawImage(R,0,0,Mt,At),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Mt+"x"+At+")."),st}else return"data"in R&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),R;return R}function A(R){return R.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,$,ht,lt,Mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let At;ht&&(At=t.get("EXT_texture_norm16"),At||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=w;if(w===i.RED&&($===i.FLOAT&&(st=i.R32F),$===i.HALF_FLOAT&&(st=i.R16F),$===i.UNSIGNED_BYTE&&(st=i.R8),$===i.UNSIGNED_SHORT&&At&&(st=At.R16_EXT),$===i.SHORT&&At&&(st=At.R16_SNORM_EXT)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.R8UI),$===i.UNSIGNED_SHORT&&(st=i.R16UI),$===i.UNSIGNED_INT&&(st=i.R32UI),$===i.BYTE&&(st=i.R8I),$===i.SHORT&&(st=i.R16I),$===i.INT&&(st=i.R32I)),w===i.RG&&($===i.FLOAT&&(st=i.RG32F),$===i.HALF_FLOAT&&(st=i.RG16F),$===i.UNSIGNED_BYTE&&(st=i.RG8),$===i.UNSIGNED_SHORT&&At&&(st=At.RG16_EXT),$===i.SHORT&&At&&(st=At.RG16_SNORM_EXT)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RG8UI),$===i.UNSIGNED_SHORT&&(st=i.RG16UI),$===i.UNSIGNED_INT&&(st=i.RG32UI),$===i.BYTE&&(st=i.RG8I),$===i.SHORT&&(st=i.RG16I),$===i.INT&&(st=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGB8UI),$===i.UNSIGNED_SHORT&&(st=i.RGB16UI),$===i.UNSIGNED_INT&&(st=i.RGB32UI),$===i.BYTE&&(st=i.RGB8I),$===i.SHORT&&(st=i.RGB16I),$===i.INT&&(st=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),$===i.UNSIGNED_INT&&(st=i.RGBA32UI),$===i.BYTE&&(st=i.RGBA8I),$===i.SHORT&&(st=i.RGBA16I),$===i.INT&&(st=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_SHORT&&At&&(st=At.RGB16_EXT),$===i.SHORT&&At&&(st=At.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),w===i.RGBA){let rt=Mt?Va:Te.getTransfer(lt);$===i.FLOAT&&(st=i.RGBA32F),$===i.HALF_FLOAT&&(st=i.RGBA16F),$===i.UNSIGNED_BYTE&&(st=rt===Be?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&At&&(st=At.RGBA16_EXT),$===i.SHORT&&At&&(st=At.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function _(R,w){let $;return R?w===null||w===Fi||w===gr?$=i.DEPTH24_STENCIL8:w===ei?$=i.DEPTH32F_STENCIL8:w===ea&&($=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Fi||w===gr?$=i.DEPTH_COMPONENT24:w===ei?$=i.DEPTH_COMPONENT32F:w===ea&&($=i.DEPTH_COMPONENT16),$}function S(R,w){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==qn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function L(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function C(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function B(R){O(R.target)}function G(R){H(R.target)}function O(R){R.removeEventListener("dispose",B),C(R),N(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&h.delete(R)}function H(R){R.removeEventListener("dispose",G),C(R),X(R)}function J(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?H(w):O(w))}p.clear(),h.clear()}function N(R){let w=n.get(R);if(w.__webglInit===void 0)return;let $=R.source,ht=m.get($);if(ht){let lt=ht[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&U(R),Object.keys(ht).length===0&&m.delete($)}n.remove(R)}function U(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let $=R.source,ht=m.get($);delete ht[w.__cacheKey],a.memory.textures--}function X(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&O($),R.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(w.__webglFramebuffer[lt]))for(let Mt=0;Mt<w.__webglFramebuffer[lt].length;Mt++)i.deleteFramebuffer(w.__webglFramebuffer[lt][Mt]);else i.deleteFramebuffer(w.__webglFramebuffer[lt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[lt])}else{if(Array.isArray(w.__webglFramebuffer))for(let lt=0;lt<w.__webglFramebuffer.length;lt++)i.deleteFramebuffer(w.__webglFramebuffer[lt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let lt=0;lt<w.__webglColorRenderbuffer.length;lt++)w.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[lt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ht=R.textures;for(let lt=0,Mt=ht.length;lt<Mt;lt++){let At=n.get(ht[lt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(ht[lt])}n.remove(R)}let W=0;function K(){W=0}function ft(){return W}function q(R){W=R}function j(){let R=W;return R>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function I(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ct(R,w){let $=n.get(R);if(R.isVideoTexture&&_n(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let ht=R.image;if(ht===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe($,R,w);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function ot(R,w){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Pe($,R,w);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function Pt(R,w){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Pe($,R,w);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function mt(R,w){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Fe($,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let Nt={[$l]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Yl]:i.MIRRORED_REPEAT},$t={[an]:i.NEAREST,[Cc]:i.NEAREST_MIPMAP_NEAREST,[ld]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[e0]:i.LINEAR_MIPMAP_NEAREST,[mr]:i.LINEAR_MIPMAP_LINEAR},zt={[r0]:i.NEVER,[xd]:i.ALWAYS,[a0]:i.LESS,[md]:i.LEQUAL,[o0]:i.EQUAL,[gd]:i.GEQUAL,[l0]:i.GREATER,[c0]:i.NOTEQUAL};function ce(R,w){let $=w.magFilter,ht=w.minFilter;if(w.type===ei&&w.format!==Yi&&w.format!==ji&&t.has("OES_texture_float_linear")===!1&&(($!==an||ht!==an&&ht!==Cc)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=an,ht=ht!==an&&ht!==qn&&w.mipmaps.length>0?Cc:an),i.texParameteri(R,i.TEXTURE_WRAP_S,Nt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Nt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Nt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,$t[$]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,$t[ht]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,zt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==ld&&w.minFilter!==mr||w.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ne(R,w){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",B),L(w));let ht=w.source,lt=m.get(ht);lt===void 0&&(lt={},m.set(ht,lt));let Mt=I(w);if(Mt!==R.__cacheKey){lt[Mt]===void 0&&(lt[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),lt[Mt].usedTimes++;let At=lt[R.__cacheKey];At!==void 0&&(lt[R.__cacheKey].usedTimes--,At.usedTimes===0&&U(w)),R.__cacheKey=Mt,R.__webglTexture=lt[Mt].texture}return $}function wt(R,w,$){return Math.floor(Math.floor(R/$)/w)}function Ee(R,w,$,ht){let Mt=R.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,ht,w.data);else{Mt.sort((kt,D)=>kt.start-D.start);let At=0;for(let kt=1;kt<Mt.length;kt++){let D=Mt[At],nt=Mt[kt],dt=D.start+D.count,_t=wt(nt.start,w.width,4),Rt=wt(D.start,w.width,4);nt.start<=dt+1&&_t===Rt&&wt(nt.start+nt.count-1,w.width,4)===_t?D.count=Math.max(D.count,nt.start+nt.count-D.start):(++At,Mt[At]=nt)}Mt.length=At+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let kt=0,D=Mt.length;kt<D;kt++){let nt=Mt[kt],dt=Math.floor(nt.start/4),_t=Math.ceil(nt.count/4),Rt=dt%w.width,It=Math.floor(dt/w.width),ne=_t,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Rt,It,ne,ut,$,ht,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function Pe(R,w,$){let ht=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=i.TEXTURE_3D);let lt=Ne(R,w),Mt=w.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+$);let At=n.get(Mt);if(Mt.version!==At.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ut=Te.getPrimaries(Te.workingColorSpace),de=w.colorSpace===gs?null:Te.getPrimaries(w.colorSpace),Xt=w.colorSpace===gs||ut===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let rt=v(w.image,!1,s.maxTextureSize);rt=ee(w,rt);let St=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),D=M(w.internalFormat,St,kt,w.normalized,w.colorSpace,w.isVideoTexture);ce(ht,w);let nt,dt=w.mipmaps,_t=w.isVideoTexture!==!0,Rt=At.__version===void 0||lt===!0,It=Mt.dataReady,ne=S(w,rt);if(w.isDepthTexture)D=_(w.format===ji,w.type),Rt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,D,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,D,rt.width,rt.height,0,St,kt,null));else if(w.isDataTexture)if(dt.length>0){_t&&Rt&&e.texStorage2D(i.TEXTURE_2D,ne,D,dt[0].width,dt[0].height);for(let ut=0,de=dt.length;ut<de;ut++)nt=dt[ut],_t?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,St,kt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,D,nt.width,nt.height,0,St,kt,nt.data);w.generateMipmaps=!1}else _t?(Rt&&e.texStorage2D(i.TEXTURE_2D,ne,D,rt.width,rt.height),It&&Ee(w,rt,St,kt)):e.texImage2D(i.TEXTURE_2D,0,D,rt.width,rt.height,0,St,kt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_t&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,D,dt[0].width,dt[0].height,rt.depth);for(let ut=0,de=dt.length;ut<de;ut++)if(nt=dt[ut],w.format!==xi)if(St!==null)if(_t){if(It)if(w.layerUpdates.size>0){let Xt=Td(nt.width,nt.height,w.format,w.type);for(let Lt of w.layerUpdates){let me=nt.data.subarray(Lt*Xt/nt.data.BYTES_PER_ELEMENT,(Lt+1)*Xt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Lt,nt.width,nt.height,1,St,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,rt.depth,St,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,D,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,rt.depth,St,kt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,D,nt.width,nt.height,rt.depth,0,St,kt,nt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_t&&Rt&&e.texStorage2D(i.TEXTURE_2D,ne,D,dt[0].width,dt[0].height);for(let ut=0,de=dt.length;ut<de;ut++)nt=dt[ut],w.format!==xi?St!==null?_t?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,D,nt.width,nt.height,0,nt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,St,kt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,D,nt.width,nt.height,0,St,kt,nt.data)}else if(w.isDataArrayTexture)if(_t){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,D,rt.width,rt.height,rt.depth),It)if(w.layerUpdates.size>0){let ut=Td(rt.width,rt.height,w.format,w.type);for(let de of w.layerUpdates){let Xt=rt.data.subarray(de*ut/rt.data.BYTES_PER_ELEMENT,(de+1)*ut/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,rt.width,rt.height,1,St,kt,Xt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,rt.width,rt.height,rt.depth,0,St,kt,rt.data);else if(w.isData3DTexture)_t?(Rt&&e.texStorage3D(i.TEXTURE_3D,ne,D,rt.width,rt.height,rt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,D,rt.width,rt.height,rt.depth,0,St,kt,rt.data);else if(w.isFramebufferTexture){if(Rt)if(_t)e.texStorage2D(i.TEXTURE_2D,ne,D,rt.width,rt.height);else{let ut=rt.width,de=rt.height;for(let Xt=0;Xt<ne;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,D,ut,de,0,St,kt,null),ut>>=1,de>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ut){ut.appendChild(rt),h.add(w),ut.onpaint=me=>{let un=me.changedElements;for(let Ei of h)un.includes(Ei.image)&&(Ei.needsUpdate=!0)},ut.requestPaint();return}let de;try{de=ut.getElementImageDefaultSize(rt)}catch(me){if(me.name!=="InvalidStateError")throw me;ut.requestPaint();return}let Xt=Math.ceil(de.width),Lt=Math.ceil(de.height);if(Xt===0||Lt===0)return;(Rt||R.__width!==Xt||R.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xt,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Xt,R.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:Xt,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(_t&&Rt){let ut=le(dt[0]);e.texStorage2D(i.TEXTURE_2D,ne,D,ut.width,ut.height)}for(let ut=0,de=dt.length;ut<de;ut++)nt=dt[ut],_t?It&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,St,kt,nt):e.texImage2D(i.TEXTURE_2D,ut,D,St,kt,nt);w.generateMipmaps=!1}else if(_t){if(Rt){let ut=le(rt);e.texStorage2D(i.TEXTURE_2D,ne,D,ut.width,ut.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,D,St,kt,rt);A(w)&&w.mipmapsAutoUpdate===!0&&b(ht),At.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Fe(R,w,$){if(w.image.length!==6)return;let ht=Ne(R,w),lt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let Mt=n.get(lt);if(lt.version!==Mt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);let At=Te.getPrimaries(Te.workingColorSpace),st=w.colorSpace===gs?null:Te.getPrimaries(w.colorSpace),rt=w.colorSpace===gs||At===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let St=w.isCompressedTexture||w.image[0].isCompressedTexture,kt=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Lt=0;Lt<6;Lt++)!St&&!kt?D[Lt]=v(w.image[Lt],!0,s.maxCubemapSize):D[Lt]=kt?w.image[Lt].image:w.image[Lt],D[Lt]=ee(w,D[Lt]);let nt=D[0],dt=r.convert(w.format,w.colorSpace),_t=r.convert(w.type),Rt=M(w.internalFormat,dt,_t,w.normalized,w.colorSpace),It=w.isVideoTexture!==!0,ne=Mt.__version===void 0||ht===!0,ut=lt.dataReady,de=S(w,nt);ce(i.TEXTURE_CUBE_MAP,w);let Xt;if(w.isDepthTexture){if(Rt=_(w.format===ji,w.type),ne)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,nt.width,nt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,nt.width,nt.height,0,dt,_t,null)}else if(St){It&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Rt,nt.width,nt.height);for(let Lt=0;Lt<6;Lt++){Xt=D[Lt].mipmaps;for(let me=0;me<Xt.length;me++){let un=Xt[me];w.format!==xi?dt!==null?It?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,0,0,un.width,un.height,dt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,Rt,un.width,un.height,0,un.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,0,0,un.width,un.height,dt,_t,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me,Rt,un.width,un.height,0,dt,_t,un.data)}}}else{if(Xt=w.mipmaps,It&&ne){Xt.length>0&&de++;let Lt=le(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Rt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(kt){It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,D[Lt].width,D[Lt].height,dt,_t,D[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,D[Lt].width,D[Lt].height,0,dt,_t,D[Lt].data);for(let me=0;me<Xt.length;me++){let Ei=Xt[me].image[Lt].image;It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,0,0,Ei.width,Ei.height,dt,_t,Ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,Rt,Ei.width,Ei.height,0,dt,_t,Ei.data)}}else{It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,dt,_t,D[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Rt,dt,_t,D[Lt]);for(let me=0;me<Xt.length;me++){let un=Xt[me];It?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,0,0,dt,_t,un.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,me+1,Rt,dt,_t,un.image[Lt])}}}A(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Mt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Yt(R,w,$,ht,lt,Mt){let At=r.convert($.format,$.colorSpace),st=r.convert($.type),rt=M($.internalFormat,At,st,$.normalized,$.colorSpace),St=n.get(w),kt=n.get($);if(kt.__renderTarget=w,!St.__hasExternalTextures){let D=Math.max(1,w.width>>Mt),nt=Math.max(1,w.height>>Mt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Mt,rt,D,nt,w.depth,0,At,st,null):e.texImage2D(lt,Mt,rt,D,nt,0,At,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,lt,kt.__webglTexture,0,sn(w)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,lt,kt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ht=w.depthTexture,lt=ht&&ht.isDepthTexture?ht.type:null,Mt=_(w.stencilBuffer,lt),At=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn(w),Mt,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn(w),Mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,R)}else{let ht=w.textures;for(let lt=0;lt<ht.length;lt++){let Mt=ht[lt],At=r.convert(Mt.format,Mt.colorSpace),st=r.convert(Mt.type),rt=M(Mt.internalFormat,At,st,Mt.normalized,Mt.colorSpace);Tt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,sn(w),rt,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,sn(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(R,w,$){let ht=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(w.depthTexture);lt.__renderTarget=w;let Mt=ht?w.depthTexture.image[0]:w.depthTexture.image;(!lt.__webglTexture||Mt.width!==w.width||Mt.height!==w.height)&&(Mt.width=w.width,Mt.height=w.height,w.depthTexture.needsUpdate=!0),ht?mt(w.depthTexture,0):ct(w.depthTexture,0);let At=lt.__webglTexture,st=sn(w),rt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,St=w.depthTexture.format===ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yi)Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,At,0);else if(w.depthTexture.format===ji)Tt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,At,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(R){let w=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let lt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",lt)};ht.addEventListener("dispose",lt),w.__depthDisposeCallback=lt}w.__boundDepthTexture=ht}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let ht=0;ht<6;ht++)Ie(w.__webglFramebuffer[ht],R,ht);else R.texture.mipmaps.length>0?Ie(w.__webglFramebuffer[0],R,0):Ie(w.__webglFramebuffer,R,0);else if($){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=i.createRenderbuffer(),oe(w.__webglDepthbuffer[ht],R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),oe(w.__webglDepthbuffer,R,!1);else{let lt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(R,w,$){let ht=n.get(R);w!==void 0&&Yt(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&fe(R)}function Ve(R){let w=R.texture,$=n.get(R),ht=n.get(w);R.addEventListener("dispose",G),L(R);let lt=R.textures,Mt=R.isWebGLCubeRenderTarget===!0,At=lt.length>1;if(At||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=w.version,a.memory.textures++),Mt){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(w.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let rt=0;rt<w.mipmaps.length;rt++)$.__webglFramebuffer[st][rt]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<w.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(At)for(let st=0,rt=lt.length;st<rt;st++){let St=n.get(lt[st]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Tt(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<lt.length;st++){let rt=lt[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let St=r.convert(rt.format,rt.colorSpace),kt=r.convert(rt.type),D=M(rt.internalFormat,St,kt,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),nt=sn(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),oe($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),ce(i.TEXTURE_CUBE_MAP,w);for(let st=0;st<6;st++)if(w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)Yt($.__webglFramebuffer[st][rt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Yt($.__webglFramebuffer[st],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);A(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(At){for(let st=0,rt=lt.length;st<rt;st++){let St=lt[st],kt=n.get(St),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,kt.__webglTexture),ce(D,St),Yt($.__webglFramebuffer,R,St,i.COLOR_ATTACHMENT0+st,D,0),A(St)&&b(D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,ht.__webglTexture),ce(st,w),w.mipmaps.length>0)for(let rt=0;rt<w.mipmaps.length;rt++)Yt($.__webglFramebuffer[rt],R,w,i.COLOR_ATTACHMENT0,st,rt);else Yt($.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,st,0);A(w)?b(st):w.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&fe(R)}function k(R){let w=R.textures;for(let $=0,ht=w.length;$<ht;$++){let lt=w[$];if(A(lt)&&lt.mipmapsAutoUpdate===!0){let Mt=E(R),At=n.get(lt).__webglTexture;e.bindTexture(Mt,At),b(Mt),e.unbindTexture()}}}let di=[];function nn(R){if(R.samples>0){if(Tt(R)===!1){let w=R.textures,$=R.width,ht=R.height,lt=i.COLOR_BUFFER_BIT,Mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(R),st=w.length>1;if(st)for(let St=0;St<w.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<w.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let kt=n.get(w[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,$,ht,0,0,$,ht,lt,i.NEAREST),l===!0&&(di.length=0,di.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&di.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,di))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<w.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);let kt=n.get(w[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function sn(R){return Math.min(s.maxSamples,R.samples)}function Tt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _n(R){let w=a.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function ee(R,w){let $=R.colorSpace,ht=R.format,lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==ka&&$!==gs&&(Te.getTransfer($)===Be?(ht!==xi||lt!==ti)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",$)),w}function le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=K,this.getTextureUnits=ft,this.setTextureUnits=q,this.setTexture2D=ct,this.setTexture2DArray=ot,this.setTexture3D=Pt,this.setTextureCube=mt,this.rebindTextures=Le,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=Tt,this.dispose=J}function kv(i,t){function e(n,s=gs){let r,a=Te.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cd)return i.BYTE;if(n===fd)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===ud)return i.ALPHA;if(n===pd)return i.RGB;if(n===xi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ji)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===go||n===xo||n===yo||n===_o)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===vo||n===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Vc)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===$c||n===Yc||n===Zc||n===Jc||n===Kc||n===jc||n===Qc||n===tf||n===ef||n===nf||n===sf||n===rf||n===af)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tf)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ef)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nf)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sf)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rf)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===af)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===of||n===lf||n===cf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===of)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ff||n===hf||n===bo||n===df)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ff)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===df)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new eo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:Vv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends Zi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,d=null,m=null,p=null,x=typeof XRWebGLBinding<"u",g=new kd,u={},v=e.getContextAttributes(),A=null,b=null,E=[],M=[],_=new Ot,S=null,L=null,C=new Dn;C.viewport=new Ue;let B=new Dn;B.viewport=new Ue;let G=[C,B],O=new Tc,H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let ct=E[I];return ct===void 0&&(ct=new Xr,E[I]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(I){let ct=E[I];return ct===void 0&&(ct=new Xr,E[I]=ct),ct.getGripSpace()},this.getHand=function(I){let ct=E[I];return ct===void 0&&(ct=new Xr,E[I]=ct),ct.getHandSpace()};function N(I){let ct=M.indexOf(I.inputSource);if(ct===-1)return;let ot=E[ct];ot!==void 0&&(ot.update(I.inputSource,I.frame,c||a),ot.dispatchEvent({type:I.type,data:I.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let I=0;I<E.length;I++){let ct=M[I];ct!==null&&(M[I]=null,E[I].disconnect(ct))}H=null,J=null,g.reset();for(let I in u)delete u[I];if(t.setRenderTarget(A),m=null,d=null,h=null,s=null,b=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),L!==null){let I=L.camera;I.fov=L.fov,I.zoom=L.zoom,I.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){o=I,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(I){c=I},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(I){if(s=I,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,Pt=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?ji:Yi,Pt=v.stencil?gr:Fi);let Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ai(d.textureWidth,d.textureHeight,{format:xi,type:ti,depthTexture:new ps(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new ai(m.framebufferWidth,m.framebufferHeight,{format:xi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(I){for(let ct=0;ct<I.removed.length;ct++){let ot=I.removed[ct],Pt=M.indexOf(ot);Pt>=0&&(M[Pt]=null,E[Pt].disconnect(ot))}for(let ct=0;ct<I.added.length;ct++){let ot=I.added[ct],Pt=M.indexOf(ot);if(Pt===-1){for(let Nt=0;Nt<E.length;Nt++)if(Nt>=M.length){M.push(ot),Pt=Nt;break}else if(M[Nt]===null){M[Nt]=ot,Pt=Nt;break}if(Pt===-1)break}let mt=E[Pt];mt&&mt.connect(ot)}}function W(I,ct){ct===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(ct.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(s===null)return;let ct=I.near,ot=I.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),O.near=B.near=C.near=ct,O.far=B.far=C.far=ot,(H!==O.near||J!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,J=O.far),O.layers.mask=I.layers.mask|6,C.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let Pt=I.parent,mt=O.cameras;W(O,Pt);for(let Nt=0;Nt<mt.length;Nt++)W(mt[Nt],Pt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&I.isPerspectiveCamera&&(L={camera:I,fov:I.fov,zoom:I.zoom}),K(I,O,Pt)};function K(I,ct,ot){ot===null?I.matrix.copy(ct.matrixWorld):(I.matrix.copy(ot.matrixWorld),I.matrix.invert(),I.matrix.multiply(ct.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(ct.projectionMatrix),I.projectionMatrixInverse.copy(ct.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Jl*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(I){l=I,d!==null&&(d.fixedFoveation=I),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=I)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(I){return u[I]};let ft=null;function q(I,ct){if(f=ct.getViewerPose(c||a),p=ct,f!==null){let ot=f.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let Pt=!1;ot.length!==O.cameras.length&&(O.cameras.length=0,Pt=!0);for(let zt=0;zt<ot.length;zt++){let ce=ot[zt],Ne=null;if(m!==null)Ne=m.getViewport(ce);else{let Ee=h.getViewSubImage(d,ce);Ne=Ee.viewport,zt===0&&(t.setRenderTargetTextures(b,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(b))}let wt=G[zt];wt===void 0&&(wt=new Dn,wt.layers.enable(zt),wt.viewport=new Ue,G[zt]=wt),wt.matrix.fromArray(ce.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(ce.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),zt===0&&(O.matrix.copy(wt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Pt===!0&&O.cameras.push(wt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let zt=h.getDepthInformation(ot[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let zt=0;zt<ot.length;zt++){let ce=ot[zt].camera;if(ce){let Ne=u[ce];Ne||(Ne=new eo,u[ce]=Ne);let wt=h.getCameraImage(ce);Ne.sourceTexture=wt}}}}for(let ot=0;ot<E.length;ot++){let Pt=M[ot],mt=E[ot];Pt!==null&&mt!==void 0&&mt.update(Pt,ct,c||a)}ft&&ft(I,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let j=new k0;j.setAnimationLoop(q),this.setAnimationLoop=function(I){ft=I},this.dispose=function(){}}},Hv=new re,J0=new jt;J0.set(-1,0,0,0,1,0,0,0,1);function Wv(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Md(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,v,A,b){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(g,u):u.isMeshLambertMaterial?(r(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(g,u),h(g,u)):u.isMeshPhongMaterial?(r(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&m(g,u,b)):u.isMeshMatcapMaterial?(r(g,u),p(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),x(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,v,A):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Un&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Un&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let v=t.get(u),A=v.envMap,b=v.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(J0),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,v,A){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=A*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function h(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,v){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Un&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){let v=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xv(i,t,e,n){let s={},r={};function a(v,A){let b=A.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,A){let b=s[v.id];b===void 0&&(p(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",g));let E=A.program;n.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let A=i.createBuffer(),b=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],b=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,_=b.length;M<_;M++){let S=b[M];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)f(S[L],M,L,E);else f(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,A,b,E){if(d(v,A,b,E)===!0){let M=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let C=_[L],B=x(C,!0);h(C,v.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function h(v,A,b){typeof v=="number"||typeof v=="boolean"?A[b]=v:v.isMatrix3?(A[b]=v.elements[0],A[b+1]=v.elements[1],A[b+2]=v.elements[2],A[b+3]=0,A[b+4]=v.elements[3],A[b+5]=v.elements[4],A[b+6]=v.elements[5],A[b+7]=0,A[b+8]=v.elements[6],A[b+9]=v.elements[7],A[b+10]=v.elements[8],A[b+11]=0):ArrayBuffer.isView(v)?A.set(v.subarray(0,A.length-b),b):v.toArray(A,b)}function d(v,A,b,E){let M=v.value,_=A+"_"+b;if(Array.isArray(M)){E[_]===void 0&&(E[_]=[]);let S=E[_],L=!1;for(let C=0;C<M.length;C++)m(M[C],S,C)===!0&&(L=!0);return L}return m(M,E,_)}function m(v,A,b){if(A[b]===void 0)return typeof v=="number"||typeof v=="boolean"?A[b]=v:ArrayBuffer.isView(v)?A[b]=v.slice():A[b]=v.clone(),!0;{let E=A[b];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return A[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let A=v.uniforms,b=0,E=16;for(let _=0,S=A.length;_<S;_++){let L=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,B=L.length;C<B;C++){let G=L[C],O=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(A[_])||Array.isArray(G.value),J=b;for(let U=0,X=O.length;U<X;U++){let W=O[U],K=x(W,H),ft=b%E,q=ft%K.boundary,j=ft+q;b+=q,j!==0&&E-j<K.storage&&(b+=E-j),U===0&&(J=b),b+=K.storage}let N=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new N((b-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}let M=b%E;return M>0&&(b+=E-M),v.__size=b,v.__cache={},this}function x(v,A){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",v),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let A=v.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:u}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function $v(){return Qi===null&&(Qi=new Yr(qv,16,16,Vs,Oi),Qi.name="DFG_LUT",Qi.minFilter=qn,Qi.magFilter=qn,Qi.wrapS=qi,Qi.wrapT=qi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var vf=class{constructor(t={}){let{canvas:e=h0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ti}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=m,g=new Set([Uc,Nc,Dc]),u=new Set([ti,Fi,ea,gr,Pc,Ic]),v=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,_=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,G=null,O=null,H=null,J=null;this._outputColorSpace=mn;let N=0,U=0,X=null,W=-1,K=null,ft=new Ue,q=new Ue,j=null,I=new qt(0),ct=0,ot=e.width,Pt=e.height,mt=1,Nt=null,$t=null,zt=new Ue(0,0,ot,Pt),ce=new Ue(0,0,ot,Pt),Ne=!1,wt=new Ps,Ee=new tc,Pe=!1,Fe=!1,Yt=new re,oe=new F,Ie=new Ue,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ve(){return X===null?mt:1}let k=n;function di(T,z){return e.getContext(T,z)}let nn,sn,Tt,_n,ee,le,R,w,$,ht,lt,Mt,At,st,rt,St,kt,D,nt,dt,_t,Rt,It;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),k===null){let z="webgl2";if(k=di(z,T),k===null)throw di(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(T){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Qt("WebGLRenderer: "+T.message),T}function ne(){nn=new s_(k),nn.init(),_t=new kv(k,nn),sn=new $y(k,nn,t,_t),Tt=new Bv(k,nn),sn.reversedDepthBuffer&&d&&Tt.buffers.depth.setReversed(!0),O=k.createFramebuffer(),H=k.createFramebuffer(),J=k.createFramebuffer(),_n=new o_(k),ee=new wv,le=new zv(k,nn,Tt,ee,sn,_t,_n),R=new i_(C),w=new a1(k),Rt=new Xy(k,w),$=new r_(k,w,_n,Rt),ht=new c_(k,$,w,Rt,_n),D=new l_(k,sn,le),rt=new Yy(ee),lt=new Sv(C,R,nn,sn,Rt,rt),Mt=new Wv(C,ee),At=new Av,st=new Lv(nn),kt=new Wy(C,R,Tt,ht,p,l),St=new Ov(C,ht,sn),It=new Xv(k,_n,sn,Tt),nt=new qy(k,nn,_n),dt=new a_(k,nn,_n),_n.programs=lt.programs,C.capabilities=sn,C.extensions=nn,C.properties=ee,C.renderLists=At,C.shadowMap=St,C.state=Tt,C.info=_n}x!==ti&&(L=new h_(x,e.width,e.height,o,s,r));let ut=new Vd(C,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=nn.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=nn.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(ot,Pt,!1))},this.getSize=function(T){return T.set(ot,Pt)},this.setSize=function(T,z,Q=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=T,Pt=z,e.width=Math.floor(T*mt),e.height=Math.floor(z*mt),Q===!0&&(e.style.width=T+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(ot*mt,Pt*mt).floor()},this.setDrawingBufferSize=function(T,z,Q){ot=T,Pt=z,mt=Q,e.width=Math.floor(T*Q),e.height=Math.floor(z*Q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(x===ti){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,z,Q,Y){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,z,Q,Y),Tt.viewport(ft.copy(zt).multiplyScalar(Ve()).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,z,Q,Y){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,z,Q,Y),Tt.scissor(q.copy(ce).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){Tt.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){Nt=T},this.setTransparentSort=function(T){$t=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,Q=!0){let Y=0;if(T){let Z=!1;if(X!==null){let Et=X.texture.format;Z=g.has(Et)}if(Z){let Et=X.texture.type,Vt=u.has(Et),Ct=kt.getClearColor(),Ut=kt.getClearAlpha(),Jt=Ct.r,ie=Ct.g,we=Ct.b;Vt?(v[0]=Jt,v[1]=ie,v[2]=we,v[3]=Ut,k.clearBufferuiv(k.COLOR,0,v)):(A[0]=Jt,A[1]=ie,A[2]=we,A[3]=Ut,k.clearBufferiv(k.COLOR,0,A))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),L!==null&&L.dispose(),kt.dispose(),At.dispose(),st.dispose(),le.dispose(),ee.dispose(),R.dispose(),ht.dispose(),$.dispose(),Rt.dispose(),It.dispose(),lt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Iu),ut.removeEventListener("sessionend",Lu),js.stop()};function de(T){T.preventDefault(),_d("WebGLRenderer: Context Lost."),B=!0}function Xt(){_d("WebGLRenderer: Context Restored."),B=!1;let T=_n.autoReset,z=St.enabled,Q=St.autoUpdate,Y=St.needsUpdate,Z=St.type;ne(),_n.autoReset=T,St.enabled=z,St.autoUpdate=Q,St.needsUpdate=Y,St.type=Z}function Lt(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function me(T){let z=T.target;z.removeEventListener("dispose",me),un(z)}function un(T){Ei(T),ee.remove(T)}function Ei(T){let z=ee.get(T).programs;z!==void 0&&(z.forEach(function(Q){lt.releaseProgram(Q)}),(T.isShaderMaterial||T.isNodeMaterial)&&lt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,Q,Y,Z,Et){z===null&&(z=fe);let Vt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=og(T,z,Q,Y,Z);Tt.setMaterial(Y,Vt);let Ut=Q.index,Jt=1;if(Y.wireframe===!0){if(Ut=$.getWireframeAttribute(Q),Ut===void 0)return;Jt=2}let ie=Q.drawRange,we=Q.attributes.position,Ht=ie.start*Jt,Me=(ie.start+ie.count)*Jt;Et!==null&&(Ht=Math.max(Ht,Et.start*Jt),Me=Math.min(Me,(Et.start+Et.count)*Jt)),Ut!==null?(Ht=Math.max(Ht,0),Me=Math.min(Me,Ut.count)):we!=null&&(Ht=Math.max(Ht,0),Me=Math.min(Me,we.count));let cn=Me-Ht;if(cn<0||cn===1/0)return;Rt.setup(Z,Y,Ct,Q,Ut);let qe,We=nt;if(Ut!==null&&(qe=w.get(Ut),We=dt,We.setIndex(qe)),Z.isMesh)Y.wireframe===!0?(Tt.setLineWidth(Y.wireframeLinewidth*Ve()),We.setMode(k.LINES)):We.setMode(k.TRIANGLES);else if(Z.isLine){let Bn=Y.linewidth;Bn===void 0&&(Bn=1),Tt.setLineWidth(Bn*Ve()),Z.isLineSegments?We.setMode(k.LINES):Z.isLineLoop?We.setMode(k.LINE_LOOP):We.setMode(k.LINE_STRIP)}else Z.isPoints?We.setMode(k.POINTS):Z.isSprite&&We.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(nn.get("WEBGL_multi_draw"))We.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Bn=Z._multiDrawStarts,Gt=Z._multiDrawCounts,Xn=Z._multiDrawCount,Oe=Ut?w.get(Ut).bytesPerElement:1,Qs=ee.get(Y).currentProgram.getUniforms();for(let zn=0;zn<Xn;zn++)Qs.setValue(k,"_gl_DrawID",zn),We.render(Bn[zn]/Oe,Gt[zn])}else if(Z.isInstancedMesh)We.renderInstances(Ht,cn,Z.count);else if(Q.isInstancedBufferGeometry){let Bn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Gt=Math.min(Q.instanceCount,Bn);We.renderInstances(Ht,cn,Gt)}else We.render(Ht,cn)};function Pu(T,z,Q,Y){G!==null&&T.isNodeMaterial&&G.setObject(Y,T),Pe===!0&&rt.setState(T,Q,!1),T.transparent===!0&&T.side===gi&&T.forceSinglePass===!1?(T.side=Un,T.needsUpdate=!0,Ea(T,z,Y),T.side=zs,T.needsUpdate=!0,Ea(T,z,Y),T.side=gi):Ea(T,z,Y)}this.compile=function(T,z,Q=null){Q===null&&(Q=T),G!==null&&G.renderStart(T,z,Q),M=st.get(Q),M.init(z),S.push(M),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),T!==Q&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Fe=this.localClippingEnabled,Pe=rt.init(this.clippingPlanes,Fe),Pe===!0&&rt.setGlobalState(this.clippingPlanes,z),G!==null&&St.render(M.state.shadowsArray,Q,z);let Y=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Vt=0;Vt<Et.length;Vt++){let Ct=Et[Vt];Pu(Ct,Q,z,Z),Y.add(Ct)}else Pu(Et,Q,z,Z),Y.add(Et)}),M=S.pop(),G!==null&&G.renderEnd(),Y},this.compileAsync=function(T,z,Q=null){let Y=this.compile(T,z,Q);return new Promise(Z=>{function Et(){if(Y.forEach(function(Vt){let Ut=ee.get(Vt).currentProgram;(Ut===void 0||Ut.isReady())&&Y.delete(Vt)}),Y.size===0){Z(T);return}setTimeout(Et,10)}nn.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let oh=null;function rg(T){oh&&oh(T)}function Iu(){js.stop()}function Lu(){js.start()}let js=new k0;js.setAnimationLoop(rg),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(T){oh=T,ut.setAnimationLoop(T),T===null?js.stop():js.start()},ut.addEventListener("sessionstart",Iu),ut.addEventListener("sessionend",Lu),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(T,z);let Q=ut.enabled===!0&&ut.isPresenting===!0,Y=L!==null&&(X===null||Q)&&L.begin(C,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(z),z=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,z,X),M=st.get(T,S.length),M.init(z),M.state.textureUnits=le.getTextureUnits(),S.push(M),Yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ee.setFromArrayCamera(z):wt.setFromProjectionMatrix(Yt,pi,z.reversedDepth),Fe=this.localClippingEnabled,Pe=rt.init(this.clippingPlanes,Fe),E=At.get(T,_.length),E.init(),_.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Vt=C.xr.getDepthSensingMesh();Vt!==null&&lh(Vt,z,-1/0,C.sortObjects)}lh(T,z,0,C.sortObjects),E.finish(),G!==null&&G.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(Nt,$t),Le=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Le&&kt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&rt.beginShadows();let Z=M.state.shadowsArray;if(St.render(Z,T,z),Pe===!0&&rt.endShadows(),(Y&&L.hasRenderPass())===!1){let Vt=E.opaque,Ct=E.transmissive;if(M.setupLights(),z.isArrayCamera){let Ut=z.cameras;if(Ct.length>0)for(let Jt=0,ie=Ut.length;Jt<ie;Jt++){let we=Ut[Jt];Nu(Vt,Ct,T,we)}Le&&kt.render(T);for(let Jt=0,ie=Ut.length;Jt<ie;Jt++){let we=Ut[Jt];Du(E,T,we,we.viewport)}}else Ct.length>0&&Nu(Vt,Ct,T,z),Le&&kt.render(T),Du(E,T,z)}X!==null&&U===0&&(le.updateMultisampleRenderTarget(X),le.updateRenderTargetMipmap(X)),Y&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,z),Rt.resetDefaultState(),W=-1,K=null,S.pop(),S.length>0?(M=S[S.length-1],le.setTextureUnits(M.state.textureUnits),Pe===!0&&rt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,G!==null&&G.renderEnd()};function lh(T,z,Q,Y){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Vt=z.isArrayCamera?Ee:wt;if(!T.frustumCulled||T.intersectsFrustum(Vt)){Y&&Ie.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Yt);let Ct=ht.update(T),Ut=T.material;Ut.visible&&E.push(T,Ct,Ut,Q,Ie.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Vt=z.isArrayCamera?Ee:wt;if(!T.frustumCulled||T.intersectsFrustum(Vt)){let Ct=ht.update(T),Ut=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ie.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ie.copy(Ct.boundingSphere.center)),Ie.applyMatrix4(T.matrixWorld).applyMatrix4(Yt)),Array.isArray(Ut)){let Jt=Ct.groups;for(let ie=0,we=Jt.length;ie<we;ie++){let Ht=Jt[ie],Me=Ut[Ht.materialIndex];Me&&Me.visible&&E.push(T,Ct,Me,Q,Ie.z,Ht,z)}}else Ut.visible&&E.push(T,Ct,Ut,Q,Ie.z,null,z)}}}let Et=T.children;for(let Vt=0,Ct=Et.length;Vt<Ct;Vt++)lh(Et[Vt],z,Q,Y)}function Du(T,z,Q,Y){let{opaque:Z,transmissive:Et,transparent:Vt}=T;M.setupLightsView(Q),Pe===!0&&rt.setGlobalState(C.clippingPlanes,Q),Y&&Tt.viewport(ft.copy(Y)),Z.length>0&&rl(Z,z,Q),Et.length>0&&rl(Et,z,Q),Vt.length>0&&rl(Vt,z,Q),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Nu(T,z,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Ht=nn.has("EXT_color_buffer_half_float")||nn.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new ai(1,1,{generateMipmaps:!0,type:Ht?Oi:ti,minFilter:mr,samples:Math.max(4,sn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Et=M.state.transmissionRenderTarget[Y.id],Vt=Y.viewport||ft;Et.setSize(Vt.z*C.transmissionResolutionScale,Vt.w*C.transmissionResolutionScale);let Ct=C.getRenderTarget(),Ut=C.getActiveCubeFace(),Jt=C.getActiveMipmapLevel();C.setRenderTarget(Et),C.getClearColor(I),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Le&&kt.render(Q);let ie=C.toneMapping;C.toneMapping=Ki;let we=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),Pe===!0&&rt.setGlobalState(C.clippingPlanes,Y),rl(T,Q,Y),le.updateMultisampleRenderTarget(Et),le.updateRenderTargetMipmap(Et),nn.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Me=0,cn=z.length;Me<cn;Me++){let qe=z[Me],{object:We,geometry:Bn,material:Gt,group:Xn}=qe;if(Gt.side===gi&&We.layers.test(Y.layers)){let Oe=Gt.side;Gt.side=Un,Gt.needsUpdate=!0,Uu(We,Q,Y,Bn,Gt,Xn),Gt.side=Oe,Gt.needsUpdate=!0,Ht=!0}}Ht===!0&&(le.updateMultisampleRenderTarget(Et),le.updateRenderTargetMipmap(Et))}C.setRenderTarget(Ct,Ut,Jt),C.setClearColor(I,ct),we!==void 0&&(Y.viewport=we),C.toneMapping=ie}function rl(T,z,Q){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Et=T.length;Z<Et;Z++){let Vt=T[Z],{object:Ct,geometry:Ut,group:Jt}=Vt,ie=Vt.material;ie.allowOverride===!0&&Y!==null&&(ie=Y),Ct.layers.test(Q.layers)&&Uu(Ct,z,Q,Ut,ie,Jt)}}function Uu(T,z,Q,Y,Z,Et){G!==null&&Z.isNodeMaterial&&G.setObject(T,Z),T.onBeforeRender(C,z,Q,Y,Z,Et),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(C,z,Q,Y,T,Et),Z.transparent===!0&&Z.side===gi&&Z.forceSinglePass===!1?(Z.side=Un,Z.needsUpdate=!0,C.renderBufferDirect(Q,z,Y,Z,T,Et),Z.side=zs,Z.needsUpdate=!0,C.renderBufferDirect(Q,z,Y,Z,T,Et),Z.side=gi):C.renderBufferDirect(Q,z,Y,Z,T,Et),T.onAfterRender(C,z,Q,Y,Z,Et)}function Fu(T){let z=0;for(let Q of T)Q.texture!==null&&z++;return z}function Ea(T,z,Q){z.isScene!==!0&&(z=fe);let Y=ee.get(T),Z=M.state.lights,Et=M.state.shadowsArray,Vt=Z.state.version,Ct=lt.getParameters(T,Z.state,Et,z,Q,M.state.lightProbeGridArray),Ut=lt.getProgramCacheKey(Ct),Jt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=R.get(T.envMap||Y.environment,ie),Y.envMapRotation=Y.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Jt===void 0&&(T.addEventListener("dispose",me),Jt=new Map,Y.programs=Jt,Y.programVariants=new Map);let we=Jt.get(Ut);if(we!==void 0){if(Y.currentProgram===we&&Y.lightsStateVersion===Vt)return Bu(T,Ct),we}else Ct.uniforms=lt.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,Q,Ct),T.onBeforeCompile(Ct,C),we=lt.acquireProgram(Ct,Ut),Jt.set(Ut,we),Y.uniforms=Ct.uniforms;let Ht=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ht.clippingPlanes=rt.uniform),Bu(T,Ct),Y.needsLights=cg(T),Y.lightsStateVersion=Vt,Y.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.sunLights.value=Z.state.sun,Ht.sunLightShadows.value=Z.state.sunShadow,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ht.sunShadowCascade.value=Z.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Fu(M.state.lightProbeGridArray),Y.currentProgram=we,Y.uniformsList=null,we}function ag(T,z,Q,Y,Z){let Et=ee.get(T),Vt=Et.currentProgram.id+","+Y+","+Z,Ct=Et.programVariants.get(Vt);return Ct===void 0?(Ct=Ea(T,z,Q),Et.programVariants.set(Vt,Ct)):(Et.currentProgram=Ct,Et.uniformsList=null,Et.outputColorSpace=Y,Et.toneMapping=Z),Ct}function Ou(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=ia.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Bu(T,z){let Q=ee.get(T);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function og(T,z,Q,Y,Z){z.isScene!==!0&&(z=fe),le.resetTextureUnits();let Et=z.fog,Vt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ct=X===null?C.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Te.workingColorSpace,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Jt=R.get(Y.envMap||Vt,Ut),ie=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,we=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!Q.morphAttributes.position,Me=!!Q.morphAttributes.normal,cn=!!Q.morphAttributes.color,qe=Ki;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(qe=C.toneMapping);let We=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Bn=We!==void 0?We.length:0,Gt=ee.get(Y),Xn=M.state.lights;if(Pe===!0&&(Fe===!0||T!==K)){let Ze=T===K&&Y.id===W;rt.setState(Y,T,Ze)}let Oe=!1,Qs=!1;Y.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Xn.state.version||Z.isBatchedMesh&&Gt.batching===!1||!Z.isBatchedMesh&&Gt.batching===!0||Z.isBatchedMesh&&Gt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Gt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Gt.instancing===!1||!Z.isInstancedMesh&&Gt.instancing===!0||Z.isSkinnedMesh&&Gt.skinning===!1||!Z.isSkinnedMesh&&Gt.skinning===!0||Z.isInstancedMesh&&Gt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Gt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Gt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Gt.instancingMorph===!1&&Z.morphTexture!==null||Gt.envMap!==Jt||Y.fog===!0&&Gt.fog!==Et||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==rt.numPlanes||Gt.numIntersection!==rt.numIntersection)||Gt.vertexAlphas!==ie||Gt.vertexTangents!==we||Gt.morphTargets!==Ht||Gt.morphNormals!==Me||Gt.morphColors!==cn||Gt.morphTargetsCount!==Bn||Gt.numLightProbeGrids!==Fu(M.state.lightProbeGridArray)?Oe=!0:(Gt.outputColorSpace!==Ct||Gt.toneMapping!==qe)&&(Qs=!0):(Oe=!0,Gt.__version=Y.version);let zn=Gt.currentProgram;(Oe===!0||Qs===!0)&&(zn=Qs===!0?ag(Y,z,Z,Ct,qe):Ea(Y,z,Z),G&&Y.isNodeMaterial&&G.onUpdateProgram(Y,zn,Gt));let al=!1,ws=!1,tr=!1,De=zn.getUniforms(),En=Gt.uniforms;if(Tt.useProgram(zn.program)&&(al=!0,ws=!0,tr=!0),Y.id!==W&&(W=Y.id,ws=!0),al||K!==T){Tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),De.setValue(k,"projectionMatrix",T.projectionMatrix),De.setValue(k,"viewMatrix",T.matrixWorldInverse);let vn=De.map.cameraPosition;vn!==void 0&&vn.setValue(k,oe.setFromMatrixPosition(T.matrixWorld)),sn.logarithmicDepthBuffer&&De.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&De.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,ws=!0,tr=!0)}if(Gt.needsLights&&(Xn.state.sunShadowMap.length>0&&De.setValue(k,"sunShadowMap",Xn.state.sunShadowMap,le),Xn.state.directionalShadowMap.length>0&&De.setValue(k,"directionalShadowMap",Xn.state.directionalShadowMap,le),Xn.state.spotShadowMap.length>0&&De.setValue(k,"spotShadowMap",Xn.state.spotShadowMap,le),Xn.state.pointShadowMap.length>0&&De.setValue(k,"pointShadowMap",Xn.state.pointShadowMap,le)),Z.isSkinnedMesh){De.setOptional(k,Z,"bindMatrix"),De.setOptional(k,Z,"bindMatrixInverse");let Ze=Z.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),De.setValue(k,"boneTexture",Ze.boneTexture,le))}Z.isBatchedMesh&&(De.setOptional(k,Z,"batchingTexture"),De.setValue(k,"batchingTexture",Z._matricesTexture,le),De.setOptional(k,Z,"batchingIdTexture"),De.setValue(k,"batchingIdTexture",Z._indirectTexture,le),De.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&De.setValue(k,"batchingColorTexture",Z._colorsTexture,le));let Ci=Q.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&D.update(Z,Q,zn),(ws||Gt.receiveShadow!==Z.receiveShadow)&&(Gt.receiveShadow=Z.receiveShadow,De.setValue(k,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=$v()),ws){if(De.setValue(k,"toneMappingExposure",C.toneMappingExposure),Gt.needsLights&&lg(En,tr),Et&&Y.fog===!0&&Mt.refreshFogUniforms(En,Et),Mt.refreshMaterialUniforms(En,Y,mt,Pt,M.state.transmissionRenderTarget[T.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ze=b,vn=0;for(let Hi of M.state.lightProbeGridArray)Hi.texture!==null&&(Ze.textures[vn]=Hi.texture,Ze.min[vn]=Hi.boundingBox.min,Ze.max[vn]=Hi.boundingBox.max,Ze.resolution[vn]=Hi.resolution,Ze.intensity[vn]=Hi.intensity,vn++);for(let Hi in Ze)Ze[Hi].length=vn;En.probesSH.value=Ze.textures,En.probesMin.value=Ze.min,En.probesMax.value=Ze.max,En.probesResolution.value=Ze.resolution,En.probesIntensity.value=Ze.intensity}ia.upload(k,Ou(Gt),En,le)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ia.upload(k,Ou(Gt),En,le),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&De.setValue(k,"center",Z.center),De.setValue(k,"modelViewMatrix",Z.modelViewMatrix),De.setValue(k,"normalMatrix",Z.normalMatrix),De.setValue(k,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Ze=Y.uniformsGroups;for(let vn=0,Hi=Ze.length;vn<Hi;vn++){let ku=Ze[vn];It.update(ku,zn),It.bind(ku,zn)}}return zn}function lg(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function cg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,z,Q){let Y=ee.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ee.get(T.texture).__webglTexture=z,ee.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let Q=ee.get(T);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,Q=0){X=T,N=z,U=Q;let Y=null,Z=!1,Et=!1;if(T){let Ct=ee.get(T);if(Ct.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(k.FRAMEBUFFER,Ct.__webglFramebuffer),ft.copy(T.viewport),q.copy(T.scissor),j=T.scissorTest,Tt.viewport(ft),Tt.scissor(q),Tt.setScissorTest(j),W=-1;return}else if(Ct.__webglFramebuffer===void 0)le.setupRenderTarget(T);else if(Ct.__hasExternalTextures)le.rebindTextures(T,ee.get(T.texture).__webglTexture,ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ie=T.depthTexture;if(Ct.__boundDepthTexture!==ie){if(ie!==null&&ee.has(ie)&&(T.width!==ie.image.width||T.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Et=!0);let Jt=ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[z])?Y=Jt[z][Q]:Y=Jt[z],Z=!0):T.samples>0&&le.useMultisampledRTT(T)===!1?Y=ee.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?Y=Jt[Q]:Y=Jt,ft.copy(T.viewport),q.copy(T.scissor),j=T.scissorTest}else ft.copy(zt).multiplyScalar(mt).round(),q.copy(ce).multiplyScalar(mt).round(),j=Ne;if(Q!==0&&(Y=O),Tt.bindFramebuffer(k.FRAMEBUFFER,Y)&&Tt.drawBuffers(T,Y),Tt.viewport(ft),Tt.scissor(q),Tt.setScissorTest(j),Z){let Ct=ee.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ct.__webglTexture,Q)}else if(Et){let Ct=z;for(let Ut=0;Ut<T.textures.length;Ut++){let Jt=ee.get(T.textures[Ut]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ut,Jt.__webglTexture,Q,Ct)}}else if(T!==null&&Q!==0){let Ct=ee.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ct.__webglTexture,Q)}W=-1};function zu(T){let z=ee.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=sn.textureFormatReadable(T.format),z.__typeReadable=sn.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,Q,Y,Z,Et,Vt,Ct=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Jt=Tt.getBoundFramebuffer(k.READ_FRAMEBUFFER);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);try{let ie=T.textures[Ct],we=ie.format,Ht=ie.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ct);let Me=zu(ie);if(Me.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Y&&Q>=0&&Q<=T.height-Z&&k.readPixels(z,Q,Y,Z,_t.convert(we),_t.convert(Ht),Et)}finally{Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(T,z,Q,Y,Z,Et,Vt,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ut=Ut[Vt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(z>=0&&z<=T.width-Y&&Q>=0&&Q<=T.height-Z){let Jt=Tt.getBoundFramebuffer(k.READ_FRAMEBUFFER);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Ut);let ie=T.textures[Ct],we=ie.format,Ht=ie.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ct);let Me=zu(ie);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,cn),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels(z,Q,Y,Z,_t.convert(we),_t.convert(Ht),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Jt);let qe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await u0(k,qe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,cn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(cn),k.deleteSync(qe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,Q=0){let Y=Math.pow(2,-Q),Z=Math.floor(T.image.width*Y),Et=Math.floor(T.image.height*Y),Vt=z!==null?z.x:0,Ct=z!==null?z.y:0;le.setTexture2D(T,0),Tt.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Q,0,0,Vt,Ct,Z,Et),Tt.unbindTexture()},this.copyTextureToTexture=function(T,z,Q=null,Y=null,Z=0,Et=0){let Vt,Ct,Ut,Jt,ie,we,Ht,Me,cn,qe=T.isCompressedTexture?T.mipmaps[Et]:T.image;if(Q!==null)Vt=Q.max.x-Q.min.x,Ct=Q.max.y-Q.min.y,Ut=Q.isBox3?Q.max.z-Q.min.z:1,Jt=Q.min.x,ie=Q.min.y,we=Q.isBox3?Q.min.z:0;else{let De=Math.pow(2,-Z);Vt=Math.floor(T.width*De),Ct=Math.floor(T.height*De),T.isDataArrayTexture?Ut=qe.depth:T.isData3DTexture?Ut=Math.floor(qe.depth*De):Ut=1,Jt=0,ie=0,we=0}Y!==null?(Ht=Y.x,Me=Y.y,cn=Y.z):(Ht=0,Me=0,cn=0);let We=_t.convert(z.format),Bn=_t.convert(z.type),Gt;z.isData3DTexture?(le.setTexture3D(z,0),Gt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(le.setTexture2DArray(z,0),Gt=k.TEXTURE_2D_ARRAY):(le.setTexture2D(z,0),Gt=k.TEXTURE_2D),Tt.activeTexture(k.TEXTURE0),Tt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),Tt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Tt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Xn=Tt.getParameter(k.UNPACK_ROW_LENGTH),Oe=Tt.getParameter(k.UNPACK_IMAGE_HEIGHT),Qs=Tt.getParameter(k.UNPACK_SKIP_PIXELS),zn=Tt.getParameter(k.UNPACK_SKIP_ROWS),al=Tt.getParameter(k.UNPACK_SKIP_IMAGES);Tt.pixelStorei(k.UNPACK_ROW_LENGTH,qe.width),Tt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qe.height),Tt.pixelStorei(k.UNPACK_SKIP_PIXELS,Jt),Tt.pixelStorei(k.UNPACK_SKIP_ROWS,ie),Tt.pixelStorei(k.UNPACK_SKIP_IMAGES,we);let ws=T.isDataArrayTexture||T.isData3DTexture,tr=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let De=ee.get(T),En=ee.get(z),Ci=ee.get(De.__renderTarget),Ze=ee.get(En.__renderTarget);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,Ci.__webglFramebuffer),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let vn=0;vn<Ut;vn++)ws&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ee.get(T).__webglTexture,Z,we+vn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ee.get(z).__webglTexture,Et,cn+vn)),k.blitFramebuffer(Jt,ie,Jt+Vt,ie+Ct,Ht,Me,Ht+Vt,Me+Ct,k.DEPTH_BUFFER_BIT,k.NEAREST);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ee.has(T)){let De=ee.get(T),En=ee.get(z);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,H),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,J);for(let Ci=0;Ci<Ut;Ci++)ws?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,De.__webglTexture,Z,we+Ci):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,De.__webglTexture,Z),tr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,En.__webglTexture,Et,cn+Ci):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,En.__webglTexture,Et),Z!==0?k.blitFramebuffer(Jt,ie,Jt+Vt,ie+Ct,Ht,Me,Ht+Vt,Me+Ct,k.COLOR_BUFFER_BIT,k.NEAREST):tr?k.copyTexSubImage3D(Gt,Et,Ht,Me,cn+Ci,Jt,ie,Vt,Ct):k.copyTexSubImage2D(Gt,Et,Ht,Me,Jt,ie,Vt,Ct);Tt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else tr?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Gt,Et,Ht,Me,cn,Vt,Ct,Ut,We,Bn,qe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Gt,Et,Ht,Me,cn,qe.width,qe.height,Ut,We,qe.data):k.texSubImage3D(Gt,Et,Ht,Me,cn,Vt,Ct,Ut,We,Bn,qe):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Et,Ht,Me,Vt,Ct,We,Bn,qe.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Et,Ht,Me,qe.width,qe.height,We,qe.data):k.texSubImage2D(k.TEXTURE_2D,Et,Ht,Me,Vt,Ct,We,Bn,qe);Tt.pixelStorei(k.UNPACK_ROW_LENGTH,Xn),Tt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Oe),Tt.pixelStorei(k.UNPACK_SKIP_PIXELS,Qs),Tt.pixelStorei(k.UNPACK_SKIP_ROWS,zn),Tt.pixelStorei(k.UNPACK_SKIP_IMAGES,al),Et===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Gt),Tt.unbindTexture()},this.initRenderTarget=function(T){ee.get(T).__webglFramebuffer===void 0&&le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?le.setTextureCube(T,0):T.isData3DTexture?le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?le.setTexture2DArray(T,0):le.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){N=0,U=0,X=null,Tt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var To=new F;function yi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let c=.5*a/(a+o),f=1-To.angleTo(i)/l;return Math.sign(To[e])===1?f*c:o/(a+o)+c+c*(1-f)}var Sf=class i extends Is{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,f=new F(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,p=h.length/6,x=new F,g=.5/a;for(let u=0,v=0;u<h.length;u+=3,v+=2)switch(l.fromArray(h,u),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[u+0]=f.x*Math.sign(l.x)+c.x*r,h[u+1]=f.y*Math.sign(l.y)+c.y*r,h[u+2]=f.z*Math.sign(l.z)+c.z*r,d[u+0]=c.x,d[u+1]=c.y,d[u+2]=c.z,Math.floor(u/p)){case 0:x.set(1,0,0),m[v+0]=yi(x,c,"z","y",r,n),m[v+1]=1-yi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),m[v+0]=1-yi(x,c,"z","y",r,n),m[v+1]=1-yi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),m[v+0]=1-yi(x,c,"x","z",r,t),m[v+1]=yi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),m[v+0]=1-yi(x,c,"x","z",r,t),m[v+1]=1-yi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),m[v+0]=1-yi(x,c,"x","y",r,t),m[v+1]=1-yi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),m[v+0]=yi(x,c,"x","y",r,t),m[v+1]=1-yi(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var{PI:on,sin:li,cos:gn,abs:Hd,max:Co,min:K0,pow:_r,sqrt:Yv,hypot:j0,atan2:Cw}=Math,ue=(i=0,t=0,e=0)=>new F(i,t,e),aa=1,rn=i=>{aa=i},ci=(i,t=6)=>Co(t,Math.round(i*aa)),V=(i=0,t=0,e=0,n=0,s=0,r=0,a=1,o=a,l=a)=>new re().compose(ue(i,t,e),new $n().setFromEuler(new Ni(n,s,r)),ue(a,o,l));function Ro(i,t,e){let n=new $e;return n.setAttribute("position",new ae(i,3)),n.setIndex(t),e?n.setAttribute("normal",new ae(e,3)):n.computeVertexNormals(),n}function gt(i,t=.3,{n:e=40,m:n=10,e:s=.62,cx:r=0,cy:a=0}={}){e=ci(e,14),n=ci(n,6);let o=[];for(let h=0;h<e;h++)o.push(i(h/e));let l=[],c=[];l.push(r,a,t);for(let h=1;h<n;h++){let d=on*h/n,m=_r(li(d),s),p=t*gn(d);for(let x of o)l.push(r+(x[0]-r)*m,a+(x[1]-a)*m,p)}l.push(r,a,-t);let f=1+(n-1)*e;for(let h=0;h<e;h++){let d=(h+1)%e;c.push(0,1+h,1+d);for(let m=0;m<n-2;m++){let p=1+m*e+h,x=1+m*e+d,g=p+e,u=x+e;c.push(p,g,u,p,u,x)}c.push(f,1+(n-2)*e+d,1+(n-2)*e+h)}return Ro(l,c)}var Eo=i=>t=>{let e=t*2*on+on/2,n=i(e);return[gn(e)*n,li(e)*n]},Gd=(i,t,e,n=0)=>Eo(s=>{let r=0;for(let a=0;a<i;a++){let o=gn(s-(n+on/2+on/i+a*2*on/i));o>0&&(r+=_r(o,e))}return t/_r(r,1/e)}),pt={star:(i=5,t=.52)=>Eo(e=>.56*(t+(1-t)*_r((gn(i*(e-on/2))+1)/2,1.25))),flower:(i=6,t=.16)=>Eo(e=>.5*(1-t+t*Hd(gn(i*(e-on/2)/2))*1.6-t*.5)),tri:Gd(3,.3,7),penta:Gd(5,.42,12),square:Gd(4,.44,9,on/4),heart:i=>{let t=i*2*on,e=li(t);return[-.5*e*e*e*1.04,(13*gn(t)-5*gn(2*t)-2*gn(3*t)-gn(4*t))/33+.06]},drop:Eo(i=>{let t=1-gn(i-on/2);return .36+.34*_r(Co(0,1-t*1.1),2.2)}),leaf:i=>{let t=i<.5?i*2:2-i*2;return[-(i<.5?1:-1)*.24*li(on*_r(t,.85)),.5-t]},moon:i=>{if(i<.6){let r=on*.28+i/.6*on*1.44;return[.5*gn(r),.5*li(r)]}let t=on*.28+(1-(i-.6)/.4)*on*1.44,e=.5*gn(t),n=.5*li(t);return[e*.62+.36*.62,n*.98]},cloud:Eo(i=>.4+.07*Hd(li(i*3.5+.4))+.04*gn(2*i)),bread:i=>Ao([[-.4,-.46],[.4,-.46],[.42,.1],[.5,.24],[.42,.44],[.2,.5],[-.2,.5],[-.42,.44],[-.5,.24],[-.42,.1]],i),wing:i=>Ao([[0,-.1],[.35,-.32],[.72,-.3],[.62,-.12],[.95,-.08],[.85,.12],[1.1,.24],[.95,.46],[.5,.4],[.1,.18]],i),bfly:i=>Ao([[0,0],[.2,-.36],[.52,-.5],[.7,-.3],[.52,-.02],[.86,.18],[.84,.56],[.5,.62],[.16,.32]],i),bat:i=>Ao([[0,-.12],[.22,-.34],[.42,-.16],[.66,-.32],[.8,-.06],[1.08,-.1],[1,.4],[.88,.56],[.4,.3],[.04,.16]],i),bolt:i=>Ao([[-.1,.5],[.26,.5],[.08,.14],[.3,.14],[-.16,-.52],[-.02,-.06],[-.26,-.06]],i,.5),oval:(i=.5,t=.5)=>e=>[i*gn(e*2*on),t*li(e*2*on)]};function Ao(i,t,e=1){let n=i.length,s=t*n,r=Math.floor(s)%n,a=s-Math.floor(s),o=i[(r+n-1)%n],l=i[r],c=i[(r+1)%n],f=i[(r+2)%n],h=.5*e;return[0,1].map(d=>{let m=(c[d]-o[d])*h,p=(f[d]-l[d])*h,x=a*a,g=x*a;return(2*g-3*x+1)*l[d]+(g-2*x+a)*m+(-2*g+3*x)*c[d]+(g-x)*p})}var tt=(i=.5,t=24,e=16)=>new Ls(i,ci(t,8),ci(e,6)),es=(i=.5,t=on/2,e=24)=>new Ls(i,ci(e,8),ci(10,5),0,on*2,0,t),et=(i=1,t=1,e=1,n=.18)=>new Sf(i,t,e,aa>.9?3:n>.13?2:1,K0(n,i/2-.001,t/2-.001,e/2-.001)),it=(i=.5,t=.5,e=1,n=24)=>new cr(i,t,e,ci(n,8)),je=(i=.5,t=1,e=20)=>Se([[0,t/2],[i*.12,t/2-.03*t],[i*.95,-t*.44],[i,-t/2+.02],[i*.9,-t/2],[0,-t/2]],e,0),ye=(i=.4,t=.1,e=on*2,n=28)=>new oo(i,t,ci(10,6),ci(n,10),e);function Se(i,t=24,e=1){let n=i.map(s=>new Ot(Co(0,s[0]),s[1]));return e&&(n=new Kr(n).getPoints(ci(i.length*4,8)).map(s=>new Ot(Co(0,s.x),s.y))),n.reverse(),new ro(n,ci(t,8))}function Qe(i,t,{s:e=18,k:n=10,cap:s=.12}={}){let r=new Jr(i.map(c=>ue(...c)));e=ci(e,6),n=ci(n,6);let a=new lo(r,e,1,n,!1),o=a.attributes.position,l=c=>{let f=c*(t.length-1),h=K0(t.length-2,Math.floor(f)),d=f-h,m=t[h]*(1-d)+t[h+1]*d;for(let p of[c,1-c])p<s&&(m*=Yv(Co(0,1-_r(1-p/s,2))));return m};for(let c=0;c<=e;c++){let f=c/e,h=f*.35+.65*(.5-.5*gn(on*f)),d=r.getPointAt(f),m=r.getPointAt(h),p=l(h);for(let x=0;x<=n;x++){let g=c*(n+1)+x;o.setXYZ(g,m.x+(o.getX(g)-d.x)*p,m.y+(o.getY(g)-d.y)*p,m.z+(o.getZ(g)-d.z)*p)}}return a.computeVertexNormals(),a}function Rn(i){let t=[],e=[],n=[],s=0,r=new jt,a=ue();for(let[o,l]of i){let c=o.attributes.position,f=o.attributes.normal,h=o.index;l&&r.getNormalMatrix(l);let d=l&&l.determinant()<0;for(let p=0;p<c.count;p++)a.fromBufferAttribute(c,p),l&&a.applyMatrix4(l),t.push(a.x,a.y,a.z),a.fromBufferAttribute(f,p),l&&a.applyMatrix3(r).normalize(),e.push(a.x,a.y,a.z);let m=h?h.count:c.count;for(let p=0;p<m;p+=3){let x=h?h.getX(p):p,g=h?h.getX(p+1):p+1,u=h?h.getX(p+2):p+2;d?n.push(x+s,u+s,g+s):n.push(x+s,g+s,u+s)}s+=c.count}return Ro(t,n,e)}function Q0(i,t,e,n,s){let r=i.attributes.position,a=i.attributes.normal,o=i.index,l=[],c=[],f=[],h=p=>{let x=s,g=a.getX(p)/x.x,u=a.getY(p)/x.y,v=a.getZ(p)/x.z,A=j0(g,u,v)||1;return[r.getX(p)*x.x+g/A*n,r.getY(p)*x.y+u/A*n,r.getZ(p)*x.z+v/A*n,g/A,u/A,v/A]},d=(p,x,g)=>{let u=[];for(let v=0;v<p.length;v++){let A=p[v],b=p[(v+1)%p.length],E=g*(A[1]-x),M=g*(b[1]-x);if(E>=0&&u.push(A),E*M<0){let _=E/(E-M);u.push(A.map((S,L)=>S+(b[L]-S)*_))}}return u},m=o?o.count:r.count;for(let p=0;p<m;p+=3){let x=[0,1,2].map(u=>h(o?o.getX(p+u):p+u));if(x=d(x,t,1),x.length>2&&(x=d(x,e,-1)),x.length<3)continue;let g=l.length/3;for(let u of x)l.push(u[0],u[1],u[2]),c.push(u[3],u[4],u[5]);for(let u=1;u<x.length-1;u++)f.push(g,g+u,g+u+1)}return l.length?Ro(l,f,c):null}function tm(i,t,e,n){let s=i.attributes.position,r=i.index,a=r?r.count:s.count,o=1e9,l=null,c=d=>[s.getX(d)*t.x,s.getY(d)*t.y,s.getZ(d)*t.z];for(let d=0;d<a;d+=3){let m=c(r?r.getX(d):d),p=c(r?r.getX(d+1):d+1),x=c(r?r.getX(d+2):d+2),g=[p[0]-m[0],p[1]-m[1],p[2]-m[2]],u=[x[0]-m[0],x[1]-m[1],x[2]-m[2]],v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]],A=g[0]*v[0]+g[1]*v[1]+g[2]*v[2];if(Hd(A)<1e-9)continue;let b=1/A,E=[e[0]-m[0],e[1]-m[1],e[2]-m[2]],M=b*(E[0]*v[0]+E[1]*v[1]+E[2]*v[2]);if(M<-1e-4||M>1.0001)continue;let _=[E[1]*g[2]-E[2]*g[1],E[2]*g[0]-E[0]*g[2],E[0]*g[1]-E[1]*g[0]],S=b*(n[0]*_[0]+n[1]*_[1]+n[2]*_[2]);if(S<-1e-4||M+S>1.0001)continue;let L=b*(u[0]*_[0]+u[1]*_[1]+u[2]*_[2]);L>0&&L<o&&(o=L,l=[g[1]*u[2]-g[2]*u[1],g[2]*u[0]-g[0]*u[2],g[0]*u[1]-g[1]*u[0]])}if(!l)return null;let h=1/(j0(...l)||1);return l[0]*n[0]+l[1]*n[1]+l[2]*n[2]>0&&(h=-h),{p:[e[0]+n[0]*o,e[1]+n[1]*o,e[2]+n[2]*o],n:l.map(d=>d*h)}}function Wd(i=5){let t=[],e=[],n=[];for(let s=0;s<i;s++){let r=s*2.4,a=gn(r)*.09,o=li(r)*.09,l=.26+.1*(s*7%3)/2,c=.05,f=gn(r)*.13,h=li(r)*.13,d=-li(r)*c,m=gn(r)*c,p=t.length/3;t.push(a-d,0,o-m,a+d,0,o+m,a+f*.4+d*.9,l*.55,o+h*.4+m*.9,a+f*.4-d*.9,l*.55,o+h*.4-m*.9,a+f,l,o+h);for(let x=0;x<5;x++)e.push(gn(r)*.35,.9,li(r)*.35);n.push(p,p+1,p+2,p,p+2,p+3,p+3,p+2,p+4,p,p+2,p+1,p,p+3,p+2,p+3,p+4,p+2)}return Ro(t,n,e)}function Xd(){let i=[0,.02,0],t=[],e=[0,1,0];for(let n=0;n<10;n++){let s=n*on/5,r=n%2?.28:.5;i.push(gn(s)*r,n%2?0:.05,li(s)*r),e.push(0,1,0)}for(let n=0;n<10;n++){let s=(n+1)%10;t.push(0,1+s,1+n,0,1+n,1+s)}return Ro(i,t,e)}var{PI:vt,sin:Ge,cos:Xe}=Math,xt=V(),Zv="#2f2850",xn="#ffffff",vr="#ffc93c";var em="#6cc36a",Jv="#b07a4f",he=(i,...t)=>[i,V(...t)],wf={ball:["공",()=>[[tt(.5,28,20),xt,0]]],egg:["달걀",()=>[[Se([[0,.6],[.2,.55],[.38,.32],[.47,-.02],[.4,-.36],[.2,-.53],[0,-.57]],28),xt,0]]],wide:["호빵",()=>[[gt(pt.oval(.62,.44),.48,{e:.8,n:32,m:14}),xt,0]]],box:["네모",()=>[[et(.94,.94,.86,.17),xt,0]]],tri:["세모",()=>[[gt(pt.tri,.4,{n:48,e:.5,m:12}),V(0,-.08,0,0,0,0,1.08,1.08,1),0]]],cone:["고깔",()=>[[Se([[0,.62],[.09,.58],[.26,.2],[.46,-.3],[.46,-.44],[.3,-.5],[0,-.5]],28),xt,0]]],star:["별",()=>[[gt(pt.star(),.3,{n:60,e:.62,m:12}),V(0,0,0,0,0,0,1.12,1.12,1.1),0]]],heart:["하트",()=>[[gt(pt.heart,.34,{n:44,e:.6,m:12}),V(0,.02,0,0,0,0,1.08,1.08,1),0]]],can:["원통",()=>[[Se([[0,.52],[.36,.52],[.44,.46],[.45,.38],[.45,-.38],[.44,-.46],[.36,-.52],[0,-.52]],28,0),xt,0]]],pear:["조롱박",()=>[[Se([[0,.58],[.18,.54],[.27,.36],[.26,.18],[.4,-.05],[.48,-.28],[.38,-.5],[.2,-.56],[0,-.57]],28),xt,0]]],flower:["꽃",()=>[[gt(pt.flower(),.32,{n:60,e:.6,m:12}),xt,0]]],penta:["오각형",()=>[[gt(pt.penta,.36,{n:50,e:.45,m:12}),xt,0]]],donut:["도넛",()=>[[ye(.34,.18),xt,0]]],moon:["초승달",()=>[[gt(pt.moon,.2,{n:44,e:.6,cx:-.4,cy:0}),V(.4,0,0),0]]],apple:["사과 모양",()=>[[Se([[0,.34],[.1,.4],[.26,.47],[.43,.36],[.5,.1],[.44,-.2],[.28,-.46],[.14,-.48],[0,-.42]],28),xt,0]],"apple"],drop:["물방울 모양",()=>[[Se([[0,.72],[.05,.6],[.16,.36],[.36,.08],[.46,-.16],[.38,-.4],[.2,-.52],[0,-.55]],28),xt,0]],"drop"],cloud:["구름 모양",()=>[[Rn([he(tt(.36,20,14)),he(tt(.27,16,12),.34,-.08,0),he(tt(.27,16,12),-.34,-.08,0),he(tt(.25,16,12),.2,.2,-.03),he(tt(.24,16,12),-.18,.22,0),he(tt(.25,16,12),.14,-.2,.05),he(tt(.25,16,12),-.16,-.2,.04)]),V(0,0,0,0,0,0,1.02),0]],"cloud"],fluffy:["복슬복슬 모양",()=>{let i=[he(tt(.42,18,12))];for(let t=0;t<26;t++){let e=1-2*(t+.5)/26,n=Math.sqrt(1-e*e),s=t*2.4;i.push(he(tt(.16,9,7),Xe(s)*n*.4,e*.4,Ge(s)*n*.4))}return[[Rn(i),xt,0]]},"sheep"],bread:["식빵 모양",()=>[[gt(pt.bread,.3,{n:44,e:.3,m:12}),xt,0],[gt(pt.bread,.05,{n:44,e:.3,m:6}),V(0,0,.27,0,0,0,.86,.86,1),1]],"bread"],stone:["돌 모양",()=>{let i=tt(.5,18,12),t=i.attributes.position,e=ue();for(let n=0;n<t.count;n++){e.fromBufferAttribute(t,n);let s=1+.1*Ge(e.x*7+1)*Xe(e.y*6)+.07*Ge(e.z*9+e.x*4);t.setXYZ(n,e.x*s*1.08,e.y*s*.86,e.z*s*.95)}return i.computeVertexNormals(),[[i,xt,0]]},"stone"],roll:["김밥 모양",()=>[[it(.47,.47,.62,32),V(0,0,0,vt/2),0],[it(.4,.4,.64,28),V(0,0,0,vt/2),1]],"gimbap"],ghost:["하늘하늘 모양",()=>{let i=Se([[0,.6],[.22,.55],[.4,.34],[.44,.02],[.45,-.3],[.5,-.52],[.36,-.44],[0,-.34]],32),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e);if(s<-.1){let a=(-.1-s)/.45,o=Math.atan2(n,r);t.setY(e,s+a*.09*Xe(o*6))}}return i.computeVertexNormals(),[[i,xt,0]]},"ghost"],pencil:["연필 모양",()=>[[it(.36,.36,.8,6),V(0,-.12,0,0,vt/6),0],[Se([[.36,-.16],[.12,.2],[0,.2]],6,0),V(0,.44,0,0,vt/6),"#ffe2bd"],[je(.12,.2,10),V(0,.66,0),1],[it(.37,.37,.12,6),V(0,-.5,0,0,vt/6),"#ff9bb0"]],"pencil"],bus:["버스 모양",()=>[[et(1.06,.86,.8,.2),xt,0],[et(1.09,.14,.83,.06),V(0,-.2,0),1],[et(.84,.24,.84,.08),V(0,.2,-.01),"#cdeeff"]],"bus"]},Tf={};for(let i in wf)Tf[i]={n:wf[i][0],f:wf[i][1],by:wf[i][2]};var Wt=(i,t)=>Qe(i,t,{s:14,k:10,cap:.16}),Kv={nub:{n:"짧은 팔",f:()=>[[Wt([[-.05,0,0],[.12,-.03,.02],[.26,-.12,.06]],[.1,.1,.11]),xt,0]]},long:{n:"긴 팔",f:()=>[[Wt([[-.05,0,0],[.16,-.08,.02],[.28,-.3,.06],[.3,-.46,.1]],[.075,.07,.07,.08]),xt,0],[tt(.1,12,9),V(.3,-.47,.1),0]]},mitt:{n:"장갑 손",f:()=>[[Wt([[-.05,0,0],[.14,-.06,.02],[.27,-.2,.05]],[.07,.065,.06]),xt,0],[tt(.13,14,10),V(.31,-.27,.07),1],[tt(.06,8,6),V(.22,-.22,.13),1],[ye(.075,.03),V(.27,-.18,.05,1.1,.5),1]]},flip:{n:"지느러미 팔",f:()=>[[gt(pt.leaf,.07,{n:22,m:8}),V(.2,-.16,.02,0,0,.75,.8,.62,1),0]]},noodle:{n:"구불구불 팔",f:()=>[[Wt([[-.04,0,0],[.12,.08,0],[.24,-.06,.02],[.36,.08,.04],[.48,.02,.06]],[.055,.055,.055,.055,.07]),xt,0]]},twig:{n:"나뭇가지 팔",f:()=>[[Wt([[-.04,0,0],[.2,.06,0],[.42,.18,.02]],[.045,.04,.03]),xt,0],[Wt([[.22,.06,0],[.34,0,.05]],[.03,.02]),xt,0],[Wt([[.3,.1,0],[.33,.25,0]],[.03,.018]),xt,0]]},star:{n:"별 손",f:()=>[[Wt([[-.05,0,0],[.14,.03,.02],[.26,.1,.05]],[.06,.055,.05]),xt,0],[gt(pt.star(),.09,{n:30,m:8}),V(.35,.15,.07,0,0,-.4,.34,.34,1),1]]},cactus:{n:"선인장 팔",by:"cactus",f:()=>[[Wt([[-.06,0,0],[.2,-.02,0],[.27,.06,0],[.28,.3,0]],[.1,.1,.1,.1]),xt,0]]}},jv={nub:{n:"짧은 다리",f:()=>[[Wt([[0,.08,0],[0,-.12,.01],[0,-.24,.03]],[.12,.12,.13]),xt,0]]},long:{n:"긴 다리",f:()=>[[Wt([[0,.08,0],[0,-.2,0],[0,-.46,0]],[.075,.07,.07]),xt,0],[tt(.12,12,9),V(0,-.48,.05,0,0,0,1,.7,1.35),0]]},paw:{n:"동물 발",f:()=>[[Wt([[0,.08,0],[0,-.1,0],[0,-.18,.01]],[.11,.1,.1]),xt,0],[tt(.14,14,10),V(0,-.2,.07,0,0,0,1,.72,1.3),1]]},boots:{n:"장화",f:()=>[[Wt([[0,.08,0],[0,-.08,0],[0,-.16,0]],[.08,.075,.075]),xt,0],[it(.115,.12,.2,14),V(0,-.2,0),1],[tt(.14,14,10),V(0,-.3,.06,0,0,0,.95,.7,1.4),1],[ye(.115,.028),V(0,-.1,0,vt/2),xn]]},bird:{n:"새 다리",f:()=>[[Wt([[0,.08,0],[0,-.2,0],[0,-.34,0]],[.035,.03,.03]),xt,0],...[-.55,0,.55].map(i=>[Wt([[0,-.33,0],[Ge(i)*.16,-.35,Xe(i)*.18]],[.035,.03]),xt,0])]},root:{n:"뿌리 다리",f:()=>[[Wt([[0,.1,0],[.02,-.12,0],[.1,-.26,.06]],[.09,.07,.035]),xt,0],[Wt([[0,-.02,0],[-.05,-.16,.04],[-.1,-.26,.1]],[.06,.05,.03]),xt,0],[Wt([[0,0,0],[.03,-.16,-.06],[.04,-.26,-.12]],[.06,.05,.03]),xt,0]]},sneaker:{n:"운동화 발",by:"shoe",f:()=>[[Wt([[0,.08,0],[0,-.1,0],[0,-.18,0]],[.07,.065,.065]),xt,0],[tt(.15,16,10),V(0,-.25,.07,0,0,0,.95,.78,1.5),1],[et(.25,.07,.43,.034),V(0,-.33,.07),xn],[et(.17,.03,.03,.012),V(0,-.15,.13,-.5),xn],[et(.17,.03,.03,.012),V(0,-.18,.19,-.5),xn],[it(.09,.1,.08,12),V(0,-.15,-.02),1]]},wheel:{n:"바퀴 발",by:"bus",f:()=>[[ye(.13,.065),V(.02,-.16,0,0,vt/2),Zv],[it(.11,.11,.09,14),V(.02,-.16,0,0,0,vt/2),1],[Wt([[0,.08,0],[.01,-.04,0],[.02,-.16,0]],[.06,.05,.05]),xt,0]]}},qd=(i,t=.05)=>()=>[[gt(i,t,{n:44,m:8,e:.4,cx:.42,cy:.02}),V(0,0,0,0,.35,.12,.85,.85,1),0],[gt(i,t*1.15,{n:44,m:6,e:.4,cx:.42,cy:.02}),V(.09,.01,0,0,.35,.12,.58,.55,1),1]],Qv={bird:{n:"깃털 날개",f:qd(pt.wing)},bfly:{n:"나비 날개",f:qd(pt.bfly)},fairy:{n:"요정 날개",f:()=>[[gt(pt.leaf,.035,{n:26}),V(.34,.2,-.04,0,.3,-1,.9,.92,1),0],[gt(pt.leaf,.035,{n:26}),V(.28,-.1,-.04,0,.3,-2,.7,.64,1),1]]},leaf:{n:"잎사귀 날개",by:"moss",f:()=>[[gt(pt.leaf,.05,{n:26}),V(.32,.24,-.04,0,.3,-.9,1,1,1),0],[gt(pt.leaf,.05,{n:26}),V(.36,-.02,-.04,0,.3,-1.65,.95,.86,1),0],[Wt([[0,0,0],[.6,.46,-.14]],[.025,.012]),xt,1]]},dragon:{n:"용 날개",by:"dragon",f:()=>[...qd(pt.bat)(),[Wt([[0,-.04,0],[.45,.22,-.16],[.84,.42,-.28]],[.05,.035,.02]),xt,0]]}},tb={cat:{n:"고양이 꼬리",by:"cat",f:()=>[[Wt([[0,0,.05],[0,-.04,-.24],[.06,.14,-.44],[.02,.4,-.4],[-.05,.5,-.36]],[.07,.065,.06,.06,.055]),xt,0],[tt(.068,10,8),V(-.055,.5,-.36),1]]},puffy:{n:"솜뭉치 꼬리",f:()=>[[Rn([he(tt(.13,12,9),0,0,-.08),he(tt(.09,9,7),.07,.05,-.12),he(tt(.09,9,7),-.07,.04,-.12),he(tt(.09,9,7),0,-.06,-.14),he(tt(.08,9,7),0,.09,-.1)]),xt,0]]},fox:{n:"여우 꼬리",f:()=>[[Wt([[0,0,.06],[0,0,-.18],[0,.16,-.4],[0,.42,-.5]],[.06,.13,.18,.12]),xt,0],[Wt([[0,.27,-.46],[0,.42,-.5],[0,.6,-.49]],[.14,.12,.02]),xt,1]]},fish:{n:"물고기 꼬리",f:()=>[[Wt([[0,0,.06],[0,0,-.16],[0,.02,-.26]],[.12,.08,.06]),xt,0],[gt(pt.heart,.05,{n:28}),V(0,.03,-.42,0,vt/2,-vt/2,.5,.44,1),1]]},lizard:{n:"공룡 꼬리",f:()=>[[Wt([[0,.02,.1],[0,-.08,-.2],[0,-.14,-.46],[0,-.04,-.72]],[.18,.14,.09,.03]),xt,0],...[[-.12,.08],[-.3,.02],[-.47,-.05]].map(([i,t],e)=>[je(.07-.012*e,.13,8),V(0,t,i,-.25),1])]},brush:{n:"붓 꼬리",f:()=>[[Wt([[0,0,.05],[0,.02,-.24],[0,.14,-.42]],[.045,.045,.05]),xt,0],[it(.065,.06,.09,12),V(0,.18,-.46,-.75),vr],[Wt([[0,.2,-.48],[0,.28,-.57],[0,.42,-.64]],[.07,.09,.01]),xt,1]]},bolt:{n:"번개 꼬리",f:()=>[[gt(pt.bolt,.06,{n:44,e:.35}),V(0,.2,-.32,0,vt/2,-.7,.8,.8,1),0]]}},eb={bear:{n:"동그란 귀",f:()=>[[tt(.15,16,12),V(0,.07,0,0,0,0,1,1,.6),0],[tt(.095,12,9),V(0,.08,.055,0,0,0,1,1,.5),1]]},mouse:{n:"커다란 귀",f:()=>[[tt(.24,18,12),V(.08,.15,0,0,0,0,1,1,.35),0],[tt(.17,14,10),V(.08,.15,.05,0,0,0,1,1,.3),1]]},cat:{n:"고양이 귀",by:"cat",f:()=>[[gt(pt.tri,.09,{n:30,m:8}),V(.01,.08,0,0,0,-.12,.52,.62,1),0],[gt(pt.tri,.05,{n:26,m:6}),V(.01,.06,.06,0,0,-.12,.3,.38,1),1]]},rabbit:{n:"긴 토끼 귀",by:"rabbit",f:()=>[[Wt([[0,-.05,0],[.02,.2,-.01],[.05,.44,-.02],[.06,.6,-.01]],[.075,.1,.1,.07]),V(0,0,0,0,0,0,1,1,.75),0],[Wt([[.01,.06,.06],[.03,.24,.055],[.05,.44,.05]],[.045,.06,.04]),V(0,0,0,0,0,0,1,1,.8),1]]},dog:{n:"처진 귀",f:()=>[[Wt([[0,-.02,0],[.13,.05,.02],[.23,-.12,.04],[.24,-.33,.05]],[.06,.09,.11,.09]),xt,0]]},elf:{n:"뾰족 귀",f:()=>[[gt(pt.leaf,.06,{n:24}),V(.16,.02,0,0,-.3,-1.15,.62,.52,1),0]]},leaf:{n:"잎사귀 귀",f:()=>[[gt(pt.leaf,.05,{n:24}),V(.06,.2,0,0,0,-.35,.62,.56,1),0],[Wt([[0,0,.03],[.13,.36,.03]],[.018,.01]),xt,1]]}},nb={small:{n:"작은 뿔",f:()=>[[je(.08,.22,14),V(0,.08,0,0,0,-.1),0]]},curl:{n:"말린 뿔",f:()=>[[Wt([[0,-.04,0],[.08,.14,-.04],[.24,.14,-.04],[.27,-.02,.02],[.17,-.06,.06]],[.085,.08,.065,.05,.03]),xt,0]]},antler:{n:"사슴 뿔",f:()=>[[Wt([[0,-.04,0],[.06,.16,0],[.18,.34,0],[.17,.5,0]],[.045,.04,.035,.025]),xt,0],[Wt([[.06,.17,0],[-.02,.32,.02]],[.032,.022]),xt,0],[Wt([[.14,.28,0],[.3,.38,.02]],[.032,.022]),xt,0]]},feeler:{n:"더듬이",f:()=>[[Wt([[0,-.03,0],[.03,.16,.02],[.12,.3,.06]],[.022,.02,.018]),xt,0],[tt(.065,12,9),V(.12,.32,.06),1]]},sprout:{n:"새싹",solo:1,f:()=>[[Wt([[0,-.04,0],[0,.14,0]],[.025,.02]),xt,1],[gt(pt.leaf,.04,{n:20}),V(.12,.19,0,0,0,-1.15,.4,.34,1),0],[gt(pt.leaf,.04,{n:20}),V(-.12,.21,0,0,0,1.05,.4,.34,1),0]]},uni:{n:"무지개 외뿔",solo:1,f:()=>[0,1,2,3].map(i=>[it(.075-.02*i,.095-.02*i,.11,14),V(0,.03+.1*i,.02+i*.01,.12),i%2?1:0])},dragon:{n:"용 뿔",by:"dragon",f:()=>[[Wt([[0,-.05,0],[.03,.12,-.05],[.1,.3,-.14],[.1,.42,-.1]],[.09,.075,.05,.012]),xt,0],[ye(.075,.018),V(.02,.08,-.03,vt/2-.3),1]]},star:{n:"별 더듬이",solo:1,by:"star",f:()=>[[Wt([[0,-.03,0],[.02,.14,0],[0,.24,0]],[.022,.02,.018]),xt,1],[gt(pt.star(),.08,{n:40,m:8}),V(0,.36,0,0,0,0,.36,.36,1),0]]}},ze=(i,t,e,n,s,r=1,a=1,o=.3)=>[tt(i,14,9),V(t,e,n,0,0,0,r,a,o),s],Bi=(i,t,e,n,s=1,r=1,a=0,o=0,l=0,c=.012)=>{let f=[];for(let h=0;h<=8;h++){let d=e+(n-e)*h/8;f.push([Xe(d)*i*s+o,Ge(d)*i*r+l,c])}return[Qe(f,[t,t],{s:14,k:7,cap:.08}),xt,a]},ib={dot:{n:"콩 눈",f:()=>[ze(.058,0,0,.005,0,1,1.25,.6),ze(.018,.018,.03,.036,xn)]},round:{n:"동그란 눈",f:()=>[ze(.1,0,0,0,xn,1,1.1,.4),ze(.062,0,-.005,.03,0,1,1.1,.35),ze(.02,.02,.025,.048,xn)]},spark:{n:"반짝 눈",f:()=>[ze(.095,0,0,0,0,1,1.25,.4),ze(.034,.028,.045,.034,xn),ze(.018,-.028,-.045,.034,xn),ze(.05,0,-.05,.022,1,1,.7,.3)]},smile:{n:"웃는 눈",f:()=>[Bi(.075,.018,.15,vt-.15,1,1.05,0,0,-.03)]},sleepy:{n:"졸린 눈",f:()=>[ze(.09,0,0,0,xn,1,1,.4),ze(.055,0,-.025,.03,0,1,1,.35),[es(.1,vt/2,14),V(0,.004,0,.25,0,0,1,1,.5),1]]},closed:{n:"감은 눈",f:()=>[Bi(.075,.017,vt+.2,2*vt-.2,1,.8,0,0,.03),Bi(.02,.012,0,.1,1,1,0,.075,0)]},star:{n:"별 눈",f:()=>[[gt(pt.star(),.035,{n:40,m:6}),V(0,0,.01,0,0,0,.24,.24,1),0],ze(.018,.02,.03,.045,xn)]},heart:{n:"하트 눈",f:()=>[[gt(pt.heart,.035,{n:30,m:6}),V(0,0,.01,0,0,0,.2,.2,1),0],ze(.016,.03,.03,.045,xn)]},swirl:{n:"빙글 눈",f:()=>{let i=[];for(let t=0;t<=26;t++){let e=t*.55,n=.012+.0034*t;i.push([Xe(e)*n,Ge(e)*n,.034])}return[ze(.1,0,0,0,xn,1,1,.35),[Qe(i,[.012,.012],{s:40,k:6}),xt,0]]}},one:{n:"커다란 외눈",solo:1,by:"alien",f:()=>[ze(.21,0,0,0,xn,1,1,.35),ze(.125,0,-.005,.05,1,1,1,.32),ze(.075,0,-.005,.078,0,1,1,.3),ze(.03,.035,.04,.1,xn)]},owl:{n:"부엉이 눈",by:"owl",f:()=>[ze(.17,0,0,-.01,1,1,1,.3),ze(.12,0,0,.03,xn,1,1,.25),ze(.075,0,0,.05,0,1,1,.3),ze(.024,.025,.03,.072,xn)]}},sb={smile:{n:"빙그레",f:()=>[Bi(.09,.016,vt+.35,2*vt-.35,1,.8,0,0,.05)]},open:{n:"활짝",f:()=>[[gt(i=>{let t=i*2*vt;return[.5*Xe(t),Ge(t)>0?.12*Ge(t):.55*Ge(t)]},.05,{n:24,m:6,e:.5}),V(0,.02,.004,0,0,0,.24,.24,.6),0],ze(.045,0,-.055,.026,1,1.1,.7,.3)]},cat:{n:"고양이 입",f:()=>[Bi(.045,.014,vt+.1,2*vt-.1,1,.9,0,-.045,.02),Bi(.045,.014,vt+.1,2*vt-.1,1,.9,0,.045,.02)]},oh:{n:"오!",f:()=>[ze(.045,0,0,0,0,1,1.25,.45),ze(.026,0,-.02,.016,1,1,.8,.3)]},flat:{n:"덤덤",f:()=>[Bi(.09,.015,0,vt,1,.02,0)]},wavy:{n:"꼬물꼬물",f:()=>[[Qe([[-.1,0,.012],[-.06,.025,.012],[-.02,-.015,.012],[.03,.025,.012],[.07,-.015,.012],[.1,.01,.012]],[.014,.014],{s:22,k:7}),xt,0]]},tongue:{n:"메롱",f:()=>[Bi(.09,.015,vt+.25,2*vt-.25,1,.6,0,0,.04),[gt(pt.oval(.5,.6),.02,{n:18,m:6}),V(.03,-.045,.014,0,0,0,.085,.1,1),1]]},grin:{n:"씨익",f:()=>[[gt(i=>{let t=i*2*vt;return[.5*Xe(t),Ge(t)>0?.1*Ge(t):.42*Ge(t)]},.05,{n:24,m:6,e:.45}),V(0,.02,0,0,0,0,.3,.24,.6),0],[et(.2,.04,.02,.01),V(0,.005,.024),xn]]},sad:{n:"시무룩",f:()=>[Bi(.08,.015,.35,vt-.35,1,.7,0,0,-.05)]},fang:{n:"송곳니",f:()=>[Bi(.1,.015,vt+.3,2*vt-.3,1,.6,0,0,.05),[je(.022,.05,8),V(.05,-.03,.016,vt),xn]]},beak:{n:"새 부리",f:()=>[[je(.09,.17,12),V(0,.01,.07,vt/2,0,0,1.15,1,.8),0]]},spout:{n:"주전자 주둥이",by:"kettle",f:()=>[[Wt([[0,-.04,-.05],[0,-.02,.14],[0,.1,.26],[0,.16,.32]],[.1,.075,.055,.06]),xt,0],[ye(.055,.018),V(0,.155,.315,1),1]]}},rb={button:{n:"단추 코",f:()=>[ze(.05,0,0,.015,0,1.1,.85,.8)]},tri:{n:"세모 코",f:()=>[[gt(pt.tri,.04,{n:24,m:6}),V(0,0,.01,0,0,vt,.13,.11,1),0]]},pig:{n:"돼지 코",f:()=>[[gt(pt.oval(.5,.38),.05,{n:24,m:8,e:.35}),V(0,0,.01,0,0,0,.24,.24,1),0],ze(.02,.04,0,.055,1,.8,1.3,.4),ze(.02,-.04,0,.055,1,.8,1.3,.4)]},carrot:{n:"당근 코",f:()=>[[je(.05,.3,12),V(0,0,.13,vt/2),0]]},big:{n:"왕코",f:()=>[[tt(.1,16,12),V(0,0,.05,0,0,0,1,.9,.9),0]]}},ab={flat:{n:"일자 눈썹",f:()=>[[Qe([[-.07,0,.014],[.07,0,.014]],[.02,.02],{k:7}),xt,0]]},arc:{n:"둥근 눈썹",f:()=>[Bi(.09,.016,.5,vt-.5,1,.7,0,0,-.05)]},angry:{n:"씩씩한 눈썹",f:()=>[[Qe([[-.08,-.035,.014],[.07,.035,.014]],[.024,.016],{k:7}),xt,0]]},worry:{n:"걱정 눈썹",f:()=>[[Qe([[-.07,.035,.014],[.07,-.025,.014]],[.018,.016],{k:7}),xt,0]]},thick:{n:"송충이 눈썹",f:()=>[[Rn([0,1,2,3].map(i=>he(tt(.03,9,7),-.066+.044*i,.01*(i%2),.016))),xt,0]]}},ob={round:{n:"동그란 볼",f:()=>[ze(.062,0,0,-.004,0,1.15,.8,.22)]},heart:{n:"하트 볼",f:()=>[[gt(pt.heart,.018,{n:26,m:6}),V(0,0,.004,0,0,0,.14,.14,1),0]]},star:{n:"별 볼",f:()=>[[gt(pt.star(),.018,{n:30,m:6}),V(0,0,.004,0,0,0,.16,.16,1),0]]},line:{n:"빗금 볼",f:()=>[-1,0,1].map(i=>[Qe([[-.015+.035*i,-.028,.008],[.015+.035*i,.028,.008]],[.009,.009],{k:6}),xt,0])},whisk:{n:"수염",f:()=>[-1,0,1].map(i=>[Qe([[0,.03*i,.01],[.2,.055*i,-.01]],[.009,.007],{k:6}),xt,0])},freckle:{n:"주근깨",f:()=>[[-.035,.01],[0,-.02],[.035,.012]].map(i=>ze(.013,i[0],i[1],.004,0))}},lb={straw:{n:"밀짚모자",by:"q:momo",f:()=>[[Se([[0,.2],[.2,.19],[.26,.1],[.28,0],[.52,-.05],[.56,-.045],[.52,-.015],[.29,.03]],28),V(0,.02,0),0],[ye(.27,.035),V(0,.055,0,vt/2),1]]},cap:{n:"야구 모자",f:()=>[[es(.36,vt/2,22),V(0,-.05,0,0,0,0,1,.82,1),0],[gt(pt.oval(.5,.5),.035,{n:22,m:6}),V(0,-.03,.34,vt/2-.1,0,0,.62,.56,1),1],[tt(.035,8,6),V(0,.25,0),1]]},beanie:{n:"털모자",f:()=>[[es(.38,vt/2,22),V(0,-.03,0,0,0,0,1,.95,1),0],[ye(.36,.07),V(0,-.02,0,vt/2),1],[Rn([he(tt(.1,10,8),0,0,0),he(tt(.06,8,6),.06,.05,0),he(tt(.06,8,6),-.06,.05,.02),he(tt(.06,8,6),0,.04,.07)]),V(0,.38,0),1]]},party:{n:"고깔모자",f:()=>[[je(.22,.48,20),V(0,.2,0),0],[tt(.06,10,8),V(0,.45,0),1]]},beret:{n:"화가 모자",f:()=>[[gt(pt.oval(.5,.5),.13,{n:26,m:10}),V(.05,.05,0,vt/2,.12,0,.86,.86,1),0],[Wt([[0,0,0],[.02,.09,0]],[.025,.02]),V(.04,.12,0),0],[ye(.27,.03),V(0,-.01,0,vt/2),1]]},crown:{n:"왕관",by:"q:festival",f:()=>[[it(.28,.25,.13,24),V(0,.05,0),0],...[0,1,2,3,4,5].map(i=>[je(.085,.18,8),V(Ge(i*vt/3)*.24,.17,Xe(i*vt/3)*.24),0]),...[0,1,2,3,4,5].map(i=>[tt(.034,8,6),V(Ge(i*vt/3)*.25,.27,Xe(i*vt/3)*.25),1])]},top:{n:"신사 모자",by:"q:intro",f:()=>[[Se([[0,.42],[.24,.42],[.25,.38],[.22,.02],[.42,0],[.44,-.02],[.42,-.035],[.1,-.03]],26,0),xt,0],[it(.228,.224,.07,24),V(0,.07,0),1]]},wreath:{n:"꽃 화관",by:"q:colors",f:()=>[[ye(.32,.03),V(0,-.02,0,vt/2),em],...Array.from({length:9},(i,t)=>[gt(pt.flower(5),.07,{n:30,m:6}),V(Ge(t*vt*2/9)*.33,0,Xe(t*vt*2/9)*.33,0,t*vt*2/9,0,.2,.2,1),t%2?1:0]),...Array.from({length:9},(i,t)=>[tt(.03,8,6),V(Ge(t*vt*2/9)*.38,0,Xe(t*vt*2/9)*.38),vr])]},mushroom:{n:"버섯 갓",by:"mushroom",f:()=>[[Se([[0,.36],[.22,.32],[.46,.14],[.56,-.06],[.5,-.13],[.2,-.06],[0,-.05]],28),xt,0],...[[0,.36,0,.1],[.3,.22,.14,.075],[-.26,.23,.2,.085],[.05,.19,.4,.07],[-.1,.24,-.32,.09],[.32,.17,-.22,.07]].map(i=>[tt(i[3],12,8),V(i[0],i[1],i[2],0,0,0,1,.5,1),1])]},acorn:{n:"도토리 깍지",by:"acorn",f:()=>[[Se([[0,.3],[.2,.27],[.42,.1],[.5,-.06],[.46,-.12],[.3,-.08]],24),xt,0],...Array.from({length:18},(i,t)=>[tt(.05,7,5),V(Ge(t*1.05)*(t<9?.44:.3),t<9?.04:.2,Xe(t*1.05)*(t<9?.44:.3)),0]),[Wt([[0,.26,0],[.02,.38,0],[.06,.45,0]],[.04,.035,.03]),xt,1]]},umb:{n:"우산 지붕",by:"umbrella",f:()=>{let i=Se([[0,.36],[.3,.28],[.6,.06],[.72,-.14],[.68,-.13],[.4,.06],[0,.14]],32),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getZ(e),r=Math.hypot(n,s),a=Math.atan2(n,s);t.setY(e,t.getY(e)-.09*(r/.72)**2*(1-Math.abs(Xe(a*4))))}return i.computeVertexNormals(),[[i,xt,0],[Wt([[0,.32,0],[0,.48,0]],[.03,.02]),xt,1],...Array.from({length:8},(e,n)=>[tt(.03,7,5),V(Ge(n*vt/4)*.71,-.14,Xe(n*vt/4)*.71),1])]}},cream:{n:"크림 소용돌이",by:"icecream",f:()=>{let i=[];for(let e=0;e<=34;e++){let n=e/34,s=n*vt*5.4,r=.3*(1-n*.96);i.push([Xe(s)*r,-.02+n*.46,Ge(s)*r])}return[[Qe(i,[.16,.13,.1,.05],{s:56,k:9,cap:.04}),xt,0],[tt(.075,12,9),V(.02,.5,0),1]]}},chef:{n:"요리사 모자",by:"sign",f:()=>[[it(.27,.25,.24,22),V(0,.08,0),0],[Rn(Array.from({length:6},(i,t)=>he(tt(.16,12,9),Ge(t*vt/3)*.17,.3,Xe(t*vt/3)*.17)).concat([he(tt(.19,12,9),0,.36,0)])),xt,0],[ye(.262,.02),V(0,-.01,0,vt/2),1]]},cork:{n:"새 둥지",f:()=>[[ye(.24,.08),V(0,.02,0,vt/2),0],[ye(.22,.06),V(0,.08,0,vt/2+.08),0],...[[-.08,.03],[.08,.05],[0,-.09]].map(i=>[tt(.09,12,9),V(i[0],.1,i[1],0,0,0,.85,1.1,.85),1])]}},cb={bob:{n:"단발머리",f:()=>[[Rn([he(es(.55,vt*.6,26),0,0,-.02,-.62),he(gt(pt.oval(.5,.5),.12,{n:20,m:8}),.44,-.12,-.05,0,1.2,0,.5,.62,1),he(gt(pt.oval(.5,.5),.12,{n:20,m:8}),-.44,-.12,-.05,0,-1.2,0,.5,.62,1),he(tt(.44,18,12),0,-.12,-.16,0,0,0,1.06,.9,.8)]),xt,0],[gt(pt.oval(.5,.2),.1,{n:22,m:7}),V(.06,.27,.42,-.6,0,-.12,.74,.8,1),0]]},short:{n:"짧은 머리",f:()=>[[Rn([he(es(.545,vt*.52,26),0,.01,-.03,-.5),...[-.3,-.1,.12,.3].map((i,t)=>he(tt(.13,12,9),i,.33-.06*Math.abs(i)*2,.36-.1*Math.abs(i),0,0,.3*i,1.1,.85,.7))]),xt,0]]},pig:{n:"양갈래",f:()=>[[Rn([he(es(.548,vt*.58,26),0,0,-.03,-.62),he(tt(.17,14,10),.58,.1,-.05),he(tt(.13,12,9),.66,-.1,-.05),he(tt(.17,14,10),-.58,.1,-.05),he(tt(.13,12,9),-.66,-.1,-.05)]),xt,0],[gt(pt.oval(.5,.2),.1,{n:22,m:7}),V(-.14,.28,.4,-.6,0,.2,.5,.8,1),0],[gt(pt.oval(.5,.2),.1,{n:22,m:7}),V(.16,.28,.4,-.6,0,-.2,.5,.8,1),0],[ye(.09,.035),V(.5,.16,-.04,0,vt/2),1],[ye(.09,.035),V(-.5,.16,-.04,0,vt/2),1]]},curl:{n:"곱슬머리",f:()=>{let i=[he(es(.53,vt*.55,20),0,0,-.04,-.6)];for(let t=0;t<24;t++){let e=(t+.5)/24,n=1-e*.98,s=Math.sqrt(1-n*n),r=t*2.4,a=Ge(r)*s;a>.5&&n<.5||i.push(he(tt(.17,9,7),Xe(r)*s*.48,n*.48,a*.46-.03))}return[[Rn(i),xt,0]]}},spiky:{n:"삐죽머리",f:()=>{let i=[he(es(.545,vt*.52,24),0,.01,-.03,-.5)];for(let t=0;t<9;t++){let e=-1.2+.3*t;i.push(he(je(.13,.34,10),Ge(e)*.42,.44-.12*Math.abs(e),.1*Xe(t*2),.2*Xe(t*2),0,-e*.7))}for(let t=0;t<5;t++)i.push(he(je(.12,.26,10),-.3+.15*t,.36-.03*Math.abs(t-2),.36,2.1,0,0));return[[Rn(i),xt,0]]}},long:{n:"긴 머리",f:()=>[[Rn([he(es(.55,vt*.6,26),0,0,-.02,-.62),he(Wt([[0,.2,-.36],[0,-.3,-.46],[0,-.78,-.4]],[.4,.42,.26]),0,0,.04,0,0,0,1.1,1,.7),he(Wt([[.46,.1,0],[.5,-.3,.02],[.44,-.62,.04]],[.12,.13,.06])),he(Wt([[-.46,.1,0],[-.5,-.3,.02],[-.44,-.62,.04]],[.12,.13,.06]))]),xt,0],[gt(pt.oval(.5,.2),.1,{n:22,m:7}),V(.12,.28,.41,-.6,0,-.2,.66,.8,1),0]]}},$d=(i,t,e)=>[-1,1].flatMap(n=>[[gt(i,.025,{n:36,m:6,e:.3}),V(.17*n,0,.05,0,0,0,t,t,1),0],[gt(i,.03,{n:36,m:6,e:.3}),V(.17*n,0,.054,0,0,0,t*.74,t*.74,1),e||1]]).concat([[Wt([[-.05,.01,.055],[.05,.01,.055]],[.016,.016]),xt,0]]),fb={round:{n:"동그란 안경",f:()=>[-1,1].map(i=>[ye(.115,.018),V(.17*i,0,.055),0]).concat([[Wt([[-.06,.01,.06],[0,.03,.065],[.06,.01,.06]],[.015,.015]),xt,0]])},square:{n:"네모 선글라스",f:()=>$d(pt.square,.28)},star:{n:"별 안경",by:"q:mix",f:()=>$d(pt.star(),.34)},heart:{n:"하트 안경",by:"q:face",f:()=>$d(pt.heart,.3)},goggle:{n:"물안경",f:()=>[[gt(pt.oval(.5,.32),.07,{n:30,m:7,e:.3}),V(0,0,.02,0,0,0,.7,.7,1),0],[gt(pt.oval(.5,.3),.08,{n:30,m:7,e:.3}),V(0,0,.025,0,0,0,.56,.54,1),1]]}},Yd=()=>[[gt(pt.heart,.07,{n:26,m:7}),V(.13,0,0,0,0,-vt/2,.24,.26,1),0],[gt(pt.heart,.07,{n:26,m:7}),V(-.13,0,0,0,0,vt/2,.24,.26,1),0],[tt(.05,10,8),V(0,0,.03),1]],hb={top:{n:"머리 리본",at:"top",f:()=>Yd().map(([i,t,e])=>[i,V(.16,.1,.06,0,.1,-.3,1.15).multiply(t),e])},neck:{n:"나비넥타이",at:"neckf",f:()=>Yd().map(([i,t,e])=>[i,V(0,0,.04,0,0,0,.95).multiply(t),e])},back:{n:"커다란 등 리본",at:"back",f:()=>[...Yd().map(([i,t,e])=>[i,V(0,0,-.06,0,vt,0,2.1).multiply(t),e]),[Wt([[0,0,-.06],[.12,-.24,-.12],[.18,-.42,-.1]],[.05,.055,.03]),xt,0],[Wt([[0,0,-.06],[-.12,-.24,-.12],[-.18,-.42,-.1]],[.05,.055,.03]),xt,0]]}},db={tee:{n:"티셔츠",shell:[-.22,.34],f:()=>[]},pants:{n:"바지",shell:[-.7,-.14],f:()=>[]},suit:{n:"우주복",by:"q:place",shell:[-.7,.36],f:()=>[]},skirt:{n:"나풀 치마",at:"waist",f:()=>{let i=Se([[.96,.08],[1.02,.02],[1.25,-.2],[1.42,-.36],[1.38,-.37],[1.1,-.2]],36),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getZ(e),r=t.getY(e),a=Math.atan2(n,s),o=1+.07*Xe(a*10)*Math.max(0,.1-r)/.4;t.setXYZ(e,n*o,r,s*o)}return i.computeVertexNormals(),[[i,xt,0],[ye(1,.045),V(0,.06,0,vt/2),1]]}},cape:{n:"망토",at:"neck",f:()=>{let i=gt(e=>{let n=e*4;return n<1?[-.55+n*1.1,-1]:n<2?[.55-(n-1)*.22,-1+(n-1)*1.05]:n<3?[.33-(n-2)*.66,.05]:[-.33-(n-3)*.22,.05-(n-3)*1.05]},.035,{n:60,m:8,e:.25,cy:-.5}),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e);t.setZ(e,t.getZ(e)-.44-.18*Math.max(0,-s)+n*n*.85+.03*Ge(n*16)*Math.max(0,-s))}return i.computeVertexNormals(),[[i,xt,0],[ye(.34,.05),V(0,.02,0,vt/2),1],[tt(.06,10,8),V(0,0,.38),vr]]}},scarf:{n:"목도리",at:"neck",f:()=>[[ye(.36,.095),V(0,0,0,vt/2),0],[Wt([[.14,-.02,.38],[.18,-.2,.47],[.18,-.36,.46]],[.085,.085,.08]),V(0,0,0,0,0,0,1,1,.95),0],[ye(.075,.022),V(.18,-.3,.465,vt/2),1]]},apron:{n:"화가 앞치마",by:"q:first",at:"front0",f:()=>[[gt(pt.square,.03,{n:36,m:6,e:.25}),V(0,-.06,.03,-.06,0,0,.72,.76,1),0],[gt(pt.square,.03,{n:28,m:6,e:.25}),V(0,-.16,.055,-.06,0,0,.36,.26,1),1],[tt(.045,8,6),V(-.14,.1,.055,0,0,0,1,1,.3),"#ff7a6b"],[tt(.035,8,6),V(.12,.06,.055,0,0,0,1,1,.3),"#4db8ff"],[tt(.03,8,6),V(.02,.16,.05,0,0,0,1,1,.3),vr]]}},ub={beads:{n:"구슬 목걸이",at:"neck",f:()=>Array.from({length:16},(i,t)=>[tt(.055,9,7),V(Ge(t*vt/8)*.38,-.03+.04*Xe(t*vt/8)*-1,Xe(t*vt/8)*.38),t%2])},medal:{n:"별 메달",by:"q:gallery",at:"front0",f:()=>[[gt(pt.star(),.04,{n:40,m:6}),V(0,.02,.05,0,0,0,.3,.3,1),0],[it(.1,.1,.03,20),V(0,.02,.03,vt/2),1]]},badge:{n:"이름표",at:"front0",f:()=>[[et(.26,.15,.03,.014),V(.17,.1,.03),0],[et(.16,.02,.02,.008),V(.17,.12,.048),1],[et(.12,.02,.02,.008),V(.17,.08,.048),1]]},bag:{n:"작은 가방",at:"side",f:()=>[[et(.14,.3,.32,.06),V(.07,-.2,0),0],[et(.05,.14,.33,.02),V(.13,-.12,0),1],[tt(.03,8,6),V(.165,-.18,0),vr]]},back:{n:"책가방",at:"back",f:()=>[[et(.5,.52,.24,.1),V(0,0,-.1),0],[et(.36,.2,.08,.04),V(0,-.1,-.23),1],[ye(.07,.02),V(0,.28,-.08),1]]},balloon:{n:"풍선",at:"hand",f:()=>[[Wt([[0,-.02,0],[.03,.4,0],[0,.8,0]],[.01,.01]),xt,"#ffffff"],[Se([[0,.27],[.16,.2],[.21,.03],[.12,-.17],[.03,-.24],[0,-.24]],18),V(0,1.04,0),0]]},wand:{n:"요술봉",at:"hand",f:()=>[[Wt([[0,-.14,.03],[0,.32,.06]],[.026,.022]),xt,1],[gt(pt.star(),.06,{n:40,m:6}),V(0,.44,.07,0,0,0,.32,.32,1),0]]},brush:{n:"커다란 붓",by:"q:first",at:"hand",f:()=>[[Wt([[0,-.3,.03],[0,.34,.06]],[.03,.04]),xt,Jv],[it(.06,.05,.1,12),V(0,.38,.063),vr],[Wt([[0,.42,.065],[0,.53,.07],[.03,.68,.07]],[.06,.08,.01]),xt,0]]},flower:{n:"꽃 한 송이",at:"hand",f:()=>[[Wt([[0,-.14,.02],[0,.24,.05]],[.018,.018]),xt,em],[gt(pt.flower(),.04,{n:36,m:6}),V(0,.33,.06,0,0,0,.28,.28,1),0],[tt(.045,9,7),V(0,.33,.1),1]]},lolli:{n:"막대 사탕",at:"hand",f:()=>[[Wt([[0,-.12,.03],[0,.2,.05]],[.015,.015]),xt,xn],[it(.14,.14,.05,22),V(0,.32,.055,vt/2),0],[ye(.075,.022),V(0,.32,.082),1]]}},pb={stem:{n:"꼭지와 잎",by:"apple",at:"top",f:()=>[[Wt([[0,-.1,0],[.01,.06,0],[.06,.17,0]],[.03,.028,.035]),xt,1],[gt(pt.leaf,.04,{n:22}),V(.16,.12,0,0,0,-1.1,.34,.36,1),0]]},petals:{n:"해바라기 꽃잎",by:"sunflower",at:"face",f:()=>Array.from({length:14},(i,t)=>{let e=t*vt/7;return[gt(pt.leaf,.035,{n:18,m:6}),V(Ge(e)*.6,Xe(e)*.6,-.03-t%2*.03,0,0,-e,.55,.46,1),t%2?1:0]})},halo:{n:"빛나는 고리",at:"top",f:()=>[[ye(.25,.035),V(0,.24,0,vt/2-.1),0]]},orbit:{n:"도는 별",by:"star",at:"spin",f:()=>[[ye(.78,.012),V(0,0,0,vt/2+.22),1],...[0,1,2].map(i=>[gt(pt.star(),.06,{n:36,m:6}),V(Xe(i*2.094)*.78,Ge(i*2.094)*-.17*0,Ge(i*2.094)*.76,0,0,0,.24,.24,1),0])]},handle:{n:"주전자 손잡이",by:"kettle",at:"back",f:()=>[[ye(.2,.045),V(0,.02,-.1,0,vt/2),0]]},spike:{n:"등 가시",at:"back",f:()=>[-1,0,1].map(i=>[je(.1-.015*Math.abs(i),.2,8),V(0,.24*i,-.06,-vt/2+.35*-i),0])},moss:{n:"이끼와 꽃",by:"stone",at:"top",f:()=>[[Rn([[0,0,0,.2],[.17,-.02,.05,.14],[-.17,-.03,.03,.15],[.02,-.02,.17,.13],[0,-.03,-.16,.14]].map(i=>he(tt(i[3],10,7),i[0],i[1],i[2],0,0,0,1,.5,1))),xt,0],[gt(pt.flower(5),.03,{n:30,m:6}),V(.1,.12,.08,-.5,0,0,.18,.18,1),1],[tt(.025,8,6),V(.1,.135,.1),vr]]},shine:{n:"반짝 가루",by:"q:allkind",at:"spin",f:()=>Array.from({length:10},(i,t)=>{let e=t*2.4,n=-.5+t*.12;return[gt(pt.star(4,.3),.03,{n:24,m:6}),V(Xe(e)*.75,n,Ge(e)*.75,0,e,0,.16,.16,1),t%2]})},raindrop:{n:"빗방울 장식",by:"drop",at:"spin",f:()=>Array.from({length:6},(i,t)=>{let e=t*vt/3;return[Se([[0,.1],[.03,.02],[.045,-.03],[0,-.07]],10),V(Xe(e)*.76,.15*(t%2),Ge(e)*.76,0,0,0,1.3),0]})},fire:{n:"불꽃",by:"dragon",at:"back",f:()=>[[Se([[0,.36],[.05,.22],[.14,.04],[.15,-.08],[0,-.18]],14),V(0,.12,-.16,-.5),0],[Se([[0,.2],[.03,.12],[.08,0],[.08,-.06],[0,-.12]],12),V(0,.1,-.14,-.5,0,0,1.25),1]]}},Ce={body:{n:"몸통",ic:"body",P:Tf,c:["#ffb3a7","#fff3d6"]},head:{n:"머리",ic:"head",P:Tf,none:1,c:["#ffd9a8","#fff3d6"]},arms:{n:"팔",ic:"arm",P:Kv,none:1,pair:1,at:"side",y:.1,c:["#ffb3a7","#ffffff"]},legs:{n:"다리",ic:"leg",P:jv,none:1,pair:1,at:"bottom",x:.2,c:["#ffb3a7","#ff8f6b"]},wings:{n:"날개",ic:"wing",P:Qv,none:1,pair:1,at:"wing",x:.1,y:.12,c:["#ffffff","#bfe6ff"]},tail:{n:"꼬리",ic:"tail",P:tb,none:1,at:"back",y:-.22,c:["#ffb3a7","#ffffff"]},ears:{n:"귀",ic:"ear",P:eb,none:1,pair:1,at:"top",x:.27,h:1,c:["#ffd9a8","#ffb3c1"]},horns:{n:"뿔",ic:"horn",P:nb,none:1,pair:1,at:"top",x:.17,h:1,c:["#fff1c9","#ffc93c"]},eyes:{n:"눈",ic:"eye",P:ib,none:1,pair:1,at:"front",x:.17,y:.06,h:1,c:["#2f2850","#8fd3ff"]},brows:{n:"눈썹",ic:"brow",P:ab,none:1,pair:1,at:"front",x:.17,y:.23,h:1,c:["#5a4334","#5a4334"]},nose:{n:"코",ic:"nose",P:rb,none:1,at:"front",y:-.03,h:1,c:["#ff8f7a","#8a4a40"]},mouth:{n:"입",ic:"mouth",P:sb,none:1,at:"front",y:-.13,h:1,c:["#7a3148","#ff8fa3"]},cheek:{n:"볼",ic:"cheek",P:ob,none:1,pair:1,at:"front",x:.28,y:-.07,h:1,c:["#ff9bb0","#ff9bb0"]},hair:{n:"머리카락",ic:"hair",P:cb,none:1,at:"wrap",h:1,c:["#6b4632","#ff7a8a"]},hat:{n:"모자",ic:"hat",P:lb,none:1,at:"top",x:0,h:1,c:["#ff7a6b","#ffe08a"]},glasses:{n:"안경",ic:"glass",P:fb,none:1,at:"front",x:0,y:.06,h:1,c:["#4a3f7a","#a9e4ff"]},ribbon:{n:"리본",ic:"ribbon",P:hb,multi:3,h:1,c:["#ff6f91","#ffd1dc"]},cloth:{n:"옷",ic:"cloth",P:db,multi:3,c:["#5bb8f0","#ffffff"]},acc:{n:"장신구",ic:"acc",P:ub,multi:4,c:["#ffc93c","#ff7a6b"]},special:{n:"특별 장식",ic:"special",P:pb,multi:4,c:["#ffd84d","#8fd3ff"]},block:{n:"블록",ic:"block",P:Tf,multi:14,at:"center",c:["#9fd8c8","#ffffff"]}},nm={"special/stem":["#6cc36a","#8a5a3c"],"special/petals":["#ffc93c","#ffb020"],"special/moss":["#7cc46b","#ff9bb0"],"special/raindrop":["#7cc8ff","#fff"],"special/handle":["#5bb8f0","#fff"],"special/fire":["#ff7a3c","#ffd84d"],"hat/mushroom":["#ff6b5e","#fff6e6"],"hat/acorn":["#a5713f","#7a5030"],"hat/umb":["#5bb8f0","#ffd84d"],"hat/cream":["#fff0f3","#ff5d6c"],"hat/chef":["#ffffff","#ff7a6b"],"hat/crown":["#ffc93c","#ff6f91"],"hat/straw":["#f5d489","#ff7a6b"],"hat/top":["#4a3f7a","#ff7a8a"],"hat/wreath":["#ff9bb0","#ffffff"],"hat/cork":["#b5844f","#bfe9e2"],"horns/sprout":["#7ccf6b","#5aa552"],"horns/dragon":["#fff1c9","#ffc93c"],"horns/uni":["#ff9bb0","#a9e4ff"],"horns/star":["#ffd84d","#fff"],"horns/antler":["#b5844f","#fff"],"arms/twig":["#a5713f","#fff"],"wings/leaf":["#7ccf6b","#4f9a4a"],"wings/dragon":["#8b7be8","#ffb3a7"],"nose/carrot":["#ff9440","#fff"],"mouth/beak":["#ffb020","#fff"],"mouth/spout":["#5bb8f0","#fff"],"eyes/one":["#2f2850","#5fd0a5"],"eyes/owl":["#2f2850","#ffd84d"],"legs/bird":["#ffa53c","#fff"],"legs/wheel":["#8a86a8","#ffd84d"],"acc/brush":["#ff7a6b","#fff"],"acc/flower":["#ff9bb0","#ffd84d"],"body/bread":["#c98a4b","#ffeccb"],"head/bread":["#c98a4b","#ffeccb"],"body/roll":["#2f4a3a","#fffaf0"],"head/roll":["#2f4a3a","#fffaf0"],"ears/leaf":["#7ccf6b","#4f9a4a"],"cloth/cape":["#e8505b","#ffd84d"],"cloth/apron":["#fff3d6","#ffd1a8"]},Po=[{n:"무늬 없음"},{n:"줄무늬"},{n:"물방울무늬"},{n:"바둑판무늬"},{n:"세로줄무늬"},{n:"얼룩무늬"},{n:"하트 무늬",by:"q:obs3"},{n:"별 무늬",by:"q:hidden"},{n:"물결무늬",by:"q:drops5"},{n:"비늘무늬",by:"dragon"},{n:"가시무늬",by:"cactus"},{n:"꽃무늬",by:"q:talk"},{n:"아래로 물들기"}],Af=[{n:"보송보송"},{n:"반들반들"},{n:"금빛",by:"q:allobs"},{n:"무지갯빛",by:"q:allkind"},{n:"야광",by:"q:drops10"},{n:"반짝이",by:"q:mission"}];var im=["root","body","head","armL","armR","legL","legR","wingL","wingR","tail","eyes","spin"],mb={nub:[.26,-.12,.06],long:[.3,-.47,.1],mitt:[.31,-.27,.07],flip:[.3,-.26,.05],noodle:[.48,.02,.06],twig:[.42,.18,.02],star:[.35,.15,.07],cactus:[.28,.3,0]},sm=new Map;function ns(i,t){let e=i+"/"+t+"/"+aa,n=sm.get(e);if(!n){let s=Ce[i].P[t];n=s?s.f():[];for(let r of n)r[0].index||r[0].setIndex([...Array(r[0].attributes.position.count).keys()]);sm.set(e,n)}return n}var oa=(i,t)=>nm[i+"/"+t]||Ce[i].c,fn=(i,t,e,n,s={})=>{let r=oa(i,t);return Object.assign({k:i,t,c:e||r[0],c2:n||r[1],p:0,f:0,o:[0,0,0],r:[0,0,0],s:1,w:1,h:1,d:1},s)},Rf=i=>Object.assign(fn(i.k,i.t),i,{o:(i.o||[0,0,0]).slice(),r:(i.r||[0,0,0]).slice()}),Pn={uTime:{value:0},uNight:{value:0}};function Kd(i){let t=new Ui({vertexColors:!0}),e={value:-1};return t.userData.sel=e,t.onBeforeCompile=n=>{n.uniforms.uTime=Pn.uTime,n.uniforms.uNight=Pn.uNight,n.uniforms.uSel=e,n.vertexShader=`attribute vec3 aC2,aLP,aMe;varying vec3 vC2,vLP,vMe;
`+n.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
vC2=aC2;vLP=aLP;vMe=aMe;`),n.fragmentShader=`varying vec3 vC2,vLP,vMe;uniform float uTime,uNight,uSel;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float sdH(vec2 p){p.x=abs(p.x);p.y+=.55;if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.3535;return sqrt(min(dot(p-vec2(0,1),p-vec2(0,1)),dot(p-.5*max(p.x+p.y,0.),p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
vec3 hsv(float h){return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
float pat(float id,vec3 q){vec3 n=abs(normalize(cross(dFdx(q),dFdy(q))));vec2 u=n.z>=n.x&&n.z>=n.y?q.xy:n.x>n.y?q.zy:q.xz;float a=atan(q.x,q.z);
 if(id<1.5)return smoothstep(-.12,.12,sin(q.y*34.));
 if(id<2.5){vec2 g=u*6.2;g.x+=.5*mod(floor(g.y),2.);return 1.-smoothstep(.25,.3,length(fract(g)-.5));}
 if(id<3.5){vec2 g=floor(u*7.+.5);return mod(g.x+g.y,2.);}
 if(id<4.5)return smoothstep(-.12,.12,sin(a*12.));
 if(id<5.5)return smoothstep(.55,.6,n2(u*5.+7.));
 if(id<6.5){vec2 g=u*5.4;g.x+=.5*mod(floor(g.y),2.);return 1.-smoothstep(-.03,.05,sdH((fract(g)-.5)*2.3));}
 if(id<7.5){vec2 g=u*5.2;g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;float r=length(f),b=atan(f.x,f.y);return 1.-smoothstep(-.02,.03,r-(.2+.12*cos(b*5.)));}
 if(id<8.5)return smoothstep(-.12,.12,sin(q.y*30.+2.2*sin(u.x*20.)));
 if(id<9.5){vec2 g=u*vec2(6.5,8.);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-vec2(.5,1.);float r=length(f*vec2(1.,.9));return smoothstep(.42,.47,r)*(1.-smoothstep(.55,.6,r));}
 if(id<10.5){vec2 g=u*8.;g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;return 1.-smoothstep(.03,.07,min(max(abs(f.x),abs(f.y)*.3),min(max(abs(f.x+f.y)*.7,abs(f.x-f.y)*.25),max(abs(f.x-f.y)*.7,abs(f.x+f.y)*.25))));}
 if(id<11.5){vec2 g=u*4.6;g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5;float r=length(f),b=atan(f.x,f.y);return (1.-smoothstep(-.02,.03,r-(.22+.09*cos(b*5.))))*smoothstep(.07,.1,r);}
 return smoothstep(.28,-.42,q.y);}
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float fin=floor(vMe.y+.5);if(vMe.x>.5)diffuseColor.rgb=mix(diffuseColor.rgb,vC2,pat(floor(vMe.x+.5),vLP));
 if(fin==3.){vec3 rb=hsv(fract(vLP.y*.9+vLP.x*.5+uTime*.05));diffuseColor.rgb=mix(diffuseColor.rgb,rb*rb*.9+.1,.62);}`).replace("#include <opaque_fragment>",`vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normal,vd),0.,1.),2.6);vec3 L=normalize(vec3(-.45,.75,.6));vec3 hv=normalize(L+vd);float sp=pow(max(dot(normal,hv),0.),60.);
 float amb=dot(outgoingLight,vec3(.33))/max(dot(diffuseColor.rgb,vec3(.33)),.04);amb=clamp(amb,0.,1.2);
 outgoingLight+=fr*.32*amb*mix(diffuseColor.rgb,vec3(1.),.45);
 if(fin==0.)outgoingLight+=sp*.05*amb;
 if(fin==1.)outgoingLight+=(sp*.75+pow(max(dot(normal,hv),0.),14.)*.14)*amb;
 if(fin==2.){float e=smoothstep(-.5,.9,normal.y+normal.x*.3);outgoingLight=diffuseColor.rgb*amb*mix(.52,1.35,e)+vec3(1.,.93,.7)*(sp*1.1+pow(max(dot(normal,hv),0.),9.)*.32)*amb;}
 if(fin==3.)outgoingLight+=sp*.5*amb;
 if(fin==4.)outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.15+fr*.4,.25+.65*uNight);
 if(fin==5.){vec3 g=floor(vLP*42.);float k=h21(g.xy+g.z*7.3);float tw=step(.86,k)*pow(.5+.5*sin(uTime*3.+k*200.+dot(vd,vec3(30.))),4.);outgoingLight+=(sp*.4+tw*1.1)*amb;}
 if(uSel>-.5&&abs(vMe.z-uSel)<.5)outgoingLight=mix(outgoingLight,vec3(1.),(.1+.1*sin(uTime*6.))+fr*.5);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"cv-creature",t}var gb=Kd(),br=new Map,Nw=ue(1,0,0),xb=ue(0,1,0),rm=ue(0,0,1),Jd=ue(1,1,1);function am(i){let t=[i.t,i.s,i.w,i.h,i.d,i.r.join(),aa].join("|"),e=br.get(t);if(e)return br.delete(t),br.set(t,e),e;let n=V(0,0,0,i.r[0],i.r[1],i.r[2]).multiply(V(0,0,0,0,0,0,i.s*i.w,i.s*i.h,i.s*i.d));return e=Rn(ns(i.k,i.t).map(([s,r])=>[s,n.clone().multiply(r)])),e.computeBoundingBox(),br.set(t,e),br.size>40&&br.delete(br.keys().next().value),e}var Cf=(i,t,e)=>tm(i,Jd,t,e);function xs(i,t){for(let e of[1,.88,.75,.6,.45,.3,.15,0]){let n=Cf(i,...t(e));if(n)return n}return null}var Zd=(i,t,e)=>new $n().setFromUnitVectors(i,ue(...t).multiplyScalar(e).addScaledVector(i,1-e).normalize()),Ef=new qt,om=i=>(Ef.set(i),[Ef.r,Ef.g,Ef.b]);function ys(i,{mat:t=gb,scale:e=.72}={}){let n=i.parts,s=n.findIndex(j=>j.k==="body"),r=n[s],a=n.findIndex(j=>j.k==="head"),o=n[a],l=am(r),c=l.boundingBox,f=Cf(l,[0,9,0],[0,-1,0]);f=f?f.p[1]:c.max.y*.8;let h=l,d=ue(r.o[0]*0,0,0),m=r.s;if(o){h=am(o);let j=Cf(h,[0,-9,0],[0,1,0]),I=j?j.p[1]:h.boundingBox.min.y;d=ue(o.o[0],f-I-.13*Math.min(r.s*r.h,o.s*o.h)+o.o[1],o.o[2]),m=o.s}let p=h.boundingBox,x={P:[],N:[],C:[],C2:[],LP:[],ME:[],SI:[],I:[]},g=ue(),u=new jt,v=im.map(()=>ue());v[1].set(0,0,0),v[2].copy(d),o&&(v[2].y+=p.min.y*.7);let A=(j,I,ct,ot,Pt,mt,Nt,$t,zt)=>{let ce=x.P.length/3,Ne=I.attributes.position,wt=I.attributes.normal,Ee=I.index,Pe=ct.determinant()<0;u.getNormalMatrix(ct);let Fe=om(Pt),Yt=om(mt);for(let oe=0;oe<Ne.count;oe++){if(g.fromBufferAttribute(Ne,oe),ot){let Ie=g.clone().applyMatrix4(ot);x.LP.push(Ie.x,Ie.y,Ie.z)}else x.LP.push(g.x,g.y,g.z);g.applyMatrix4(ct),x.P.push(g.x,g.y,g.z),g.fromBufferAttribute(wt,oe).applyMatrix3(u).normalize(),x.N.push(g.x,g.y,g.z),x.C.push(...Fe),x.C2.push(...Yt),x.ME.push(Nt,$t,j),x.SI.push(zt,0,0,0)}for(let oe=0;oe<Ee.count;oe+=3){let Ie=Ee.getX(oe)+ce,fe=Ee.getX(oe+1)+ce,Le=Ee.getX(oe+2)+ce;Pe?x.I.push(Ie,Le,fe):x.I.push(Ie,fe,Le)}},b=(j,I,ct,ot)=>{let Pt=V(0,0,0,0,0,0,I.s*I.w,I.s*I.h,I.s*I.d);for(let[mt,Nt,$t]of ns(I.k,I.t)){let zt=Pt.clone().multiply(Nt),ce=$t===0;A(j,mt,ct.clone().multiply(Nt),zt,ce?I.c:$t===1?I.c2:$t,I.c2,ce?I.p:0,typeof $t=="number"?I.f:0,ot)}},E={L:null},M=(j,I,ct,ot,Pt)=>{let mt=I.h||ot==="face",Nt=mt?h:l,$t=mt?d:ue(),zt=mt&&o?o:r,ce=zt.s*zt.w,Ne=zt.s*zt.h,wt=j.o,Ee=(I.x||0)*ce,Pe=(I.y||0)*Ne,Fe=!I.pair||ct.solo,Yt={pos:ue(),q:new $n,k:1},oe,Ie=(fe,Le)=>{Yt.pos.set(fe.p[0]+Le[0],fe.p[1]+Le[1],fe.p[2]+Le[2]).add($t)};if(ot==="front"||ot==="front0"){let fe=Fe?0:Ee,Le=ot==="front0"?.02*Ne:Pe;oe=xs(Nt,Ve=>[[(fe+wt[0])*Ve,(Le+wt[1])*(Ve*.5+.5),9],[0,0,-1]])||{p:[fe+wt[0],Le+wt[1],.3],n:[0,0,1]},Ie(oe,[0,0,wt[2]]),Yt.q=Zd(rm,oe.n,ot==="front0"?.6:.72),Yt.k=mt?m*1.18:r.s}else if(ot==="side")oe=xs(Nt,fe=>[[9,(Pe+wt[1])*fe,wt[2]*fe],[-1,0,0]])||{p:[.4,Pe,0],n:[1,0,0]},Ie(oe,[wt[0]-.02,0,0]),Yt.k=r.s;else if(ot==="bottom")oe=xs(Nt,fe=>[[(Ee+wt[0])*fe,-9,wt[2]*fe],[0,1,0]])||{p:[Ee,-.4,0],n:[0,-1,0]},Ie(oe,[0,wt[1],0]),Yt.k=r.s;else if(ot==="top"){let fe=Fe||j.k!=="ears"&&j.k!=="horns"?0:Ee;oe=xs(Nt,Ve=>[[(fe+wt[0])*Ve,9,wt[2]*Ve],[0,-1,0]])||{p:[fe,.4,0],n:[0,1,0]};let Le=0;if(j.k==="hat"){let Ve=Cf(Nt,[.3*ce,9,0],[0,-1,0]);Le=Math.min(.17*m,Ve?Math.max(0,oe.p[1]-Ve.p[1]):.1)}Ie(oe,[0,wt[1]-Le,0]),Yt.q=Zd(xb,oe.n,j.k==="hat"||j.k==="special"?.3:.62),Yt.k=mt||j.k==="special"?m:r.s}else if(ot==="back"||ot==="wing"){let fe=ot==="wing"?Ee:0;oe=xs(Nt,Le=>[[(fe+wt[0])*Le,(Pe+wt[1])*Le,-9],[0,0,1]])||{p:[fe,Pe,-.3],n:[0,0,-1]},Ie(oe,[0,0,wt[2]+(ot==="wing"?.05:.03)]),Yt.k=r.s}else if(ot==="neck"||ot==="neckf"){let fe=f-.1*r.s*r.h;oe=xs(Nt,Ve=>[[9,fe*Ve,0],[-1,0,0]]);let Le=oe?oe.p[0]:.3;ot==="neck"?(Yt.pos.set(wt[0],fe+.03+wt[1],wt[2]),Yt.k=Math.max(.6,Math.min(1.7,(Le+.03)/.36))):(oe=xs(Nt,Ve=>[[wt[0]*Ve,(fe-.08+wt[1])*Ve,9],[0,0,-1]])||{p:[0,fe,.3],n:[0,0,1]},Ie(oe,[0,0,wt[2]]),Yt.k=r.s,Yt.q=Zd(rm,oe.n,.5))}else if(ot==="waist"){let fe=-.1*r.s*r.h+wt[1],Le=xs(Nt,k=>[[9,fe*k,0],[-1,0,0]]),Ve=xs(Nt,k=>[[0,fe*k,9],[0,0,-1]]);Yt.pos.set(wt[0],fe,wt[2]),Yt.sc=ue((Le?Le.p[0]:.4)+.015,.62*r.s,(Ve?Ve.p[2]:.4)+.015)}else ot==="wrap"?(Yt.pos.copy(d).add(ue((p.max.x+p.min.x)/2+wt[0],(p.max.y+p.min.y)/2+wt[1],wt[2])),Yt.sc=ue(p.max.x-p.min.x,p.max.y-p.min.y,Math.max(.7*m,p.max.z-p.min.z))):ot==="face"?(Yt.pos.copy(d).add(ue(...wt)),Yt.sc=ue(p.max.x-p.min.x,p.max.y-p.min.y,m)):ot==="spin"?(Yt.pos.set(...wt),Yt.k=Math.max(c.max.x,.45)/.5):(Yt.pos.set(...wt),Yt.k=1);return Yt},_=V(0,0,0,0,0,0,-1,1,1),S=(j,I)=>{let ct=Ce[I.k],ot=ct.P[I.t];if(!ot)return;let Pt=ot.at||ct.at;if(I.k==="special"&&!ot.at&&(Pt="center"),ot.shell){let Fe=c.max.y-c.min.y,Yt=(c.max.y+c.min.y)/2,oe=Q0(l,Yt+ot.shell[0]*Fe+I.o[1],Yt+ot.shell[1]*Fe+I.o[1],.022+.012*(I.s*I.w-1)*8+(I.t==="tee"?.008:0),Jd);if(oe){let Ie=V(I.o[0],0,I.o[2]);A(j,oe,Ie,null,I.c,I.c2,I.p,I.f,1)}return}if(Pt==="hand"){let Fe=E.L||{m:null,p:ue(l.boundingBox.max.x+.05,0,.1)},Yt=V(Fe.p.x+I.o[0],Fe.p.y+I.o[1],Fe.p.z+I.o[2]+.03,I.r[0],I.r[1],I.r[2],I.s*I.w*r.s,I.s*I.h*r.s,I.s*I.d*r.s);b(j,I,Yt,3);return}let Nt=I.k==="special"||I.k==="ribbon"?{h:Pt==="top"||Pt==="face",x:0,y:0}:Pt==="front0"||Pt==="back"&&I.k!=="tail"?{x:0,y:.02}:ct,$t=M(I,Nt,ot,Pt),zt=$t.sc||ue($t.k,$t.k,$t.k),ce=new re().compose($t.pos,$t.q,Jd).multiply(V(0,0,0,I.r[0],I.r[1],I.r[2])).multiply(V(0,0,0,0,0,0,I.s*I.w*zt.x,I.s*I.h*zt.y,I.s*I.d*zt.z)),Ne=ct.pair&&!ot.solo,wt=1,Ee=1;if(I.k==="arms"){wt=3,Ee=4,v[3].copy($t.pos),v[4].copy($t.pos).setX(-$t.pos.x);let Fe=ue(...mb[I.t]||[.3,0,0]).applyMatrix4(ce);E.L={p:Fe}}else I.k==="legs"?(wt=5,Ee=6,v[5].copy($t.pos),v[6].copy($t.pos).setX(-$t.pos.x)):I.k==="wings"?(wt=7,Ee=8,v[7].copy($t.pos),v[8].copy($t.pos).setX(-$t.pos.x)):I.k==="tail"||I.t==="fire"?(wt=9,v[9].copy($t.pos)):I.k==="eyes"?(wt=Ee=10,v[10].copy($t.pos).setX(o?d.x:0)):Pt==="spin"?(wt=11,v[11].copy($t.pos)):ct.h||Nt.h?wt=Ee=o?2:1:I.k==="block"&&o&&$t.pos.y>d.y+p.min.y*.6&&(wt=2);if(!Ne){b(j,I,ce,wt);return}let Pe=I.side||0;if(Pe>=0&&b(j,I,ce,wt),Pe<=0){let Fe=_.clone().multiply(ce);(I.k==="eyes"||I.k==="horns"&&!1)&&Fe.multiply(_),ct.h&&o&&(Fe=V(2*d.x,0,0).multiply(Fe)),b(j,I,Fe,Ee)}};b(s,r,V(0,0,0,r.r[0],r.r[1],r.r[2]).multiply(V(0,0,0,0,0,0,r.s*r.w,r.s*r.h,r.s*r.d)),1),o&&b(a,o,new re().makeTranslation(d).multiply(V(0,0,0,o.r[0],o.r[1],o.r[2])).multiply(V(0,0,0,0,0,0,o.s*o.w,o.s*o.h,o.s*o.d)),2);let L=n.map((j,I)=>[j,I]).filter(([j])=>j.k!=="body"&&j.k!=="head").sort((j,I)=>(j[0].k==="arms"?0:1)-(I[0].k==="arms"?0:1));for(let[j,I]of L)S(I,j);let C=1e9,B=-1e9,G=0;for(let j=0;j<x.P.length;j+=3){let I=x.P[j+1];I<C&&(C=I),I>B&&(B=I),G=Math.max(G,Math.hypot(x.P[j],x.P[j+2]))}let O=e*(i.z||1);for(let j=1;j<x.P.length;j+=3)x.P[j]-=C;for(let j=1;j<v.length;j++)v[j].y-=C;let H=new $e,J=(j,I,ct)=>H.setAttribute(j,new ae(I,ct));J("position",x.P,3),J("normal",x.N,3),J("color",x.C,3),J("aC2",x.C2,3),J("aLP",x.LP,3),J("aMe",x.ME,3),H.setAttribute("skinIndex",new lr(x.SI,4));let N=new Float32Array(x.SI.length);for(let j=0;j<N.length;j+=4)N[j]=1;H.setAttribute("skinWeight",new Cn(N,4)),H.setIndex(x.I);let U=B-C;H.boundingSphere=new Qn(ue(0,U/2,0),Math.max(U,G*2)*.8+.3),H.boundingBox=new Gn(ue(-G,0,-G),ue(G,U,G));let X=new qa(H,t);X.castShadow=!0,X.receiveShadow=!0;let W=im.map(j=>{let I=new $r;return I.name=j,I}),K=[-1,0,1,1,1,0,0,1,1,1,o?2:1,1];W.forEach((j,I)=>{if(K[I]<0){X.add(j);return}j.position.copy(v[I]).sub(v[K[I]]),W[K[I]].add(j)}),X.updateMatrixWorld(!0),X.bind(new $a(W)),X.boundingSphere=H.boundingSphere;let ft=new bn;ft.add(X),X.scale.setScalar(O);let q={o:ft,mesh:X,B:W,rest:W.map(j=>j.position.clone()),h:U*O,rad:Math.min(G*O,1.1),bodyR:Math.max(c.max.x,.3)*O,headY:(o?d.y-C:-C)*O,S:O,seed:Math.random()*10,hasLegs:n.some(j=>j.k==="legs"),noArm:!n.some(j=>j.k==="arms"),topB:f,y0:C,Hc:d};return q.free=()=>{ft.removeFromParent(),H.dispose(),X.skeleton.dispose()},q}var te=(i,t,e,n)=>i.rotation.set(t,e,n);function Io(i,t,e="idle",n=1){let s=i.B,r=i.rest,a=t+i.seed,{sin:o,cos:l,abs:c,max:f}=Math;for(let L=1;L<s.length;L++)s[L].position.copy(r[L]),s[L].rotation.set(0,0,0),s[L].scale.set(1,1,1);let[h,d,m,p,x,g,u,v,A,b,E,M]=s;h.position.set(0,0,0),h.rotation.set(0,0,0),h.scale.set(1,1,1);let _=o(a*2.4)*.018;if(d.scale.set(1-_*.6,1+_,1-_*.6),te(m,o(a*.7)*.04,o(a*.43)*.12,o(a*.6)*.03),te(p,0,0,o(a*2.4)*.06),te(x,0,0,-o(a*2.4)*.06),te(b,o(a*2)*.08,o(a*3)*.25,0),te(v,0,o(a*3)*.18,0),te(A,0,-o(a*3)*.18,0),M.rotation.y=a*.7,a*.31%1<.035&&(E.scale.y=.12),e==="walk"||e==="run"){let L=e==="run"?15:9.5,C=e==="run"?.95:.6,B=t*L;te(g,o(B)*C,0,0),te(u,-o(B)*C,0,0),te(p,-o(B)*C*.9,0,-.15),te(x,o(B)*C*.9,0,.15);let G=c(l(B));d.position.y+=G*(i.hasLegs?.07:.16)*(e==="run"?1.4:1),d.scale.set(1+.03*(1-G),1-.05*(1-G)+.02,1+.03*(1-G)),te(d,e==="run"?.16:.05,0,o(B)*(i.hasLegs?.05:.1)),te(m,-.04,0,-o(B)*.04),te(v,0,o(B*1.4)*.4,0),te(A,0,-o(B*1.4)*.4,0)}else if(e==="air")te(g,.5,0,.1),te(u,-.4,0,-.1),te(p,0,0,.9),te(x,0,0,-.9),d.scale.set(.95,1.07,.95),te(v,0,o(t*22)*.6,0),te(A,0,-o(t*22)*.6,0);else if(e==="sit")te(g,-1.35,.15,0),te(u,-1.35,-.15,0),h.position.y=i.hasLegs?-.18:0,te(p,-.4,0,-.2),te(x,-.4,0,.2);else if(e==="wave")te(x,0,0,-(1.9+o(t*11)*.35)),te(m,0,0,.1),i.noArm&&te(d,0,0,o(t*8)*.14);else if(e==="talk")m.rotation.x+=o(t*9)*.05,te(p,-.35+o(t*5)*.2,0,.25),te(x,-.3-o(t*4.4)*.2,0,-.25);else if(e==="cheer"){let L=c(o(t*6.5));h.position.y=L*.32,te(p,0,0,2+o(t*13)*.25),te(x,0,0,-2-o(t*13)*.25),d.scale.set(1.04-L*.07,.95+L*.1,1.04-L*.07),te(v,0,o(t*16)*.6,0),te(A,0,-o(t*16)*.6,0)}else if(e==="dance"){let L=t*5.2;h.position.y=c(o(L))*.12,te(d,0,o(L*.5)*.5,o(L)*.16),te(p,o(L)*.7,0,.9+l(L)*.5),te(x,-o(L)*.7,0,-.9+l(L)*.5),te(g,f(0,o(L))*-.6,0,0),te(u,f(0,-o(L))*-.6,0,0),te(m,0,0,-o(L)*.16),te(b,0,o(L*2)*.6,0)}else e==="twirl"?(h.rotation.y=t*6,h.position.y=c(o(t*6))*.1,te(p,0,0,1.1),te(x,0,0,-1.1)):e==="bow"?(te(d,.55*f(0,o(Math.min(t*2,3.14))),0,0),te(m,.2,0,0)):e==="pose"?(te(p,0,0,1.9),te(x,0,0,-.5),te(d,0,.2,.08),te(m,0,-.15,.1),te(g,-.25,0,.15)):e==="still"&&te(m,0,0,0)}var jd=()=>({name:"",parts:[fn("body","ball"),fn("eyes","dot"),fn("mouth","smile")],z:1});function Lo(i){if(!i||!Array.isArray(i.parts))return null;let t=(a,o,l,c)=>typeof a=="number"&&isFinite(a)?Math.max(o,Math.min(l,a)):c,e=(a,o)=>/^#[0-9a-f]{6}$/i.test(a)?a:o,n=(a,o)=>String(a??"").slice(0,o),s=(a,o)=>[0,1,2].map(l=>t(a&&a[l],-o,o,0)),r=i.parts.filter(a=>a&&Ce[a.k]&&Object.hasOwn(Ce[a.k].P,a.t)).slice(0,60).map(a=>({k:a.k,t:a.t,c:e(a.c,"#ffb3a7"),c2:e(a.c2,"#ffffff"),p:t(a.p,0,12,0)|0,f:t(a.f,0,5,0)|0,o:s(a.o,3),r:s(a.r,7),s:t(a.s,.2,3,1),w:t(a.w,.3,3,1),h:t(a.h,.3,3,1),d:t(a.d,.3,3,1),side:t(a.side,-1,1,0)|0}));return r.filter(a=>a.k==="body").length!==1?null:{id:n(i.id,24),name:n(i.name,14),trait:n(i.trait,14),like:n(i.like,30),power:n(i.power,40),story:n(i.story,240),how:n(i.how,140),from:(Array.isArray(i.from)?i.from:[]).slice(0,2).map(a=>n(a,20)),pick:(Array.isArray(i.pick)?i.pick:[]).slice(0,8).map(a=>n(a,8)),z:t(i.z,.5,1.8,1),parts:r,by:n(i.by,12),mis:n(i.mis,12)}}var{PI:yt,sin:Bt,cos:Zt,abs:_i,max:Gs,min:vi,hypot:In,sqrt:yb}=Math,No=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},is=(i,t,e)=>{let n=Gs(0,vi(1,(e-i)/(t-i)));return n*n*(3-2*n)},bi={plaza:{n:"중앙 광장",x:0,z:9,ry:yt},forest:{n:"캐릭터 탐험 숲",x:-26,z:0,ry:-yt/2},street:{n:"생활 캐릭터 거리",x:20,z:0,ry:yt/2},studio:{n:"디자인 스튜디오",x:23.5,z:27,ry:0},home:{n:"나만의 집",x:-22,z:27,ry:0},fest:{n:"캐릭터 축제 광장",x:0,z:-22,ry:yt},beach:{n:"조개 바닷가",x:2,z:44,ry:0}},_b=[[0,0,17],[0,-38,27],[24,31,11],[-23,32,11],[2,46,8]],Hs=(i,t)=>{let e=Math.atan2(t,i);return In(i*.93,t)-2.6*Bt(e*3+.6)-1.6*Bt(e*5+2)};function Ae(i,t){let e=Hs(i,t),n=1;for(let[a,o,l]of _b)n=vi(n,is(l*.82,l*1.35,In(i-a,t-o)));n=vi(n,is(10,17,Gs(_i(t)-2,(18-i)*.8,(i-62)*1)));let s=.9+.55*Bt(i*.13+1)*Zt(t*.11)+.4*Bt(i*.07-t*.09),r=is(-22,-40,i)*is(26,6,t);return s+=r*(.5+.7*Bt(i*.2)*Bt(t*.17+1)),s+=4.6*is(17,3,In(i+41.5,t+38.5)),s-=1.5*is(8.5,5,In(i+41,(t+20)*1.15)),s=Gs(-.9,s*n),s*is(62,53,e)+-3.2*is(59,75,e)}var Uo=62.5,vb=-.62,ca=[[[0,12],[0,30],[2,46]],[[0,-12],[0,-20]],[[12,0],[60,0]],[[-12,0],[-22,0],[-31,-3],[-40,-9],[-50,-12],[-53,-26],[-49,-30]],[[-40,-9],[-37,-24],[-37,-32],[-41,-36]],[[-31,-3],[-38,5],[-52,4]],[[3,14],[12,22],[23,27]],[[-3,14],[-12,22],[-22,27]],[[9,-10],[14,-18],[12,-24]]],bb=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],a=Gs(0,vi(1,((i-e[0])*s+(t-e[1])*r)/(s*s+r*r)));return In(i-e[0]-s*a,t-e[1]-r*a)},lm=(i,t)=>{let e=99;for(let n of ca)for(let s=0;s+1<n.length;s++)e=vi(e,bb(i,t,n[s],n[s+1])-(n===ca[2]?3.6:1.6));return e=vi(e,In(i,t)-13.5,In(i,t+38)-23.5),e},fi={uDist:{value:8},uHole:{value:1}},Mb=i=>{i.uniforms.uDist=fi.uDist,i.uniforms.uHole=fi.uHole,i.fragmentShader=`uniform float uDist,uHole;
`+i.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if(uHole>.5&&vViewPosition.z<uDist-1.3){vec2 q=vViewPosition.xy/max(vViewPosition.z,.1)*uDist;float r=length(q*vec2(1.,.8));float k=1.-smoothstep(.9,2.1,r);if(k>0.&&k*1.15>fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}`)},Sb=`vec3 vd=normalize(vViewPosition);float fr=pow(1.-clamp(dot(normal,vd),0.,1.),3.);outgoingLight+=fr*.16*(outgoingLight+.12);
#include <opaque_fragment>`;function Fo({wind:i=0,glow:t=0,cut:e=1}={}){let n=new Ui({vertexColors:!0});return n.onBeforeCompile=s=>{s.uniforms.uTime=Pn.uTime,s.uniforms.uNight=Pn.uNight,e&&Mb(s),i&&(s.vertexShader=`uniform float uTime;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 #ifdef USE_INSTANCING
 float ph=instanceMatrix[3].x*.6+instanceMatrix[3].z*.4;
 #else
 float ph=0.;
 #endif
 float ww=max(0.,position.y-${i===2?".02":".8"})*${i===2?".35":".035"};transformed.x+=sin(uTime*1.6+ph)*ww;transformed.z+=cos(uTime*1.25+ph*1.3)*ww*.6;`)),s.fragmentShader=`uniform float uNight;
`+s.fragmentShader.replace("#include <opaque_fragment>",t?`outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,uNight*.95);
#include <opaque_fragment>`:Sb)},n.customProgramCacheKey=()=>"cv-solid"+i+t+e,n}var If=Fo(),dm=Fo({glow:1}),wb=Fo({wind:1}),cm=Fo({wind:2,cut:0}),hn=class{constructor(){this.a=[],this.g=[],this.m=new re,this.st=[]}add(t,e,n=0,s=0,r=0,a=0,o=0,l=0,c=1,f=c,h=c,d){return(d?this.g:this.a).push([t,this.m.clone().multiply(V(n,s,r,a,o,l,c,f,h)),e]),this}glow(t,e,n,s,r,a,o,l,c,f,h){return this.add(t,e,n,s,r,a,o,l,c,f,h,1)}at(t,e,n,s,r,a=1){return this.st.push(this.m.clone()),this.m.multiply(V(t,e,n,0,s,0,a)),r(this),this.m=this.st.pop(),this}mesh(t=If){let e=new bn;for(let[n,s]of[[this.a,t],[this.g,dm]]){if(!n.length)continue;let r=new Ke(ss(n),s);r.castShadow=r.receiveShadow=!0,e.add(r)}return e}};function ss(i){let t=[],e=[],n=[],s=[],r=0,a=new qt,o=ue(),l=new jt;for(let[f,h,d]of i){f.index||f.setIndex([...Array(f.attributes.position.count).keys()]);let m=f.attributes.position,p=f.attributes.normal,x=f.index;l.getNormalMatrix(h);let g=h.determinant()<0,u=Array.isArray(d),v=new qt(u?d[0]:d),A=u?new qt(d[1]):null,b=0,E=1;u&&(f.computeBoundingBox(),b=f.boundingBox.min.y,E=f.boundingBox.max.y);for(let M=0;M<m.count;M++)o.fromBufferAttribute(m,M),u?a.lerpColors(v,A,(o.y-b)/(E-b||1)):a.copy(v),o.applyMatrix4(h),t.push(o.x,o.y,o.z),o.fromBufferAttribute(p,M).applyMatrix3(l).normalize(),e.push(o.x,o.y,o.z),n.push(a.r,a.g,a.b);for(let M=0;M<x.count;M+=3){let _=x.getX(M)+r,S=x.getX(M+1)+r,L=x.getX(M+2)+r;g?s.push(_,L,S):s.push(_,S,L)}r+=m.count}let c=new $e;return c.setAttribute("position",new ae(t,3)),c.setAttribute("normal",new ae(e,3)),c.setAttribute("color",new ae(n,3)),c.setIndex(s),c}var Lf=class{constructor(t){this.h=t,this.c=[]}circle(t,e,n,s=99,r){let a={x:t,z:e,r:n,top:s,tag:r};return this.c.push(a),a}box(t,e,n,s,r=0,a=99,o,l){let c={x:t,z:e,w:n/2,d:s/2,c:Zt(r),s:Bt(r),top:a,tag:o,bot:l};return this.c.push(c),c}drop(t){let e=this.c.indexOf(t);e>=0&&this.c.splice(e,1)}floor(t,e,n=99,s=.12){let r=this.h(t,e);for(let a of this.c)if(!(a.top>50||a.top>n+.42||a.top<r))if(a.r!==void 0)In(t-a.x,e-a.z)<a.r+s&&(r=a.top);else{let o=t-a.x,l=e-a.z,c=o*a.c-l*a.s,f=o*a.s+l*a.c;_i(c)<a.w+s&&_i(f)<a.d+s&&(r=a.top)}return r}push(t,e,n){for(let s=0;s<2;s++)for(let r of this.c){if(r.top<=n+.42)continue;let a=t.x-r.x,o=t.z-r.z;if(r.r!==void 0){let l=In(a,o),c=r.r+e;if(l<c){let f=l||.001;t.x=r.x+a/f*c,t.z=r.z+o/f*c}}else{let l=a*r.c-o*r.s,c=a*r.s+o*r.c,f=Gs(-r.w,vi(r.w,l)),h=Gs(-r.d,vi(r.d,c)),d=l-f,m=c-h,p=In(d,m);if(p>=e)continue;let x=l,g=c;if(p>1e-4)x=f+d/p*e,g=h+m/p*e;else{let u=r.w-_i(l),v=r.d-_i(c);u<v?x=(l<0?-1:1)*(r.w+e):g=(c<0?-1:1)*(r.d+e)}t.x=r.x+x*r.c+g*r.s,t.z=r.z-x*r.s+g*r.c}}}free(t,e,n){for(let s of this.c){if(s.top<.05)continue;let r=t-s.x,a=e-s.z;if(s.r!==void 0){if(In(r,a)<s.r+n)return!1}else{let o=r*s.c-a*s.s,l=r*s.s+a*s.c;if(_i(o)<s.w+n&&_i(l)<s.d+n)return!1}}return!0}},Qd=["#ff8fa8","#ffd23f","#ffffff","#c8a2f0","#ff9a6b","#8fc8ff"],Ws=(i,t,e,n,s,r="#2f2850")=>{i.add(it(s*1.25,s*1.25,.12,22),"#fff7e8",t,e,n,yt/2),i.glow(it(s,s,.16,22),"#bfe6ff",t,e,n+.02,yt/2),i.add(tt(s*.5,14,10),r,t,e-.02,n+.1,0,0,0,1,1.1,.3),i.add(tt(s*.15,8,6),"#fff",t+s*.16,e+s*.18,n+.25)},Jn={pot:i=>{i.add(Se([[0,.42],[.26,.42],[.3,.36],[.22,0],[0,0]],16,0),"#f08a5d");for(let t=0;t<7;t++){let e=t*.9,n=t?.2:0;i.add(it(.018,.018,.3,6),"#5aa552",Zt(e)*n,.52,Bt(e)*n),i.add(gt(pt.flower(5),.08,{n:20,m:6}),Qd[t%4],Zt(e)*n*1.2,.7+.06*(t%2),Bt(e)*n*1.2,-yt/2+.4*Bt(e)*0,0,e,.24),i.add(tt(.035,6,5),"#ffd23f",Zt(e)*n*1.2,.75+.06*(t%2),Bt(e)*n*1.2)}},bench:i=>{for(let t=0;t<3;t++)i.add(et(1.9,.09,.2,.04),"#e8a86a",0,.46,-.22+.23*t);for(let t=0;t<2;t++)i.add(et(1.9,.18,.08,.035),"#e8a86a",0,.75+.24*t,-.4-.03*t,-.12);for(let t of[-.75,.75])i.add(et(.1,.46,.56,.04),"#5cc4b0",t,.23,0),i.add(et(.1,.7,.09,.04),"#5cc4b0",t,.76,-.4,-.12)},lamp:i=>{i.add(it(.2,.26,.2,14),"#6b5fa8",0,.1,0),i.add(it(.06,.08,2.3,10),"#6b5fa8",0,1.25,0),i.add(ye(.18,.03,yt),"#6b5fa8",0,2.4,0),i.glow(tt(.27,16,12),"#fff0b8",0,2.66,0),i.add(je(.32,.2,14),"#ff8f7a",0,2.95,0),i.add(tt(.06,8,6),"#ffd23f",0,3.07,0)},fence:i=>{for(let t=0;t<5;t++)i.add(et(.2,.72,.09,.04),"#fff8ea",-.8+.4*t,.36,0),i.add(je(.13,.16,6),"#fff8ea",-.8+.4*t,.78,0,0,0,0,1,1,.45);for(let t of[.24,.54])i.add(et(2,.09,.06,.025),"#f5dfc0",0,t,-.05)},tulip:i=>{i.add(gt(pt.oval(.5,.5),.12,{n:22,m:6}),"#a8784f",0,.03,0,yt/2,0,0,1.7,1.7,1);let t=No(5);for(let e=0;e<13;e++){let n=e*2.4,s=.2*yb(e),r=Zt(n)*s,a=Bt(n)*s,o=.34+t()*.14;i.add(it(.018,.018,o,5),"#5aa552",r,o/2,a),i.add(Se([[.06,.17],[.09,.08],[.07,0],[0,-.02]],7,0),Qd[e%5],r,o,a),i.add(gt(pt.leaf,.03,{n:12,m:5}),"#6cc36a",r+.05,o*.4,a,0,n,-.4,.26)}},mushlamp:i=>{i.add(Se([[.1,.6],[.13,.3],[.2,0],[0,0]],14),"#fff1dc"),i.glow(Se([[0,.42],[.26,.34],[.5,.1],[.52,0],[.2,.04],[0,.05]],20),"#ff9ab0",0,.56,0);for(let[t,e,n]of[[.3,.25,.88],[2.2,.32,.82],[4.1,.28,.86],[0,0,.98]])i.add(tt(.07,8,6),"#fff",Zt(t)*e,n,Bt(t)*e,0,0,0,1,.6,1)},star:i=>{i.add(it(.45,.55,.3,20),"#e4ddf5",0,.15,0),i.add(it(.34,.36,.12,20),"#cfc4ea",0,.36,0),i.glow(gt(pt.star(),.2,{n:50,m:10}),"#ffd84d",0,1,0,0,0,0,1.15),i.add(tt(.05,8,6),"#5a3f1a",.13,1.05,.2,0,0,0,1,1.4,.5),i.add(tt(.05,8,6),"#5a3f1a",-.13,1.05,.2,0,0,0,1,1.4,.5),i.add(ye(.07,.018,yt),"#5a3f1a",0,.96,.22,yt,0,0)},windmill:i=>{i.add(it(.045,.06,1.5,8),"#fff8ea",0,.75,0);for(let t=0;t<6;t++)i.add(gt(pt.leaf,.06,{n:16,m:6}),["#ff7a8a","#ffd23f","#5bb8f0"][t%3],Zt(t*yt/3)*.3,1.5+Bt(t*yt/3)*.3,.1,0,.3,t*yt/3-yt/2,.62,.72,1);i.add(tt(.09,10,8),"#fff",0,1.5,.16)},pinktree:i=>Df(i,1),topiary:i=>{i.add(et(.5,.4,.5,.08),"#e8a86a",0,.2,0),i.add(it(.05,.06,.5,8),"#8a5a3c",0,.6,0),i.add(tt(.42,14,10),["#4f9f55","#8fd07a"],0,1,0),i.add(tt(.26,12,9),["#4f9f55","#8fd07a"],0,1.55,0)},picnic:i=>{for(let t=0;t<4;t++)for(let e=0;e<4;e++)i.add(et(.45,.04,.45,.015),(t+e)%2?"#fff":"#ff8f8f",-.68+.45*t,.02,-.68+.45*e);i.add(et(.5,.28,.36,.08),"#d9a05c",-.35,.2,-.3),i.add(ye(.2,.03,yt),"#b97f42",-.35,.32,-.3),i.add(tt(.11,10,8),"#f0524b",.25,.14,.1),i.add(it(.2,.17,.04,16),"#fff",.35,.06,-.35),i.add(et(.22,.12,.18,.05),"#ffe3a8",.35,.14,-.35)},swing:i=>{for(let t of[-.9,.9])i.add(it(.05,.05,1.9,8),"#8fd0c0",t,.9,.3,.32),i.add(it(.05,.05,1.9,8),"#8fd0c0",t,.9,-.3,-.32);i.add(it(.05,.05,2,8),"#8fd0c0",0,1.78,0,0,0,yt/2);for(let t of[-.6,.6])i.add(it(.02,.02,1.2,6),"#fff",t,1.2,0);i.add(et(1.35,.1,.5,.05),"#ffd23f",0,.58,0),i.add(et(1.35,.45,.08,.04),"#ffe07a",0,.85,-.24,-.15),i.add(gt(pt.cloud,.1,{n:24,m:6}),"#fff",0,1.95,0,yt/2,0,0,2.4,1.2,1)},shell:i=>{i.add(it(.95,1.05,.3,26),"#fbe4d0",0,.15,0),i.add(it(.82,.82,.06,24),"#7fd4f0",0,.3,0),i.add(gt(pt.heart,.22,{n:36,m:8}),["#ffb0c8","#fff0e0"],0,.8,-.2,-.25,0,yt,1.1);for(let t=-2;t<=2;t++)i.add(Qe([[t*.16,.45,0],[t*.08,1.15,-.35]],[.03,.02],{s:6,k:6}),"#ff9bb8",0,0,0);i.add(tt(.14,12,9),"#fff",0,.45,.2)},house:i=>{i.add(it(.06,.07,1.4,8),"#b5844f",0,.7,0),i.add(et(.5,.5,.44,.08),"#8fd0f0",0,1.55,0),i.add(et(.42,.08,.62,.03),"#ff7a8a",.17,1.88,0,0,0,-.7),i.add(et(.42,.08,.62,.03),"#ff7a8a",-.17,1.88,0,0,0,.7),i.add(it(.1,.1,.04,14),"#4a3f6b",0,1.58,.22,yt/2),i.add(tt(.09,10,8),"#ffd23f",0,1.6,.24),i.add(je(.03,.07,6),"#ff9440",0,1.59,.34,yt/2)},bunting:i=>{for(let t of[-1.6,1.6])i.add(it(.05,.07,2.5,8),"#fff",t,1.25,0),i.add(tt(.1,10,8),"#ffd23f",t,2.55,0);for(let t=0;t<9;t++){let e=(t+.5)/9,n=-1.6+3.2*e,s=2.45-.45*Bt(yt*e);i.add(gt(pt.tri,.03,{n:16,m:5}),["#ff6f7f","#ffd23f","#5bb8f0","#7ccf6b","#b08cf0"][t%5],n,s-.16,0,0,0,yt,.34,.42,1)}i.add(Qe([[-1.6,2.48,0],[-.8,2.12,0],[0,2.02,0],[.8,2.12,0],[1.6,2.48,0]],[.015,.015],{s:16,k:5}),"#fff")},balloons:i=>{i.add(et(.3,.2,.3,.06),"#ffd23f",0,.1,0),[[0,1.9,0],[.3,1.6,.1],[-.3,1.65,.05],[.08,1.45,.25],[-.05,1.6,-.28]].forEach(([t,e,n],s)=>{i.add(Qe([[0,.2,0],[t*.5,e*.55,n*.5],[t,e-.2,n]],[.01,.01],{s:6,k:4}),"#fff"),i.add(Se([[0,.27],[.18,.19],[.22,.02],[.12,-.18],[.02,-.25],[0,-.25]],14),["#ff6f7f","#ffd23f","#5bb8f0","#7ccf6b","#b08cf0"][s],t,e,n)})},lantern:i=>{i.add(it(.05,.07,2,8),"#8a5a3c",0,1,0),i.add(et(.9,.06,.06,.02),"#8a5a3c",.3,1.95,0),i.glow(tt(.26,16,12),"#ffb14a",.62,1.6,0,0,0,0,1,1.15,1),i.add(it(.1,.1,.06,12),"#c0392b",.62,1.9,0),i.add(it(.1,.1,.06,12),"#c0392b",.62,1.31,0),i.add(je(.05,.2,6),"#ffd23f",.62,1.18,0,yt)},arch:i=>{let t=["#ff8fa8","#ffd23f","#8fd8f0","#c8a2f0","#9be08a"];for(let e=0;e<=22;e++){let n=yt*e/22;for(let s=0;s<2;s++)i.add(tt(.24+.05*((e+s)%2),11,8),t[(e+s*2)%5],Zt(n)*1.9,.1+Bt(n)*2.5,s?.2:-.16)}},cannon:i=>{i.add(et(.6,.24,.5,.08),"#8b6be0",0,.2,0);for(let t of[-.34,.34])i.add(ye(.2,.07),"#ffd23f",t,.22,0,0,yt/2);i.add(Se([[.24,.55],[.2,.5],[.2,-.2],[.12,-.32],[0,-.34]],16,0),"#ff7a8a",0,.62,.08,.6),["#ffd23f","#5bb8f0","#7ccf6b","#fff"].forEach((t,e)=>i.add(tt(.08,8,6),t,Zt(e*1.6)*.1,1.1+.05*(e%2),.4+Bt(e*1.6)*.1))},drum:i=>{i.add(it(.5,.5,.7,22),"#f0524b",0,.75,0),i.add(it(.46,.46,.74,22),"#fff3dc",0,.75,0);for(let t of[.42,1.08])i.add(ye(.5,.05),"#ffd23f",0,t,0,yt/2);for(let t=0;t<8;t++)i.add(tt(.05,7,5),"#ffd23f",Zt(t*yt/4)*.51,.75,Bt(t*yt/4)*.51);for(let t of[.5,2.6,4.7])i.add(it(.05,.05,.5,8),"#8a5a3c",Zt(t)*.4,.22,Bt(t)*.4);i.add(Qe([[-.1,1.16,.1],[.35,1.3,-.1]],[.03,.03],{s:5,k:6}),"#c98a4b")},cake:i=>{i.add(it(.95,1,.12,26),"#fff",0,.06,0),i.add(it(.8,.8,.5,26),"#ffd3dc",0,.36,0),i.add(it(.56,.56,.45,24),"#fff3d6",0,.82,0),i.add(it(.34,.34,.36,20),"#bfe6ff",0,1.2,0);for(let t=0;t<10;t++)i.add(tt(.11,9,7),"#fff",Zt(t*.628)*.72,.62,Bt(t*.628)*.72),t<7&&i.add(tt(.09,9,7),"#f0524b",Zt(t*.9)*.46,1.08,Bt(t*.9)*.46);i.glow(gt(pt.star(),.08,{n:30,m:6}),"#ffd23f",0,1.65,0,0,0,0,.55)},spot:i=>{i.add(it(.3,.34,.08,16),"#4a4566",0,.04,0),i.add(it(.04,.04,1.5,8),"#4a4566",0,.8,0),i.add(it(.2,.14,.36,16),"#6b5fa8",0,1.6,.05,1.1),i.glow(it(.17,.17,.05,16),"#fff3a8",0,1.7,.21,1.1)},bed:i=>{i.add(et(1.7,.4,2.5,.14),"#d9a26c",0,.25,0),i.add(et(1.7,1.1,.2,.1),"#c98a55",0,.6,-1.2),i.add(et(1.55,.3,2.3,.14),"#fff",0,.52,0),i.add(et(1.62,.26,1.6,.12),"#8fc8ff",0,.6,.36),i.add(et(1.62,.1,.3,.05),"#fff",0,.7,-.38),i.add(et(.95,.22,.5,.1),"#ffe3b8",0,.76,-.82),i.add(gt(pt.star(),.03,{n:30,m:5}),"#ffd23f",.3,.75,.6,-yt/2,0,.3,.5)},table:i=>{i.add(it(.85,.85,.1,28),"#fff3dc",0,.72,0),i.add(ye(.85,.05),"#ff9a7a",0,.72,0,yt/2),i.add(it(.09,.12,.66,10),"#d9a26c",0,.36,0),i.add(it(.4,.45,.07,18),"#d9a26c",0,.04,0),i.add(it(.12,.09,.16,12),"#5cc4b0",.25,.85,.1),i.add(it(.22,.2,.03,16),"#fff",-.25,.79,-.1),i.add(ye(.09,.045),"#e8a15c",-.25,.83,-.1,yt/2)},chair:i=>{i.add(et(.7,.12,.65,.05),"#ff9a7a",0,.45,0),i.add(gt(pt.heart,.07,{n:28,m:6}),"#ff9a7a",0,.88,-.3,-.1,0,0,.8);for(let[t,e]of[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]])i.add(it(.045,.035,.42,7),"#d9a26c",t,.21,e)},rug:i=>{["#8fd8c8","#fff6d6","#ff9a7a","#fff6d6","#8fc8ff"].forEach((t,e)=>i.add(it(1.6-.32*e,1.6-.32*e,.03+.008*e,34),t,0,.016+.004*e,0))},starrug:i=>{i.add(gt(pt.star(),.03,{n:60,m:6,e:.3}),"#8b7be0",0,.02,0,-yt/2,0,0,3.2,3.2,1),i.add(gt(pt.star(),.036,{n:60,m:6,e:.3}),"#ffe07a",0,.024,0,-yt/2,0,0,2.3,2.3,1)},plant:i=>{i.add(Se([[0,.5],[.28,.5],[.32,.42],[.22,0],[0,0]],16,0),"#fff"),i.add(ye(.3,.035),"#5cc4b0",0,.3,0,yt/2);for(let t=0;t<9;t++){let e=t*2.4;i.add(gt(pt.leaf,.05,{n:18,m:6}),["#4f9f55","#7ccf6b"],Zt(e)*.24,.95+.06*(t%3),Bt(e)*.24,.55*Bt(e),0,-.55*Zt(e),.6,1,1)}},stand:i=>{i.add(it(.62,.7,.22,26),"#fff",0,.11,0),i.add(it(.52,.55,.22,26),"#ffcf5c",0,.33,0),i.add(it(.5,.5,.06,26),"#fff",0,.47,0),i.add(et(.5,.2,.05,.02),"#ff8f7a",0,.3,.56,-.3)},sofa:i=>{i.add(et(2.1,.42,.95,.16),"#7fcbb8",0,.32,0),i.add(et(2.1,.8,.3,.14),"#6bbca8",0,.72,-.4,-.08);for(let t of[-1,1])i.add(et(.3,.62,.95,.14),"#6bbca8",t,.42,0);i.add(et(.48,.4,.2,.1),"#ffd23f",-.55,.72,-.12,-.3,.2,.2),i.add(et(.48,.4,.2,.1),"#ff9a9a",.55,.72,-.12,-.3,-.2,-.2)},shelf:i=>{i.add(et(1.5,2,.12,.05),"#c98a55",0,1,-.2);for(let t of[-.75,.75])i.add(et(.1,2,.5,.04),"#d9a26c",t,1,0);for(let t=0;t<4;t++)if(i.add(et(1.5,.08,.5,.03),"#d9a26c",0,.06+.62*t,0),t<3)for(let e=0;e<7;e++)i.add(et(.12,.34+.08*((e*t+e)%3),.32,.02),["#ff8f7a","#5bb8f0","#ffd23f","#7ccf6b","#b08cf0"][(e+t*2)%5],-.56+.17*e,.3+.62*t,0,0,0,e===5?-.14:0)},toy:i=>{i.add(et(1.1,.6,.75,.1),"#ff9a7a",0,.32,0),i.add(et(1.14,.12,.79,.05),"#fff",0,.6,0),i.add(tt(.24,14,10),"#5bb8f0",-.25,.78,0),i.add(et(.3,.3,.3,.05),"#ffd23f",.2,.76,.1,.3,.5),i.add(je(.16,.4,10),"#7ccf6b",.3,.85,-.2),i.add(gt(pt.star(),.03,{n:30,m:5}),"#ffd23f",0,.32,.38,0,0,0,.4)},easel:i=>{for(let t of[-.4,.4])i.add(it(.035,.035,1.8,7),"#c98a55",t*.8,.88,0,-.12,0,-t*.25);i.add(it(.035,.035,1.7,7),"#c98a55",0,.82,-.35,.25),i.add(et(1.1,.85,.06,.03),"#fff",0,1.15,.02,-.12),i.add(et(1.2,.07,.14,.03),"#c98a55",0,.7,.1),i.add(tt(.18,12,9),"#ff8f7a",-.15,1.15,.07,0,0,0,1,1,.15),i.add(gt(pt.heart,.02,{n:22,m:5}),"#5bb8f0",.25,1.22,.05,-.12,0,0,.3),i.add(it(.09,.08,.12,10),"#ffd23f",.35,.8,.12)},tent:i=>{let t=je(1.25,2.2,6);i.add(t,["#ffe3b8","#fff8ea"],0,1.1,0);for(let e=0;e<6;e++)i.add(Qe([[Zt(e*yt/3)*1.22,.02,Bt(e*yt/3)*1.22],[0,2.2,0]],[.04,.03],{s:5,k:6}),"#ff9a7a");i.add(gt(pt.leaf,.1,{n:20,m:6}),"#8a6fc0",0,.6,1,-.5,0,0,1.6,1.25,1),i.add(tt(.1,8,6),"#ffd23f",0,2.25,0)},fish:i=>{i.add(et(1.2,.6,.6,.06),"#d9a26c",0,.3,0),i.glow(et(1.1,.75,.55,.12),"#a5e4f7",0,.98,0),i.add(et(1.14,.08,.6,.03),"#5bb8f0",0,1.38,0);for(let[t,e,n]of[[-.25,1.05,"#ff9440"],[.25,.9,"#ffd23f"]])i.add(tt(.12,10,8),n,t,e,.24,0,0,0,1.2,.9,.4),i.add(je(.08,.12,6),n,t-.18,e,.24,0,0,-yt/2,1,1,.4);i.add(it(.05,.05,.3,6),"#5fbf6b",.42,.8,.2)},floorlamp:i=>{i.add(it(.28,.3,.07,18),"#c98a55",0,.04,0),i.add(it(.03,.03,1.4,7),"#c98a55",0,.72,0),i.glow(tt(.32,16,12),"#ffe9a8",0,1.62,0)}};function Df(i,t,e=No(7)){let n=[["#4fa362","#9adb7f"],["#f58fb0","#ffd3de"],["#3f8f78","#7fd0a5"],["#e8a23f","#ffd98a"]][t];if(i.add(Se([[.1,1.3],[.14,.7],[.22,.1],[.3,0],[0,0]],8),"#9a6a48"),t===2)for(let s=0;s<4;s++)i.add(Se([[0,1],[.18,.75],[.72,.12],[.62,0],[0,.08]],11),n,0,.8+.62*s,0,0,s,0,1.35-.25*s,1.05-.08*s);else i.add(tt(.95,12,9),n,0,2,0,0,0,0,1,.92,1),i.add(tt(.68,11,8),n,.62,1.72,.2),i.add(tt(.64,11,8),n,-.58,1.78,-.12),i.add(tt(.6,11,8),n,.08,2.62,-.08),i.add(tt(.5,10,7),n,-.1,1.62,.62)}var fa={pot:.35,bench:1,lamp:.3,fence:.9,tulip:.8,mushlamp:.4,star:.55,windmill:.4,pinktree:.6,picnic:.9,swing:1,shell:1,topiary:.4,house:.35,bunting:1.6,balloons:.45,lantern:.4,arch:1.8,cannon:.5,drum:.55,cake:1,spot:.35,bed:1.2,table:.85,chair:.4,rug:1.5,plant:.35,stand:.68,sofa:1.05,shelf:.75,toy:.6,starrug:1.5,easel:.6,tent:1.2,fish:.6,floorlamp:.3},fm={};function eu(i){let t=fm[i];if(!t){let n=new hn;Jn[i](n),t=fm[i]=[n.a.length?ss(n.a):null,n.g.length?ss(n.g):null]}let e=new bn;return t.forEach((n,s)=>{if(!n)return;let r=new Ke(n,s?dm:If);r.castShadow=r.receiveShadow=!0,e.add(r)}),e}function um(){let i=new bn,t=new Lf(Ae),e=[],n=No(20);rn(.75),i.add(Tb());let s=new hn;s.add(it(13.2,13.2,.08,64),"#f7e3c6",0,.02,0),s.add(it(12.3,12.3,.1,64),"#fff3e0",0,.02,0);for(let p=0;p<3;p++){let x=5+p*2.9,g=14+p*8;for(let u=0;u<g;u++){let v=u/g*2*yt+p*.2;s.add(et(1.5,.05,1.5,.02),["#ffd9c2","#ffe9b8","#d3ecd8","#d6e4fa","#eadcf7"][(u*2+p)%5],Zt(v)*x,.065,Bt(v)*x,0,-v,0,.95+p*.05,1,.72)}}s.at(0,0,0,0,p=>{p.add(it(3.1,3.3,.6,40),"#fff8ee",0,.3,0),p.add(ye(3.1,.2),"#ff9a8a",0,.62,0,yt/2),p.glow(it(2.9,2.9,.1,36),"#7fd8f5",0,.5,0),p.add(it(.5,.7,1.2,20),"#fff8ee",0,1,0),p.add(it(1.5,1,.36,28),"#ffd98a",0,1.6,0),p.glow(it(1.35,1.35,.06,26),"#7fd8f5",0,1.78,0),["#ff7a8a","#5bb8f0","#7ccf6b"].forEach((x,g)=>{let u=g*2.09+.5;p.add(Qe([[Zt(u)*.2,1.7,Bt(u)*.2],[Zt(u)*.42,2.5,Bt(u)*.42]],[.09,.08],{s:6,k:8}),"#e8a86a"),p.add(it(.12,.1,.18,12),"#ffd23f",Zt(u)*.44,2.56,Bt(u)*.44,Bt(u)*.25,0,-Zt(u)*.25),p.add(Se([[0,.62],[.06,.45],[.17,.18],[.15,0],[0,0]],12),x,Zt(u)*.47,2.64,Bt(u)*.47,Bt(u)*.25,0,-Zt(u)*.25)})}),t.circle(0,0,3.3,.75),t.circle(0,0,.7,2.6),tu(s,-4.6,7.8,.35,"#5cc4b0"),t.box(-4.6,7.8,2.4,.4,.35),tu(s,7,6.6,-.5,"#ff8f7a"),t.box(7,6.6,2.4,.4,-.5);for(let p of[.55,1,2.15,2.6,3.7,5.7]){let x=Zt(p)*11,g=Bt(p)*11;s.at(x,0,g,-p-yt/2,Jn.bench),t.box(x,g,1.9,.7,-p-yt/2,.5,"seat")}for(let p=0;p<8;p++){let x=p*yt/4+yt/8,g=Zt(x)*12.6,u=Bt(x)*12.6;s.at(g,0,u,0,Jn.lamp),t.circle(g,u,.28);let v=x+.22;s.at(Zt(v)*12.7,0,Bt(v)*12.7,0,Jn.pot,1.25),t.circle(Zt(v)*12.7,Bt(v)*12.7,.36,.6)}Ab(s,3.4,12.6),t.circle(3.4,12.6,.2),i.add(s.mesh()),i.add(Eb(t,e),Cb(t),Rb(t),Pb(t,e),Ib(t,e),Lb(t));let r=[[],[],[],[]],a=(p,x,g)=>lm(p,x)>g&&Hs(p,x)<53&&Ae(p,x)>0&&In(p-24,x-33)>9.5&&In(p+23,x-34)>10.5&&!(p>18&&_i(x)<15&&p<64)&&t.free(p,x,1.1)&&Oo.every(u=>In(p-u[0],x-u[1])>2.4);for(let p=0;p<2600;p++){let x=-68+n()*136,g=-66+n()*130,u=x<-22&&g<16&&g>-52;if(!u&&n()>.17||!a(x,g,u?.9:2.2)||g<-26&&_i(x)<27)continue;let v=u?n()<.42?2:n()<.86?0:3:x>16&&g>12?n()<.65?1:0:n()<.3?1:n()<.75?0:3,A=.8+n()*.55;r.flat().every(b=>In(x-b[0],g-b[1])>(u?3.1:4.2))&&(r[v].push([x,g,A,n()*6]),t.circle(x,g,.42*A))}r.forEach((p,x)=>{if(!p.length)return;let g=new hn;Df(g,x),Do(i,ss(g.a),wb,p,1,1)});let o=[],l=[[],[],[],[]],c=[],f=[];for(let p=0;p<5200;p++){let x=-66+n()*132,g=-64+n()*126;if(Hs(x,g)>55||lm(x,g)<.15||Ae(x,g)<-.05||x>18&&x<64&&_i(g)<13.5||In(x-24,g-33)<7||In(x+23,g-34)<7.5)continue;let u=n();u<.6?o.push([x,g,.7+n()*.7,n()*6]):u<.78?l[p%4].push([x,g,.75+n()*.5,n()*6]):u<.795?c.push([x,g,.5+n()*.8,n()*6]):u<.83&&x<-22&&f.push([x,g,.5+n()*.6,n()*6])}let h=new hn;h.add(Wd(),["#77c95f","#c4ef92"]),Do(i,ss(h.a),cm,o,0),l.forEach((p,x)=>{let g=new hn;for(let u=0;u<3;u++){let v=u*2.1,A=Zt(v)*.14,b=Bt(v)*.14,E=.24+.07*u;g.add(je(.02,E,3),"#5fae5c",A,E/2,b),g.add(Xd(),Qd[(x*2+(u>1))%6],A,E,b,.35*Bt(v),0,.35*Zt(v),.24),g.add(Xd(),"#ffb81f",A,E+.012,b,.35*Bt(v),1,.35*Zt(v),.085)}g.add(Wd(3),["#77c95f","#a8e07c"],0,0,0,0,1,0,.7),Do(i,ss(g.a),cm,p,0)});let d=new hn;d.add(tt(.5,9,7),["#a3a8b8","#d3d6e0"],0,.18,0,.2,0,.1,1.2,.75,1),d.add(tt(.28,8,6),["#a3a8b8","#d3d6e0"],.5,.1,.2),Do(i,ss(d.a),If,c,1);let m=new hn;return Jn.mushlamp(m),m.a.push(...m.g),Do(i,ss(m.a),If,f,1),rn(1),{g:i,S:t,spin:e}}var Oo=[];function Do(i,t,e,n,s,r){let a={};for(let o of n){let l=(o[0]/36|0)+","+(o[1]/36|0)+(o[0]<0?"a":"b")+(o[1]<0?"a":"b");(a[l]=a[l]||[]).push(o)}for(let o in a){let l=a[o],c=new Za(t,e,l.length);l.forEach(([f,h,d,m],p)=>c.setMatrixAt(p,V(f,Ae(f,h)-.05,h,0,m,0,d))),c.computeBoundingSphere(),c.castShadow=!!s,c.receiveShadow=!0,s||(c.userData.near=1),i.add(c)}}function Tb(){let e=[],n=[],s=[];for(let u=0;u<=148;u++)for(let v=0;v<=148;v++){let A=-78+156*v/148,b=-156/2+156*u/148;e.push(A,Ae(A,b),b),s.push(v/148,1-u/148)}for(let u=0;u<148;u++)for(let v=0;v<148;v++){let A=u*149+v;n.push(A,A+148+1,A+1,A+1,A+148+1,A+148+2)}let r=new $e;r.setAttribute("position",new ae(e,3)),r.setAttribute("uv",new ae(s,2)),r.setIndex(n),r.computeVertexNormals();let a=1536,o=document.createElement("canvas");o.width=o.height=a;let l=o.getContext("2d"),c=u=>(u+156/2)/156*a,f=a/156;l.fillStyle="#9ad97f",l.fillRect(0,0,a,a);let h=No(3);for(let u=0;u<420;u++)l.fillStyle=["rgba(170,226,130,.35)","rgba(120,200,118,.3)","rgba(196,236,150,.28)"][u%3],l.beginPath(),l.ellipse(h()*a,h()*a,(2+h()*7)*f,(2+h()*5)*f,h()*3,0,7),l.fill();l.fillStyle="rgba(92,176,110,.42)",l.filter="blur(14px)",l.beginPath(),l.ellipse(c(-46),c(-16),25*f,33*f,0,0,7),l.fill(),l.filter="none";let d=l.getImageData(0,0,a,a),m=d.data;for(let u=0;u<a;u++)for(let v=0;v<a;v++){let A=v/f-78,b=u/f-156/2;if(A*A+b*b<1900)continue;let E=Hs(A,b)+1.1*Bt(A*.5)*Bt(b*.45),M=is(52.6,54,E);if(M>0){let _=(u*a+v)*4,S=is(60,63,E);m[_]+=(255-22*S-m[_])*M,m[_+1]+=(236-30*S-m[_+1])*M,m[_+2]+=(190-20*S-m[_+2])*M}}l.putImageData(d,0,0),l.lineCap=l.lineJoin="round";for(let[u,v]of[[1.25,"#e3cf9a"],[1,"#f8e6c0"]])for(let A of ca)l.strokeStyle=v,l.lineWidth=(A===ca[2]?7.4:3.3)*u*f,l.beginPath(),A.forEach((b,E)=>{if(E===0)l.moveTo(c(b[0]),c(b[1]));else{let M=A[E+1];M?l.quadraticCurveTo(c(b[0]),c(b[1]),c((b[0]+M[0])/2),c((b[1]+M[1])/2)):l.lineTo(c(b[0]),c(b[1]))}}),l.stroke();for(let u=0;u<1500;u++){let v=ca[u%ca.length],A=u%(v.length-1),b=h(),E=v[A][0]+(v[A+1][0]-v[A][0])*b+(h()-.5)*2.6,M=v[A][1]+(v[A+1][1]-v[A][1])*b+(h()-.5)*2.6;l.fillStyle=u%2?"rgba(222,190,140,.55)":"rgba(255,248,228,.8)",l.beginPath(),l.ellipse(c(E),c(M),(.1+h()*.16)*f,(.08+h()*.1)*f,h()*3,0,7),l.fill()}for(let[u,v,A]of[[24,33,8],[-23,34,8.5]])l.fillStyle="rgba(248,230,192,.85)",l.beginPath(),l.arc(c(u),c(v),A*.95*f,0,7),l.fill();let p=new Qa(o);p.colorSpace=mn,p.anisotropy=4;let x=new Ui({map:p});x.onBeforeCompile=u=>{u.vertexShader=`varying vec3 vWp;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position;`),u.fragmentShader=`varying vec3 vWp;float gh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`+u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 {vec2 w=vWp.xz*2.2;vec2 c=floor(w),f=fract(w)-.5;float k=gh(c);vec2 o=vec2(gh(c+3.1),gh(c+7.7))-.5;float gg=step(diffuseColor.r,diffuseColor.g*.92);float bl=1.-smoothstep(.0,.05,abs(f.x-o.x*.5+(f.y-o.y*.4)*(k-.5)*1.4)-.02*(.5-abs(f.y-o.y*.4)));bl*=step(abs(f.y-o.y*.4),.24);diffuseColor.rgb*=1.+gg*bl*.12*step(.35,k);}`)};let g=new Ke(r,x);return g.receiveShadow=!0,g}function tu(i,t,e,n,s){i.at(t,0,e,n,r=>{for(let a of[-1,1])r.add(it(.09,.11,2.4,10),"#b97f4f",a*1.05,1.2,0);r.add(et(2.5,1.5,.16,.1),"#e8b27a",0,1.55,0),r.add(et(2.2,1.2,.1,.06),"#fff6e0",0,1.55,.06),r.add(et(1.5,.34,.24,.1),s,0,2.36,0,0,yt/4*0,0),r.add(et(1.62,.12,.5,.05),s,-.72,2.42,0,0,0,.42),r.add(et(1.62,.12,.5,.05),s,.72,2.42,0,0,0,-.42),[["#ffd3dc",-.6,1.75,.1],["#d3ecff",.1,1.7,-.06],["#fff0a8",.7,1.65,.08],["#d8f3cf",-.35,1.25,-.05],["#eadcff",.45,1.22,.05]].forEach(([a,o,l,c])=>{r.add(et(.5,.38,.04,.015),a,o,l,.12,0,0,c),r.add(tt(.035,6,5),"#ff5f6d",o,l+.15,.15)})})}function Ab(i,t,e){i.at(t,0,e,0,n=>{n.add(it(.08,.1,2.6,9),"#b97f4f",0,1.3,0),n.add(tt(.13,10,8),"#ffd23f",0,2.65,0),[["#5fbf6b",2.25,yt],["#ff9a7a",1.85,0],["#9a7bea",1.45,yt/2]].forEach(([s,r,a])=>n.at(0,r,0,a,o=>{o.add(et(1.2,.32,.1,.05),s,.6,0,.06),o.add(je(.17,.3,4),s,1.28,0,.06,0,0,-yt/2,1,1,.4)}))})}function hm(i,t,{x:e,z:n,ry:s,wall:r,trim:a,roof:o,w:l=6}){i.at(e,0,n,s,h=>{h.add(et(l,3.9,5,.35),r,0,1.95,0),h.add(et(l+.3,.3,5.3,.12),a,0,.15,0),h.add(et(l+.4,.36,5.4,.16),a,0,3.9,0),Ws(h,-1.55,2.45,2.5,.5),Ws(h,1.55,2.45,2.5,.5),h.add(et(1.5,1.9,.16,.4),a,0,.98,2.5),h.glow(et(1.2,1.6,.2,.35),"#ffe9b0",0,.92,2.5),h.add(et(.08,1.6,.24,.03),a,0,.92,2.5),h.add(tt(.07,8,6),"#ffd23f",.2,.9,2.65);for(let d of[-1,1])h.add(tt(.24,12,9),"#ff9fae",d*2.25,1.75,2.45,0,0,0,1.2,.75,.25),h.at(d*2.35,0,3,0,Jn.pot,.95);for(let d=0;d<9;d++)h.add(et(l/9-.01,.1,1.15,.04),d%2?"#fff":a,-l/2+l/9*(d+.5),3.42,2.95,.42);for(let d=0;d<9;d++)h.add(it(l/18,l/18,.08,12),d%2?"#fff":a,-l/2+l/9*(d+.5),3.18,3.46,yt/2+.1);o(h)}),t.box(e,n,l+.2,5.2,s);let c=Zt(s),f=Bt(s);for(let h of[-1,1])t.circle(e+h*2.35*c+3*f,n-h*2.35*f+3*c,.33,.5)}function Eb(i,t){let e=new hn,n=(r,a)=>hm(e,i,{x:r,z:-10.4,ry:0,...a}),s=(r,a)=>hm(e,i,{x:r,z:10.4,ry:yt,...a});n(26,{wall:"#fff0d3",trim:"#d98a4b",roof:r=>{r.add(gt(pt.bread,.5,{n:40,m:10,e:.45}),"#d9934f",0,5.1,0,0,0,0,3.4,2.4,2.6),r.add(gt(pt.bread,.1,{n:40,m:6,e:.35}),"#fff0cf",0,5.1,1.22,0,0,0,2.9,2,1)}}),n(34.5,{wall:"#dbeeff",trim:"#4a8fe0",roof:r=>{r.add(it(.12,.12,2.6,10),"#fff",0,5,0),r.add(Se([[0,1.5],[1.4,1.2],[2.8,.3],[3.2,-.4],[2.6,.05],[0,.8]],8,0),"#5bb8f0",0,5.3,0);for(let a=0;a<8;a+=2)r.add(tt(.2,8,6),"#ffd23f",Zt(a*yt/4+yt/8*0)*3.15,4.9,Bt(a*yt/4)*3.15);r.add(tt(.28,10,8),"#ffd23f",0,6.95,0)}}),n(43,{wall:"#ffe3ea",trim:"#ff8fa8",roof:r=>{r.add(je(1.5,2.4,18),"#e8b878",0,4.6,0,yt,0,0),r.add(tt(1.45,20,14),"#fff3dc",0,5.6,0),r.add(tt(1.15,18,12),"#ff9fb8",0,6.9,0),r.add(tt(.8,16,11),"#9be3d0",0,8,0),r.add(tt(.26,10,8),"#f0415a",0,8.85,0);for(let a=0;a<12;a++)r.add(et(.3,.09,.09,.04),["#5bb8f0","#ffd23f","#7ccf6b"][a%3],Zt(a*1.9)*1.13,6.7+.5*Bt(a*2.7),Bt(a*1.9)*1.13,a,a,a)}}),n(51.5,{wall:"#dff5ec",trim:"#4fb89a",roof:r=>{r.add(tt(1.7,22,16),"#7fdcc0",0,5.4,0,0,0,0,1.15,.95,1.1),r.add(it(.8,.9,.25,20),"#4fb89a",0,6.95,0),r.add(tt(.26,10,8),"#ffd23f",0,7.25,0),r.add(Qe([[1.6,5.1,0],[2.5,5.5,0],[2.9,6.4,0]],[.36,.25,.2],{s:10,k:10}),"#7fdcc0"),r.add(ye(.9,.16,yt*1.2),"#4fb89a",-1.9,5.5,0,0,0,yt*.42);for(let a=0;a<7;a++)r.add(tt(.2,8,6),"#fff",Zt(a*.9)*1.75,5.4+.6*Bt(a*2),Bt(a*.9)*1.65,0,0,0,1,1,1)}}),s(30,{wall:"#fff4e4",trim:"#e8505b",roof:r=>{r.add(Se([[0,1.35],[.4,1.55],[1.1,1.75],[1.75,1.25],[1.95,.3],[1.6,-.9],[1,-1.5],[0,-1.4]],24),"#f0524b",0,5.5,0),r.add(Qe([[0,6.7,0],[.05,7.4,0],[.3,7.9,0]],[.12,.13],{s:7,k:8}),"#8a5a3c"),r.add(gt(pt.leaf,.12,{n:22,m:7}),"#6cc36a",.75,7.5,0,0,0,-1,1.3,1.5,1)}}),s(39,{wall:"#e4f4ff",trim:"#ff8a4a",roof:r=>{r.add(et(4.4,.5,1.9,.2),"#fff",0,4.35,0),r.add(tt(1,18,12),"#5bc0ea",1.15,4.95,0,0,0,0,1.15,.75,.9),r.add(et(2.4,1.7,1.75,.5),"#5bc0ea",-.75,5.2,0),r.add(et(1,1.9,1.8,.4),"#ff8a4a",-1.5,5.35,0);for(let a=0;a<3;a++)r.add(et(.16,.14,1.2,.05),"#fff",.1+.4*a,6-.2*a,0,0,0,-.4)}}),s(48.5,{wall:"#f4ffe0",trim:"#4a8a5a",roof:r=>{[-1.35,1.35].forEach(a=>{r.add(it(1.25,1.25,1.8,28),"#2f4a3a",a,5.3,0,yt/2),r.add(it(1.08,1.08,1.86,26),"#fffaf0",a,5.3,0,yt/2),[["#ff9440",0,.3],["#ffd23f",-.35,-.15],["#5fbf6b",.35,-.15],["#f0524b",0,-.42]].forEach(([o,l,c])=>r.add(it(.27,.27,1.92,12),o,a+l,5.3+c,0,yt/2))})}});for(let r=20;r<57;r+=6)for(let a of[-4.6,4.6])e.at(r+(a>0?3:0),0,a,0,Jn.lamp),i.circle(r+(a>0?3:0),a,.26);for(let r=0;r<4;r++){let a=22+r*10;for(let o=0;o<11;o++){let l=(o+.5)/11,c=-4.6+9.2*l,f=3.6-.8*Bt(yt*l);e.add(gt(pt.tri,.03,{n:12,m:4}),["#ff6f7f","#ffd23f","#5bb8f0","#7ccf6b","#b08cf0"][o%5],a+3*l*0,f,c,0,yt/2,yt,.42,.5,1)}for(let o of[-4.6,4.6])e.add(it(.06,.08,3.8,8),"#fff",a,1.9,o),i.circle(a,o,.15);e.add(Qe([[a,3.75,-4.6],[a,2.98,0],[a,3.75,4.6]],[.02,.02],{s:12,k:4}),"#fff")}return e.at(60.5,0,-5,-yt/2,r=>{r.add(et(3.4,.2,1.6,.08),"#ffd23f",0,2.7,0);for(let a of[-1.5,1.5])r.add(it(.07,.07,2.6,8),"#4a8fe0",a,1.35,-.6);r.add(et(3,1.6,.08,.04),"#cfeaff",0,1.4,-.6),r.add(et(2.4,.12,.5,.05),"#e8a86a",0,.5,-.25)}),i.box(60.5,-5,3.4,.9,-yt/2,.55),e.mesh()}function Cb(i){let t=new hn;return t.at(24,0,35,yt,e=>{e.add(it(5.4,5.6,4.2,40),"#fff6ea",0,2.1,0),e.add(it(5.75,5.75,.4,40),"#6b8fe0",0,.2,0),Ws(e,-2,2.6,5.3,.7),Ws(e,2,2.6,5.3,.7);for(let s of[-1,1])e.add(it(.95,.95,.9,24),"#fff7e8",s*2,2.6,4.85,yt/2);e.add(et(2,2.5,.7,.6),"#6b8fe0",0,1.25,5.3),e.glow(et(1.6,2.1,.76,.5),"#ffe9b0",0,1.1,5.3),e.add(tt(.1,8,6),"#ffd23f",.5,1.1,5.75);let n=s=>{let r=s*2*yt,a=.5+.05*Zt(2*r)+-.13*Math.exp(-((r-4.4)**2)*9);return[Zt(r)*a*1.14,Bt(r)*a]};e.at(0,4.9,0,0,s=>{s.add(gt(n,.045,{n:56,m:8,e:.22}),"#e8b27a",0,0,0,-yt/2+.17,0,0,13,13,9),[["#ff5f6d",-4,-1.2],["#ff9440",-2.2,-3.6],["#ffd23f",.8,-4.4],["#7ccf6b",3.6,-3.2],["#5bb8f0",4.9,-.4],["#8b6be0",3.9,2.4]].forEach(([r,a,o],l)=>s.add(Se([[0,.62],[.5,.5],[.95,.2],[1.05,0],[0,0]],16),r,a,.38+o*-.17,o,.17)),s.add(it(.8,.8,.12,20),"#8a5a3c",-3,.5,2.2,.17)}),e.add(it(.42,.42,6,6),"#ffc93c",3.4,6.5,-2.4,.12,0,-.14),e.add(it(.44,.44,.5,6),"#ff9bb0",3.83,9.6,-2.05,.12,0,-.14),e.add(je(.4,.9,6),"#ffe2bd",2.98,3.2,-2.7,yt),e.add(Qe([[-3.2,4.6,-2.4],[-4.1,9.4,-2.9]],[.26,.32],{s:6,k:9}),"#e8a86a"),e.add(it(.42,.34,.7,14),"#ffd23f",-4.18,9.8,-2.94,0,0,.18),e.add(Se([[0,1.9],[.2,1.3],[.6,.5],[.45,0],[0,0]],14),"#ff7a8a",-4.24,10.1,-2.96,0,0,.18);for(let s of[-1,1])e.add(tt(.36,12,9),"#ff9fae",s*3.1,1.75,4.4,0,s*.6,0,1.1,.75,.25),e.at(s*3.4,0,6,0,Jn.easel,1.05)}),i.circle(24,35,5.6),i.box(24,29.7,2,.8),i.circle(20.6,29,.6,1.8),i.circle(27.4,29,.6,1.8),t.mesh()}function Rb(i){let t=new hn;t.at(-23,0,35.5,yt,n=>{n.add(et(8,4,6.4,.9),"#fff1e0",0,2,0),n.add(et(8.3,.4,6.7,.18),"#e8a86a",0,.2,0),n.add(Se([[0,4.3],[.8,3.9],[3.2,1.9],[6,.3],[6.1,0],[5.6,-.1],[0,.2]],30),["#ff7f6b","#ffb08a"],0,3.7,0,0,0,0,.95,1,.8),n.add(tt(.32,12,9),"#ffd23f",0,8.05,0),n.add(et(1,2.4,1,.2),"#e8a86a",2.6,6.2,-1.2),n.add(et(1.2,.3,1.2,.1),"#fff",2.6,7.4,-1.2),Ws(n,-2.2,2.5,3.2,.62),Ws(n,2.2,2.5,3.2,.62),n.add(et(1.7,2.4,.3,.6),"#5cc4b0",0,1.2,3.2),n.glow(et(.6,.6,.36,.28),"#ffe9b0",0,1.7,3.2),n.add(tt(.09,8,6),"#ffd23f",.5,1.1,3.42),n.add(gt(pt.heart,.2,{n:30,m:8}),"#fff",0,5.4,3,-.55,0,0,1.5);for(let s of[-1,1])n.add(tt(.32,12,9),"#ff9fae",s*3.1,1.8,3.18,0,0,0,1.15,.75,.2),n.at(s*3,0,4,0,Jn.tulip);n.add(it(.05,.05,1,7),"#b97f4f",-1.9,.5,6.4),n.add(et(.5,.4,.7,.14),"#ff7a8a",-1.9,1.15,6.4)}),i.box(-23,35.5,8.2,6.6),i.circle(-21.1,29.1,.3);let e=(n,s,r)=>{t.at(n,Ae(n,s),s,r,Jn.fence),i.box(n,s,2,.2,r,.8)};for(let n=0;n<4;n++)e(-31.2,29+n*2.02,yt/2);for(let n=0;n<2;n++)e(-30.2+n*2.02,27.9,0);return t.mesh()}var nu=[[-15.5,-30,.9],[-17.5,-36,1.3],[-17.3,-42,1.65],[-14.5,-47.8,2.05],[15.5,-30,-.9],[17.5,-36,-1.3],[17.3,-42,-1.65],[14.5,-47.8,-2.05]].map(([i,t,e])=>({x:i,z:t,ry:e})),Ff=[[-3.6,-33.8],[3.6,-33.8],[-3.6,-39.2],[3.6,-39.2]].map(([i,t])=>({x:i,z:t})),ha=[[-8.2,-21.4],[-11.4,-23.4],[-14,-26],[0,-28.4]].map(([i,t])=>({x:i,z:t}));function Pb(i,t){let e=new hn;e.at(0,0,-38,0,n=>{n.add(it(23,23,.08,72),"#efd7f0",0,.02,0),n.add(it(22,22,.1,72),"#fbeefb",0,.02,0);for(let s=0;s<64;s++){let r=s/64*2*yt;n.add(et(1.24,.04,3,.015),["#ff9fae","#ffd98a","#a8e0c0","#a8d0f8","#cdb5f5"][s%5],Zt(r)*12.5,.075,2+Bt(r)*7.6,0,-Math.atan2(Zt(r)*7.6,-Bt(r)*12.5),0,1,1,.82)}n.add(gt(pt.star(),.03,{n:60,m:5,e:.2}),"#ffe07a",0,.07,1.5,-yt/2,0,0,5.2,5.2,1)}),e.at(0,0,-55,0,n=>{n.add(et(15,1,7,.2),"#c98ae0",0,.45,0),n.add(et(14.4,.16,6.6,.06),"#ffe9c9",0,.95,0),n.add(et(3.4,1,9,.2),"#c98ae0",0,.45,7),n.add(et(3,.16,8.8,.06),"#ffe9c9",0,.95,7);for(let s=0;s<8;s++)for(let r of[-1,1])n.glow(tt(.12,8,6),"#fff0a0",r*1.6,1.05,3.6+s*1.05);for(let s=0;s<12;s++)n.glow(tt(.14,8,6),"#fff0a0",-6.8+1.236*s,1.05,3.25*(_i(s-5.5)>1?1:-9));for(let s=0;s<13;s++)n.add(it(.52,.56,5.6,10),s%2?"#e8505b":"#f2707a",-6.2+1.033*s,3.6,-2.9);for(let s of[-1,1]){n.add(it(.5,.6,6.6,18),"#fff",s*7.2,3.3,-1.2),n.add(tt(.75,14,10),"#ffd23f",s*7.2,6.9,-1.2);for(let r=0;r<4;r++)n.add(it(.44,.52,4.9-.25*r,10),r%2?"#e8505b":"#f2707a",s*(6.6-.8*r),3.8+.12*r,-1.6)}n.add(Qe([[-7.2,6.7,-1.2],[-3.6,8.2,-1.2],[0,8.7,-1.2],[3.6,8.2,-1.2],[7.2,6.7,-1.2]],[.5,.62,.5],{s:20,k:10}),"#8b6be0"),n.glow(gt(pt.star(),.25,{n:50,m:9}),"#ffd23f",0,8.9,-.7,0,0,0,2.6);for(let s=0;s<10;s++){let r=yt*(s+.5)/10;n.glow(tt(.16,8,6),["#ff8f9a","#fff0a0","#8fdcff"][s%3],-Zt(r)*6.6,6.75+Bt(r)*1.6,-.7)}for(let s of[-1,1])n.add(et(1.3,.34,1.2,.1),"#ffd98a",s*5.6,.17,4.1),n.add(et(1.3,.66,.7,.1),"#ffd98a",s*5.6,.33,3.85)}),i.box(0,-55,15,7,0,1.03),i.box(0,-48,3.4,9,0,1.03),i.box(0,-58,14,.8),i.circle(-7.2,-56.2,.6),i.circle(7.2,-56.2,.6);for(let n of[-1,1])i.box(n*5.6,-50.9,1.3,1.2,0,.34),i.box(n*5.6,-51.2,1.3,.7,0,.68);for(let n of[-1,1])for(let s=0;s<3;s++){let r=n*(4.6+s*1.4),a=-47.4+s*0;s<2&&(e.at(r,0,-46.6-s*1.2,n*-yt/2,Jn.bench),i.box(r,-46.6-s*1.2,1.9,.7,-n*yt/2,.5,"seat"))}nu.forEach((n,s)=>{let r=["#ff8f9a","#ffb45c","#ffd84d","#7ccf8a","#5cc8d8","#6fa8f5","#a88cf0","#f08cc8"][s];e.at(n.x,0,n.z,n.ry,a=>{a.add(et(3.2,.16,2.4,.06),"#fff",0,.08,0);for(let[o,l]of[[-1.45,-1],[1.45,-1],[-1.45,1],[1.45,1]])a.add(it(.07,.07,2.9,8),"#fff",o,1.5,l);a.add(et(3.1,2.1,.1,.05),"#fff6e8",0,1.3,-1.05);for(let o=0;o<8;o++)a.add(et(.41,.1,2.7,.04),o%2?"#fff":r,-1.44+.411*o,3,0,.12);for(let o=0;o<8;o++)a.add(it(.2,.2,.07,10),o%2?"#fff":r,-1.44+.411*o,2.78,1.33,yt/2);a.add(it(.72,.8,.42,24),r,0,.36,-.1),a.add(it(.66,.66,.06,24),"#fff",0,.59,-.1),a.add(et(.6,.44,.05,.02),"#fff",1.05,.95,.95,-.35),a.add(it(.03,.03,.8,6),"#b97f4f",1.05,.5,.92)}),i.box(n.x,n.z,3,2,n.ry,99)}),Ff.forEach((n,s)=>{e.at(n.x,0,n.z,0,r=>{r.add(it(1.1,1.2,.3,30),"#fff",0,.15,0),r.add(it(.95,1,.3,30),["#ff9a8a","#ffd23f","#7fd0b8","#8fb8f5"][s],0,.42,0),r.add(it(.9,.9,.06,30),"#fff",0,.6,0),r.add(et(.8,.3,.06,.02),"#fff",0,.36,1.08,-.35)}),i.circle(n.x,n.z,1.15)}),ha.forEach((n,s)=>{s<3&&(e.at(n.x,0,n.z,0,r=>{r.add(it(.8,.9,.26,24),"#fff",0,.13,0),r.add(it(.72,.76,.2,24),"#9adbe8",0,.34,0)}),i.circle(n.x,n.z,.85))}),e.at(9.5,0,-24.6,-.35,n=>{n.add(et(3,1,1,.16),"#ffb45c",0,.5,0),n.add(et(3.2,.14,1.2,.06),"#fff",0,1.04,0);for(let s of[-1.4,1.4])n.add(it(.06,.06,2.6,8),"#fff",s,1.6,-.3);n.add(et(3.2,.7,.14,.1),"#e8505b",0,2.7,-.3),n.add(gt(pt.star(),.08,{n:30,m:6}),"#ffd23f",0,2.72,-.2,0,0,0,.6),n.add(et(.6,.06,.45,.02),"#8fdcff",-.6,1.14,.1,0,.2),n.add(et(.5,.4,.4,.08),"#ff8f9a",.8,1.3,0)}),i.box(9.5,-24.6,3.1,1.1,-.35),e.at(17.5,0,-23.2,-.7,n=>{n.add(it(2.4,2.5,.16,30),"#ffd3dc",0,.08,0);for(let s of[-1,1])n.add(et(.34,3.4,.34,.14),"#ffd23f",s*2,1.8,-.9);n.add(et(4.4,.4,.36,.16),"#ffd23f",0,3.5,-.9),n.add(et(3.8,3,.1,.04),"#bfe6ff",0,1.8,-1),n.add(tt(.7,14,10),"#fff",-.9,2.5,-.95,0,0,0,1.2,.6,.2),n.add(tt(.6,14,10),"#fff",.9,2.1,-.95,0,0,0,1.3,.6,.2),n.add(gt(pt.oval(.5,.5),.3,{n:30,m:8}),"#9be08a",0,.3,-.95,0,0,0,3.7,1.3,.3),n.add(gt(pt.heart,.2,{n:30,m:7}),"#ff6f91",0,4,-.9,0,0,0,1.1);for(let s of[-1,1])n.add(gt(pt.flower(),.12,{n:30,m:6}),"#ff9fae",s*2,.8,-.65,0,0,0,.8)}),i.box(17.5- -.65*-1*0,-23.2,.1,.1,0,.02),i.box(17.5+Bt(-.7)*-1,-23.2-Zt(-.7),4.4,.5,-.7);for(let n=0;n<14;n++){let s=n/14*2*yt+.22;if(Bt(s)<-.55||_i(Zt(s))<.3&&Bt(s)>0)continue;let r=Zt(s)*22.3,a=-38+Bt(s)*22.3;In(r-17.5,a+23.2)<5||(e.at(r,0,a,0,Jn.lamp),i.circle(r,a,.28))}return e.at(0,0,-17.6,0,n=>{for(let s of[-1,1])n.add(it(.3,.36,4,16),"#fff",s*3,2,0),n.add(tt(.45,12,9),"#ffd23f",s*3,4.2,0),i.circle(s*3,-17.6,.4);n.add(et(6.4,1,.3,.3),"#8b6be0",0,4.3,0),[-2.2,-1.1,0,1.1,2.2].forEach((s,r)=>n.glow(gt([pt.star(),pt.heart,pt.flower(),pt.heart,pt.star()][r],.1,{n:30,m:6}),["#ffd23f","#ff8f9a","#fff","#8fdcff","#ffd23f"][r],s,4.3,.2,0,0,0,.72))}),e.mesh()}var Mr={x:17.5,z:-23.2,ry:-.7};function Ib(i,t){let e=new hn;e.at(0,0,0,0,f=>{for(let h=0;h<9;h++)f.add(et(2.6,.16,.9,.05),h%2?"#e0aa70":"#d49a5e",2,.12,52+h*.95);for(let[h,d]of[[.8,52.5],[3.2,52.5],[.8,56.4],[3.2,56.4],[.8,60],[3.2,60]])f.add(it(.14,.16,2.8,8),"#b97f4f",h,-.5,d);for(let h of[.8,3.2])f.add(Qe([[h,.85,52.5],[h,.7,54.5],[h,.85,56.4],[h,.7,58.2],[h,.85,60]],[.04,.04],{s:14,k:5}),"#fff3dc")}),i.box(2,55.8,2.6,8.8,0,.2),e.at(12,Ae(12,49),49,.5,f=>{f.add(it(.05,.05,2.6,7),"#fff",0,1.3,0,0,0,.1),f.add(Se([[0,.6],[.9,.36],[1.6,-.1],[1.5,-.06],[0,.4]],12,0),["#ff8f8f","#ffd3a8"],-.13,2.5,0,0,0,.1),f.add(et(1,.08,2.1,.03),"#8fdcff",1.6,.1,.2)}),i.circle(12,49,.2);let n=43,s=32,r=Ae(n,s);e.at(n,r,s,-2.4,f=>{f.add(Se([[0,7],[1.7,6.6],[1.9,5.6],[2.8,.3],[2.9,0],[0,0]],26,0),"#fff6ea",0,0,0),f.add(je(2.3,2.2,24),"#6b8fe0",0,7.6,0);for(let h=0;h<3;h++)f.add(ye(2.62-.3*h,.09),"#ffb08a",0,1+1.8*h,0,yt/2);f.add(et(1.3,2,.4,.5),"#6b8fe0",0,1,2.6),Ws(f,-.75,4.2,1.98,.4),Ws(f,.75,4.2,1.98,.4),f.add(it(.18,.18,1,10),"#b97f4f",0,5.9,2.1,yt/2)}),i.circle(n,s,2.9);let a=new hn;for(let f=0;f<4;f++){let h=f*yt/2;a.add(et(.16,4.4,.12,.04),"#b97f4f",-Bt(h)*2.2,Zt(h)*2.2,0,0,0,h),a.add(et(1.05,3.2,.06,.02),["#ff8f9a","#ffd23f","#7ccf8a","#8fc8ff"][f],-Bt(h)*2.6+Zt(h)*.55,Zt(h)*2.6+Bt(h)*.55,0,0,0,h)}a.add(tt(.3,12,9),"#ffd23f",0,0,.1);let o=a.mesh(),l=new bn;l.add(o),l.position.set(n+Bt(-2.4)*2.75,r+5.9,s+Zt(-2.4)*2.75),l.rotation.y=-2.4,t.push([o,.5]);let c=e.mesh();return c.add(l),c}function Lb(i){let t=new hn,e=-.62;t.at(-41,0,-20,0,s=>{s.glow(it(6.4,6.4,.02,40),"#6fcdf0",0,-.18,0,0,0,0,1,1,.88),[[1.5,1],[-2,2.2],[-1,-2.4],[3,-1.5]].forEach(([r,a],o)=>{s.add(it(.55,.55,.05,16),"#5fbf6b",r,-.14,a),o%2&&s.add(gt(pt.flower(6),.16,{n:24,m:6}),"#ffb0c8",r,.05,a,-yt/2,0,0,.5)});for(let r=0;r<14;r++){let a=r*.45,o=6+.5*Bt(r*3);s.add(tt(.4+.18*(r%3),9,7),["#a3a8b8","#d3d6e0"],Zt(a)*o,-.05,Bt(a)*o*.88,0,r,0,1.2,.7,1)}}),i.circle(-41,-20,4.9,99,"pond");let n=Ae(-50.5,-33.5);return t.at(-50.5,n,-34.5,.4,s=>{[[-2.3,.9,0,1.7],[2.3,.9,0,1.7],[-1.5,2.5,-.1,1.5],[1.5,2.5,-.1,1.5],[0,3.2,-.1,1.5],[0,1.5,-2.4,2.6]].forEach(([r,a,o,l])=>s.add(tt(l,14,10),["#9aa0b8","#cfd3e0"],r,a,o,0,r,0,1,.95,1)),s.add(tt(1.6,14,10),"#4a4566",0,1.1,-.6,0,0,0,1,1.1,.6),s.add(tt(.3,8,6),"#7cc46b",-1.4,3.8,.4,0,0,0,2,.7,1.5)}),i.circle(-52.9,-35.1,1.7),i.circle(-48.1,-33.7,1.7),i.circle(-51.1,-36.7,2.6),[[-34,-7.5,.6],[-46,-11,1.2],[-39,0,2.2],[-30,-27,.3]].forEach(([s,r,a])=>{t.at(s,Ae(s,r),r,a,o=>{o.add(it(.38,.4,2.4,14),"#a8744c",0,.34,0,0,0,yt/2);for(let l of[-1,1])o.add(it(.32,.32,.05,14),"#f0d2a5",l*1.2,.34,0,0,0,yt/2);o.add(tt(.3,8,6),"#7cc46b",.3,.66,0,0,0,0,1.8,.4,1)}),i.box(s,r,2.4,.8,a,Ae(s,r)+.72,"seat")}),[[-49,-8.4],[-27.5,4],[-60,-14]].forEach(([s,r])=>{t.at(s,Ae(s,r),r,0,a=>{a.add(it(.62,.75,.6,16),"#a8744c",0,.28,0),a.add(it(.56,.56,.04,16),"#f0d2a5",0,.59,0),a.add(ye(.3,.02),"#d9a873",0,.61,0,yt/2)}),i.circle(s,r,.7,Ae(s,r)+.6,"seat")}),t.at(-20.5,Ae(-20.5,0),0,yt/2,s=>{for(let r of[-1,1])s.add(Qe([[r*2.4,0,0],[r*2.5,2.2,.1],[r*1.6,3.7,0]],[.36,.3,.24],{s:10,k:9}),"#a8744c");s.add(et(3.6,.8,.24,.2),"#e8b27a",0,3.7,.1);for(let r=0;r<11;r++)s.add(tt(.42+.12*(r%3),10,8),["#4fa362","#9adb7f"],-2.6+.52*r,4.1+.35*Bt(r*1.2+.4),-.1);s.add(gt(pt.leaf,.08,{n:18,m:6}),"#5fbf6b",0,3.72,.26,0,0,-.9,.6)}),i.circle(-20.5,2.45,.42),i.circle(-20.5,-2.45,.42),t.at(-39,Ae(-39,-41),-41,.8,s=>{s.add(it(.05,.05,1.2,7),"#8a8798",0,.6,0),s.add(it(.16,.22,1.3,14),"#5b7bd0",0,1.35,0,1),s.add(it(.24,.24,.14,14),"#ffd23f",0,1.72,.55,1)}),i.circle(-39,-41,.3),t.mesh()}function pm(i){let t=new bn,e=new Lf(()=>0),n=new hn,s=i==="studio",r=s?15:13,a=s?11:10,o=s?"#fdf0dc":"#ffeede",l=s?"#e8c39a":"#dcb287";rn(.8);for(let f=0;f<r;f++)n.add(et(.98,.1,a,.02),f%2?l:s?"#efcfa8":"#e5c097",-r/2+.5+f,-.05,0);n.add(et(r+.6,4.6,.3,.1),o,0,2.3,-a/2-.15);for(let f of[-1,1])n.add(et(.3,4.6,a+.3,.1),s?"#f7e3c8":"#fbe0ca",f*(r/2+.15),2.3,0);for(let[f,h,d]of[[.2,.4,s?"#6b8fe0":"#5cc4b0"],[1.3,.1,s?"#c5d6f5":"#bfe6dc"]]){n.add(et(r,h,.1,.03),d,0,f,-a/2+.03);for(let m of[-1,1])n.add(et(.1,h,a,.03),d,m*(r/2-.03),f,0)}n.add(et(r+.6,.25,.3,.08),s?"#6b8fe0":"#5cc4b0",0,-.02,a/2+.1);let c=f=>{n.add(et(2.2,1.7,.16,.2),"#fff",f,2.7,-a/2+.04),n.glow(et(1.9,1.4,.2,.15),"#bfe8ff",f,2.7,-a/2+.04),n.add(et(.08,1.5,.24,.02),"#fff",f,2.7,-a/2+.05);for(let h of[-1,1])n.add(et(.5,1.9,.2,.09),s?"#ffd23f":"#ff9a8a",f+h*1.2,2.7,-a/2+.12)};return s?(c(-4.4),c(4.4),n.at(0,0,-2.6,0,f=>{f.add(it(1.5,1.65,.3,34),"#fff",0,.15,0),f.add(it(1.35,1.35,.16,34),"#ffd23f",0,.36,0),f.add(it(1.25,1.25,.06,34),"#fff6d6",0,.45,0),f.add(et(2.8,2.1,.14,.2),"#fff",0,2.6,-2.2),f.add(gt(pt.star(),.08,{n:30,m:6}),"#ffd23f",0,2.75,-2.05,0,0,0,1.1),f.glow(tt(.2,10,8),"#fff0b0",-1.7,3.6,-1.6),f.glow(tt(.2,10,8),"#fff0b0",1.7,3.6,-1.6)}),e.circle(0,-2.6,1.6),n.at(5.6,0,0,-yt/2,Jn.shelf,1.15),e.box(5.6+.2,0,1.75,.7,-yt/2),n.at(5.9,0,-3.4,-.5,Jn.plant,1.2),e.circle(5.9,-3.4,.4),n.at(-6.2,0,-3.6,.4,Jn.easel,1.1),e.circle(-6.2,-3.6,.6),n.at(-6.6,0,.2,yt/2,f=>{tu(f,0,0,0,"#ff8f7a")}),e.box(-6.6,.2,2.6,.4,yt/2),n.at(-3.6,0,-4.6,.15,f=>{f.add(et(1.5,2.5,.16,.5),"#ff9fae",0,1.35,0),f.glow(et(1.2,2.2,.2,.45),"#d8f0ff",0,1.35,.02),f.add(et(1.2,.16,.6,.06),"#ff9fae",0,.08,0)}),e.box(-3.6,-4.6,1.5,.5),n.at(3.4,0,-4.4,0,f=>{for(let h=0;h<5;h++)f.add(it(.17,.15,.42,12),["#ff5f6d","#ffd23f","#7ccf6b","#5bb8f0","#8b6be0"][h],-.9+.45*h,1.1,0),f.add(it(.18,.18,.05,12),"#fff",-.9+.45*h,1.33,0);f.add(et(2.5,.12,.7,.05),"#d9a26c",0,.86,0);for(let h of[-1,1])f.add(et(.1,.85,.6,.04),"#c98a55",h*1.1,.42,0)}),e.box(3.4,-4.4,2.5,.7),["#ff7a8a","#5bb8f0","#ffd23f","#7ccf6b","#b08cf0"].forEach((f,h)=>n.add(tt(.3+.12*(h%3),14,9),f,-3.4+h*1.5,.012,2.2+.7*Bt(h*2),0,0,0,1.3,.03,.9))):(c(-3.4),c(3.4),n.add(gt(pt.heart,.05,{n:30,m:6}),"#ff9a8a",0,3.1,-a/2+.08,0,0,0,.9)),n.add(et(2,.05,1,.02),"#8fd8c8",0,.03,a/2-.6),e.box(0,-a/2-.2,r,.4),e.box(-r/2-.2,0,.4,a),e.box(r/2+.2,0,.4,a),e.box(0,a/2+.3,r,.6),t.add(n.mesh()),rn(1),{g:t,S:e,W:r,D:a}}var Pf=[[0,"#1f2a5c","#5b5fa0","#8fa0e8",.85,1.25,1],[5,"#2f3a74","#8f7fb8","#a8a8f0",.9,1.3,.9],[6.5,"#7fa8e8","#ffd0b0","#ffd0a0",1.9,1.7,.3],[8.5,"#3fa9f5","#c9efff","#fff0d0",2.6,2.4,0],[16,"#3aa5f2","#cdf0ff","#fff0d0",2.6,2.4,0],[18,"#7f9fe8","#ffc8a0","#ffbf80",2.2,1.75,.25],[19.5,"#3f468f","#e88fa0","#b8a0e8",1.1,1.4,.8],[21,"#1f2a5c","#5b5fa0","#8fa0e8",.85,1.25,1],[24,"#1f2a5c","#5b5fa0","#8fa0e8",.85,1.25,1]],Nf=class{constructor(t,e){this.s=t,this.h=9,this.w="sun",this.wet=0,this.gray=0,this.u={top:{value:new qt},bot:{value:new qt},night:Pn.uNight,uTime:Pn.uTime,sun:{value:ue()}};let n=new Zn({side:Un,depthWrite:!1,uniforms:this.u,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform vec3 top,bot,sun;uniform float night,uTime;float h(vec3 p){return fract(sin(dot(p,vec3(12.98,78.23,37.7)))*43758.5);}void main(){vec3 n=normalize(d);float t=smoothstep(-.05,.62,n.y);vec3 c=mix(bot,top,t);float s=max(dot(n,normalize(sun)),0.);c+=vec3(1.,.85,.6)*(pow(s,220.)*.9+pow(s,9.)*.13)*(1.-night*.7);vec3 g=floor(n*70.);float k=step(.985,h(g));vec3 f=fract(n*70.)-.5;c+=night*k*(1.-smoothstep(.1,.32,length(f)))*(.6+.4*sin(uTime*2.+h(g+1.)*50.))*smoothstep(.05,.3,n.y);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.dome=new Ke(new Ls(260,24,14),n),this.dome.renderOrder=-9,t.add(this.dome),this.hemi=new Fs("#fff","#e8d0c8",2),t.add(this.hemi);let s=this.sun=new Os("#fff",2.6);s.castShadow=!0,s.shadow.mapSize.set(e?2048:1024,e?2048:1024);let r=s.shadow.camera;r.left=r.bottom=-24,r.right=r.top=24,r.near=5,r.far=110,s.shadow.bias=-6e-4,s.shadow.normalBias=.05,s.shadow.radius=3,t.add(s,s.target),t.fog=new ar("#fff",55,150),this.sea=new Ke(new no(230,64).rotateX(-yt/2),new Zn({uniforms:{uTime:Pn.uTime,night:Pn.uNight,bot:this.u.bot},vertexShader:"varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`varying vec3 w;uniform float uTime,night;uniform vec3 bot;float rd(vec2 p){float a=atan(p.y,p.x);return length(p*vec2(.93,1.))-2.6*sin(a*3.+.6)-1.6*sin(a*5.+2.);}void main(){float r=rd(w.xz);float d=smoothstep(60.,98.,r);vec3 c=mix(vec3(.30,.78,.80),vec3(.10,.46,.75),d);float a=sin(w.x*.55+uTime*.9+sin(w.z*.4)*1.4)*sin(w.z*.62-uTime*.7+sin(w.x*.33)*1.7);c+=smoothstep(.72,.8,a)*.12;float e=r-61.4-sin(uTime*.8)*.55-.5*sin(w.x*.6+w.z*.5+uTime*.4);float f=smoothstep(.0,.25,e)*(1.-smoothstep(.55,.95,e));float f2=smoothstep(1.7,1.9,e)*(1.-smoothstep(2.,2.3,e))*.5;c=mix(c,vec3(1.),max(f,f2)*.85);c=mix(c,c*vec3(.35,.4,.7),night*.85);float fg=smoothstep(80.,215.,length(w.xz-cameraPosition.xz));c=mix(c,bot,fg);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.sea.position.y=vb;let a=new hn,o=No(9);rn(.6),this.clouds=new bn;let l=new Ui({color:"#fff",emissive:"#a9b8d8",emissiveIntensity:.35,fog:!1});this.cm=l;for(let d=0;d<13;d++){let m=Rn([la(tt(3,12,8)),la(tt(2.2,10,7),2.8,-.4,0),la(tt(2.3,10,7),-2.9,-.3,.4),la(tt(1.8,10,7),1.2,1.4,.2),la(tt(1.5,9,6),-4.7,-.9,0),la(tt(1.4,9,6),4.7,-.9,.2)]),p=new Ke(m,l),x=o()*2*yt,g=70+o()*90;p.position.set(Zt(x)*g,30+o()*22,Bt(x)*g),p.scale.set(1.3+o(),1,1.2),this.clouds.add(p)}for(let d=0;d<7;d++){let m=d*.9+.4,p=135+20*(d%3);a.add(tt(9+3*(d%3),16,8),["#ffe9b8","#8fd07a"],Zt(m)*p,-3,Bt(m)*p,0,0,0,1.5,.7,1.2),a.at(Zt(m)*p,3,Bt(m)*p,d,x=>Df(x,d%4),2.6),a.at(Zt(m)*p+6,2,Bt(m)*p+3,d,x=>Df(x,(d+1)%4),2.2)}rn(1),this.far=a.mesh(Fo({cut:0})),this.far.traverse(d=>{d.castShadow=!1});let c=e?700:380,f=new Float32Array(c*6);this.rp=[];for(let d=0;d<c;d++)this.rp.push(o()*30-15,o()*14,o()*30-15);let h=new $e;h.setAttribute("position",new Cn(f,3)),this.rain=new Ja(h,new Zr({color:"#d8ecff",transparent:!0,opacity:.55})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.bow=new Ke(new fr(74,86,60,1,0,yt),new Zn({transparent:!0,depthWrite:!1,fog:!1,side:gi,uniforms:{o:{value:0}},vertexShader:"varying float r;void main(){r=length(position.xy);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float r;uniform float o;void main(){float t=(r-74.)/12.;vec3 c=clamp(abs(fract((1.-t)*.8+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);gl_FragColor=vec4(mix(c,vec3(1.),.35),o*sin(t*3.14)*.62);}"})),this.bow.position.set(20,-6,-150),this.out=new bn,this.out.add(this.sea,this.clouds,this.far,this.rain,this.bow),t.add(this.out),this.a=new qt,this.b=new qt,this.petal=0}tick(t,e,n,s){let r=this.h%24,a=0;for(;Pf[a+1][0]<=r&&a<Pf.length-2;)a++;let o=Pf[a],l=Pf[a+1],c=(r-o[0])/(l[0]-o[0]),f=(E,M)=>E.set(o[M]).lerp(this.b.set(l[M]),c),h=this.w==="rain"?1:this.w==="cloud"?.55:0;this.gray+=(h-this.gray)*vi(1,t*.7),f(this.u.top.value,1).lerp(this.b.set("#9fb0c8"),this.gray*.62),f(this.u.bot.value,2).lerp(this.b.set("#d5dce8"),this.gray*.6),f(this.sun.color,3);let d=o[6]+(l[6]-o[6])*c;Pn.uNight.value=s?Math.max(0,d*.7):d,this.sun.intensity=(o[4]+(l[4]-o[4])*c)*(1-this.gray*.45)*(s?.8:1),this.hemi.intensity=(o[5]+(l[5]-o[5])*c)*(1-this.gray*.08)*(s?1.12:1),this.hemi.color.set("#ffffff").lerp(this.b.set("#a9b4f0"),d*.75),this.hemi.groundColor.set("#f0dccb").lerp(this.b.set("#6f6fb0"),d*.8),this.s.fog.color.copy(this.u.bot.value);let m=(r-6)/12*yt,p=r>6.2&&r<18.8?ue(-Zt(m)*.9,Gs(.45,Bt(m)*1.2),.62):ue(-.5,1,.55);s&&p.set(-.35,1,.6),p.normalize(),this.u.sun.value.copy(p);let x=this.sun.shadow.camera,g=48/this.sun.shadow.mapSize.x*4,u=Math.round(e.x/g)*g,v=Math.round(e.z/g)*g;this.sun.target.position.set(u,e.y*0,v),this.sun.position.set(u,0,v).addScaledVector(p,50),this.dome.position.set(e.x,0,e.z),this.out.visible=!s,this.cm.emissive.set("#a9b8d8").lerp(this.b.set("#4a5290"),d),this.cm.color.set("#ffffff").lerp(this.b.set("#b8c0d8"),this.gray);for(let E of this.clouds.children)E.position.x+=t*.9,E.position.x>170&&(E.position.x=-170);let A=this.w==="rain"&&!s;if(this.wet+=((A?1:0)-this.wet)*vi(1,t*.5),this.rain.visible=A,A){let E=this.rain.geometry.attributes.position,M=this.rp;for(let _=0;_<M.length/3;_++){M[_*3+1]-=t*16,M[_*3+1]<-1&&(M[_*3+1]+=14);let S=e.x+((M[_*3]-e.x)%30+45)%30-15,L=e.z+((M[_*3+2]-e.z)%30+45)%30-15,C=e.y+M[_*3+1]-1;E.setXYZ(_*2,S,C,L),E.setXYZ(_*2+1,S+.04,C+.5,L)}E.needsUpdate=!0}let b=this.w==="bow"?1:0;if(this.bow.material.uniforms.o.value+=(b-this.bow.material.uniforms.o.value)*vi(1,t*.5),this.w==="petal"&&!s&&n)for(this.petal+=t*14;this.petal>1;)this.petal--,n.one(e.x+Math.random()*24-12,e.y+5+Math.random()*3,e.z+Math.random()*24-12,1.4,-.9,.4,"#ffb8cc",.13,6,3,0)}};function la(i,...t){return[i,V(...t)]}var Uf=class{constructor(t=520){this.n=t,this.i=0,this.L=[];let e=new $e;this.p=new Float32Array(t*3),this.c=new Float32Array(t*3),this.k=new Float32Array(t*3),e.setAttribute("position",new Cn(this.p,3)),e.setAttribute("color",new Cn(this.c,3)),e.setAttribute("k",new Cn(this.k,3)),this.px={value:1},this.o=new Ka(e,new Zn({transparent:!0,depthWrite:!1,uniforms:{px:this.px},vertexShader:"attribute vec3 color,k;varying vec3 c,q;uniform float px;void main(){c=color;q=k;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=k.x*px/max(.5,-m.z);}",fragmentShader:`varying vec3 c,q;void main(){vec2 p=gl_PointCoord-.5;float s=sin(q.z),o=cos(q.z);p=vec2(p.x*o-p.y*s,p.x*s+p.y*o);float a;float t=floor(q.y);if(t<1.)a=1.-smoothstep(.3,.5,length(p));else if(t<2.){float r=length(p),b=atan(p.x,p.y);a=1.-smoothstep(-.02,.03,r-(.27+.17*cos(b*5.)));}else if(t<3.)a=step(abs(p.x),.36)*step(abs(p.y),.2+.0*s);else a=1.-smoothstep(.36,.42,length(p*vec2(1.,1.9)));a*=fract(q.y)*1.02;if(a<.02)discard;gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`})),this.o.frustumCulled=!1,this.o.renderOrder=5,this.col=new qt}one(t,e,n,s,r,a,o,l=.14,c=1.2,f=1,h=-4){let d=this.i=(this.i+1)%this.n;this.L[d]={x:t,y:e,z:n,vx:s,vy:r,vz:a,s:l,l:c,m:c,sh:f,g:h,r:Math.random()*6,w:Math.random()*8-4},this.col.set(o),this.c.set([this.col.r,this.col.g,this.col.b],d*3)}burst(t,e,n,s=24,{cs:r=["#ffd23f","#ff8fa8","#8fdcff","#b5f0a0","#cdb5ff"],v:a=3,s:o=.2,life:l=1.1,shape:c=1,g:f=-5,up:h=1}={}){for(let d=0;d<s;d++){let m=Math.random()*6.28,p=Math.random()*1.4-.2;this.one(t,e,n,Zt(m)*Zt(p)*a*(.5+Math.random()*.6),(Bt(p)+.4*h)*a*(.6+Math.random()*.5),Bt(m)*Zt(p)*a*(.5+Math.random()*.6),r[d%r.length],o*(.7+Math.random()*.6),l*(.7+Math.random()*.6),c,f)}}tick(t){for(let n=0;n<this.n;n++){let s=this.L[n],r=n*3;if(!s){this.k[r]=0;continue}if(s.l-=t,s.l<=0){this.L[n]=null,this.k[r]=0,this.k[r+1]=0;continue}s.vy+=s.g*t;let a=1-t*(s.sh>=2?1.6:.8);s.vx*=a,s.vz*=a,s.sh>=2&&(s.vy=Gs(s.vy,-1.1)),s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.r+=s.w*t,this.p[r]=s.x+(s.sh>=2?Bt(s.r)*.12:0),this.p[r+1]=s.y,this.p[r+2]=s.z,this.k[r]=s.s,this.k[r+1]=s.sh+vi(.98,s.l/s.m*2.4),this.k[r+2]=s.r}let e=this.o.geometry.attributes;e.position.needsUpdate=e.color.needsUpdate=e.k.needsUpdate=!0}};var iu=i=>i.map(([t,e,n,s,r])=>fn(t,e,n,s,r)),zo={animal:["동물","#ff9a7a"],plant:["식물","#5fbf6b"],food:["음식","#ff7f8f"],thing:["생활용품","#5b9df0"],ride:["탈것과 간판","#f0a92e"],nature:["자연물","#3fb8c9"],magic:["상상 속 친구","#9a7bea"]},gm=["귀여워요","재미있어요","포근해요","씩씩해요","신비로워요","시원해요","장난스러워요","의젓해요"],ko=["형태","색","표정","특징"],Ye=(i,t,e,n,s,r,a,o,l,c,f,h={})=>({id:i,n:t,kind:e,x:n,z:s,hue:r,fp:a,obs:o,say:l,gift:c,ch:{name:t,z:h.z||1,parts:iu(f)},...h}),Mi=[Ye("apple","아삭이","food",29,5.7,"빨강","special/stem",["위아래가 쏙 들어간 동글동글한 모양","잘 익은 빨강에 초록 잎","눈을 동그랗게 뜨고 활짝 웃어요","머리 위에 꼭지와 잎이 달렸어요"],"나는 사과에서 태어난 아삭이! 꼭지가 내 머리핀이야.","사과 모양, 꼭지와 잎",[["body","apple","#f0524b"],["special","stem",null,null,{s:1.3,o:[0,.05,0]}],["eyes","spark","#4a1f24","#ffb3a7"],["mouth","open"],["cheek","round","#ff9f8a"],["arms","nub","#f0524b"],["legs","nub","#c93d3d"]]),Ye("bread","폭신이","food",28.6,-5.7,"갈색","body/bread",["위쪽이 볼록볼록한 네모 모양","겉은 갈색, 속은 크림색","눈을 감고 빙그레 웃어요","갈색 테두리가 식빵 껍질 같아요"],"갓 구운 냄새가 나지? 안아 주면 폭신폭신해.","식빵 모양",[["body","bread"],["eyes","smile","#6b3f24"],["mouth","smile"],["cheek","round","#ffb08a"],["arms","nub","#c98a4b"],["legs","nub","#a86c35"],["ribbon","neck","#ff7a6b","#ffd84d",{o:[0,-.62,0]}]]),Ye("icecream","사르르","food",42.6,-5.7,"분홍","hat/cream",["고깔 위에 크림이 빙글빙글 올라간 모양","딸기 분홍과 과자 갈색","졸린 듯 눈이 반쯤 감겼어요","꼭대기에 체리가 하나 있어요"],"더우면 조금 녹아… 그래도 괜찮아, 천천히 놀자.","크림 소용돌이",[["body","cone","#eec07e","#d79a52",{p:3,r:[Math.PI,0,0],h:.95,s:.92}],["head","ball","#ffc2cf",null,{s:.86}],["hat","cream","#ffd3dc","#f0415a",{s:1.25}],["eyes","sleepy","#5a2b45","#ffa9bd"],["mouth","smile"],["cheek","round","#ff8fa8"],["arms","nub","#ffc2cf"]]),Ye("gimbap","돌돌이","food",50.5,5.7,"검정","body/roll",["동그랗게 돌돌 말린 모양","까만 김 속에 하얀 밥","눈을 크게 뜨고 메롱 해요","몸 앞에 알록달록한 속 재료가 보여요"],"데굴데굴 굴러가는 게 제일 빨라!","김밥 모양",[["body","roll"],["eyes","round","#2f2850",null,{o:[0,.1,0]}],["mouth","tongue",null,null,{o:[0,-.03,0]}],["block","ball","#ff9440",null,{s:.17,o:[-.13,-.27,.31],d:.4}],["block","ball","#ffd84d",null,{s:.17,o:[0,-.3,.31],d:.4}],["block","ball","#5fbf6b",null,{s:.17,o:[.13,-.27,.31],d:.4}],["arms","noodle","#2f4a3a"],["legs","nub","#2f4a3a"]]),Ye("cat","나비","animal",-7,9.5,"주황","ears/cat",["뾰족한 귀와 길게 휘어진 꼬리","주황 몸에 진한 줄무늬","고양이 입으로 살짝 웃어요","귀가 세모라서 멀리서도 고양이 같아요"],"야옹. 햇볕 드는 자리는 내가 제일 잘 알아.","고양이 귀, 고양이 꼬리",[["body","egg","#ffae5c","#e8803a",{p:1,s:.92}],["head","ball","#ffae5c",null,{s:.95,w:1.08}],["ears","cat","#ffae5c","#ffd3c2"],["tail","cat","#ffae5c","#fff"],["eyes","spark","#3a3d2a","#b8e05a"],["mouth","cat"],["nose","tri","#ff7a8a"],["cheek","whisk","#8a4a24"],["arms","nub","#ffae5c"],["legs","paw","#ffae5c","#fff"]]),Ye("rabbit","토토","animal",-31,-3,"흰색","ears/rabbit",["귀가 몸만큼 길고 몸은 작아요","눈처럼 하얀 몸에 분홍 귓속","깜짝 놀란 듯 입이 동그래요","긴 귀로 작은 소리도 들어요"],"쉿, 방금 나뭇잎 떨어지는 소리 들었어?","긴 토끼 귀",[["body","egg","#fffafa",null,{s:.85}],["head","ball","#fffafa",null,{s:.9}],["ears","rabbit","#fffafa","#ffb0c4"],["tail","puffy","#fff"],["eyes","dot"],["mouth","oh"],["cheek","round","#ffb0c4"],["nose","tri","#ff8fa8"],["arms","nub","#fffafa"],["legs","paw","#fffafa","#ffe3ea"],["acc","beads","#ff9440","#7ccf6b"]]),Ye("sheep","뭉게","animal",-9,38,"흰색","body/fluffy",["작은 공이 모여 복슬복슬한 모양","우유처럼 뽀얀 털에 갈색 얼굴","눈을 감고 편안해 보여요","털이 곱슬곱슬해서 만지고 싶어요"],"음메… 구름이랑 누가 더 폭신한지 내기했어.","복슬복슬 모양",[["body","fluffy","#fffdf4",null,{s:1.15}],["head","egg","#d9a77c",null,{s:.62,o:[0,-.28,.42]}],["ears","dog","#d9a77c"],["hair","curl","#fffdf4"],["eyes","closed","#4a3324"],["mouth","smile"],["legs","nub","#d9a77c"],["horns","curl","#c98f5c"]]),Ye("owl","부부","animal",-51,-5,"보라","eyes/owl",["통통한 몸에 짧은 날개","보랏빛 몸과 노란 눈 둘레","눈이 아주 커서 다 보고 있는 것 같아요","얼굴의 반이 눈이에요"],"부엉! 밤에 보면 마을 불빛이 별처럼 보인단다.","부엉이 눈",[["body","egg","#8b7bc8","#c9bdf0",{p:9,w:1.1}],["eyes","owl",null,"#ffd84d",{o:[0,.12,0],s:1.15}],["mouth","beak"],["ears","elf","#6f5fb0",null,{r:[0,0,.9],s:.9}],["wings","bird","#6f5fb0","#a99ae0",{s:.8}],["legs","bird"]]),Ye("mushroom","송송이","plant",-44,4,"빨강","hat/mushroom",["넓은 갓이 우산처럼 펼쳐졌어요","빨간 갓에 하얀 점무늬","수줍게 입을 꼬물거려요","갓이 얼굴보다 훨씬 커요"],"비가 오면 다들 내 갓 밑으로 와. 좁지만 좋아.","버섯 갓",[["body","pear","#fff1dc",null,{s:1.02}],["hat","mushroom",null,null,{s:1.5}],["eyes","dot"],["mouth","wavy"],["cheek","round","#ffb0a0"],["arms","nub","#fff1dc"],["legs","nub","#f0dcc0"]]),Ye("cactus","따끔이","plant",-31,31,"초록","arms/cactus",["길쭉한 몸에 팔을 번쩍 들었어요","짙은 초록에 작은 가시","눈썹이 올라가 씩씩해 보여요","온몸에 가시 모양이 있어요"],"가시는 뾰족해도 마음은 말랑해!","선인장 팔, 가시무늬",[["body","can","#54b06a","#e6ffd9",{p:10,h:1.3}],["arms","cactus","#54b06a",null,{s:1.35}],["eyes","dot",null,null,{o:[0,.12,0]}],["brows","angry","#2a6b3c",null,{o:[0,.12,0]}],["mouth","grin",null,null,{o:[0,.12,0]}],["ribbon","top","#ff7fa8","#ffd84d",{o:[-.12,-.02,0]}],["legs","nub","#c9764a"]]),Ye("sunflower","해봄","plant",-13,27,"노랑","special/petals",["둥근 얼굴 둘레에 꽃잎이 빙 둘렀어요","해처럼 밝은 노랑","입을 크게 벌리고 활짝 웃어요","꽃잎이 햇살처럼 퍼져요"],"해가 가는 쪽으로 나도 빙그르르!","해바라기 꽃잎",[["body","can","#6cc36a",null,{s:.62,w:.55,h:1.3}],["head","ball","#a86a3a","#8a5028",{p:3,s:.86,d:.6}],["special","petals",null,null,{s:1.05}],["eyes","spark","#2f1a10","#ffd84d"],["mouth","open"],["cheek","round","#e8824a"],["arms","flip","#6cc36a",null,{s:1.2}],["legs","root","#6cc36a"]]),Ye("acorn","토리","plant",-58,-22,"갈색","hat/acorn",["아래가 뾰족한 동그란 몸","반들반들한 밤색","장난스럽게 씨익 웃어요","오돌토돌한 깍지를 모자처럼 썼어요"],"앗, 들켰다! 숨는 건 내가 일등인데.","도토리 깍지",[["body","drop","#c98848",null,{r:[Math.PI,0,0],h:.8,s:.95,f:1}],["hat","acorn",null,null,{s:1.1}],["eyes","dot"],["mouth","grin"],["cheek","freckle","#8a4f22"],["arms","nub","#c98848"],["legs","nub","#8a5a30"]],{hidden:1,z:.75}),Ye("umbrella","또르르","thing",35.4,-5.7,"파랑","hat/umb",["둥근 지붕과 곧은 몸","파랑과 노랑이 번갈아 있어요","비를 기다리는 듯 눈이 반짝여요","지붕 끝이 물결처럼 휘었어요"],"비 오는 날이 내 생일 같아. 또르르, 톡톡!","우산 지붕",[["body","can","#fff6e0",null,{s:.72,h:1.35}],["hat","umb","#4aa8ea","#ffd84d",{s:1.55,p:4}],["eyes","spark","#1f3a6b","#8fd3ff",{s:1.1}],["mouth","smile"],["cheek","round","#ffb3a7"],["arms","long","#4aa8ea"],["legs","boots","#fff6e0","#ffd84d"]]),Ye("shoe","다다","thing",40,5.7,"하늘색","legs/sneaker",["발이 몸보다 커 보여요","하늘색 몸에 주황 운동화","송곳니를 보이며 신나 있어요","끈을 묶은 커다란 운동화를 신었어요"],"하나 둘, 하나 둘! 오늘도 마을 세 바퀴!","운동화 발",[["body","wide","#7fd0f2","#fff",{p:1,s:.95}],["legs","sneaker","#7fd0f2","#ff7f3c",{s:1.5}],["eyes","round","#1f3a5a"],["brows","angry","#2f6f96"],["mouth","fang"],["arms","mitt","#7fd0f2"],["ears","dog","#ff7f3c",null,{s:.7}]]),Ye("kettle","보글이","thing",50,-5.7,"민트","mouth/spout",["배가 볼록하고 주둥이가 길어요","민트색에 하얀 물방울무늬","눈을 감고 느긋하게 웃어요","입 대신 긴 주둥이가 있어요"],"보글보글… 차 한 잔 하고 가렴.","주전자 주둥이, 주전자 손잡이",[["body","wide","#7fdcc0","#ffffff",{p:2,h:1.05,s:1.05}],["mouth","spout","#5cc4a5","#ffd84d",{s:1.3}],["special","handle","#5cc4a5",null,{s:1.5}],["eyes","closed"],["cheek","round","#ff9bb0"],["hat","cork","#ffd84d","#ff7a6b",{s:.6}],["legs","nub","#5cc4a5"]]),Ye("pencil","사각이","thing",14,25,"노랑","body/pencil",["길고 각진 몸에 끝이 뾰족해요","노란 몸, 분홍 지우개, 까만 심","무엇을 그릴까 눈을 굴려요","머리 끝이 연필심이에요"],"머리로 슥슥 그리면 그림이 되지! 조금 어지럽지만.","연필 모양",[["body","pencil","#ffc93c","#3a3550",{s:1.15}],["eyes","round","#3a3550",null,{o:[0,-.12,0]}],["mouth","oh",null,null,{o:[0,-.12,0]}],["arms","long","#ffc93c"],["legs","nub","#ff9bb0"]]),Ye("bus","붕붕이","ride",58,0,"노랑","legs/wheel",["네모난 몸에 둥근 바퀴","병아리 같은 노랑에 파란 줄","헤드라이트 같은 눈이 또렷해요","발 대신 바퀴가 달렸어요"],"다음 정류장은 재미 정류장! 붕붕!","버스 모양, 바퀴 발",[["body","bus","#ffd23f","#4a8fe0",{s:1.25}],["legs","wheel","#4a4566","#ffffff",{s:1.4,o:[.13,0,.28]}],["eyes","round","#2f2850",null,{o:[.05,.05,0],s:1.1}],["mouth","grin",null,null,{o:[0,-.16,0]}],["special","moss","#4a8fe0","#fff",{s:.01,o:[0,-.5,0]}]],{z:1.25}),Ye("sign","빵모 아저씨","ride",23.6,-5.7,"흰색","hat/chef",["배가 볼록한 조롱박 모양","하얀 모자와 빨간 목수건","눈썹이 두꺼워 의젓해 보여요","높고 볼록한 요리사 모자를 썼어요"],"빵집 간판이 바로 나란다. 멀리서도 빵집인 줄 알겠지?","요리사 모자",[["body","pear","#fff",null,{s:1.1}],["head","ball","#ffd9b3",null,{s:.85}],["hat","chef",null,null,{s:1.2}],["eyes","dot"],["brows","thick","#6b4632"],["mouth","smile"],["nose","big","#ffb99a",null,{s:.7}],["cloth","scarf","#e8505b"],["arms","mitt","#fff","#ffd9b3"],["legs","boots","#fff","#4a3f7a"],["cheek","round"]]),Ye("cloud","둥실이","nature",9,-13,"흰색","body/cloud",["둥근 덩어리가 뭉쳐 몽글몽글해요","하양에서 하늘색으로 물들었어요","꿈꾸는 듯 눈을 감고 있어요","발이 없어서 둥실둥실 떠다녀요"],"바람이 부는 대로 가는 중이야. 너는 어디 가?","구름 모양",[["body","cloud","#ffffff","#a9dcff",{p:12,s:1.3}],["eyes","closed","#4a6b96"],["mouth","smile"],["cheek","round","#ffb8c8"],["arms","nub","#ffffff",null,{s:.8}]],{float:.7}),Ye("stone","묵직이","nature",-35,-30,"회색","special/moss",["울퉁불퉁하고 납작한 모양","잿빛 몸에 초록 이끼","덤덤한 얼굴로 가만히 있어요","머리에 이끼와 꽃이 자랐어요"],"…백 년쯤 앉아 있었더니 꽃이 피었어.","돌 모양, 이끼와 꽃",[["body","stone","#a9adb8","#8d92a0",{p:5,s:1.25}],["special","moss",null,null,{s:1.5}],["eyes","sleepy","#3a3d4a","#8d92a0"],["mouth","flat"],["brows","flat","#7d8290"],["legs","nub","#8d92a0"]]),Ye("drop","퐁이","nature",-37,-13,"파랑","body/drop",["위는 뾰족하고 아래는 둥근 모양","맑은 파랑에 반들반들 빛나요","눈이 커서 궁금한 게 많아 보여요","둘레에 작은 물방울이 떠다녀요"],"퐁! 연못에 들어가면 어디까지가 나인지 몰라.","물방울 모양, 빗방울 장식",[["body","drop","#5cb8f5",null,{f:1,s:1.08}],["special","raindrop"],["eyes","spark","#143a6b","#c9ecff",{o:[0,-.08,0],s:1.1}],["mouth","oh",null,null,{o:[0,-.08,0]}],["arms","nub","#5cb8f5",null,{f:1}],["legs","nub","#3f9ce0",null,{f:1}]]),Ye("star","반짝이","nature",-42,-38.5,"노랑","horns/star",["뾰족한 끝이 다섯 개인 모양","밤에도 보이는 밝은 노랑","눈을 찡긋하며 웃는 얼굴","머리 위에 작은 별을 하나 더 달았어요"],"언덕까지 올라왔구나! 여기서는 밤하늘이 제일 가까워.","별 더듬이, 도는 별",[["body","star","#ffd84d",null,{f:4,s:1.2}],["horns","star","#fff3b0","#ffd84d"],["special","orbit","#fff3b0","#ffffff"],["eyes","smile"],["mouth","open"],["cheek","star","#ff9b6b"]],{hidden:1,float:.35}),Ye("dragon","화르","magic",-48.8,-30.6,"초록","wings/dragon",["뿔과 날개, 두꺼운 꼬리가 있어요","풀빛 몸에 노란 배","송곳니가 보이지만 착한 눈이에요","등에 뾰족한 가시가 줄지어 있어요"],"불은 못 뿜어. 대신 따뜻한 콧김은 자신 있어!","용 뿔, 용 날개, 비늘무늬, 불꽃",[["body","egg","#7ccf8a","#5ab36e",{p:9}],["head","wide","#7ccf8a",null,{s:.9}],["horns","dragon"],["wings","dragon","#5ab36e","#ffd98a",{s:1.1}],["tail","lizard","#7ccf8a","#ffc93c",{s:1.2}],["special","spike","#ffc93c"],["eyes","round","#2f4a2a"],["mouth","fang"],["block","ball","#ffe9a8",null,{s:.6,d:.5,o:[0,-.08,.32]}],["arms","nub","#7ccf8a"],["legs","paw","#7ccf8a","#ffe9a8"]],{z:1.1}),Ye("ghost","하늘이","magic",-25,-20,"하늘색","body/ghost",["아래쪽이 물결처럼 너울거려요","비칠 듯 말 듯한 연보라","부끄러워서 볼이 빨개요","다리 없이 나풀나풀 움직여요"],"무, 무섭지 않지? 사실 나도 겁이 많아.","하늘하늘 모양",[["body","ghost","#e9e4ff","#bfb3f5",{p:12,s:1.15}],["eyes","spark","#4a3f8a","#c9bdf5"],["mouth","wavy"],["cheek","round","#ff9fc0",null,{s:1.2}],["arms","nub","#e9e4ff"],["ribbon","top","#9a7bea","#ffd84d"]],{float:.4}),Ye("alien","뿅","magic",15,46,"분홍","eyes/one",["커다란 눈 하나와 더듬이 두 개","반짝이는 진분홍에 얼룩무늬","눈이 하나라 표정이 한눈에 보여요","눈 하나가 얼굴을 가득 채워요"],"뿅! 별에서 바다로 떨어졌어. 여기 정말 재밌다!","커다란 외눈",[["body","egg","#ff7fc0","#e85aa5",{p:5,s:1.05,f:1}],["eyes","one",null,"#5fd0a5",{s:1.35,o:[0,.05,0]}],["horns","feeler","#e85aa5","#ffd84d",{s:1.3}],["mouth","grin",null,null,{o:[0,-.1,0]}],["arms","noodle","#ff7fc0"],["legs","root","#e85aa5"]]),Ye("moss","이끼","magic",-61,3,"초록","wings/leaf",["잎사귀 귀와 나뭇가지 팔","숲과 똑같은 초록이라 잘 숨어요","조용히 눈을 맞추며 웃어요","등에 잎사귀 날개가 돋았어요"],"숲이랑 같은 색이라 아무도 못 찾았는데… 눈이 참 좋구나.","잎사귀 날개",[["body","drop","#5a9e5c","#7cc46b",{p:5}],["wings","leaf",null,null,{s:1.15}],["ears","leaf","#7cc46b"],["arms","twig"],["eyes","spark","#1f3a24","#c8f09a"],["mouth","smile"],["cheek","freckle","#c8f09a"],["legs","root","#8a6a44"],["hat","wreath",null,null,{s:.95}]],{hidden:1,z:.8})],tn=i=>Mi.find(t=>t.id===i),Xs=(i,t,e,n,s,r,a,o,l={})=>({id:i,n:t,job:e,x:n,z:s,ry:r,ch:{name:t,z:l.z||1,parts:iu(a)},L:o,...l}),zi=[Xs("momo","모모","마을 안내원",2.6,5.4,.2,[["body","egg","#ffb0b8","#fff",{s:.95}],["head","heart","#ffc4c9",null,{s:1,w:1.1}],["horns","sprout"],["eyes","spark","#5a2440","#ff9bb0"],["mouth","open"],["cheek","round","#ff7f96"],["arms","mitt","#ffb0b8"],["legs","boots","#ffb0b8","#ff7a6b"],["acc","bag","#ffd84d","#ff7a6b"],["cloth","scarf","#5cc4b0"]],["이 마을에는 물건도, 음식도, 구름도 모두 얼굴이 있어!","동그란 몸은 순해 보이고 뾰족한 몸은 날쌔 보여. 신기하지?","길을 잃으면 메뉴에서 [마을 지도]를 눌러 봐."]),Xs("ttukttak","뚝딱","스튜디오 지기",19.5,27.5,.4,[["body","can","#e8a15c",null,{s:.95}],["head","wide","#e8a15c",null,{s:.95}],["ears","bear","#e8a15c","#ffd9b3"],["tail","brush","#e8a15c","#5bb8f0",{s:1.4}],["eyes","dot"],["nose","button","#5a3424"],["mouth","cat"],["cheek","whisk","#8a5530"],["hat","beret","#4a6bd0","#33498f"],["cloth","apron"],["arms","mitt","#e8a15c"],["legs","paw","#e8a15c","#ffd9b3"]],["잘 관찰하면 만들 거리가 보여. 형태 하나, 색 하나면 충분해.","마음에 안 들면 [되돌리기]를 눌러. 몇 번이든 괜찮아.","크기를 확 키우거나 줄이면 느낌이 달라져. 한번 해 봐!"]),Xs("nareun","나른","느긋한 이웃",-15.5,33,.5,[["body","pear","#b9c4e8","#fff",{s:1.1}],["head","ball","#b9c4e8",null,{s:.9,w:1.1}],["ears","cat","#b9c4e8","#ffc4d4"],["tail","fox","#b9c4e8","#fff"],["eyes","sleepy","#3a3f6b","#9aa6d6"],["mouth","flat"],["hat","beanie","#f0a0b8","#fff"],["cheek","round"],["arms","long","#b9c4e8"],["legs","nub","#b9c4e8"]],["하암… 네 집은 네 마음대로 꾸며도 돼. 나는 낮잠이 좋아.","의자를 어디에 둘지 고민하다 잠들었어…","빨리 안 해도 돼. 마을은 어디 안 가."]),Xs("solsol","솔솔","숲 지킴이",-22,1.5,-1.4,[["body","egg","#c98f5c","#fff1dc",{p:2,s:.92,h:1.1}],["head","egg","#d9a26c",null,{s:.82}],["horns","antler"],["ears","elf","#d9a26c"],["eyes","spark","#3a2414","#a5d67a"],["mouth","wavy"],["nose","button","#5a3424"],["cheek","freckle","#fff1dc"],["cloth","cape","#5a9e5c","#ffd84d"],["arms","nub","#c98f5c"],["legs","long","#c98f5c"],["tail","puffy","#fff1dc"]],["저… 숲에는 꼭꼭 숨은 친구가 셋 있어요.","나무 뒤도 보고, 언덕 위도 보세요. 천천히요.","숲이랑 색이 비슷하면 잘 안 보여요. 색도 숨바꼭질을 해요."]),Xs("bangbang","방방","거리의 장난꾸러기",21,4,-.6,[["body","wide","#8fd65c","#e4ffc4",{s:1.05}],["eyes","round","#2f4a1f",null,{o:[.06,.34,0],s:1.5}],["mouth","tongue",null,null,{o:[0,.03,0],s:1.5}],["cheek","swirl"],["cheek","round","#ffb36b"],["arms","long","#8fd65c"],["legs","paw","#8fd65c","#ffd84d"],["ribbon","neck","#ff5f6d","#fff",{o:[0,-.1,0]}],["hat","party","#ff7fb0","#ffd84d",{s:.8}]],["가게 앞에 있는 애들, 사실 다 살아 있어! 눌러 봐!","간판이 왜 웃고 있게? 웃으면 들어가고 싶거든!","개굴! 네모난 개구리는 못 봤지? 네가 만들면 되겠다."]),Xs("pangpang","팡팡","축제 진행자",6,-22,.1,[["body","ball","#ffb547","#fff",{s:1.05}],["head","ball","#ffc56b",null,{s:.95}],["special","petals","#e8703a","#c9552a",{s:.98}],["ears","bear","#ffb547","#ffd9b3"],["eyes","star","#6b2a1a"],["mouth","open"],["nose","tri","#c9552a"],["tail","lizard","#ffb547","#e8703a",{s:.7}],["hat","top","#d9435a","#ffd84d"],["ribbon","neck","#d9435a","#ffd84d"],["arms","mitt","#ffb547"],["legs","boots","#ffb547","#d9435a"]],["축제는 일등을 뽑는 날이 아니야. 서로 다른 점을 찾는 날이지!","네 캐릭터를 소개할 준비가 되면 무대로 와!","팡! 팡! 꽃가루는 많을수록 좋지!"],{z:1.1}),Xs("kong","콩콩","궁금한 꼬마",-6.5,-4.5,-.7,[["body","ball","#a5dc7a",null,{s:.8}],["head","ball","#b8e88f",null,{s:.75}],["horns","sprout"],["eyes","spark","#2a4a1f","#ffd84d"],["mouth","oh"],["cheek","heart","#ff9bb0"],["acc","back","#ff9440","#ffd84d"],["arms","nub","#a5dc7a"],["legs","nub","#7fbf56"]],["왜 별은 뾰족하게 그려? 왜 하트는 두 쪽이야?","나도 크면 뿔이 날까? 날개는?","네가 만든 캐릭터 보고 싶어! 빨리빨리!"],{z:.72}),Xs("eun","은은","바닷가 시인",-3,47,2.8,[["body","cone","#5b7bd0","#a9c4ff",{p:7,s:1.05}],["head","ball","#e8eefc",null,{s:.86}],["hair","long","#c4d4f5","#ffd84d"],["eyes","closed","#33498f"],["mouth","smile"],["cheek","round","#ffb8c8"],["horns","feeler","#5b7bd0","#ffd84d"],["arms","long","#5b7bd0"],["acc","flower","#fff","#ffd84d"]],["파도는 매번 다른 모양으로 인사해.","이름을 지어 주면, 그때부터 특별해지지.","캐릭터 이야기는 짧아도 좋아. 진짜 네 생각이면."])];zi.forEach(i=>{i.ch.parts=i.ch.parts.filter(t=>t.t!=="swirl"||t.k!=="cheek")});var qs=(i,t,e,n,s,r,a,o={})=>({id:i,by:t,name:e,from:n,how:s,like:r,ch:{name:e,z:1,parts:iu(a),...o}}),da=[qs("w1","momo","달콩 우체통","우체통","빨간 네모 몸은 그대로 두고, 편지 구멍을 활짝 웃는 입으로 바꿨어요.","반가운 편지",[["body","can","#e8505b","#fff",{h:1.2}],["mouth","open",null,null,{s:1.7,o:[0,.05,0]}],["eyes","spark",null,"#ffb3a7",{o:[0,.17,0]}],["wings","bird","#fff","#ffe3a8"],["hat","cap","#e8505b","#b8323f"],["legs","boots","#4a4566","#4a4566"],["arms","mitt","#e8505b"]]),qs("w2","ttukttak","가위게 싹둑","가위와 꽃게","가위의 뾰족한 날을 꽃게의 집게로 생각했어요.","색종이",[["body","wide","#ff7f5c","#ffd9b3",{p:2,s:1.05}],["eyes","round",null,null,{o:[0,.24,0],s:1.4}],["mouth","cat"],["arms","star","#ff7f5c","#cfd6e6",{s:1.5}],["legs","bird","#e8603a"],["block","cone","#cfd6e6",null,{s:.3,o:[.36,.5,0],r:[0,0,-.4]}],["block","cone","#cfd6e6",null,{s:.3,o:[-.36,.5,0],r:[0,0,.4]}]]),qs("w3","nareun","베개곰 쿨쿨","베개","베개의 네모난 폭신함과 졸린 눈으로 편안한 느낌을 냈어요.","낮잠과 담요",[["body","box","#a9c4f0","#fff",{p:7,d:.8,s:1.1}],["ears","bear","#a9c4f0","#fff"],["eyes","closed"],["mouth","oh"],["nose","button","#6b7fb0"],["hat","beanie","#ffd84d","#fff"],["arms","nub","#a9c4f0"],["legs","nub","#a9c4f0"]]),qs("w4","solsol","나뭇잎배 사공","나뭇잎","잎맥을 줄무늬로 바꾸고, 물에 뜨는 가벼움을 작은 몸으로 나타냈어요.","잔잔한 연못",[["body","drop","#8fd07a","#5aa552",{p:4}],["ears","leaf"],["hat","acorn",null,null,{s:.8}],["eyes","dot"],["mouth","smile"],["arms","twig"],["legs","root","#8a6a44"],["tail","fish","#8fd07a","#5aa552"],["cheek","round"]]),qs("w5","bangbang","폴짝 용수철","용수철","늘었다 줄었다 하는 모양을 층층이 쌓은 고리로 만들었어요.","높이뛰기",[["body","ball","#ffd84d",null,{s:.75}],["block","donut","#ff7fb0",null,{s:.75,r:[1.57,0,0],o:[0,-.45,0]}],["block","donut","#5bb8f0",null,{s:.8,r:[1.57,0,0],o:[0,-.68,0]}],["block","donut","#7ccf6b",null,{s:.86,r:[1.57,0,0],o:[0,-.91,0]}],["eyes","swirl"],["mouth","grin"],["horns","feeler","#ff7fb0","#5bb8f0"],["arms","noodle","#ffd84d"]]),qs("w6","pangpang","꽃가루 폭죽이","폭죽","터지는 순간의 느낌을 별과 반짝 가루로 표현했어요.","깜짝 파티",[["body","cone","#ff6f91","#ffd84d",{p:4}],["special","shine","#ffd84d","#5bb8f0"],["hat","party","#5bb8f0","#ffd84d"],["eyes","star","#6b2a4a"],["mouth","open"],["arms","star","#ff6f91","#ffd84d"],["legs","sneaker","#ff6f91","#5bb8f0"],["cheek","star","#ffd84d"]]),qs("w7","kong","코끼리 물뿌리개","물뿌리개와 코끼리","길게 나온 물구멍이 코끼리 코랑 닮아서 합쳤어요.","목마른 꽃",[["body","ball","#9ab8d6",null,{s:1.05}],["ears","mouse","#9ab8d6","#ffc4d4",{s:1.2,o:[.12,-.1,0]}],["mouth","spout","#7fa3c7","#ffd84d",{s:1.7}],["special","handle","#7fa3c7",null,{s:1.3}],["eyes","spark"],["legs","nub","#7fa3c7"],["special","raindrop"],["cheek","round"]]),qs("w8","eun","달나라 조개","초승달과 조개","달의 휘어진 모양과 조개의 줄무늬를 이어 붙였어요.","파도 소리",[["body","wide","#ffe3a8","#ffb0c8",{p:4,d:.75}],["block","moon","#fff3b0",null,{s:.55,f:4,o:[0,.72,0]}],["eyes","closed"],["mouth","smile"],["cheek","round"],["wings","fairy","#fff","#c4d4f5"],["legs","nub","#ffc4d4"],["acc","beads","#fff","#ffc4d4"]])],Si={pot:{n:"꽃 화분",a:"v"},bench:{n:"긴 의자",a:"v"},lamp:{n:"가로등",a:"v"},fence:{n:"울타리",a:"v"},tulip:{n:"꽃밭",a:"v"},mushlamp:{n:"버섯 등불",a:"v",by:"q:hidden"},star:{n:"별 조각상",a:"v",by:"q:obs3"},windmill:{n:"바람개비",a:"v",by:"q:talk"},pinktree:{n:"벚꽃 나무",a:"v",by:"q:colors"},picnic:{n:"소풍 자리",a:"v",by:"q:acorns"},swing:{n:"그네 의자",a:"v",by:"q:village"},shell:{n:"조개 분수",a:"v",by:"q:shells"},topiary:{n:"동그란 나무",a:"v",by:"q:drops5"},house:{n:"작은 새집",a:"v",by:"q:bread"},bunting:{n:"알록달록 깃발",a:"f"},balloons:{n:"풍선 다발",a:"f"},lantern:{n:"축제 등불",a:"f"},arch:{n:"풍선 아치",a:"f",by:"q:first"},cannon:{n:"꽃가루 대포",a:"f",by:"q:entry"},drum:{n:"축제 북",a:"f",by:"q:story"},cake:{n:"축제 케이크",a:"f",by:"q:festival"},spot:{n:"무대 조명",a:"f",by:"q:deco"},bed:{n:"포근한 침대",a:"h"},table:{n:"둥근 탁자",a:"h"},chair:{n:"의자",a:"h"},rug:{n:"동그란 깔개",a:"h"},plant:{n:"잎 화분",a:"h"},stand:{n:"캐릭터 전시대",a:"h"},sofa:{n:"소파",a:"h",by:"q:talk"},shelf:{n:"책장",a:"h",by:"q:story"},toy:{n:"장난감 상자",a:"h",by:"q:bread"},starrug:{n:"별 깔개",a:"h",by:"q:hidden"},easel:{n:"그림 받침대",a:"h",by:"q:first"},tent:{n:"작은 천막",a:"h",by:"q:home"},fish:{n:"어항",a:"h",by:"q:shells"},floorlamp:{n:"둥근 조명",a:"h",by:"q:mission"}},su=[{id:"m1",n:"사과를 캐릭터로",t:"사과의 특징을 하나 골라 새 캐릭터로 바꿔요.",from:["apple"],hint:"꼭지는 머리핀이 될까요? 반질반질한 색은 어디에 쓸까요?"},{id:"m2",n:"우산 더하기 고양이",t:"우산과 고양이의 특징을 하나로 합쳐요.",from:["umbrella","cat"],hint:"우산 지붕이 모자가 될 수도, 꼬리 끝이 우산 손잡이가 될 수도 있어요."},{id:"m3",n:"하늘 지킴이",t:"구름을 관찰하고 하늘을 지키는 캐릭터를 만들어요.",from:["cloud"],hint:"지킴이라면 무엇이 필요할까요? 날개, 망토, 씩씩한 눈썹?"},{id:"m4",n:"달리기 대장",t:"신발을 관찰하고 달리기를 좋아하는 캐릭터를 만들어요.",from:["shoe"],hint:"빨라 보이려면 몸이 길쭉할까요, 납작할까요?"}],xm=["용감해요","수줍어요","장난꾸러기예요","다정해요","느긋해요","궁금한 게 많아요","씩씩해요","엉뚱해요"],Db=i=>i.chars.length,mm=i=>new Set(i).size,Bo=i=>Object.keys(i.obs),ru={ex:["탐험","#3fb8c9"],mk:["창작","#ff7a6b"],life:["생활","#5fbf6b"],fest:["축제","#9a7bea"]},ki=[{id:"momo",g:"ex",main:1,n:"안내원 모모와 이야기하기",m:1,p:i=>i.talk.momo?1:0,go:"npc:momo"},{id:"obs3",g:"ex",main:1,n:"마을에서 캐릭터 3개 관찰하기",m:3,p:i=>Bo(i).length,go:"obs"},{id:"first",g:"mk",main:1,n:"스튜디오에서 내 캐릭터 만들기",m:1,p:Db,go:"studio"},{id:"story",g:"mk",main:1,n:"캐릭터의 이름과 탄생 이야기 쓰기",m:1,p:i=>i.chars.some(t=>t.name&&t.story)?1:0,go:"studio"},{id:"place",g:"mk",main:1,n:"내 캐릭터를 마을에 데려오기",m:1,p:i=>i.live.length?1:0,go:"chars"},{id:"entry",g:"fest",main:1,n:"축제에 내 캐릭터 출품하기",m:1,p:i=>i.entry.length?1:0,go:"desk"},{id:"deco",g:"fest",main:1,n:"축제 광장에 장식 3개 놓기",m:3,p:i=>i.v.filter(t=>Math.hypot(t.x,t.z+38)<23).length,go:"fest"},{id:"festival",g:"fest",main:1,n:"캐릭터 축제 열기",m:1,p:i=>i.fest?1:0,go:"stage"},{id:"gallery",g:"fest",main:1,n:"다른 친구 작품 3개 감상하기",m:3,p:i=>Object.keys(i.cards).length,go:"gallery"},{id:"photo",g:"fest",main:1,n:"축제 포토존에서 기념사진 찍기",m:1,p:i=>i.shots?1:0,go:"photo"},{id:"album",g:"fest",main:1,n:"나의 창작 활동 앨범 펼쳐 보기",m:1,p:i=>i.seenAlbum&&i.fest?1:0,go:"album"},{id:"colors",g:"ex",n:"색이 서로 다른 친구 5명 관찰하기",m:5,p:i=>mm(Bo(i).map(t=>tn(t).hue)),go:"obs"},{id:"hidden",g:"ex",n:"숲에 숨은 친구 3명 찾기",m:3,p:i=>Bo(i).filter(t=>tn(t).hidden).length,go:"forest"},{id:"allkind",g:"ex",n:"일곱 갈래 친구를 모두 만나기",m:7,p:i=>mm(Bo(i).map(t=>tn(t).kind)),go:"obs"},{id:"allobs",g:"ex",n:"관찰 도감 모두 채우기",m:Mi.length,p:i=>Bo(i).length,go:"obs"},{id:"mission",g:"mk",n:"창작 미션 하나 해내기",m:1,p:i=>i.chars.some(t=>t.mis)?1:0,go:"studio"},{id:"mix",g:"mk",n:"두 친구의 특징을 합친 캐릭터 만들기",m:1,p:i=>i.chars.some(t=>t.from&&t.from.length>1&&t.used>1)?1:0,go:"studio"},{id:"face",g:"mk",n:"눈, 눈썹, 입, 볼로 나만의 표정 만들기",m:1,p:i=>i.chars.some(t=>["eyes","brows","mouth","cheek"].every(e=>t.parts.some(n=>n.k===e)))?1:0,go:"studio"},{id:"intro",g:"fest",n:"소개 카드의 칸을 모두 채우기",m:1,p:i=>i.chars.some(t=>t.name&&t.trait&&t.like&&t.power&&t.story)?1:0,go:"chars"},{id:"talk",g:"life",n:"마을 주민 5명과 이야기하기",m:5,p:i=>Object.keys(i.talk).length,go:"npc"},{id:"drops5",g:"life",n:"물감 방울 5개 줍기",m:5,p:i=>i.drops.length,go:"drop"},{id:"drops10",g:"life",n:"물감 방울 10개 줍기",m:10,p:i=>i.drops.length,go:"drop",after:"drops5"},{id:"acorns",g:"life",n:"솔솔에게 도토리 5개 가져다주기",m:1,p:i=>i.fav.solsol===2?1:0,go:"npc:solsol"},{id:"bread",g:"life",n:"방방의 빵을 나른에게 전하기",m:1,p:i=>i.fav.bangbang===2?1:0,go:"npc:bangbang"},{id:"shells",g:"life",n:"은은에게 조개 4개 가져다주기",m:1,p:i=>i.fav.eun===2?1:0,go:"npc:eun"},{id:"home",g:"life",n:"내 집에 가구 4개 놓기",m:4,p:i=>i.h.length,go:"home"},{id:"village",g:"life",n:"마을에 장식 5개 놓기",m:5,p:i=>i.v.length,go:"deco"}],_s=["#ff8f6b","#ffd1a8","#f7a8d8","#c8a2f0","#7f8ff0","#7fe0e0","#a8f0c0","#e6f28a","#f2b8a0","#b85c8a","#4f7fa8","#3f8f78","#d4a24a","#f0e0c8","#9aa0b8"],Vo=[[7,17],[-12,-10],[18,-9],[-26,14],[-38,10],[-47,-14],[-32,-38],[14,-46],[-15,-52],[26,19],[40,14],[55,9],[32,41],[-26,44],[4,54]],ym=["#ff5f6d","#ff9440","#ffd23f","#8fd65c","#3fb37f","#4fc3e8","#4a7fe0","#8b6be0","#ff8fc0","#ffc4c9","#ffe3b8","#fff6d6","#c8f0d8","#bfe6ff","#dccfff","#ffffff","#c9cbd8","#8a8798","#8a5a3c","#d9a26c","#ffd9b3","#7a4a2f","#4a3f6b","#2f2850"];var _e=(i,t=document)=>t.querySelector(i),ua=(i,t=document)=>[...t.querySelectorAll(i)];function P(i,t,e,n){let s=document.createElement(i);return t&&(s.className=t),e!=null&&(s.innerHTML=e),n&&(s.onclick=n),s}var ve=i=>String(i??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ln=(i,t,e)=>{let n=String(i).trim().slice(-1).charCodeAt(0);return n>=44032&&n<=55203?i+((n-44032)%28?t:e):i+(/[013678]$/.test(i)?t:e)},Nb={back:"M15 5l-7 7 7 7",close:"M6 6l12 12M18 6L6 18",menu:"M5 7h14M5 12h14M5 17h14",book:"M12 6.5C9.5 4.6 6.5 4.5 4 5v13c2.5-.5 5.5-.3 8 1.5 2.5-1.8 5.5-2 8-1.500V5c-2.5-.5-5.5-.4-8 1.500zM12 6.500v13",bag:"M6 9h12l1 11H5zM9 9V7a3 3 0 0 1 6 0v2M9.5 13h5",star:"M12 3.500l2.6 5.4 5.9.8-4.3 4.1 1.1 5.900L12 16.800l-5.3 2.9 1.1-5.900L3.5 9.700l5.9-.8z",face:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8.5 10v.5M15.5 10v.5M8 14.500c1.2 1.5 2.5 2 4 2s2.8-.5 4-2",map:"M9 4L4 6v14l5-2 6 2 5-2V4l-5 2zM9 4v14M15 6v14",photo:"M4 8h3.500L9 5.500h6L16.5 8H20v11H4zM12 16.500a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.600z",gear:"M5 8h7M16 8h3M5 16h3M12 16h7M14 10.200a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.400zM10 18.200a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.400z",deco:"M12 4v16M4 12h16M6.5 6.500l11 11M17.5 6.500l-11 11",home:"M4 11l8-7 8 7M6.5 9.500V20h11V9.500M10 20v-5h4v5",undo:"M9 6L4.5 10.5 9 15M5 10.500h9a5 5 0 0 1 0 10h-3",redo:"M15 6l4.5 4.500L15 15M19 10.500h-9a5 5 0 0 0 0 10h3",trash:"M5 7h14M9.5 7V4.500h5V7M7 7l.8 13h8.400L17 7M10.3 11v5M13.7 11v5",copy:"M9 9h10v11H9zM5 15V4h10",check:"M5 12.500l4.5 4.500L19 7",up:"M12 19V6M6.5 11L12 5.5 17.5 11",down:"M12 5v13M6.5 13l5.5 5.5 5.5-5.5",left:"M19 12H6M11 6.500L5.5 12l5.5 5.5",right:"M5 12h13M13 6.500l5.5 5.5-5.5 5.5",rotl:"M5 5v5h5M5.5 9.500A7.5 7.5 0 1 1 4.5 14",rotr:"M19 5v5h-5M18.5 9.500A7.5 7.5 0 1 0 19.5 14",plus:"M12 5v14M5 12h14",minus:"M5 12h14",jump:"M12 20V9M7 13l5-5 5 5M7 5h10",lock:"M7 11h10v9H7zM9 11V8a3 3 0 0 1 6 0v3",pen:"M5 19l1-4L16.5 4.500l3 3L9 18z",down2:"M12 4v11M7 10.500l5 5 5-5M5 20h14",folder:"M4 7h6l2 2.500h8V19H4z",talk:"M4 5h16v11h-8l-4.5 4V16H4z",eye:"M3 12c2.5-4.5 5.5-6.5 9-6.500s6.5 2 9 6.500c-2.5 4.5-5.5 6.5-9 6.500S5.5 16.5 3 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",door:"M7 20V4h10v16M4.5 20h15M13.7 12v.6",hand:"M8 12V6.500a1.5 1.5 0 0 1 3 0V11M11 10.500v-6a1.5 1.5 0 0 1 3 0V11M14 11V6.500a1.5 1.5 0 0 1 3 0V14c0 4-2 6.5-5.5 6.5-3 0-4.5-1.5-6-4.500L4 13c1-1.2 2.5-.8 4 1.5",sun:"M12 16.500a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 3v1.500M12 19.500V21M3 12h1.500M19.5 12H21M5.6 5.600l1.1 1.100M17.3 17.300l1.1 1.100M18.4 5.600l-1.1 1.100M6.7 17.300l-1.1 1.1",album:"M5 4h14v16H5zM8.5 4v16M11.5 9h4.500v4h-4.500z",who:"M12 11.500a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.600zM4.5 20.500c.6-4.5 3.5-6.5 7.5-6.500s6.9 2 7.5 6.5"},be=(i,t=26)=>`<svg class="ic" viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Nb[i]}"/></svg>`,Vi=null,Go=null,pa={on:!0};try{pa.on=localStorage.getItem("cv.snd")!=="0"}catch{}function ma(){if(!Vi){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{Vi=new i,Go=Vi.createGain(),Go.gain.value=.5,Go.connect(Vi.destination)}catch{return null}}return Vi.state==="suspended"&&Vi.resume().catch(()=>{}),Vi}function Ln(i,t,e,{ty:n="sine",v:s=.2,to:r,at:a=.008}={}){let o=Vi,l=o.createOscillator(),c=o.createGain(),f=o.currentTime+t;l.type=n,l.frequency.setValueAtTime(i,f),r&&l.frequency.exponentialRampToValueAtTime(r,f+e),c.gain.setValueAtTime(0,f),c.gain.linearRampToValueAtTime(s,f+a),c.gain.exponentialRampToValueAtTime(8e-4,f+e),l.connect(c).connect(Go),l.start(f),l.stop(f+e+.02)}function Sr(i,t,e,n,s=1){let r=Vi,a=r.createBuffer(1,r.sampleRate*t,r.sampleRate),o=a.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=(Math.random()*2-1)*Math.pow(1-h/o.length,2);let l=r.createBufferSource(),c=r.createGain(),f=r.createBiquadFilter();l.buffer=a,f.type="bandpass",f.frequency.value=n,f.Q.value=s,c.gain.value=e,l.connect(f).connect(c).connect(Go),l.start(r.currentTime+i)}var _m={tap:()=>{Ln(620,0,.09,{ty:"triangle",v:.16,to:880})},pick:()=>{Ln(520,0,.1,{ty:"triangle",v:.16,to:700}),Ln(780,.05,.12,{v:.1})},pop:()=>{Ln(300,0,.13,{v:.26,to:760})},off:()=>{Ln(520,0,.13,{ty:"triangle",v:.14,to:260})},find:()=>[659,784,988,1319].forEach((i,t)=>Ln(i,t*.08,.34,{ty:"triangle",v:.17})),item:()=>[784,1175].forEach((i,t)=>Ln(i,t*.09,.3,{v:.2})),drop:()=>{Ln(900,0,.12,{v:.2,to:1500}),Ln(1500,.08,.25,{v:.12})},done:()=>{[523,659,784,1047,1319].forEach((i,t)=>Ln(i,t*.1,.5,{ty:"triangle",v:.17})),[523,659,784].forEach(i=>Ln(i,.52,.9,{v:.1}))},make:()=>{[392,523,659,784].forEach((i,t)=>Ln(i,t*.07,.2,{ty:"triangle",v:.16})),Sr(.3,.3,.08,5e3)},jump:()=>Ln(280,0,.2,{v:.16,to:620}),step:()=>Sr(0,.06,.05,700,1.4),shot:()=>{Sr(0,.05,.4,3e3),Sr(.1,.09,.3,1800)},boom:()=>{Sr(0,.5,.4,260,.8),Ln(130,0,.35,{v:.25,to:50}),Sr(.12,.6,.12,4200)},whee:()=>Ln(500,0,.5,{v:.06,to:1700}),clap:()=>{for(let i=0;i<16;i++)Sr(i*.055+Math.random()*.03,.07,.16,1500+Math.random()*900,1.2)},blip:i=>Ln(i,0,.055,{ty:"triangle",v:.07,to:i*1.12}),start:()=>{[392,523,659,784,1047].forEach((i,t)=>{Ln(i,t*.12,.4,{ty:"sawtooth",v:.06}),Ln(i/2,t*.12,.4,{ty:"triangle",v:.12})}),_m.clap()}},at=(i,t)=>{if(pa.on&&!(!ma()||Vi.state!=="running"&&Vi.state!=="suspended"))try{_m[i](t)}catch{}},Of=null,au=!1,vm="character-village:";async function bm(){try{Of=await new Promise((i,t)=>{let e=indexedDB.open("character-village",1);e.onupgradeneeded=()=>e.result.createObjectStore("kv"),e.onsuccess=()=>i(e.result),e.onerror=e.onblocked=()=>t(e.error),setTimeout(()=>t(new Error("시간 초과")),3e3)})}catch{au=!0}}var Mm=(i,t)=>new Promise((e,n)=>{let s=Of.transaction("kv",i),r=t(s.objectStore("kv"));s.oncomplete=()=>e(r&&r.result),s.onerror=s.onabort=()=>n(s.error)});async function $s(i,t){if(au||!Of)try{return localStorage.setItem(vm+i,JSON.stringify(t)),!0}catch{return!1}try{return await Mm("readwrite",e=>e.put(t,i)),!0}catch{return!1}}async function ga(i){if(au||!Of)try{return JSON.parse(localStorage.getItem(vm+i))||void 0}catch{return}try{return await Mm("readonly",t=>t.get(i))}catch{return}}function Ho(i,t){let e=document.createElement("a");e.download=i,e.href=typeof t=="string"?t:URL.createObjectURL(t),document.body.append(e),e.click(),e.remove(),typeof t!="string"&&setTimeout(()=>URL.revokeObjectURL(e.href),4e3)}var y={S:null,slot:0,mode:"title",space:"village",cr:[],inter:[],labels:[],t:0,q:2,panel:null,busy:0},Tm=()=>({nick:"",avatar:null,obs:{},chars:[],live:[],talk:{},drops:[],pick:[],bagq:{},fav:{},entry:[],cards:{},fest:0,shots:0,seenAlbum:0,q:{},track:"",v:[],h:[],pos:null,time:9,friends:[],nid:1,tut:0,hist:[],look:{}}),rs=i=>!i||(i.startsWith("q:")?!!y.S.q[i.slice(2)]:!!y.S.obs[i]),Js=i=>i.startsWith("q:")?`「${ki.find(t=>t.id===i.slice(2)).n}」 할 일을 마치면 받아요`:`${tn(i).n} 친구를 관찰하면 얻어요`,se,Kn,Fn,wn,Tn={},He,Ti,en,va=0,Ft={get ren(){return se},get scene(){return Kn},get cam(){return Fn},get fx(){return Ti},get sky(){return He},get player(){return en},get vil(){return wn},rooms:Tn};async function Am(i){let t=_e("#cv");se=new vf({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"}),se.toneMapping=uo,se.shadowMap.enabled=!0,se.shadowMap.type=dr,se.info.autoReset=!1,Kn=new or,Fn=new Dn(52,1,.15,420);let e=()=>new Promise(r=>setTimeout(r,0));[...Mi,...zi].forEach(r=>Oo.push([r.x,r.z])),Vo.forEach(r=>Oo.push(r)),Hf.forEach(r=>Oo.push(r)),i(.08,"땅을 다지는 중"),await e(),wn=um(),Kn.add(wn.g),i(.45,"방을 꾸미는 중"),await e();for(let r of["studio","home"])Tn[r]=pm(r),Tn[r].g.visible=!1,Kn.add(Tn[r].g);He=new Nf(Kn,y.q>1),Ti=new Uf,Kn.add(Ti.o),await e();let n=0,s=Mi.length+zi.length+da.length;for(let[r,a]of[[Mi,"obs"],[zi,"npc"],[da,"work"]])for(let o of r){rn(.62);let l=ys(o.ch);rn(1);let c={ty:a,d:o,c:l,x:o.x,z:o.z,y:0,ry:0,st:"idle",home:[o.x,o.z],t:Math.random()*5,sp:"village"};if(a==="work"){let f=nu[da.indexOf(o)];c.x=f.x,c.z=f.z,c.y=.62,c.ry=f.ry,c.fix=1,l.o.position.set(f.x,.62,f.z)}else c.y=Ub(o.x,o.z)+(o.float||0),c.ry=o.ry!==void 0?o.ry:Math.atan2(Sm(o)[0],Sm(o)[1]);c.ry0=c.ry,wn.g.add(l.o),y.cr.push(c),n++%4||(i(.5+.48*n/s,"친구들을 깨우는 중"),await e())}fu(),addEventListener("resize",fu),zb(t),Bb(),i(1,"다 됐어요")}var Sm=i=>i.x>18&&Math.abs(i.z)<9&&i.x<56?[0,-i.z]:[-i.x*.6,(i.z>20?-1:1)*2-i.z*.2],Hf=[[-36,8],[-43,-8],[-47,1],[-30,-14],[-53,-9],[-28,8.5],[-39,-27.5]],du=[[-10,52],[-4,53.5],[6.5,52.5],[12,53.5],[17,50.5],[-16,49.5]],Ub=(i,t)=>Ae(i,t),Wf=()=>y.space==="village"?wn.S:Tn[y.space].S;function fu(){let i=innerWidth,t=innerHeight,e=Math.min(devicePixelRatio||1,y.q>1?1.75:y.q>0?1.15:.8);se.setPixelRatio(e),se.setSize(i,t),Fn.aspect=i/t,Fn.fov=i<t?62:50,Fn.updateProjectionMatrix(),Ti.px.value=t*e*1.05}function Xo(i){y.q=i,se.shadowMap.enabled=i>0,He.sun.castShadow=i>0,Kn.traverse(t=>{t.material&&(t.material.needsUpdate=!0)}),fu()}function Re(i){if(y.S){if(i){va=0;let t=en;return t&&y.space==="village"&&y.mode==="play"&&(y.S.pos=[+t.x.toFixed(2),+t.z.toFixed(2),+t.ry.toFixed(2)]),y.S.time=He.h%24,$s("s"+y.slot,JSON.parse(JSON.stringify(y.S))).then(e=>{e||y.warn&&y.warn()})}va=va||.35}}var Xf=()=>({name:"",z:1,parts:[fn("body","egg","#ff8f6b","#fff",{s:.8}),fn("head","ball","#ffdcb8",null,{s:1.08}),fn("hair","bob","#6b4632","#ff7a8a"),fn("eyes","spark","#4a2f24","#c98a5a"),fn("mouth","smile"),fn("cheek","round","#ffa99a"),fn("arms","long","#ffdcb8",null,{s:.9}),fn("legs","sneaker","#5b7bd0","#ff7a6b",{s:1.05}),fn("cloth","tee","#ff8f6b","#fff")]});function qo(i){let t=en;rn(.85);let e=ys(i,{scale:.66});return rn(1),t?(t.c.free(),t.c=e):en={x:bi.plaza.x,z:bi.plaza.z,y:0,vy:0,ry:ni,c:e,st:"idle",ground:!0,yaw:0,pitch:.34,dist:7.5,look:ue(),emo:null},Kn.add(e.o),en.c=e,en}var ni=Math.PI;function Em(i){return(i.sp==="village"?wn.g:Tn[i.sp].g).add(i.c.o),y.cr.push(i),i}function Fb(i){y.cr=y.cr.filter(t=>i(t)?(t.c.free(),t.col&&(t.sp==="village"?wn.S:Tn[t.sp].S).drop(t.col),!1):!0)}function Wn(){Fb(n=>n.mine);let i=y.S,t=(n,s)=>{rn(.72);let r=ys(n);rn(1);let a=Object.assign({ty:"mine",mine:1,d:n,c:r,t:Math.random()*4,st:"idle",ry:0,y:0,sp:"village"},s);return a.ry0=a.ry,a.home=[a.x,a.z],r.o.position.set(a.x,a.y,a.z),Em(a)},e=n=>i.chars.find(s=>s.id===n);i.live=i.live.filter(n=>e(n.id)),i.entry=i.entry.filter(e),i.live.forEach(n=>t(e(n.id),{x:n.x,z:n.z,y:Ae(n.x,n.z),live:1})),i.entry.forEach((n,s)=>t(e(n),{x:Ff[s].x,z:Ff[s].z,y:.63,fix:1,show:1,ry:0})),i.h.forEach(n=>{n.id==="stand"&&n.ch&&e(n.ch)&&t(e(n.ch),{x:n.x,z:n.z,y:.5,ry:n.r,fix:1,sp:"home",stand:n})}),(y.friends||[]).slice(0,3).forEach((n,s)=>t(n,{ty:"friend",x:ha[s].x,z:ha[s].z,y:.45,fix:1,ry:Math.atan2(-ha[s].x,-12-ha[s].z)*0+.4}))}y.addTmp=(i,t,e,n,s)=>{rn(.85);let r=ys(i);rn(1);let a={ty:"mine",d:i,c:r,x:t,y:e,z:n,ry:s,ry0:s,st:"idle",fix:1,sp:y.space,t:0,home:[t,n],ctl:()=>{}};return r.o.position.set(t,e,n),Em(a)};y.warpTo=i=>Zf(i);var Ma=[];function qf(){Ma.splice(0).forEach(i=>{i.o.removeFromParent(),i.cols.forEach(t=>i.S.drop(t))});for(let[i,t]of[["v","village"],["h","home"]])y.S[i].forEach(e=>uu(e,t))}function uu(i,t){if(!Si[i.id])return;rn(.8);let e=eu(i.id);rn(1);let n=t==="village"?wn.S:Tn[t].S,s={it:i,o:e,S:n,sp:t,cols:[]};return(t==="village"?wn.g:Tn[t].g).add(e),Ma.push(s),vs(s),s}function vs(i){let t=i.it,e=t.s||1,n=i.sp==="village"?Ae(t.x,t.z)-.02:0;i.o.position.set(t.x,n+Math.max(0,i.lift||0),t.z),i.o.rotation.y=t.r||0,i.o.scale.setScalar(e),i.cols.forEach(o=>i.S.drop(o)),i.cols=[];let s=fa[t.id]*e;if(/rug|picnic/.test(t.id))return;let r=Math.cos(t.r||0),a=Math.sin(t.r||0);if(/bunting|arch/.test(t.id))for(let o of[-1,1])i.cols.push(i.S.circle(t.x+o*r*s*.98,t.z-o*a*s*.98,.2));else if(/bench|fence|sofa|bed|shelf|swing/.test(t.id)){let o={bench:1.9,fence:2,sofa:2.2,bed:1.7,shelf:1.5,swing:1.9}[t.id]*e,l={bench:.7,fence:.2,sofa:1,bed:2.5,shelf:.55,swing:.6}[t.id]*e,c={bench:.5,fence:.8,sofa:.55,bed:.7,shelf:9,swing:.66}[t.id]*e;i.cols.push(i.S.box(t.x,t.z,o,l,t.r||0,n+c,/bench|sofa|swing/.test(t.id)?"seat":0))}else i.cols.push(i.S.circle(t.x,t.z,s*.85,n+({tulip:.1,pot:.55,chair:.5,stand:.5,table:.75,cake:.6,drum:1.1,shell:.35}[t.id]||9)*e,t.id==="chair"?"seat":0))}var $f=()=>Ma;function Cm(i){let t=y.S[i.sp==="village"?"v":"h"];t.splice(t.indexOf(i.it),1),i.o.removeFromParent(),i.cols.forEach(e=>i.S.drop(e)),Ma.splice(Ma.indexOf(i),1)}var ba=[];function Sa(){ba.splice(0).forEach(n=>n.o.removeFromParent());let i=y.S,t=new hn,e=(n,s,r,a,o,l)=>{if(i.pick.includes(n+s))return;let c=new hn;l(c);let f=c.mesh();wn.g.add(f),ba.push({ty:n,i:s,x:r,z:a,c:o,o:f,y:Ae(r,a)})};rn(.7),Vo.forEach(([n,s],r)=>e("d",r,n,s,_s[r],a=>{a.glow(ns("body","drop")[0][0],_s[r],0,0,0,0,0,0,.42),a.add(ns("body","ball")[0][0],"#ffffff",-.07,-.02,.14,0,0,0,.09,.12,.06)})),i.fav.solsol===1&&Hf.forEach(([n,s],r)=>e("a",r,n,s,"#c98848",a=>{a.add(ns("body","drop")[0][0],"#d9974f",0,-.05,0,ni,0,0,.34,.3,.34);for(let[o,l,c]of ns("hat","acorn"))a.a.push([o,V(0,.02,0,0,0,0,.36).multiply(l),c===1?"#7a5030":"#9a6636"])})),i.fav.eun===1&&du.forEach(([n,s],r)=>e("s",r,n,s,"#ffb0c8",a=>{a.add(ns("body","heart")[0][0],["#ffa9c4","#fff0e6"],0,0,0,-.5,0,ni,.42,.42,.3)})),rn(1)}function Ob(i){if(y.space!=="village")return;let t=en;for(let e=ba.length;e--;){let n=ba[e],s=Math.hypot(n.x-t.x,n.z-t.z);n.o.visible=s<42,n.o.visible&&(n.o.position.set(n.x,n.y+.62+Math.sin(y.t*2.2+n.i)*.1,n.z),n.o.rotation.y=y.t*1.3,s<1.15&&Math.abs(t.y-n.y)<2&&y.mode==="play"&&(ba.splice(e,1),n.o.removeFromParent(),Ti.burst(n.x,n.y+.7,n.z,18,{cs:[n.c,"#fff"],shape:0,v:2.4}),y.S.pick.push(n.ty+n.i),y.onPick(n)))}}var Yf=i=>ba.filter(t=>t.ty===i),$o=[];function Bb(){let i=(e,n,s,r,a,o,l={})=>$o.push({x:e,z:n,r:s,label:r,icon:a,fn:o,sp:"village",y:1.6,...l});i(-4.6,7.8,2.3,"안내 게시판 보기","book",()=>y.go("guide"),{y:3}),i(7,6.6,2.3,"할 일 게시판 보기","star",()=>y.go("quests"),{y:3}),i(24,28.3,2.5,"스튜디오로 들어가기","door",()=>ya("studio"),{y:3.3,name:"디자인 스튜디오"}),i(-23,31,2.5,"집으로 들어가기","door",()=>ya("home"),{y:3.3,name:"나만의 집"}),i(9,-23.2,2.4,"축제 출품하기","pen",()=>y.go("entry"),{y:3.1,name:"출품 접수대"}),i(wm.x,wm.z,2.7,"기념사진 찍기","photo",()=>y.go("photo"),{y:3.2,name:"포토존"}),i(0,-42.4,2.3,"축제 열기","star",()=>y.go("festival"),{y:2.6,name:"축제 무대"});let t=(e,n,s,r,a,o,l,c)=>i(n,s,r,a,o,l,{sp:e,y:c});t("studio",0,-.3,2,"캐릭터 만들기","pen",()=>y.go("studio"),1.5),t("studio",-5.3,.2,1.9,"창작 미션 보기","star",()=>y.go("missions"),2.9),t("studio",-3.4,-3.5,1.5,"내 모습 바꾸기","who",()=>y.go("avatar"),2.9),t("studio",4.2,0,1.7,"내 캐릭터 보기","face",()=>y.go("chars"),2.9),t("studio",0,5,1.3,"밖으로 나가기","door",()=>ya("village"),1.2),t("home",0,4.5,1.3,"밖으로 나가기","door",()=>ya("village"),1.2)}var wm={x:15.9,z:-21.2};function ya(i){y.fade(()=>{let t=y.space;y.space=i,wn.g.visible=i==="village";for(let n in Tn)Tn[n].g.visible=n===i;let e=en;if(i==="village"){let n=t==="studio"?[24,27.3]:[-23,29.7];e.x=n[0],e.z=n[1],e.ry=ni,e.yaw=0,e.yaw=ni,e.dist=7.5,e.pitch=.34}else e.x=0,e.z=Tn[i].D/2-1.8,e.ry=ni,e.yaw=0,e.dist=7,e.pitch=.5;e.y=Wf().floor(e.x,e.z,3),e.vy=0,e.look.set(e.x,e.y+1.2,e.z),at("pop"),y.entered&&y.entered(i)})}function Zf(i){let t=bi[i];y.fade(()=>{let e=()=>{let n=en;n.x=t.x,n.z=t.z,n.ry=t.ry,n.yaw=t.ry+ni,n.y=Ae(n.x,n.z)+.05,n.vy=0,n.look.set(n.x,n.y+1.2,n.z)};y.space="village",wn.g.visible=!0;for(let n in Tn)Tn[n].g.visible=!1;e(),at("pop")})}function Rm(){let i=en,t=[];if(!i||y.mode!=="play")return null;let e=(s,r)=>t.push([s,r]);for(let s of $o)if(s.sp===y.space){let r=Math.hypot(s.x-i.x,s.z-i.z);r<s.r&&e(r+.4,s)}for(let s of y.cr){if(s.sp!==y.space||s.hide)continue;let r=Math.hypot(s.x-i.x,s.z-i.z)-s.c.rad*.4,a=s.fix?2.9:2.3;r<a&&Math.abs(s.y-i.y)<2.2&&e(r-(s.ty==="obs"&&!y.S.obs[s.d.id]?1.2:0),y.crAct(s))}if(y.space==="home"){for(let s of Ma)if(s.sp==="home"&&s.it.id==="stand"&&!s.it.ch){let r=Math.hypot(s.it.x-i.x,s.it.z-i.z);r<1.9&&e(r,{x:s.it.x,z:s.it.z,y:1.3,label:"캐릭터 올리기",icon:"face",fn:()=>y.go("stand",s)})}}let n=Wf().c.find(s=>s.tag==="seat"&&Math.hypot(s.x-i.x,s.z-i.z)<1.7);return n&&!t.length&&e(1.6,{x:n.x,z:n.z,y:n.top+.5,label:i.sit?"일어나기":"앉기",icon:"hand",fn:()=>{i.sit?(i.sit=null,i.y=n.top):(i.sit=n,i.x=n.x,i.z=n.z,i.y=n.top,n.w!==void 0&&Math.abs(n.top-Ae(n.x,n.z)-.72)>.05&&(i.ry=Math.atan2(n.s,n.c)),at("pop"))}}),t.sort((s,r)=>s[0]-r[0]),t[0]&&t[0][1]}var pe={x:0,y:0,run:!1,jump:!1,key:{},stick:null,look:null,pinch:0,touch:matchMedia("(pointer:coarse)").matches};function zb(i){let t=_e("#joy"),e=_e("#joy i"),n=new Map,s=()=>y.mode!=="play"&&y.mode!=="deco"&&y.mode!=="shot",r=f=>{if(f.pointerType==="touch"&&!pe.touch&&(pe.touch=!0,document.body.classList.add("touch")),y.view&&y.view.down){y.view.down(f),i.setPointerCapture(f.pointerId);return}if(s())return;document.activeElement&&document.activeElement.blur&&document.activeElement.blur();try{i.setPointerCapture(f.pointerId)}catch{}let h={x:f.clientX,y:f.clientY,x0:f.clientX,y0:f.clientY,m:0};if(n.set(f.pointerId,h),y.mode==="deco"&&y.deco.down(f,h)){h.k="deco";return}if(f.pointerType==="touch"&&y.mode!=="shot"&&f.clientX<innerWidth*.46&&f.clientY>innerHeight*.35&&!pe.stick){h.k="joy",pe.stick=h;let d=Math.min(118,innerWidth*.3);t.style.left=Math.max(12,Math.min(f.clientX-d/2,innerWidth*.4))+"px",t.style.top=Math.min(f.clientY-d/2,innerHeight-d-8)+"px",t.style.bottom="auto",t.classList.add("on")}else h.k="look"},a=f=>{if(y.view&&y.view.move){y.view.move(f);return}let h=n.get(f.pointerId);if(!h)return;let d=f.clientX-h.x,m=f.clientY-h.y;if(h.x=f.clientX,h.y=f.clientY,h.m+=Math.abs(d)+Math.abs(m),h.k==="deco"){y.deco.move(f,h);return}if(h.k==="joy"){let x=h.x-h.x0,g=h.y-h.y0,u=Math.hypot(x,g),v=46;u>v&&(x*=v/u,g*=v/u),e.style.transform=`translate(${x}px,${g}px)`,pe.x=x/v,pe.y=g/v,pe.jr=u>v*1.25;return}let p=[...n.values()].filter(x=>x.k==="look");if(p.length>1){let x=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);pe.pinch&&(en.dist=dn(en.dist*(pe.pinch/x),3,13)),pe.pinch=x;return}en.yaw-=d*(f.pointerType==="touch"?.0065:.0048),en.pitch=dn(en.pitch+m*.0042,-.12,1.25),en.held=1.5},o=f=>{if(y.view&&y.view.up){y.view.up(f);return}let h=n.get(f.pointerId);n.delete(f.pointerId),pe.pinch=0,h&&(h.k==="deco"?y.deco.up(f,h):h.k==="joy"?(pe.stick=null,pe.x=pe.y=0,pe.jr=!1,e.style.transform="",t.classList.remove("on"),t.style.cssText=""):y.mode==="deco"&&h.m<9&&y.deco.tap(f))};i.addEventListener("pointerdown",r),i.addEventListener("pointermove",a),i.addEventListener("pointerup",o),i.addEventListener("pointercancel",o),i.addEventListener("contextmenu",f=>f.preventDefault()),i.addEventListener("wheel",f=>{if(f.preventDefault(),y.view&&y.view.wheel){y.view.wheel(f);return}en&&(en.dist=dn(en.dist*(1+Math.sign(f.deltaY)*.09),3,13))},{passive:!1});let l=f=>/INPUT|TEXTAREA|SELECT/.test(f.target.tagName||"");addEventListener("keydown",f=>{if(l(f)){f.key==="Escape"&&f.target.blur();return}let h=f.code;if(h==="Escape"){f.preventDefault(),y.esc();return}f.ctrlKey||f.metaKey||f.altKey||(h==="Space"&&(y.mode==="play"||y.mode==="deco")&&(f.preventDefault(),f.repeat||(pe.jump=!0)),h==="KeyE"&&!f.repeat?y.mode==="play"?y.act():y.mode==="talk"&&y.nextTalk():h==="Enter"&&y.mode==="talk"&&document.activeElement===document.body&&y.nextTalk(),pe.key[h]=1)}),addEventListener("keyup",f=>{pe.key[f.code]=0});let c=()=>{pe.key={},pe.x=pe.y=0,pe.stick=null,n.clear()};addEventListener("blur",c),y.inputOff=c}var dn=(i,t,e)=>Math.max(t,Math.min(e,i)),_a=(i,t,e)=>{let n=(t-i)%(2*ni);return n>ni&&(n-=2*ni),n<-ni&&(n+=2*ni),i+n*e};function kb(i){let t=en,e=Wf(),n=pe.key,s=pe.x,r=pe.y;y.mode==="play"||y.mode==="deco"?(s+=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),r+=(n.KeyS||n.ArrowDown?1:0)-(n.KeyW||n.ArrowUp?1:0)):s=r=0;let a=Math.hypot(s,r);a>1&&(s/=a,r/=a,a=1);let o=a>.12;if(o&&t.sit&&(t.y=Math.max(t.y,t.sit.top),t.sit=null),o&&(t.emo=null),t.sit){pe.jump=!1,t.st="sit";return}let l=(n.ShiftLeft||n.ShiftRight||pe.jr||pe.run)&&a>.6,c=(l?8.2:4.7)*a;if(o){let p=Math.atan2(s,r)+t.yaw;t.ry=_a(t.ry,p,Math.min(1,i*12)),t.vx=Math.sin(p)*c,t.vz=Math.cos(p)*c,!t.held&&pe.touch&&(t.yaw=_a(t.yaw,t.yaw-s*.9,i*1.1))}else{let p=Math.pow(1e-6,i);t.vx=(t.vx||0)*p,t.vz=(t.vz||0)*p,Math.hypot(t.vx,t.vz)<.08&&(t.vx=t.vz=0)}t.held=Math.max(0,(t.held||0)-i)||0,pe.jump&&t.ground&&(t.vy=7.4,t.ground=!1,t.emo=null,at("jump"),Ti.burst(t.x,t.y+.1,t.z,6,{cs:["#fff"],shape:0,v:1.2,s:.16,life:.5,g:-1})),pe.jump=!1;let f=t.x,h=t.z;t.x+=t.vx*i,t.z+=t.vz*i,e.push(t,.34,t.y);for(let p of y.cr)if(p.sp===y.space&&!p.fix&&!p.hide&&Math.abs(p.y-t.y)<1.5){let x=t.x-p.x,g=t.z-p.z,u=Math.hypot(x,g),v=.3+Math.min(.62,p.c.rad*.6);u<v&&u>.001&&(t.x=p.x+x/u*v,t.z=p.z+g/u*v)}if(y.space==="village"){let p=Hs(t.x,t.z);if(p>Uo&&!(Math.abs(t.x-2)<1.3&&t.z>50&&t.z<60)){let x=Uo/p;t.x*=x,t.z*=x,e.push(t,.34,t.y)}Math.abs(t.x-2)<1.5&&t.z>59.7&&(t.z=59.7)}else t.x=dn(t.x,-6.9,6.9),t.z=dn(t.z,-5.5,5.2);let d=e.floor(t.x,t.z,t.y);t.ground&&t.y-d<.5&&t.vy<=0?t.y+=(d-t.y)*Math.min(1,i*18):(t.vy-=19*i,t.y+=t.vy*i,t.ground=!1,t.y<=d&&(t.y=d,t.vy=0,t.ground=!0,at("step")));let m=Math.hypot(t.x-f,t.z-h)/Math.max(i,.001);t.st=t.ground?m>.5&&o?l?"run":"walk":t.emo||"idle":"air",t.stp=(t.stp||0)+m*i,t.stp>1.5&&t.ground&&(t.stp=0,at("step"),l&&Ti.one(t.x,t.y+.1,t.z,0,.6,0,"#fff6e0",.3,.5,0,0))}var Zs=ue(),wi=ue();function Vb(i){let t=en,e=y.space!=="village",n=t.dist,s=1.25+(t.c.h>2?.3:0);t.look.lerp(Zs.set(t.x,t.y+s,t.z),Math.min(1,i*10));let r=t.pitch,a=n;if(wi.set(t.look.x+Math.sin(t.yaw)*Math.cos(r)*a,t.look.y+Math.sin(r)*a+.3,t.look.z+Math.cos(t.yaw)*Math.cos(r)*a),e){let o=Tn[y.space];wi.x=dn(wi.x,-o.W/2+.5,o.W/2-.5),wi.z=dn(wi.z,-o.D/2+.5,o.D/2+4),wi.y=dn(wi.y,.6,6)}else wi.y=Math.max(wi.y,Ae(wi.x,wi.z)+.45,-.2);Fn.position.copy(wi),Fn.lookAt(t.look),fi.uDist.value=Fn.position.distanceTo(t.look),fi.uHole.value=e?0:1}function Gb(i){let t=en||{x:0,z:9,y:0},e=y.t,n=y.q>1?46:34,s=y.space;for(let r of y.cr){let a=r.c;if(r.sp!==s||r.hide){a.o.visible=!1;continue}let o=y.camAt?Math.hypot(r.x-Fn.position.x,r.z-Fn.position.z):Math.hypot(r.x-t.x,r.z-t.z);if(a.o.visible=o<n,!!a.o.visible){if(a.mesh.castShadow=o<20,r.ctl)r.ctl(r,i);else if(r.fix)r.ctl||(r.st=r.st==="idle"&&Math.sin(e*.4+a.seed*3)>.93?"wave":"idle",(r.show||r.ty==="work"||r.ty==="friend")&&(r.ry=r.ry0+Math.sin(e*.5+a.seed)*.45));else{let l=Math.hypot(r.x-t.x,r.z-t.z),c=wn.S;if(r.busy||y.mode!=="play"&&y.mode!=="title"&&r===y.talkTo)r.ry=_a(r.ry,Math.atan2(t.x-r.x,t.z-r.z),Math.min(1,i*6));else if(l<3&&y.mode==="play")r.go=null,r.ry=_a(r.ry,Math.atan2(t.x-r.x,t.z-r.z),Math.min(1,i*5)),r.st=l<2.6&&!r.met?"wave":"idle",r.metT||(r.metT=e),e-r.metT>1.6&&(r.met=1);else if(l>7&&(r.met=0,r.metT=0),r.t-=i,r.go){let h=r.go[0]-r.x,d=r.go[1]-r.z,m=Math.hypot(h,d);if(m<.2||r.t<0)r.go=null,r.t=2+Math.random()*5,r.st="idle";else{r.ry=_a(r.ry,Math.atan2(h,d),Math.min(1,i*5));let p=1.25*i;if(r.x+=h/m*p,r.z+=d/m*p,r.st="walk",s==="village"){let x={x:r.x,z:r.z};c.push(x,.4,r.y),Math.hypot(x.x-r.x,x.z-r.z)>.02&&(r.t=Math.min(r.t,.3)),r.x=x.x,r.z=x.z}}}else if(r.t<0){let h=r.live||r.ty==="npc";if(h&&Math.random()<.7){let d=Math.random()*6.283,m=Math.random()*(r.live?5:2.6);r.go=[r.home[0]+Math.cos(d)*m,r.home[1]+Math.sin(d)*m],r.t=6}else r.st=["idle","dance","wave","idle","cheer"][Math.random()*5|0],r.t=2+Math.random()*2.5,r.st==="idle"&&(r.t+=3),h||(r.ry=r.ry0)}else!r.go&&r.ty==="obs"&&r.st==="idle"&&(r.ry=_a(r.ry,r.ry0,i*2));let f=(s==="village"?c:Wf()).floor(r.x,r.z,r.y+.2)+(r.d.float||0)+(r.d.float?Math.sin(e*1.5+a.seed)*.14:0);r.y+=(f-r.y)*Math.min(1,i*8)}a.o.position.set(r.x,r.y,r.z),a.o.rotation.y=r.ry,o<30&&Io(a,e,r.st)}}}var ou=0,Bf=0,lu=0,cu=0,Wo=[];function pu(i){requestAnimationFrame(pu);let t=Math.min(.06,(i-ou)/1e3||.016),e=(i-ou)/1e3;if(ou=i,y.step(t),y.auto&&y.mode==="play"&&e<.5&&(Bf+=e,lu++,Bf>4)){let n=lu/Bf;Bf=lu=0,n<27?++cu>1&&y.q>0&&(cu=0,Xo(y.q-1),y.said=y.said||0):cu=0}}y.step=i=>{if(y.t+=i,Pn.uTime.value=y.t%1e3,se.info.reset(),!He)return;if(va&&(va-=i,va<=0&&Re(1)),mu(),y.view){Ti.o.visible=!1,y.view.tick(i);return}Ti.o.visible=!0;let t=en;t&&!y.title&&(kb(i),Ob(i)),y.hold||Hb(i),He.tick(i,t&&!y.camAt?{x:t.x,y:t.y,z:t.z}:{x:Fn.position.x*(y.camAt?1:0)+(y.camT,0),y:0,z:Fn.position.z},Ti,y.space!=="village"),Gb(i),wn.spin.forEach(([e,n])=>e.rotation.z+=i*n),Ti.tick(i),t&&(t.c.o.visible=!y.title&&!t.hide,t.c.o.position.set(t.x,t.y,t.z),t.c.o.rotation.y=t.ry,Io(t.c,y.t-t.c.seed,t.st)),wn.g.children.forEach(e=>{if(e.userData.near){let n=e.boundingSphere.center,s=e.boundingSphere.radius;e.visible=y.q>0&&Math.hypot(n.x-(y.camAt?Fn.position.x:t?t.x:0),n.z-(y.camAt?Fn.position.z:t?t.z:0))<s+(y.q>1?30:16)}}),y.camAt?(fi.uHole.value=0,y.camAt(i)):t&&(Vb(i),y.mode==="shot"&&(fi.uHole.value=0)),y.hud&&y.hud(i),se.render(Kn,Fn),y.after&&y.after()};var hu=70;function Hb(i){if(He.h=(He.h+i/30)%24,(hu-=i)<0){let t=He.w;He.w=t==="rain"?"bow":["sun","sun","petal","cloud","rain","petal"][Math.random()*6|0],hu=He.w==="rain"?55:He.w==="bow"?50:80+Math.random()*60}}var Jf=i=>{He.w=i,hu=90},Vf=new or,xa=new Dn(24,1,.1,60);{let i=new Fs("#fff","#ead9ea",2.5),t=new Os("#fff6e6",2.3);t.position.set(-3,5,6),Vf.add(i,t)}var Ys=new Map;function Gf(i,t,{yaw:e=-.42,pit:n=.12,pad:s=1.08,w:r=1,h:a=1}={}){let o=new bn;o.rotation.y=e,o.add(i),Vf.add(o),o.updateMatrixWorld(!0);let l=new Gn().setFromObject(o,!0),c=l.getCenter(ue()),f=l.getSize(ue()),h=r/a,d=Math.max(f.y,f.x/h)*s*.5,m=d/Math.tan(xa.fov*ni/360)+f.z*.5;xa.aspect=h,xa.updateProjectionMatrix(),xa.position.set(c.x,c.y+Math.sin(n)*m,c.z+Math.cos(n)*m),xa.lookAt(c);let p=se.getPixelRatio(),x=Math.round(t*r),g=Math.round(t*a),u=se.shadowMap.enabled;se.shadowMap.enabled=u,se.setViewport(0,0,x/p,g/p),se.setScissor(0,0,x/p,g/p),se.setScissorTest(!0),se.setClearColor(0,0),se.clear();let v=Pn.uNight.value,A=fi.uHole.value;Pn.uNight.value=0,fi.uHole.value=0,se.render(Vf,xa),Pn.uNight.value=v,fi.uHole.value=A;let b=document.createElement("canvas");return b.width=x,b.height=g,b.getContext("2d").drawImage(se.domElement,0,se.domElement.height-g,x,g,0,0,x,g),se.setScissorTest(!1),se.setViewport(0,0,innerWidth,innerHeight),Vf.remove(o),b}function Wb(i,t,e,n,s=0,r=0){if(!ns(i,t).length)return ys({z:1,parts:[fn("body","ball","#fff4ea"),fn(i,t,e,n)]},{scale:1}).o;let a=oa(i,t),o=ns(i,t).map(([c,f,h])=>[c,f,h===0?e||a[0]:h===1?n||a[1]:h]);return new Ke(ss(o),Pm)}var Pm=new Ui({vertexColors:!0});function Yo(i,t=220,e){let n=ys(i,{scale:1});n.seed=1,Io(n,0,e&&e.st||"still");let s=Gf(n.o,t,e);return n.free(),s}function zf(i,t,e){let n=Ys.get(t);return n?(i.src=n,i):(i.src=Xb,i.dataset.k=t,Wo.push({img:i,key:t,make:e}),i)}var Xb="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",Im=i=>{for(let t of[...Ys.keys()])t.startsWith(i)&&Ys.delete(t)};function mu(i){let t=performance.now(),e=0;for(;Wo.length&&(i||e<6&&performance.now()-t<9);){let n=Wo.shift();if(!i&&!n.img.isConnected&&!n.keep)continue;let s=Ys.get(n.key);s||(s=n.make().toDataURL("image/webp",.86),Ys.set(n.key,s),Ys.size>420&&Ys.delete(Ys.keys().next().value)),n.img.src=s,e++}}var An={part:(i,t,e,n,s)=>zf(i,`p${t}/${e}/${n||""}${s||""}`,()=>{let r=/eyes|mouth|brows|nose|cheek|glasses/.test(t);return Gf(Wb(t,e,n,s),132,{yaw:r?-.12:/wings|tail/.test(t)?t==="tail"?-1.9:-.25:-.42,pit:r?0:/hat/.test(t)?.22:.12,pad:1.12})}),ch:(i,t,e,n=200,s)=>zf(i,"c"+e+n,()=>Yo(t,n,s)),item:(i,t)=>zf(i,"i"+t,()=>{rn(.8);let e=eu(t);return rn(1),Gf(e,150,{yaw:-.5,pit:.38,pad:1.06})}),look:(i,t,e,n,s)=>zf(i,`l${t}/${e}/${n}${s}`,()=>{let r=ys({z:1,parts:[fn("body","ball",n,s,{p:t,f:e})]},{scale:1}),a=Gf(r.o,110,{yaw:0,pit:0,pad:1.04});return r.free(),a})},On=(i,t,e,n,s)=>{let r=P("img",n||"");return r.alt=i.name||"캐릭터",An.ch(r,i,t,e,s)},kf=null;function Lm(){if(kf)return kf;let i=640,t=new hr(-70,70,70,-70,1,300);t.position.set(0,150,0),t.up.set(0,0,-1),t.lookAt(0,0,0);let e=wn.g.visible,n=He.h,s=He.w,r=He.gray,a=He.clouds.visible,o=y.space,l=fi.uHole.value;wn.g.visible=!0;for(let x in Tn)Tn[x].g.visible=!1;He.clouds.visible=!1,Ti.o.visible=!1,He.h=11,He.w="sun",He.gray=0,He.tick(0,{x:0,y:0,z:0},null,!1),He.dome.visible=!1;let c=Kn.fog;Kn.fog=null,fi.uHole.value=0;let f=se.getPixelRatio(),h=[];wn.g.children.forEach(x=>{x.userData.near&&(h.push([x,x.visible]),x.visible=!1)});let d=y.cr.map(x=>[x.c.o,x.c.o.visible]);d.forEach(x=>x[0].visible=!1),en&&(en.c.o.visible=!1),Kn.traverse(x=>{x.material&&(x.material.needsUpdate=!0)});let m=Math.min(i,se.domElement.width,se.domElement.height);se.setViewport(0,0,m/f,m/f),se.setScissor(0,0,m/f,m/f),se.setScissorTest(!0),se.setClearColor("#5cc4d8",1),se.clear(),se.render(Kn,t);let p=document.createElement("canvas");p.width=p.height=m,p.getContext("2d").drawImage(se.domElement,0,se.domElement.height-m,m,m,0,0,m,m),kf=p.toDataURL("image/webp",.85),se.setScissorTest(!1),se.setViewport(0,0,innerWidth,innerHeight),Kn.fog=c,Kn.traverse(x=>{x.material&&(x.material.needsUpdate=!0)}),He.dome.visible=!0,He.clouds.visible=a,He.h=n,He.w=s,He.gray=r,wn.g.visible=e;for(let x in Tn)Tn[x].g.visible=x===o;return h.forEach(([x,g])=>x.visible=g),d.forEach(([x,g])=>x.visible=g),fi.uHole.value=l,kf}function Zo(i,t,e,n=Fn){return Zs.set(i,t,e).project(n),{x:(Zs.x+1)/2*innerWidth,y:(1-Zs.y)/2*innerHeight,ok:Zs.z<1}}function gu(i,t=0){let e=new Bs;e.setFromCamera(new Ot(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),Fn);let n=e.ray.origin,s=e.ray.direction,r=0;for(let a=0;a<160;a++){let o=n.y+s.y*r,l=y.space==="village"?Ae(n.x+s.x*r,n.z+s.z*r):0;if(o<=l+.01)return{x:n.x+s.x*r,z:n.z+s.z*r};if(r+=Math.max(.04,(o-l)*.55),r>90)break}return null}var jn=class{constructor(t,e="#cfe8ff"){this.a=t,this.s=new or,this.bg=new qt(e),this.c=new Dn(30,1,.1,60),this.yaw=0,this.pit=.1,this.zoom=1,this.cy=.9,this.r=1.6,this.p=new Map,this.st="idle",this.spin=0,this.s.add(new Fs("#ffffff","#e9d3ea",2.25));let n=new Os("#fff4e0",2.4);n.position.set(-3,6,5),n.castShadow=!0,n.shadow.mapSize.set(1024,1024);let s=n.shadow.camera;s.left=s.bottom=-2.6,s.right=s.top=2.6,s.far=20,n.shadow.bias=-8e-4,n.shadow.normalBias=.03,n.shadow.radius=4,this.s.add(n);let r=new hn,a=(o,l,c,f)=>r.a.push([new cr(o,o,l,56),V(0,f,0),c]);a(1.5,.12,"#ffffff",-.06),a(1.62,.1,"#ffcf5c",-.13),a(30,.02,"#"+this.bg.clone().lerp(new qt("#fff"),.35).getHexString(),-.19),this.base=r.mesh(Pm),this.s.add(this.base),this.s.fog=new ar(e,9,17),this.s.background=this.bg,this.off=()=>{}}set(t,e){let n=this.cr;return rn(this.det||1),this.cr=ys(t,{mat:e||this.mat||(this.mat=Kd()),scale:1}),rn(1),this.cr.seed=0,this.s.add(this.cr.o),n&&n.free(),this.cr}fit(t=1){let e=this.cr,n=e.mesh.geometry.boundingBox;this.cy0=e.h*.5,this.r0=Math.max(e.h*.62,n.max.x*.95*e.S,.8)*t}down(t){this.p.set(t.pointerId,{x:t.clientX,y:t.clientY,m:0}),this.onDown&&this.p.size===1&&this.onDown(t)}move(t){let e=this.p.get(t.pointerId);if(!e)return;let n=t.clientX-e.x,s=t.clientY-e.y;if(e.x=t.clientX,e.y=t.clientY,e.m+=Math.abs(n)+Math.abs(s),this.p.size>1){let[r,a]=[...this.p.values()],o=Math.hypot(r.x-a.x,r.y-a.y);this.pd&&(this.zoom=dn(this.zoom*(o/this.pd),.6,2.6)),this.pd=o;return}this.onDrag&&this.onDrag(t,n,s)||(this.yaw+=n*.011,this.pit=dn(this.pit+s*.006,-.35,1.2),this.turned=1,this.spin=0)}up(t){let e=this.p.get(t.pointerId);this.p.delete(t.pointerId),this.pd=0,e&&this.onUp&&this.onUp(t,e.m<8)}wheel(t){this.zoom=dn(this.zoom*(t.deltaY<0?1.09:.92),.6,2.6)}rect(){return this.a.getBoundingClientRect()}tick(t){let e=this.rect(),n=this.c;if(this.yaw+=this.spin*t,e.width<4||e.height<4)return;n.aspect=e.width/e.height,n.updateProjectionMatrix(),this.cr&&(this.cy+=(this.cy0-this.cy)*Math.min(1,t*6),this.r+=(this.r0-this.r)*Math.min(1,t*6),this.cr.o.rotation.y=0,Io(this.cr,y.t,this.st));let s=this.r/this.zoom,r=s/Math.tan(n.fov*ni/360)/Math.min(1,n.aspect*1.05)+.6,a=this.pit;n.position.set(Math.sin(-this.yaw)*Math.cos(a)*r,this.cy+Math.sin(a)*r,Math.cos(-this.yaw)*Math.cos(a)*r),n.lookAt(0,this.cy,0),this.s.fog.near=r+3,this.s.fog.far=r+13;let o=Pn.uNight.value;Pn.uNight.value=.15,se.setScissorTest(!1),se.setClearColor(this.bg,1),se.setViewport(0,0,innerWidth,innerHeight),se.clear(),se.setViewport(e.left,innerHeight-e.bottom,e.width,e.height),se.setScissor(e.left,innerHeight-e.bottom,e.width,e.height),se.setScissorTest(!0),se.render(this.s,n),se.setScissorTest(!1),se.setViewport(0,0,innerWidth,innerHeight),Pn.uNight.value=o,this.after&&this.after(e)}scr(t){let e=this.rect();return Zs.copy(t).project(this.c),{x:e.left+(Zs.x+1)/2*e.width,y:e.top+(1-Zs.y)/2*e.height}}hit(t){let e=this.rect(),n=new Bs;n.setFromCamera(new Ot((t.clientX-e.left)/e.width*2-1,1-(t.clientY-e.top)/e.height*2),this.c),this.cr.o.updateMatrixWorld(!0);let s=n.intersectObject(this.cr.mesh,!1)[0];if(!s)return null;let r=this.cr.mesh.geometry;return{part:Math.round(r.attributes.aMe.getZ(s.face.a)),p:s.point}}free(){this.cr&&this.cr.free(),this.cr=null,this.base.traverse(t=>t.geometry&&t.geometry.dispose())}spot(t,e){let n=this.cr.mesh.geometry,s=n.attributes.position,r=n.attributes.aMe,a=new Gn,o=ue(),l=this.cr.S;for(let c=0;c<s.count;c++)if(r.getZ(c)===t){if(o.fromBufferAttribute(s,c),e&&o.x<-.01)continue;a.expandByPoint(o)}return a.isEmpty()?null:a.getCenter(o).multiplyScalar(l)}};var yn=y.pages||(y.pages={}),Ai=i=>JSON.parse(JSON.stringify(i)),jf=i=>{let t=P("div","bd");return i.append(t),t},Dm=["head","arms","legs","ears","tail"];yn.studio=()=>{let i=y.S;if(!i.chars.length&&!i.draft)return yn.idea();let t=y.open("디자인 스튜디오",{color:"#ffeede"}),e=jf(t),n=P("div","tiles");e.append(n);let s=(r,a,o,l,c,f)=>{let h=P("button","tile "+(f||""),`<span class="em" style="--tc:${l}">${be(r,38)}</span>${a}<small>${o}</small>`,()=>{at("tap"),c()});n.append(h)};if(s("plus","새로 만들기","관찰에서 상상으로","#ffd9d2",()=>yn.idea()),s("star","창작 미션","도전할 주제 고르기","#ffe9a8",()=>yn.missions()),i.draft){let r=P("button","tile","",()=>{at("tap"),Ks(Ai(i.draft))});r.append(On(i.draft,"draft"+JSON.stringify(i.draft).length+Math.random(),200),"만들던 캐릭터"),r.append(P("small","","이어서 만들기")),n.append(r)}if(i.chars.length){e.append(P("h3","sec","내 캐릭터 고치기"));let r=P("div","tiles");e.append(r),i.chars.forEach(a=>{let o=P("button","tile","",()=>{at("tap"),Ks(Ai(a))});o.append(On(a,a.id+a.ver,200),ve(a.name)),r.append(o)})}};yn.missions=()=>{let i=y.S,t=y.open("창작 미션",{color:"#fff0c4"}),e=jf(t),n=P("div","tiles");n.style.gridTemplateColumns="repeat(auto-fill,minmax(min(250px,100%),1fr))",e.append(n),su.forEach(s=>{let r=s.from.filter(c=>!i.obs[c]),a=i.chars.some(c=>c.mis===s.id),o=P("button","tile","",()=>{if(at("tap"),r.length){let c=tn(r[0]);y.ask(`${ln(c.n,"을","를")} 먼저 관찰하면 시작할 수 있어요.`,"찾으러 가기","닫기",()=>{y.closePanel(),(()=>{let h=Ft.player,d=y.cr.find(m=>m.d===c);Qf(d)})()});return}Bm(s.from,s)}),l=P("div");l.style.cssText="display:flex;justify-content:center;gap:4px",s.from.forEach(c=>{let f=On(tn(c).ch,c,200);f.style.width="92px",l.append(f)}),o.append(l,s.n),o.append(P("small","",s.t)),a?o.append(P("small","",'<b style="color:#1f7a5c">해냈어요!</b>')):r.length&&o.append(P("small","",`<b style="color:#a83228">먼저 ${r.map(c=>tn(c).n).join(", ")} 관찰하기</b>`)),n.append(o)})};function Qf(i){y.fade(()=>{let t=Ft.player;y.space="village",Ft.vil.g.visible=!0;for(let n in Ft.rooms)Ft.rooms[n].g.visible=!1;let e=i.ry0;t.x=i.x+Math.sin(e)*3.6,t.z=i.z+Math.cos(e)*3.6,Ft.vil.S.push(t,.34,99),t.y=Ae(t.x,t.z)+.1,t.vy=0,t.ry=Math.atan2(i.x-t.x,i.z-t.z),t.yaw=t.ry+Math.PI,t.pitch=.3,t.look.set(t.x,t.y+1.2,t.z)})}y.warpNear=Qf;yn.idea=()=>{let i=y.S,t=Object.keys(i.obs).map(tn).filter(Boolean),e=[],n=y.open("누구의 특징을 빌려 올까요?",{color:"#ffeede",back:()=>i.chars.length||i.draft?yn.studio():y.closePanel()}),s=jf(n);if(t.length){s.append(P("p","hint","관찰한 친구를 하나나 둘 골라요. 둘을 고르면 특징을 섞을 수 있어요."));let l=P("div","tiles");l.style.marginTop="10px",s.append(l),t.forEach(c=>{let f=P("button","tile","",()=>{let h=e.indexOf(c.id);h>=0?e.splice(h,1):(e.length>1&&e.shift(),e.push(c.id)),at("pick"),ua(".tile",l).forEach((d,m)=>d.classList.toggle("sel",e.includes(t[m].id))),o()});f.append(On(c.ch,c.id,200),c.n),l.append(f)})}else s.append(P("p","","아직 관찰한 친구가 없어요. 마을에서 관찰하고 오면 재료가 더 많아져요. 지금 자유롭게 만들어도 좋아요!"));let r=P("div","go2");n.append(r);let a=P("button","b go","이 친구에서 시작하기",()=>{at("tap"),Bm(e.slice())}),o=()=>{a.disabled=!e.length,a.innerHTML=e.length>1?"두 친구를 섞기":"이 친구에서 시작하기",a.classList.toggle("pulse",!!e.length)};t.length&&(r.append(a),o()),r.append(P("button","b"+(t.length?"":" go"),"자유롭게 상상하기",()=>{at("tap"),Ks(Object.assign(jd(),{from:[]}))}))};function qb(i){let t=i.ch.parts,e=t.find(r=>r.k==="body"),n=t.find(r=>r.k+"/"+r.t===i.fp),s=[{k:"형태",p:e,s:i.obs[0]},{k:"색",c:e,s:i.obs[1]},{k:"표정",e:t.filter(r=>/^(eyes|mouth|brows)$/.test(r.k)&&r!==n),s:i.obs[2]}];return n&&n!==e&&s.push({k:"특징",p:n,s:i.obs[3]}),s.map(r=>({...r,o:i}))}function Nm(i){let t=jd(),e=s=>{let r=Rf(s);if(r.k==="body"){if(!t.parts.find(l=>l.src)){t.parts[0]=Object.assign(r,{src:1,c:t.parts[0].c2x?t.parts[0].c:r.c});return}r.k="head",r.o=[0,0,0],r.s=Math.min(1,r.s)*.9,r.h=Math.min(1.1,r.h),t.parts=t.parts.filter(l=>l.k!=="head"),t.parts.splice(1,0,r);return}Ce[r.k].multi||(t.parts=t.parts.filter(o=>o.k!==r.k)),t.parts.push(r)};for(let s of i)s.p&&e(s.p);for(let s of i)s.e&&s.e.forEach(r=>e({...r,o:[0,0,0]}));let n=i.filter(s=>s.c).map(s=>s.c);if(n[0]){let s=t.parts[0];s.c=n[0].c,s.c2=n[0].c2,s.p=n[0].p,s.f=n[0].f;let r=t.parts.find(a=>a.k==="head");n[1]&&((r||s)[r?"c":"c2"]=n[1].c,!r&&!s.p&&(s.p=12))}return t.parts.forEach(s=>delete s.src),t}function Bm(i,t){let e=i.map(tn),n=[],s=y.open(t?t.n:"어떤 특징을 빌려 올까요?",{over:1,cls:"obsv",back:()=>t?yn.missions():yn.idea(),onClose:()=>{y.view.free(),y.view=null}}),r=y.split(s),a=y.view=new jn(r.stage,"#ffeede");a.spin=.35,t&&r.in.append(P("div","card",`${t.t}<br><span class="hint">${t.hint}</span>`));let o=()=>{a.set(Nm(n)),a.fit(1.15)};e.forEach(c=>{let f=P("h3","sec",c.n);r.in.append(f),qb(c).forEach(h=>{let d=P("button","qrow","",()=>{let m=n.indexOf(h);m>=0?n.splice(m,1):n.push(h),d.classList.toggle("cur",m<0),_e(".ck",d).innerHTML=m<0?be("check"):"",at(m<0?"pop":"off"),o(),l.disabled=!n.length,l.classList.toggle("pulse",!!n.length)});d.style.cssText="width:100%;text-align:left",d.innerHTML=`<span class="tag" style="background:var(--mint)">${h.k}</span><span>${h.s}</span><span class="ck" style="width:26px;color:var(--coral2)"></span>`,r.in.append(d)})});let l=P("button","b go","만들기 시작",()=>{at("start");let c=Nm(n);c.from=i,c.pick=n.map(f=>f.o.id+f.k),t&&(c.mis=t.id),Ks(c)});l.disabled=!0,r.foot.append(l),o()}var Kf=null,Um=i=>Ce[i.k].P[i.t].n+(i.k==="body"?" 몸통":i.k==="head"?" 머리":""),$b=i=>(i.from||[]).filter(t=>{let e=tn(t);if(!e)return!1;let n=e.ch.parts.find(s=>s.k==="body");return i.parts.some(s=>Ce[s.k].P[s.t].by===t||(s.k==="body"||s.k==="head")&&(s.t===n.t||s.c===n.c)||e.ch.parts.some(r=>/eyes|mouth/.test(r.k)&&r.k===s.k&&r.t===s.t&&r.c===s.c))}).length;function Ks(i){i.parts=i.parts.map(Rf);let t={ch:i,sel:0,tab:"part",cat:"body",sub:"size",cc:"c",mix:0,un:[],re:[]};Kf=t;let e=()=>{y.S.draft=Ai(t.ch),Re(),y.ask("만들던 캐릭터는 그대로 두었어요. 스튜디오에서 이어서 만들 수 있어요.","나가기","더 만들기",()=>y.closePanel())},n=y.open(i.id?"캐릭터 고치기":"캐릭터 만들기",{over:1,cls:"ed",back:e,onClose:()=>{y.view.free(),y.view=null,Kf=null}}),s=y.split(n);s.in.style.padding="12px";let r=y.view=new jn(s.stage,"#d9ecff"),a=P("div","tabs"),o=P("div","cats");s.side.prepend(a,o);let l=()=>t.ch.parts,c=()=>l()[t.sel],f=N=>{r.set(t.ch),r.mat.userData.sel.value=-1,N!==0&&r.fit(1.08)},h=0,d=()=>{r.mat.userData.sel.value=t.sel,clearTimeout(h),h=setTimeout(()=>{r.mat&&(r.mat.userData.sel.value=-1)},900)},m=()=>{t.un.push(JSON.stringify(t.ch)),t.un.length>60&&t.un.shift(),t.re=[],E()},p=N=>{f(N),y.S.draft=Ai(t.ch),Re()},x=(N,U)=>{N.length&&(U.push(JSON.stringify(t.ch)),t.ch=JSON.parse(N.pop()),t.sel=dn(t.sel,0,l().length-1),p(),C(),E(),at("off"))},g=P("div","tools");s.stage.append(g);let u=(N,U,X)=>{let W=P("button","rb",be(N),()=>{X()});return W.setAttribute("aria-label",U),W.title=U,g.append(W),W},v=u("undo","되돌리기",()=>x(t.un,t.re)),A=u("redo","다시 하기",()=>x(t.re,t.un));u("trash","고른 부품 떼기",()=>M());let b=u("hand","움직여 보기",()=>{let N=["wave","dance","walk","cheer","twirl"];t.mv=((t.mv||0)+1)%(N.length+1),r.st=t.mv?N[t.mv-1]:"idle",at("tap")}),E=()=>{v.style.opacity=t.un.length?1:.4,A.style.opacity=t.re.length?1:.4};if(i.from&&i.from.length){let N=su.find(W=>W.id===i.mis),U=tn(i.from[0]),X=P("button","ref");i.from.map(tn).forEach(W=>X.append(On(W.ch,W.id,200))),X.append(P("span","",N?N.n:"관찰 기록 보기")),X.onclick=()=>{at("tap"),y.ask((N?`<p>${N.t}</p><p class="hint" style="margin-bottom:10px">${N.hint}</p>`:"")+i.from.map(tn).map(W=>`<div style="text-align:left"><b style="font-weight:400;color:var(--coral2)">${W.n}</b>${W.obs.map((K,ft)=>`<div class="fact"><b>${ko[ft]}</b><span>${K}</span></div>`).join("")}</div>`).join(""),"알겠어요")},s.stage.append(X)}let M=()=>{let N=c();if(N){if(N.k==="body"){y.toast("몸통은 뗄 수 없어요. 다른 모양으로 바꿔 봐요."),at("off");return}m(),l().splice(t.sel,1),t.sel=0,p(),C(),at("off")}},_=(N,U)=>{let X=Ce[N],W=X.P[U];m();let K=l().findIndex(q=>q.k===N),ft=l()[0];if(!X.multi&&K>=0){let q=l()[K],j=oa(N,q.t),I=oa(N,U);q.c===j[0]&&(q.c=I[0]),q.c2===j[1]&&(q.c2=I[1]),q.t=U,t.sel=K}else{if(X.multi&&l().filter(j=>j.k===N).length>=X.multi){t.un.pop(),E(),y.toast(`${ln(X.n,"은","는")} ${X.multi}개까지 붙일 수 있어요.`),at("off");return}let q=fn(N,U);if(Dm.includes(N)&&(!X.P[U].by||N==="head")&&(q.c=ft.c),N==="head")q.s=.9,l().splice(1,0,q),t.sel=1;else{if(N==="block"){q.s=.4;let j=l().filter(I=>I.k==="block").length;q.o=[0,.35+j%4*.12,.35]}l().push(q),t.sel=l().length-1}}p(),d(),at("pop"),C()},S=(N,U,X,W,K,ft,q)=>{let j=P("div","sl"),I=P("input");I.type="range",I.min=X,I.max=W,I.step=K/2,I.value=U(),I.setAttribute("aria-label",N);let ct=0,ot=(mt,Nt)=>{ct||(m(),ct=1),ft(dn(mt,X,W)),r.det=Nt?1:.6,f(0),r.det=1,I.value=U(),Nt&&(ct=0,p())};I.oninput=()=>ot(+I.value),I.onchange=()=>{ct=0,p()};let Pt=(mt,Nt,$t)=>{let zt=P("button","",be(Nt,22),()=>{ot(U()+mt*K,1),at("tap")});return zt.setAttribute("aria-label",N+" "+$t),zt};return j.append(P("span","",N),Pt(-1,"minus","줄이기"),I,Pt(1,"plus","늘리기")),s.in.append(j),I},L=()=>{let N=o.scrollLeft;if(o.innerHTML="",t.tab==="part")for(let U in Ce){let X=Object.keys(Ce[U].P)[0],W=P("img");W.alt="";let K=l().find(q=>q.k===U);An.part(W,U,K?K.t:X);let ft=P("button",t.cat===U?"on":"","",()=>{t.cat=U;let q=l().findIndex(I=>I.k===U);q>=0&&(t.sel=q,d()),at("tap"),C();let j=_e(".on",o);j&&j.scrollIntoView({inline:"center",block:"nearest"})});ft.append(W,Ce[U].n),o.append(ft)}else l().forEach((U,X)=>{let W=P("img");W.alt="",An.part(W,U.k,U.t,U.c,U.c2);let K=P("button",t.sel===X?"on":"","",()=>{t.sel=X,t.cat=U.k,d(),at("tap"),C()});K.append(W,Ce[U.k].n),o.append(K)});o.scrollLeft=N},C=()=>{if(!Kf)return;let N=s.in.scrollTop,U=t.lt===t.tab+t.cat;t.lt=t.tab+t.cat,a.innerHTML="",[["part","부품 고르기"],["shape","모양 바꾸기"],["color","색과 무늬"]].forEach(([X,W])=>a.append(P("button",t.tab===X?"on":"",W,()=>{t.tab=X,at("tap"),o.scrollLeft=0,C()}))),L(),s.in.innerHTML="",t.tab==="part"?B():t.tab==="shape"?G():O(),s.in.scrollTop=U?N:0},B=()=>{let N=t.cat,U=Ce[N],X=P("div","parts");if(s.in.append(X),U.none&&!U.multi){let K=l().some(ft=>ft.k===N);X.append(P("button",K?"":"on",`<span style="width:68px;height:68px;display:grid;place-items:center">${be("close",34)}</span>없음`,()=>{let ft=l().findIndex(q=>q.k===N);ft<0||(t.sel=ft,M())}))}U.multi&&s.in.prepend(P("p","hint",N==="block"?"블록을 쌓고 이어 붙여 세상에 없는 모양을 만들어요.":`여러 개 붙일 수 있어요. ${l().filter(K=>K.k===N).length} / ${U.multi}`));let W=Object.entries(U.P).sort((K,ft)=>(rs(ft[1].by)?1:0)-(rs(K[1].by)?1:0));for(let[K,ft]of W){let q=rs(ft.by),j=l().some(ot=>ot.k===N&&ot.t===K),I=P("button",(q?"":"lk")+(j?" on":""),"",()=>{if(!q){at("off"),y.toast(Js(ft.by));return}_(N,K)}),ct=P("img");ct.alt="",An.part(ct,N,K),I.append(ct,ft.n),q||I.insertAdjacentHTML("beforeend",be("lock",18)),X.append(I)}N==="body"&&(s.in.append(P("h3","sec","키")),S("온몸 크기",()=>t.ch.z||1,.6,1.5,.1,K=>{t.ch.z=+K.toFixed(2)}))},G=()=>{let N=c(),U=Ce[N.k];s.in.append(P("h3","sec",Um(N))),s.in.lastChild.style.marginTop="0";let X=[["size","크기"],["pos","위치"],["rot","기울기"]].filter(q=>!(N.k==="body"&&q[0]==="pos"));X.some(q=>q[0]===t.sub)||(t.sub="size");let W=P("div","chips");if(X.forEach(([q,j])=>W.append(P("button","chip"+(t.sub===q?" on":""),j,()=>{t.sub=q,at("tap"),C()}))),s.in.append(W),t.sub==="size")S("전체",()=>N.s,.3,2.6,.1,q=>N.s=+q.toFixed(2)),S("가로",()=>N.w,.4,2.2,.1,q=>N.w=+q.toFixed(2)),S("세로",()=>N.h,.4,2.2,.1,q=>N.h=+q.toFixed(2)),S("두께",()=>N.d,.4,2.2,.1,q=>N.d=+q.toFixed(2));else if(t.sub==="pos")s.in.append(P("p","hint","그림에서 부품을 끌어도 옮겨져요.")),S(U.pair&&!U.P[N.t].solo?"사이":"옆으로",()=>N.o[0],-1.2,1.2,.05,q=>N.o[0]=+q.toFixed(3)),S("위아래",()=>N.o[1],-1.4,1.8,.05,q=>N.o[1]=+q.toFixed(3)),S("앞뒤",()=>N.o[2],-1.2,1.2,.05,q=>N.o[2]=+q.toFixed(3));else{let q=(j,I,ct=1)=>S(j,()=>N.r[I]*ct,-3.14,3.14,.13,ot=>N.r[I]=+(ot*ct).toFixed(3));q("옆으로",2,-1),q("앞뒤로",0),q("빙글",1)}let K=P("div","chips");K.style.marginTop="12px";let ft=(q,j,I)=>K.append(P("button","b sm",be(q,22)+j,I));if(U.pair&&!U.P[N.t].solo){let q=["양쪽","한쪽","다른 쪽"],j=[0,1,-1];ft("copy",q[j.indexOf(N.side||0)]+"에 있어요",()=>{m(),N.side=j[(j.indexOf(N.side||0)+1)%3],p(),C(),at("tap")})}U.multi&&ft("copy","하나 더",()=>{if(l().filter(j=>j.k===N.k).length>=U.multi){y.toast(`${ln(U.n,"은","는")} ${U.multi}개까지 붙일 수 있어요.`);return}m();let q=Ai(N);q.o[0]+=.2,q.o[1]+=.1,l().push(q),t.sel=l().length-1,p(),d(),C(),at("pop")}),ft("undo","처음 모양으로",()=>{m(),Object.assign(N,{o:[0,0,0],r:[0,0,0],s:1,w:1,h:1,d:1,side:0}),p(),C(),at("tap")}),N.k!=="body"&&ft("trash","떼기",M),s.in.append(K)},O=()=>{let N=c();s.in.append(P("h3","sec",Um(N))),s.in.lastChild.style.marginTop="0";let U=P("div","chips");[["c","바탕색"],["c2","둘째 색"]].forEach(([q,j])=>U.append(P("button","chip"+(t.cc===q?" on":""),`<span class="sw" style="background:${N[q]}"></span>${j}`,()=>{t.cc=q,at("tap"),C()}))),s.in.append(U);let X=P("div","pal");X.style.margin="12px 0";let W=q=>{m(),N[t.cc]=q,p(0),at("pick"),C()};[...ym,...y.S.drops.map(q=>_s[q])].forEach(q=>{let j=P("button",N[t.cc]===q?"on":"","",()=>W(q));j.style.background=q,j.setAttribute("aria-label","색"),X.append(j)}),s.in.append(X);let K=P("div","chips");if(K.append(P("button","b sm"+(t.mix?" on":""),"직접 색 만들기",()=>{t.mix=!t.mix,at("tap"),C()}),P("button","b sm","온몸에 칠하기",()=>{m(),l().forEach(q=>{(q.k==="body"||Dm.includes(q.k))&&(q.c=N.c,q.c2=q.k==="legs"||q.k==="ears"?q.c2:N.c2,q.p=N.p,q.f=N.f)}),p(0),at("make"),C()})),s.in.append(K),t.mix){let q={};new qt(N[t.cc]).getHSL(q,mn),(!t.hsl||t.hslc!==N[t.cc])&&(t.hsl=[Math.round(q.h*360),Math.round(q.s*100),Math.round(q.l*100)]);let j=()=>{let ot="#"+new qt().setHSL(t.hsl[0]/360,t.hsl[1]/100,t.hsl[2]/100,mn).getHexString();N[t.cc]=ot,t.hslc=ot,ct()},I=[S("색깔",()=>t.hsl[0],0,359,8,ot=>{t.hsl[0]=ot,j()}),S("선명함",()=>t.hsl[1],0,100,6,ot=>{t.hsl[1]=ot,j()}),S("밝기",()=>t.hsl[2],6,97,5,ot=>{t.hsl[2]=ot,j()})],ct=()=>{let[ot,Pt,mt]=t.hsl;I[0].style.setProperty("--tr","linear-gradient(90deg,#f33,#fd3,#3c4,#3cd,#44f,#d4d,#f33)"),I[1].style.setProperty("--tr",`linear-gradient(90deg,hsl(${ot} 0% ${mt}%),hsl(${ot} 100% ${mt}%))`),I[2].style.setProperty("--tr",`linear-gradient(90deg,#222,hsl(${ot} ${Pt}% 50%),#fff)`),ua(".sw",U)[t.cc==="c"?0:1].style.background=N[t.cc]};ct()}let ft=(q,j,I,ct)=>{s.in.append(P("h3","sec",q));let ot=P("div","parts");s.in.append(ot),j.forEach((Pt,mt)=>{let Nt=rs(Pt.by),$t=P("button",(Nt?"":"lk")+((N[I]||0)===mt?" on":""),"",()=>{if(!Nt){at("off"),y.toast(Js(Pt.by));return}m(),N[I]=mt,p(0),at("pick"),C()}),zt=P("img");zt.alt="",ct(zt,mt),$t.append(zt,Pt.n),Nt||$t.insertAdjacentHTML("beforeend",be("lock",18)),ot.append($t)})};ft("무늬",Po,"p",(q,j)=>An.look(q,j,0,"#ff9a8a","#fff6d6")),ft("질감",Af,"f",(q,j)=>An.look(q,0,j,"#ffb347","#fff"))},H=null;r.onDown=N=>{let U=r.hit(N);H=null,U&&U.part===t.sel&&c().k!=="body"&&(H={h:U,sx:U.p.x<-.005?-1:1}),t.hitP=U},r.onDrag=(N,U,X)=>{if(!H)return!1;H.on||(m(),H.on=1);let W=c(),K=r.rect(),ft=2*(r.r/r.zoom)/Math.min(K.height,K.width*1.05)/r.cr.S*1.15,q=Ce[W.k],j=q.pair&&!q.P[W.t].solo,I=r.yaw,ct=U*ft*Math.cos(I),ot=U*ft*Math.sin(I);j&&H.sx<0&&(ct=-ct);let Pt=(mt,Nt,$t)=>+dn(mt,Nt,$t).toFixed(3);return W.o[0]=Pt(W.o[0]+ct,-1.6,1.6),/eyes|mouth|nose|brows|cheek/.test(W.k)||(W.o[2]=Pt(W.o[2]+ot,-1.4,1.4)),W.o[1]=Pt(W.o[1]-X*ft,-1.8,2.2),t.dirty=1,!0},r.after=()=>{t.dirty&&(t.dirty=0,r.det=.6,f(0),r.det=1,r.mat.userData.sel.value=t.sel)},r.onUp=(N,U)=>{if(H&&H.on)p(),C();else if(U&&t.hitP&&t.hitP.part>=0){t.sel=dn(t.hitP.part,0,l().length-1),t.cat=c().k,d(),at("pick"),C();let X=_e(".on",o);X&&X.scrollIntoView({inline:"center",block:"nearest"})}H=null},s.foot.append(P("button","b go","다 만들었어요",()=>{at("tap"),Yb(t.ch)})),r.yaw=.25;let J=P("div","tip","누르면 고르기, 밀면 돌리기");return J.style.cssText="top:auto;bottom:78px",y.S.look.tip||(s.stage.append(J),y.S.look.tip=1,setTimeout(()=>J.remove(),6e3)),E(),f(),C(),t}y.editor=Ks;y.ED=()=>Kf;function Yb(i){let t=()=>Ks(i),e=y.open("나를 소개해 주세요",{over:1,cls:"ed",back:t,onClose:()=>{y.view.free(),y.view=null}}),n=y.split(e),s=y.view=new jn(n.stage,"#fff0c9");s.set(i),s.fit(1.12),s.spin=.4,s.st="wave";let r=(d,m,p,x,g)=>{let u=P("label","",`<span class="sec" style="display:block">${d}</span>`),v=P(g?"textarea":"input");return g||(v.type="text"),v.maxLength=x,v.placeholder=p,v.value=i[m]||"",v.autocomplete="off",v.oninput=()=>{i[m]=v.value,h(),a()},u.append(v),n.in.append(u),v},a=()=>{y.S.draft=Ai(i),Re()};r("이름","name","캐릭터에게 이름을 지어 주세요",12),n.in.firstChild.firstChild.style.marginTop="0",n.in.append(P("p","sec","성격"));let o=P("div","chips");xm.forEach(d=>{let m=P("button","chip"+(i.trait===d?" on":""),d,()=>{i.trait=i.trait===d?"":d,ua(".chip",o).forEach(p=>p.classList.toggle("on",p.textContent===i.trait)),at("tap"),a()});o.append(m)}),n.in.append(o),r("좋아하는 것","like","예: 비 온 뒤 물웅덩이",24),r("특별한 능력","power","예: 구름을 타고 다녀요",36);let l=r("탄생 이야기","story","어떻게 태어났나요?",200,1),c=P("div","chips");c.style.marginTop="8px",["어느 날 ","아무도 모르는 곳에서 ","사실은 ","그래서 지금은 "].forEach(d=>c.append(P("button","chip",d+"…",()=>{l.value=(l.value+(l.value&&!/\s$/.test(l.value)?" ":"")+d).slice(0,200),i.story=l.value,l.focus(),at("tap"),a()}))),n.in.append(c),i.from&&i.from.length&&r(`${i.from.map(d=>tn(d).n).join("와 ").replace(/이와 /,"이와 ")}의 특징을 어떻게 바꾸었나요?`,"how","예: 꼭지를 안테나로 바꿨어요",120,1);let f=P("button","b go","완성하기",()=>Zb(i));n.foot.append(f);let h=()=>{f.disabled=!(i.name||"").trim(),f.innerHTML=f.disabled?"이름을 지어 주세요":"완성하기",f.classList.toggle("pulse",!f.disabled)};h()}function Zb(i){let t=y.S,e=!i.id;if(i=Ai(i),i.name=i.name.trim(),i.used=$b(i),i.ver=(i.ver||0)+1,e){if(t.chars.length>=24){y.toast("캐릭터는 24명까지 저장할 수 있어요. 내 캐릭터에서 하나를 정리해 주세요.",{ms:4e3});return}i.id="c"+t.nid++,i.t=Date.now(),t.chars.push(i)}else{let c=t.chars.findIndex(f=>f.id===i.id);c<0?t.chars.push(i):t.chars[c]=i}t.draft=null,Re(1),Wn(),at("done");let n=y.open(e?"새 캐릭터가 태어났어요!":"새 모습이 되었어요!",{over:1,cls:"obsv",back:()=>y.closePanel(),onClose:()=>{y.view.free(),y.view=null}}),s=y.split(n),r=y.view=new jn(s.stage,"#ffe3ea");r.set(i),r.fit(1.2),r.st="twirl",setTimeout(()=>{y.view===r&&(r.st="cheer")},1100),setTimeout(()=>{y.view===r&&(r.st="idle")},3600);let a=t.live.some(c=>c.id===i.id),o=P("div","intro");o.style.cssText="box-shadow:none;padding:0;width:auto;max-height:none",o.innerHTML=`<h3>${ve(i.name)}</h3><p>${a?"마을에 있는 모습도 바뀌었어요.":"어디에서 살게 할까요?"}</p>`;let l=P("div","chips");if(l.style.marginTop="8px",!a)for(let c of["plaza","street","forest","fest","beach"])l.append(P("button","b sm sun",bi[c].n,()=>{xu(i,c,!0)}));l.append(P("button","b sm","더 고치기",()=>{at("tap"),Ks(Ai(i))}),P("button","b sm"+(a?" go":""),a?"좋아요":"다음에 정하기",()=>{at("tap"),y.closePanel()})),o.append(l),s.in.append(o),y.check()}function xu(i,t,e){let n=y.S;if(n.live=n.live.filter(c=>c.id!==i.id),n.live.length>=10){y.toast("마을에는 10명까지 살 수 있어요. 한 명을 쉬게 해 주세요.");return}let s=bi[t],r={plaza:[0,7],street:[24,0],forest:[-28,-1],fest:[0,-27],beach:[3,48]}[t],a=r[0],o=r[1];for(let c=0;c<90;c++){let f=c*2.4,h=1.6+c*.085;if(a=r[0]+Math.cos(f)*h,o=r[1]+Math.sin(f)*h,Ft.vil.S.free(a,o,.7)&&!y.cr.some(d=>d.sp==="village"&&Math.hypot(d.x-a,d.z-o)<1.5)&&Ae(a,o)>-.4)break}n.live.push({id:i.id,x:+a.toFixed(2),z:+o.toFixed(2)}),Re(),y.closePanel(),Wn(),at("make");let l=y.cr.find(c=>c.mine&&c.live&&c.d.id===i.id);l&&e?(Qf(l),setTimeout(()=>{l.st="cheer",l.t=3,Ft.fx.burst(l.x,l.y+l.c.h,l.z,50,{shape:1,v:4,s:.26}),at("find"),y.toast(`${ln(ve(i.name),"이","가")} ${bi[t].n}에 살게 되었어요!`),y.check()},420)):y.check()}y.settle=xu;yn.chars=()=>{let i=y.S,t=y.open("내 캐릭터",{color:"#ffe6f0"}),e=jf(t);i.chars.length||e.append(P("p","","아직 만든 캐릭터가 없어요. 디자인 스튜디오에서 첫 친구를 만들어 봐요!"));let n=P("div","tiles");e.append(n),(y.space==="studio"||i.chars.length)&&n.append(P("button","tile",`<span class="em" style="--tc:#ffd9d2">${be("plus",38)}</span>새로 만들기`,()=>{at("tap"),yn.studio()})),i.chars.forEach(a=>{let o=P("button","tile","",()=>{at("tap"),yn.char(a)});o.append(On(a,a.id+a.ver,200),ve(a.name)),i.live.some(l=>l.id===a.id)&&o.append(P("small","","마을에 살아요")),n.append(o)}),e.append(P("h3","sec","친구 캐릭터")),e.append(P("p","hint","다른 기기에서 저장한 캐릭터 파일을 불러오면 축제에 함께 전시돼요."));let s=P("div","chips");s.style.marginTop="10px";let r=P("input");if(r.type="file",r.accept=".json,application/json",r.hidden=!0,r.onchange=async()=>{let a=r.files[0];if(!a)return;let o=null;try{a.size<2e5&&(o=Lo(JSON.parse(await a.text()).character))}catch{}if(!o){y.toast("캐릭터 파일이 아니에요. 다른 파일을 골라 주세요.");return}o.fid="f"+Date.now(),o.by=o.by||"다른 반 친구",i.friends.unshift(o),i.friends=i.friends.slice(0,12),y.friends=[o,...y.friends||[]].slice(0,3),Re(),Wn(),at("find"),y.toast(`${ln(ve(o.name),"이","가")} 축제 전시에 함께해요!`),yn.chars()},s.append(P("button","b",be("folder")+"캐릭터 파일 불러오기",()=>r.click()),r),e.append(s),i.friends.length){let a=P("div","tiles");a.style.marginTop="12px",e.append(a),i.friends.forEach(o=>{let l=P("button","tile","",()=>{at("tap"),yn.work(o)});l.append(On(o,o.fid,200),ve(o.name)),l.append(P("small","",ve(o.by))),a.append(l)})}};var Jo=i=>`<dl>${[["성격",i.trait],["좋아하는 것",i.like],["특별한 능력",i.power],["탄생 이야기",i.story],["관찰에서 상상으로",i.how]].filter(t=>t[1]).map(([t,e])=>`<dt>${t}</dt><dd>${ve(e)}</dd>`).join("")}</dl>`;yn.char=i=>{let t=y.S,e=y.open(ve(i.name||"이름 없는 친구"),{over:1,cls:"obsv",back:()=>yn.chars(),onClose:()=>{y.view.free(),y.view=null}}),n=y.split(e),s=y.view=new jn(n.stage,"#ffe6f0");s.set(i),s.fit(1.15),s.spin=.35;let r=t.live.find(l=>l.id===i.id);n.in.innerHTML=`<div class="intro" style="box-shadow:none;padding:0;width:auto;max-height:none">${Jo(i)||""}</div>${(i.from||[]).length?`<p class="hint" style="margin-top:8px">${i.from.map(l=>tn(l)&&tn(l).n).filter(Boolean).join(", ")}에서 태어났어요</p>`:""}`;let a=P("div","chips");a.style.marginTop="14px";let o=(l,c,f,h="")=>a.append(P("button","b sm "+h,be(l,22)+c,()=>{at("tap"),f()}));o("pen","고치기",()=>Ks(Ai(i)),"go"),r?(o("eye","보러 가기",()=>{y.closePanel();let l=y.cr.find(c=>c.live&&c.d.id===i.id);l&&Qf(l)},"sun"),o("home","쉬게 하기",()=>{t.live=t.live.filter(l=>l!==r),Re(),Wn(),yn.char(i),y.toast(`${ln(ve(i.name),"은","는")} 잠시 쉬어요.`)})):o("home","마을에 데려오기",()=>Jb(i),"sun"),o("copy","똑같이 하나 더",()=>{if(t.chars.length>=24){y.toast("캐릭터는 24명까지 저장할 수 있어요.");return}let l=Ai(i);l.id="c"+t.nid++,l.ver=1,l.name=(i.name+" 둘째").slice(0,12),t.chars.push(l),Re(),yn.chars()}),o("down2","파일로 저장",()=>{let l=Ai(i);l.by=t.nick||(y.slot?y.slot+"번 친구":""),Ho(`${i.name||"캐릭터"}.json`,new Blob([JSON.stringify({game:"character-village",character:l})],{type:"application/json"})),y.toast("캐릭터 파일을 저장했어요.")}),o("trash","지우기",()=>y.ask(`${ln(ve(i.name),"을","를")} 지울까요? 되돌릴 수 없어요.`,"지우기","그대로 둘래요",()=>{t.chars=t.chars.filter(l=>l!==i),t.h.forEach(l=>{l.ch===i.id&&delete l.ch}),Re(),Wn(),yn.chars()})),n.in.append(a)};var Jb=i=>{let t=y.ask("어디에서 살게 할까요?","닫기"),e=_e(".row",t);for(let n of["beach","fest","forest","street","plaza"])e.prepend(P("button","b sm sun",bi[n].n,()=>{t.remove(),xu(i,n,!0)}))},Fm=["#ffe6cf","#ffdcb8","#f5c79a","#dca271","#a86f48","#7a4a2f","#c8f0d8","#dccfff","#bfe6ff"],Om=["#6b4632","#2f2850","#a8622f","#e8a23f","#ffe08a","#ff7a8a","#8b6be0","#4aa8ea","#3fb37f","#f4f1fa"],wa=["#ff8f6b","#ff5f6d","#ffd23f","#5fbf6b","#4fc3e8","#4a7fe0","#8b6be0","#ff8fc0","#ffffff","#3a3550"];yn.avatar=({first:i}={})=>{let t=y.S,e=Ai(t.avatar||Xf());e.parts=e.parts.map(Rf);let n=t.nick||"",s="hair",r=u=>e.parts.find(v=>v.k===u),a=y.open(i?"나는 어떤 모습일까요?":"내 모습 바꾸기",{over:1,cls:"ed",back:()=>{i?(y.closePanel(!0),y.setMode("title"),y.redrawTitle()):y.closePanel()},onClose:()=>{y.view.free(),y.view=null}}),o=y.split(a),l=y.view=new jn(o.stage,"#d9f4ec");o.in.style.padding="14px";let c=()=>{let u=r("cloth");r("body").c=u&&!/pants|cape|scarf/.test(u.t)?u.c:r("legs").c,l.set(e),l.fit(1.12)},f=P("div","tabs");o.side.prepend(f);let h=(u,v,A,b,E)=>{let M=r(u);e.parts=e.parts.filter(_=>_.k!==u),v&&e.parts.push(fn(u,v,A||(M&&u!=="hat"?M.c:void 0),b,E||(M?{s:M.s}:{}))),c(),p(),at("pop")},d=(u,v,A,b)=>{let E=P("div","parts");v&&E.append(P("button",r(u)?"":"on",`<span style="width:68px;height:68px;display:grid;place-items:center">${be("close",34)}</span>없음`,()=>h(u))),A.forEach(M=>{let _=r(u),S=Ce[u].P[M],L=rs(S.by),C=P("button",(_&&_.t===M?"on":"")+(L?"":" lk"),"",()=>{if(!L){at("off"),y.toast(Js(S.by));return}h(u,M,null,null,b&&b(M))}),B=P("img");B.alt="",An.part(B,u,M),C.append(B,S.n),L||C.insertAdjacentHTML("beforeend",be("lock",18)),E.append(C)}),o.in.append(E)},m=(u,v,A,b)=>{o.in.append(P("h3","sec",u));let E=P("div","pal");v.forEach(M=>{let _=P("button",A===M?"on":"","",()=>{b(M),c(),p(),at("pick")});_.style.background=M,_.setAttribute("aria-label",u),E.append(_)}),o.in.append(E)},p=()=>{if(f.innerHTML="",[["hair","머리"],["face","얼굴"],["cloth","옷"],["hat","모자"],["name","별명"]].forEach(([u,v])=>f.append(P("button",s===u?"on":"",v,()=>{s=u,at("tap"),p()}))),o.in.innerHTML="",s==="hair"&&(d("hair",1,Object.keys(Ce.hair.P)),r("hair")&&m("머리 색",Om,r("hair").c,u=>r("hair").c=u)),s==="face"&&(m("피부 색",Fm,r("head").c,u=>["head","arms"].forEach(v=>r(v).c=u)),o.in.firstChild.style.marginTop="0",o.in.append(P("h3","sec","눈")),d("eyes",0,["dot","round","spark","smile","sleepy","closed","star"]),o.in.append(P("h3","sec","입")),d("mouth",0,["smile","open","cat","oh","flat","grin"])),s==="cloth"&&(d("cloth",1,["tee","skirt","pants","cape","scarf","suit","apron"]),r("cloth")&&m("옷 색",wa,r("cloth").c,u=>r("cloth").c=u),m("바지 색",wa,r("legs").c,u=>r("legs").c=u),m("신발 색",wa,r("legs").c2,u=>r("legs").c2=u)),s==="hat"&&(d("hat",1,["cap","beanie","party","beret","straw","crown","top","wreath","umb","chef","mushroom","acorn"]),r("hat")&&m("모자 색",wa,r("hat").c,u=>r("hat").c=u)),s==="name"){let u=P("label","",'<span class="sec" style="display:block;margin-top:0">마을에서 부를 별명</span>'),v=P("input");v.type="text",v.maxLength=8,v.value=n,v.placeholder="예: 별사탕",v.autocomplete="off",v.oninput=()=>{n=v.value,g()},u.append(v),o.in.append(u,P("p","hint","진짜 이름은 쓰지 않아요."))}g()};o.foot.append(P("button","b sm",be("rotr")+"섞어 보기",()=>{let u=A=>A[Math.random()*A.length|0],v=u(Fm);["head","arms"].forEach(A=>r(A).c=v),h("hair",u(Object.keys(Ce.hair.P)),u(Om)),h("eyes",u(["dot","round","spark","smile"])),h("cloth",u(["tee","skirt","pants"]),u(wa)),r("legs").c=u(wa),c(),p()}));let x=P("button","b go","",()=>{if(!n.trim()&&s!=="name"){s="name",at("tap"),p(),_e("input",o.in).focus();return}t.nick=n.trim(),t.avatar=e,at("done"),Im("cme"),Re(1),i?(y.closePanel(!0),y.enterVillage()):(qo(e),y.closePanel())});o.foot.append(x);let g=()=>{let u=!n.trim();x.innerHTML=u?s==="name"?"별명을 적어요":"다음":i?"마을로 가기":"이 모습으로 할래요",x.disabled=u&&s==="name",x.classList.toggle("pulse",!x.disabled)};c(),p()};var Gi=y.pages||(y.pages={}),vu=i=>{let t=P("div","bd");return i.append(t),t},hi=Math.PI,bs=null,Ko=null,th=null,km=!1,bu=!1,Kb=()=>{try{return localStorage.getItem("baeum-music")!=="0"}catch{return!0}};async function Vm(i){km=i,window.__cvQuiet=i;let t=window.BaeumMusic,e=ma();if(!t||!e||!t.songs["character-village-fest"]){window.__cvQuiet=!1;return}if(i&&!th)try{th=t.load(e,await t.render("character-village-fest"))}catch{return}Qo()}function Qo(){let i=ma(),t=km&&th&&Kb()&&!bu&&!document.hidden;if(i){if(t&&!bs)Ko=i.createGain(),Ko.gain.setValueAtTime(0,i.currentTime),Ko.gain.linearRampToValueAtTime(.25,i.currentTime+.8),bs=i.createBufferSource(),bs.buffer=th,bs.loop=!0,bs.connect(Ko).connect(i.destination),bs.start();else if(!t&&bs){let e=Ko,n=bs;bs=null,e.gain.cancelScheduledValues(i.currentTime),e.gain.setValueAtTime(.25,i.currentTime),e.gain.linearRampToValueAtTime(0,i.currentTime+.3),setTimeout(()=>{try{n.stop(),e.disconnect()}catch{}},400)}}}y.bgm=Qo;addEventListener("baeum-menu-open",()=>{bu=!0,Qo()});addEventListener("baeum-menu-close",()=>{bu=!1,Qo()});document.addEventListener("visibilitychange",Qo);Gi.entry=()=>{let i=y.S,t=y.open("축제 출품 접수대",{color:"#f3e6ff"}),e=vu(t);if(!i.chars.length){e.append(P("p","","아직 만든 캐릭터가 없어요. 디자인 스튜디오에서 만들고 오면 출품할 수 있어요."));let a=P("div","chips");a.style.marginTop="14px",a.append(P("button","b go",be("door")+"스튜디오로 가기",()=>{at("tap"),y.closePanel(),y.warpTo("studio")})),e.append(a);return}e.append(P("p","hint","축제에 전시할 캐릭터를 골라요. 4명까지 출품할 수 있어요."));let n=P("div","tiles");n.style.marginTop="10px",e.append(n),i.chars.forEach(a=>{let o=P("button","tile"+(i.entry.includes(a.id)?" sel":""),"",()=>{let l=i.entry.indexOf(a.id);if(l>=0)i.entry.splice(l,1);else{if(i.entry.length>=4){y.toast("네 명까지 출품할 수 있어요."),at("off");return}i.entry.push(a.id)}at("pick"),Re(),Wn(),y.check(),Gi.entry()});o.append(On(a,a.id+a.ver,200),ve(a.name)),o.append(P("small","",i.entry.includes(a.id)?'<b style="color:#a83228">출품했어요</b>':a.story?"소개 카드 있음":"소개 카드가 비었어요")),n.append(o)});let s=P("div","go2");s.append(P("button","b","소개 카드 쓰기",()=>{at("tap"),Gi.chars()}));let r=P("button","b go",i.entry.length?"전시된 모습 보기":"캐릭터를 골라 주세요",()=>{at("make"),y.closePanel();let a=y.cr.find(o=>o.show);a&&y.warpNear(a)});r.disabled=!i.entry.length,s.append(r),t.append(s)};var jb=["형태가 재미있어요","색이 잘 어울려요","표정이 살아 있어요","이야기가 재미있어요","관찰한 특징이 보여요","세상에 하나뿐이에요"];Gi.work=i=>{let t=y.S,e=i.ch,n=e||i,s=i.fid||i.id,r=e?zi.find(g=>g.id===i.by).n:i.by,a=t.cards[s],o=new Set(a?a.c:[]),l=y.open(ve(n.name||"이름 없는 작품"),{over:1,cls:"obsv",onClose:()=>{y.view.free(),y.view=null}}),c=y.split(l),f=y.view=new jn(c.stage,"#efe4ff");f.set(n),f.fit(1.15),f.spin=.4,c.in.innerHTML=`<p class="hint">${ve(r)}의 작품</p><div class="intro" style="box-shadow:none;padding:0;width:auto;max-height:none">${e?`<dl><dt>관찰한 것</dt><dd>${i.from}</dd><dt>좋아하는 것</dt><dd>${i.like}</dd><dt>상상</dt><dd>${i.how}</dd></dl>`:Jo(n)}</div>`,c.in.append(P("h3","sec","어떤 점이 마음에 남았나요?"));let h=P("div","chips");jb.forEach(g=>h.append(P("button","chip"+(o.has(g)?" on":""),g,function(){o.has(g)?o.delete(g):o.add(g),this.classList.toggle("on"),at("tap"),x()}))),c.in.append(h);let d=P("label","",'<span class="sec" style="display:block">한마디 (쓰고 싶을 때만)</span>'),m=P("input");m.type="text",m.maxLength=40,m.placeholder="예: 귀가 우산이라 비를 좋아할 것 같아요",m.value=a&&a.m||"",d.append(m),c.in.append(d);let p=P("button","b go","감상 카드 남기기",()=>{t.cards[s]={c:[...o],m:m.value.trim(),n:n.name,by:r,t:Date.now()},y.closePanel(),at("item");let g=y.cr.find(u=>u.d===i);g&&(g.st="cheer",Ft.fx.burst(g.x,g.y+g.c.h+.2,g.z,22,{cs:["#ff8fa8","#ffd23f"],shape:1,v:2.5})),y.toast(`${ve(r)}에게 감상 카드를 전했어요!`),y.check()});c.foot.append(p);let x=()=>{p.disabled=!o.size,p.classList.toggle("pulse",!!o.size)};x()};var bt=null,Ms=new F,Ss=new F;Gi.festival=()=>{let i=y.S;if(!i.entry.length){y.ask("축제에 나갈 캐릭터가 아직 없어요. 접수대에서 먼저 출품해 볼까요?","출품하러 가기","닫기",()=>Gi.entry());return}if(!i.fest){zm(["open","parade","show","talk","end"]);return}let t=y.open("캐릭터 축제",{color:"#f3e6ff"}),e=vu(t),n=P("div","tiles");e.append(n),[["처음부터 열기","개막부터 마무리까지","star",["open","parade","show","talk","end"]],["퍼레이드","모두 함께 행진","face",["parade"]],["패션쇼","무대에서 뽐내기","eye",["show"]],["소개 발표","이야기 들려주기","talk",["talk"]]].forEach(([s,r,a,o])=>n.append(P("button","tile",`<span class="em" style="--tc:#e2dcff">${be(a,36)}</span>${s}<small>${r}</small>`,()=>{at("tap"),y.closePanel(),zm(o)})))};function zm(i){let t=y.S;y.fade(()=>{y.closePanel(!0),y.setMode("fest");let e=y.cr.filter(l=>l.show),n=y.cr.filter(l=>l.ty==="work"),s=y.cr.filter(l=>l.ty==="friend"),r=y.cr.filter(l=>l.ty==="npc"),a=[...e,...s,...n,...r];bt={L:i,i:-1,t:0,mine:e,wk:n,fr:s,np:r,all:a,cam:0,sky:[Ft.sky.h,Ft.sky.w],sv:a.map(l=>[l,{x:l.x,y:l.y,z:l.z,ry:l.ry,ry0:l.ry0,fix:l.fix,st:l.st,hide:l.hide,ctl:l.ctl}])},Ft.player.hide=1,Ft.player.sit=null,y.hold=1,Jf("sun"),Ft.sky.h=17.2,a.forEach(l=>{l.go=null}),Ms.set(0,9,-20),Ss.set(0,3,-45),Ft.cam.position.copy(Ms);let o=P("div");o.id="fst",document.body.append(o),bt.u=o,y.camAt=l=>{bt.cf&&bt.cf(l),Ft.cam.position.lerp(Ms,Math.min(1,l*bt.k)),yu.lerp(Ss,Math.min(1,l*bt.k*1.4)),Ft.cam.lookAt(yu),bt.f&&bt.f(l)},bt.k=2.4,yu.copy(Ss),Vm(!0),Ta()})}var yu=new F;y.fest=()=>bt;function Ta(){clearTimeout(bt.to),bt.i++;let i=bt.L[bt.i];if(bt.f=bt.cf=null,!i)return Qb();bt.t=y.t,{open:t2,parade:e2,show:n2,talk:i2,end:s2}[i]()}function Qb(){let i=y.S;y.fade(()=>{for(let[e,n]of bt.sv)Object.assign(e,n);bt.u.remove(),Ft.player.hide=0,y.hold=0,y.camAt=null,Ft.sky.h=bt.sky[0],Ft.sky.w="sun",bt=null;let t=Ft.player;t.x=0,t.z=-24.5,t.y=.1,t.ry=hi,t.yaw=0,t.pitch=.34,t.look.set(0,1.3,-24.5),Vm(!1),y.setMode("play"),y.S.gal||(y.S.gal=1,y.toast("부스에서 다른 친구의 작품을 감상해 봐요!",{ms:4200}),y.toast("포토존에서 기념사진도 찍을 수 있어요.",{ms:3600})),y.check()})}var tl=(i,t=[],e)=>{if(bt.u.innerHTML="",e&&bt.u.append(e),i&&bt.u.append(P("p","cap",i)),t.length){let n=P("div","row");t.forEach(([s,r,a])=>n.append(P("button","b "+(a||"sm"),s,()=>{at("tap"),r()}))),bt.u.append(n)}},ii=(i,t,e,n,s,r="idle")=>{i.fix=1,i.x=t,i.y=e,i.z=n,i.ry=s,i.st=r,i.go=null,i.busy=0,i.ctl=i.ctl0||(()=>{})},Gm=(i,t,e,n=60)=>{Ft.fx.burst(i,t,e,n,{v:7,s:.42,life:1.7,shape:1,g:-3,up:0,cs:[["#ffd23f","#fff6c0"],["#ff8fa8","#ffd9e2"],["#8fdcff","#e2f6ff"],["#b08cf0","#ffd23f"],["#7ce0a8","#fff"]][Math.random()*5|0]}),at("boom")},el=(i=5)=>{for(let t=0;t<i;t++)Ft.fx.one(Math.random()*26-13,7+Math.random()*3,-36+Math.random()*16-8,Math.random()-.5,-.5,Math.random()-.5,["#ff8fa8","#ffd23f","#8fdcff","#b5f0a0","#cdb5ff"][Math.random()*5|0],.24,5,2,-2)},Mu=()=>bt.np.forEach((i,t)=>{if(i.d.id==="pangpang")return;let e=t%2?1:-1,n=t>>1;ii(i,e*(3.3+n%2*1.3),0,-45.2-n*1.35,-e*hi/2,"idle"),i.ctl=s=>{s.st=bt.cheer>y.t?"cheer":Math.sin(y.t*.7+t)>.6?"wave":"idle"}}),jo=()=>[...bt.fr,...bt.wk];function t2(){Ft.sky.h=17.2;let i=bt.np.find(n=>n.d.id==="pangpang");Mu(),ii(i,-3.4,1.05,-52.4,.25,"talk"),bt.mine.forEach((n,s)=>ii(n,(s-(bt.mine.length-1)/2)*2.1+.4,1.05,-53.4,0,"wave")),jo().forEach((n,s)=>{let r=jo().length;ii(n,(s-(r-1)/2)*1.35,.02,-49.6+(Math.abs(s-(r-1)/2)<1.6?9.6:0)+s%2*.5,Math.abs(s-(r-1)/2)<1.6?hi:0,"idle")}),bt.wk.concat(bt.fr).forEach((n,s)=>{let r=s%2?1:-1,a=s>>1;ii(n,r*(6.2+a*1.5),.02,-47.6+a*.7,hi*0-r*.5+hi,"idle")});let t=0,e=0;at("start"),bt.cf=()=>{let n=y.t-bt.t;Ms.set(Math.sin(n*.22)*5,3.4+Math.max(0,3.4-n*.9),innerWidth<innerHeight?-37:-42.5),Ss.set(0,2.6,-54)},bt.f=()=>{let n=y.t-bt.t;el(1),n>e&&(e+=.85,n<9&&Gm(Math.random()*16-8,9+Math.random()*3,-60)),n>3.2&&!t&&(t=1,i.st="cheer",bt.cheer=y.t+3,at("clap"))},tl(`${y.S.nick?ve(y.S.nick)+"의 마을에서 ":""}캐릭터 축제를 시작합니다!`,[["다음",Ta,"go"]])}function e2(){Ft.sky.h=17.9;let i=[...bt.mine,...jo(),...bt.np],t=i.length,e=52,n=.8,s=0,r=0,a=0;i.forEach((c,f)=>{ii(c,0,.1,0,0,"walk")});let o=(c,f,h=0)=>[Math.cos(f)*(12.5+h),-36+Math.sin(f)*(7.6+h)];bt.f=c=>{s=y.t-bt.t;let f=2*hi,h=Math.min(.36,f/t);i.forEach((d,m)=>{let p=hi/2+.5-s/e*f*1.9+m*h*0- -m*h,[x,g]=o(d,p),[u,v]=o(d,p-.03);d.x=x,d.z=g,d.ry=Math.atan2(u-x,v-g),d.st=Math.floor(s*.5+m*1.7)%7===3?"cheer":Math.floor(s*.4+m)%5===2?"dance":"walk"}),el(1),a-=c,a<0&&(a=6,at("clap"))},bt.cf=()=>{let c=bt.mine[(r-1+bt.mine.length*9)%bt.mine.length],f=innerWidth<innerHeight?1.4:1;if(r===0)Ms.set(0,8.6*f,-19.5+(f>1?4:0)),Ss.set(0,.6,-37);else{let h=Math.cos(c.ry+.5),d=Math.sin(c.ry+.5),m=c.c.h;Ms.set(c.x+d*4.2*f,m*.7+1.1,c.z+h*4.2*f),Ss.set(c.x,m*.62-.25,c.z)}};let l=()=>tl(r?`${ve(bt.mine[(r-1)%bt.mine.length].d.name)}의 행진!`:"모두 함께 마을 행진을 해요!",[[r?"넓게 보기":"내 캐릭터 가까이 보기",()=>{r=r?r<bt.mine.length?r+1:0:1,bt.k=r?4:2.4,l()}],["꽃가루 뿌리기",()=>{let c=r?bt.mine[r-1]:{x:0,z:-36,y:0};for(let f=0;f<3;f++)Ft.fx.burst(c.x+(r?0:f*6-6),r?2.6:4,c.z,40,{shape:2,v:r?3.4:6,s:.26,life:3,g:-3});at("boom")},"sm sun"],["다음",()=>{bt.k=2.4,Ta()},"sm go"]]);l()}var Hm=[["wave","손 흔들기"],["twirl","빙글 돌기"],["dance","춤추기"],["cheer","만세"],["pose","멋진 자세"]];function n2(){Ft.sky.h=18.8,Mu();let i=bt.np.find(s=>s.d.id==="pangpang");ii(i,-5.4,1.05,-52.4,.6,"talk"),jo().forEach((s,r)=>{let a=r%2?1:-1,o=r>>1;ii(s,a*(6.6+o*1.1),.02,-46+o*1.1,-a*hi/2-a*.2,"idle"),s.ctl=l=>{l.st=bt.cheer>y.t?"cheer":"idle"}});let t=0;bt.mine.forEach(s=>s.hide=1);let e=bt.mine,n=()=>{let s=e[t];e.forEach(f=>f.hide=f!==s),ii(s,0,1.05,-55.5,0,"walk");let r=y.t,a="pose",o=0;bt.k=3;let l=innerWidth<innerHeight?1.5:1;bt.f=()=>{let f=y.t-r,h=Math.min(-44.6,-55.5+f*2.6);s.z=h,h<-44.7?s.st="walk":(o||(o=1,at("clap"),bt.cheer=y.t+2.6,Ft.fx.burst(0,3,-45,50,{shape:2,v:5,s:.24,life:3,g:-3})),s.st=a,s.ry=a==="twirl"?0:Math.sin(y.t*.8)*.35),el(Math.random()<.25?1:0)},bt.cf=()=>{let f=s.c.h;Ms.set(Math.sin(y.t*.3)*1.2,1.05+f*.62+.7,Math.max(-40.6,s.z+4.2*l)+(l>1?1.4:0)),Ss.set(0,1.05+f*.5-.45,s.z)};let c=()=>{tl(`${ve(s.d.name)}! ${s.d.trait?ve(s.d.trait):"세상에 하나뿐인 모습"}`,[...Hm.map(([f,h])=>[h,()=>{a=f,bt.cheer=y.t+1.6,at("clap"),Ft.fx.burst(0,1.6+s.c.h,-44.6,16,{shape:1,v:3}),c()},"sm"+(a===f?" on":"")]),[t<e.length-1?"다음 친구":"다음",()=>{t++,t<e.length?n():(e.forEach(f=>f.hide=0),Ta())},"sm go"]])};c()};n()}function i2(){Ft.sky.h=19.1,Mu();let i=bt.np.find(s=>s.d.id==="pangpang");ii(i,-5.6,1.05,-52.4,.6,"idle"),jo().forEach((s,r)=>{let a=r%2?1:-1,o=r>>1;ii(s,a*(6.6+o*1.1),.02,-46+o*1.1,-a*hi/2,"idle")});let t=0,e=bt.mine,n=()=>{let s=e[t],r=s.d;e.forEach(m=>m.hide=m!==s),ii(s,0,1.05,-51,0,"talk"),bt.k=2.4;let a=innerWidth<innerHeight,o=innerHeight<480;bt.cf=()=>{let m=s.c.h,p=a?6.4:o?4.2:5.4;Ms.set(a?0:o?1.9:1.1,1.05+m*.7+.6,-51+p),Ss.set(a?0:o?1.9:0,1.05+m*.5-(a?1.35:o?.7:1.15),-51)},bt.f=()=>{el(Math.random()<.12?1:0)};let l=P("div","intro",`<h3>${ve(r.name)}</h3>${Jo(r)}`);!r.trait&&!r.like&&!r.power&&!r.story&&l.append(P("p","","아직 비밀이 많은 친구예요. 소개 카드를 쓰면 여기에서 들려줄 수 있어요."));let c=0,f=y.praise(r).slice(0,3),h=["momo","eun","bangbang"].map(m=>zi.find(p=>p.id===m)),d=()=>tl("",[c<3?["박수 치고 감상 듣기",()=>{at("clap"),bt.cheer=y.t+2,s.st="bow",setTimeout(()=>{bt&&(s.st="talk")},1400);let m=P("p","",`<b style="font-weight:400;color:var(--coral2)">${h[c].n}</b> ${ve(f[c]||"또 보고 싶어!")}`);l.append(m),c++,d(),l.scrollTop=9999},"sm sun"]:null,[t<e.length-1?"다음 친구":"다음",()=>{t++,t<e.length?n():(e.forEach(m=>m.hide=0),Ta())},"sm go"]].filter(Boolean),l);d()};n()}function s2(){let i=y.S;Ft.sky.h=20.6;let t=[...bt.mine,...bt.fr,...bt.np,...bt.wk].filter(Boolean);t.forEach((s,r)=>{if(s.hide=0,bt.mine.includes(s)){let o=bt.mine.indexOf(s);ii(s,(o-(bt.mine.length-1)/2)*2.1,1.05,-52.3,0,"cheer")}else{let o=t.filter(m=>!bt.mine.includes(m)),l=o.indexOf(s),c=Math.ceil(o.length/2),f=l<c?0:1,h=l%c,d=f?o.length-c:c;ii(s,(h-(d-1)/2)*(f?1.62:1.55),f?1.05:.02,f?-55:-46.9-Math.abs(h-(d-1)/2)*.18,0,"cheer"),!f&&Math.abs(s.x)<1.9&&(s.x=s.x<0?-2.1-h%2*.3:2.1+h%2*.3)}s.ctl=o=>{o.st=Math.floor(y.t*.5+r)%3?"cheer":"dance"}});let e=0,n=innerWidth<innerHeight;bt.k=1.8,bt.cf=()=>{let s=y.t-bt.t;Ms.set(Math.sin(s*.25)*2.5,3.6,n?-31:-37.5),Ss.set(0,n?3.4:2.9,-53)},bt.f=()=>{let s=y.t-bt.t;el(1),s>e&&s<16&&(e+=.6,Gm(Math.random()*20-10,9+Math.random()*4,-62,70))},at("start"),i.fest++,i.hist.push({k:"fest",t:Date.now(),n:bt.mine.map(s=>s.d.name)}),i.hist.length>40&&i.hist.shift(),Re(),setTimeout(()=>{bt&&bt.L[bt.i]==="end"&&qm(s=>Xm(s,"축제를 마치며"))},4200),tl("서로 달라서 더 멋진 축제였어요!",[["축제 마치기",Ta,"go"]])}var Wm=async()=>await ga("p"+y.slot)||[];async function Xm(i,t){let e=await Wm();e.length>=24&&e.splice(1,1),e.push({u:i,cap:t,t:Date.now()}),await $s("p"+y.slot,e)||y.warn()}function qm(i,t,e){let n=y.after;y.after=()=>{y.after=n;let s=Ft.ren.domElement,r=s.width/innerWidth,a=t||{x:0,y:0,w:innerWidth,h:innerHeight},o=Math.min(1100,a.w*r),l=o*a.h/a.w,c=document.createElement("canvas");c.width=o,c.height=l;let f=c.getContext("2d");f.drawImage(s,a.x*r,a.y*r,a.w*r,a.h*r,0,0,o,l),e&&$m(f,o,l,e),i(c.toDataURL("image/webp",.84))}}var r2=[["none","테두리 없음"],["white","하얀 사진"],["star","별 가득"],["flower","꽃밭"],["fest","축제 깃발"]];function a2(i,t,e,n,s=5,r=.48){i.beginPath();for(let a=0;a<s*2;a++){let o=a*hi/s-hi/2,l=a%2?n*r:n;i.lineTo(t+Math.cos(o)*l,e+Math.sin(o)*l)}i.closePath()}function $m(i,t,e,n){let s=Math.min(t,e)/100;if(i.save(),n==="white")i.strokeStyle="#fff",i.lineWidth=s*7,i.strokeRect(s*3.5,s*3.5,t-s*7,e-s*7),i.fillStyle="#fff",i.fillRect(0,e-s*15,t,s*15),i.fillStyle="#322b5f",i.font=`${s*7}px Jua,sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("캐릭터 빌리지"+(y.S.nick?", "+y.S.nick:""),t/2,e-s*7.6);else if(n==="star"||n==="flower"){i.strokeStyle=n==="star"?"#8b6be0":"#7cc46b",i.lineWidth=s*4,i.strokeRect(s*2,s*2,t-s*4,e-s*4);let r=n==="star"?["#ffd23f","#ff8fa8","#8fdcff"]:["#ff9fae","#fff","#ffd23f"],a=Math.round((t+e)/s/11);for(let o=0;o<a;o++){let l=o/a*(t+e)*2,c,f;l<t?(c=l,f=s*3):l<t+e?(c=t-s*3,f=l-t):l<t*2+e?(c=t-(l-t-e),f=e-s*3):(c=s*3,f=e-(l-2*t-e));let h=s*(4+o%3*1.4);if(i.fillStyle=r[o%3],i.strokeStyle="#322b5f",i.lineWidth=s*.6,n==="star")a2(i,c,f,h);else{i.beginPath();for(let d=0;d<5;d++){let m=d*hi*.4+o;i.moveTo(c+Math.cos(m)*h*.55+h*.5,f+Math.sin(m)*h*.55),i.arc(c+Math.cos(m)*h*.55,f+Math.sin(m)*h*.55,h*.5,0,7)}}i.stroke(),i.fill(),n==="flower"&&(i.beginPath(),i.arc(c,f,h*.36,0,7),i.fillStyle=o%3===2?"#ff8f6b":"#ffd23f",i.fill())}}else if(n==="fest"){i.strokeStyle="#8b6be0",i.lineWidth=s*4,i.strokeRect(s*2,s*2,t-s*4,e-s*4);let r=Math.round(t/s/10);for(let a=0;a<r;a++){let o=(a+.5)*t/r,l=s*4+Math.sin(hi*(a+.5)/r)*s*8;i.fillStyle=["#ff6f7f","#ffd23f","#5bb8f0","#7ccf6b","#b08cf0"][a%5],i.beginPath(),i.moveTo(o-t/r*.42,l),i.lineTo(o+t/r*.42,l),i.lineTo(o,l+s*10),i.fill()}i.fillStyle="#8b6be0",i.fillRect(0,e-s*12,t,s*12),i.fillStyle="#fff",i.font=`${s*7}px Jua,sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("캐릭터 축제",t/2,e-s*6)}i.restore()}Gi.photo=()=>Ym(!0);Gi.snap=()=>Ym(!1);function Ym(i){let t=y.S,e=Ft.player;y.panel&&y.closePanel(!0);let n={x:e.x,y:e.y,z:e.z,ry:e.ry,yaw:e.yaw,pitch:e.pitch,dist:e.dist},s=t.chars.slice(-2).map(b=>b.id),r="wave",a=i?"fest":"none",o="pose",l=0,c=[],f=()=>{c.splice(0).forEach(b=>{y.cr.splice(y.cr.indexOf(b),1),b.c.free()}),s.forEach((b,E)=>{let M=t.chars.find(O=>O.id===b);if(!M)return;let _=E%2?1:-1,S=(E>>1)+1,L=e.ry,C=e.x+Math.cos(L)*_*S*1.25,B=e.z-Math.sin(L)*_*S*1.25,G=y.addTmp(M,C,y.space==="village"?Ae(C,B)+(i?.15:0):0,B,L);c.push(G)}),h()},h=()=>{e.emo=r,e.st=r,c.forEach(b=>{b.st=r})},d=y.cr.filter(b=>b.mine&&!b.fix&&Math.hypot(b.x-e.x,b.z-e.z)<4||!1);d.forEach(b=>b.hide=1),y.setMode("shot"),i?(e.x=Mr.x+Math.sin(Mr.ry)*.55,e.z=Mr.z+Math.cos(Mr.ry)*.55,e.y=.17,e.ry=Mr.ry,e.yaw=Mr.ry,e.pitch=.14,e.dist=innerWidth<innerHeight?7:5.6):(e.ry=e.yaw,e.pitch=Math.min(e.pitch,.3),e.dist=Math.min(e.dist,6)),e.sit=null,e.look.set(e.x,e.y+1.2,e.z),f();let m=P("canvas","frame"),p=P("div");p.id="fst",document.body.append(m,p);let x,g=()=>{let b=innerHeight<480&&innerWidth>innerHeight;p.style.cssText=b?"left:auto;right:0;width:310px;max-height:calc(100% - 62px);overflow:auto;padding:6px 10px 10px":"";let E=b?10:p.offsetHeight+8,M=b?10:66,_=b?330:0,S=innerWidth-20-_,L=innerHeight-M-E,C=S<L&&L/S>1.25?1.25:L/S;L=S*C,S/L>1.6&&(S=L*1.6),x={x:(innerWidth-_-S)/2,y:M+(innerHeight-M-E-L)/2,w:S,h:L},m.width=S,m.height=L,m.style.cssText=`position:fixed;z-index:13;pointer-events:none;left:${x.x}px;top:${x.y}px;width:${S}px;height:${L}px;box-shadow:0 0 0 3px #fff,0 0 0 2000px rgba(50,43,95,.45);border-radius:4px`,$m(m.getContext("2d"),S,L,a);let B=x.y+x.h/2-innerHeight/2;Ft.cam.setViewOffset(innerWidth,innerHeight,_/2,-B,innerWidth,innerHeight)},u=()=>{Ft.cam.clearViewOffset(),m.remove(),p.remove(),removeEventListener("resize",g),c.forEach(b=>{y.cr.splice(y.cr.indexOf(b),1),b.c.free()}),d.forEach(b=>b.hide=0),e.emo=null,Object.assign(e,n),y.esc=v,y.setMode("play"),y.check()},v=y.esc;y.esc=()=>{let b=_e("#ask");b?b.close():u()};let A=()=>{p.innerHTML="";let b=P("div","row");[["pose","자세"],["frame","테두리"],["team","함께 찍기"]].forEach(([_,S])=>b.append(P("button","chip"+(o===_?" on":""),S,()=>{o=_,at("tap"),A()})));let E=P("div","row");E.style.cssText="max-width:min(860px,100%);max-height:112px;overflow:auto;touch-action:pan-y;padding:2px",o==="pose"&&[...Hm,["sit","앉기"]].forEach(([_,S])=>E.append(P("button","b sm"+(r===_?" on":""),S,()=>{r=_,h(),at("pop"),A()}))),o==="frame"&&r2.forEach(([_,S])=>E.append(P("button","b sm"+(a===_?" on":""),S,()=>{a=_,at("pop"),A()}))),o==="team"&&(t.chars.length||E.append(P("p","cap","아직 만든 캐릭터가 없어요.")),t.chars.forEach(_=>E.append(P("button","b sm"+(s.includes(_.id)?" on":""),ve(_.name),()=>{let S=s.indexOf(_.id);S>=0?s.splice(S,1):(s.length>3&&s.shift(),s.push(_.id)),f(),at("pop"),A()}))));let M=P("div","row");M.append(P("button","b sm",be("back",22)+"그만 찍기",()=>{at("off"),u()}),P("button","b go",be("photo")+"찰칵!",()=>{l||(l=1,qm(async _=>{at("shot");let S=_e("#flash");S.classList.remove("on"),S.offsetWidth,S.classList.add("on"),await Xm(_,i?"축제 포토존에서":{village:"마을에서",home:"우리 집에서",studio:"스튜디오에서"}[y.space]),i&&t.shots++,t.snaps=(t.snaps||0)+1,Re();let L=C=>{C.src=_};y.toast("사진을 앨범에 넣었어요!",{img:L}),l=0},x,a))})),innerWidth>innerHeight&&innerWidth>640?(M.prepend(...b.childNodes),p.append(E,M)):p.append(E,b,M),g()};A(),addEventListener("resize",g)}var _u=i=>{let t=new Date(i);return`${t.getMonth()+1}월 ${t.getDate()}일`};Gi.album=async()=>{let i=y.S,t=y.open("창작 활동 앨범",{color:"#eef8de",back:()=>Gi.menu()}),e=vu(t);i.seenAlbum=1;let n=await Wm();if(y.panel!==t)return;let s=(d,m="")=>{let p=P("div","pg",`<h3 style="color:${m||"var(--coral2)"}">${d}</h3>`);return e.append(p),p},r=s(`${ve(i.nick||"나")}의 캐릭터 세상`),a=P("div");a.style.cssText="display:flex;gap:16px;align-items:center;flex-wrap:wrap";let o=On(i.avatar,"me"+JSON.stringify(i.avatar.parts.map(d=>d.t+d.c+d.c2)),220,"",{st:"wave"});o.style.width="130px",a.append(o,P("p","",`관찰한 친구 ${Object.keys(i.obs).length}명<br>만든 캐릭터 ${i.chars.length}명<br>연 축제 ${i.fest}번<br>감상한 작품 ${Object.keys(i.cards).length}개`)),r.append(a);let l=P("button","b sm sun",be("down2",22)+"한 장으로 저장",()=>{at("tap"),o2(n)});l.style.marginTop="12px",r.append(l),r=s("1. 찾고 관찰했어요","#1f7a6b");let c=Object.keys(i.obs).map(tn).filter(Boolean);if(!c.length)r.append(P("p","hint","아직 관찰한 친구가 없어요."));else{let d=P("div","tiles");c.forEach(m=>{let p=i.obs[m.id],x=P("div","tile");x.style.boxShadow="inset 0 0 0 2px var(--line)",x.append(On(m.ch,m.id,200),m.n,P("small","",(p.feel||[]).join(", "))),d.append(x)}),r.append(d)}r=s("2. 상상하고 만들었어요"),i.chars.length||r.append(P("p","hint","아직 만든 캐릭터가 없어요.")),i.chars.forEach(d=>{let m=P("div");m.style.cssText="display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:2px dashed var(--line)";let p=On(d,d.id+d.ver,200);p.style.cssText="width:112px;flex:none";let x=P("div","intro",`<h3>${ve(d.name)}</h3>${(d.from||[]).length?`<p class="hint">${d.from.map(g=>tn(g).n).join(", ")}에서 시작했어요</p>`:""}${Jo(d)}`);x.style.cssText="box-shadow:none;padding:0;width:auto;max-height:none;flex:1;border-radius:0",m.append(p,x),r.append(m)}),r=s("3. 축제에서 만났어요","#6a4ac8");let f=i.hist.filter(d=>d.k==="fest");r.append(P("p","",f.length?`${_u(f[f.length-1].t)}에 ${f[f.length-1].n.map(ve).join(", ")}의 축제를 열었어요.`:"아직 축제를 열지 않았어요.")),Object.values(i.cards).forEach(d=>r.append(P("div","fact",`<b style="background:#6a4ac8">${ve(d.n||"작품")}</b><span>${d.c.join(", ")}${d.m?`<br>${ve(d.m)}`:""}</span>`))),r=s(`4. 기념사진 ${n.length}장`,"#a8641a"),n.length||r.append(P("p","hint","메뉴의 [사진 찍기]나 축제 포토존에서 찍을 수 있어요."));let h=P("div","phs");n.slice().reverse().forEach(d=>{let m=P("figure"),p=P("img");p.src=d.u,p.alt=d.cap||"기념사진",m.append(p,P("figcaption","hint",`${ve(d.cap||"")} ${_u(d.t)}`));let x=P("div","chips");x.append(P("button","b sm",be("down2",20)+"저장",()=>Ho("캐릭터 빌리지 사진.webp",d.u)),P("button","b sm",be("trash",20)+"지우기",()=>y.ask("이 사진을 지울까요?","지우기","그대로 둘래요",async()=>{await $s("p"+y.slot,n.filter(g=>g!==d)),Gi.album()}))),m.append(x),h.append(m)}),r.append(h),y.check()};async function o2(i){let t=y.S,e=1240,n=t.chars.slice(-6),s=Object.keys(t.obs).map(tn).filter(Boolean),r=i.slice(-4),a=await Promise.all(r.map(x=>new Promise(g=>{let u=new Image;u.onload=()=>g(u),u.onerror=()=>g(null),u.src=x.u}))),o=Math.ceil(s.length/9)*150,l=document.createElement("canvas"),c=Math.ceil(r.length/2);l.width=e,l.height=330+(s.length?o+90:0)+n.length*250+(n.length?80:0)+(r.length?80+c*430:0)+60;let f=l.getContext("2d");f.fillStyle="#eef8de",f.fillRect(0,0,e,l.height);let h=(x,g,u,v,A="#322b5f")=>{f.font=`${v}px Jua,sans-serif`,f.fillStyle=A,f.textBaseline="top",f.fillText(x,g,u)},d=(x,g,u,v,A,b)=>{f.font=`${v}px Jua,sans-serif`;let E="",M=0;for(let _ of x)if(f.measureText(E+_).width>A){if(++M===b)return h(E.slice(0,-1)+"…",g,u,v),u+v*1.35;h(E,g,u,v),u+=v*1.35,E=_.trim()}else E+=_;return E&&h(E,g,u,v),u+v*1.35},m=(x,g,u,v)=>{f.beginPath(),f.roundRect(x,g,u,v,26),f.fillStyle="#fff",f.fill(),f.strokeStyle="#322b5f",f.lineWidth=4,f.stroke()};f.drawImage(Yo(t.avatar,240,{st:"wave"}),60,40),h(`${t.nick||"나"}의 캐릭터 세상`,330,80,72,"#d9483b"),h(`관찰한 친구 ${s.length}명, 만든 캐릭터 ${t.chars.length}명, 연 축제 ${t.fest}번`,332,176,34),h(_u(Date.now()),332,226,30,"#5d5688");let p=320;if(s.length&&(h("찾고 관찰했어요",50,p,42,"#1f7a6b"),p+=64,s.forEach((x,g)=>f.drawImage(Yo(x.ch,124),52+g%9*127,p+Math.floor(g/9)*150)),p+=o+26),n.length){h("상상하고 만들었어요",50,p,42,"#d9483b"),p+=64;for(let x of n){m(50,p,e-100,232),f.drawImage(Yo(x,200),70,p+16),h(x.name,300,p+18,40);let g=p+72,u=[x.trait,x.like&&"좋아하는 것: "+x.like,x.power&&"능력: "+x.power].filter(Boolean).join("   ");u&&(g=d(u,300,g,27,e-380,2)),x.story&&d(x.story,300,g+4,27,e-380,2),p+=250}p+=16}r.length&&(h("기념사진",50,p,42,"#a8641a"),p+=64,a.forEach((x,g)=>{if(!x)return;let u=Math.min(560/x.width,400/x.height),v=x.width*u,A=x.height*u;f.drawImage(x,50+g%2*580+(560-v)/2,p+Math.floor(g/2)*430+(400-A)/2,v,A)})),l.toBlob(x=>{Ho("캐릭터 빌리지 앨범.png",x),y.toast("앨범을 그림 한 장으로 저장했어요!")},"image/png")}var Km=_e("#hud"),jm=_e("#lab"),nl=[],eh=!1;y.toast=(i,{img:t,cls:e,ms:n=2600,snd:s}={})=>{nl.push({html:i,img:t,cls:e,ms:n,s}),eh||Au()};function Au(){if(!nl.length){eh=!1;return}let i=y.mode==="play"||y.mode==="deco"?0:nl.findIndex(n=>n.cls!=="win");if(i<0){eh=!0,setTimeout(Au,400);return}let t=nl.splice(i,1)[0];eh=!0;let e=P("div",t.cls||"",`<span>${t.html}</span>`);if(t.img){let n=P("img");n.alt="",t.img(n),e.prepend(n)}t.s&&at(t.s),_e("#toast").append(e),setTimeout(()=>{e.remove(),Au()},nl.length>2?Math.min(t.ms,1500):t.ms)}y.fade=i=>{let t=_e("#fade");t.classList.add("on"),setTimeout(()=>{i(),setTimeout(()=>t.classList.remove("on"),60)},230)};y.ask=(i,t,e,n,s)=>{let r=P("div","",`<div role="dialog" aria-modal="true"><p>${i}</p><div class="row"></div></div>`);r.id="ask";let a=_e(".row",r);return e&&a.append(P("button","b",e,()=>{at("off"),r.remove(),s&&s()})),a.append(P("button","b go",t,()=>{at("tap"),r.remove(),n&&n()})),document.body.append(r),r.close=()=>{r.remove(),s&&s()},r};y.panel=null;y.open=(i,{color:t,over:e,cls:n,back:s,onClose:r,right:a}={})=>{y.closePanel(!0);let o=P("div","pn "+(e?"over ":"")+(n||""));t&&o.style.setProperty("--pc",t);let l=P("div","hd"),c=P("button","b sm",be("back",22)+"돌아가기",()=>{at("off"),s?s():y.closePanel()});return l.append(c,P("h2","",i)),a&&l.append(a),o.append(l),o.hd=l,document.body.append(o),y.panel=o,o.onClose=r,o.back=s,y.setMode("panel"),o};y.closePanel=i=>{let t=y.panel;t&&(y.panel=null,t.remove(),t.onClose&&t.onClose(),!i&&y.mode==="panel"&&y.setMode(y.title?"title":"play"))};y.setMode=i=>{y.mode=i,y.inputOff&&y.inputOff(),Km.hidden=!(i==="play"||i==="deco"),jm.hidden=!(i==="play"||i==="title"&&!1),document.body.classList.toggle("deco",i==="deco")};y.esc=()=>{let i=_e("#ask");if(i){i.close();return}y.mode==="play"?y.go("menu"):y.mode==="deco"?y.deco.end():y.panel&&_e(".hd .b",y.panel).click()};var os=i=>{let t=P("div","bd");return i.append(t),t},sh=i=>{let t=[];for(let e in Ce)for(let n in Ce[e].P)Ce[e].P[n].by===i&&e!=="head"&&e!=="block"&&t.push([Ce[e].P[n].n+"",s=>An.part(s,e,n)]);Po.forEach((e,n)=>{e.by===i&&t.push([e.n,s=>An.look(s,n,0,"#ff9a8a","#fff6d6")])}),Af.forEach((e,n)=>{e.by===i&&t.push([e.n+" 질감",s=>An.look(s,0,n,"#ffb347","#fff")])});for(let e in Si)Si[e].by===i&&t.push([Si[e].n,n=>An.item(n,e)]);return t};y.giftsOf=sh;y.check=()=>{let i=y.S,t=!1;for(let e of ki)if(!i.q[e.id]&&e.p(i)>=e.m){i.q[e.id]=1,t=!0;let n=sh("q:"+e.id);y.toast(`<b>할 일을 마쳤어요!</b>${ve(e.n)}${n.length?`<br>선물: ${n.map(s=>s[0]).join(", ")}`:""}`,{cls:"win",img:n[0]&&n[0][1],ms:4200,snd:"done"}),i.track===e.id&&(i.track="")}if(Re(),t&&Ft.player){let e=Ft.player;Ft.fx.burst(e.x,e.y+1.6,e.z,34,{shape:1,v:3.4,s:.24})}return Ru(),t};var Cu=()=>{let i=y.S;return ki.find(t=>t.id===i.track&&!i.q[t.id])||ki.find(t=>t.main&&!i.q[t.id])||ki.find(t=>!i.q[t.id]&&(!t.after||i.q[t.after]))},sl=(i,t)=>Math.hypot(i-Ft.player.x,t-Ft.player.z);function l2(i){let t=y.S;if(!i)return null;let e=r=>r.sort((a,o)=>sl(a.x,a.z)-sl(o.x,o.z))[0],n=i.go;if(i.id==="bread"&&t.fav.bangbang===1&&(n="npc:nareun"),i.id==="acorns"&&t.fav.solsol===1&&t.pick.filter(r=>r[0]==="a").length<5)return e(Yf("a").map(r=>({x:r.x,z:r.z,n:"도토리"})));if(i.id==="shells"&&t.fav.eun===1&&t.pick.filter(r=>r[0]==="s").length<4)return e(Yf("s").map(r=>({x:r.x,z:r.z,n:"조개"})));let s=r=>{let a=y.cr.find(o=>o.d.id===r);return a&&{x:a.x,z:a.z,n:a.d.n,h:a.c.h}};if(n.startsWith("npc:"))return s(n.slice(4));if(n==="npc")return e(zi.filter(r=>!t.talk[r.id]).map(r=>s(r.id)));if(n==="obs"){let r=Mi.filter(o=>!t.obs[o.id]&&!o.hidden);if(i.id==="allkind"){let o=new Set(Object.keys(t.obs).map(l=>tn(l).kind));r=r.filter(l=>!o.has(l.kind))}if(i.id==="colors"){let o=new Set(Object.keys(t.obs).map(l=>tn(l).hue));r=r.filter(l=>!o.has(l.hue))}return e(r.map(o=>s(o.id)))||{x:-46,z:-14,n:"숲속 어딘가"}}return n==="forest"?{x:-46,z:-14,n:"탐험 숲을 살펴봐요"}:n==="studio"?{x:24,z:28.3,n:"디자인 스튜디오"}:n==="home"?{x:-23,z:31,n:"나만의 집"}:n==="desk"?{x:9,z:-23.2,n:"출품 접수대"}:n==="stage"?{x:0,z:-42.4,n:"축제 무대"}:n==="fest"?{x:0,z:-36,n:"축제 광장"}:n==="photo"?{x:15.9,z:-21.2,n:"포토존"}:n==="gallery"?e(y.cr.filter(r=>r.ty==="work"&&!t.cards[r.d.id]).map(r=>({x:r.x,z:r.z,n:"친구의 작품",h:1.6}))):n==="drop"?e(Yf("d").map(r=>({x:r.x,z:r.z,n:"물감 방울"}))):null}Km.innerHTML=`<div class="tl"><button class="rb mb" id="bM">${be("menu")}<span>메뉴</span></button><button class="q" id="bQ"></button></div><div id="joy"><i></i></div><div id="pad"><button class="rb tch" id="bR" aria-label="달리기 켜고 끄기">달리기</button><button class="rb tch" id="bJ" aria-label="점프">${be("jump",32)}</button></div><div id="act" class="act"></div><div id="keys"><span><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> 걷기</span><span><kbd>시프트</kbd> 달리기</span><span><kbd>스페이스</kbd> 점프</span><span>마우스로 끌기 둘러보기</span></div>`;_e("#bR").style.fontSize="min(calc(var(--fs)*16px),18px)";_e("#bM").onclick=()=>{at("tap"),y.go("menu")};_e("#bQ").onclick=()=>{at("tap"),y.go("quests")};_e("#bJ").onpointerdown=i=>{i.preventDefault(),pe.jump=!0};_e("#bR").onclick=()=>{pe.run=!pe.run,_e("#bR").classList.toggle("on",pe.run),at("tap")};function Ru(){let i=Cu(),t=_e("#bQ");if(t.hidden=!i,!i)return;let e=y.S,n=Math.min(i.m,i.p(e)),[s,r]=ru[i.g];t.innerHTML=`<span class="tag" style="background:${r}">${s}</span><span><b>${i.n}</b>${i.m>1?`<small>${n} / ${i.m}</small>`:""}</span>`}var Zm="",as=null,ih=new Map;function Su(i,t,e){let n=ih.get(i);return n||(n=P("div",t,e),jm.append(n),ih.set(i,n),n.h=e),n.h!==e&&(n.innerHTML=e,n.h=e),n.className!==t&&(n.className=t),n.seen=y.t,n}var wu=(i,t,e)=>{let n=i.offsetWidth,s=i.offsetHeight;i.style.transform=`translate(${dn(t-n/2,6,innerWidth-n-6)|0}px,${dn(e-s,64,innerHeight-s-8)|0}px)`};y.hud=()=>{if(y.mode!=="play")return;let i=Ft.player,t=y.S;as=Rm();let e=as?as.label+(as.id||""):"";if(e!==Zm){Zm=e;let o=_e("#act");o.innerHTML="",as&&o.append(P("button","b "+(as.cls||"go"),`${pe.touch?be(as.icon||"hand"):"<kbd>E</kbd>"}${as.label}`,()=>y.act()))}let n=0;for(let o of y.cr.filter(l=>l.sp===y.space&&l.c.o.visible).map(l=>[sl(l.x,l.z),l]).sort((l,c)=>l[0]-c[0])){if(o[0]>11||n>5)break;let l=o[1],c=Zo(l.x,l.y+l.c.h+.3,l.z);if(!c.ok||c.x<0||c.x>innerWidth)continue;n++;let f=l.ty==="obs"&&!t.obs[l.d.id],h=l.say&&y.t<l.sayT;wu(Su(l,(f?"new ":"")+(h?"say":""),h?ve(l.say):ve(f?"새 친구":l.d.n||l.d.name||"이름 없는 친구")),c.x,c.y)}if(y.space==="village"){for(let o of $o)if(o.name&&o.sp==="village"&&sl(o.x,o.z)<20){let l=Zo(o.x,o.y+.6,o.z);l.ok&&wu(Su(o,"",o.name),l.x,l.y)}}let s=Cu(),r=s&&l2(s),a=r;if(r&&y.space!=="village"&&(a=s.go===y.space?y.space==="studio"?{x:0,z:-2.6,n:"여기서 만들어요",h:1.4}:null:s.go==="chars"&&y.space==="studio"?null:{x:0,z:y.space==="studio"?5:4.5,n:"밖으로 나가기",h:1}),a){let o=sl(a.x,a.z),l=(y.space==="village"?Ae(a.x,a.z):0)+(a.h||2)+.9;if(o>3.2){let c=Zo(a.x,l,a.z),f="down";if(!c.ok||c.x<30||c.x>innerWidth-30||c.y<70||c.y>innerHeight-60){let h=Math.atan2(a.x-i.x,a.z-i.z)-i.yaw-Math.PI,d=-Math.sin(h),m=-Math.cos(h),p=innerWidth/2-90,x=innerHeight/2-120,g=Math.min(p/Math.max(.01,Math.abs(d)),x/Math.max(.01,Math.abs(m)));c={x:innerWidth/2+d*g,y:innerHeight/2+m*g},f=Math.abs(d)>Math.abs(m)?d>0?"right":"left":m>0?"down":"up"}wu(Su("way","way",`${be(f,20)} ${ve(a.n)}`),c.x,c.y)}}for(let[o,l]of ih)l.seen!==y.t&&(l.remove(),ih.delete(o))};y.act=()=>{if(as&&y.mode==="play"){let i=as;at("pop"),i.fn()}};y.crAct=i=>{let t=y.S,e={x:i.x,z:i.z,id:i.d.id||i.d.name};return i.ty==="npc"?{...e,label:`${i.d.n}와 이야기하기`.replace(/(.)와/,(n,s)=>ln(s,"과","와")),icon:"talk",fn:()=>f2(i)}:i.ty==="obs"?t.obs[i.d.id]?{...e,label:"말 걸기",icon:"talk",cls:"sun",fn:()=>rh([i.d.say],i)}:{...e,label:"관찰하기",icon:"eye",fn:()=>y.go("observe",i.d)}:i.ty==="work"||i.ty==="friend"?{...e,label:"작품 감상하기",icon:"eye",fn:()=>y.go("work",i.d)}:{...e,label:i.fix?"내 작품 보기":"말 걸기",icon:i.fix?"eye":"talk",fn:()=>i.fix?y.go("char",i.d):u2(i)}};var il=[],Eu=null,Tu=0;function rh(i,t,e,n){y.setMode("talk"),y.talkTo=t;let s=Ft.player;if(t){t.busy=1,t.go=null,s.ry=Math.atan2(t.x-s.x,t.z-s.z);let r=(t.x+s.x)/2,a=(t.z+s.z)/2,o=t.y+Math.max(1,t.c.h*.75),c=Math.atan2(s.x-t.x,s.z-t.z)+.62;y.camAt=()=>{let f=Ft.cam,h=Math.max(3.4,t.c.h*1.9+1.4)*(innerWidth<innerHeight?1.25:1);Aa.set(r+Math.sin(c)*h,o+.7,a+Math.cos(c)*h),y.space==="village"&&(Aa.y=Math.max(Aa.y,Ae(Aa.x,Aa.z)+.5)),f.position.lerp(Aa,.13),nh.lerp(c2.set(r,o*.78+t.y*.1-(innerHeight<480?.85:innerHeight<innerWidth?.35:.2),a),.16),f.lookAt(nh)},nh.copy(s.look)}il=i.slice(),Eu=e,y.dn=n||t&&(t.d.n||t.d.name)||"",y.dj=t&&t.d.job||"",y.nextTalk()}var Aa=new F,c2=new F,nh=new F;y.say=rh;y.nextTalk=()=>{if(y.mode!=="talk")return;let i=_e("#dlg");if(i&&i.typing){i.fin();return}if(i&&i.ch)return;let t=il.shift();if(i&&i.remove(),!t){let l=Eu;Eu=null,y.talkTo&&(y.talkTo.busy=0,y.talkTo.st="idle"),y.talkTo=null,y.camAt=null,Ft.player.look.copy(nh),y.setMode("play"),l&&l(),y.check();return}let e=typeof t=="string"?{t}:t,n=P("div","",`<span class="who">${ve(y.dn)}${y.dj?`<small>${y.dj}</small>`:""}</span><p></p><div class="row"></div>`);n.id="dlg";let s=_e("p",n),r=_e(".row",n);document.body.append(n);let a=0;n.typing=!0,y.talkTo&&(y.talkTo.st="talk");let o=330+(y.dn.charCodeAt(0)||0)%7*60;n.fin=()=>{clearInterval(Tu),s.textContent=e.t,n.typing=!1,y.talkTo&&(y.talkTo.st="idle"),r.style.visibility=""},clearInterval(Tu),Tu=setInterval(()=>{a+=1,s.textContent=e.t.slice(0,a),a%3===1&&e.t[a-1]!==" "&&at("blip",o*(1+Math.random()*.25)),a>=e.t.length&&n.fin()},34),e.c?(n.ch=1,e.c.forEach(([l,c],f)=>r.append(P("button","b "+(f?"":"go"),l,()=>{at("tap"),n.fin(),n.ch=0,il=[];let h=c&&c();Array.isArray(h)&&(il=h),y.nextTalk()})))):r.append(P("button","b go",il.length?"다음":"좋아",()=>{at("tap"),y.nextTalk()})),n.onclick=l=>{(l.target===n||l.target===s)&&y.nextTalk()}};var wr=i=>y.S.pick.filter(t=>t[0]===i).length;function f2(i){let t=y.S,e=i.d,n=!t.talk[e.id];t.talk[e.id]=(t.talk[e.id]||0)+1;let s=[],r=t.chars[t.chars.length-1],a=Object.keys(t.obs).length,o=null;if(e.id==="momo")n?s.push(`안녕, ${t.nick||"친구야"}! 나는 이 마을의 캐릭터 안내원 모모야!`,"여기는 물건도, 음식도, 구름도 모두 캐릭터가 되어 사는 마을이야.","[새 친구] 이름표가 보이면 가까이 가서 [관찰하기]를 눌러 봐. 잘 관찰하면 캐릭터를 만들 재료를 얻어!"):a?r?t.fest?s.push("축제 정말 멋졌어! 앨범에 다 담겨 있으니 메뉴에서 펼쳐 봐."):s.push(`${ln(r.name,"을","를")} 봤어! 세상에 하나뿐이더라.`,"축제 광장에서 모두에게 소개해 보는 건 어때?"):s.push(a<3?"벌써 관찰을 시작했네! 조금만 더 찾아보자.":"관찰한 특징으로 너만의 캐릭터를 만들어 봐. 지붕이 팔레트처럼 생긴 스튜디오로 가면 돼!"):s.push("아직 관찰한 친구가 없구나? 광장 옆에 고양이 나비가 있어!");else if(e.id==="solsol"){let l=t.fav.solsol;n&&s.push("아… 안녕하세요. 저는 숲을 돌보는 솔솔이에요.","숲에는 자기 모습을 꼭꼭 숨긴 친구가 셋 있어요. 찾아 주면 좋아할 거예요."),l===2?s.push(e.L[t.talk.solsol%3]):l===1?wr("a")>=5?(s.push("와, 도토리 다섯 개! 다람쥐들이 겨울을 잘 날 수 있겠어요. 고마워요."),o=()=>{t.fav.solsol=2,Sa()}):s.push(`도토리는 숲길 가까이에 떨어져 있어요. 지금 ${wr("a")}개 모았네요.`):s.push({t:"부탁이 하나 있어요. 숲에서 도토리 5개를 주워 줄 수 있나요?",c:[["좋아, 찾아볼게",()=>(t.fav.solsol=1,t.track="acorns",Sa(),["고마워요. 반짝이며 빙글빙글 도는 걸 찾으면 돼요."])],["나중에 할게",()=>["괜찮아요. 언제든 말해 주세요."]]]})}else if(e.id==="bangbang"){let l=t.fav.bangbang;n&&s.push("폴짝! 나는 방방이야! 이 거리에서 제일 잘 뛰지!","가게 지붕 봤어? 무엇을 파는지 모양만 봐도 알겠지?"),l===2?s.push(e.L[t.talk.bangbang%3]):l===1?s.push("빵 식기 전에! 나른은 네 집 바로 옆에 있어!"):s.push({t:"이 빵을 나른에게 전해 줄래? 나는 뛰다가 떨어뜨릴 것 같아!",c:[["내가 전해 줄게",()=>(t.fav.bangbang=1,t.track="bread",["최고! 나른은 네 집 옆에서 졸고 있을 거야!"])],["지금은 바빠",()=>["그래! 나는 여기서 계속 뛰고 있을게!"]]]})}else if(e.id==="nareun")t.fav.bangbang===1?(s.push("음… 이 냄새는… 따끈한 빵이네.","방방이 보냈구나. 잠이 다 깼어. 고마워."),o=()=>{t.fav.bangbang=2}):n?s.push("하암… 나는 나른이야. 여기는 네 집이고, 나는 옆에서 자는 이웃이야.",e.L[0]):s.push(e.L[t.talk.nareun%3]);else if(e.id==="eun"){let l=t.fav.eun;n&&s.push("파도 소리 듣고 왔니? 나는 은은이야.","캐릭터에게는 저마다 이야기가 있어. 네 캐릭터의 이야기도 들려줘."),l===2?s.push(e.L[t.talk.eun%3]):l===1?wr("s")>=4?(s.push("분홍 조개 네 개… 이걸로 시를 한 편 쓸 수 있겠어. 고마워."),o=()=>{t.fav.eun=2,Sa()}):s.push(`조개는 모래밭을 따라 걸으면 보여. 지금 ${wr("s")}개구나.`):s.push({t:"시에 붙일 분홍 조개 4개가 필요해. 모래밭에서 주워 줄래?",c:[["주워 올게",()=>(t.fav.eun=1,t.track="shells",Sa(),["기다릴게. 파도가 몇 번 치는 동안이면 돼."])],["다음에 할게",()=>["그래. 바다는 늘 여기 있으니까."]]]})}else e.id==="ttukttak"?n?s.push("어서 와! 나는 스튜디오를 지키는 뚝딱이야.",a?"관찰한 친구가 있네? 그 특징을 빌려서 새 캐릭터를 만들 수 있어!":"먼저 마을 친구를 관찰해 봐. 만들 거리가 훨씬 많아질 거야.","안에 들어가서 노란 작업대로 가면 돼."):s.push(e.L[t.talk.ttukttak%3]):e.id==="pangpang"?(n&&s.push("팡! 팡! 나는 축제 진행자 팡팡이야!"),r?t.entry.length?t.fest?s.push(e.L[t.talk.pangpang%3]):s.push("출품까지 마쳤구나! 무대 앞에서 [축제 열기]를 눌러 봐!"):s.push(`${ln(r.name,"을","를")} 축제에 출품하지 않을래? 바로 옆 접수대에서 하면 돼!`):s.push("캐릭터를 만들면 여기 접수대에 출품할 수 있어. 기다릴게!")):(n&&s.push("와! 새로 온 사람이다! 나는 콩콩이야!"),s.push(r&&Math.random()<.6?Qm([`${ln(r.name,"은","는")} 왜 ${r.trait?r.trait.replace(/요$/,""):"그렇게 생겼"}어? 나 궁금해!`,`나도 ${r.name}처럼 될래!`]).replace("이에어","이야").replace("예어","야").replace("해어","해").replace(/([가-힣])어어/,"$1어"):e.L[t.talk.kong%3]));!n&&r&&!s.some(l=>l.c)&&e.id!=="kong"&&e.id!=="momo"&&Math.random()<.35&&s.push(`참, ${ln(r.name,"을","를")} 봤어. ${tg(r)[0]}`),rh(s,i,o)}var Qm=i=>i[Math.random()*i.length|0],h2=[["빨강",0],["주황",28],["노랑",50],["연두",85],["초록",130],["민트",165],["하늘색",197],["파랑",222],["보라",265],["분홍",325],["빨강",360]],d2=i=>{let t=new qt(i),e={};if(t.getHSL(e,mn),e.l>.93)return"하양";if(e.l<.17)return"까망";if(e.s<.14)return"회색";let n=e.h*360;return n>12&&n<48&&e.l<.55&&e.s<.65?"갈색":e.l>.78&&(n<20||n>330)?"연분홍":n>18&&n<60&&e.l>.8?"크림색":h2.reduce((s,r)=>Math.abs(r[1]-n)<Math.abs(s[1]-n)?r:s)[0]};function tg(i){let t=[],e=i.parts,n=e.find(d=>d.k==="body"),s=d=>e.find(m=>m.k===d),r=(Ce.body.P[n.t].n||"").replace(/ 모양$/,"");t.push(`${d2(n.c)} 몸에 ${r} 모양이라니, 한눈에 기억에 남아!`),n.p&&t.push(`${ln(Po[n.p].n,"이","가")} 몸이랑 잘 어울려.`);let a=s("wings"),o=s("tail"),l=s("hat")||s("horns")||s("ears");a&&t.push(`${ln(Ce.wings.P[a.t].n,"이","가")} 있어서 금방이라도 날아오를 것 같아!`),o&&t.push(`${ln(Ce.tail.P[o.t].n,"이","가")} 살랑살랑, 뒷모습도 재미있어.`),l&&t.push(`머리 위 ${ln(Ce[l.k].P[l.t].n,"은","는")} 누가 봐도 특별해.`);let c=s("eyes"),f=s("mouth");c&&f&&t.push(`${ln(Ce.eyes.P[c.t].n,"과","와")} ${Ce.mouth.P[f.t].n} 입을 같이 쓰니 표정이 살아 있어!`),e.filter(d=>d.k==="block").length&&t.push("블록을 쌓아 만든 모양은 처음 봤어!"),i.like&&t.push(`${i.like}, 나도 좋아하는데!`),i.how&&t.push("관찰한 특징을 그렇게 바꿀 수 있구나!");let h=t.shift();return t.sort(()=>Math.random()-.5),Math.random()<.4?[h,...t]:[...t,h]}y.praise=tg;function u2(i){let t=i.d,e=[`안녕! 나는 ${ln(t.name||"이름 없는 친구","이야","야")}. ${t.trait?`성격은 ${t.trait}.`:""}`],n=[];t.like&&n.push(`나는 ${t.like} 생각만 하면 신이 나!`),t.power&&n.push(`내 특별한 능력? ${t.power}!`),t.story&&n.push(t.story),n.length||n.push("내 이야기를 더 써 줄래? 스튜디오에서 고칠 수 있어."),e.push(Qm(n)),rh(e,i)}y.onPick=i=>{let t=y.S;if(i.ty==="d")t.drops.push(i.i),at("drop"),y.toast(`<span class="sw" style="background:${_s[i.i]}"></span>물감 방울을 주웠어요! 새 색이 생겼어요.`);else{at("item");let e=wr(i.ty),n=i.ty==="a"?5:4;y.toast(i.ty==="a"?`도토리를 주웠어요! ${Math.min(e,n)} / ${n}`:`조개를 주웠어요! ${Math.min(e,n)} / ${n}`),e===n&&y.toast(i.ty==="a"?"솔솔에게 가져다줘요!":"은은에게 가져다줘요!")}y.check()};var ke=y.pages||(y.pages={});y.go=(i,t)=>{let e=ke[i];e&&e(t)};ke.menu=()=>{let i=y.open("마을 메뉴",{color:"#dff2ff"}),t=os(i),e=P("div","tiles");t.append(e);let n=y.S;[["book","관찰 도감",`${Object.keys(n.obs).length} / ${Mi.length}`,"book","#c9f2e8"],["quests","할 일",`${ki.filter(s=>n.q[s.id]).length} / ${ki.length}`,"star","#ffe9a8"],["bag","가방","얻은 물건 보기","bag","#ffd9d2"],["chars","내 캐릭터",`${n.chars.length}명`,"face","#ffe0ef"],["deco","꾸미기",y.space==="home"?"우리 집":"마을","deco","#e2dcff"],["map","마을 지도","다른 곳으로 가기","map","#d3ecff"],["snap","사진 찍기","지금 모습 남기기","photo","#ffeccb"],["album","창작 활동 앨범","나의 기록","album","#dcf5c9"],["emote","몸짓","인사, 춤","hand","#ffe0c4"],["settings","설정","소리, 하늘, 그림","gear","#e6e6f2"]].forEach(([s,r,a,o,l])=>{let c=P("button","tile",`<span class="em" style="--tc:${l}">${be(o,36)}</span>${r}<small>${a}</small>`,()=>{at("tap"),y.go(s)});e.append(c)})};ke.emote=()=>{y.closePanel();let i=Ft.player,t=[["wave","인사"],["dance","춤추기"],["cheer","만세"],["twirl","빙글 돌기"],["bow","꾸벅 절"],["pose","멋진 자세"]],e=y.open("몸짓 고르기",{color:"#ffeedd",back:()=>ke.menu()}),n=os(e),s=P("div","tiles");n.append(s),t.forEach(([r,a])=>{let o=P("button","tile","",()=>{y.closePanel(),i.emo=r,at("pop"),setTimeout(()=>{i.emo===r&&(i.emo=null)},6e3)});o.append(On(y.S.avatar,"me"+r+p2(),180,"",{st:r}),a),s.append(o)})};var p2=()=>y.S.avatar.parts.map(i=>i.t+i.c).join("").length+JSON.stringify(y.S.avatar).length+y.S.avatar.parts.map(i=>i.c+i.t).join("");ke.settings=()=>{let i=y.open("설정",{color:"#ecebf7",back:()=>y.title?y.closePanel():ke.menu()}),t=os(i),e=(s,r)=>{t.append(P("h3","sec",s));let a=P("div","chips");r.forEach(([o,l,c])=>{let f=P("button","chip"+(l()?" on":""),o,()=>{c(),at("tap"),ke.settings()});a.append(f)}),t.append(a)},n=()=>{try{return localStorage.getItem("baeum-music")!=="0"}catch{return!0}};e("효과음",[["켜기",()=>pa.on,()=>Jm(!0)],["끄기",()=>!pa.on,()=>Jm(!1)]]),e("배경음악",[["켜기",n,()=>{localStorage.setItem("baeum-music","1"),y.bgm&&y.bgm()}],["끄기",()=>!n(),()=>{localStorage.setItem("baeum-music","0"),y.bgm&&y.bgm()}]]),y.title||(e("하늘의 시간",[["아침",()=>!1,()=>{Ft.sky.h=7.5}],["한낮",()=>!1,()=>{Ft.sky.h=12}],["노을",()=>!1,()=>{Ft.sky.h=18.3}],["밤",()=>!1,()=>{Ft.sky.h=21.5}]]),e("날씨",[["맑음","sun"],["구름","cloud"],["비","rain"],["꽃잎 바람","petal"],["무지개","bow"]].map(([s,r])=>[s,()=>Ft.sky.w===r,()=>Jf(r)]))),e("그림",[["곱게",()=>y.q===2,()=>{y.auto=0,Xo(2)}],["보통",()=>y.q===1,()=>{y.auto=0,Xo(1)}],["가볍게",()=>y.q===0,()=>{y.auto=0,Xo(0)}]]),t.append(P("p","hint","태블릿이 느리면 [가볍게]를 눌러요.")),y.title||(t.append(P("h3","sec","처음부터 다시")),t.append(P("button","b sm","이 번호의 기록 지우기",()=>y.ask("이 번호의 도감, 캐릭터, 꾸민 마을과 앨범이 모두 지워져요. 되돌릴 수 없어요. 정말 지울까요?","모두 지우기","그대로 둘래요",async()=>{let s=y.slot;y.S=null,await $s("s"+s,null),await $s("p"+s,[]),location.reload()}))))};var Jm=i=>{pa.on=i;try{localStorage.setItem("cv.snd",i?"1":"0")}catch{}};ke.guide=()=>{let i=y.open("안내 게시판",{color:"#d9f4ec"}),t=os(i);[["1. 찾고 관찰해요","[새 친구] 이름표가 붙은 친구에게 가서 형태, 색, 표정, 특징을 찾아요. 관찰하면 캐릭터 재료가 생겨요.","book"],["2. 상상하고 만들어요","디자인 스튜디오에서 관찰한 특징을 빌려 나만의 캐릭터를 만들어요.","face"],["3. 함께 살아요","만든 캐릭터를 마을에 데려오고, 집과 마을을 꾸며요.","home"],["4. 축제에서 소개해요","축제 광장에 출품하고, 퍼레이드와 패션쇼를 열고, 다른 작품을 감상해요.","star"]].forEach(([n,s,r])=>t.append(P("div","qrow",`<span class="em" style="color:var(--coral2)">${be(r,38)}</span><span>${n}<small>${s}</small></span>`)));let e=P("div","chips");e.style.marginTop="14px",e.append(P("button","b go",be("map")+"마을 지도 보기",()=>ke.map())),t.append(e)};ke.quests=()=>{let i=y.open("할 일",{color:"#fff3d0"}),t=os(i),e=y.S,n=Cu(),s=ki.filter(r=>!r.after||e.q[r.after]);for(let r of[0,1]){let a=s.filter(o=>!!e.q[o.id]==!!r);if(a.length){t.append(P("h3","sec",r?`마친 일 ${a.length}가지`:"지금 할 수 있는 일"));for(let o of a){let l=Math.min(o.m,o.p(e)),[c,f]=ru[o.g],h=sh("q:"+o.id).map(m=>m[0]).join(", "),d=P("div","qrow"+(r?" ok":o===n?" cur":""),`<span class="tag" style="background:${f}">${c}</span><span>${o.n}${h?`<small>선물: ${h}</small>`:""}${!r&&o.m>1?`<div class="pr"><i style="width:${l/o.m*100}%"></i></div>`:""}</span>`);r?d.append(P("span","",be("check"))):d.append(P("button","b sm "+(o===n?"on":"sun"),o===n?"안내 중":"안내받기",()=>{if(e.track=o.id,Re(),Ru(),at("pick"),o.go==="album"){ke.album();return}if(o.go==="chars"){ke.chars();return}if(o.go==="deco"){y.go("deco");return}y.closePanel(),y.toast("빨간 이름표를 따라가요!")})),t.append(d)}}}};ke.map=()=>{let i=y.open("마을 지도",{color:"#cfeefa",back:()=>ke.menu()}),t=os(i);t.append(P("p","hint","가고 싶은 곳을 눌러요."));let e=P("div","mapw"),n=P("img");n.alt="마을 지도",n.src=Lm(),e.append(n);let s=(l,c)=>[(l+70)/140*100+"%",(c+70)/140*100+"%"],r={plaza:[-4,8],forest:[-42,-14],street:[40,-9],studio:[33,27],home:[-34,30],fest:[0,-38],beach:[2,52]};for(let l in bi){let c=P("button","b sm",bi[l].n,()=>{at("tap"),y.closePanel(),Zf(l)});[c.style.left,c.style.top]=s(...r[l]),e.append(c)}let a=P("i"),o=y.space==="village"?[Ft.player.x,Ft.player.z]:y.space==="studio"?[24,28]:[-23,31];[a.style.left,a.style.top]=s(...o),a.title="나",e.append(a),t.append(e),y.closeMapLabel=0};ke.book=()=>{let i=y.S,t=y.open(`관찰 도감 ${Object.keys(i.obs).length} / ${Mi.length}`,{color:"#d5f3ea",back:()=>ke.menu()}),e=os(t);for(let n in zo){let s=Mi.filter(a=>a.kind===n);e.append(P("h3","sec",`<span class="sw" style="background:${zo[n][1]}"></span>${zo[n][0]}`));let r=P("div","tiles");e.append(r);for(let a of s){let o=i.obs[a.id],l=P("button","tile"+(o?"":" lock"),"",()=>{at("tap"),o?ke.entry1(a):y.toast(a.hidden?"숲속 어딘가에 숨어 있어요.":`아직 만나지 못했어요. ${a.x>18&&Math.abs(a.z)<10?"생활 캐릭터 거리":a.x<-20&&a.z<16?"캐릭터 탐험 숲":"마을"}에서 찾아봐요.`)});l.append(On(a.ch,a.id,200),o?a.n:"아직 못 만난 친구"),r.append(l)}}};ke.entry1=i=>{let t=y.S,e=t.obs[i.id],n=y.open(`${i.n} 관찰 기록`,{over:1,cls:"obsv",back:()=>ke.book(),onClose:()=>{y.view.free(),y.view=null}}),s=ah(n);y.view=new jn(s.stage,"#d5f3ea"),y.view.set(i.ch),y.view.fit(1.15),y.view.spin=.4,s.in.innerHTML=`<p class="hint">${zo[i.kind][0]}</p>`+ko.map((r,a)=>`<div class="fact"><b>${r}</b><span>${i.obs[a]}</span></div>`).join("")+`<div class="fact"><b style="background:var(--coral2)">느낌</b><span>${e.feel.map(ve).join(", ")||"적지 않았어요"}</span></div>`+(e.why?`<div class="fact"><b style="background:var(--coral2)">까닭</b><span>${ve(e.why)}</span></div>`:"")+`<div class="card" style="margin-top:12px">얻은 재료: ${i.gift}</div>`,s.foot.append(P("button","b",be("talk")+"느낌 다시 적기",()=>eg(i)))};var ah=i=>{let t=P("div","split"),e=P("div","stage"),n=P("div","side"),s=P("div","in"),r=P("div","go2");return n.append(s,r),t.append(e,n),i.append(t),t.style.pointerEvents="none",n.style.pointerEvents="auto",{stage:e,side:n,in:s,foot:r}};y.split=ah;ke.observe=i=>{let t=y.S,e=y.open(`${ln(i.n,"을","를")} 관찰해요`,{over:1,cls:"obsv",onClose:()=>{y.view.free(),y.view=null,o.remove()}}),n=ah(e),s=y.view=new jn(n.stage,"#cfeaff");s.set(i.ch),s.fit(1.2);let r=i.ch.parts,a=C=>r.findIndex(B=>(C.includes("/")?B.k+"/"+B.t:B.k)===C),o=P("div");o.id="spots",o.style.cssText="position:fixed;inset:0;z-index:26;pointer-events:none",document.body.append(o);let l=0,c=a("head"),f=s.spot(a("eyes")),h=a("mouth")>=0?s.spot(a("mouth")):null,d=a(i.fp),m=s.cr.mesh.geometry.boundingBox,p=s.spot(d,r[d].k!=="mouth")||f.clone();r[d].k==="body"&&(p=s.spot(0).add(new F(0,s.cr.h*.26,0))),r[d].k==="special"&&r[d].t==="petals"&&(p=f.clone().add(new F(.5,.5,0))),(r[d].t==="rabbit"||r[d].t==="cat")&&(p.y+=.15);let x=s.spot(0),g=s.cr.bodyR,u=h?f.clone().add(h).multiplyScalar(.5):f.clone();u.x=0,r[d].k==="eyes"&&(u.copy(h||f),u.x=.02);let v=x.clone(),A=[v.clone().add(new F(-g*.98,-.12*s.cr.S,.1)),v.clone().add(new F(g*.62,-.34*s.cr.S*(c>=0?.6:1),g*.5)),u,p],b=[0,0,0,0],E=A.map((C,B)=>{let G=P("button","","?",()=>S(B));return G.setAttribute("aria-label","살펴볼 곳"),G.style.pointerEvents="auto",o.append(G),G}),M=s.spot(a("eyes"));s.after=()=>{let C=A.map(G=>s.scr(G));for(let G=0;G<3;G++)for(let O=0;O<4;O++)for(let H=O+1;H<4;H++){let J=C[H].x-C[O].x,N=C[H].y-C[O].y,U=Math.hypot(J,N)||1;if(U<62){let X=(62-U)/2;C[O].x-=J/U*X,C[O].y-=N/U*X,C[H].x+=J/U*X,C[H].y+=N/U*X}}let B=s.rect();E.forEach((G,O)=>{let H=Math.cos(s.yaw);G.classList.toggle("bk",!b[O]&&O===2&&H<-.1),G.style.transform=`translate(${dn(C[O].x,B.left+32,B.right-32)}px,${dn(C[O].y,B.top+34,B.bottom-34)}px)`})};let _=()=>{n.in.innerHTML=`<p style="font-size:calc(var(--fs)*21px);margin-bottom:6px">${b.every(Boolean)?"네 가지를 모두 찾았어요!":`물음표를 눌러 특징을 찾아요. <span class="hint" style="white-space:nowrap">${b.filter(Boolean).length} / 4</span>`}</p>`+ko.map((C,B)=>`<div class="fact ${b[B]?"":"no"}"><b>${C}</b><span>${b[B]?i.obs[B]:"아직 못 찾았어요"}</span></div>`).join(""),n.foot.innerHTML="",n.foot.hidden=!b.every(Boolean),b.every(Boolean)&&n.foot.append(P("button","b go pulse","어떤 느낌인지 적기",()=>eg(i)))},S=C=>{b[C]||(b[C]=1,E[C].className="f",E[C].innerHTML=be("check",22),at("pick"),s.st=["idle","twirl","cheer","wave"][C]==="twirl"?"idle":["idle","idle","cheer","wave"][C],setTimeout(()=>{s.st="idle"},1100),_())};_();let L=P("div","tip","밀어서 돌려 봐요");n.stage.append(L),setTimeout(()=>L.remove(),4500)};function eg(i){let t=y.S,e=t.obs[i.id],n=y.open(`${ln(i.n,"은","는")} 어떤 느낌인가요?`,{over:1,cls:"obsv",back:()=>e?ke.entry1(i):ke.observe(i),onClose:()=>{y.view.free(),y.view=null}}),s=ah(n);y.view=new jn(s.stage,"#ffe9d9"),y.view.set(i.ch),y.view.fit(1.15);let r=new Set(e?e.feel:[]),a=e&&e.why||"";s.in.append(P("p","sec","느낌을 골라요. 여러 개도 좋아요."));let o=P("div","chips");s.in.append(o),gm.forEach(d=>{let m=P("button","chip"+(r.has(d)?" on":""),d,()=>{r.has(d)?r.delete(d):r.add(d),m.classList.toggle("on"),at("tap"),h()});o.append(m)}),s.in.append(P("p","sec","무엇 때문에 그렇게 느꼈나요?"));let l=P("div","chips");s.in.append(l),["형태 때문에","색 때문에","표정 때문에","특징 때문에"].forEach((d,m)=>{let p=P("button","chip"+(a===d+". "+i.obs[m]?" on":""),d,()=>{ua(".chip",l).forEach(x=>x.classList.remove("on")),p.classList.add("on"),a=d+". "+i.obs[m],at("tap"),h()});l.append(p)}),s.in.append(P("p","hint","정답은 없어요. 내가 느낀 대로 골라요."));let f=P("button","b go","도감에 넣기",()=>{let d=!e;t.obs[i.id]={feel:[...r],why:a,t:Date.now()},y.closePanel(),Re(),d?m2(i):y.check()});f.disabled=!0,s.foot.append(f);let h=()=>{f.disabled=!(r.size&&a),f.classList.toggle("pulse",!f.disabled)};h()}function m2(i){let t=y.cr.find(n=>n.d===i);at("find"),t&&(t.st="cheer",t.t=2.5,Ft.fx.burst(t.x,t.y+t.c.h,t.z,40,{shape:1,v:3.6,s:.26}));let e=sh(i.id);y.toast(`<b>${ln(i.n,"이","가")} 도감에 들어왔어요!</b>새 재료: ${i.gift}`,{cls:"win",img:e[0]&&e[0][1],ms:4200}),i.hidden&&y.toast("숨어 있던 친구를 찾았어요!"),y.check()}ke.bag=()=>{let i=y.open("가방",{color:"#ffe9e4",back:()=>ke.menu()}),t=os(i),e=y.S,n=(l,c)=>{if(t.append(P("h3","sec",l)),!c.length){t.append(P("p","hint","아직 없어요."));return}let f=P("div","parts");t.append(f),c.forEach(([h,d,m])=>{let p=P("button",m?"lk":"","",()=>{at("tap"),y.toast(m||h)}),x=P("img");x.alt="",d(x),p.append(x,h),m&&p.insertAdjacentHTML("beforeend",be("lock",18)),f.append(p)})},s=[];e.fav.solsol===1&&s.push(["도토리 "+wr("a")+"개",l=>An.part(l,"hat","acorn")]),e.fav.eun===1&&s.push(["조개 "+wr("s")+"개",l=>An.item(l,"shell")]),e.fav.bangbang===1&&s.push(["따끈한 빵",l=>An.part(l,"body","bread")]),s.length&&n("부탁받은 물건",s),t.append(P("h3","sec",`모은 물감 ${e.drops.length} / ${_s.length}`));let r=P("div","chips");r.innerHTML=e.drops.map(l=>`<span class="sw" style="background:${_s[l]};width:44px;height:44px"></span>`).join("")||'<span class="hint">마을에서 빛나는 물감 방울을 주워요.</span>',t.append(r);let a=l=>Object.entries(Si).filter(([c,f])=>l.includes(f.a)).map(([c,f])=>[f.n,h=>An.item(h,c),rs(f.by)?0:Js(f.by)]);n("마을과 축제 장식",a("vf")),n("집 가구",a("h"));let o=[];for(let l in Ce)if(l!=="head"&&l!=="block")for(let c in Ce[l].P){let f=Ce[l].P[c];f.by&&o.push([f.n,h=>An.part(h,l,c),rs(f.by)?0:Js(f.by)])}n("캐릭터 재료",o)};ke.deco=()=>{if(y.space==="studio"){y.toast("스튜디오 밖이나 집에서 꾸밀 수 있어요.");return}y.closePanel(!0),y.setMode("deco");let i=y.space==="home",t=y.S,e=i?"h":"v";Ft.player.sit=null,Ft.player.pitch=Math.max(Ft.player.pitch,i?.75:.62);let n=P("div");n.id="dec",document.body.append(n);let s=null,r=null,a=null,o=new Ke(new fr(.9,1.04,48).rotateX(-Math.PI/2),new qr({color:"#ff6f61",transparent:!0,opacity:.95,depthTest:!1}));o.renderOrder=4,o.visible=!1,Ft.scene.add(o);let l=g=>{g.cols.forEach(u=>g.S.drop(u)),g.cols=[]},c=(g,u,v)=>{l(g);let A=/rug|picnic/.test(g.it.id)?.05:fa[g.it.id]*(g.it.s||1)*.8,b=/bunting|arch/.test(g.it.id)?.3:A,E=g.S.free(u,v,b);if(i){let M=Ft.rooms.home;E=E&&Math.abs(u)<M.W/2-.3&&v>-M.D/2+.3&&v<M.D/2-1.4}else E=E&&Ae(u,v)>-.45&&Math.hypot(u,v)<66;return E},f=()=>{if(o.visible=!!s,s){let g=fa[s.it.id]*(s.it.s||1)+.25;o.scale.setScalar(g),o.position.set(s.it.x,(i?0:Ae(s.it.x,s.it.z))+.12,s.it.z),o.material.color.set(s.bad?"#8a8798":"#ff6f61")}},h=g=>{s=g,r=g&&[g.it.x,g.it.z],d(),f()},d=()=>{n.innerHTML="";let g=P("div","bar");if(s){g.append(P("p","",`${Si[s.it.id].n}: 끌어서 옮겨요.`));let u=(v,A,b)=>{let E=P("button","rb",be(v),()=>{at("tap"),b()});E.setAttribute("aria-label",A),E.title=A,g.append(E)};u("rotl","왼쪽으로 돌리기",()=>{s.it.r=(s.it.r||0)+Math.PI/8,vs(s),Re()}),u("rotr","오른쪽으로 돌리기",()=>{s.it.r=(s.it.r||0)-Math.PI/8,vs(s),Re()}),u("plus","크게",()=>{s.it.s=Math.min(1.8,(s.it.s||1)+.15),vs(s),f(),Re()}),u("minus","작게",()=>{s.it.s=Math.max(.55,(s.it.s||1)-.15),vs(s),f(),Re()}),s.it.id==="stand"&&u("face","캐릭터 올리기",()=>{let v=s;x(),ke.stand(v)}),u("trash","치우기",()=>{let v=s;s=null,Cm(v),v.it.ch&&Wn(),Re(),d(),f(),at("off")}),g.append(P("button","b sm sun","다 됐어요",()=>{at("tap"),h(null)}))}else g.append(P("p","",i?"가구를 골라 방에 놓아요. 놓은 가구를 누르면 옮길 수 있어요.":"장식을 골라 앞에 놓아요. 놓은 장식을 누르면 옮길 수 있어요.")),g.append(P("button","b sm go","꾸미기 끝",()=>x()));if(n.append(g),!s){let u=P("div","strip");for(let v in Si){let A=Si[v];if(i?A.a!=="h":A.a==="h")continue;let b=rs(A.by),E=P("button",b?"":"lk","",()=>{if(!b){at("off"),y.toast(Js(A.by));return}if(t[e].length>=70){y.toast("물건은 70개까지 놓을 수 있어요.");return}m(v)}),M=P("img");M.alt="",b||(M.style.filter="brightness(0) opacity(.2)"),An.item(M,v),E.append(M,A.n),u.append(E)}n.append(u),n.sx&&(u.scrollLeft=n.sx),u.onscroll=()=>{n.sx=u.scrollLeft}}document.body.style.setProperty("--dh",n.offsetHeight+12+"px")},m=g=>{let u=Ft.player,v={id:g,x:0,z:0,r:i?0:u.yaw,s:1},A=uu(v,y.space),b=!1;for(let E of[2.6,3.4,1.9,4.4,5.4])for(let M of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,3.1]){let _=u.x-Math.sin(u.yaw+M)*E,S=u.z-Math.cos(u.yaw+M)*E;if(c(A,_,S)&&Math.hypot(_-u.x,S-u.z)>.9){v.x=+_.toFixed(2),v.z=+S.toFixed(2),b=!0;break}if(b)break}if(!b){A.o.removeFromParent(),$f().splice($f().indexOf(A),1),y.toast("놓을 자리가 없어요. 넓은 곳으로 걸어가요."),at("off");return}t[e].push(v),vs(A),Ft.fx.burst(v.x,(i?0:Ae(v.x,v.z))+.4,v.z,14,{cs:["#fff","#ffd23f"],shape:0,v:2}),at("make"),h(A),y.check()},p=g=>{let u=new Bs;u.setFromCamera(new Ot(g.clientX/innerWidth*2-1,1-g.clientY/innerHeight*2),Ft.cam);let v=null;for(let A of $f()){if(A.sp!==y.space)continue;let b=u.intersectObject(A.o,!0)[0];b&&(!v||b.distance<v[0])&&(v=[b.distance,A])}return v&&v[1]};y.deco={down(g){if(!s)return!1;let u=p(g),v=gu(g);return u===s||v&&Math.hypot(v.x-s.it.x,v.z-s.it.z)<Math.max(.8,fa[s.it.id]*(s.it.s||1))?(a=v?[s.it.x-v.x,s.it.z-v.z]:[0,0],r=[s.it.x,s.it.z],!0):!1},move(g){let u=gu(g);if(!u||!s)return;let v=u.x+a[0],A=u.z+a[1];s.bad=!c(s,v,A),s.it.x=v,s.it.z=A,s.lift=.12,vs(s),l(s),f()},up(){s&&(s.bad?([s.it.x,s.it.z]=r,y.toast("거기에는 놓을 수 없어요."),at("off")):at("pop"),s.bad=!1,s.lift=0,s.it.x=+s.it.x.toFixed(2),s.it.z=+s.it.z.toFixed(2),vs(s),f(),s.it.ch&&Wn(),Re(),y.check())},tap(g){let u=p(g);h(u),u&&at("pick")},end:()=>x()};let x=()=>{n.remove(),o.removeFromParent(),o.geometry.dispose(),o.material.dispose(),y.setMode("play"),at("off"),Re(),y.check()};d()};ke.stand=i=>{let t=y.open("전시대에 올릴 캐릭터",{color:"#ffeede"}),e=os(t);if(!y.S.chars.length){e.append(P("p","","아직 만든 캐릭터가 없어요. 스튜디오에서 만들어 볼까요?"));return}let n=P("div","tiles");e.append(n),y.S.chars.forEach(s=>{let r=P("button","tile","",()=>{i.it.ch=s.id,Re(),Wn(),y.closePanel(),at("make")});r.append(On(s,s.id+s.ver,200),ve(s.name)),n.append(r)}),i.it.ch&&e.append(P("button","b sm","비워 두기",()=>{delete i.it.ch,Re(),Wn(),y.closePanel()}))};var ng=()=>[..."캐릭터"].map(i=>`<span>${i}</span>`).join("")+"<br>"+[..."빌리지"].map(i=>`<span>${i}</span>`).join("");_e("#lg0").innerHTML=ng();function g2(){y.title=1,y.setMode("title"),Ft.sky.h=10,Ft.sky.w="petal",y.hold=1;let i=.35;y.camAt=e=>{i+=e*.035;let n=Ft.cam,s=innerWidth<innerHeight,r=s?21:17;n.position.set(Math.sin(i)*r,s?9:6.4,Math.cos(i)*r+2),n.lookAt(s?0:Math.cos(i)*-4.5,s?3.8:3,s?2:2+Math.sin(i)*4.5)},t();function t(){let e=_e("#title");e&&e.remove();let n=y.S,s=P("div");s.id="title",s.append(P("h1","logo",ng()),P("p","slog","세상에 하나뿐인 나만의 캐릭터, 나만의 세상!"));let r=P("div","row");r.append(P("button","b go pulse",(y.slot?y.slot+"번 ":"")+(n.avatar?"이어서 하기":"마을로 들어가기"),()=>{ma(),at("start"),s.remove(),n.avatar?sg():ke.avatar({first:1})})),r.append(P("button","b sun",be("who")+"번호 고르기",()=>{at("tap"),x2(t)})),r.append(P("button","b",be("gear")+"설정",()=>{at("tap"),ke.settings()})),s.append(r),document.body.append(s)}y.redrawTitle=t}async function x2(i){let t=y.open("번호 고르기",{color:"#fff0c9"}),e=os(t);e.append(P("p","hint","번호마다 마을이 따로 저장돼요. 노란 번호는 하던 마을이 있어요."));let n=P("div","nums");n.style.marginTop="12px",e.append(n);for(let s=0;s<=30;s++){let r=P("button",y.slot===s?"on":"",s||"없음",async()=>{at("tap"),await ig(s),y.closePanel(),i()});n.append(r),ga("s"+s).then(a=>{a&&a.avatar&&r.classList.add("has")})}}async function ig(i){y.S&&y.S.avatar&&y.slot!==i&&await Re(1);let t=await Promise.all([...Array(31).keys()].map(s=>ga("s"+s))),e=t[i];y.slot=i;try{localStorage.setItem("cv.last",i)}catch{}y.S=Object.assign(Tm(),e||{});for(let s of["obs","talk","fav","cards","q","look"])(!y.S[s]||typeof y.S[s]!="object")&&(y.S[s]={});for(let s of["chars","live","drops","pick","entry","v","h","friends"])Array.isArray(y.S[s])||(y.S[s]=[]);y.S.v=y.S.v.filter(s=>Si[s.id]),y.S.h=y.S.h.filter(s=>Si[s.id]);let n=[];for(let s=0;s<=30;s++){if(s===i)continue;let r=t[s];if(r&&r.entry)for(let a of r.entry.slice(0,1)){let o=Lo((r.chars||[]).find(l=>l.id===a));o&&(o.fid="n"+s+o.id,o.by=s?s+"번 친구":"다른 친구",n.push(o))}}n.sort(()=>Math.random()-.5),y.friends=[...y.S.friends.map(s=>Object.assign(Lo(s)||{},{fid:s.fid,by:s.by||"친구"})).filter(s=>s.parts),...n].slice(0,3),y.others=n}y.enterVillage=sg;function sg(){y.fade(()=>{let i=y.S,t=qo(i.avatar);y.title=0,y.hold=0,y.camAt=null,Ft.sky.h=i.time||9,(i.time>19||i.time<6)&&(Ft.sky.h=8),Ft.sky.w="sun",Wn(),qf(),Sa(),i.pos?(t.x=i.pos[0],t.z=i.pos[1],t.ry=i.pos[2],t.yaw=t.ry+Math.PI):(t.x=1.2,t.z=9.8,t.ry=Math.PI,t.yaw=0),t.y=Ae(t.x,t.z)+.3;let e=y2(t);t.look.set(t.x,t.y+1.2,t.z),y.setMode("play"),Ru(),Re(),i.tut||(i.tut=1,Re(),y.toast(pe.touch?"왼쪽 아래를 밀면 걷고, 오른쪽을 밀면 둘러봐요.":"W, A, S, D로 걷고, 마우스로 끌면 둘러봐요.",{ms:5e3}),y.toast("모모에게 가서 말을 걸어 봐요!",{ms:4e3}))})}var y2=i=>{Ft.vil.S.push(i,.34,i.y)};y.warn=()=>{y.warned||(y.warned=1,y.toast("이 기기에 저장하지 못했어요. 저장 공간을 확인해 주세요.",{ms:5e3}))};(async()=>{pe.touch&&document.body.classList.add("touch"),addEventListener("keydown",n=>{n.key},!0),y.auto=1;let i=pe.touch||innerWidth<900;y.q=i?1:2;try{await Promise.race([document.fonts.load("20px Jua","가"),new Promise(n=>setTimeout(n,2500))])}catch{}try{await bm(),await Am((n,s)=>{_e("#load .bar i").style.width=n*100+"%",_e("#lmsg").textContent=s})}catch(n){console.error(n),_e("#lmsg").textContent="이 기기에서는 3차원 그림을 켤 수 없어요. 다른 브라우저로 열어 주세요.";return}let t=0;try{t=+localStorage.getItem("cv.last")||0}catch{}await ig(t),y.S.avatar&&(Wn(),qf()),qo(y.S.avatar||Xf()),g2(),_e("#load").style.opacity=0,setTimeout(()=>_e("#load").remove(),500),requestAnimationFrame(pu);let e=()=>{y.S&&y.S.avatar&&Re(1)};document.addEventListener("visibilitychange",()=>{document.hidden&&e()}),addEventListener("pagehide",e),y.ready=1})();window.__cv={rad:Hs,LIM:Uo,dbGet:ga,STN:$o,DROPS:Vo,ACORN:Hf,SHELL:du,toScreen:Zo,G:y,E:Ft,In:pe,OBS:Mi,NPC:zi,WORKS:da,QUEST:ki,runTasks:mu,tasks:Wo,warp:Zf,enter:ya,PG:ke,save:Re,syncMine:Wn,syncItems:qf};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
