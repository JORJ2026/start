/* OffCourseRally (first released as TURFBURNER) — World Mower & Cart Rally. Produced by Jack Orville Rose Jr. */
(()=>{var Uf=Object.defineProperty;var Nf=(s,t)=>{for(var e in t)Uf(s,e,{get:t[e],enumerable:!0})};var Bc="170";var Ff=0,tu=1,Bf=2;var Ga=1,zc=2,jn=3,yi=0,Qe=1,De=2,Fn=0,xi=1,_i=2,eu=3,nu=4,zf=5,zi=100,Of=101,Hf=102,Gf=103,Vf=104,Wf=200,$f=201,Xf=202,qf=203,pl=204,ml=205,Yf=206,Zf=207,Jf=208,Kf=209,jf=210,Qf=211,tp=212,ep=213,np=214,gl=0,xl=1,vl=2,bs=3,yl=4,_l=5,bl=6,wl=7,Oc=0,ip=1,sp=2,vi=0,Hc=1,Gc=2,Vc=3,yr=4,rp=5,Wc=6,$c=7;var pd=300,ws=301,Ms=302,Ml=303,Sl=304,Va=306,Ss=1e3,Gi=1001,El=1002,xn=1003,ap=1004;var zr=1005;var Un=1006,ko=1007;var Vi=1008;var ni=1009,md=1010,gd=1011,ur=1012,Xc=1013,Wi=1014,Nn=1015,vn=1016,qc=1017,Yc=1018,Es=1020,xd=35902,vd=1021,yd=1022,Cn=1023,_d=1024,bd=1025,vs=1026,Ts=1027,Zc=1028,Jc=1029,wd=1030,Kc=1031;var jc=1033,fa=33776,pa=33777,ma=33778,ga=33779,Tl=35840,Al=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37808,kl=37809,Ul=37810,Nl=37811,Fl=37812,Bl=37813,zl=37814,Ol=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,$l=37820,Xl=37821,xa=36492,ql=36494,Yl=36495,Md=36283,Zl=36284,Jl=36285,Kl=36286;var va=2300,jl=2301,Uo=2302,iu=2400,su=2401,ru=2402;var op=3200,lp=3201;var Qc=0,cp=1,gi="",ze="srgb",Fs="srgb-linear",Wa="linear",pe="srgb";var es=7680;var au=519,hp=512,up=513,dp=514,Sd=515,fp=516,pp=517,mp=518,gp=519,ou=35044;var lu="300 es",ti=2e3,ya=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cu=1234567,ar=Math.PI/180,As=180/Math.PI;function Bs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function $e(s,t,e){return Math.max(t,Math.min(e,s))}function th(s,t){return(s%t+t)%t}function xp(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function vp(s,t,e){return s!==t?(e-s)/(t-s):0}function or(s,t,e){return(1-e)*s+e*t}function yp(s,t,e,n){return or(s,t,1-Math.exp(-e*n))}function _p(s,t=1){return t-Math.abs(th(s,t*2)-t)}function bp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function wp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Mp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Sp(s,t){return s+Math.random()*(t-s)}function Ep(s){return s*(.5-Math.random())}function Tp(s){s!==void 0&&(cu=s);let t=cu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ap(s){return s*ar}function Rp(s){return s*As}function Cp(s){return(s&s-1)===0&&s!==0}function Ip(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ed={DEG2RAD:ar,RAD2DEG:As,generateUUID:Bs,clamp:$e,euclideanModulo:th,mapLinear:xp,inverseLerp:vp,lerp:or,damp:yp,pingpong:_p,smoothstep:bp,smootherstep:wp,randInt:Mp,randFloat:Sp,randFloatSpread:Ep,seededRandom:Tp,degToRad:Ap,radToDeg:Rp,isPowerOfTwo:Cp,ceilPowerOfTwo:Ip,floorPowerOfTwo:Pp,setQuaternionFromProperEuler:Lp,normalize:sn,denormalize:gs},gt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],p=i[3],g=i[6],v=i[1],y=i[4],_=i[7],T=i[2],M=i[5],A=i[8];return r[0]=a*x+o*v+l*T,r[3]=a*p+o*y+l*M,r[6]=a*g+o*_+l*A,r[1]=c*x+h*v+u*T,r[4]=c*p+h*y+u*M,r[7]=c*g+h*_+u*A,r[2]=d*x+f*v+m*T,r[5]=d*p+f*y+m*M,r[8]=d*g+f*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new Yt;function Td(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function dr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Dp(){let s=dr("canvas");return s.style.display="block",s}var hu={};function sr(s){s in hu||(hu[s]=!0,console.warn(s))}function kp(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Up(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Np(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var uu=[.64,.33,.3,.6,.15,.06],du=[.2126,.7152,.0722],fu=[.3127,.329],pu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[Fs]:{primaries:uu,whitePoint:fu,transfer:Wa,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:du,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:uu,whitePoint:fu,transfer:pe,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:du,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var ns,Ql=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=dr("canvas")),ns.width=t.width,ns.height=t.height;let n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,_a=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Fo(i[a].image)):r.push(Fo(i[a]))}else r=Fo(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,an=class s extends bi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Gi,i=Gi,r=Un,a=Vi,o=Cn,l=ni,c=s.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Bs(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case El:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case El:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=pd;an.DEFAULT_ANISOTROPY=1;var ve=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(f+1)/2,T=(g+1)/2,M=(h+d)/4,A=(u+x)/4,R=(m+p)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=A/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=M/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=R/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new _a(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ec=class extends an{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*x,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,g*v);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T}let _=o*v;if(l=l*p+d*_,c=c*p+f*_,h=h*p+m*_,u=u*p+x*_,p===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new P,gu=new un,In=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Hr.subVectors(this.max,Js),is.subVectors(t.a,Js),ss.subVectors(t.b,Js),rs.subVectors(t.c,Js),hi.subVectors(ss,is),ui.subVectors(rs,ss),Li.subVectors(is,rs);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Li.z,Li.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Li.z,0,-Li.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Li.y,Li.x,0];return!zo(e,is,ss,rs,Hr)||(e=[1,0,0,0,1,0,0,0,1],!zo(e,is,ss,rs,Hr))?!1:(Gr.crossVectors(hi,ui),e=[Gr.x,Gr.y,Gr.z],zo(e,is,ss,rs,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new P,new P,new P,new P,new P,new P,new P,new P],Tn=new P,Or=new In,is=new P,ss=new P,rs=new P,hi=new P,ui=new P,Li=new P,Js=new P,Hr=new P,Gr=new P,Di=new P;function zo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Di.fromArray(s,r);let o=i.x*Math.abs(Di.x)+i.y*Math.abs(Di.y)+i.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var zp=new In,Ks=new P,Oo=new P,ii=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Oo)),this.expandByPoint(Ks.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new P,Ho=new P,Vr=new P,di=new P,Go=new P,Wr=new P,Vo=new P,fr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ho.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),di.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=di.dot(this.direction),l=-di.dot(Vr),c=di.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ho).addScaledVector(Vr,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),i=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,i,r){Go.subVectors(e,t),Wr.subVectors(n,t),Vo.crossVectors(Go,Wr);let a=this.direction.dot(Vo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,t);let l=o*this.direction.dot(Wr.crossVectors(di,Wr));if(l<0)return null;let c=o*this.direction.dot(Go.cross(di));if(c<0||l+c>a)return null;let h=-o*di.dot(Vo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,m,x,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,m,x,p)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Hp)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fi.crossVectors(n,mn),fi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fi.crossVectors(n,mn)),fi.normalize(),$r.crossVectors(mn,fi),i[0]=fi.x,i[4]=$r.x,i[8]=mn.x,i[1]=fi.y,i[5]=$r.y,i[9]=mn.y,i[2]=fi.z,i[6]=$r.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],v=n[3],y=n[7],_=n[11],T=n[15],M=i[0],A=i[4],R=i[8],b=i[12],w=i[1],I=i[5],L=i[9],D=i[13],W=i[2],tt=i[6],Y=i[10],st=i[14],V=i[3],at=i[7],ft=i[11],k=i[15];return r[0]=a*M+o*w+l*W+c*V,r[4]=a*A+o*I+l*tt+c*at,r[8]=a*R+o*L+l*Y+c*ft,r[12]=a*b+o*D+l*st+c*k,r[1]=h*M+u*w+d*W+f*V,r[5]=h*A+u*I+d*tt+f*at,r[9]=h*R+u*L+d*Y+f*ft,r[13]=h*b+u*D+d*st+f*k,r[2]=m*M+x*w+p*W+g*V,r[6]=m*A+x*I+p*tt+g*at,r[10]=m*R+x*L+p*Y+g*ft,r[14]=m*b+x*D+p*st+g*k,r[3]=v*M+y*w+_*W+T*V,r[7]=v*A+y*I+_*tt+T*at,r[11]=v*R+y*L+_*Y+T*ft,r[15]=v*b+y*D+_*st+T*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15];return m*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+p*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],v=u*p*c-x*d*c+x*l*f-o*p*f-u*l*g+o*d*g,y=m*d*c-h*p*c-m*l*f+a*p*f+h*l*g-a*d*g,_=h*x*c-m*u*c+m*o*f-a*x*f-h*o*g+a*u*g,T=m*u*l-h*x*l-m*o*d+a*x*d+h*o*p-a*u*p,M=e*v+n*y+i*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=v*A,t[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*g-n*d*g)*A,t[2]=(o*p*r-x*l*r+x*i*c-n*p*c-o*i*g+n*l*g)*A,t[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=y*A,t[5]=(h*p*r-m*d*r+m*i*f-e*p*f-h*i*g+e*d*g)*A,t[6]=(m*l*r-a*p*r-m*i*c+e*p*c+a*i*g-e*l*g)*A,t[7]=(a*d*r-h*l*r+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=_*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*g-e*u*g)*A,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*g+e*o*g)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=T*A,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*p+e*u*p)*A,t[14]=(m*o*i-a*x*i-m*n*l+e*x*l+a*n*p-e*o*p)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,v=l*c,y=l*h,_=l*u,T=n.x,M=n.y,A=n.z;return i[0]=(1-(x+g))*T,i[1]=(f+_)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(f-_)*M,i[5]=(1-(d+g))*M,i[6]=(p+v)*M,i[7]=0,i[8]=(m+y)*A,i[9]=(p-v)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=as.set(i[0],i[1],i[2]).length(),a=as.set(i[4],i[5],i[6]).length(),o=as.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);let c=1/r,h=1/a,u=1/o;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ti){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,m;if(o===ti)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ya)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ti){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*c,f=(n+i)*h,m,x;if(o===ti)m=(a+r)*u,x=-2*u;else if(o===ya)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new P,An=new re,Op=new P(0,0,0),Hp=new P(1,1,1),fi=new P,$r=new P,mn=new P,xu=new re,vu=new un,qe=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,yu=new P,os=new un,Zn=new re,Xr=new P,js=new P,Vp=new P,Wp=new un,_u=new P(1,0,0),bu=new P(0,1,0),wu=new P(0,0,1),Mu={type:"added"},$p={type:"removed"},ls={type:"childadded",child:null},Wo={type:"childremoved",child:null},ke=class s extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new qe,n=new un,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Yt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(bu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return yu.copy(t).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(bu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(js,Xr,this.up):Zn.lookAt(Xr,js,this.up),this.quaternion.setFromRotationMatrix(Zn),i&&(Zn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Zn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ke.DEFAULT_UP=new P(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new P,Jn=new P,$o=new P,Kn=new P,cs=new P,hs=new P,Su=new P,Xo=new P,qo=new P,Yo=new P,Zo=new ve,Jo=new ve,Ko=new ve,Oi=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),Jn.subVectors(n,e),$o.subVectors(t,e);let a=Rn.dot(Rn),o=Rn.dot(Jn),l=Rn.dot($o),c=Jn.dot(Jn),h=Jn.dot($o),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Zo.setScalar(0),Jo.setScalar(0),Ko.setScalar(0),Zo.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Ko.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Zo,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Ko,r.z),a}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;cs.subVectors(i,n),hs.subVectors(r,n),Xo.subVectors(t,n);let l=cs.dot(Xo),c=hs.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,i);let h=cs.dot(qo),u=hs.dot(qo);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(cs,a);Yo.subVectors(t,r);let f=cs.dot(Yo),m=hs.dot(Yo);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(hs,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Su.subVectors(r,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Su,o);let g=1/(p+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function jo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=th(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jo(a,r,t+1/3),this.g=jo(a,r,t),this.b=jo(a,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ee.fromWorkingColorSpace(je.copy(this),t),Math.round($e(je.r*255,0,255))*65536+Math.round($e(je.g*255,0,255))*256+Math.round($e(je.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(je.copy(this),e);let n=je.r,i=je.g,r=je.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ze){ee.fromWorkingColorSpace(je.copy(this),t);let e=je.r,n=je.g,i=je.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(qr);let n=or(pi.h,qr.h,e),i=or(pi.s,qr.s,e),r=or(pi.l,qr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new ct;ct.NAMES=Ad;var Xp=0,Bn=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Bs(),this.name="",this.blending=xi,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},he=class extends Bn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new P,Yr=new gt,Kt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ou&&(t.usage=this.usage),t}};var Ma=class extends Kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sa=class extends Kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},qp=0,wn=new re,Qo=new ke,us=new P,gn=new In,Qs=new In,Be=new P,jt=class s extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?Sa:Ma)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(gn.min,Qs.min),gn.expandByPoint(Be),Be.addVectors(gn.max,Qs.max),gn.expandByPoint(Be)):(gn.expandByPoint(Qs.min),gn.expandByPoint(Qs.max))}gn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Be.add(us)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let c=new P,h=new P,u=new P,d=new gt,f=new gt,m=new gt,x=new P,p=new P;function g(R,b,w){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(I),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),o[R].add(x),o[b].add(x),o[w].add(x),l[R].add(p),l[b].add(p),l[w].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,b=v.length;R<b;++R){let w=v[R],I=w.start,L=w.count;for(let D=I,W=I+L;D<W;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new P,_=new P,T=new P,M=new P;function A(R){T.fromBufferAttribute(i,R),M.copy(T);let b=o[R];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(M,b);let I=_.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,b=v.length;R<b;++R){let w=v[R],I=w.start,L=w.count;for(let D=I,W=I+L;D<W;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new Kt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new re,ki=new fr,Zr=new ii,Tu=new P,Jr=new P,Kr=new P,jr=new P,tl=new P,Qr=new P,Au=new P,ta=new P,ut=class extends ke{constructor(t=new jt,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(tl.fromBufferAttribute(u,t),a?Qr.addScaledVector(tl,h):Qr.addScaledVector(tl.sub(e),h))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Zr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Zr,Tu)===null||ki.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let M=o.getX(_),A=o.getX(_+1),R=o.getX(_+2);i=ea(this,g,t,n,c,h,u,M,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=o.getX(p),y=o.getX(p+1),_=o.getX(p+2);i=ea(this,a,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let p=d[m],g=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,T=y;_<T;_+=3){let M=_,A=_+1,R=_+2;i=ea(this,g,t,n,c,h,u,M,A,R),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let v=p,y=p+1,_=p+2;i=ea(this,a,t,n,c,h,u,v,y,_),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Yp(s,t,e,n,i,r,a,o){let l;if(t.side===Qe?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===yi,o),l===null)return null;ta.copy(o),ta.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:s}}function ea(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Jr),s.getVertexPosition(l,Kr),s.getVertexPosition(c,jr);let h=Yp(s,t,e,n,Jr,Kr,jr,Au);if(h){let u=new P;Oi.getBarycoord(Au,Jr,Kr,jr,u),i&&(h.uv=Oi.getInterpolatedAttribute(i,o,l,c,u,new gt)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,o,l,c,u,new gt)),a&&(h.normal=Oi.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Oi.getNormal(Jr,Kr,jr,d.normal),h.face=d,h.barycoord=u}return h}var Gt=class s extends jt{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(x,p,g,v,y,_,T,M,A,R,b){let w=_/A,I=T/R,L=_/2,D=T/2,W=M/2,tt=A+1,Y=R+1,st=0,V=0,at=new P;for(let ft=0;ft<Y;ft++){let k=ft*I-D;for(let j=0;j<tt;j++){let J=j*w-L;at[x]=J*v,at[p]=k*y,at[g]=W,c.push(at.x,at.y,at.z),at[x]=0,at[p]=0,at[g]=M>0?1:-1,h.push(at.x,at.y,at.z),u.push(j/A),u.push(1-ft/R),st+=1}}for(let ft=0;ft<R;ft++)for(let k=0;k<A;k++){let j=d+k+tt*ft,J=d+k+tt*(ft+1),F=d+(k+1)+tt*(ft+1),O=d+(k+1)+tt*ft;l.push(j,J,O),l.push(J,F,O),V+=6}o.addGroup(f,V,b),f+=V,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=Rs(s[e]);for(let i in n)t[i]=n[i]}return t}function Zp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Si={clone:Rs,merge:rn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Bn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ea=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new P,Ru=new gt,Cu=new gt,Oe=class extends Ea{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,fs=1,nc=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Oe(ds,fs,t,e);i.layers=this.layers,this.add(i);let r=new Oe(ds,fs,t,e);r.layers=this.layers,this.add(r);let a=new Oe(ds,fs,t,e);a.layers=this.layers,this.add(a);let o=new Oe(ds,fs,t,e);o.layers=this.layers,this.add(o);let l=new Oe(ds,fs,t,e);l.layers=this.layers,this.add(l);let c=new Oe(ds,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ta=class extends an{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ic=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gt(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:Fn});r.uniforms.tEquirect.value=e;let a=new ut(i,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Un),new nc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},el=new P,jp=new P,Qp=new Yt,Qn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=el.subVectors(n,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(el),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qp.getNormalMatrix(t),i=this.coplanarPoint(el).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new ii,na=new P,pr=class{constructor(t=new Qn,e=new Qn,n=new Qn,i=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],x=i[10],p=i[11],g=i[12],v=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,p-f,_-g).normalize(),n[1].setComponents(l+r,d+c,p+f,_+g).normalize(),n[2].setComponents(l+a,d+h,p+m,_+v).normalize(),n[3].setComponents(l-a,d-h,p-m,_-v).normalize(),n[4].setComponents(l-o,d-u,p-x,_-y).normalize(),e===ti)n[5].setComponents(l+o,d+u,p+x,_+y).normalize();else if(e===ya)n[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(na.x=i.normal.x>0?t.max.x:t.min.x,na.y=i.normal.y>0?t.max.y:t.min.y,na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Cd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function t0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var He=class s extends jt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let v=g*d-a;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let y=v+c*g,_=v+c*(g+1),T=v+1+c*(g+1),M=v+1+c*g;f.push(y,_,M),f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},e0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n0=`#ifdef USE_ALPHAHASH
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
#endif`,i0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,h0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,m0=`#ifdef USE_BUMPMAP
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
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,E0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T0=`vec3 transformedNormal = objectNormal;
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
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X0=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,q0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Q0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,om=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hm=`#if defined( USE_POINTS_UV )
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
#endif`,um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lg=`#define DISTANCE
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
}`,cg=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,bg=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,Tg=`#define TOON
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
}`,Ag=`#define TOON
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
}`,Rg=`uniform float size;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 color;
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
}`,Lg=`uniform float rotation;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:e0,alphahash_pars_fragment:n0,alphamap_fragment:i0,alphamap_pars_fragment:s0,alphatest_fragment:r0,alphatest_pars_fragment:a0,aomap_fragment:o0,aomap_pars_fragment:l0,batching_pars_vertex:c0,batching_vertex:h0,begin_vertex:u0,beginnormal_vertex:d0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:m0,clipping_planes_fragment:g0,clipping_planes_pars_fragment:x0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:y0,color_fragment:_0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:M0,common:S0,cube_uv_reflection_fragment:E0,defaultnormal_vertex:T0,displacementmap_pars_vertex:A0,displacementmap_vertex:R0,emissivemap_fragment:C0,emissivemap_pars_fragment:I0,colorspace_fragment:P0,colorspace_pars_fragment:L0,envmap_fragment:D0,envmap_common_pars_fragment:k0,envmap_pars_fragment:U0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:q0,envmap_vertex:F0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:O0,fog_pars_fragment:H0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:V0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:$0,lights_pars_begin:X0,lights_toon_fragment:Y0,lights_toon_pars_fragment:Z0,lights_phong_fragment:J0,lights_phong_pars_fragment:K0,lights_physical_fragment:j0,lights_physical_pars_fragment:Q0,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:am,map_fragment:om,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:hm,metalnessmap_fragment:um,metalnessmap_pars_fragment:dm,morphinstance_vertex:fm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:ym,normal_pars_fragment:_m,normal_pars_vertex:bm,normal_vertex:wm,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Am,opaque_fragment:Rm,packing:Cm,premultiplied_alpha_fragment:Im,project_vertex:Pm,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Bm,shadowmask_pars_fragment:zm,skinbase_vertex:Om,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Vm,specularmap_fragment:Wm,specularmap_pars_fragment:$m,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:Km,uv_vertex:jm,worldpos_vertex:Qm,background_vert:tg,background_frag:eg,backgroundCube_vert:ng,backgroundCube_frag:ig,cube_vert:sg,cube_frag:rg,depth_vert:ag,depth_frag:og,distanceRGBA_vert:lg,distanceRGBA_frag:cg,equirect_vert:hg,equirect_frag:ug,linedashed_vert:dg,linedashed_frag:fg,meshbasic_vert:pg,meshbasic_frag:mg,meshlambert_vert:gg,meshlambert_frag:xg,meshmatcap_vert:vg,meshmatcap_frag:yg,meshnormal_vert:_g,meshnormal_frag:bg,meshphong_vert:wg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:Eg,meshtoon_vert:Tg,meshtoon_frag:Ag,points_vert:Rg,points_frag:Cg,shadow_vert:Ig,shadow_frag:Pg,sprite_vert:Lg,sprite_frag:Dg},dt={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},kn={basic:{uniforms:rn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:rn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:rn([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:rn([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:rn([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new ct(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:rn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:rn([dt.points,dt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:rn([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:rn([dt.common,dt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:rn([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:rn([dt.sprite,dt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:rn([dt.common,dt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:rn([dt.lights,dt.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};kn.physical={uniforms:rn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var ia={r:0,b:0,g:0},Ni=new qe,kg=new re;function Ug(s,t,e,n,i,r,a){let o=new ct(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=m(v);_===null?g(o,l):_&&_.isColor&&(g(_,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,y){let _=m(y);_&&(_.isCubeTexture||_.mapping===Va)?(h===void 0&&(h=new ut(new Gt(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:Rs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ni.copy(y.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(Ni)),h.material.toneMapped=ee.getTransfer(_.colorSpace)!==pe,(u!==_||d!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ut(new He(2,2),new Ae({name:"BackgroundMaterial",uniforms:Rs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ee.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,y){v.getRGB(ia,Rd(s)),n.buffers.color.setClear(ia.r,ia.g,ia.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(o,l)},render:x,addToRenderList:p}}function Ng(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(w,I,L,D,W){let tt=!1,Y=u(D,L,I);r!==Y&&(r=Y,c(r.object)),tt=f(w,D,L,W),tt&&m(w,D,L,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(tt||a)&&(a=!1,_(w,I,L,D),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function h(w){return s.deleteVertexArray(w)}function u(w,I,L){let D=L.wireframe===!0,W=n[w.id];W===void 0&&(W={},n[w.id]=W);let tt=W[I.id];tt===void 0&&(tt={},W[I.id]=tt);let Y=tt[D];return Y===void 0&&(Y=d(l()),tt[D]=Y),Y}function d(w){let I=[],L=[],D=[];for(let W=0;W<e;W++)I[W]=0,L[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:D,object:w,attributes:{},index:null}}function f(w,I,L,D){let W=r.attributes,tt=I.attributes,Y=0,st=L.getAttributes();for(let V in st)if(st[V].location>=0){let ft=W[V],k=tt[V];if(k===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),ft===void 0||ft.attribute!==k||k&&ft.data!==k.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function m(w,I,L,D){let W={},tt=I.attributes,Y=0,st=L.getAttributes();for(let V in st)if(st[V].location>=0){let ft=tt[V];ft===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ft=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ft=w.instanceColor));let k={};k.attribute=ft,ft&&ft.data&&(k.data=ft.data),W[V]=k,Y++}r.attributes=W,r.attributesNum=Y,r.index=D}function x(){let w=r.newAttributes;for(let I=0,L=w.length;I<L;I++)w[I]=0}function p(w){g(w,0)}function g(w,I){let L=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;L[w]=1,D[w]===0&&(s.enableVertexAttribArray(w),D[w]=1),W[w]!==I&&(s.vertexAttribDivisor(w,I),W[w]=I)}function v(){let w=r.newAttributes,I=r.enabledAttributes;for(let L=0,D=I.length;L<D;L++)I[L]!==w[L]&&(s.disableVertexAttribArray(L),I[L]=0)}function y(w,I,L,D,W,tt,Y){Y===!0?s.vertexAttribIPointer(w,I,L,W,tt):s.vertexAttribPointer(w,I,L,D,W,tt)}function _(w,I,L,D){x();let W=D.attributes,tt=L.getAttributes(),Y=I.defaultAttributeValues;for(let st in tt){let V=tt[st];if(V.location>=0){let at=W[st];if(at===void 0&&(st==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),st==="instanceColor"&&w.instanceColor&&(at=w.instanceColor)),at!==void 0){let ft=at.normalized,k=at.itemSize,j=t.get(at);if(j===void 0)continue;let J=j.buffer,F=j.type,O=j.bytesPerElement,Q=F===s.INT||F===s.UNSIGNED_INT||at.gpuType===Xc;if(at.isInterleavedBufferAttribute){let Z=at.data,ht=Z.stride,pt=at.offset;if(Z.isInstancedInterleavedBuffer){for(let Ft=0;Ft<V.locationSize;Ft++)g(V.location+Ft,Z.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ft=0;Ft<V.locationSize;Ft++)p(V.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ft=0;Ft<V.locationSize;Ft++)y(V.location+Ft,k/V.locationSize,F,ft,ht*O,(pt+k/V.locationSize*Ft)*O,Q)}else{if(at.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)g(V.location+Z,at.meshPerAttribute);w.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Z=0;Z<V.locationSize;Z++)y(V.location+Z,k/V.locationSize,F,ft,k*O,k/V.locationSize*Z*O,Q)}}else if(Y!==void 0){let ft=Y[st];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(V.location,ft);break;case 3:s.vertexAttrib3fv(V.location,ft);break;case 4:s.vertexAttrib4fv(V.location,ft);break;default:s.vertexAttrib1fv(V.location,ft)}}}}v()}function T(){R();for(let w in n){let I=n[w];for(let L in I){let D=I[L];for(let W in D)h(D[W].object),delete D[W];delete I[L]}delete n[w]}}function M(w){if(n[w.id]===void 0)return;let I=n[w.id];for(let L in I){let D=I[L];for(let W in D)h(D[W].object),delete D[W];delete I[L]}delete n[w.id]}function A(w){for(let I in n){let L=n[I];if(L[w.id]===void 0)continue;let D=L[w.id];for(let W in D)h(D[W].object),delete D[W];delete L[w.id]}}function R(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Fg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Cn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ni&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Nn&&!R)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,M=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function zg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Qn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||m===null||m.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,y=v*4,_=g.clippingState||null;l.value=_,_=h(m,d,y,f);for(let T=0;T!==y;++T)_[T]=e[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Og(s){let t=new WeakMap;function e(a,o){return o===Ml?a.mapping=ws:o===Sl&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ml||o===Sl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ic(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Cs=class extends Ea{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,Iu=[.125,.215,.35,.446,.526,.582],Hi=20,nl=new Cs,Pu=new ct,il=null,sl=0,rl=0,al=!1,Bi=(1+Math.sqrt(5))/2,ps=1/Bi,Lu=[new P(-Bi,ps,0),new P(Bi,ps,0),new P(-ps,0,Bi),new P(ps,0,Bi),new P(0,Bi,-ps),new P(0,Bi,ps),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(il,sl,rl),this._renderer.xr.enabled=al,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),il=this._renderer.getRenderTarget(),sl=this._renderer.getActiveCubeFace(),rl=this._renderer.getActiveMipmapLevel(),al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:vn,format:Cn,colorSpace:Fs,depthBuffer:!1},i=Du(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Du(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hg(r)),this._blurMaterial=Gg(r,t,e)}return i}_compileMaterial(t){let e=new ut(this._lodPlanes[0],t);this._renderer.compile(e,nl)}_sceneToCubeUV(t,e,n,i){let o=new Oe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Pu),h.toneMapping=vi,h.autoClear=!1;let f=new he({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new ut(new Gt,f),x=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,x=!0):(f.color.copy(Pu),x=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):v===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let y=this._cubeSize;sa(i,v*y,g>2?y:0,y,y),h.setRenderTarget(i),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ws||t.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ku());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,nl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Lu[(i-r-1)%Lu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ut(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),x=r/m,p=isFinite(r)?1+Math.floor(h*x):Hi;p>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Hi}`);let g=[],v=0;for(let A=0;A<Hi;++A){let R=A/x,b=Math.exp(-R*R/2);g.push(b),A===0?v+=b:A<p&&(v+=2*b)}for(let A=0;A<g.length;A++)g[A]=g[A]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let _=this._sizeLods[i],T=3*_*(i>y-xs?i-y+xs:0),M=4*(this._cubeSize-_);sa(e,T,M,3*_,2*_),l.setRenderTarget(e),l.render(u,nl)}};function Hg(s){let t=[],e=[],n=[],i=s,r=s-xs+1+Iu.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-xs?l=Iu[a-s+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,p=2,g=1,v=new Float32Array(x*m*f),y=new Float32Array(p*m*f),_=new Float32Array(g*m*f);for(let M=0;M<f;M++){let A=M%3*2/3-1,R=M>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];v.set(b,x*m*M),y.set(d,p*m*M);let w=[M,M,M,M,M,M];_.set(w,g*m*M)}let T=new jt;T.setAttribute("position",new Kt(v,x)),T.setAttribute("uv",new Kt(y,p)),T.setAttribute("faceIndex",new Kt(_,g)),t.push(T),i>xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Du(s,t,e){let n=new Xe(s,t,e);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Gg(s,t,e){let n=new Float32Array(Hi),i=new P(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ku(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Uu(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function Vg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ml||l===Sl,h=l===ws||l===Ms;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Is(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Is(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Wg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function $g(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let p=0,g=x.length;p<g;p++)t.remove(x[p])}d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let p=0,g=x.length;p<g;p++)t.update(x[p],s.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let y=0,_=v.length;y<_;y+=3){let T=v[y+0],M=v[y+1],A=v[y+2];d.push(T,M,M,A,A,T)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let T=y+0,M=y+1,A=y+2;d.push(T,M,M,A,A,T)}}else return;let p=new(Td(d)?Sa:Ma)(d,1);p.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Xg(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];e.update(p,n,1)}function u(d,f,m,x){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],x[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let g=0;for(let v=0;v<m;v++)g+=f[v]*x[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yg(s,t,e){let n=new WeakMap,i=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),A=new ba(M,_,T,u);A.type=Nn,A.needsUpdate=!0;let R=y*4;for(let w=0;w<u;w++){let I=p[w],L=g[w],D=v[w],W=_*T*4*w;for(let tt=0;tt<I.count;tt++){let Y=tt*R;f===!0&&(i.fromBufferAttribute(I,tt),M[W+Y+0]=i.x,M[W+Y+1]=i.y,M[W+Y+2]=i.z,M[W+Y+3]=0),m===!0&&(i.fromBufferAttribute(L,tt),M[W+Y+4]=i.x,M[W+Y+5]=i.y,M[W+Y+6]=i.z,M[W+Y+7]=0),x===!0&&(i.fromBufferAttribute(D,tt),M[W+Y+8]=i.x,M[W+Y+9]=i.y,M[W+Y+10]=i.z,M[W+Y+11]=D.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new gt(_,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Zg(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Aa=class extends an{constructor(t,e,n,i,r,a,o,l,c,h=vs){if(h!==vs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Wi),n===void 0&&h===Ts&&(n=Es),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Id=new an,Nu=new Aa(1,1),Pd=new ba,Ld=new ec,Dd=new Ta,Fu=[],Bu=[],zu=new Float32Array(16),Ou=new Float32Array(9),Hu=new Float32Array(4);function zs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fu[i];if(r===void 0&&(r=new Float32Array(i),Fu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function $a(s,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function tx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Hu.set(n),s.uniformMatrix2fv(this.addr,!1,Hu),Ne(e,n)}}function ex(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ou.set(n),s.uniformMatrix3fv(this.addr,!1,Ou),Ne(e,n)}}function nx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;zu.set(n),s.uniformMatrix4fv(this.addr,!1,zu),Ne(e,n)}}function ix(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function rx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function ox(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function ux(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nu.compareFunction=Sd,r=Nu):r=Id,e.setTexture2D(t||r,i)}function dx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ld,i)}function fx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Dd,i)}function px(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Pd,i)}function mx(s){switch(s){case 5126:return Jg;case 35664:return Kg;case 35665:return jg;case 35666:return Qg;case 35674:return tx;case 35675:return ex;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return sx;case 35668:case 35672:return rx;case 35669:case 35673:return ax;case 5125:return ox;case 36294:return lx;case 36295:return cx;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return px}}function gx(s,t){s.uniform1fv(this.addr,t)}function xx(s,t){let e=zs(t,this.size,2);s.uniform2fv(this.addr,e)}function vx(s,t){let e=zs(t,this.size,3);s.uniform3fv(this.addr,e)}function yx(s,t){let e=zs(t,this.size,4);s.uniform4fv(this.addr,e)}function _x(s,t){let e=zs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function bx(s,t){let e=zs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function wx(s,t){let e=zs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mx(s,t){s.uniform1iv(this.addr,t)}function Sx(s,t){s.uniform2iv(this.addr,t)}function Ex(s,t){s.uniform3iv(this.addr,t)}function Tx(s,t){s.uniform4iv(this.addr,t)}function Ax(s,t){s.uniform1uiv(this.addr,t)}function Rx(s,t){s.uniform2uiv(this.addr,t)}function Cx(s,t){s.uniform3uiv(this.addr,t)}function Ix(s,t){s.uniform4uiv(this.addr,t)}function Px(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Id,r[a])}function Lx(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ld,r[a])}function Dx(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Dd,r[a])}function kx(s,t,e){let n=this.cache,i=t.length,r=$a(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function Ux(s){switch(s){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return yx;case 35674:return _x;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Mx;case 35667:case 35671:return Sx;case 35668:case 35672:return Ex;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Rx;case 36295:return Cx;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return kx}}var sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mx(e.type)}},rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ux(e.type)}},ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function Gu(s,t){s.seq.push(t),s.map[t.id]=t}function Nx(s,t,e){let n=s.name,i=n.length;for(ol.lastIndex=0;;){let r=ol.exec(n),a=ol.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Gu(e,c===void 0?new sc(o,s,t):new rc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new ac(o),Gu(e,u)),e=u}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Nx(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Vu(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Fx=37297,Bx=0;function zx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wu=new Yt;function Ox(s){ee._getMatrix(Wu,ee.workingColorSpace,s);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case Wa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function $u(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+zx(s.getShaderSource(t),a)}else return i}function Hx(s,t){let e=Ox(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gx(s,t){let e;switch(t){case Hc:e="Linear";break;case Gc:e="Reinhard";break;case Vc:e="Cineon";break;case yr:e="ACESFilmic";break;case Wc:e="AgX";break;case $c:e="Neutral";break;case rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new P;function Vx(){ee.getLuminanceCoefficients(ra);let s=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function $x(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function rr(s){return s!==""}function Xu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(s){return s.replace(qx,Zx)}var Yx=new Map;function Zx(s,t){let e=Jt[t];if(e===void 0){let n=Yx.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}var Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(s){return s.replace(Jx,Kx)}function Kx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function jx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ga?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===zc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ws:case Ms:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function ev(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case sp:t="ENVMAP_BLENDING_ADD";break}return t}function nv(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function iv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jx(e),c=Qx(e),h=tv(e),u=ev(e),d=nv(e),f=Wx(e),m=$x(r),x=i.createProgram(),p,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`)):(p=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),g=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==vi?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),Vx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=oc(a),a=Xu(a,e),a=qu(a,e),o=oc(o),o=Xu(o,e),o=qu(o,e),a=Yu(a),o=Yu(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+p+a,_=v+g+o,T=Vu(i,i.VERTEX_SHADER,y),M=Vu(i,i.FRAGMENT_SHADER,_);i.attachShader(x,T),i.attachShader(x,M),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(I){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(x).trim(),D=i.getShaderInfoLog(T).trim(),W=i.getShaderInfoLog(M).trim(),tt=!0,Y=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(tt=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,M);else{let st=$u(i,T,"vertex"),V=$u(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+st+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||W==="")&&(Y=!1);Y&&(I.diagnostics={runnable:tt,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:W,prefix:g}})}i.deleteShader(T),i.deleteShader(M),R=new _s(i,x),b=Xx(i,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,Fx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var sv=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cc(t),e.set(t,n)),n}},cc=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(s,t,e,n,i,r,a){let o=new wa,l=new lc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,I,L,D){let W=L.fog,tt=D.geometry,Y=b.isMeshStandardMaterial?L.environment:null,st=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),V=st&&st.mapping===Va?st.image.height:null,at=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ft=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,k=ft!==void 0?ft.length:0,j=0;tt.morphAttributes.position!==void 0&&(j=1),tt.morphAttributes.normal!==void 0&&(j=2),tt.morphAttributes.color!==void 0&&(j=3);let J,F,O,Q;if(at){let xe=kn[at];J=xe.vertexShader,F=xe.fragmentShader}else J=b.vertexShader,F=b.fragmentShader,l.update(b),O=l.getVertexShaderID(b),Q=l.getFragmentShaderID(b);let Z=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),pt=D.isInstancedMesh===!0,Ft=D.isBatchedMesh===!0,te=!!b.map,zt=!!b.matcap,ae=!!st,N=!!b.aoMap,ge=!!b.lightMap,Ot=!!b.bumpMap,wt=!!b.normalMap,At=!!b.displacementMap,oe=!!b.emissiveMap,Pt=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,nt=b.dispersion>0,rt=b.iridescence>0,et=b.sheen>0,Lt=b.transmission>0,xt=S&&!!b.anisotropyMap,Mt=H&&!!b.clearcoatMap,le=H&&!!b.clearcoatNormalMap,ot=H&&!!b.clearcoatRoughnessMap,St=rt&&!!b.iridescenceMap,Ht=rt&&!!b.iridescenceThicknessMap,Vt=et&&!!b.sheenColorMap,Et=et&&!!b.sheenRoughnessMap,ie=!!b.specularMap,Zt=!!b.specularColorMap,_e=!!b.specularIntensityMap,U=Lt&&!!b.transmissionMap,mt=Lt&&!!b.thicknessMap,K=!!b.gradientMap,it=!!b.alphaMap,bt=b.alphaTest>0,vt=!!b.alphaHash,Xt=!!b.extensions,Re=vi;b.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Re=s.toneMapping);let Je={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:F,defines:b.defines,customVertexShaderID:O,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&D._colorsTexture!==null,instancing:pt,instancingColor:pt&&D.instanceColor!==null,instancingMorph:pt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Fs,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:zt,envMap:ae,envMapMode:ae&&st.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:ge,bumpMap:Ot,normalMap:wt,displacementMap:d&&At,emissiveMap:oe,normalMapObjectSpace:wt&&b.normalMapType===cp,normalMapTangentSpace:wt&&b.normalMapType===Qc,metalnessMap:Pt,roughnessMap:C,anisotropy:S,anisotropyMap:xt,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:le,clearcoatRoughnessMap:ot,dispersion:nt,iridescence:rt,iridescenceMap:St,iridescenceThicknessMap:Ht,sheen:et,sheenColorMap:Vt,sheenRoughnessMap:Et,specularMap:ie,specularColorMap:Zt,specularIntensityMap:_e,transmission:Lt,transmissionMap:U,thicknessMap:mt,gradientMap:K,opaque:b.transparent===!1&&b.blending===xi&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:bt,alphaHash:vt,combine:b.combine,mapUv:te&&x(b.map.channel),aoMapUv:N&&x(b.aoMap.channel),lightMapUv:ge&&x(b.lightMap.channel),bumpMapUv:Ot&&x(b.bumpMap.channel),normalMapUv:wt&&x(b.normalMap.channel),displacementMapUv:At&&x(b.displacementMap.channel),emissiveMapUv:oe&&x(b.emissiveMap.channel),metalnessMapUv:Pt&&x(b.metalnessMap.channel),roughnessMapUv:C&&x(b.roughnessMap.channel),anisotropyMapUv:xt&&x(b.anisotropyMap.channel),clearcoatMapUv:Mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(b.sheenRoughnessMap.channel),specularMapUv:ie&&x(b.specularMap.channel),specularColorMapUv:Zt&&x(b.specularColorMap.channel),specularIntensityMapUv:_e&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:mt&&x(b.thicknessMap.channel),alphaMapUv:it&&x(b.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(wt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!tt.attributes.uv&&(te||it),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===De,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function g(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)w.push(I),w.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(w,b),y(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let w=m[b.type],I;if(w){let L=kn[w];I=Si.clone(L.uniforms)}else I=b.uniforms;return I}function T(b,w){let I;for(let L=0,D=h.length;L<D;L++){let W=h[L];if(W.cacheKey===w){I=W,++I.usedTimes;break}}return I===void 0&&(I=new iv(s,w,b,r),h.push(I)),I}function M(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function R(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:R}}function av(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function ov(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ju(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ku(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,m,x,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=p),t++,g}function o(u,d,f,m,x,p){let g=a(u,d,f,m,x,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(u,d,f,m,x,p){let g=a(u,d,f,m,x,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,d){e.length>1&&e.sort(u||ov),n.length>1&&n.sort(d||Ju),i.length>1&&i.sort(d||Ju)}function h(){for(let u=t,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function lv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ku,s.set(n,[a])):i>=r.length?(a=new Ku,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function cv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new ct};break;case"SpotLight":e={position:new P,direction:new P,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":e={color:new ct,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function hv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var uv=0;function dv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function fv(s){let t=new cv,e=hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new re,a=new re;function o(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,v=0,y=0,_=0,T=0,M=0,A=0;c.sort(dv);for(let b=0,w=c.length;b<w;b++){let I=c[b],L=I.color,D=I.intensity,W=I.distance,tt=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],D);A++}else if(I.isDirectionalLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let st=I.shadow,V=e.get(I);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=tt,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=Y,f++}else if(I.isSpotLight){let Y=t.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(L).multiplyScalar(D),Y.distance=W,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[x]=Y;let st=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,st.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[x]=st.matrix,I.castShadow){let V=e.get(I);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=tt,_++}x++}else if(I.isRectAreaLight){let Y=t.get(I);Y.color.copy(L).multiplyScalar(D),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=Y,p++}else if(I.isPointLight){let Y=t.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let st=I.shadow,V=e.get(I);V.shadowIntensity=st.intensity,V.shadowBias=st.bias,V.shadowNormalBias=st.normalBias,V.shadowRadius=st.radius,V.shadowMapSize=st.mapSize,V.shadowCameraNear=st.camera.near,V.shadowCameraFar=st.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=tt,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=Y,m++}else if(I.isHemisphereLight){let Y=t.get(I);Y.skyColor.copy(I.color).multiplyScalar(D),Y.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[g]=Y,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==p||R.hemiLength!==g||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=x,R.rectAreaLength=p,R.hemiLength=g,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=A,n.version=uv++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,p=h.matrixWorldInverse;for(let g=0,v=c.length;g<v;g++){let y=c[g];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function ju(s){let t=new fv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function pv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new ju(s),t.set(i,[o])):r>=a.length?(o=new ju(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var hc=class extends Bn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uc=class extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gv=`uniform sampler2D shadow_pass;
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
}`;function xv(s,t,e){let n=new pr,i=new gt,r=new gt,a=new ve,o=new hc({depthPacking:lp}),l=new uc,c={},h=e.maxTextureSize,u={[yi]:Qe,[Qe]:yi,[De]:De},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:mv,fragmentShader:gv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let g=this.type;this.render=function(M,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;let b=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Fn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=g!==jn&&this.type===jn,W=g===jn&&this.type!==jn;for(let tt=0,Y=M.length;tt<Y;tt++){let st=M[tt],V=st.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let at=V.getFrameExtents();if(i.multiply(at),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,V.mapSize.y=r.y)),V.map===null||D===!0||W===!0){let k=this.type!==jn?{minFilter:xn,magFilter:xn}:{};V.map!==null&&V.map.dispose(),V.map=new Xe(i.x,i.y,k),V.map.texture.name=st.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();let ft=V.getViewportCount();for(let k=0;k<ft;k++){let j=V.getViewport(k);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),L.viewport(a),V.updateMatrices(st,k),n=V.getFrustum(),_(A,R,V.camera,st,this.type)}V.isPointLightShadow!==!0&&this.type===jn&&v(V,R),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(b,w,I)};function v(M,A){let R=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Xe(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(A,null,R,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(A,null,R,f,x,null)}function y(M,A,R,b){let w=null,I=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)w=I;else if(w=R.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=w.uuid,D=A.uuid,W=c[L];W===void 0&&(W={},c[L]=W);let tt=W[D];tt===void 0&&(tt=w.clone(),W[D]=tt,A.addEventListener("dispose",T)),w=tt}if(w.visible=A.visible,w.wireframe=A.wireframe,b===jn?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=s.properties.get(w);L.light=R}return w}function _(M,A,R,b,w){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===jn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let D=t.update(M),W=M.material;if(Array.isArray(W)){let tt=D.groups;for(let Y=0,st=tt.length;Y<st;Y++){let V=tt[Y],at=W[V.materialIndex];if(at&&at.visible){let ft=y(M,at,b,w);M.onBeforeShadow(s,M,A,R,D,ft,V),s.renderBufferDirect(R,null,D,ft,M,V),M.onAfterShadow(s,M,A,R,D,ft,V)}}}else if(W.visible){let tt=y(M,W,b,w);M.onBeforeShadow(s,M,A,R,D,tt,null),s.renderBufferDirect(R,null,D,tt,M,null),M.onAfterShadow(s,M,A,R,D,tt,null)}}let L=M.children;for(let D=0,W=L.length;D<W;D++)_(L[D],A,R,b,w)}function T(M){M.target.removeEventListener("dispose",T);for(let R in c){let b=c[R],w=M.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var vv={[gl]:xl,[vl]:bl,[yl]:wl,[bs]:_l,[xl]:gl,[bl]:vl,[wl]:yl,[_l]:bs};function yv(s,t){function e(){let U=!1,mt=new ve,K=null,it=new ve(0,0,0,0);return{setMask:function(bt){K!==bt&&!U&&(s.colorMask(bt,bt,bt,bt),K=bt)},setLocked:function(bt){U=bt},setClear:function(bt,vt,Xt,Re,Je){Je===!0&&(bt*=Re,vt*=Re,Xt*=Re),mt.set(bt,vt,Xt,Re),it.equals(mt)===!1&&(s.clearColor(bt,vt,Xt,Re),it.copy(mt))},reset:function(){U=!1,K=null,it.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,K=null,it=null,bt=null;return{setReversed:function(vt){if(mt!==vt){let Xt=t.get("EXT_clip_control");mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let Re=bt;bt=null,this.setClear(Re)}mt=vt},getReversed:function(){return mt},setTest:function(vt){vt?Z(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(vt){K!==vt&&!U&&(s.depthMask(vt),K=vt)},setFunc:function(vt){if(mt&&(vt=vv[vt]),it!==vt){switch(vt){case gl:s.depthFunc(s.NEVER);break;case xl:s.depthFunc(s.ALWAYS);break;case vl:s.depthFunc(s.LESS);break;case bs:s.depthFunc(s.LEQUAL);break;case yl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case bl:s.depthFunc(s.GREATER);break;case wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=vt}},setLocked:function(vt){U=vt},setClear:function(vt){bt!==vt&&(mt&&(vt=1-vt),s.clearDepth(vt),bt=vt)},reset:function(){U=!1,K=null,it=null,bt=null,mt=!1}}}function i(){let U=!1,mt=null,K=null,it=null,bt=null,vt=null,Xt=null,Re=null,Je=null;return{setTest:function(xe){U||(xe?Z(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(xe){mt!==xe&&!U&&(s.stencilMask(xe),mt=xe)},setFunc:function(xe,Sn,$n){(K!==xe||it!==Sn||bt!==$n)&&(s.stencilFunc(xe,Sn,$n),K=xe,it=Sn,bt=$n)},setOp:function(xe,Sn,$n){(vt!==xe||Xt!==Sn||Re!==$n)&&(s.stencilOp(xe,Sn,$n),vt=xe,Xt=Sn,Re=$n)},setLocked:function(xe){U=xe},setClear:function(xe){Je!==xe&&(s.clearStencil(xe),Je=xe)},reset:function(){U=!1,mt=null,K=null,it=null,bt=null,vt=null,Xt=null,Re=null,Je=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,v=null,y=null,_=null,T=null,M=null,A=new ct(0,0,0),R=0,b=!1,w=null,I=null,L=null,D=null,W=null,tt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,st=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=st>=1):V.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=st>=2);let at=null,ft={},k=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),J=new ve().fromArray(k),F=new ve().fromArray(j);function O(U,mt,K,it){let bt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(U,vt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<K;Xt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(mt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,bt):s.texImage2D(mt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,bt);return vt}let Q={};Q[s.TEXTURE_2D]=O(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=O(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=O(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=O(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(s.DEPTH_TEST),a.setFunc(bs),Ot(!1),wt(tu),Z(s.CULL_FACE),N(Fn);function Z(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function ht(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function pt(U,mt){return u[U]!==mt?(s.bindFramebuffer(U,mt),u[U]=mt,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=mt),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ft(U,mt){let K=f,it=!1;if(U){K=d.get(mt),K===void 0&&(K=[],d.set(mt,K));let bt=U.textures;if(K.length!==bt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Xt=bt.length;vt<Xt;vt++)K[vt]=s.COLOR_ATTACHMENT0+vt;K.length=bt.length,it=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,it=!0);it&&s.drawBuffers(K)}function te(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let zt={[zi]:s.FUNC_ADD,[Of]:s.FUNC_SUBTRACT,[Hf]:s.FUNC_REVERSE_SUBTRACT};zt[Gf]=s.MIN,zt[Vf]=s.MAX;let ae={[Wf]:s.ZERO,[$f]:s.ONE,[Xf]:s.SRC_COLOR,[pl]:s.SRC_ALPHA,[jf]:s.SRC_ALPHA_SATURATE,[Jf]:s.DST_COLOR,[Yf]:s.DST_ALPHA,[qf]:s.ONE_MINUS_SRC_COLOR,[ml]:s.ONE_MINUS_SRC_ALPHA,[Kf]:s.ONE_MINUS_DST_COLOR,[Zf]:s.ONE_MINUS_DST_ALPHA,[Qf]:s.CONSTANT_COLOR,[tp]:s.ONE_MINUS_CONSTANT_COLOR,[ep]:s.CONSTANT_ALPHA,[np]:s.ONE_MINUS_CONSTANT_ALPHA};function N(U,mt,K,it,bt,vt,Xt,Re,Je,xe){if(U===Fn){x===!0&&(ht(s.BLEND),x=!1);return}if(x===!1&&(Z(s.BLEND),x=!0),U!==zf){if(U!==p||xe!==b){if((g!==zi||_!==zi)&&(s.blendEquation(s.FUNC_ADD),g=zi,_=zi),xe)switch(U){case xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _i:s.blendFunc(s.ONE,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _i:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case eu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,M=null,A.set(0,0,0),R=0,p=U,b=xe}return}bt=bt||mt,vt=vt||K,Xt=Xt||it,(mt!==g||bt!==_)&&(s.blendEquationSeparate(zt[mt],zt[bt]),g=mt,_=bt),(K!==v||it!==y||vt!==T||Xt!==M)&&(s.blendFuncSeparate(ae[K],ae[it],ae[vt],ae[Xt]),v=K,y=it,T=vt,M=Xt),(Re.equals(A)===!1||Je!==R)&&(s.blendColor(Re.r,Re.g,Re.b,Je),A.copy(Re),R=Je),p=U,b=!1}function ge(U,mt){U.side===De?ht(s.CULL_FACE):Z(s.CULL_FACE);let K=U.side===Qe;mt&&(K=!K),Ot(K),U.blending===xi&&U.transparent===!1?N(Fn):N(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let it=U.stencilWrite;o.setTest(it),it&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function wt(U){U!==Ff?(Z(s.CULL_FACE),U!==I&&(U===tu?s.cullFace(s.BACK):U===Bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),I=U}function At(U){U!==L&&(Y&&s.lineWidth(U),L=U)}function oe(U,mt,K){U?(Z(s.POLYGON_OFFSET_FILL),(D!==mt||W!==K)&&(s.polygonOffset(mt,K),D=mt,W=K)):ht(s.POLYGON_OFFSET_FILL)}function Pt(U){U?Z(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function C(U){U===void 0&&(U=s.TEXTURE0+tt-1),at!==U&&(s.activeTexture(U),at=U)}function S(U,mt,K){K===void 0&&(at===null?K=s.TEXTURE0+tt-1:K=at);let it=ft[K];it===void 0&&(it={type:void 0,texture:void 0},ft[K]=it),(it.type!==U||it.texture!==mt)&&(at!==K&&(s.activeTexture(K),at=K),s.bindTexture(U,mt||Q[U]),it.type=U,it.texture=mt)}function H(){let U=ft[at];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function nt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Vt(U){J.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function Et(U){F.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),F.copy(U))}function ie(U,mt){let K=c.get(mt);K===void 0&&(K=new WeakMap,c.set(mt,K));let it=K.get(U);it===void 0&&(it=s.getUniformBlockIndex(mt,U.name),K.set(U,it))}function Zt(U,mt){let it=c.get(mt).get(U);l.get(mt)!==it&&(s.uniformBlockBinding(mt,it,U.__bindingPointIndex),l.set(mt,it))}function _e(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,ft={},u={},d=new WeakMap,f=[],m=null,x=!1,p=null,g=null,v=null,y=null,_=null,T=null,M=null,A=new ct(0,0,0),R=0,b=!1,w=null,I=null,L=null,D=null,W=null,J.set(0,0,s.canvas.width,s.canvas.height),F.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:ht,bindFramebuffer:pt,drawBuffers:Ft,useProgram:te,setBlending:N,setMaterial:ge,setFlipSided:Ot,setCullFace:wt,setLineWidth:At,setPolygonOffset:oe,setScissorTest:Pt,activeTexture:C,bindTexture:S,unbindTexture:H,compressedTexImage2D:nt,compressedTexImage3D:rt,texImage2D:St,texImage3D:Ht,updateUBOMapping:ie,uniformBlockBinding:Zt,texStorage2D:le,texStorage3D:ot,texSubImage2D:et,texSubImage3D:Lt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Mt,scissor:Vt,viewport:Et,reset:_e}}function Qu(s,t,e,n){let i=_v(n);switch(e){case vd:return s*t;case _d:return s*t;case bd:return s*t*2;case Zc:return s*t/i.components*i.byteLength;case Jc:return s*t/i.components*i.byteLength;case wd:return s*t*2/i.components*i.byteLength;case Kc:return s*t*2/i.components*i.byteLength;case yd:return s*t*3/i.components*i.byteLength;case Cn:return s*t*4/i.components*i.byteLength;case jc:return s*t*4/i.components*i.byteLength;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(s,16)*Math.max(t,8)/4;case Tl:case Rl:return Math.max(s,8)*Math.max(t,8)/2;case Il:case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xa:case ql:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Md:case Zl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Jl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(s){switch(s){case ni:case md:return{byteLength:1,components:1};case ur:case gd:case vn:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Wi:case Xc:case Nn:return{byteLength:4,components:1};case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function bv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return f?new OffscreenCanvas(C,S):dr("canvas")}function x(C,S,H){let nt=1,rt=Pt(C);if((rt.width>H||rt.height>H)&&(nt=H/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let et=Math.floor(nt*rt.width),Lt=Math.floor(nt*rt.height);u===void 0&&(u=m(et,Lt));let xt=S?m(et,Lt):u;return xt.width=et,xt.height=Lt,xt.getContext("2d").drawImage(C,0,0,et,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Lt+")."),xt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function p(C){return C.generateMipmaps}function g(C){s.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,S,H,nt,rt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=S;if(S===s.RED&&(H===s.FLOAT&&(et=s.R32F),H===s.HALF_FLOAT&&(et=s.R16F),H===s.UNSIGNED_BYTE&&(et=s.R8)),S===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.R8UI),H===s.UNSIGNED_SHORT&&(et=s.R16UI),H===s.UNSIGNED_INT&&(et=s.R32UI),H===s.BYTE&&(et=s.R8I),H===s.SHORT&&(et=s.R16I),H===s.INT&&(et=s.R32I)),S===s.RG&&(H===s.FLOAT&&(et=s.RG32F),H===s.HALF_FLOAT&&(et=s.RG16F),H===s.UNSIGNED_BYTE&&(et=s.RG8)),S===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.RG8UI),H===s.UNSIGNED_SHORT&&(et=s.RG16UI),H===s.UNSIGNED_INT&&(et=s.RG32UI),H===s.BYTE&&(et=s.RG8I),H===s.SHORT&&(et=s.RG16I),H===s.INT&&(et=s.RG32I)),S===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.RGB8UI),H===s.UNSIGNED_SHORT&&(et=s.RGB16UI),H===s.UNSIGNED_INT&&(et=s.RGB32UI),H===s.BYTE&&(et=s.RGB8I),H===s.SHORT&&(et=s.RGB16I),H===s.INT&&(et=s.RGB32I)),S===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),H===s.UNSIGNED_INT&&(et=s.RGBA32UI),H===s.BYTE&&(et=s.RGBA8I),H===s.SHORT&&(et=s.RGBA16I),H===s.INT&&(et=s.RGBA32I)),S===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),S===s.RGBA){let Lt=rt?Wa:ee.getTransfer(nt);H===s.FLOAT&&(et=s.RGBA32F),H===s.HALF_FLOAT&&(et=s.RGBA16F),H===s.UNSIGNED_BYTE&&(et=Lt===pe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(C,S){let H;return C?S===null||S===Wi||S===Es?H=s.DEPTH24_STENCIL8:S===Nn?H=s.DEPTH32F_STENCIL8:S===ur&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===Es?H=s.DEPTH_COMPONENT24:S===Nn?H=s.DEPTH_COMPONENT32F:S===ur&&(H=s.DEPTH_COMPONENT16),H}function T(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==xn&&C.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function M(C){let S=C.target;S.removeEventListener("dispose",M),R(S),S.isVideoTexture&&h.delete(S)}function A(C){let S=C.target;S.removeEventListener("dispose",A),w(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let H=C.source,nt=d.get(H);if(nt){let rt=nt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(C),Object.keys(nt).length===0&&d.delete(H)}n.remove(C)}function b(C){let S=n.get(C);s.deleteTexture(S.__webglTexture);let H=C.source,nt=d.get(H);delete nt[S.__cacheKey],a.memory.textures--}function w(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let rt=0;rt<S.__webglFramebuffer[nt].length;rt++)s.deleteFramebuffer(S.__webglFramebuffer[nt][rt]);else s.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)s.deleteFramebuffer(S.__webglFramebuffer[nt]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=C.textures;for(let nt=0,rt=H.length;nt<rt;nt++){let et=n.get(H[nt]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(H[nt])}n.remove(C)}let I=0;function L(){I=0}function D(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function W(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function tt(C,S){let H=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){let nt=C.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(H,C,S);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+S)}function Y(C,S){let H=n.get(C);if(C.version>0&&H.__version!==C.version){F(H,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+S)}function st(C,S){let H=n.get(C);if(C.version>0&&H.__version!==C.version){F(H,C,S);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+S)}function V(C,S){let H=n.get(C);if(C.version>0&&H.__version!==C.version){O(H,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+S)}let at={[Ss]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[El]:s.MIRRORED_REPEAT},ft={[xn]:s.NEAREST,[ap]:s.NEAREST_MIPMAP_NEAREST,[zr]:s.NEAREST_MIPMAP_LINEAR,[Un]:s.LINEAR,[ko]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},k={[hp]:s.NEVER,[gp]:s.ALWAYS,[up]:s.LESS,[Sd]:s.LEQUAL,[dp]:s.EQUAL,[mp]:s.GEQUAL,[fp]:s.GREATER,[pp]:s.NOTEQUAL};function j(C,S){if(S.type===Nn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===ko||S.magFilter===zr||S.magFilter===Vi||S.minFilter===Un||S.minFilter===ko||S.minFilter===zr||S.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,at[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,at[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,at[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ft[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,k[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==zr&&S.minFilter!==Vi||S.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function J(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",M));let nt=S.source,rt=d.get(nt);rt===void 0&&(rt={},d.set(nt,rt));let et=W(S);if(et!==C.__cacheKey){rt[et]===void 0&&(rt[et]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),rt[et].usedTimes++;let Lt=rt[C.__cacheKey];Lt!==void 0&&(rt[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(S)),C.__cacheKey=et,C.__webglTexture=rt[et].texture}return H}function F(C,S,H){let nt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=s.TEXTURE_3D);let rt=J(C,S),et=S.source;e.bindTexture(nt,C.__webglTexture,s.TEXTURE0+H);let Lt=n.get(et);if(et.version!==Lt.__version||rt===!0){e.activeTexture(s.TEXTURE0+H);let xt=ee.getPrimaries(ee.workingColorSpace),Mt=S.colorSpace===gi?null:ee.getPrimaries(S.colorSpace),le=S.colorSpace===gi||xt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ot=x(S.image,!1,i.maxTextureSize);ot=oe(S,ot);let St=r.convert(S.format,S.colorSpace),Ht=r.convert(S.type),Vt=y(S.internalFormat,St,Ht,S.colorSpace,S.isVideoTexture);j(nt,S);let Et,ie=S.mipmaps,Zt=S.isVideoTexture!==!0,_e=Lt.__version===void 0||rt===!0,U=et.dataReady,mt=T(S,ot);if(S.isDepthTexture)Vt=_(S.format===Ts,S.type),_e&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,Vt,ot.width,ot.height):e.texImage2D(s.TEXTURE_2D,0,Vt,ot.width,ot.height,0,St,Ht,null));else if(S.isDataTexture)if(ie.length>0){Zt&&_e&&e.texStorage2D(s.TEXTURE_2D,mt,Vt,ie[0].width,ie[0].height);for(let K=0,it=ie.length;K<it;K++)Et=ie[K],Zt?U&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Et.width,Et.height,St,Ht,Et.data):e.texImage2D(s.TEXTURE_2D,K,Vt,Et.width,Et.height,0,St,Ht,Et.data);S.generateMipmaps=!1}else Zt?(_e&&e.texStorage2D(s.TEXTURE_2D,mt,Vt,ot.width,ot.height),U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot.width,ot.height,St,Ht,ot.data)):e.texImage2D(s.TEXTURE_2D,0,Vt,ot.width,ot.height,0,St,Ht,ot.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Zt&&_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Vt,ie[0].width,ie[0].height,ot.depth);for(let K=0,it=ie.length;K<it;K++)if(Et=ie[K],S.format!==Cn)if(St!==null)if(Zt){if(U)if(S.layerUpdates.size>0){let bt=Qu(Et.width,Et.height,S.format,S.type);for(let vt of S.layerUpdates){let Xt=Et.data.subarray(vt*bt/Et.data.BYTES_PER_ELEMENT,(vt+1)*bt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,vt,Et.width,Et.height,1,St,Xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,ot.depth,St,Et.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Vt,Et.width,Et.height,ot.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?U&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Et.width,Et.height,ot.depth,St,Ht,Et.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Vt,Et.width,Et.height,ot.depth,0,St,Ht,Et.data)}else{Zt&&_e&&e.texStorage2D(s.TEXTURE_2D,mt,Vt,ie[0].width,ie[0].height);for(let K=0,it=ie.length;K<it;K++)Et=ie[K],S.format!==Cn?St!==null?Zt?U&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Vt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?U&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Et.width,Et.height,St,Ht,Et.data):e.texImage2D(s.TEXTURE_2D,K,Vt,Et.width,Et.height,0,St,Ht,Et.data)}else if(S.isDataArrayTexture)if(Zt){if(_e&&e.texStorage3D(s.TEXTURE_2D_ARRAY,mt,Vt,ot.width,ot.height,ot.depth),U)if(S.layerUpdates.size>0){let K=Qu(ot.width,ot.height,S.format,S.type);for(let it of S.layerUpdates){let bt=ot.data.subarray(it*K/ot.data.BYTES_PER_ELEMENT,(it+1)*K/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ot.width,ot.height,1,St,Ht,bt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,St,Ht,ot.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,ot.width,ot.height,ot.depth,0,St,Ht,ot.data);else if(S.isData3DTexture)Zt?(_e&&e.texStorage3D(s.TEXTURE_3D,mt,Vt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,St,Ht,ot.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,ot.width,ot.height,ot.depth,0,St,Ht,ot.data);else if(S.isFramebufferTexture){if(_e)if(Zt)e.texStorage2D(s.TEXTURE_2D,mt,Vt,ot.width,ot.height);else{let K=ot.width,it=ot.height;for(let bt=0;bt<mt;bt++)e.texImage2D(s.TEXTURE_2D,bt,Vt,K,it,0,St,Ht,null),K>>=1,it>>=1}}else if(ie.length>0){if(Zt&&_e){let K=Pt(ie[0]);e.texStorage2D(s.TEXTURE_2D,mt,Vt,K.width,K.height)}for(let K=0,it=ie.length;K<it;K++)Et=ie[K],Zt?U&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,St,Ht,Et):e.texImage2D(s.TEXTURE_2D,K,Vt,St,Ht,Et);S.generateMipmaps=!1}else if(Zt){if(_e){let K=Pt(ot);e.texStorage2D(s.TEXTURE_2D,mt,Vt,K.width,K.height)}U&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,Ht,ot)}else e.texImage2D(s.TEXTURE_2D,0,Vt,St,Ht,ot);p(S)&&g(nt),Lt.__version=et.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function O(C,S,H){if(S.image.length!==6)return;let nt=J(C,S),rt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let et=n.get(rt);if(rt.version!==et.__version||nt===!0){e.activeTexture(s.TEXTURE0+H);let Lt=ee.getPrimaries(ee.workingColorSpace),xt=S.colorSpace===gi?null:ee.getPrimaries(S.colorSpace),Mt=S.colorSpace===gi||Lt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let le=S.isCompressedTexture||S.image[0].isCompressedTexture,ot=S.image[0]&&S.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!le&&!ot?St[it]=x(S.image[it],!0,i.maxCubemapSize):St[it]=ot?S.image[it].image:S.image[it],St[it]=oe(S,St[it]);let Ht=St[0],Vt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),ie=y(S.internalFormat,Vt,Et,S.colorSpace),Zt=S.isVideoTexture!==!0,_e=et.__version===void 0||nt===!0,U=rt.dataReady,mt=T(S,Ht);j(s.TEXTURE_CUBE_MAP,S);let K;if(le){Zt&&_e&&e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ie,Ht.width,Ht.height);for(let it=0;it<6;it++){K=St[it].mipmaps;for(let bt=0;bt<K.length;bt++){let vt=K[bt];S.format!==Cn?Vt!==null?Zt?U&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,vt.width,vt.height,Vt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,ie,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,vt.width,vt.height,Vt,Et,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,ie,vt.width,vt.height,0,Vt,Et,vt.data)}}}else{if(K=S.mipmaps,Zt&&_e){K.length>0&&mt++;let it=Pt(St[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,mt,ie,it.width,it.height)}for(let it=0;it<6;it++)if(ot){Zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Vt,Et,St[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ie,St[it].width,St[it].height,0,Vt,Et,St[it].data);for(let bt=0;bt<K.length;bt++){let Xt=K[bt].image[it].image;Zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,Xt.width,Xt.height,Vt,Et,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,ie,Xt.width,Xt.height,0,Vt,Et,Xt.data)}}else{Zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Vt,Et,St[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,ie,Vt,Et,St[it]);for(let bt=0;bt<K.length;bt++){let vt=K[bt];Zt?U&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,Vt,Et,vt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,ie,Vt,Et,vt.image[it])}}}p(S)&&g(s.TEXTURE_CUBE_MAP),et.__version=rt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,H,nt,rt,et){let Lt=r.convert(H.format,H.colorSpace),xt=r.convert(H.type),Mt=y(H.internalFormat,Lt,xt,H.colorSpace),le=n.get(S),ot=n.get(H);if(ot.__renderTarget=S,!le.__hasExternalTextures){let St=Math.max(1,S.width>>et),Ht=Math.max(1,S.height>>et);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Mt,St,Ht,S.depth,0,Lt,xt,null):e.texImage2D(rt,et,Mt,St,Ht,0,Lt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),wt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,nt,rt,ot.__webglTexture,0,Ot(S)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,nt,rt,ot.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Z(C,S,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let nt=S.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,et=_(S.stencilBuffer,rt),Lt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=Ot(S);wt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,et,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,et,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,et,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,C)}else{let nt=S.textures;for(let rt=0;rt<nt.length;rt++){let et=nt[rt],Lt=r.convert(et.format,et.colorSpace),xt=r.convert(et.type),Mt=y(et.internalFormat,Lt,xt,et.colorSpace),le=Ot(S);H&&wt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,le,Mt,S.width,S.height):wt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le,Mt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(S.depthTexture);nt.__renderTarget=S,(!nt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);let rt=nt.__webglTexture,et=Ot(S);if(S.depthTexture.format===vs)wt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Ts)wt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function pt(C){let S=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),nt){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=nt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ht(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]===void 0)S.__webglDepthbuffer[nt]=s.createRenderbuffer(),Z(S.__webglDepthbuffer[nt],C,!1);else{let rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer[nt];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Z(S.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(C,S,H){let nt=n.get(C);S!==void 0&&Q(nt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&pt(C)}function te(C){let S=C.texture,H=n.get(C),nt=n.get(S);C.addEventListener("dispose",A);let rt=C.textures,et=C.isWebGLCubeRenderTarget===!0,Lt=rt.length>1;if(Lt||(nt.__webglTexture===void 0&&(nt.__webglTexture=s.createTexture()),nt.__version=S.version,a.memory.textures++),et){H.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[xt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)H.__webglFramebuffer[xt][Mt]=s.createFramebuffer()}else H.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)H.__webglFramebuffer[xt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let xt=0,Mt=rt.length;xt<Mt;xt++){let le=n.get(rt[xt]);le.__webglTexture===void 0&&(le.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&wt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Mt=rt[xt];H.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[xt]);let le=r.convert(Mt.format,Mt.colorSpace),ot=r.convert(Mt.type),St=y(Mt.internalFormat,le,ot,Mt.colorSpace,C.isXRRenderTarget===!0),Ht=Ot(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,St,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,H.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Z(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,nt.__webglTexture),j(s.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)Q(H.__webglFramebuffer[xt][Mt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Mt);else Q(H.__webglFramebuffer[xt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);p(S)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let xt=0,Mt=rt.length;xt<Mt;xt++){let le=rt[xt],ot=n.get(le);e.bindTexture(s.TEXTURE_2D,ot.__webglTexture),j(s.TEXTURE_2D,le),Q(H.__webglFramebuffer,C,le,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),p(le)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,nt.__webglTexture),j(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)Q(H.__webglFramebuffer[Mt],C,S,s.COLOR_ATTACHMENT0,xt,Mt);else Q(H.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,xt,0);p(S)&&g(xt),e.unbindTexture()}C.depthBuffer&&pt(C)}function zt(C){let S=C.textures;for(let H=0,nt=S.length;H<nt;H++){let rt=S[H];if(p(rt)){let et=v(C),Lt=n.get(rt).__webglTexture;e.bindTexture(et,Lt),g(et),e.unbindTexture()}}}let ae=[],N=[];function ge(C){if(C.samples>0){if(wt(C)===!1){let S=C.textures,H=C.width,nt=C.height,rt=s.COLOR_BUFFER_BIT,et=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(C),xt=S.length>1;if(xt)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Mt]);let le=n.get(S[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,le,0)}s.blitFramebuffer(0,0,H,nt,0,0,H,nt,rt,s.NEAREST),l===!0&&(ae.length=0,N.length=0,ae.push(s.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ae.push(et),N.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[Mt]);let le=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,le,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ot(C){return Math.min(i.maxSamples,C.samples)}function wt(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function oe(C,S){let H=C.colorSpace,nt=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Fs&&H!==gi&&(ee.getTransfer(H)===pe?(nt!==Cn||rt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=tt,this.setTexture2DArray=Y,this.setTexture3D=st,this.setTextureCube=V,this.rebindTextures=Ft,this.setupRenderTarget=te,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=wt}function wv(s,t){function e(n,i=gi){let r,a=ee.getTransfer(i);if(n===ni)return s.UNSIGNED_BYTE;if(n===qc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===md)return s.BYTE;if(n===gd)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===Xc)return s.INT;if(n===Wi)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===vn)return s.HALF_FLOAT;if(n===vd)return s.ALPHA;if(n===yd)return s.RGB;if(n===Cn)return s.RGBA;if(n===_d)return s.LUMINANCE;if(n===bd)return s.LUMINANCE_ALPHA;if(n===vs)return s.DEPTH_COMPONENT;if(n===Ts)return s.DEPTH_STENCIL;if(n===Zc)return s.RED;if(n===Jc)return s.RED_INTEGER;if(n===wd)return s.RG;if(n===Kc)return s.RG_INTEGER;if(n===jc)return s.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===kl||n===Ul||n===Nl||n===Fl||n===Bl||n===zl||n===Ol||n===Hl||n===Gl||n===Vl||n===Wl||n===$l||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Md||n===Zl||n===Jl||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var dc=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mv={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mv)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new an,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:Sv,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new He(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends bi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new fc,p=e.getContextAttributes(),g=null,v=null,y=[],_=[],T=new gt,M=null,A=new Oe;A.viewport=new ve;let R=new Oe;R.viewport=new ve;let b=[A,R],w=new dc,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let O=y[F];return O===void 0&&(O=new lr,y[F]=O),O.getTargetRaySpace()},this.getControllerGrip=function(F){let O=y[F];return O===void 0&&(O=new lr,y[F]=O),O.getGripSpace()},this.getHand=function(F){let O=y[F];return O===void 0&&(O=new lr,y[F]=O),O.getHandSpace()};function D(F){let O=_.indexOf(F.inputSource);if(O===-1)return;let Q=y[O];Q!==void 0&&(Q.update(F.inputSource,F.frame,c||a),Q.dispatchEvent({type:F.type,data:F.inputSource}))}function W(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",tt);for(let F=0;F<y.length;F++){let O=_[F];O!==null&&(_[F]=null,y[F].disconnect(O))}I=null,L=null,x.reset(),t.setRenderTarget(g),f=null,d=null,u=null,i=null,v=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",W),i.addEventListener("inputsourceschange",tt),p.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(T),i.renderState.layers===void 0){let O={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,O),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Xe(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let O=null,Q=null,Z=null;p.depth&&(Z=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=p.stencil?Ts:vs,Q=p.stencil?Es:Wi);let ht={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Xe(d.textureWidth,d.textureHeight,{format:Cn,type:ni,depthTexture:new Aa(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(F){for(let O=0;O<F.removed.length;O++){let Q=F.removed[O],Z=_.indexOf(Q);Z>=0&&(_[Z]=null,y[Z].disconnect(Q))}for(let O=0;O<F.added.length;O++){let Q=F.added[O],Z=_.indexOf(Q);if(Z===-1){for(let pt=0;pt<y.length;pt++)if(pt>=_.length){_.push(Q),Z=pt;break}else if(_[pt]===null){_[pt]=Q,Z=pt;break}if(Z===-1)break}let ht=y[Z];ht&&ht.connect(Q)}}let Y=new P,st=new P;function V(F,O,Q){Y.setFromMatrixPosition(O.matrixWorld),st.setFromMatrixPosition(Q.matrixWorld);let Z=Y.distanceTo(st),ht=O.projectionMatrix.elements,pt=Q.projectionMatrix.elements,Ft=ht[14]/(ht[10]-1),te=ht[14]/(ht[10]+1),zt=(ht[9]+1)/ht[5],ae=(ht[9]-1)/ht[5],N=(ht[8]-1)/ht[0],ge=(pt[8]+1)/pt[0],Ot=Ft*N,wt=Ft*ge,At=Z/(-N+ge),oe=At*-N;if(O.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(oe),F.translateZ(At),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ht[10]===-1)F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let Pt=Ft+At,C=te+At,S=Ot-oe,H=wt+(Z-oe),nt=zt*te/C*Pt,rt=ae*te/C*Pt;F.projectionMatrix.makePerspective(S,H,nt,rt,Pt,C),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function at(F,O){O===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(O.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let O=F.near,Q=F.far;x.texture!==null&&(x.depthNear>0&&(O=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),w.near=R.near=A.near=O,w.far=R.far=A.far=Q,(I!==w.near||L!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,L=w.far),A.layers.mask=F.layers.mask|2,R.layers.mask=F.layers.mask|4,w.layers.mask=A.layers.mask|R.layers.mask;let Z=F.parent,ht=w.cameras;at(w,Z);for(let pt=0;pt<ht.length;pt++)at(ht[pt],Z);ht.length===2?V(w,A,R):w.projectionMatrix.copy(A.projectionMatrix),ft(F,w,Z)};function ft(F,O,Q){Q===null?F.matrix.copy(O.matrixWorld):(F.matrix.copy(Q.matrixWorld),F.matrix.invert(),F.matrix.multiply(O.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(O.projectionMatrix),F.projectionMatrixInverse.copy(O.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=As*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let k=null;function j(F,O){if(h=O.getViewerPose(c||a),m=O,h!==null){let Q=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Z=!1;Q.length!==w.cameras.length&&(w.cameras.length=0,Z=!0);for(let pt=0;pt<Q.length;pt++){let Ft=Q[pt],te=null;if(f!==null)te=f.getViewport(Ft);else{let ae=u.getViewSubImage(d,Ft);te=ae.viewport,pt===0&&(t.setRenderTargetTextures(v,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(v))}let zt=b[pt];zt===void 0&&(zt=new Oe,zt.layers.enable(pt),zt.viewport=new ve,b[pt]=zt),zt.matrix.fromArray(Ft.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Ft.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(te.x,te.y,te.width,te.height),pt===0&&(w.matrix.copy(zt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Z===!0&&w.cameras.push(zt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")){let pt=u.getDepthInformation(Q[0]);pt&&pt.isValid&&pt.texture&&x.init(t,pt,i.renderState)}}for(let Q=0;Q<y.length;Q++){let Z=_[Q],ht=y[Q];Z!==null&&ht!==void 0&&ht.update(Z,O,c||a)}k&&k(F,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),m=null}let J=new Cd;J.setAnimationLoop(j),this.setAnimationLoop=function(F){k=F},this.dispose=function(){}}},Fi=new qe,Tv=new re;function Av(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Rd(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qe&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qe&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),p.envMapRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(Fi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qe&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Rv(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=i[v.id];_===void 0&&(m(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(v,T);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let y=u();v.__bindingPointIndex=y;let _=s.createBuffer(),T=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,T,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],_=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,A=_.length;M<A;M++){let R=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,w=R.length;b<w;b++){let I=R[b];if(f(I,M,b,T)===!0){let L=I.__offset,D=Array.isArray(I.value)?I.value:[I.value],W=0;for(let tt=0;tt<D.length;tt++){let Y=D[tt],st=x(Y);typeof Y=="number"||typeof Y=="boolean"?(I.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,L+W,I.__data)):Y.isMatrix3?(I.__data[0]=Y.elements[0],I.__data[1]=Y.elements[1],I.__data[2]=Y.elements[2],I.__data[3]=0,I.__data[4]=Y.elements[3],I.__data[5]=Y.elements[4],I.__data[6]=Y.elements[5],I.__data[7]=0,I.__data[8]=Y.elements[6],I.__data[9]=Y.elements[7],I.__data[10]=Y.elements[8],I.__data[11]=0):(Y.toArray(I.__data,W),W+=st.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,_,T){let M=v.value,A=y+"_"+_;if(T[A]===void 0)return typeof M=="number"||typeof M=="boolean"?T[A]=M:T[A]=M.clone(),!0;{let R=T[A];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[A]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function m(v){let y=v.uniforms,_=0,T=16;for(let A=0,R=y.length;A<R;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,I=b.length;w<I;w++){let L=b[w],D=Array.isArray(L.value)?L.value:[L.value];for(let W=0,tt=D.length;W<tt;W++){let Y=D[W],st=x(Y),V=_%T,at=V%st.boundary,ft=V+at;_+=at,ft!==0&&T-ft<st.storage&&(_+=T-ft),L.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=st.storage}}}let M=_%T;return M>0&&(_+=T-M),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Ra=class{constructor(t={}){let{canvas:e=Dp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),p=null,g=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=vi,this.toneMappingExposure=1;let _=this,T=!1,M=0,A=0,R=null,b=-1,w=null,I=new ve,L=new ve,D=null,W=new ct(0),tt=0,Y=e.width,st=e.height,V=1,at=null,ft=null,k=new ve(0,0,Y,st),j=new ve(0,0,Y,st),J=!1,F=new pr,O=!1,Q=!1,Z=new re,ht=new re,pt=new P,Ft=new ve,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function ae(){return R===null?V:1}let N=n;function ge(E,B){return e.getContext(E,B)}try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),N===null){let B="webgl2";if(N=ge(B,E),N===null)throw ge(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,wt,At,oe,Pt,C,S,H,nt,rt,et,Lt,xt,Mt,le,ot,St,Ht,Vt,Et,ie,Zt,_e,U;function mt(){Ot=new Wg(N),Ot.init(),Zt=new wv(N,Ot),wt=new Bg(N,Ot,t,Zt),At=new yv(N,Ot),wt.reverseDepthBuffer&&d&&At.buffers.depth.setReversed(!0),oe=new qg(N),Pt=new av,C=new bv(N,Ot,At,Pt,wt,Zt,oe),S=new Og(_),H=new Vg(_),nt=new t0(N),_e=new Ng(N,nt),rt=new $g(N,nt,oe,_e),et=new Zg(N,rt,nt,oe),Vt=new Yg(N,wt,C),ot=new zg(Pt),Lt=new rv(_,S,H,Ot,wt,_e,ot),xt=new Av(_,Pt),Mt=new lv,le=new pv(Ot),Ht=new Ug(_,S,H,At,et,f,l),St=new xv(_,et,wt),U=new Rv(N,oe,wt,At),Et=new Fg(N,Ot,oe),ie=new Xg(N,Ot,oe),oe.programs=Lt.programs,_.capabilities=wt,_.extensions=Ot,_.properties=Pt,_.renderLists=Mt,_.shadowMap=St,_.state=At,_.info=oe}mt();let K=new pc(_,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(Y,st,!1))},this.getSize=function(E){return E.set(Y,st)},this.setSize=function(E,B,X=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,st=B,e.width=Math.floor(E*V),e.height=Math.floor(B*V),X===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Y*V,st*V).floor()},this.setDrawingBufferSize=function(E,B,X){Y=E,st=B,V=X,e.width=Math.floor(E*X),e.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(I)},this.getViewport=function(E){return E.copy(k)},this.setViewport=function(E,B,X,q){E.isVector4?k.set(E.x,E.y,E.z,E.w):k.set(E,B,X,q),At.viewport(I.copy(k).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(j)},this.setScissor=function(E,B,X,q){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,B,X,q),At.scissor(L.copy(j).multiplyScalar(V).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(E){At.setScissorTest(J=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){ft=E},this.getClearColor=function(E){return E.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(E=!0,B=!0,X=!0){let q=0;if(E){let z=!1;if(R!==null){let lt=R.texture.format;z=lt===jc||lt===Kc||lt===Jc}if(z){let lt=R.texture.type,yt=lt===ni||lt===Wi||lt===ur||lt===Es||lt===qc||lt===Yc,Rt=Ht.getClearColor(),Ct=Ht.getClearAlpha(),Wt=Rt.r,qt=Rt.g,It=Rt.b;yt?(m[0]=Wt,m[1]=qt,m[2]=It,m[3]=Ct,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Wt,x[1]=qt,x[2]=It,x[3]=Ct,N.clearBufferiv(N.COLOR,0,x))}else q|=N.COLOR_BUFFER_BIT}B&&(q|=N.DEPTH_BUFFER_BIT),X&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Mt.dispose(),le.dispose(),Pt.dispose(),S.dispose(),H.dispose(),et.dispose(),_e.dispose(),U.dispose(),Lt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Xh),K.removeEventListener("sessionend",qh),Pi.stop()};function it(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=oe.autoReset,B=St.enabled,X=St.autoUpdate,q=St.needsUpdate,z=St.type;mt(),oe.autoReset=E,St.enabled=B,St.autoUpdate=X,St.needsUpdate=q,St.type=z}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){let B=E.target;B.removeEventListener("dispose",Xt),Re(B)}function Re(E){Je(E),Pt.remove(E)}function Je(E){let B=Pt.get(E).programs;B!==void 0&&(B.forEach(function(X){Lt.releaseProgram(X)}),E.isShaderMaterial&&Lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,q,z,lt){B===null&&(B=te);let yt=z.isMesh&&z.matrixWorld.determinant()<0,Rt=Lf(E,B,X,q,z);At.setMaterial(q,yt);let Ct=X.index,Wt=1;if(q.wireframe===!0){if(Ct=rt.getWireframeAttribute(X),Ct===void 0)return;Wt=2}let qt=X.drawRange,It=X.attributes.position,ce=qt.start*Wt,be=(qt.start+qt.count)*Wt;lt!==null&&(ce=Math.max(ce,lt.start*Wt),be=Math.min(be,(lt.start+lt.count)*Wt)),Ct!==null?(ce=Math.max(ce,0),be=Math.min(be,Ct.count)):It!=null&&(ce=Math.max(ce,0),be=Math.min(be,It.count));let we=be-ce;if(we<0||we===1/0)return;_e.setup(z,q,Rt,X,Ct);let hn,de=Et;if(Ct!==null&&(hn=nt.get(Ct),de=ie,de.setIndex(hn)),z.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*ae()),de.setMode(N.LINES)):de.setMode(N.TRIANGLES);else if(z.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),At.setLineWidth(Dt*ae()),z.isLineSegments?de.setMode(N.LINES):z.isLineLoop?de.setMode(N.LINE_LOOP):de.setMode(N.LINE_STRIP)}else z.isPoints?de.setMode(N.POINTS):z.isSprite&&de.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)de.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))de.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Dt=z._multiDrawStarts,Xn=z._multiDrawCounts,fe=z._multiDrawCount,En=Ct?nt.get(Ct).bytesPerElement:1,ts=Pt.get(q).currentProgram.getUniforms();for(let pn=0;pn<fe;pn++)ts.setValue(N,"_gl_DrawID",pn),de.render(Dt[pn]/En,Xn[pn])}else if(z.isInstancedMesh)de.renderInstances(ce,we,z.count);else if(X.isInstancedBufferGeometry){let Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Xn=Math.min(X.instanceCount,Dt);de.renderInstances(ce,we,Xn)}else de.render(ce,we)};function xe(E,B,X){E.transparent===!0&&E.side===De&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,Br(E,B,X),E.side=yi,E.needsUpdate=!0,Br(E,B,X),E.side=De):Br(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),g=le.get(X),g.init(B),y.push(g),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();let q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let lt=z.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){let Rt=lt[yt];xe(Rt,X,z),q.add(Rt)}else xe(lt,X,z),q.add(lt)}),y.pop(),g=null,q},this.compileAsync=function(E,B,X=null){let q=this.compile(E,B,X);return new Promise(z=>{function lt(){if(q.forEach(function(yt){Pt.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){z(E);return}setTimeout(lt,10)}Ot.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Sn=null;function $n(E){Sn&&Sn(E)}function Xh(){Pi.stop()}function qh(){Pi.start()}let Pi=new Cd;Pi.setAnimationLoop($n),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(E){Sn=E,K.setAnimationLoop(E),E===null?Pi.stop():Pi.start()},K.addEventListener("sessionstart",Xh),K.addEventListener("sessionend",qh),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(B),B=K.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,R),g=le.get(E,y.length),g.init(B),y.push(g),ht.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),F.setFromProjectionMatrix(ht),Q=this.localClippingEnabled,O=ot.init(this.clippingPlanes,Q),p=Mt.get(E,v.length),p.init(),v.push(p),K.enabled===!0&&K.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&Do(lt,B,-1/0,_.sortObjects)}Do(E,B,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(at,ft),zt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,zt&&Ht.addToRenderList(p,E),this.info.render.frame++,O===!0&&ot.beginShadows();let X=g.state.shadowsArray;St.render(X,E,B),O===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,z=p.transmissive;if(g.setupLights(),B.isArrayCamera){let lt=B.cameras;if(z.length>0)for(let yt=0,Rt=lt.length;yt<Rt;yt++){let Ct=lt[yt];Zh(q,z,E,Ct)}zt&&Ht.render(E);for(let yt=0,Rt=lt.length;yt<Rt;yt++){let Ct=lt[yt];Yh(p,E,Ct,Ct.viewport)}}else z.length>0&&Zh(q,z,E,B),zt&&Ht.render(E),Yh(p,E,B);R!==null&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(_,E,B),_e.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(g=y[y.length-1],O===!0&&ot.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Do(E,B,X,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||F.intersectsSprite(E)){q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ht);let yt=et.update(E),Rt=E.material;Rt.visible&&p.push(E,yt,Rt,X,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||F.intersectsObject(E))){let yt=et.update(E),Rt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ft.copy(yt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(ht)),Array.isArray(Rt)){let Ct=yt.groups;for(let Wt=0,qt=Ct.length;Wt<qt;Wt++){let It=Ct[Wt],ce=Rt[It.materialIndex];ce&&ce.visible&&p.push(E,yt,ce,X,Ft.z,It)}}else Rt.visible&&p.push(E,yt,Rt,X,Ft.z,null)}}let lt=E.children;for(let yt=0,Rt=lt.length;yt<Rt;yt++)Do(lt[yt],B,X,q)}function Yh(E,B,X,q){let z=E.opaque,lt=E.transmissive,yt=E.transparent;g.setupLightsView(X),O===!0&&ot.setGlobalState(_.clippingPlanes,X),q&&At.viewport(I.copy(q)),z.length>0&&Fr(z,B,X),lt.length>0&&Fr(lt,B,X),yt.length>0&&Fr(yt,B,X),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Zh(E,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new Xe(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?vn:ni,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let lt=g.state.transmissionRenderTarget[q.id],yt=q.viewport||I;lt.setSize(yt.z,yt.w);let Rt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(W),tt=_.getClearAlpha(),tt<1&&_.setClearColor(16777215,.5),_.clear(),zt&&Ht.render(X);let Ct=_.toneMapping;_.toneMapping=vi;let Wt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),O===!0&&ot.setGlobalState(_.clippingPlanes,q),Fr(E,X,q),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let It=0,ce=B.length;It<ce;It++){let be=B[It],we=be.object,hn=be.geometry,de=be.material,Dt=be.group;if(de.side===De&&we.layers.test(q.layers)){let Xn=de.side;de.side=Qe,de.needsUpdate=!0,Jh(we,X,q,hn,de,Dt),de.side=Xn,de.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}_.setRenderTarget(Rt),_.setClearColor(W,tt),Wt!==void 0&&(q.viewport=Wt),_.toneMapping=Ct}function Fr(E,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,lt=E.length;z<lt;z++){let yt=E[z],Rt=yt.object,Ct=yt.geometry,Wt=q===null?yt.material:q,qt=yt.group;Rt.layers.test(X.layers)&&Jh(Rt,B,X,Ct,Wt,qt)}}function Jh(E,B,X,q,z,lt){E.onBeforeRender(_,B,X,q,z,lt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(_,B,X,q,E,lt),z.transparent===!0&&z.side===De&&z.forceSinglePass===!1?(z.side=Qe,z.needsUpdate=!0,_.renderBufferDirect(X,B,q,z,E,lt),z.side=yi,z.needsUpdate=!0,_.renderBufferDirect(X,B,q,z,E,lt),z.side=De):_.renderBufferDirect(X,B,q,z,E,lt),E.onAfterRender(_,B,X,q,z,lt)}function Br(E,B,X){B.isScene!==!0&&(B=te);let q=Pt.get(E),z=g.state.lights,lt=g.state.shadowsArray,yt=z.state.version,Rt=Lt.getParameters(E,z.state,lt,B,X),Ct=Lt.getProgramCacheKey(Rt),Wt=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",Xt),Wt=new Map,q.programs=Wt);let qt=Wt.get(Ct);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===yt)return jh(E,Rt),qt}else Rt.uniforms=Lt.getUniforms(E),E.onBeforeCompile(Rt,_),qt=Lt.acquireProgram(Rt,Ct),Wt.set(Ct,qt),q.uniforms=Rt.uniforms;let It=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=ot.uniform),jh(E,Rt),q.needsLights=kf(E),q.lightsStateVersion=yt,q.needsLights&&(It.ambientLightColor.value=z.state.ambient,It.lightProbe.value=z.state.probe,It.directionalLights.value=z.state.directional,It.directionalLightShadows.value=z.state.directionalShadow,It.spotLights.value=z.state.spot,It.spotLightShadows.value=z.state.spotShadow,It.rectAreaLights.value=z.state.rectArea,It.ltc_1.value=z.state.rectAreaLTC1,It.ltc_2.value=z.state.rectAreaLTC2,It.pointLights.value=z.state.point,It.pointLightShadows.value=z.state.pointShadow,It.hemisphereLights.value=z.state.hemi,It.directionalShadowMap.value=z.state.directionalShadowMap,It.directionalShadowMatrix.value=z.state.directionalShadowMatrix,It.spotShadowMap.value=z.state.spotShadowMap,It.spotLightMatrix.value=z.state.spotLightMatrix,It.spotLightMap.value=z.state.spotLightMap,It.pointShadowMap.value=z.state.pointShadowMap,It.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function Kh(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=_s.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function jh(E,B){let X=Pt.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Lf(E,B,X,q,z){B.isScene!==!0&&(B=te),C.resetTextureUnits();let lt=B.fog,yt=q.isMeshStandardMaterial?B.environment:null,Rt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Fs,Ct=(q.isMeshStandardMaterial?H:S).get(q.envMap||yt),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,be=!!X.morphAttributes.color,we=vi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=_.toneMapping);let hn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=hn!==void 0?hn.length:0,Dt=Pt.get(q),Xn=g.state.lights;if(O===!0&&(Q===!0||E!==w)){let bn=E===w&&q.id===b;ot.setState(q,E,bn)}let fe=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Xn.state.version||Dt.outputColorSpace!==Rt||z.isBatchedMesh&&Dt.batching===!1||!z.isBatchedMesh&&Dt.batching===!0||z.isBatchedMesh&&Dt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Dt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Dt.instancing===!1||!z.isInstancedMesh&&Dt.instancing===!0||z.isSkinnedMesh&&Dt.skinning===!1||!z.isSkinnedMesh&&Dt.skinning===!0||z.isInstancedMesh&&Dt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Dt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Dt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Dt.instancingMorph===!1&&z.morphTexture!==null||Dt.envMap!==Ct||q.fog===!0&&Dt.fog!==lt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==Wt||Dt.vertexTangents!==qt||Dt.morphTargets!==It||Dt.morphNormals!==ce||Dt.morphColors!==be||Dt.toneMapping!==we||Dt.morphTargetsCount!==de)&&(fe=!0):(fe=!0,Dt.__version=q.version);let En=Dt.currentProgram;fe===!0&&(En=Br(q,B,z));let ts=!1,pn=!1,Ys=!1,Me=En.getUniforms(),Dn=Dt.uniforms;if(At.useProgram(En.program)&&(ts=!0,pn=!0,Ys=!0),q.id!==b&&(b=q.id,pn=!0),ts||w!==E){At.buffers.depth.getReversed()?(Z.copy(E.projectionMatrix),Up(Z),Np(Z),Me.setValue(N,"projectionMatrix",Z)):Me.setValue(N,"projectionMatrix",E.projectionMatrix),Me.setValue(N,"viewMatrix",E.matrixWorldInverse);let li=Me.map.cameraPosition;li!==void 0&&li.setValue(N,pt.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&Me.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Me.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,pn=!0,Ys=!0)}if(z.isSkinnedMesh){Me.setOptional(N,z,"bindMatrix"),Me.setOptional(N,z,"bindMatrixInverse");let bn=z.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Me.setValue(N,"boneTexture",bn.boneTexture,C))}z.isBatchedMesh&&(Me.setOptional(N,z,"batchingTexture"),Me.setValue(N,"batchingTexture",z._matricesTexture,C),Me.setOptional(N,z,"batchingIdTexture"),Me.setValue(N,"batchingIdTexture",z._indirectTexture,C),Me.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(N,"batchingColorTexture",z._colorsTexture,C));let Zs=X.morphAttributes;if((Zs.position!==void 0||Zs.normal!==void 0||Zs.color!==void 0)&&Vt.update(z,X,En),(pn||Dt.receiveShadow!==z.receiveShadow)&&(Dt.receiveShadow=z.receiveShadow,Me.setValue(N,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Dn.envMap.value=Ct,Dn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),pn&&(Me.setValue(N,"toneMappingExposure",_.toneMappingExposure),Dt.needsLights&&Df(Dn,Ys),lt&&q.fog===!0&&xt.refreshFogUniforms(Dn,lt),xt.refreshMaterialUniforms(Dn,q,V,st,g.state.transmissionRenderTarget[E.id]),_s.upload(N,Kh(Dt),Dn,C)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(_s.upload(N,Kh(Dt),Dn,C),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Me.setValue(N,"center",z.center),Me.setValue(N,"modelViewMatrix",z.modelViewMatrix),Me.setValue(N,"normalMatrix",z.normalMatrix),Me.setValue(N,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let bn=q.uniformsGroups;for(let li=0,ci=bn.length;li<ci;li++){let Qh=bn[li];U.update(Qh,En),U.bind(Qh,En)}}return En}function Df(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function kf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,B,X){Pt.get(E.texture).__webglTexture=B,Pt.get(E.depthTexture).__webglTexture=X;let q=Pt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let X=Pt.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){R=E,M=B,A=X;let q=!0,z=null,lt=!1,yt=!1;if(E){let Ct=Pt.get(E);if(Ct.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(Ct.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ct.__hasExternalTextures)C.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(Ct.__boundDepthTexture!==It){if(It!==null&&Pt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Wt=E.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(yt=!0);let qt=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?z=qt[B][X]:z=qt[B],lt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?z=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?z=qt[X]:z=qt,I.copy(E.viewport),L.copy(E.scissor),D=E.scissorTest}else I.copy(k).multiplyScalar(V).floor(),L.copy(j).multiplyScalar(V).floor(),D=J;if(At.bindFramebuffer(N.FRAMEBUFFER,z)&&q&&At.drawBuffers(E,z),At.viewport(I),At.scissor(L),At.setScissorTest(D),lt){let Ct=Pt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ct.__webglTexture,X)}else if(yt){let Ct=Pt.get(E.texture),Wt=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ct.__webglTexture,X||0,Wt)}b=-1},this.readRenderTargetPixels=function(E,B,X,q,z,lt,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){At.bindFramebuffer(N.FRAMEBUFFER,Rt);try{let Ct=E.texture,Wt=Ct.format,qt=Ct.type;if(!wt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z&&N.readPixels(B,X,q,z,Zt.convert(Wt),Zt.convert(qt),lt)}finally{let Ct=R!==null?Pt.get(R).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,q,z,lt,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){let Ct=E.texture,Wt=Ct.format,qt=Ct.type;if(!wt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z){At.bindFramebuffer(N.FRAMEBUFFER,Rt);let It=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,It),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),N.readPixels(B,X,q,z,Zt.convert(Wt),Zt.convert(qt),0);let ce=R!==null?Pt.get(R).__webglFramebuffer:null;At.bindFramebuffer(N.FRAMEBUFFER,ce);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await kp(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,It),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.deleteBuffer(It),N.deleteSync(be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let q=Math.pow(2,-X),z=Math.floor(E.image.width*q),lt=Math.floor(E.image.height*q),yt=B!==null?B.x:0,Rt=B!==null?B.y:0;C.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,yt,Rt,z,lt),At.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,q=null,z=0){E.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let lt,yt,Rt,Ct,Wt,qt,It,ce,be,we=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(lt=X.max.x-X.min.x,yt=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Wt=X.min.y,qt=X.isBox3?X.min.z:0):(lt=we.width,yt=we.height,Rt=we.depth||1,Ct=0,Wt=0,qt=0),q!==null?(It=q.x,ce=q.y,be=q.z):(It=0,ce=0,be=0);let hn=Zt.convert(B.format),de=Zt.convert(B.type),Dt;B.isData3DTexture?(C.setTexture3D(B,0),Dt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Dt=N.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Dt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Xn=N.getParameter(N.UNPACK_ROW_LENGTH),fe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),En=N.getParameter(N.UNPACK_SKIP_PIXELS),ts=N.getParameter(N.UNPACK_SKIP_ROWS),pn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ct),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qt);let Ys=E.isDataArrayTexture||E.isData3DTexture,Me=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Dn=Pt.get(E),Zs=Pt.get(B),bn=Pt.get(Dn.__renderTarget),li=Pt.get(Zs.__renderTarget);At.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<Rt;ci++)Ys&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,z,qt+ci),E.isDepthTexture?(Me&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,z,be+ci),N.blitFramebuffer(Ct,Wt,lt,yt,It,ce,lt,yt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Me?N.copyTexSubImage3D(Dt,z,It,ce,be+ci,Ct,Wt,lt,yt):N.copyTexSubImage2D(Dt,z,It,ce,be+ci,Ct,Wt,lt,yt);At.bindFramebuffer(N.READ_FRAMEBUFFER,null),At.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Dt,z,It,ce,be,lt,yt,Rt,hn,de,we.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Dt,z,It,ce,be,lt,yt,Rt,hn,we.data):N.texSubImage3D(Dt,z,It,ce,be,lt,yt,Rt,hn,de,we):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,z,It,ce,lt,yt,hn,de,we.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,z,It,ce,we.width,we.height,hn,we.data):N.texSubImage2D(N.TEXTURE_2D,z,It,ce,lt,yt,hn,de,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,En),N.pixelStorei(N.UNPACK_SKIP_ROWS,ts),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pn),z===0&&B.generateMipmaps&&N.generateMipmap(Dt),At.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,q=null,z=0){return E.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,q,z)},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),At.unbindTexture()},this.resetState=function(){M=0,A=0,R=null,At.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Ps=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},si=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var mc=class extends an{constructor(t=null,e=1,n=1,i,r,a,o,l,c=xn,h=xn,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends Kt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new re,td=new re,aa=[],ed=new In,Cv=new re,tr=new ut,er=new ii,wi=class extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),ed.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),er.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),td.multiplyMatrices(n,ms),tr.matrixWorld=td,tr.raycast(t,aa);for(let a=0,o=aa.length;a<o;a++){let l=aa[a];l.instanceId=r,l.object=this,e.push(l)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new mc(new Float32Array(i*this.count),i,this.count,Zc,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var $i=class extends Bn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ca=new P,Ia=new P,nd=new re,nr=new fr,oa=new ii,ll=new P,id=new P,gc=class extends ke{constructor(t=new jt,e=new $i){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ca.fromBufferAttribute(e,i-1),Ia.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ca.distanceTo(Ia);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;nd.copy(i).invert(),nr.copy(t.ray).applyMatrix4(nd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=h.getX(x),v=h.getX(x+1),y=la(this,t,nr,l,g,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=la(this,t,nr,l,x,p);g&&e.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=c){let g=la(this,t,nr,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){let x=la(this,t,nr,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function la(s,t,e,n,i,r){let a=s.geometry.attributes.position;if(Ca.fromBufferAttribute(a,i),Ia.fromBufferAttribute(a,r),e.distanceSqToSegment(Ca,Ia,ll,id)>n)return;ll.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(ll);if(!(l<t.near||l>t.far))return{distance:l,point:id.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var sd=new P,rd=new P,Ls=class extends gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)sd.fromBufferAttribute(e,i),rd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sd.distanceTo(rd);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xi=class extends Bn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ad=new re,xc=new fr,ca=new ii,ha=new P,Mi=class extends ke{constructor(t=new jt,e=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(i),ca.radius+=r,t.ray.intersectsSphere(ca)===!1)return;ad.copy(i).invert(),xc.copy(t.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,x=f;m<x;m++){let p=c.getX(m);ha.fromBufferAttribute(u,p),od(ha,p,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)ha.fromBufferAttribute(u,m),od(ha,m,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function od(s,t,e,n,i,r,a){let o=xc.distanceSqToPoint(s);if(o<e){let l=new P;xc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var zn=class extends an{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new gt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,i=[],r=[],a=[],o=new P,l=new re;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($e(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos($e(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pa=class extends Pn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new gt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends Pa{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var ua=new P,cl=new nh,hl=new nh,ul=new nh,gr=class extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ua.subVectors(i[0],i[1]).add(i[0]),c=ua);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ua.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),cl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,p),hl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,p),ul.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),hl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ul.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(cl.calc(l),hl.calc(l),ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Iv(s,t){let e=1-s;return e*e*t}function Pv(s,t){return 2*(1-s)*s*t}function Lv(s,t){return s*s*t}function cr(s,t,e,n){return Iv(s,t)+Pv(s,e)+Lv(s,n)}function Dv(s,t){let e=1-s;return e*e*e*t}function kv(s,t){let e=1-s;return 3*e*e*s*t}function Uv(s,t){return 3*(1-s)*s*s*t}function Nv(s,t){return s*s*s*t}function hr(s,t,e,n,i){return Dv(s,t)+kv(s,e)+Uv(s,n)+Nv(s,i)}var yc=class extends Pn{constructor(t=new gt,e=new gt,n=new gt,i=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,i.x,r.x,a.x,o.x),hr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_c=class extends Pn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,i.x,r.x,a.x,o.x),hr(t,i.y,r.y,a.y,o.y),hr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends Pn{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends Pn{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,i.x,r.x,a.x),cr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(cr(t,i.x,r.x,a.x),cr(t,i.y,r.y,a.y),cr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ld(o,l.x,c.x,h.x,u.x),ld(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new gt().fromArray(i))}return this}},Fv=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:gr,CubicBezierCurve:yc,CubicBezierCurve3:_c,EllipseCurve:Pa,LineCurve:bc,LineCurve3:wc,QuadraticBezierCurve:Mc,QuadraticBezierCurve3:La,SplineCurve:Sc});var ri=class s extends jt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new gt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ye=class s extends jt{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],p=n/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function v(){let _=new P,T=new P,M=0,A=(e-t)/n;for(let R=0;R<=r;R++){let b=[],w=R/r,I=w*(e-t)+t;for(let L=0;L<=i;L++){let D=L/i,W=D*l+o,tt=Math.sin(W),Y=Math.cos(W);T.x=I*tt,T.y=-w*n+p,T.z=I*Y,u.push(T.x,T.y,T.z),_.set(tt,A,Y).normalize(),d.push(_.x,_.y,_.z),f.push(D,1-w),b.push(m++)}x.push(b)}for(let R=0;R<i;R++)for(let b=0;b<r;b++){let w=x[b][R],I=x[b+1][R],L=x[b+1][R+1],D=x[b][R+1];(t>0||b!==0)&&(h.push(w,I,D),M+=3),(e>0||b!==r-1)&&(h.push(I,L,D),M+=3)}c.addGroup(g,M,0),g+=M}function y(_){let T=m,M=new gt,A=new P,R=0,b=_===!0?t:e,w=_===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),m++;let I=m;for(let L=0;L<=i;L++){let W=L/i*l+o,tt=Math.cos(W),Y=Math.sin(W);A.x=b*Y,A.y=p*w,A.z=b*tt,u.push(A.x,A.y,A.z),d.push(0,w,0),M.x=tt*.5+.5,M.y=Y*.5*w+.5,f.push(M.x,M.y),m++}for(let L=0;L<i;L++){let D=T+L,W=I+L;_===!0?h.push(W,W+1,D):h.push(W+1,W,D),R+=3}c.addGroup(g,R,_===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},on=class s extends ye{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Da=class s extends jt{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new P,_=new P,T=new P;for(let M=0;M<e.length;M+=3)f(e[M+0],y),f(e[M+1],_),f(e[M+2],T),l(y,_,T,v)}function l(v,y,_,T){let M=T+1,A=[];for(let R=0;R<=M;R++){A[R]=[];let b=v.clone().lerp(_,R/M),w=y.clone().lerp(_,R/M),I=M-R;for(let L=0;L<=I;L++)L===0&&R===M?A[R][L]=b:A[R][L]=b.clone().lerp(w,L/I)}for(let R=0;R<M;R++)for(let b=0;b<2*(M-R)-1;b++){let w=Math.floor(b/2);b%2===0?(d(A[R][w+1]),d(A[R+1][w]),d(A[R][w])):(d(A[R][w+1]),d(A[R+1][w+1]),d(A[R+1][w]))}}function c(v){let y=new P;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new P;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=p(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(_,1-T)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],T=a[v+4],M=Math.max(y,_,T),A=Math.min(y,_,T);M>.9&&A<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function m(){let v=new P,y=new P,_=new P,T=new P,M=new gt,A=new gt,R=new gt;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),M.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),R.set(a[w+4],a[w+5]),T.copy(v).add(y).add(_).divideScalar(3);let I=p(T);x(M,w+0,v,I),x(A,w+2,y,I),x(R,w+4,_,I)}}function x(v,y,_,T){T<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=T/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},Ds=class s extends Da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ka=class s extends Da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ln=class s extends jt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let M=T/e;u.x=-t*Math.cos(i+M*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+M*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(M+_,1-y),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],_=h[g][v],T=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&f.push(y,_,M),(g!==n-1||l<Math.PI)&&f.push(_,T,M)}this.setIndex(f),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ks=class s extends jt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,p=(i+1)*(f-1)+m-1,g=(i+1)*(f-1)+m,v=(i+1)*f+m;a.push(x,p,v),a.push(p,g,v)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ua=class s extends jt{constructor(t=new La(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new gt,h=new P,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function x(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),v(),g()}function p(y){h=t.getPointAt(y/e,h);let _=a.normals[y],T=a.binormals[y];for(let M=0;M<=i;M++){let A=M/i*Math.PI*2,R=Math.sin(A),b=-Math.cos(A);l.x=b*_.x+R*T.x,l.y=b*_.y+R*T.y,l.z=b*_.z+R*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=i;_++){let T=(i+1)*(y-1)+(_-1),M=(i+1)*y+(_-1),A=(i+1)*y+_,R=(i+1)*(y-1)+_;m.push(T,M,R),m.push(M,A,R)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=i;_++)c.x=y/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Fv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Na=class extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Te=class extends Bn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ye=class extends Bn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function da(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Bv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Us=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends Us{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case su:r=t,o=2*e-n;break;case ru:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case su:a=t,l=2*n-e;break;case ru:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),x=m*m,p=x*m,g=-d*p+2*d*x-d*m,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*p+(1.5+f)*x+.5*m,_=f*p-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+y*a[l+T]+_*a[u+T];return r}},Tc=class extends Us{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ac=class extends Us{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ec(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Bv(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=jl;var qi=class extends Ln{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=va;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Ln{};Rc.prototype.ValueTypeName="color";var Cc=class extends Ln{};Cc.prototype.ValueTypeName="number";var Ic=class extends Us{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fa=class extends Ln{InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=va;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends Ln{};Pc.prototype.ValueTypeName="vector";var cd={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Lc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},zv=new Lc,xr=class{constructor(t){this.manager=t!==void 0?t:zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dc=class extends xr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=cd.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=dr("img");function l(){h(),cd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var Ba=class extends xr{constructor(t){super(t)}load(t,e,n,i){let r=new an,a=new Dc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Zi=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ns=class extends Zi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},dl=new re,hd=new P,ud=new P,vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),dl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kc=class extends vr{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=As*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},za=class extends Zi{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new kc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},dd=new re,ir=new P,fl=new P,Uc=class extends vr{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new gt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),fl.copy(n.position),fl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fl),n.updateMatrixWorld(),i.makeTranslation(-ir.x,-ir.y,-ir.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}},ai=class extends Zi{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nc=class extends vr{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ji=class extends Zi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Nc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Oa=class extends Zi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ha=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=fd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=fd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function fd(){return performance.now()}var ih="\\[\\]\\.:\\/",Ov=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",Hv="[^"+ih.replace("\\.","")+"]",Gv=/((?:WC+[\/:])*)/.source.replace("WC",sh),Vv=/(WCOD+)?/.source.replace("WCOD",Hv),Wv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),$v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Xv=new RegExp("^"+Gv+Vv+Wv+$v+"$"),qv=["material","materials","bones","map"],Fc=class{constructor(t,e,n){let i=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(t){let e=Xv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Fc;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ry=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);var Xa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Yv=new Cs(-1,1,1,-1,0,1),rh=class extends jt{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},Zv=new rh,Ei=class{constructor(t){this._mesh=new ut(Zv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Os=class extends yn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Si.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ei(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var _r=class extends yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},qa=class extends yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ya=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new gt);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Os(Xa),this.copyPass.material.blending=Fn,this.clock=new Ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}_r!==void 0&&(a instanceof _r?n=!0:a instanceof qa&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Za=class extends yn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ct}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var kd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ct(0)},defaultOpacity:{value:0}},vertexShader:`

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

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Hs=class s extends yn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new gt(t.x,t.y):new gt(256,256),this.clearColor=new ct(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:vn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Xe(r,a,{type:vn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Xe(r,a,{type:vn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=kd;this.highPassUniforms=Si.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new gt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Xa;this.copyUniforms=Si.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:_i,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ct,this.oldClearAlpha=1,this.basic=new he,this.fsQuad=new Ei(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new gt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new gt(.5,.5)},direction:{value:new gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Hs.BlurDirectionX=new gt(1,0);Hs.BlurDirectionY=new gt(0,1);var Ud={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ja=class extends yn{constructor(){super();let t=Ud;this.uniforms=Si.clone(t.uniforms),this.material=new Na({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ei(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$c&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function Mr(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var Ge=class{constructor(t=1){this.s=t>>>0||1}next(){let t=this.s+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}pick(t){return t[Math.floor(this.next()*t.length)%t.length]}chance(t){return this.next()<t}sign(){return this.next()<.5?-1:1}weighted(t){let e=0;for(let i of t)e+=i.w;let n=this.next()*e;for(let i of t)if(n-=i.w,n<=0)return i.v;return t[t.length-1].v}},Jv=.5*(Math.sqrt(3)-1),br=(3-Math.sqrt(3))/6,ah=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]],wr=class{constructor(t=1){let e=new Ge(t),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let r=Math.floor(e.next()*(i+1)),a=n[i];n[i]=n[r],n[r]=a}this.perm=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255]}noise(t,e){let n=this.perm,i=(t+e)*Jv,r=Math.floor(t+i),a=Math.floor(e+i),o=(r+a)*br,l=t-(r-o),c=e-(a-o),h=l>c?1:0,u=l>c?0:1,d=l-h+br,f=c-u+br,m=l-1+2*br,x=c-1+2*br,p=r&255,g=a&255,v=0,y=0,_=0,T=.5-l*l-c*c;if(T>0){let R=ah[n[p+n[g]]&7];T*=T,v=T*T*(R[0]*l+R[1]*c)}let M=.5-d*d-f*f;if(M>0){let R=ah[n[p+h+n[g+u]]&7];M*=M,y=M*M*(R[0]*d+R[1]*f)}let A=.5-m*m-x*x;if(A>0){let R=ah[n[p+1+n[g+1]]&7];A*=A,_=A*A*(R[0]*m+R[1]*x)}return 70*(v+y+_)}fbm(t,e,n=5,i=2,r=.5){let a=1,o=1,l=0,c=0;for(let h=0;h<n;h++)l+=a*this.noise(t*o,e*o),c+=a,a*=r,o*=i;return l/c}ridged(t,e,n=4){let i=1,r=1,a=0,o=0;for(let l=0;l<n;l++)a+=i*(1-Math.abs(this.noise(t*r,e*r))),o+=i,i*=.5,r*=2;return a/o}},kt=(s,t,e)=>s<t?t:s>e?e:s,Se=(s,t,e)=>s+(t-s)*e,dn=(s,t,e)=>{let n=kt((e-s)/(t-s),0,1);return n*n*(3-2*n)},tn=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n));function Nd(s){for(;s>Math.PI;)s-=2*Math.PI;for(;s<-Math.PI;)s+=2*Math.PI;return s}var Ka=class{constructor(){this.keys=new Set,this.pressed=new Set,this.touch={steer:0,throttle:0,brake:0,handbrake:!1,boost:!1},this.state={steer:0,throttle:0,brake:0,handbrake:!1,boost:!1},this._steer=0,this.assist=1,addEventListener("keydown",t=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)&&t.preventDefault();let e=t.key.length===1?t.key.toLowerCase():t.key;this.keys.has(e)||this.pressed.add(e),this.keys.add(e)}),addEventListener("keyup",t=>{let e=t.key.length===1?t.key.toLowerCase():t.key;this.keys.delete(e)}),addEventListener("blur",()=>this.keys.clear()),this.padPrev={},this.navT={ArrowUp:0,ArrowDown:0,ArrowLeft:0,ArrowRight:0},this.padName=""}rumble(t=.5,e=.5,n=150){let i=this.pad();if(i)try{i.vibrationActuator&&i.vibrationActuator.playEffect?i.vibrationActuator.playEffect("dual-rumble",{duration:n,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,e)}):i.hapticActuators&&i.hapticActuators[0]&&i.hapticActuators[0].pulse(Math.min(1,t),n)}catch{}}wasPressed(...t){for(let e of t)if(this.pressed.has(e))return!0;return!1}endFrame(){this.pressed.clear()}pad(){let t=navigator.getGamepads?navigator.getGamepads():[];for(let e of t)if(e&&e.connected)return e;return null}update(t){let e=this.keys,n=this.state,i=e.has("ArrowLeft")||e.has("a"),r=e.has("ArrowRight")||e.has("d"),a=e.has("ArrowUp")||e.has("w")?1:0,o=e.has("ArrowDown")||e.has("s")?1:0,l=e.has(" "),c=e.has("Shift")||e.has("n"),h=(r?1:0)-(i?1:0),u=h===0?7:Math.sign(h)!==Math.sign(this._steer)&&this._steer!==0?9:3.6;this._steer+=kt(h-this._steer,-u*t,u*t);let d=this._steer,f=this.pad();if(f){let x=f.axes[0]||0;Math.abs(x)>.08&&(d=Math.sign(x)*((Math.abs(x)-.08)/.92)**1.4);let p=f.buttons[7]?.value||0,g=f.buttons[6]?.value||0;a=Math.max(a,p,f.buttons[0]?.pressed?1:0),o=Math.max(o,g,f.buttons[2]?.pressed?1:0),l=l||!!f.buttons[1]?.pressed||!!f.buttons[5]?.pressed,c=c||!!f.buttons[4]?.pressed,this.padName=f.id;let v=f.axes[0]||0,y=f.axes[1]||0,_={ArrowLeft:v<-.6||!!f.buttons[14]?.pressed,ArrowRight:v>.6||!!f.buttons[15]?.pressed,ArrowUp:y<-.6||!!f.buttons[12]?.pressed,ArrowDown:y>.6||!!f.buttons[13]?.pressed};for(let[M,A]of Object.entries(_))A?this.navT[M]<=0?(this.pressed.add(M),this.navT[M]=this.navT[M]<0?.12:.4):this.navT[M]-=t:this.navT[M]=-1e-9;let T={9:"Escape",8:"c",0:"Enter",1:"Backspace",3:"r",2:"x",10:"horn",11:"horn"};for(let[M,A]of Object.entries(T)){let R=!!f.buttons[M]?.pressed;R&&!this.padPrev[M]&&this.pressed.add(A),this.padPrev[M]=R}}let m=this.touch;return m.active&&(d=m.steer,a=Math.max(a,m.throttle),o=Math.max(o,m.brake),l=l||m.handbrake,c=c||m.boost),n.steer=kt(d,-1,1),n.throttle=a,n.brake=o,n.handbrake=l,n.boost=c,n}};var Fd={electric:{kind:"electric"},mower:{idle:26,max:66,wave:"sawtooth",drive:3,lp:[220,700],gain:.2,sub:.7,blades:!0},kart:{idle:38,max:150,wave:"sawtooth",drive:2.4,lp:[380,1300],gain:.15,sub:.5},quad:{idle:30,max:120,wave:"sawtooth",drive:2.6,lp:[320,1100],gain:.17,sub:.6},utv:{idle:28,max:108,wave:"sawtooth",drive:2.4,lp:[300,1e3],gain:.17,sub:.65},buggy:{idle:22,max:92,wave:"sawtooth",drive:2.4,lp:[280,950],gain:.17,sub:.7},tuktuk:{idle:34,max:112,wave:"sawtooth",drive:3,lp:[320,1100],gain:.15,sub:.45},kei:{idle:30,max:108,wave:"sawtooth",drive:2.2,lp:[300,1e3],gain:.16,sub:.6},monster:{idle:17,max:70,wave:"sawtooth",drive:3,lp:[200,800],gain:.22,sub:.9}},Kv={Gravel:[2600,.7,1],Dirt:[1800,.7,.8],"Red Dirt":[1900,.7,.8],Sand:[1300,.6,.7],Snow:[700,.8,.6],"Deep Snow":[600,.8,.8],Tarmac:[900,.5,.25],Fairway:[1500,.6,.45],Grass:[1600,.6,.6],Heather:[1500,.6,.7],Lawn:[1600,.6,.55],Savanna:[1700,.6,.7],Undergrowth:[1400,.6,.75]},oh=["engine","road","ambient","effects","menu"],ja=class{constructor(){this.ctx=null,this.vol=.8,this.mix={engine:.7,road:.8,ambient:.8,effects:.8,menu:.6},this.muted=!1,this.bus={},this.musicVol=.4,this.on=!0}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume(),!0;let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:this.vol,this.master.connect(this.ctx.destination);for(let r of oh){let a=this.bus[r]=this.ctx.createGain();a.gain.value=this.mix[r],a.connect(this.master)}let e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return this.noiseBuf=n,!0}setVolume(t){this.vol=t,this.master&&(this.master.gain.value=this.muted?0:t)}setMuted(t){this.muted=!!t,this.setVolume(this.vol)}setMix(t,e){this.mix[t]=e,this._applyMix()}applySettings(t){for(let e of oh)this.mix[e]=t["vol_"+e]??this.mix[e];this.muted=!!t.mute,this.setVolume(t.volume),this._applyMix()}_applyMix(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of oh)this.bus[e].gain.setTargetAtTime(this.hushed&&e!=="menu"&&e!==this.loud?0:this.mix[e],t,.03)}hush(t){this.hushed=t,this.loud=null,clearInterval(this._pv),this._pv=null,this._applyMix()}preview(t,e){if(!this.ensure())return;if(t==="effects"){this.loud="effects",this._applyMix(),this.impact(6);return}if(t==="menu"){this.click();return}if(t!=="engine"&&t!=="road")return;let n=!this.e;n&&this.startEngine(e),n?this._pvOwn=!0:this._pv||(this._pvOwn=!1),this.loud=t,this.hushed||(this._pvHush=!0,this.hushed=!0),this._applyMix();let i=0;clearInterval(this._pv),this._pv=setInterval(()=>{i+=.05;let r=i<1.6?i/1.6:Math.max(0,1-(i-1.6)/.7);this.updateEngine({rpm:r,throttle:i<1.6?.9:.1,speed:r*24,slide:0,wheelspin:0,surface:{name:"Gravel"},air:!1,boost:!1,offroad:!1,brake:0}),i>2.3&&this.stopPreview()},50)}stopPreview(){clearInterval(this._pv),this._pv=null,this.loud=null,this._pvHush&&(this._pvHush=!1,this.hushed=!1),this._pvOwn&&(this._pvOwn=!1,this.stopEngine()),this._applyMix()}_noise(t,e,n,i="road"){let r=this.ctx,a=r.createBufferSource();a.buffer=this.noiseBuf,a.loop=!0;let o=r.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;let l=r.createGain();return l.gain.value=0,a.connect(o),o.connect(l),l.connect(this.bus[i]),a.start(),{src:a,flt:o,g:l}}startEngine(t){if(!this.ensure())return;this.stopEngine();let e=this.ctx,n=Fd[t.engine]||Fd.quad;this.P=n;let i=this.e={nodes:[]};if(n.kind==="electric"){i.o1=e.createOscillator(),i.o1.type="sawtooth",i.o2=e.createOscillator(),i.o2.type="triangle",i.o2.detune.value=9,i.o3=e.createOscillator(),i.o3.type="sine",i.lp=e.createBiquadFilter(),i.lp.type="lowpass",i.lp.Q.value=.5,i.lp.frequency.value=300,i.g=e.createGain(),i.g.gain.value=0;let r=e.createGain(),a=e.createGain(),o=e.createGain();r.gain.value=.35,a.gain.value=.6,o.gain.value=.7,i.o1.connect(r),i.o2.connect(a),i.o3.connect(o);for(let l of[r,a,o])l.connect(i.lp);i.lp.connect(i.g),i.g.connect(this.bus.engine),i.o1.start(),i.o2.start(),i.o3.start(),i.nodes.push(i.o1,i.o2,i.o3),i.hum=this._noise("lowpass",260,.5,"engine")}else{i.o1=e.createOscillator(),i.o1.type=n.wave,i.o2=e.createOscillator(),i.o2.type="sine",i.o3=e.createOscillator(),i.o3.type="triangle";let r=e.createWaveShaper(),a=new Float32Array(1024);for(let c=0;c<1024;c++){let h=c/512-1;a[c]=Math.tanh(h*n.drive)}r.curve=a,i.lp=e.createBiquadFilter(),i.lp.type="lowpass",i.lp.Q.value=.6,i.g=e.createGain(),i.g.gain.value=0;let o=e.createGain();o.gain.value=n.sub;let l=e.createGain();if(l.gain.value=.25,i.o1.connect(r),i.o2.connect(o),o.connect(r),i.o3.connect(l),l.connect(r),r.connect(i.lp),i.lp.connect(i.g),i.g.connect(this.bus.engine),i.o1.start(),i.o2.start(),i.o3.start(),i.nodes.push(i.o1,i.o2,i.o3),n.blades){i.bl=e.createOscillator(),i.bl.type="sawtooth",i.bl.frequency.value=92;let c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=300,c.Q.value=1,i.bg=e.createGain(),i.bg.gain.value=.02,i.bl.connect(c),c.connect(i.bg),i.bg.connect(this.bus.engine),i.bl.start(),i.nodes.push(i.bl)}}i.surf=this._noise("bandpass",2e3,.7),i.skid=this._noise("bandpass",950,1.2),i.wind=this._noise("lowpass",500,.5)}setSurfaceSounds(t,e){if(!this.ctx)return;for(let i of["rain","rainB","gale"])if(this[i]){try{this[i].src.stop()}catch{}this[i]=null}let n=i=>{if(!i||!i.precip)return null;let r=i.precip==="rain"?this._noise("highpass",2500,.3,"ambient"):i.precip==="hail"?this._noise("bandpass",5200,3,"ambient"):i.precip==="sand"?this._noise("bandpass",900,.7,"ambient"):this._noise("lowpass",700,.5,"ambient");return r.base=(i.precip==="rain"?.05:i.precip==="hail"?.09:i.precip==="sand"?.08:.03)*(i.rate||1),r.g.gain.value=r.base,r};this.rain=n(t),this.rainB=n(e),this.rainB&&(this.rainB.g.gain.value=0),(t.wind||e?.wind)&&(this.gale=this._noise("bandpass",420,.9,"ambient"),this.gale.g.gain.value=0)}setWeatherMix(t,e){if(!this.ctx)return;let n=this.ctx.currentTime;this.rain&&this.rain.g.gain.setTargetAtTime(this.rain.base*(1-t),n,.3),this.rainB&&this.rainB.g.gain.setTargetAtTime(this.rainB.base*t,n,.3),this.gale&&(this.gale.g.gain.setTargetAtTime(e*.09,n,.2),this.gale.flt.frequency.setTargetAtTime(300+e*500,n,.3))}updateEngine(t){if(!this.e||!this.ctx)return;let e=this.e,n=this.P,i=this.ctx.currentTime,r=.06;if(n.kind==="electric"){let c=(60+150*(1-Math.exp(-t.speed/16)))*(t.boost?1.12:1);e.o1.frequency.setTargetAtTime(c,i,r),e.o2.frequency.setTargetAtTime(c,i,r),e.o3.frequency.setTargetAtTime(c*.5,i,r),e.lp.frequency.setTargetAtTime(260+t.throttle*260+Math.min(180,t.speed*6),i,r),e.g.gain.setTargetAtTime(.05+t.throttle*.1+Math.min(.06,t.speed*.003)+(t.boost?.04:0),i,r),e.hum.g.gain.setTargetAtTime(.02+t.throttle*.03,i,r)}else{let c=n.idle+(n.max-n.idle)*Math.min(1.1,t.rpm)+(t.boost?8:0);e.o1.frequency.setTargetAtTime(c,i,r),e.o2.frequency.setTargetAtTime(c*.5,i,r),e.o3.frequency.setTargetAtTime(c*1.5,i,r),e.lp.frequency.setTargetAtTime(n.lp[0]+(n.lp[1]-n.lp[0])*(.3*t.rpm+.7*t.throttle),i,r),e.g.gain.setTargetAtTime(n.gain*(.35+.65*t.throttle)*(t.air?1.1:1),i,r),e.bg&&e.bg.gain.setTargetAtTime(.012+Math.min(.03,t.speed*.002)*(t.offroad?2:1),i,r)}let a=Kv[t.surface?.name]||[1500,.6,.6];e.surf.flt.frequency.setTargetAtTime(a[0],i,.1),e.surf.g.gain.setTargetAtTime(t.air?0:Math.min(.22,t.speed*.012)*a[2],i,.08);let o=t.surface?.name==="Tarmac"&&t.brake>.7&&t.speed>8?.06:0,l=t.air?0:Math.min(.2,Math.max(0,t.slide-.08)*.5+t.wheelspin*.06+o)*(t.surface?.name==="Tarmac"?1:.5);e.skid.flt.frequency.setTargetAtTime(t.surface?.name==="Tarmac"?950:700,i,.1),e.skid.g.gain.setTargetAtTime(l,i,.05),e.wind.g.gain.setTargetAtTime(Math.min(.12,t.speed*t.speed*12e-5),i,.1)}stopEngine(){if(!this.e)return;let t=this.e;try{t.nodes.forEach(e=>e.stop());for(let e of[t.surf,t.skid,t.wind,t.hum])e&&e.src.stop()}catch{}this.e=null;for(let e of["rain","rainB","gale"])if(this[e]){try{this[e].src.stop()}catch{}this[e]=null}}_burst(t,e,n,i="lowpass",r="effects"){if(!this.ensure())return;let a=this.ctx,o=a.createBufferSource();o.buffer=this.noiseBuf;let l=a.createBiquadFilter();l.type=i,l.frequency.value=e;let c=a.createGain(),h=a.currentTime;c.gain.setValueAtTime(n,h),c.gain.exponentialRampToValueAtTime(1e-4,h+t),o.connect(l),l.connect(c),c.connect(this.bus[r]),o.start(h,Math.random()),o.stop(h+t+.05)}_thump(t,e,n,i="effects"){let r=this.ctx,a=r.createOscillator(),o=r.createGain(),l=r.currentTime;a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(t*.4,l+e),o.gain.setValueAtTime(n,l),o.gain.exponentialRampToValueAtTime(1e-4,l+e),a.connect(o),o.connect(this.bus[i]),a.start(l),a.stop(l+e+.05)}impact(t){if(!this.ensure())return;let e=Math.min(.9,t*.08);this._burst(.35,1400,e),this._thump(90,.3,e*.8)}thud(t){this.ensure()&&this._thump(70,.18,Math.min(.4,t*.06))}soft(t){this._burst(.4,700,Math.min(.4,t*.06))}beep(t=660,e=.12,n="effects"){if(!this.ensure())return;let i=this.ctx,r=i.createOscillator(),a=i.createGain(),o=i.currentTime;r.type="square",r.frequency.value=t,a.gain.setValueAtTime(.12,o),a.gain.exponentialRampToValueAtTime(1e-4,o+e),r.connect(a),a.connect(this.bus[n]),r.start(o),r.stop(o+e+.02)}click(){this.beep(620,.03,"menu")}startAmbient(t,e){if(!this.ensure())return;this.stopAmbient();let n=["scotland","florida","japan","italy","ireland","canada","brazil","switzerland","norway","mexico"].includes(t),i=!!e.night,r=["kenya","florida","australia","brazil","mexico","egypt"].includes(t),a=this.amb={iv:[]};a.wind=this._noise("lowpass",380,.6,"ambient"),a.wind.g.gain.value=["iceland","egypt","sweden","norway","scotland"].includes(t)?.05:.025;let o=()=>{let c=2400+Math.random()*1800,h=2+Math.floor(Math.random()*4);for(let u=0;u<h;u++)this._tone("sine",c,c*(.8+Math.random()*.4),.07,.025,u*.11,"ambient")},l=()=>{for(let c=0;c<6;c++)this._tone("sine",4300,4300,.03,.012,c*.06,"ambient")};n&&!i&&!e.precip&&a.iv.push(setInterval(()=>{this.ctx.state==="running"&&Math.random()<.55&&o()},1300)),(i||r&&!e.precip)&&a.iv.push(setInterval(()=>{this.ctx.state==="running"&&l()},i?700:1600))}stopAmbient(){if(this.amb){this.amb.iv.forEach(clearInterval);try{this.amb.wind.src.stop()}catch{}this.amb=null}}splash(t){this.ensure()&&this._burst(t==="ice"?.15:.45,t==="mud"?600:t==="ice"?3e3:1400,.3)}rumble(){if(this.ensure())for(let t=0;t<8;t++)this._tone("square",70,60,.03,.12,t*.035)}cheer(){if(!this.ensure())return;let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf;let n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=1100,n.Q.value=.8;let i=t.createGain(),r=t.currentTime;i.gain.setValueAtTime(1e-4,r),i.gain.linearRampToValueAtTime(.22,r+.3),i.gain.linearRampToValueAtTime(1e-4,r+2.2),e.connect(n),n.connect(i),i.connect(this.bus.effects),e.start(r),e.stop(r+2.3);for(let a=0;a<4;a++)this._tone("sine",900+Math.random()*500,1300,.25,.015,.2+a*.3)}thunder(){this.ensure()&&(this._burst(2.5,180,.6,"lowpass","ambient"),this._thump(40,1.8,.4,"ambient"))}_tone(t,e,n,i,r,a=0,o="effects"){let l=this.ctx,c=l.createOscillator(),h=l.createGain(),u=l.currentTime+a;c.type=t,c.frequency.setValueAtTime(e,u),n!==e&&c.frequency.linearRampToValueAtTime(n,u+i),h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(r,u+.015),h.gain.setValueAtTime(r,u+i-.03),h.gain.linearRampToValueAtTime(1e-4,u+i),c.connect(h),h.connect(this.bus[o]),c.start(u),c.stop(u+i+.02)}horn(t="beep"){if(!this.ensure()||this._hornT&&this.ctx.currentTime<this._hornT)return;let e={beep:[["square",880,.12,0],["square",880,.12,.16]],toot:[["square",520,.18,0],["square",620,.22,.2]],honk:[["sawtooth",400,.4,0],["sawtooth",500,.4,0]],truck:[["sawtooth",165,.8,0],["sawtooth",208,.8,0],["square",247,.8,0]],duck:[["square",700,.12,0],["square",560,.14,.14]],tune:[["square",523,.12,0],["square",659,.12,.14],["square",784,.12,.28],["square",1047,.25,.42]]}[t]||[],n=0;for(let[i,r,a,o]of e)this._tone(i,r,t==="duck"?r*.8:r,a,.09,o),n=Math.max(n,o+a);this._hornT=this.ctx.currentTime+n}shift(){if(!(!this.ensure()||!this.e)&&(this._burst(.06,900,.05,"bandpass","engine"),this.e.g)){let t=this.ctx.currentTime;this.e.g.gain.cancelScheduledValues(t),this.e.g.gain.setValueAtTime(.02,t)}}backfire(){this.ensure()&&(this._burst(.12,900,.35,"lowpass","engine"),this._thump(60,.12,.3,"engine"))}limiter(){if(!this.ensure()||!this.e||!this.e.g)return;let t=this.ctx.currentTime;this.e.g.gain.setValueAtTime(.03,t)}whoosh(){if(!this.ensure())return;let t=this.ctx,e=t.createBufferSource();e.buffer=this.noiseBuf;let n=t.createBiquadFilter();n.type="bandpass",n.Q.value=2;let i=t.createGain(),r=t.currentTime;n.frequency.setValueAtTime(400,r),n.frequency.exponentialRampToValueAtTime(3500,r+.6),i.gain.setValueAtTime(1e-4,r),i.gain.linearRampToValueAtTime(.25,r+.15),i.gain.exponentialRampToValueAtTime(1e-4,r+.8),e.connect(n),n.connect(i),i.connect(this.bus.effects),e.start(r),e.stop(r+.85)}cash(){this.beep(880,.07,"menu"),setTimeout(()=>this.beep(1175,.1,"menu"),70)}};var On=[{id:"cart",name:"Golf Carts",cup:"Cart Cup",icon:"\u26F3"},{id:"mower",name:"Riding Mowers",cup:"Mower Masters",icon:"\u{1F331}"},{id:"kart",name:"Go-Karts",cup:"Kart Klash",icon:"\u{1F3C1}"},{id:"atv",name:"Four-Wheelers",cup:"Quad Squad",icon:"\u{1F6DE}"},{id:"utv",name:"Side-by-Sides",cup:"SxS Showdown",icon:"\u{1F699}"},{id:"buggy",name:"Dune Buggies",cup:"Buggy Bash",icon:"\u{1F3DC}\uFE0F"},{id:"tuktuk",name:"Tuk-Tuks",cup:"Tuk-Tuk Trophy",icon:"\u{1F6FA}"},{id:"kei",name:"Kei Mini-Trucks",cup:"Kei Truck Classic",icon:"\u{1F6FB}"},{id:"scooter",name:"Mobility Scooters",cup:"Mobility Grand Prix",icon:"\u{1F9BD}"},{id:"monster",name:"Mini Monster Trucks",cup:"Lil' Monster Jam",icon:"\u{1F69A}"}],Gs=[{id:"fairway",cls:"cart",name:"Fairway Classic",price:0,desc:"The clubhouse favourite. Quiet electric torque, light and nimble on gravel.",mass:420,length:2.4,width:1.2,wheelbase:1.66,cgH:.55,wheelR:.26,top:74,power:3.56,grip:1,steer:.62,drive:"RWD",brake:7.5,durability:1,engine:"electric",gears:1,boost:"regen",front:.44,colors:{body:"#f3f1ea",accent:"#1c8a3a",seat:"#2a2a2a",roof:"#f3f1ea"},model:{kind:"cart"}},{id:"caddyking",cls:"cart",name:"Caddy King 4x4",price:9e3,desc:"Lifted utility cart with all-wheel drive and knobby tyres. Shrugs off the rough.",mass:520,length:2.7,width:1.3,wheelbase:1.85,cgH:.72,wheelR:.34,top:70,power:3.45,grip:1.05,steer:.58,drive:"AWD",brake:7.2,durability:1.3,engine:"electric",gears:1,boost:"regen",front:.46,offroad:!0,colors:{body:"#2f4f2a",accent:"#d8b420",seat:"#1a1a1a",roof:"#1a1a1a"},model:{kind:"cart",lifted:!0,bed:!0}},{id:"yardhog",cls:"mower",name:"Yard Hog 42",price:0,desc:'Classic lawn tractor with a 42" deck. Fills its Mulch Boost cutting grass off-line.',mass:260,length:2,width:1.1,wheelbase:1.2,cgH:.55,wheelR:.34,wheelRF:.22,top:64,power:3.45,grip:.98,steer:.68,drive:"RWD",brake:6.8,durability:.95,engine:"mower",gears:3,boost:"mulch",front:.4,colors:{body:"#d2372a",accent:"#f2c230",seat:"#1a1a1a"},model:{kind:"mower"}},{id:"zeroturn",cls:"mower",name:"ZeroTurn Z9",price:11e3,desc:"Commercial zero-turn. Rotates on a dime \u2014 twitchy, quick and very fun.",mass:340,length:2,width:1.4,wheelbase:1.25,cgH:.5,wheelR:.36,wheelRF:.2,top:70,power:3.91,grip:1,steer:.95,drive:"RWD",brake:7.8,durability:1,engine:"mower",gears:1,boost:"mulch",front:.35,colors:{body:"#ff7a1a",accent:"#1a1a1a",seat:"#2a2a2a"},model:{kind:"zeroturn"}},{id:"kart125",cls:"kart",name:"Kart Sprint 125",price:14e3,desc:"Featherweight shifter kart. Rockets on tarmac, bounces like a pinball on dirt.",mass:165,length:1.9,width:1.3,wheelbase:1.05,cgH:.28,wheelR:.14,top:100,power:5.98,grip:1.12,steer:.5,drive:"RWD",brake:9,durability:.7,engine:"kart",gears:5,boost:"nitro",front:.42,lowRide:!0,colors:{body:"#1f5fd6",accent:"#ffd21a",seat:"#111"},model:{kind:"kart"}},{id:"dirtkart",cls:"kart",name:"Dirt Kart X",price:16e3,desc:"Caged off-road kart with long-travel suspension and knobblies.",mass:230,length:2.2,width:1.45,wheelbase:1.35,cgH:.42,wheelR:.27,top:92,power:5.06,grip:1.05,steer:.55,drive:"RWD",brake:8.2,durability:1,engine:"kart",gears:5,boost:"nitro",front:.4,offroad:!0,colors:{body:"#e8262e",accent:"#111111",seat:"#111"},model:{kind:"kart",cage:!0}},{id:"mudslinger",cls:"atv",name:"Mudslinger 450",price:15e3,desc:"Sport quad. Rear-drive, light front end, loves to slide.",mass:280,length:1.9,width:1.2,wheelbase:1.25,cgH:.62,wheelR:.3,top:96,power:5.29,grip:1,steer:.56,drive:"RWD",brake:8.4,durability:.9,engine:"quad",gears:5,boost:"nitro",front:.42,offroad:!0,colors:{body:"#7a2ad8",accent:"#ffffff",seat:"#111"},model:{kind:"atv"}},{id:"ranchhand",cls:"atv",name:"Ranchhand 700 4x4",price:17e3,desc:"Utility quad with racks and 4x4. Planted and tough.",mass:360,length:2.15,width:1.25,wheelbase:1.3,cgH:.66,wheelR:.33,top:88,power:4.6,grip:1.08,steer:.54,drive:"AWD",brake:8,durability:1.25,engine:"quad",gears:4,boost:"nitro",front:.46,offroad:!0,colors:{body:"#556b2f",accent:"#222222",seat:"#111"},model:{kind:"atv",racks:!0}},{id:"trailblazer",cls:"utv",name:"Trailblazer XP",price:24e3,desc:"Long-travel sport side-by-side. The fastest thing here on loose stuff.",mass:620,length:3,width:1.6,wheelbase:2.2,cgH:.7,wheelR:.36,top:98,power:5.17,grip:1.08,steer:.55,drive:"AWD",brake:8.2,durability:1.3,engine:"utv",gears:5,boost:"nitro",front:.45,offroad:!0,colors:{body:"#ffd21a",accent:"#111111",seat:"#222",roof:"#111"},model:{kind:"utv",sport:!0}},{id:"farmhand",cls:"utv",name:"Farmhand Crew",price:2e4,desc:"Work UTV with a cargo bed. Heavy and unkillable.",mass:700,length:3.1,width:1.55,wheelbase:2.25,cgH:.78,wheelR:.34,top:90,power:4.48,grip:1.04,steer:.52,drive:"AWD",brake:7.6,durability:1.6,engine:"utv",gears:4,boost:"nitro",front:.48,offroad:!0,colors:{body:"#c8102e",accent:"#2a2a2a",seat:"#222",roof:"#2a2a2a"},model:{kind:"utv",bed:!0}},{id:"sandpiper",cls:"buggy",name:"Sandpiper",price:21e3,desc:"Fibreglass beach buggy on an air-cooled flat-four. Tail-happy fun.",mass:560,length:3.3,width:1.6,wheelbase:2.1,cgH:.55,wheelR:.33,wheelRR:.38,top:98,power:4.94,grip:1,steer:.55,drive:"RWD",brake:8,durability:1.1,engine:"buggy",gears:4,boost:"nitro",front:.38,colors:{body:"#ff7a3d",accent:"#ffffff",seat:"#111"},model:{kind:"buggy"}},{id:"hopper",cls:"buggy",name:"Desert Hopper",price:25e3,desc:"Tube-frame sand rail. Big wheel travel, huge jumps.",mass:520,length:3.4,width:1.75,wheelbase:2.3,cgH:.6,wheelR:.38,top:102,power:5.4,grip:1.03,steer:.54,drive:"RWD",brake:8.2,durability:1.15,engine:"buggy",gears:5,boost:"nitro",front:.38,offroad:!0,colors:{body:"#2a2a2a",accent:"#39d353",seat:"#111"},model:{kind:"buggy",rail:!0}},{id:"bullet",cls:"tuktuk",name:"Bangkok Bullet",price:12e3,desc:"Three wheels, two-stroke, zero fear. Lean into those corners.",mass:380,length:2.7,width:1.35,wheelbase:1.95,cgH:.8,wheelR:.24,top:78,power:3.91,grip:.95,steer:.6,drive:"RWD",brake:6.8,durability:.95,engine:"tuktuk",gears:4,boost:"nitro",front:.32,trike:!0,colors:{body:"#1fa3d6",accent:"#ffd21a",seat:"#a8202a",roof:"#111111"},model:{kind:"tuktuk"}},{id:"chai",cls:"tuktuk",name:"Chai Express",price:13e3,desc:"Cargo tuk-tuk with a tea stall on the back. Surprisingly stable.",mass:430,length:2.9,width:1.4,wheelbase:2.05,cgH:.75,wheelR:.25,top:72,power:3.68,grip:.98,steer:.58,drive:"RWD",brake:6.8,durability:1.15,engine:"tuktuk",gears:4,boost:"nitro",front:.32,trike:!0,colors:{body:"#39b54a",accent:"#ffd21a",seat:"#a8202a",roof:"#ffd21a"},model:{kind:"tuktuk",cargo:!0}},{id:"keihauler",cls:"kei",name:"Kei Hauler",price:16e3,desc:"Tiny cab-over pickup with a big heart. Light rear end swings out easily.",mass:720,length:3.3,width:1.45,wheelbase:1.9,cgH:.7,wheelR:.28,top:86,power:4.14,grip:.98,steer:.6,drive:"RWD",brake:7.4,durability:1.35,engine:"kei",gears:5,boost:"nitro",front:.55,colors:{body:"#f4f4f0",accent:"#2a2a2a",seat:"#333"},model:{kind:"kei"}},{id:"keidump",cls:"kei",name:"Kei 4WD Dumper",price:19e3,desc:"Four-wheel-drive dump-bed kei truck. Farm-tough, mountain-capable.",mass:790,length:3.3,width:1.45,wheelbase:1.9,cgH:.75,wheelR:.3,top:82,power:4.14,grip:1.04,steer:.58,drive:"AWD",brake:7.4,durability:1.5,engine:"kei",gears:5,boost:"nitro",front:.55,offroad:!0,colors:{body:"#2a6fbf",accent:"#c0c0c0",seat:"#333"},model:{kind:"kei",dump:!0}},{id:"granturismo",cls:"scooter",name:"Gran Turismo",price:8e3,desc:"Four-wheel mobility scooter with basket and flag. Top speed: brisk walk... modified.",mass:140,length:1.4,width:.66,wheelbase:.95,cgH:.45,wheelR:.13,top:56,power:3.22,grip:.95,steer:.62,drive:"RWD",brake:6.5,durability:.75,engine:"electric",gears:1,boost:"regen",front:.42,colors:{body:"#c8102e",accent:"#e0e0e0",seat:"#1a1a1a"},model:{kind:"scooter"}},{id:"scoottech",cls:"scooter",name:"Scoot-Tech Pro 4",price:1e4,desc:"All-terrain mobility scooter with chunky tyres and a canopy.",mass:170,length:1.5,width:.75,wheelbase:1,cgH:.5,wheelR:.17,top:60,power:3.33,grip:1,steer:.6,drive:"RWD",brake:6.6,durability:.95,engine:"electric",gears:1,boost:"regen",front:.42,offroad:!0,colors:{body:"#2a5db0",accent:"#d0d0d0",seat:"#1a1a1a",roof:"#ffffff"},model:{kind:"scooter",canopy:!0}},{id:"lilcrusher",cls:"monster",name:"Lil' Crusher",price:22e3,desc:"Half-scale monster truck. Massive tyres, massive air, massive body roll.",mass:650,length:2.8,width:1.9,wheelbase:1.8,cgH:1.05,wheelR:.55,top:88,power:4.6,grip:1,steer:.5,drive:"AWD",brake:7,durability:1.5,engine:"monster",gears:4,boost:"nitro",front:.48,offroad:!0,colors:{body:"#39d353",accent:"#111111",seat:"#111"},model:{kind:"monster"}},{id:"stompjr",cls:"monster",name:"Stomp Jr.",price:26e3,desc:"Racing mini monster with four-wheel steer. Agile for a giant.",mass:620,length:2.7,width:1.85,wheelbase:1.75,cgH:1,wheelR:.52,top:92,power:4.94,grip:1.02,steer:.62,drive:"AWD",brake:7.2,durability:1.35,engine:"monster",gears:4,boost:"nitro",front:.48,offroad:!0,fourWS:!0,colors:{body:"#7a2ad8",accent:"#ff7a1a",seat:"#111"},model:{kind:"monster",flames:!0}}],me=Object.fromEntries(Gs.map(s=>[s.id,s])),lh=["fairway","yardhog"];var zd=["Steel 5","Star 6","Dish","Split 8","Mesh 12"],uh=["none","stripes","checker","flames","number","camo","lightning"],dh=["none","golfbag","cooler","flamingo","cone","flag","antenna","spoiler","lightbar","trophy","roofrack","snorkel","mudflaps","beacon"],ch={none:null,lime:13168700,cyan:3203327,pink:16726696,purple:10111743,red:16724e3,gold:16760864},Bd={white:16774864,warm:16767120,blue:13164799},hh=null;function jv(s){let t=(e,n={})=>new Te(Object.assign({color:e,roughness:.55,metalness:.15,flatShading:!1},n));return{body:t(s.body,{roughness:.38,metalness:.25}),accent:t(s.accent,{roughness:.42,metalness:.2}),seat:t(s.seat,{roughness:.85}),roof:t(s.roof||s.body,{roughness:.6}),dark:t(1974050,{roughness:.8}),metal:t(10133670,{roughness:.35,metalness:.7}),chrome:t(15132906,{roughness:.15,metalness:.95}),glass:new Te({color:10406120,transparent:!0,opacity:.35,roughness:.05,metalness:.1}),light:new Te({color:Bd[s.headlight]||16774864,emissive:Bd[s.headlight]||16773824,emissiveIntensity:1.2}),rev:new Te({color:14540253,emissive:16777215,emissiveIntensity:0}),tail:new Te({color:16724016,emissive:11141120,emissiveIntensity:.8}),tire:t(1710618,{roughness:.95}),rim:t(s.rimColor||(s.rims==="gold"?13938487:s.rims==="black"?2236962:s.rims==="color"?s.accent:13225168),{roughness:.3,metalness:s.rims==="black"?.3:.85}),skin:t(14262906,{roughness:.9}),suit:t(s.suit||s.accent,{roughness:.8}),helmet:t(s.helmet||s.body,{roughness:.25,metalness:.3}),visor:t(1119256,{roughness:.1,metalness:.6}),white:t(16053488),orange:t(16738816),wood:t(9067058)}}function $(s,t,e,n,i,r=0,a=0,o=0,l=0,c=0,h=0){let u=new ut(new Gt(t,e,n),i);return u.position.set(r,a,o),u.rotation.set(l,c,h),u.castShadow=!0,s.add(u),u}function fn(s,t,e,n,i,r=0,a=0,o=0,l=0,c=0,h=0,u=10){let d=new ut(new ye(t,e,n,u),i);return d.position.set(r,a,o),d.rotation.set(l,c,h),d.castShadow=!0,s.add(d),d}function Ki(s,t,e,n,i,r,a=1,o=1,l=1){let c=new ut(new ln(t,12,8),e);return c.position.set(n,i,r),c.scale.set(a,o,l),c.castShadow=!0,s.add(c),c}function Bt(s,t,e,n,i){let r=new P(...t),a=new P(...e),o=a.clone().sub(r),l=new ut(new ye(n,n,o.length(),6),i);return l.position.copy(r).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new P(0,1,0),o.normalize()),l.castShadow=!0,s.add(l),l}function Qv(s,t,e,n,i){let r=new se,a=new se;r.add(a);let o=new ut(new ye(s,s,t,i?10:16),n.tire);if(o.rotation.z=Math.PI/2,o.castShadow=!0,a.add(o),i)for(let u=0;u<10;u++){let d=u/10*Math.PI*2,f=$(a,t*1.04,s*.16,s*.22,n.tire,0,Math.cos(d)*s*.96,Math.sin(d)*s*.96,d)}let l=s*.6,c=new ut(new ye(l,l,t*1.04,e===2?20:12),n.rim);c.rotation.z=Math.PI/2,a.add(c);let h=[5,6,0,8,12][e%5];for(let u=0;u<h;u++){let d=u/h*Math.PI*2;$(a,t*1.08,l*.85,l*(e===4?.06:.14),n.dark,0,0,0,d)}return $(a,t*1.1,l*.3,l*.3,n.chrome),{group:r,spin:a,r:s}}function ty(s,t,e,n,i,r={}){let a=new se;a.position.set(e,n,i),s.add(a),$(a,.38,.5,.26,t.suit,0,.28,-.02,r.lean||-.12),Ki(a,.15,t.helmet,0,.68,0),$(a,.2,.08,.05,t.visor,0,.69,.13);let o=.42,l=.2;return r.noArms||(Bt(a,[l,o,0],[r.handX??.15,r.handY??.36,r.handZ??.36],.05,t.suit),Bt(a,[-l,o,0],[-(r.handX??.15),r.handY??.36,r.handZ??.36],.05,t.suit)),r.legs&&(Bt(a,[.1,.05,.05],[.12,-.12,.45],.06,t.suit),Bt(a,[-.1,.05,.05],[-.12,-.12,.45],.06,t.suit)),r.notes&&$(a,.22,.02,.16,t.white,0,.36,.3,-.6),a}function Sr(s,t,e,n,i,r=-.9,a=.16){let o=new ut(new ks(a,.022,6,16),t.dark);return o.position.set(e,n,i),o.rotation.x=r,s.add(o),$(o,.03,a*1.8,.03,t.dark,0,0,0),hh=o,o}function ey(s,t){let e=document.createElement("canvas");e.width=512,e.height=128;let n=e.getContext("2d");n.clearRect(0,0,512,128);let i="#"+new ct(s.accent).getHexString();if(t==="stripes"&&(n.fillStyle=i,n.fillRect(0,44,512,16),n.fillRect(0,70,512,8)),t==="checker")for(let a=0;a<16;a++)for(let o=0;o<4;o++)(a+o)%2?(n.fillStyle="#111",n.fillRect(a*32,o*32,32,32)):(n.fillStyle="#fff",n.fillRect(a*32,o*32,32,32));if(t==="flames"){let a=n.createLinearGradient(0,0,512,0);a.addColorStop(0,"#ffd21a"),a.addColorStop(.5,"#ff7a1a"),a.addColorStop(1,"rgba(220,30,20,0.0)"),n.fillStyle=a,n.beginPath(),n.moveTo(0,20);for(let o=0;o<=8;o++)n.quadraticCurveTo(60+o*50,10+o%2*40,80+o*52,54+(o%2?-26:20));n.lineTo(500,64);for(let o=8;o>=0;o--)n.quadraticCurveTo(70+o*50,120-o%2*30,50+o*50,100);n.lineTo(0,108),n.fill()}if(t==="camo"){let a=["#4b5320","#6b6b3a","#2f3a1f","#8a7a4a"];for(let o=0;o<40;o++)n.fillStyle=a[o%4],n.beginPath(),n.ellipse(Math.random()*512,Math.random()*128,20+Math.random()*40,10+Math.random()*20,Math.random()*3,0,Math.PI*2),n.fill()}t==="lightning"&&(n.strokeStyle=i,n.lineWidth=12,n.beginPath(),n.moveTo(0,64),n.lineTo(120,30),n.lineTo(200,80),n.lineTo(320,28),n.lineTo(400,76),n.lineTo(512,40),n.stroke()),(t==="number"||s.numberAlways)&&(n.fillStyle="#fff",n.beginPath(),n.arc(256,64,54,0,Math.PI*2),n.fill(),n.lineWidth=6,n.strokeStyle="#111",n.stroke(),n.fillStyle="#111",n.font="900 70px Impact, Arial Black, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s.number??7),256,68));let r=new zn(e);return r.colorSpace=ze,r}function ny(s,t,e){let n=t.decal||"none";if(n==="none")return;let i=ey(t,n),r=new he({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});for(let a of[-1,1]){let o=new ut(new He(e.len,e.h),r);o.position.set(a*(e.x+.005),e.y,e.z),o.rotation.y=a*Math.PI/2,a<0&&(o.scale.x=-1),s.add(o)}}function iy(s,t,e,n){let i=e.accessory||"none",{x:r,y:a,z:o}=n;if(i==="golfbag"){fn(s,.12,.12,.8,t.accent,r,a+.4,o,.25);for(let l=0;l<3;l++)fn(s,.02,.02,.3,t.metal,r-.05+l*.05,a+.9,o+.1,.25);Ki(s,.05,t.white,r,a+1.05,o+.12)}if(i==="cooler"&&($(s,.45,.32,.3,t.white,r,a+.16,o),$(s,.47,.08,.32,t.accent,r,a+.34,o)),i==="flamingo"){let l=new Te({color:16744360});Ki(s,.14,l,r,a+.55,o,1.4,.9,.9),fn(s,.02,.02,.4,l,r,a+.8,o+.12,.3),Ki(s,.06,l,r,a+1,o+.18),fn(s,.01,.01,.45,l,r,a+.22,o)}if(i==="cone"&&(fn(s,.02,.16,.45,t.orange,r,a+.24,o),$(s,.3,.03,.3,t.orange,r,a+.02,o)),i==="flag"){fn(s,.012,.012,1.8,t.metal,r,a+.9,o);let l=$(s,.02,.28,.45,t.orange,r,a+1.65,o-.23)}if(i==="antenna"&&(fn(s,.008,.012,1.4,t.dark,r,a+.7,o),Ki(s,.05,t.accent,r,a+1.42,o)),i==="spoiler"&&($(s,1,.04,.32,t.accent,0,a+.55,o,.1),$(s,.04,.5,.18,t.dark,.35,a+.28,o),$(s,.04,.5,.18,t.dark,-.35,a+.28,o)),i==="trophy"){let l=new Te({color:13938487,metalness:.9,roughness:.2});fn(s,.12,.05,.22,l,r,a+.3,o),fn(s,.06,.1,.12,l,r,a+.12,o)}}var sy={cart(s,t,e,n){let i=n.lifted?.16:0,r=e.length,a=e.width,o=e.wheelR,l=o+.05+i;$(s,a*.92,.12,r*.9,t.dark,0,l,0),$(s,a*.94,.42,.55,t.body,0,l+.24,r/2-.32),$(s,a*.9,.12,.5,t.body,0,l+.5,r/2-.45,-.25),$(s,a*.96,.08,.12,t.accent,0,l+.08,r/2-.02);for(let u of[-1,1])$(s,.16,.1,.05,t.light,u*.32,l+.32,r/2-.04);if($(s,a*.86,.26,.5,t.seat,0,l+.28,-.18),$(s,a*.86,.5,.1,t.seat,0,l+.66,-.45,-.18),n.bed){$(s,a*.94,.08,.7,t.metal,0,l+.3,-.9);for(let u of[-1,1])$(s,.05,.25,.7,t.accent,u*a*.45,l+.45,-.9);$(s,a*.9,.25,.05,t.accent,0,l+.45,-1.25)}else $(s,a*.94,.46,.6,t.body,0,l+.24,-.88);for(let u of[-1,1])$(s,.08,.05,.05,t.tail,u*.4,l+.36,-r/2+.02);let c=l+1.42;$(s,a*1.02,.06,1.55,t.roof,0,c,-.2);for(let u of[-1,1])Bt(s,[u*a*.44,l+.4,.4],[u*a*.46,c,.38],.025,t.metal),Bt(s,[u*a*.44,l+.5,-.62],[u*a*.46,c,-.85],.025,t.metal);let h=new ut(new He(a*.92,.72),t.glass);if(h.position.set(0,l+1.02,.4),h.rotation.x=-.12,s.add(h),Bt(s,[.27,l+.4,.42],[.27,l+.78,.18],.025,t.dark),Sr(s,t,.27,l+.8,.16,-1),n.lifted){$(s,a*.8,.08,.08,t.dark,0,c+.07,.4);for(let u=0;u<4;u++)$(s,.12,.07,.05,t.light,-.27+u*.18,c+.07,.45)}return{wheels:[{x:a/2-.08,z:e.wheelbase/2,steer:1},{x:-(a/2-.08),z:e.wheelbase/2,steer:1},{x:a/2-.08,z:-e.wheelbase/2},{x:-(a/2-.08),z:-e.wheelbase/2}].map(u=>({...u,r:o,w:n.lifted?.24:.18,knobby:n.lifted})),panel:{x:a*.47,y:l+.24,z:-.88,len:.58,h:.42},acc:{x:-.3,y:l+.47,z:-.95},lights:[[.32,l+.32,r/2],[-.32,l+.32,r/2]],seats:[{x:.27,y:l+.42,z:-.2,hand:[-0,.42,.36]},{x:-.27,y:l+.42,z:-.2,notes:!0}]}},mower(s,t,e,n){let i=e.wheelR,r=e.wheelRF||.22;$(s,.5,.12,1.7,t.dark,0,.32,0),$(s,.62,.36,.75,t.body,0,.58,.55),$(s,.56,.08,.7,t.body,0,.79,.52,-.08),$(s,.5,.3,.05,t.dark,0,.55,.93);for(let a of[-1,1])$(s,.1,.06,.03,t.light,a*.16,.66,.95);$(s,1.12,.12,.72,t.metal,0,.2,.05),$(s,1.14,.05,.74,t.accent,0,.27,.05);for(let a of[-1,1])$(s,.24,.08,.62,t.body,a*.42,.78,-.48);return $(s,.78,.12,.62,t.body,0,.72,-.48),$(s,.44,.12,.42,t.seat,0,.86,-.42),$(s,.44,.45,.1,t.seat,0,1.1,-.64,-.15),Bt(s,[0,.75,.2],[0,1.02,.05],.025,t.dark),Sr(s,t,0,1.04,.02,-1.1,.15),$(s,.64,.06,.04,t.accent,0,.7,.92),{wheels:[{x:.36,z:.58,r,w:.14,steer:1},{x:-.36,z:.58,r,w:.14,steer:1},{x:.46,z:-.55,r:i,w:.22},{x:-.46,z:-.55,r:i,w:.22}].map(a=>({...a,knobby:!0})),panel:{x:.315,y:.58,z:.55,len:.72,h:.34},acc:{x:0,y:.78,z:-.78},lights:[[.16,.66,.96],[-.16,.66,.96]],seats:[{x:0,y:.92,z:-.38,hand:[.12,.3,.38]}]}},zeroturn(s,t,e,n){$(s,.9,.1,1.6,t.dark,0,.36,-.1),$(s,1.4,.13,.75,t.metal,0,.22,.55),$(s,1.42,.05,.77,t.body,0,.3,.55),$(s,.95,.2,.55,t.body,0,.5,.1),$(s,.5,.12,.45,t.seat,0,.66,-.25),$(s,.5,.55,.1,t.seat,0,.95,-.5,-.12),$(s,.75,.5,.45,t.body,0,.7,-.85),$(s,.4,.2,.3,t.dark,0,1,-.85);for(let i of[-1,1])Bt(s,[i*.42,.55,-.05],[i*.38,.95,.15],.025,t.dark),Bt(s,[i*.38,.95,.15],[0,.95,.2],.025,t.dark),$(s,.24,.08,.5,t.body,i*.56,.78,-.62);Bt(s,[.48,.6,-.62],[.48,1.6,-.62],.035,t.accent),Bt(s,[-.48,.6,-.62],[-.48,1.6,-.62],.035,t.accent),Bt(s,[.48,1.6,-.62],[-.48,1.6,-.62],.035,t.accent);for(let i of[-1,1])$(s,.1,.05,.03,t.light,i*.3,.55,.39);return{wheels:[{x:.6,z:.62,r:.2,w:.1,steer:1},{x:-.6,z:.62,r:.2,w:.1,steer:1},{x:.6,z:-.62,r:.36,w:.28,knobby:!0},{x:-.6,z:-.62,r:.36,w:.28,knobby:!0}],panel:{x:.375,y:.7,z:-.85,len:.44,h:.48},acc:{x:0,y:.95,z:-1},lights:[[.3,.55,.4],[-.3,.55,.4]],seats:[{x:0,y:.7,z:-.22,hand:[.32,.5,.36]}]}},kart(s,t,e,n){let i=e.wheelR;$(s,.75,.05,1.7,t.metal,0,.12,-.05),$(s,.85,.22,.4,t.body,0,.2,.78,-.25),$(s,.5,.18,.4,t.body,0,.24,.45);for(let o of[-1,1])$(s,.18,.2,.9,t.accent,o*.55,.2,-.05);if($(s,.42,.12,.45,t.seat,0,.2,-.3),$(s,.42,.45,.08,t.seat,0,.42,-.5,-.3),$(s,.25,.28,.3,t.dark,-.3,.3,-.65),fn(s,.05,.05,.35,t.chrome,-.3,.45,-.85,1.4),$(s,1.25,.08,.12,t.body,0,.18,-.98),Bt(s,[0,.2,.55],[0,.42,.25],.02,t.dark),Sr(s,t,0,.44,.22,-.9,.13),n.cage){for(let o of[-1,1])Bt(s,[o*.4,.15,.3],[o*.32,1.05,-.15],.025,t.dark),Bt(s,[o*.4,.15,-.65],[o*.32,1.05,-.35],.025,t.dark),Bt(s,[o*.32,1.05,-.15],[o*.32,1.05,-.35],.025,t.dark);Bt(s,[.32,1.05,-.15],[-.32,1.05,-.15],.025,t.dark),$(s,.7,.03,.5,t.roof,0,1.08,-.25)}let r=n.cage?.18:.13,a=n.cage?.22:.2;return{wheels:[{x:.58,z:e.wheelbase/2,r:i*.9,w:r,steer:1},{x:-.58,z:e.wheelbase/2,r:i*.9,w:r,steer:1},{x:.62,z:-e.wheelbase/2,r:i,w:a},{x:-.62,z:-e.wheelbase/2,r:i,w:a}].map(o=>({...o,knobby:!!n.cage})),panel:{x:.64,y:.2,z:-.05,len:.88,h:.2},acc:{x:.3,y:.32,z:-.8},lights:[[.12,.3,.98],[-.12,.3,.98]],seats:[{x:0,y:.18,z:-.28,hand:[.12,.26,.42],legs:!0}]}},atv(s,t,e,n){let i=e.wheelR,r=i+.12;$(s,.5,.25,1.3,t.dark,0,r,0),$(s,.42,.25,.5,t.body,0,r+.3,.15),$(s,.38,.12,.6,t.seat,0,r+.36,-.35),$(s,1,.1,.55,t.body,0,r+.28,.62,.15),$(s,1,.1,.6,t.body,0,r+.28,-.62,-.1),$(s,.35,.18,.15,t.body,0,r+.3,.92),$(s,.14,.08,.04,t.light,0,r+.32,1),Bt(s,[0,r+.35,.4],[0,r+.65,.32],.03,t.dark),Bt(s,[.36,r+.68,.32],[-.36,r+.68,.32],.022,t.dark);for(let a of[-1,1])$(s,.12,.06,.08,t.accent,a*.34,r+.68,.32);if(n.racks)for(let a of[.66,-.66]){for(let o of[-1,1])Bt(s,[o*.42,r+.45,a-.22],[o*.42,r+.45,a+.22],.015,t.dark);for(let o=0;o<4;o++)Bt(s,[.42,r+.45,a-.21+o*.14],[-.42,r+.45,a-.21+o*.14],.015,t.dark)}return{wheels:[{x:.5,z:e.wheelbase/2,steer:1},{x:-.5,z:e.wheelbase/2,steer:1},{x:.52,z:-e.wheelbase/2},{x:-.52,z:-e.wheelbase/2}].map(a=>({...a,r:i,w:.24,knobby:!0})),panel:{x:.215,y:r+.3,z:.15,len:.48,h:.22},acc:{x:0,y:r+.5,z:-.72},lights:[[0,r+.32,1.02]],seats:[{x:0,y:r+.42,z:-.32,hand:[.32,.28,.62],legs:!0}]}},utv(s,t,e,n){let i=e.wheelR,r=i+(n.sport?.2:.14),a=e.width,o=e.length;$(s,a*.85,.14,o*.85,t.dark,0,r,0),$(s,a*.85,.32,.75,t.body,0,r+.25,o/2-.45),$(s,a*.8,.1,.6,t.body,0,r+.45,o/2-.55,-.15);for(let c of[-1,1])$(s,.22,.12,.6,t.body,c*a*.47,r+.35,o/2-.4),$(s,.22,.12,.6,t.body,c*a*.47,r+.35,-o/2+.45),$(s,.16,.07,.04,t.light,c*.4,r+.35,o/2-.06);for(let c of[-1,1])$(s,.48,.18,.5,t.seat,c*.34,r+.2,-.1),$(s,.48,.6,.1,t.seat,c*.34,r+.55,-.36,-.12);let l=r+1.3;for(let c of[-1,1])Bt(s,[c*a*.42,r+.1,.38],[c*a*.4,l,.18],.035,t.dark),Bt(s,[c*a*.42,r+.1,-.55],[c*a*.4,l,-.5],.035,t.dark),Bt(s,[c*a*.4,l,.18],[c*a*.4,l,-.5],.035,t.dark);if(Bt(s,[a*.4,l,.18],[-a*.4,l,.18],.035,t.dark),Bt(s,[a*.4,l,-.5],[-a*.4,l,-.5],.035,t.dark),$(s,a*.84,.05,.75,t.roof,0,l+.04,-.16),n.bed){$(s,a*.86,.1,.85,t.metal,0,r+.35,-o/2+.5);for(let c of[-1,1])$(s,.05,.3,.85,t.body,c*a*.42,r+.52,-o/2+.5);$(s,a*.86,.3,.05,t.body,0,r+.52,-o/2+.08)}else $(s,a*.7,.35,.6,t.dark,0,r+.3,-o/2+.5),fn(s,.06,.06,.4,t.chrome,.3,r+.4,-o/2+.1,1.4);if(Sr(s,t,.34,r+.62,.22,-1.1),n.sport)for(let c of[-1,1])for(let h of[e.wheelbase/2,-e.wheelbase/2])Bt(s,[c*a*.3,r+.05,h],[c*a*.5,i,h],.03,t.accent);return{wheels:[{x:a/2,z:e.wheelbase/2,steer:1},{x:-a/2,z:e.wheelbase/2,steer:1},{x:a/2,z:-e.wheelbase/2},{x:-a/2,z:-e.wheelbase/2}].map(c=>({...c,r:i,w:.26,knobby:!0})),panel:{x:a*.425,y:r+.25,z:o/2-.45,len:.72,h:.3},acc:{x:-.3,y:r+.4,z:-o/2+.4},lights:[[.4,r+.35,o/2],[-.4,r+.35,o/2]],seats:[{x:.34,y:r+.28,z:-.08,hand:[0,.38,.32]},{x:-.34,y:r+.28,z:-.08,notes:!0}]}},buggy(s,t,e,n){let i=e.wheelR,r=e.wheelRR||e.wheelR,a=.42,o=e.length,l=e.width;if(n.rail){let c=t.accent;for(let h of[-1,1])Bt(s,[h*.55,a,o/2-.3],[h*.6,a,-o/2+.3],.035,c),Bt(s,[h*.55,a,.6],[h*.45,a+1.15,.1],.035,c),Bt(s,[h*.6,a,-.7],[h*.45,a+1.15,-.4],.035,c),Bt(s,[h*.45,a+1.15,.1],[h*.45,a+1.15,-.4],.035,c),Bt(s,[h*.55,a,o/2-.3],[h*.3,a+.45,.6],.03,c);Bt(s,[.45,a+1.15,.1],[-.45,a+1.15,.1],.035,c),Bt(s,[.45,a+1.15,-.4],[-.45,a+1.15,-.4],.035,c),$(s,1,.05,1.4,t.metal,0,a-.02,0),$(s,.9,.06,.4,t.body,0,a+.4,o/2-.55,-.4),$(s,.7,.45,.6,t.dark,0,a+.3,-o/2+.55)}else{$(s,l*.8,.35,o*.75,t.body,0,a+.1,-.05),$(s,l*.75,.25,.7,t.body,0,a+.2,o/2-.45,-.25);for(let c of[-1,1])$(s,.3,.12,.8,t.body,c*l*.45,a+.36,o/2-.62,.1),$(s,.3,.12,.8,t.body,c*l*.45,a+.4,-o/2+.62,-.1);$(s,.7,.4,.5,t.dark,0,a+.3,-o/2+.3);for(let c=0;c<4;c++)fn(s,.05,.05,.3,t.chrome,-.2+c*.13,a+.1,-o/2+.02,1.57)}for(let c of[-1,1])$(s,.42,.16,.45,t.seat,c*.25,a+.15,-.2),$(s,.42,.55,.1,t.seat,c*.25,a+.45,-.45,-.15),$(s,.12,.08,.04,t.light,c*.3,a+.36,o/2-.1);return n.rail||(Bt(s,[.5,a+.3,-.6],[.45,a+1.05,-.5],.035,t.chrome),Bt(s,[-.5,a+.3,-.6],[-.45,a+1.05,-.5],.035,t.chrome),Bt(s,[.45,a+1.05,-.5],[-.45,a+1.05,-.5],.035,t.chrome)),Sr(s,t,.25,a+.55,.22,-1),{wheels:[{x:l/2,z:e.wheelbase/2,r:i,steer:1,w:.22},{x:-l/2,z:e.wheelbase/2,r:i,steer:1,w:.22},{x:l/2,z:-e.wheelbase/2,r,w:.32},{x:-l/2,z:-e.wheelbase/2,r,w:.32}].map(c=>({...c,knobby:!0})),panel:{x:l*.4,y:a+.1,z:-.05,len:o*.7,h:.33},acc:{x:-.25,y:a+.5,z:-o/2+.35},lights:[[.3,a+.36,o/2],[-.3,a+.36,o/2]],seats:[{x:.25,y:a+.2,z:-.18,hand:[0,.32,.38]},{x:-.25,y:a+.2,z:-.18,notes:!0}]}},tuktuk(s,t,e,n){let i=e.wheelR,r=i+.12,a=e.length,o=e.width;$(s,.55,.6,.45,t.body,0,r+.35,a/2-.35),$(s,.5,.04,.3,t.glass,0,r+.95,a/2-.25,-.4),$(s,o*.95,.12,a*.7,t.dark,0,r,-.3),$(s,.4,.15,.35,t.seat,0,r+.35,.3),$(s,o*.9,.2,.45,t.seat,0,r+.3,-.55),$(s,o*.9,.45,.1,t.seat,0,r+.55,-.82);for(let c of[-1,1])$(s,.05,.5,a*.55,t.accent,c*o*.48,r+.3,-.35);let l=r+1.45;$(s,o*1.05,.12,a*.95,t.roof,0,l,-.15);for(let c of[-1,1])Bt(s,[c*o*.46,r+.1,.5],[c*o*.48,l,.6],.025,t.metal),Bt(s,[c*o*.46,r+.1,-.95],[c*o*.48,l,-1.05],.025,t.metal);return n.cargo&&($(s,o*.95,.75,.6,t.wood,0,r+.5,-a/2+.3),$(s,o*.9,.05,.62,t.accent,0,r+.9,-a/2+.3)),$(s,.16,.12,.05,t.light,0,r+.62,a/2-.11),Bt(s,[0,r+.7,a/2-.4],[0,r+.95,.45],.025,t.dark),Bt(s,[.25,r+.95,.45],[-.25,r+.95,.45],.02,t.chrome),{wheels:[{x:0,z:e.wheelbase/2+.05,r:i,w:.13,steer:1},{x:o/2-.05,z:-e.wheelbase/2+.05,r:i,w:.15},{x:-(o/2-.05),z:-e.wheelbase/2+.05,r:i,w:.15}],panel:{x:o*.485,y:r+.3,z:-.35,len:a*.5,h:.45},acc:{x:.3,y:l+.06,z:-.6},lights:[[0,r+.62,a/2-.08]],seats:[{x:0,y:r+.42,z:.28,hand:[.22,.48,.2]},{x:.25,y:r+.4,z:-.55,notes:!0,noArms:!0}]}},kei(s,t,e,n){let i=e.wheelR,r=i+.12,a=e.length,o=e.width;$(s,o*.9,.12,a*.92,t.dark,0,r,0);let l=a/2-.55,c=r+1.45;$(s,o,.62,1.05,t.body,0,r+.37,l),$(s,o,.08,1,t.body,0,c,l-.02);for(let f of[-1,1])$(s,.07,.8,.07,t.body,f*(o/2-.035),r+1.06,a/2-.06),$(s,.07,.8,.07,t.body,f*(o/2-.035),r+1.06,l-.49),$(s,.03,.62,.9,t.glass,f*(o/2-.02),r+1.06,l),$(s,.18,.1,.04,t.light,f*.48,r+.35,a/2+.005);$(s,o*.94,.78,.03,t.glass,0,r+1.05,a/2-.05,.08),$(s,o,.8,.06,t.body,0,r+1.06,l-.52),$(s,o*1.02,.14,.08,t.accent,0,r+.16,a/2+.01);let h=r+.28,u=-.45,d=new se;d.position.set(0,h,-a/2+.05),s.add(d),n.dump&&(d.rotation.x=-.18),$(d,o,.08,1.9,t.metal,0,0,.95);for(let f of[-1,1])$(d,.05,.32,1.9,t.accent,f*o*.48,.2,.95);$(d,o,.32,.05,t.accent,0,.2,.02),$(d,o,.55,.05,t.accent,0,.3,1.88);for(let f of[-1,1])$(s,.08,.06,.04,t.tail,f*.55,r+.2,-a/2);return{wheels:[{x:o/2-.12,z:a/2-.62,steer:1},{x:-(o/2-.12),z:a/2-.62,steer:1},{x:o/2-.12,z:a/2-.62-e.wheelbase},{x:-(o/2-.12),z:a/2-.62-e.wheelbase}].map(f=>({...f,r:i,w:.17,knobby:!!n.dump})),panel:{x:o*.5,y:r+.42,z:a/2-.55,len:.9,h:.35},acc:{x:0,y:h+.05,z:-.7},lights:[[.48,r+.35,a/2+.02],[-.48,r+.35,a/2+.02]],seats:[{x:.3,y:r+.62,z:a/2-.75,hand:[0,.28,.32]},{x:-.3,y:r+.62,z:a/2-.75,notes:!0}],wheelOffsetZ:0}},scooter(s,t,e,n){let i=e.wheelR,r=i+.06;$(s,.55,.1,1.2,t.body,0,r,0),$(s,.5,.25,.32,t.body,0,r+.12,.48,-.3),Bt(s,[0,r+.1,.55],[0,r+.75,.42],.04,t.body),Bt(s,[.22,r+.78,.4],[-.22,r+.78,.4],.02,t.dark),$(s,.38,.22,.25,t.metal,0,r+.68,.62),fn(s,.04,.04,.4,t.dark,0,r+.2,-.2),$(s,.45,.12,.42,t.seat,0,r+.44,-.2),$(s,.45,.5,.1,t.seat,0,r+.72,-.42,-.1);for(let a of[-1,1])$(s,.06,.05,.35,t.seat,a*.24,r+.62,-.2);if(Bt(s,[-.2,r+.2,-.55],[-.22,r+1.9,-.6],.008,t.dark),$(s,.02,.2,.3,t.orange,-.22,r+1.8,-.45),$(s,.12,.08,.03,t.light,0,r+.2,.66),n.canopy){let a=r+1.5;for(let o of[-1,1])Bt(s,[o*.26,r+.1,.35],[o*.26,a,.3],.018,t.metal),Bt(s,[o*.26,r+.1,-.5],[o*.26,a,-.5],.018,t.metal);$(s,.62,.04,.95,t.roof,0,a,-.1)}return{wheels:[{x:.24,z:e.wheelbase/2,steer:1},{x:-.24,z:e.wheelbase/2,steer:1},{x:.27,z:-e.wheelbase/2},{x:-.27,z:-e.wheelbase/2}].map(a=>({...a,r:i,w:n.canopy?.12:.08,knobby:!!n.canopy})),panel:{x:.28,y:r+.05,z:0,len:1,h:.1},acc:{x:.18,y:r+.08,z:-.5},lights:[[0,r+.2,.68]],seats:[{x:0,y:r+.5,z:-.18,hand:[.18,.32,.58],legs:!0}]}},monster(s,t,e,n){let i=e.wheelR,r=i+.2,a=e.length,o=e.width;$(s,.9,.12,a*.8,t.dark,0,r,0);for(let c of[-1,1])for(let h of[e.wheelbase/2,-e.wheelbase/2])Bt(s,[c*.35,r,h],[c*(o/2-.15),i,h],.04,t.dark),fn(s,.06,.06,.55,t.accent,c*.48,r+.2,h-.12*Math.sign(h),.2*Math.sign(h),0,c*.3);let l=r+.55;$(s,o*.88,.5,a*.95,t.body,0,l,0),$(s,o*.75,.45,.9,t.body,0,l+.45,-.1),$(s,o*.72,.36,.04,t.glass,0,l+.48,.36,.25);for(let c of[-1,1])$(s,.04,.3,.6,t.glass,c*o*.375,l+.5,-.1);$(s,o*.9,.12,.1,t.chrome,0,l-.2,a/2+.02);for(let c of[-1,1])$(s,.16,.1,.04,t.light,c*.5,l+.05,a/2+.01);$(s,o*.6,.08,.08,t.dark,0,l+.72,.25);for(let c=0;c<4;c++)Ki(s,.06,t.light,-.3+c*.2,l+.72,.31);return{wheels:[{x:o/2+.05,z:e.wheelbase/2,steer:1},{x:-(o/2+.05),z:e.wheelbase/2,steer:1},{x:o/2+.05,z:-e.wheelbase/2,steer:e.fourWS?-1:0},{x:-(o/2+.05),z:-e.wheelbase/2,steer:e.fourWS?-1:0}].map(c=>({...c,r:i,w:.42,knobby:!0})),panel:{x:o*.44,y:l,z:0,len:a*.85,h:.45},acc:{x:0,y:l+.25,z:-a/2+.3},lights:[[.5,l+.05,a/2+.02],[-.5,l+.05,a/2+.02]],seats:[{x:.3,y:l+.28,z:-.1,hand:[0,.3,.35],hidden:!0}]}}};function fh(s){return{body:s.colors.body,accent:s.colors.accent,seat:s.colors.seat,roof:s.colors.roof||s.colors.body,rims:"steel",rimStyle:0,decal:"number",number:7,accessory:"none",helmet:null,suit:null,underglow:"none",headlight:"white",horn:"auto",flame:"default"}}function Qa(s,t){t=Object.assign(fh(s),t||{});let e=jv(t),n=new se,i=new se;n.add(i);let r=s.model||{};hh=null;let a=sy[r.kind||s.cls](i,e,s,r),o=hh;if(ny(i,t,a.panel),iy(i,e,t,a.acc),t.accessory==="lightbar"){let v=a.acc.y+1;$(i,.8,.07,.07,e.dark,0,v,.2);for(let y=0;y<4;y++)$(i,.14,.06,.04,e.light,-.27+y*.18,v,.24)}let l=[];for(let v of a.seats){if(v.hidden)continue;let y=v.hand||[.15,.36,.36];l.push(ty(i,e,v.x,v.y,v.z,{handX:y[0],handY:y[1],handZ:y[2],legs:v.legs,notes:v.notes,noArms:v.noArms}))}let c=a.wheels.map(v=>{let y=Qv(v.r??s.wheelR,v.w??.18,t.rimStyle||0,e,v.knobby);return y.group.position.set(v.x,v.r??s.wheelR,v.z),n.add(y.group),{...y,x:v.x,z:v.z,steer:v.steer||0,baseY:v.r??s.wheelR}});n.traverse(v=>{v.isMesh&&(v.castShadow=!0)});let h=new In().setFromObject(i),u=a.lights[0]?Math.max(.3,a.lights[0][1]):.5,d=h.min.z,f=Math.max(h.max.x,-h.min.x);for(let v of[-1,1])$(i,.1,.06,.04,e.rev,v*f*.45,u,d-.01);let m=t.accessory,x=h.max.y;if(m==="roofrack"){for(let v of[-1,1])$(i,.04,.04,1,e.dark,v*.35,x+.05,-.1);for(let v=0;v<4;v++)$(i,.74,.03,.03,e.dark,0,x+.07,-.5+v*.27);$(i,.5,.25,.4,e.orange,.05,x+.2,0)}if(m==="snorkel"){let v=f-.02,y=h.max.z*.4;Bt(i,[v,u,y],[v,x+.15,y],.05,e.dark),$(i,.12,.1,.18,e.dark,v,x+.18,y+.06)}if(m==="mudflaps")for(let v of[-1,1])$(i,.24,.3,.02,e.dark,v*f*.75,.25,d+.05);if(m==="beacon"&&($(i,.12,.05,.12,e.dark,0,x+.03,-.1),Ki(i,.09,new Te({color:16752672,emissive:16747008,emissiveIntensity:1.5}),0,x+.12,-.1)),ch[t.underglow]){let v=new ut(new He(f*2.2,(h.max.z-h.min.z)*1.05),new he({color:ch[t.underglow],transparent:!0,opacity:.5,blending:_i,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(0,.04,(h.max.z+h.min.z)/2),n.add(v);let y=new ai(ch[t.underglow],3,5,1.6);y.position.set(0,.15,(h.max.z+h.min.z)/2),n.add(y)}let p=s.engine==="electric"?null:new P(f*.45,Math.min(.9,Math.max(.3,u-.1)),d-.05),g={seats:a.seats.map(v=>({x:v.x,y:v.y,z:v.z})),roofY:h.max.y,frontZ:h.max.z,rearZ:h.min.z,halfW:Math.max(h.max.x,-h.min.x)};return{root:n,body:i,wheels:c,lights:a.lights,mats:e,look:t,cam:g,steering:o,drivers:l,exhaust:p}}var Hd="turfburner.save.v1";function to(){return{touch:"auto",quality:1,units:"kmh",voice:!0,voiceVol:1,volume:.8,camera:0,noteTiming:1,showHelp:!0,difficulty:1,mute:!1,vol_engine:.7,vol_road:.8,vol_ambient:.8,vol_effects:.8,vol_menu:.6,scale:1,shadows:2,glow:!1,brightness:1,fov:62,shake:1,fpsCap:0,showFps:!1}}function eo(s){let t=me[s];return{id:s,tyres:["stock"],setup:{mods:{engine:0,gearbox:0,tyres:0,suspension:0,brakes:0,weight:0,boost:0,armor:0,tyreType:"stock"},tune:{gearing:0,stiff:0,lock:0,bias:.62,handbrake:0,ride:0}},look:fh(t)}}function Od(){let s={};for(let t of lh)s[t]=eo(t);return{name:"Driver",credits:6e3,garage:s,current:lh[0],crew:"bogey",bests:{},champ:null,stats:{stages:0,wins:0,titles:0,km:0}}}function Gd(){try{let s=localStorage.getItem(Hd);if(s){let t=JSON.parse(s),e=t.settings||{};return e.glow===void 0&&e.quality>=2&&(e.glow=!0),{settings:Object.assign(to(),e),profile:Object.assign(Od(),t.profile||{})}}}catch{}return{settings:to(),profile:Od()}}function Vd(s){try{return localStorage.setItem(Hd,JSON.stringify(s)),!0}catch{return!1}}var ue=2,ph=Math.PI/180;function no(s,t,e=1){let n=s.length,i=Float32Array.from(s);for(let r=0;r<e;r++){let a=new Float32Array(n),o=0,l=Math.floor(t/2),c=new Float64Array(n+1);for(let h=0;h<n;h++)c[h+1]=c[h]+i[h];for(let h=0;h<n;h++){let u=Math.max(0,h-l),d=Math.min(n-1,h+l);a[h]=(c[d+1]-c[u])/(d-u+1)}i=a,o=0}return i}function ry(s,t){let e=[],n=0,i=0,r=(t.devLimit||105)*ph;for(e.push({len:60,k:0}),n+=60;n<t.length+140;){if(!t._chain){let f=s.range(t.straightMin,t.straightMax);s.chance(.18)&&(f*=2.2),e.push({len:f,k:0}),n+=f}t._chain=!1;let h,u;if(s.chance(t.hairpinChance))h=t.minR*s.range(.85,1.1),u=s.range(140,178)*ph;else{let f=Math.pow(s.next(),t.tightPow||1.4);h=Se(t.minR*1.3,t.maxR,f);let m=Se(t.angleMax,35,kt((h-t.minR)/(t.maxR-t.minR),0,1));u=s.range(18,Math.max(24,m))*ph}let d=s.sign();Math.abs(i+d*u)>r&&(d=-d),Math.abs(i+d*u)>r&&(u*=.4),e.push({len:h*u,k:d/h}),n+=h*u,i+=d*u,s.chance(t.chainChance||.3)&&(t._chain=!0)}let a=Math.ceil(n/ue),o=new Float32Array(a),l=0,c=0;for(let h=0;h<a;h++){let u=h*ue;for(;l<e.length-1&&u>c+e[l].len;)c+=e[l].len,l++;o[h]=e[l].k}return no(o,t.transition||9,2)}var Er=class{constructor(t){this.opts=t;let e=0,n=!1;for(;!n&&e<40;){let r=new Ge(t.seed+e*7919>>>0),a=Object.assign({},t),o=ry(r,a);this._integrate(o,r.range(0,Math.PI*2)),n=this._checkSelfIntersect(),e++,this.rng=r}this.attempts=e,this.halfW=t.width/2,this.width=t.width,this._buildElevation(t,this.rng),this._buildHash(),this.startIdx=30,this.finishIdx=Math.min(this.n-45,this.startIdx+Math.round(t.length/ue)),this.length=(this.finishIdx-this.startIdx)*ue;let i=this.finishIdx-this.startIdx;this.splits=[this.startIdx+Math.round(i/3),this.startIdx+Math.round(2*i/3)]}_integrate(t,e){let n=t.length;this.n=n,this.kap=t,this.px=new Float32Array(n),this.pz=new Float32Array(n),this.hd=new Float32Array(n);let i=0,r=0,a=e;for(let o=0;o<n;o++)this.px[o]=i,this.pz[o]=r,this.hd[o]=a,a+=t[o]*ue,i+=Math.sin(a)*ue,r+=Math.cos(a)*ue}_checkSelfIntersect(){let e=new Map,n=(a,o)=>a*73856093^o*19349663,i=24,r=60;for(let a=0;a<this.n;a++){let o=this.px[a],l=this.pz[a],c=Math.floor(o/24),h=Math.floor(l/24);for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){let m=e.get(n(c+d,h+f));if(m)for(let x of m){if(a-x<r)continue;let p=this.px[x]-o,g=this.pz[x]-l;if(p*p+g*g<i*i)return!1}}let u=n(c,h);e.has(u)||e.set(u,[]),e.get(u).push(a)}return!0}_buildElevation(t,e){let n=this.n,i=new Float32Array(n);for(let c=0;c<n;c++)i[c]=t.heightFn(this.px[c],this.pz[c]);i=no(i,45,3);let r=(t.maxGrade||.1)*ue,a=Float32Array.from(i),o=Float32Array.from(i);for(let c=1;c<n;c++)a[c]=kt(a[c],a[c-1]-r,a[c-1]+r);for(let c=n-2;c>=0;c--)o[c]=kt(o[c],o[c+1]-r,o[c+1]+r);for(let c=0;c<n;c++)i[c]=(a[c]+o[c])*.5;if(i=no(i,9,2),t.waterLevel!==void 0&&t.waterLevel!==null){for(let c=0;c<n;c++)i[c]=Math.max(i[c],t.waterLevel+1.3);i=no(i,15,2)}this.crests=[];let l=-999;for(let c=50;c<n-60;c+=3){if(c-l<70)continue;let h=!0;for(let m=-14;m<=14;m+=2)if(Math.abs(this.kap[c+m])>.006){h=!1;break}if(!h||!e.chance(t.crestRate||.08))continue;let u=e.chance(t.jumpRate||.35),d=u?e.range(1.5,2.4):e.range(.8,1.4),f=u?e.range(6.5,9):e.range(9,14);for(let m=-30;m<=30;m++){let x=m*ue,p=c+m;p<0||p>=n||(i[p]+=d*Math.exp(-(x*x)/(f*f)))}this.crests.push({i:c,H:d,W:f,big:u}),l=c}this.py=i}_buildHash(){this.cell=16,this.hash=new Map;for(let r=0;r<this.n;r++){let a=this._key(Math.floor(this.px[r]/this.cell),Math.floor(this.pz[r]/this.cell)),o=this.hash.get(a);o||(o=[],this.hash.set(a,o)),o.push(r)}let t=1e9,e=-1e9,n=1e9,i=-1e9;for(let r=0;r<this.n;r++)t=Math.min(t,this.px[r]),e=Math.max(e,this.px[r]),n=Math.min(n,this.pz[r]),i=Math.max(i,this.pz[r]);this.bounds={minX:t,maxX:e,minZ:n,maxZ:i}}_key(t,e){return t*92837111^e*689287499}nearestIndex(t,e,n=-1){let i=-1,r=1/0;if(n>=0){let l=Math.max(0,n-40),c=Math.min(this.n-1,n+40);for(let h=l;h<=c;h++){let u=this.px[h]-t,d=this.pz[h]-e,f=u*u+d*d;f<r&&(r=f,i=h)}if(r<400)return i}let a=Math.floor(t/this.cell),o=Math.floor(e/this.cell);for(let l=1;l<=12;l++){for(let c=-l;c<=l;c++)for(let h=-l;h<=l;h++){if(Math.max(Math.abs(c),Math.abs(h))!==l&&l>1)continue;let u=this.hash.get(this._key(a+c,o+h));if(u)for(let d of u){let f=this.px[d]-t,m=this.pz[d]-e,x=f*f+m*m;x<r&&(r=x,i=d)}}if(i>=0&&Math.sqrt(r)<l*this.cell)break}return i<0&&(i=n>=0?n:0),i}project(t,e,n,i){let r=this.nearestIndex(t,e,n),a=1/0;i.idx=r;for(let o=-1;o<=0;o++){let l=r+o,c=l+1;if(l<0||c>=this.n)continue;let h=this.px[l],u=this.pz[l],d=this.px[c]-h,f=this.pz[c]-u,m=((t-h)*d+(e-u)*f)/(d*d+f*f);m=kt(m,0,1);let x=h+d*m,p=u+f*m,g=t-x,v=e-p,y=g*g+v*v;if(y<a){a=y;let _=this.hd[l]+(this.hd[c]-this.hd[l])*m;i.idx=m<.5?l:c,i.seg=l,i.t=m,i.s=(l+m)*ue,i.hd=_,i.lat=g*Math.cos(_)-v*Math.sin(_),i.y=this.py[l]+(this.py[c]-this.py[l])*m,i.grade=(this.py[c]-this.py[l])/ue,i.cx=x,i.cz=p}}return i.dist=Math.sqrt(a),i}};var Le=4,Ti=32,en=Le*Ti,Tr=250,io=class{constructor(t,e,n){this.track=t,this.biome=e,this.noise=n;let i=t.bounds;this.x0=Math.floor((i.minX-Tr)/en)*en,this.z0=Math.floor((i.minZ-Tr)/en)*en;let r=Math.ceil((i.maxX+Tr)/en)*en,a=Math.ceil((i.maxZ+Tr)/en)*en;this.cx=(r-this.x0)/en,this.cz=(a-this.z0)/en,this.nx=this.cx*Ti+1,this.nz=this.cz*Ti+1;let o=this.nx*this.nz;this.h=new Float32Array(o),this.dist=new Float32Array(o).fill(1e6),this.ry=new Float32Array(o),this.nidx=new Int32Array(o).fill(-1),this._stamp(),this._heights()}_stamp(){let t=this.track,e=this.nx,i=t.halfW+this.biome.blend+8,r=Math.ceil(i/Le);for(let o=0;o<t.n;o++){let l=t.px[o],c=t.pz[o],h=Math.round((l-this.x0)/Le),u=Math.round((c-this.z0)/Le);for(let d=-r;d<=r;d++){let f=u+d;if(f<0||f>=this.nz)continue;let m=this.z0+f*Le-c;for(let x=-r;x<=r;x++){let p=h+x;if(p<0||p>=e)continue;let g=this.x0+p*Le-l,v=Math.sqrt(g*g+m*m),y=f*e+p;v<this.dist[y]&&(this.dist[y]=v,this.nidx[y]=o)}}}let a={};for(let o=0;o<this.dist.length;o++){let l=this.nidx[o];if(l<0)continue;let c=this.x0+o%e*Le,h=this.z0+Math.floor(o/e)*Le;t.project(c,h,l,a),this.dist[o]=a.dist,this.ry[o]=a.y}}_heights(){let t=this.biome,e=this.nx,n=this.track.halfW;for(let i=0;i<this.h.length;i++){let r=this.x0+i%e*Le,a=this.z0+Math.floor(i/e)*Le,o=t.heightFn(r,a),l=this.dist[i];if(l>1e5){this.h[i]=o;continue}let c=dn(n+.7,n+t.blend,l),h=Se(this.ry[i]-.14,o,c);t.ditch&&(h-=t.ditch*Math.exp(-Math.pow((l-(n+2.6))/1.2,2))),t.bunker&&(h-=.5*t.bunker(r,a,l,n)),this.h[i]=h}}inBounds(t,e){return t>this.x0&&e>this.z0&&t<this.x0+(this.nx-1)*Le&&e<this.z0+(this.nz-1)*Le}sample(t,e,n){let i=(t-this.x0)/Le,r=(e-this.z0)/Le;i=kt(i,0,this.nx-1.001),r=kt(r,0,this.nz-1.001);let a=Math.floor(i),o=Math.floor(r),l=i-a,c=r-o,h=o*this.nx+a,u=this.h[h],d=this.h[h+1],f=this.h[h+this.nx],m=this.h[h+this.nx+1],x=u+(d-u)*l,p=f+(m-f)*l;return n.h=x+(p-x)*c,n.gx=((d-u)*(1-c)+(m-f)*c)/Le,n.gz=(p-x)/Le,n.dist=Math.min(this.dist[h],this.dist[h+1],this.dist[h+this.nx],this.dist[h+this.nx+1]),n}heightAt(t,e){return this.sample(t,e,this._tmp||(this._tmp={})).h}buildMeshes(t){let e=new se,n=this.track,i=this.biome,r=this.nx,a=new Uint8Array(this.cx*this.cz),o=Tr+en*.75;for(let d=0;d<n.n;d+=6){let f=Math.floor((n.px[d]-this.x0)/en),m=Math.floor((n.pz[d]-this.z0)/en),x=Math.ceil(o/en);for(let p=-x;p<=x;p++)for(let g=-x;g<=x;g++){let v=f+g,y=m+p;if(v<0||y<0||v>=this.cx||y>=this.cz)continue;let _=this.x0+(v+.5)*en,T=this.z0+(y+.5)*en,M=_-n.px[d],A=T-n.pz[d];M*M+A*A<o*o&&(a[y*this.cx+v]=1)}}let l=new Ye({vertexColors:!0,map:t});l.onBeforeCompile=d=>{d.vertexShader=`varying vec2 vWXZ;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vWXZ = position.xz;`),d.fragmentShader=`varying vec2 vWXZ;
float tbh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float tbn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(tbh(i),tbh(i+vec2(1,0)),f.x), mix(tbh(i+vec2(0,1)),tbh(i+vec2(1,1)),f.x), f.y); }
`+d.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float tbm = tbn(vWXZ * 0.018) * 0.6 + tbn(vWXZ * 0.09) * 0.4; diffuseColor.rgb *= 0.86 + tbm * 0.28;`)},this.material=l;let c=Ti+1,h=[];for(let d=0;d<Ti;d++)for(let f=0;f<Ti;f++){let m=d*c+f,x=m+1,p=m+c,g=p+1;h.push(m,p,x,x,p,g)}let u=new ct;for(let d=0;d<this.cz;d++)for(let f=0;f<this.cx;f++){if(!a[d*this.cx+f])continue;let m=new Float32Array(c*c*3),x=new Float32Array(c*c*3),p=new Float32Array(c*c*3),g=new Float32Array(c*c*2);for(let _=0;_<c;_++)for(let T=0;T<c;T++){let M=f*Ti+T,A=d*Ti+_,R=A*r+M,b=this.x0+M*Le,w=this.z0+A*Le,I=_*c+T,L=this.h[R];m[I*3]=b,m[I*3+1]=L,m[I*3+2]=w;let D=this.h[A*r+Math.max(0,M-1)],W=this.h[A*r+Math.min(r-1,M+1)],tt=this.h[Math.max(0,A-1)*r+M],Y=this.h[Math.min(this.nz-1,A+1)*r+M],st=(W-D)/(2*Le),V=(Y-tt)/(2*Le),at=1/Math.sqrt(st*st+1+V*V);x[I*3]=-st*at,x[I*3+1]=at,x[I*3+2]=-V*at;let ft=Math.sqrt(st*st+V*V);i.colorAt(u,b,w,L,ft,this.dist[R],n.halfW),p[I*3]=u.r,p[I*3+1]=u.g,p[I*3+2]=u.b,g[I*2]=b/7,g[I*2+1]=w/7}let v=new jt;v.setAttribute("position",new Kt(m,3)),v.setAttribute("normal",new Kt(x,3)),v.setAttribute("color",new Kt(p,3)),v.setAttribute("uv",new Kt(g,2)),v.setIndex(h),v.computeBoundingSphere();let y=new ut(v,l);y.receiveShadow=!0,y.matrixAutoUpdate=!1,e.add(y)}return e}center(){let t=this.track.bounds;return{x:(t.minX+t.maxX)/2,z:(t.minZ+t.maxZ)/2,r:Math.hypot(t.maxX-t.minX,t.maxZ-t.minZ)/2}}};function Vs(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function so(s,t=!0){let e=new zn(s);return e.colorSpace=ze,t&&(e.wrapS=e.wrapT=Ss),e.anisotropy=4,e}var ay=(s,t,e)=>`rgb(${s|0},${t|0},${e|0})`;function $d(s=7){let t=Vs(256,256),e=t.getContext("2d"),n=new Ge(s),i=e.createImageData(256,256);for(let r=0;r<256*256;r++){let a=205+n.next()*50;i.data[r*4]=i.data[r*4+1]=i.data[r*4+2]=a,i.data[r*4+3]=255}e.putImageData(i,0,0);for(let r=0;r<400;r++){e.fillStyle=`rgba(${n.next()<.5?"0,0,0":"255,255,255"},${.04+n.next()*.06})`;let a=2+n.next()*10;e.beginPath(),e.arc(n.next()*256,n.next()*256,a,0,Math.PI*2),e.fill()}return so(t)}var Wd={gravel:{base:[150,136,112],var:36,rut:[128,116,96],speck:!0,edge:[110,104,80]},dirt:{base:[128,98,70],var:26,rut:[104,80,58],speck:!0,edge:[96,92,60]},reddirt:{base:[168,86,48],var:30,rut:[140,70,40],speck:!0,edge:[140,110,60]},sand:{base:[214,196,150],var:18,rut:[196,176,130],ripples:!0,edge:[190,180,130]},snow:{base:[232,238,246],var:10,rut:[176,190,208],edge:[245,248,252],icy:!0},tarmac:{base:[62,63,68],var:14,rut:[52,53,58],lines:!0,edge:[90,96,70]},volcanic:{base:[58,56,56],var:22,rut:[46,44,44],speck:!0,edge:[60,72,50]},whitegravel:{base:[206,198,178],var:22,rut:[186,178,158],speck:!0,edge:[150,150,100]},mud:{base:[112,70,44],var:20,rut:[86,54,36],speck:!0,edge:[70,90,46]},fairway:{base:[92,150,62],var:10,rut:[84,136,56],stripes:!0,edge:[70,120,50]}};function Xd(s,t=3){let e=Wd[s]||Wd.gravel,n=256,i=512,r=Vs(n,i),a=r.getContext("2d"),o=new Ge(t),l=a.createImageData(n,i);for(let c=0;c<i;c++)for(let h=0;h<n;h++){let u=h/n,d=e.base[0],f=e.base[1],m=e.base[2],x=Math.exp(-Math.pow((u-.32)/.06,2))+Math.exp(-Math.pow((u-.68)/.06,2));d+=(e.rut[0]-e.base[0])*x,f+=(e.rut[1]-e.base[1])*x,m+=(e.rut[2]-e.base[2])*x;let p=Math.max(0,Math.max(.1-u,u-.9)/.1);if(d+=(e.edge[0]-d)*p,f+=(e.edge[1]-f)*p,m+=(e.edge[2]-m)*p,e.stripes){let y=Math.floor(u*8)%2?1.08:.94;d*=y,f*=y,m*=y}if(e.ripples){let y=Math.sin(c*.18+Math.sin(h*.05)*2)*6;d+=y,f+=y,m+=y}let g=(o.next()-.5)*e.var,v=(c*n+h)*4;l.data[v]=d+g,l.data[v+1]=f+g,l.data[v+2]=m+g,l.data[v+3]=255}if(a.putImageData(l,0,0),e.speck)for(let c=0;c<2600;c++){let h=o.next()<.5?.7:1.25;a.fillStyle=ay(e.base[0]*h,e.base[1]*h,e.base[2]*h);let u=1+o.next()*2.5;a.fillRect(o.next()*n,o.next()*i,u,u)}if(e.icy)for(let c=0;c<30;c++)a.fillStyle="rgba(160,190,220,0.25)",a.beginPath(),a.ellipse(n*(.25+o.next()*.5),o.next()*i,10+o.next()*20,20+o.next()*50,0,0,Math.PI*2),a.fill();if(e.lines){a.fillStyle="rgba(235,235,225,0.9)",a.fillRect(n*.085,0,5,i),a.fillRect(n*.915-5,0,5,i);for(let c=0;c<i;c+=64)a.fillRect(n/2-3,c,6,32);for(let c=0;c<8;c++)a.fillStyle=`rgba(30,30,34,${.25+o.next()*.25})`,a.fillRect(n*(.15+o.next()*.6),o.next()*i,20+o.next()*50,20+o.next()*60)}return so(r)}function ji(s,t={}){let e=t.w||512,n=t.h||128,i=Vs(e,n),r=i.getContext("2d");if(r.fillStyle=t.bg||"#c8102e",r.fillRect(0,0,e,n),t.checker){let a=n/4;for(let o=0;o<e/a;o++)for(let l=0;l<4;l++)(o+l)%2&&(r.fillStyle="#111",r.fillRect(o*a,l*a,a,a))}return s&&(r.fillStyle=t.fg||"#fff",r.font=`900 ${t.size||Math.round(n*.62)}px Impact, "Arial Black", sans-serif`,r.textAlign="center",r.textBaseline="middle",t.stroke&&(r.lineWidth=8,r.strokeStyle=t.stroke,r.strokeText(s,e/2,n/2+4)),r.fillText(s,e/2,n/2+4)),so(i,!1)}function qd(){return ji("",{w:256,h:64,bg:"#fff",checker:!0})}function mh(s=1){let t=Vs(256,128),e=t.getContext("2d");e.fillStyle="#ffd21a",e.fillRect(0,0,256,128),e.fillStyle="#111";for(let n=0;n<3;n++){let i=40+n*70;e.beginPath(),s>0?(e.moveTo(i,14),e.lineTo(i+40,64),e.lineTo(i,114),e.lineTo(i+22,114),e.lineTo(i+62,64),e.lineTo(i+22,14)):(e.moveTo(i+62,14),e.lineTo(i+22,64),e.lineTo(i+62,114),e.lineTo(i+40,114),e.lineTo(i,64),e.lineTo(i+40,14)),e.fill()}return so(t,!1)}function Yd(s=5){let e=Vs(256,256),n=e.getContext("2d"),i=new Ge(s),r=new Float32Array(256*256);for(let l=0;l<60;l++){let c=i.int(1,6),h=i.int(1,6),u=i.range(0,6.28),d=1/(c+h);for(let f=0;f<256;f++)for(let m=0;m<256;m++)r[f*256+m]+=d*Math.sin((m*c+f*h)/256*Math.PI*2+u)}let a=n.createImageData(256,256);for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=r[l*256+(c+1)%256]-r[l*256+(c+256-1)%256],u=r[(l+1)%256*256+c]-r[(l+256-1)%256*256+c],d=-h*2,f=-u*2,m=1,x=Math.hypot(d,f,m),p=(l*256+c)*4;a.data[p]=(d/x*.5+.5)*255,a.data[p+1]=(f/x*.5+.5)*255,a.data[p+2]=(m/x*.5+.5)*255,a.data[p+3]=255}n.putImageData(a,0,0);let o=new zn(e);return o.wrapS=o.wrapT=Ss,o}function Zd(){let s=Vs(64,64),t=s.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new zn(s)}function Jd(s,t,e,n=!1){let i=s.n,r=s.halfW,a=1,o=[-(r+a),-r,r,r+a],l=[0,.1,.9,1],c=[-.07,.02,.02,-.07],h=o.length,u=new Float32Array(i*h*3),d=new Float32Array(i*h*2),f=new Float32Array(i*h*3);for(let T=0;T<i;T++){let M=s.hd[T],A=Math.cos(M),R=-Math.sin(M);for(let b=0;b<h;b++){let w=T*h+b;u[w*3]=s.px[T]+A*o[b],u[w*3+1]=s.py[T]+c[b],u[w*3+2]=s.pz[T]+R*o[b],d[w*2]=l[b],d[w*2+1]=T*ue/12,f[w*3+1]=1}}let m=[];for(let T=0;T<i-1;T++)for(let M=0;M<h-1;M++){let A=T*h+M,R=A+1,b=A+h,w=b+1;m.push(A,b,R,R,b,w)}let x=new jt;x.setAttribute("position",new Kt(u,3)),x.setAttribute("normal",new Kt(f,3)),x.setAttribute("uv",new Kt(d,2)),x.setIndex(m),x.computeVertexNormals(),x.computeBoundingSphere();let p=Xd(t,e),g=t==="tarmac"?n?.28:.82:t==="snow"?.55:n?.6:.97,y=t==="tarmac"||t==="snow"||n?new Te({map:p,roughness:g,metalness:0,envMapIntensity:n?.9:.35,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}):new Ye({map:p,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=new ut(x,y);return _.receiveShadow=!0,_}function Ar(s,t){let e=s.hd[t];return{x:s.px[t],y:s.py[t],z:s.pz[t],h:e,lx:Math.cos(e),lz:-Math.sin(e)}}function Rr(s,t,e,n={}){let i=Ar(s,t),r=new se,a=s.halfW+1.8,o=new Ye({color:n.post||2236962}),l=new Gt(.35,5.2,.35);for(let h of[-1,1]){let u=new ut(l,o);u.position.set(h*a,2.6,0),u.castShadow=!0,r.add(u)}let c=new ut(new Gt(a*2+.4,1.3,.2),[o,o,o,o,new he({map:ji(e,{bg:n.bg||"#c8102e",fg:"#fff",w:1024,h:128})}),new he({map:ji(e,{bg:n.bg||"#c8102e",fg:"#fff",w:1024,h:128})})]);return c.position.y=4.9,r.add(c),r.position.set(i.x,i.y,i.z),r.rotation.y=i.h,r}function gh(s,t,e=!0){let n=Ar(s,t),i=new ut(new He(s.width,1.6),new Ye({map:e?qd():null,color:e?16777215:15658734,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));i.rotation.x=-Math.PI/2;let r=new se;return r.add(i),r.position.set(n.x,n.y+.03,n.z),r.rotation.y=n.h,r}function xh(s,t,e,n,i){let r=Ar(s,t),a=new se,o=new ut(new ye(.06,.06,1.4),new Ye({color:4473924}));o.position.y=.7,a.add(o);let l=new ut(new He(1.4,.7),new he({map:ji(n,{w:256,h:128,bg:i?.bg||"#ffffff",fg:i?.fg||"#111"}),side:De}));l.position.y=1.45,a.add(l);let c=s.halfW+1.8;return a.position.set(r.x+r.lx*c*e,r.y,r.z+r.lz*c*e),a.rotation.y=r.h+Math.PI,a}var ro=null;function Kd(s,t,e,n){ro||(ro={l:mh(-1),r:mh(1)});let i=Ar(s,t),r=new se,a=new ut(new He(1.6,.8),new he({map:n>0?ro.l:ro.r,side:De}));a.position.y=1,r.add(a);let o=new ut(new Gt(.08,.7,.08),new Ye({color:3355443}));o.position.y=.35,r.add(o);let l=s.halfW+2.2;return r.position.set(i.x+i.lx*l*e,i.y,i.z+i.lz*l*e),r.rotation.y=i.h+Math.PI,r}function jd(s,t,e,n,i){let r=[],a=s.halfW+5.5;for(let d=t;d<=e;d+=3){let f=Ar(s,d),m=f.x+f.lx*a*n,x=f.z+f.lz*a*n;r.push(new P(m,(i?i(m,x):f.y)+.9,x))}let o=new se;if(r.length<2)return o;let l=new gr(r),c=new ut(new Ua(l,r.length*3,.03,4),new he({color:15606306}));o.add(c);let h=new Ye({color:14540253}),u=new ye(.03,.03,1);for(let d=0;d<r.length;d+=2){let f=new ut(u,h);f.position.copy(r[d]),f.position.y-=.45,o.add(f)}return o}var _t=(s,t,e)=>new ct(s,t,e),Qd=[{id:"australia",name:"Australia",rally:"Red Centre Rally",accent:"#d9531e",stageCount:5,blurb:"Endless red sand tracks through the outback, ghost gums and spinifex. Mind the kangaroos.",surfaces:[{w:1,v:"reddirt"}],offroad:"desert",terrain:{amp:10,freq:1/520,ridge:8,detail:1,water:null},landmark:"uluru",realism:{posts:"white",poles:!0,fence:"wire",outcrops:.6},track:{minR:22,maxR:230,straightMin:40,straightMax:160,hairpinChance:.02,angleMax:95,crestRate:.12,jumpRate:.4,width:7,maxGrade:.07,chainChance:.2},weather:[{w:5,v:"safari"},{w:2,v:"haze"},{w:2,v:"golden"},{w:1,v:"storm"},{w:1,v:"dusk"},{w:1,v:"sandstorm"},{w:1,v:"heatwave"}],palette:{grass:_t(.7,.42,.24),grass2:_t(.62,.38,.22),dry:_t(.64,.58,.3),dryAmt:.5,rock:_t(.6,.3,.18),shoulder:_t(.72,.38,.2),shore:_t(.7,.5,.3),far:_t(.62,.36,.24)},props:[{t:"gumtree",n:26,near:8,far:180,clump:.3},{t:"tallgrass",n:90,near:3.5,far:50},{t:"termite",n:14,near:6,far:70},{t:"rock",n:16,near:6,far:100,red:!0},{t:"kangaroo",n:6,near:10,far:60,clump:.6},{t:"bush",n:24,near:5,far:80,dry:!0}],names:{a:["Alice","Coober","Wattle","Dingo","Billabong","Kata","Mulga","Spinifex","Gibber","Yulara"],b:[" Springs"," Creek"," Flat"," Gap"," Downs"," Plain"," Range"," Station"," Ridge"," Well"],c:["Run","Track","Dash","Crossing","Sprint","Loop","Gallop","Trail","Haul","Road"]}},{id:"iceland",name:"Iceland",rally:"Fire & Ice Rally",accent:"#3a7bd5",stageCount:5,blurb:"Black volcanic gravel, mossy lava fields and steaming hills under a smoking volcano.",surfaces:[{w:1,v:"volcanic"}],offroad:"moss",terrain:{amp:26,freq:1/360,ridge:20,detail:2.2,water:-10},landmark:"volcano",realism:{posts:"snow",poles:!1,outcrops:1.4},track:{minR:16,maxR:170,straightMin:24,straightMax:110,hairpinChance:.05,angleMax:120,crestRate:.14,jumpRate:.5,width:6,maxGrade:.1,chainChance:.3},weather:[{w:3,v:"overcast"},{w:2,v:"drizzle"},{w:2,v:"arctic"},{w:2,v:"fog"},{w:1,v:"night"},{w:1,v:"blizzard"},{w:1,v:"aurora"},{w:1,v:"windy"}],palette:{grass:_t(.36,.46,.28),grass2:_t(.3,.4,.26),dry:_t(.22,.22,.22),dryAmt:.7,rock:_t(.2,.2,.21),shoulder:_t(.24,.23,.23),shore:_t(.18,.18,.19),far:_t(.3,.34,.32)},props:[{t:"rock",n:40,near:4,far:110},{t:"boulder",n:8,near:14,far:120},{t:"heather",n:50,near:4,far:60},{t:"cabin",n:2,near:18,far:80},{t:"sheep",n:5,near:10,far:60,clump:.6}],names:{a:["Hekla","Katla","Vik","Geysir","Sk\xF3ga","\xDEing","Myvatn","Laki","Askja","Eld"],b:["foss","vellir","fell","dalur","hraun","sandur","j\xF6kull","nes","vatn","gil"],c:["Lava Run","Ash Road","Black Sands","Steam Pass","Crater Loop","Moss Track","Rift","Fissure","Ridge","Sprint"]}},{id:"mexico",name:"Mexico",rally:"Sierra Madre Rally",accent:"#1d8a4a",stageCount:5,blurb:"Dusty high-altitude dirt roads, cactus forests and an ancient pyramid watching the stage.",surfaces:[{w:1,v:"dirt"}],offroad:"desert",terrain:{amp:30,freq:1/400,ridge:22,detail:1.6,water:null},landmark:"pyramid",realism:{poles:!0,fence:"wire",outcrops:.9},track:{minR:15,maxR:150,straightMin:22,straightMax:100,hairpinChance:.07,angleMax:130,crestRate:.12,jumpRate:.4,width:6,maxGrade:.11,chainChance:.35},weather:[{w:5,v:"haze"},{w:3,v:"clear"},{w:2,v:"golden"},{w:1,v:"storm"},{w:1,v:"heatwave"},{w:1,v:"sandstorm"}],palette:{grass:_t(.6,.54,.36),grass2:_t(.54,.5,.34),dry:_t(.72,.62,.44),dryAmt:.6,rock:_t(.55,.45,.36),shoulder:_t(.62,.52,.38),shore:_t(.6,.5,.4),far:_t(.55,.5,.42)},props:[{t:"cactus",n:50,near:4.5,far:120,clump:.4},{t:"agave",n:40,near:4,far:60},{t:"rock",n:18,near:6,far:90},{t:"bush",n:24,near:5,far:70,dry:!0},{t:"house",n:3,near:18,far:80}],names:{a:["Sierra","Barranca","Cerro","Valle","Mesa","Arroyo","Loma","Ca\xF1\xF3n","Paso","Rancho"],b:[" Alta"," Seca"," Verde"," Roja"," Grande"," Vieja"," del Sol"," Azul"," Blanca"," Chica"],c:["Run","Dust Bowl","Pass","Climb","Descent","Cactus Road","Sprint","Loop","Trail","Crossing"]}},{id:"italy",name:"Italy",rally:"Tuscan Hills Rally",accent:"#c8102e",stageCount:5,blurb:"White gravel strade bianche between vineyards and cypress avenues to a hilltop bell tower.",surfaces:[{w:4,v:"whitegravel"},{w:1,v:"tarmac"}],offroad:"grass",terrain:{amp:36,freq:1/380,ridge:10,detail:1.4,water:null},landmark:"tower",realism:{posts:"white",poles:!0,outcrops:.3},track:{minR:14,maxR:140,straightMin:20,straightMax:90,hairpinChance:.06,angleMax:125,crestRate:.12,jumpRate:.3,width:6,maxGrade:.11,chainChance:.4},weather:[{w:4,v:"clear"},{w:3,v:"golden"},{w:2,v:"haze"},{w:1,v:"drizzle"},{w:1,v:"dawn"},{w:1,v:"heatwave"},{w:1,v:"mist"},{w:1,v:"hail"}],palette:{grass:_t(.44,.5,.24),grass2:_t(.5,.52,.26),dry:_t(.66,.58,.34),dryAmt:.5,rock:_t(.6,.56,.48),shoulder:_t(.78,.74,.64),shore:_t(.6,.58,.5),far:_t(.5,.52,.4)},props:[{t:"cypress",n:40,near:6,far:150,clump:.55},{t:"vines",n:24,near:8,far:70},{t:"olive",n:26,near:7,far:120,clump:.4},{t:"house",n:4,near:18,far:90},{t:"bush",n:20,near:4,far:60}],names:{a:["Monte","San","Castel","Poggio","Villa","Colle","Pieve","Rocca","Borgo","Val"],b:["alcino"," Gimignano","nuovo"," Bonizzi"," Antinori"," Salvi"," a Elsa"," d'Orcia"," Chianti"," di Siena"],c:["Strada Bianca","Vigneto","Cipressi","Salita","Discesa","Sprint","Loop","Crinale","Valle","Corsa"]}},{id:"ireland",name:"Ireland",rally:"Emerald Lanes Rally",accent:"#169b62",stageCount:5,blurb:"Narrow bumpy tarmac lanes between stone walls, emerald fields and a lonely round tower.",surfaces:[{w:3,v:"tarmac"},{w:1,v:"gravel"}],offroad:"grass",terrain:{amp:22,freq:1/300,ridge:8,detail:1.6,water:-8},landmark:"castle",realism:{posts:"white",poles:!0,outcrops:.3},track:{minR:13,maxR:120,straightMin:16,straightMax:70,hairpinChance:.04,angleMax:120,crestRate:.16,jumpRate:.35,width:5.5,maxGrade:.1,chainChance:.45},weather:[{w:4,v:"drizzle"},{w:3,v:"overcast"},{w:2,v:"clear"},{w:1,v:"fog"},{w:2,v:"windy"},{w:1,v:"rainbow"},{w:1,v:"mist"}],palette:{grass:_t(.26,.52,.2),grass2:_t(.32,.58,.24),dry:_t(.4,.46,.26),dryAmt:.3,rock:_t(.45,.45,.43),shoulder:_t(.36,.44,.28),shore:_t(.5,.5,.44),far:_t(.3,.45,.32)},props:[{t:"wall",special:!0},{t:"broadleaf",n:22,near:8,far:140,clump:.5},{t:"sheep",n:12,near:8,far:60,clump:.7},{t:"gorse",n:30,near:4,far:60},{t:"cabin",n:3,near:16,far:80},{t:"rock",n:10,near:6,far:80}],names:{a:["Bally","Kil","Glen","Drum","Lough","Carrig","Knock","Ennis","Rath","Tullamore"],b:["kerry","darragh","more","shannon","na","beg","corran","mullen","leigh","dew"],c:["Lanes","Boreen","Hill","Bog Road","Cross","Glen","Sprint","Loop","Climb","Stone Walls"]}},{id:"egypt",name:"Egypt",rally:"Pharaoh Dunes Rally",accent:"#c09a3e",stageCount:5,blurb:"Soft sand pistes between golden dunes and date-palm oases, with the Great Pyramids on the horizon.",surfaces:[{w:1,v:"sand"}],offroad:"desert",terrain:{amp:14,freq:1/240,ridge:16,detail:.6,water:-9},landmark:"pyramids",realism:{poles:!0,outcrops:.3},track:{minR:20,maxR:200,straightMin:30,straightMax:140,hairpinChance:.02,angleMax:100,crestRate:.16,jumpRate:.45,width:7,maxGrade:.08,chainChance:.25},weather:[{w:5,v:"safari"},{w:3,v:"haze"},{w:2,v:"golden"},{w:2,v:"dawn"},{w:2,v:"sandstorm"},{w:1,v:"heatwave"}],palette:{grass:_t(.86,.74,.5),grass2:_t(.82,.7,.46),dry:_t(.9,.8,.56),dryAmt:.5,rock:_t(.7,.58,.42),shoulder:_t(.84,.72,.5),shore:_t(.6,.62,.36),far:_t(.85,.72,.5)},props:[{t:"palm",n:14,near:8,far:120,clump:.7,water:!1},{t:"rock",n:10,near:6,far:100},{t:"camel",n:5,near:14,far:80,clump:.6},{t:"bush",n:10,near:6,far:60,dry:!0}],names:{a:["Giza","Siwa","Luxor","Aswan","Dahab","Faiyum","Saqqara","Karnak","Bahariya","Dakhla"],b:[" Oasis"," Dunes"," Sands"," Wadi"," Erg"," Gate"," Plateau"," Valley"," Basin"," Pass"],c:["Piste","Dune Run","Crossing","Sprint","Mirage","Caravan","Loop","Track","Sphinx Road","Haul"]}},{id:"canada",name:"Canada",rally:"Rocky Mountain Rally",accent:"#d52b1e",stageCount:5,blurb:"Fast logging roads past glacier-blue lakes and dark spruce forests below towering peaks.",surfaces:[{w:1,v:"gravel"}],offroad:"forest",terrain:{amp:40,freq:1/420,ridge:26,detail:1.8,water:-12},landmark:"peak",realism:{posts:"white",poles:!0,fence:"zigzag",outcrops:1},track:{minR:16,maxR:180,straightMin:28,straightMax:120,hairpinChance:.04,angleMax:115,crestRate:.11,jumpRate:.4,width:6,maxGrade:.1,chainChance:.3},weather:[{w:3,v:"clear"},{w:2,v:"overcast"},{w:2,v:"golden"},{w:1,v:"drizzle"},{w:1,v:"snowfall"},{w:1,v:"blizzard"},{w:1,v:"aurora"},{w:1,v:"mist"}],palette:{grass:_t(.3,.42,.22),grass2:_t(.26,.38,.2),dry:_t(.46,.44,.28),dryAmt:.3,rock:_t(.42,.42,.42),shoulder:_t(.5,.48,.4),shore:_t(.5,.5,.46),far:_t(.36,.42,.44)},props:[{t:"pine",n:110,near:7,far:170,clump:.8},{t:"birch",n:14,near:8,far:100,clump:.5},{t:"rock",n:16,near:6,far:90},{t:"cabin",n:3,near:16,far:80},{t:"moose",n:3,near:14,far:70}],names:{a:["Banff","Jasper","Kicking","Moraine","Bow","Yoho","Maligne","Spray","Elk","Grizzly"],b:[" Lake"," Valley"," Horse"," Ridge"," River"," Pass"," Creek"," Falls"," Basin"," Summit"],c:["Logging Road","Spruce Run","Glacier Road","Sprint","Switchbacks","Loop","Trail","Haul","Descent","Climb"]}},{id:"brazil",name:"Brazil",rally:"Rainforest Rally",accent:"#009c3b",stageCount:5,blurb:"Sticky red mud under a dripping jungle canopy, with a granite sugarloaf peak above the trees.",surfaces:[{w:1,v:"mud"}],offroad:"jungle",terrain:{amp:34,freq:1/340,ridge:20,detail:2,water:-11},landmark:"sugarloaf",realism:{poles:!0,outcrops:.5},track:{minR:13,maxR:120,straightMin:16,straightMax:70,hairpinChance:.06,angleMax:130,crestRate:.12,jumpRate:.35,width:6,maxGrade:.11,chainChance:.45},weather:[{w:4,v:"storm"},{w:3,v:"haze"},{w:2,v:"drizzle"},{w:1,v:"golden"},{w:2,v:"monsoon"},{w:1,v:"rainbow"}],palette:{grass:_t(.2,.42,.16),grass2:_t(.16,.36,.14),dry:_t(.3,.44,.18),dryAmt:.3,rock:_t(.4,.36,.3),shoulder:_t(.48,.28,.18),shore:_t(.42,.34,.24),far:_t(.18,.36,.2)},props:[{t:"broadleaf",n:130,near:6,far:160,clump:.85},{t:"palm",n:30,near:6,far:120,clump:.5},{t:"bamboo",n:20,near:5,far:50},{t:"bush",n:60,near:4,far:60}],names:{a:["Amaz\xF4nia","Serra","Rio","Mata","Floresta","Ilha","Vale","Morro","Cachoeira","Parati"],b:[" Verde"," Grande"," do Sol"," Azul"," Negra"," Alta"," Bonita"," Funda"," Escura"," Clara"],c:["Lama","Trilha","Jungle Run","Mud Bath","Sprint","Loop","Canopy Road","River Run","Climb","Descent"]}},{id:"switzerland",name:"Switzerland",rally:"Alpine Pass Rally",accent:"#ff0000",stageCount:5,blurb:"Hairpin-stacked mountain tarmac, wooden chalets and the jagged Matterhorn overhead.",surfaces:[{w:1,v:"tarmac"}],offroad:"grass",terrain:{amp:72,freq:1/320,ridge:40,detail:2.4,water:null},landmark:"matterhorn",realism:{posts:"snow",poles:!1,outcrops:1.2},track:{minR:11,maxR:100,straightMin:14,straightMax:60,hairpinChance:.18,angleMax:160,crestRate:.05,jumpRate:.15,width:6,maxGrade:.12,chainChance:.45,devLimit:125},weather:[{w:4,v:"clear"},{w:2,v:"overcast"},{w:2,v:"golden"},{w:1,v:"snowfall"},{w:1,v:"night"},{w:1,v:"hail"},{w:1,v:"mist"},{w:1,v:"blizzard"}],palette:{grass:_t(.3,.5,.22),grass2:_t(.36,.54,.26),dry:_t(.44,.46,.3),dryAmt:.2,rock:_t(.5,.5,.5),shoulder:_t(.44,.46,.4),shore:_t(.5,.5,.48),far:_t(.62,.66,.72)},props:[{t:"guardrail",special:!0},{t:"pine",n:60,near:7,far:160,clump:.75},{t:"chalet",n:5,near:16,far:90},{t:"cow",n:6,near:10,far:60,clump:.6},{t:"rock",n:14,near:6,far:80}],names:{a:["Grimsel","Furka","Susten","Klausen","Nufenen","Gotthard","Albula","Julier","Oberalp","Bernina"],b:[" Pass"," Kehre"," H\xF6he"," Alp"," Tal"," Grat"," Joch"," Spitz"," Blick"," Matte"],c:["Hairpins","Climb","Descent","Sprint","Tremola","Loop","Switchbacks","Summit","Kehren","Road"]}},{id:"norway",name:"Norway",rally:"Fjord Rally",accent:"#ba0c2f",stageCount:5,blurb:"Rain-slick roads clinging above deep fjords, red boathouses and waterfalls off sheer cliffs.",surfaces:[{w:2,v:"tarmac"},{w:1,v:"gravel"}],offroad:"moss",terrain:{amp:50,freq:1/300,ridge:32,detail:2,water:-14},landmark:"peak",realism:{posts:"snow",poles:!0,outcrops:1.2},track:{minR:13,maxR:130,straightMin:18,straightMax:80,hairpinChance:.09,angleMax:140,crestRate:.08,jumpRate:.25,width:6,maxGrade:.12,chainChance:.4},weather:[{w:4,v:"drizzle"},{w:3,v:"overcast"},{w:2,v:"arctic"},{w:1,v:"fog"},{w:1,v:"aurora"},{w:1,v:"windy"},{w:1,v:"blizzard"}],palette:{grass:_t(.28,.44,.24),grass2:_t(.24,.38,.22),dry:_t(.38,.4,.3),dryAmt:.3,rock:_t(.4,.42,.44),shoulder:_t(.4,.42,.38),shore:_t(.42,.44,.42),far:_t(.34,.4,.44)},props:[{t:"pine",n:70,near:7,far:160,clump:.75},{t:"birch",n:20,near:8,far:100,clump:.5},{t:"cabin",n:5,near:14,far:80},{t:"rock",n:20,near:6,far:90}],names:{a:["Geiranger","Trollstig","Lofoten","Sogne","Hardanger","Aurland","Lyse","Stryn","Romsdal","Atlant"],b:["fjord","vegen","dalen","nes","berg","vik","heia","botn","stranda","\xF8y"],c:["Fjord Road","Troll Climb","Cliff Run","Sprint","Hairpins","Loop","Waterfall Road","Tunnel Run","Descent","Rain Road"]}}],tf={volcanic:{name:"Volcanic Gravel",mu:.74,rr:.032,dust:[.28,.27,.27],loose:1},whitegravel:{name:"White Gravel",mu:.77,rr:.03,dust:[.86,.83,.75],loose:1},mud:{name:"Mud",mu:.58,rr:.05,dust:[.42,.28,.18],loose:1},desert:{name:"Desert",mu:.56,rr:.075,dust:[.85,.72,.5],loose:1},moss:{name:"Moss",mu:.56,rr:.07,dust:[.4,.5,.32],loose:.6,grass:!0},jungle:{name:"Jungle",mu:.5,rr:.09,dust:[.3,.36,.2],loose:.8,grass:!0}};var Ve={gravel:{name:"Gravel",mu:.78,rr:.03,dust:[.72,.66,.55],loose:1},dirt:{name:"Dirt",mu:.74,rr:.032,dust:[.55,.44,.32],loose:1},reddirt:{name:"Red Dirt",mu:.72,rr:.032,dust:[.75,.42,.25],loose:1},sand:{name:"Sand",mu:.66,rr:.05,dust:[.86,.79,.6],loose:1},snow:{name:"Snow",mu:.52,rr:.03,dust:[.95,.97,1],loose:1},tarmac:{name:"Tarmac",mu:1.02,rr:.015,dust:[.5,.5,.5],loose:0},fairway:{name:"Fairway",mu:.8,rr:.028,dust:[.45,.65,.3],loose:.6},bunker:{name:"Bunker",mu:.55,rr:.09,dust:[.9,.84,.64],loose:1},ice:{name:"Ice",mu:.26,rr:.012,dust:[.9,.95,1],loose:.2},grass:{name:"Grass",mu:.58,rr:.07,dust:[.42,.58,.28],loose:.8,grass:!0},heather:{name:"Heather",mu:.54,rr:.08,dust:[.45,.4,.35],loose:.8,grass:!0},deepsnow:{name:"Deep Snow",mu:.44,rr:.065,dust:[.95,.97,1],loose:1},savanna:{name:"Savanna",mu:.55,rr:.08,dust:[.78,.66,.4],loose:.9,grass:!0},forest:{name:"Undergrowth",mu:.55,rr:.09,dust:[.35,.4,.25],loose:.8,grass:!0},lawn:{name:"Lawn",mu:.62,rr:.055,dust:[.4,.62,.3],loose:.6,grass:!0}},ne=(s,t,e)=>new ct(s,t,e),Hn=[{id:"scotland",name:"Scotland",rally:"Highland Links Rally",flag:"\u{1F3F4}",accent:"#2a5db0",blurb:"Windswept moors, dry-stone walls and the birthplace of golf. Loose gravel, sheep and sideways drizzle.",surfaces:[{w:14,v:"gravel"},{w:6,v:"fairway"}],offroad:"heather",terrain:{amp:30,freq:1/380,ridge:14,detail:2,water:-9},bunkers:!0,landmark:"castle",realism:{posts:"white",poles:!0,outcrops:.8},track:{minR:14,maxR:150,straightMin:18,straightMax:85,hairpinChance:.05,angleMax:120,crestRate:.08,jumpRate:.3,width:6,maxGrade:.1,chainChance:.35},weather:[{w:3,v:"overcast"},{w:4,v:"drizzle"},{w:2,v:"clear"},{w:2,v:"fog"},{w:1,v:"golden"},{w:1,v:"dawn"},{w:1,v:"windy"},{w:1,v:"mist"},{w:1,v:"rainbow"}],palette:{grass:ne(.34,.47,.22),grass2:ne(.42,.52,.26),dry:ne(.44,.33,.38),dryAmt:.75,rock:ne(.42,.42,.4),shoulder:ne(.5,.47,.36),shore:ne(.55,.52,.42),far:ne(.36,.42,.38)},props:[{t:"heather",n:110,near:4,far:60},{t:"gorse",n:30,near:4,far:70},{t:"rock",n:28,near:4,far:90},{t:"pine",n:34,near:10,far:160,clump:.7},{t:"sheep",n:9,near:8,far:60,clump:.6},{t:"flagpin",n:4,near:9,far:30},{t:"stone",n:3,near:12,far:70,clump:.85},{t:"wall",special:!0},{t:"boulder",n:5,near:14,far:120}],names:{a:["Glen","Loch","Ben","Strath","Kirk","Bal","Inver","Auch","Dun","Craig"],b:["more","ness","dhu","garry","achan","lochy","rannoch","etive","lyon","shiel"],c:["Moor","Links","Pass","Braes","Forest","Glen","Bothy Run","Fairway","Crags","Shore"]},sky:"cool"},{id:"florida",name:"Florida, USA",rally:"Sunshine Retirement Rally",flag:"\u{1F1FA}\u{1F1F8}",accent:"#ff7a3d",blurb:"Gated golf communities, sandy cart paths, gator ponds and flamingos. Watch the speed bumps, sonny.",surfaces:[{w:10,v:"sand"},{w:6,v:"tarmac"},{w:4,v:"fairway"}],offroad:"lawn",terrain:{amp:6,freq:1/220,ridge:0,detail:1,water:-2},bunkers:!0,landmark:"watertower",realism:{poles:!0,fence:"picket"},track:{minR:16,maxR:120,straightMin:22,straightMax:95,hairpinChance:.03,angleMax:110,crestRate:.12,jumpRate:.15,width:6.5,maxGrade:.06,chainChance:.3},weather:[{w:5,v:"clear"},{w:2,v:"haze"},{w:2,v:"storm"},{w:2,v:"golden"},{w:1,v:"dusk"},{w:1,v:"monsoon"},{w:1,v:"heatwave"},{w:1,v:"rainbow"}],palette:{grass:ne(.38,.62,.24),grass2:ne(.46,.68,.28),dry:ne(.66,.62,.38),dryAmt:.3,rock:ne(.6,.56,.48),shoulder:ne(.78,.72,.55),shore:ne(.86,.8,.6),far:ne(.45,.6,.45)},props:[{t:"palm",n:34,near:6,far:120,clump:.4},{t:"bush",n:40,near:4,far:70},{t:"flamingo",n:10,near:7,far:40},{t:"house",n:9,near:18,far:90},{t:"flagpin",n:8,near:9,far:40},{t:"mailbox",n:6,near:4.5,far:6},{t:"gator",n:4,near:7,far:30,water:!0},{t:"broadleaf",n:14,near:10,far:140}],names:{a:["Palm","Sunny","Pelican","Heron","Coral","Gator","Mango","Seabreeze","Bingo","Shuffleboard"],b:[" Acres"," Lakes"," Isles"," Grove"," Pointe"," Villas"," Shores"," Hammock"," Estates"," Commons"],c:["Loop","Drive","Cart Path","Boulevard","Circle","Fairway","Causeway","Promenade","Way","Trail"]},sky:"warm"},{id:"sweden",name:"Sweden",rally:"Frozen Fj\xE4ll Rally",flag:"\u{1F1F8}\u{1F1EA}",accent:"#ffd21a",blurb:"Packed-snow forest roads, snowbank walls to lean on and huge crests. Studded tyres advised.",surfaces:[{w:1,v:"snow"}],offroad:"deepsnow",terrain:{amp:28,freq:1/420,ridge:10,detail:1.5,water:-12,ice:!0},landmark:"skijump",realism:{posts:"snow",poles:!0,fence:"zigzag",outcrops:.5},track:{minR:18,maxR:190,straightMin:26,straightMax:120,hairpinChance:.03,angleMax:110,crestRate:.11,jumpRate:.45,width:6,maxGrade:.09,chainChance:.25},weather:[{w:3,v:"snowfall"},{w:3,v:"arctic"},{w:2,v:"night"},{w:1,v:"fog"},{w:2,v:"blizzard"},{w:1,v:"aurora"}],palette:{grass:ne(.9,.93,.97),grass2:ne(.84,.88,.95),dry:ne(.78,.83,.9),dryAmt:.5,rock:ne(.38,.4,.43),shoulder:ne(.92,.94,.98),shore:ne(.9,.92,.95),far:ne(.75,.8,.88)},props:[{t:"snowpine",n:130,near:7,far:170,clump:.75},{t:"rock",n:10,near:8,far:80,snowy:!0},{t:"snowbank",special:!0},{t:"cabin",n:4,near:16,far:80},{t:"birch",n:16,near:8,far:100},{t:"reindeer",n:6,near:12,far:70,clump:.7}],names:{a:["Bj\xF6rk","\xC4lv","Fj\xE4ll","Sn\xF6","Tall","Varg","\xC4lg","Is","Gran","Norr"],b:["backen","dalen","skogen","sj\xF6n","berget","vallen","myren","\xE5sen","byn","heden"],c:["Crest","Forest Run","Snowbank","Ridge","Ice Lane","Hollow","Pines","Drift","Summit","Trail"]},sky:"cold"},{id:"kenya",name:"Kenya",rally:"Savanna Safari Rally",flag:"\u{1F1F0}\u{1F1EA}",accent:"#e24a2b",blurb:"Red earth tracks across the plains under acacia trees. Fast, rough and wide open \u2014 mind the giraffes.",surfaces:[{w:1,v:"reddirt"}],offroad:"savanna",terrain:{amp:16,freq:1/500,ridge:18,detail:1.2,water:-10},landmark:"kilimanjaro",realism:{poles:!0,fence:"wire",outcrops:1,kopje:!0},track:{minR:20,maxR:220,straightMin:30,straightMax:140,hairpinChance:.02,angleMax:100,crestRate:.1,jumpRate:.35,width:7,maxGrade:.08,chainChance:.22},weather:[{w:5,v:"safari"},{w:2,v:"haze"},{w:2,v:"golden"},{w:1,v:"storm"},{w:1,v:"dawn"},{w:1,v:"dusk"},{w:1,v:"sandstorm"},{w:1,v:"heatwave"}],palette:{grass:ne(.5,.5,.2),grass2:ne(.42,.47,.2),dry:ne(.62,.5,.25),dryAmt:.55,rock:ne(.55,.36,.26),shoulder:ne(.68,.4,.25),shore:ne(.5,.36,.26),far:ne(.55,.52,.42)},props:[{t:"acacia",n:30,near:8,far:200,clump:.25},{t:"tallgrass",n:120,near:3.5,far:50},{t:"termite",n:10,near:6,far:60},{t:"rock",n:14,near:6,far:100,red:!0},{t:"giraffe",n:4,near:20,far:90},{t:"zebra",n:7,near:16,far:80},{t:"bush",n:26,near:5,far:80,dry:!0}],names:{a:["Nai","Ma","Kili","Ama","Ol","Ngo","Tsa","Sam","Lai","Nyi"],b:["vasha","sai","boseli","mara","karia","rongai","vo","buru","kipia","eri"],c:["Plains","Escarpment","Crossing","Waterhole","Ridge","Acacia Run","Valley","Dust Bowl","Kopje","Track"]},sky:"hot"},{id:"japan",name:"Japan",rally:"Sakura Pass Rally",flag:"\u{1F1EF}\u{1F1F5}",accent:"#ff4f8b",blurb:"Tight mountain tarmac lined with cedar and cherry blossom. Guardrails, hairpins and torii gates.",surfaces:[{w:1,v:"tarmac"}],offroad:"forest",terrain:{amp:64,freq:1/330,ridge:34,detail:2.5,water:null},landmark:"fuji",realism:{posts:"white",poles:!0,outcrops:1},track:{minR:12,maxR:110,straightMin:14,straightMax:70,hairpinChance:.13,angleMax:150,crestRate:.05,jumpRate:.15,width:6,maxGrade:.12,chainChance:.45,devLimit:120},weather:[{w:3,v:"clear"},{w:2,v:"overcast"},{w:2,v:"drizzle"},{w:2,v:"golden"},{w:1,v:"night"},{w:1,v:"dusk"},{w:1,v:"monsoon"},{w:1,v:"mist"},{w:1,v:"hail"}],palette:{grass:ne(.3,.46,.22),grass2:ne(.24,.4,.2),dry:ne(.42,.44,.24),dryAmt:.3,rock:ne(.44,.42,.4),shoulder:ne(.46,.44,.38),shore:ne(.5,.5,.45),far:ne(.3,.4,.36)},props:[{t:"cedar",n:95,near:7,far:170,clump:.75},{t:"cherry",n:20,near:6,far:100},{t:"bamboo",n:22,near:5,far:50},{t:"lantern",n:7,near:4.5,far:8},{t:"torii",special:!0},{t:"guardrail",special:!0},{t:"rock",n:10,near:6,far:80},{t:"bush",n:30,near:4,far:60}],names:{a:["Sakura","Fuji","Hakone","Nikko","Kiso","Usui","Akagi","Myogi","Irohazaka","Tsubaki"],b:[" Ridge"," Touge"," Valley"," Pass"," Shrine"," Lake"," Cedar"," Falls"," Bend"," Summit"],c:["Uphill","Downhill","Hairpins","Switchback","Gate Run","Blossom Lane","Mist Road","Lantern Way","Spiral","Sprint"]},sky:"soft"}];Object.assign(Ve,tf);Hn.push(...Qd);var vh=Hn.slice(0,5).map(s=>s.id),nn=Object.fromEntries(Hn.map(s=>[s.id,s])),Ws=s=>nn[s].stageCount||20,ef=Hn.reduce((s,t)=>s+(t.stageCount||20),0);function Gn(s,t){let e=nn[s],n=Mr(`${s}:${t}:turfburner`),i=new Ge(n),r=e.names,a=`${r.a[t%10]}${r.b[(t*7+3)%10]} ${r.c[(t*3+Math.floor(t/10))%10]}`,o=e.stageCount||20,l=o>=20?t%10/9:t/Math.max(1,o-1),c=Math.round(Se(1500,3300,l*.8+i.next()*.2)/50)*50,h=i.weighted(e.surfaces),u=t===0?e.weather[0].v:i.weighted(e.weather),d=o>=20?t>=10:t>=o-2,f=null,m=.5;if(t>0&&i.chance(.2)){let x=e.weather.map(p=>p.v).filter(p=>p!==u&&p!=="night"&&p!=="aurora"&&u!=="night"&&u!=="aurora");x.length&&(f=i.pick(x),m=i.range(.3,.7))}return{weather2:f,changeAt:m,id:`${s}-${t+1}`,world:s,index:t,seed:n,name:a,length:d?c+300:c,surface:h,weather:u,expert:d}}function nf(s){let t=[];for(let e=0;e<(nn[s].stageCount||20);e++)t.push(Gn(s,e));return t}function yh(s,t){let e=s.terrain,n=s.palette,i=(h,u)=>{let d=e.amp*t.fbm(h*e.freq,u*e.freq,5);return e.ridge&&(d+=e.ridge*(t.ridged(h*e.freq*.6+31.7,u*e.freq*.6-12.3,4)-.55)*1.6),d+=e.detail*t.noise(h*.045,u*.045),d},r=e.water,a=new ct,o=new ct(.9,.84,.64),l=(h,u,d,f)=>{if(d<f+3.5||d>f+34)return 0;let m=t.noise(h*.035+211.3,u*.035-97.1);return dn(.52,.62,m)*dn(f+3.5,f+6,d)};return{heightFn:i,colorAt:(h,u,d,f,m,x,p)=>{let g=t.noise(u*.011+7,d*.011)*.5+.5,v=t.noise(u*.06+50,d*.06-9)*.5+.5;h.copy(n.grass).lerp(n.grass2,g),h.lerp(n.dry,dn(.5,.85,v)*n.dryAmt),h.lerp(n.rock,dn(.42,.9,m)),r!=null&&(h.lerp(n.shore,1-dn(r+.05,r+.8,f)),f<r&&h.multiplyScalar(.7)),s.bunkers&&h.lerp(o,l(u,d,x,p)),h.lerp(n.shoulder,1-dn(p+.6,p+3.8,x));let y=.94+t.noise(u*.3,d*.3)*.06;h.multiplyScalar(y)},blend:26,ditch:s.id==="sweden"?0:.35,waterLevel:r,ice:!!e.ice,bunker:s.bunkers?l:null}}var _n={clear:{name:"Sunny",top:4161494,hor:12572911,fog:12572911,near:140,far:620,sun:16774108,sunI:2.6,elev:52,hemiSky:13625087,hemiGnd:5921344,hemiI:1.15,grip:1},overcast:{name:"Overcast",top:8226706,hor:12173510,fog:11844545,near:90,far:430,sun:15265008,sunI:1.1,elev:60,hemiSky:14212578,hemiGnd:5592394,hemiI:1.6,grip:.98},drizzle:{name:"Drizzle",top:6186608,hor:10134443,fog:9673892,near:60,far:330,sun:14212838,sunI:.8,elev:60,hemiSky:12897235,hemiGnd:4868676,hemiI:1.45,grip:.86,precip:"rain",rate:.6},storm:{name:"Thunderstorm",top:3422788,hor:7107710,fog:6844538,near:40,far:260,sun:12634324,sunI:.55,elev:60,hemiSky:10792376,hemiGnd:3815990,hemiI:1.3,grip:.8,precip:"rain",rate:1,wind:.4,lightning:!0},dawn:{name:"Dawn",top:3824282,hor:15900794,fog:14198928,near:90,far:480,sun:16756864,sunI:1.9,elev:7,hemiSky:16763056,hemiGnd:4864576,hemiI:.95,grip:.97},dusk:{name:"Dusk",top:2763354,hor:14711386,fog:11038832,near:80,far:420,sun:16747088,sunI:1.5,elev:4,hemiSky:14192784,hemiGnd:3156016,hemiI:.8,grip:1},blizzard:{name:"Blizzard",top:10134706,hor:13949924,fog:13687010,near:12,far:120,sun:15660287,sunI:.6,elev:40,hemiSky:15134456,hemiGnd:10133678,hemiI:1.6,grip:.82,precip:"snow",rate:2,wind:.95},sandstorm:{name:"Sandstorm",top:11569232,hor:14200952,fog:13146720,near:6,far:95,sun:16767136,sunI:1,elev:50,hemiSky:15779984,hemiGnd:8413248,hemiI:1.3,grip:.9,precip:"sand",rate:1.6,wind:.9},hail:{name:"Hailstorm",top:4870750,hor:9081500,fog:8818328,near:40,far:250,sun:13160666,sunI:.6,elev:60,hemiSky:12107978,hemiGnd:3815990,hemiI:1.35,grip:.78,precip:"hail",rate:1,wind:.5,lightning:!0},monsoon:{name:"Monsoon",top:2764856,hor:5923434,fog:5660262,near:25,far:180,sun:11581636,sunI:.45,elev:60,hemiSky:10003118,hemiGnd:3421232,hemiI:1.25,grip:.72,precip:"rain",rate:1.9,wind:.5,lightning:!0},heatwave:{name:"Heatwave",top:6262736,hor:15918792,fog:15524036,near:90,far:480,sun:16773848,sunI:3,elev:70,hemiSky:16773340,hemiGnd:8021064,hemiI:1.25,grip:.95},mist:{name:"Morning Mist",top:10466504,hor:15265007,fog:14870249,near:8,far:190,sun:16774368,sunI:1.4,elev:18,hemiSky:15791352,hemiGnd:6974042,hemiI:1.4,grip:.95},rainbow:{name:"After the Rain",top:5210824,hor:13162724,fog:12899552,near:110,far:560,sun:16773336,sunI:2.2,elev:12,hemiSky:14215416,hemiGnd:4868672,hemiI:1.2,grip:.88,rainbow:!0,wet:!0},aurora:{name:"Aurora Night",top:264724,hor:1058874,fog:662052,near:30,far:260,sun:10479816,sunI:.4,elev:40,hemiSky:3832426,hemiGnd:1053724,hemiI:.6,grip:.94,night:!0,aurora:!0},windy:{name:"Gale",top:5932736,hor:13161692,fog:12635350,near:110,far:540,sun:16773340,sunI:2.1,elev:40,hemiSky:13951728,hemiGnd:5592382,hemiI:1.2,grip:.97,wind:.85},fog:{name:"Fog",top:11054514,hor:13159632,fog:12830667,near:18,far:160,sun:16777215,sunI:.7,elev:45,hemiSky:14738664,hemiGnd:6316122,hemiI:1.5,grip:.95},golden:{name:"Golden Hour",top:4876968,hor:16037754,fog:15251596,near:120,far:560,sun:16760954,sunI:2.4,elev:12,hemiSky:16767408,hemiGnd:5916214,hemiI:1,grip:1},haze:{name:"Hazy Heat",top:7314384,hor:15129796,fog:14735039,near:70,far:420,sun:16773328,sunI:2.3,elev:64,hemiSky:15788248,hemiGnd:6970436,hemiI:1.2,grip:.98},safari:{name:"Safari Sun",top:3111120,hor:14209200,fog:13946032,near:150,far:700,sun:16773324,sunI:2.8,elev:58,hemiSky:15266047,hemiGnd:8018490,hemiI:1.1,grip:1},snowfall:{name:"Snowfall",top:9082276,hor:13226460,fog:12897496,near:40,far:260,sun:15660287,sunI:.9,elev:40,hemiSky:14674164,hemiGnd:9080992,hemiI:1.5,grip:.92,precip:"snow",rate:.8},arctic:{name:"Arctic Sun",top:3895231,hor:14411765,fog:14082800,near:130,far:620,sun:16774372,sunI:2.2,elev:14,hemiSky:14674687,hemiGnd:9082024,hemiI:1.1,grip:1},night:{name:"Night",top:329746,hor:1581114,fog:791074,near:30,far:240,sun:10466559,sunI:.35,elev:40,hemiSky:3820152,hemiGnd:1053724,hemiI:.55,grip:.96,night:!0}},sf={blizzard:1,sandstorm:.6,hail:1,monsoon:1,heatwave:.08,mist:.5,rainbow:.55,aurora:.2,windy:.6,dawn:.35,dusk:.4,clear:.3,overcast:.95,drizzle:.9,storm:1,fog:.7,golden:.45,haze:.35,safari:.25,snowfall:.9,arctic:.3,night:.35};function rf(s){let t=Object.keys(_n).find(e=>_n[e]===s);return sf[t]??.4}function _h(s,t,e=1800){let n=new ln(e,48,24),i=new Ae({side:Qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new ct(s.top)},hor:{value:new ct(s.hor)},sunDir:{value:new P(0,1,0)},sunCol:{value:new ct(s.sun)},night:{value:s.night?1:0},cover:{value:sf[t]??.4},time:{value:0},rainbow:{value:s.rainbow?1:0},aurora:{value:s.aurora?1:0},wspeed:{value:1+(s.wind||0)*4},dark:{value:s.precip==="rain"?.45:t==="overcast"||t==="snowfall"||t==="drizzle"?.2:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; uniform float cover; uniform float time; uniform float dark; uniform float rainbow; uniform float aurora; uniform float wspeed; varying vec3 vDir;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*vn(p); p*=2.03; a*=0.5; } return s; }
      void main(){ vec3 d = normalize(vDir); float t = clamp(d.y*1.6+0.05,0.0,1.0);
        vec3 c = mix(hor, top, pow(t,0.7));
        vec3 sd = normalize(sunDir); float s = max(dot(d, sd),0.0);
        c += sunCol * (pow(s, 900.0)*2.4 + pow(s, 14.0)*0.3 + pow(s,3.0)*0.08) * (1.0-night*0.6);
        if(night>0.5){ vec2 g = floor(d.xz/(d.y+0.3)*300.0); float st = step(0.997, h(g)) * smoothstep(0.05,0.4,d.y); c += vec3(st); float mo = smoothstep(0.99955, 0.99975, s); c = mix(c, vec3(0.92,0.93,0.98) * (0.85 + 0.15*vn(d.xz*400.0)), mo); c += vec3(0.25,0.28,0.4)*pow(s,60.0); }
        if (d.y > 0.0) {
          vec2 cp = d.xz / (d.y + 0.12) * 1.6 + vec2(time*0.012, time*0.004) * wspeed;
          float n = fbm(cp);
          float cl = smoothstep(1.0 - cover*0.75, 1.15 - cover*0.55, n) * smoothstep(0.0, 0.18, d.y);
          vec3 lit = mix(vec3(1.0), sunCol, 0.35) * (night>0.5 ? 0.18 : 1.0);
          vec3 shade = mix(hor, vec3(0.55,0.58,0.62), 0.5) * (1.0 - dark) * (night>0.5 ? 0.25 : 1.0);
          float edge = fbm(cp + sd.xz*0.08);
          vec3 cc = mix(shade, lit, clamp((n - edge)*2.5 + 0.55 + pow(s,8.0)*0.6, 0.0, 1.0));
          c = mix(c, cc, cl * 0.92);
        }
        if (rainbow > 0.0) { float ang = acos(clamp(dot(d, -sd), -1.0, 1.0)); float bw = (ang - 0.70) / 0.05;
          if (bw > 0.0 && bw < 1.0 && d.y > -0.02) { vec3 rb = clamp(abs(mod(bw * 5.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); c = mix(c, c + rb * 0.35, rainbow * smoothstep(0.0, 0.15, bw) * smoothstep(1.0, 0.85, bw) * smoothstep(-0.02, 0.12, d.y)); } }
        if (aurora > 0.0 && d.y > 0.05) { vec2 ap = d.xz / (d.y + 0.25); float band = sin(ap.x * 3.0 + time * 0.25 + fbm(ap * 1.5 + time * 0.03) * 4.0);
          float a = smoothstep(0.55, 1.0, band) * smoothstep(0.05, 0.3, d.y) * smoothstep(0.85, 0.4, d.y);
          c += aurora * a * mix(vec3(0.1, 0.9, 0.5), vec3(0.6, 0.2, 0.9), smoothstep(0.3, 0.7, d.y)) * 0.65; }
        gl_FragColor = vec4(c,1.0); }`}),r=new ut(n,i);return r.renderOrder=-10,r.frustumCulled=!1,r}var Cr=class{constructor(t,e,n=0){this.kind=t,this.box=34,this.t=0,this.wind=n,this.intensity=1;let i=this.N=Math.round((t==="snow"?2600:t==="sand"?3e3:t==="hail"?1500:2200)*e),r=this.box;this.base=new Float32Array(i*3);for(let l=0;l<i;l++)this.base[l*3]=(Math.random()-.5)*r*2,this.base[l*3+1]=Math.random()*26,this.base[l*3+2]=(Math.random()-.5)*r*2;let a=new Float32Array(i*(t==="rain"?6:3)),o=new jt;if(o.setAttribute("position",new Kt(a,3)),t==="rain")this.obj=new Ls(o,new $i({color:11056838,transparent:!0,opacity:.2,depthWrite:!1}));else{let l=document.createElement("canvas");l.width=l.height=32;let c=l.getContext("2d"),h=c.createRadialGradient(16,16,0,16,16,16);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(t==="hail"?.6:.2,"rgba(255,255,255,0.8)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(0,0,32,32);let u=t==="sand"?14198888:16777215,d=t==="sand"?.15:t==="hail"?.12:.22;this.obj=new Mi(o,new Xi({color:u,size:d,map:new zn(l),transparent:!0,opacity:t==="sand"?.7:.95,depthWrite:!1}))}this.baseOpacity=this.obj.material.opacity,this.pos=a,this.points=this.obj,this.obj.frustumCulled=!1}setIntensity(t){this.intensity=t,this.obj.visible=t>.02,this.obj.material.opacity=this.baseOpacity*Math.min(1,t*1.2),this.obj.geometry.setDrawRange(0,Math.floor(this.N*Math.min(1,t))*(this.kind==="rain"?2:1))}update(t,e,n,i){let r=this.base,a=this.pos,o=this.kind,l=this.box,c=o==="snow"?2+this.wind*2:o==="hail"?24:o==="sand"?.6:17,h=this.wind*(o==="sand"?16:o==="snow"?9:4);this.t+=t;for(let u=0;u<this.N;u++){let d=r[u*3+1]-c*t;d<0&&(d+=26),r[u*3+1]=d;let f=r[u*3]+h*t+(o==="snow"?Math.sin(this.t*.8+u)*.5*t:0)+(o==="sand"?Math.sin(this.t*2+u)*t:0);f>l&&(f-=2*l),r[u*3]=f;let m=r[u*3+2];if(o==="rain"){let x=u*6;a[x]=f,a[x+1]=d,a[x+2]=m,a[x+3]=f+.08+h*.04,a[x+4]=d+.7,a[x+5]=m}else a[u*3]=f,a[u*3+1]=o==="sand"?d*.35:d,a[u*3+2]=m}this.obj.geometry.attributes.position.needsUpdate=!0,this.obj.position.set(e,n-8,i)}};function of(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new jt,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=af(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=af(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function af(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Kt(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var ao=new qe,oo=new un,lo=new re,lf=new P,cf=new P;function G(s,t,e=0,n=0,i=0,r=0,a=0,o=0,l=1,c=1,h=1){s.attributes.uv&&s.deleteAttribute("uv"),s.index&&(s=s.toNonIndexed());let u=new ct(t),d=s.attributes.position.count,f=new Float32Array(d*3);for(let m=0;m<d;m++)f[m*3]=u.r,f[m*3+1]=u.g,f[m*3+2]=u.b;return s.setAttribute("color",new Kt(f,3)),ao.set(r,a,o),oo.setFromEuler(ao),lo.compose(lf.set(e,n,i),oo,cf.set(l,c,h)),s.applyMatrix4(lo),s}var Nt=G;function Ut(s){let t=of(s,!1);return t.computeVertexNormals(),t.computeBoundingSphere(),t}var Qt=(s,t,e,n=6)=>new ye(s,t,e,n),Ce=(s,t,e=7)=>new on(s,t,e),Tt=(s,t,e)=>new Gt(s,t,e),Fe=(s,t=0)=>new ka(s,t),bh=s=>new Ds(s,0),oi=(s,t=6,e=5)=>new ln(s,t,e),wh=5980456;var oy=2902570,hf={pine:()=>({geo:Ut([G(Qt(.18,.28,2.4),wh,0,1.2),G(Ce(2.2,3.4),oy,0,3.4),G(Ce(1.7,2.8),3364401,0,4.9),G(Ce(1.1,2.2),3825462,0,6.2)]),r:.45,shadow:!0}),snowpine:()=>({geo:Ut([G(Qt(.18,.28,2.4),wh,0,1.2),G(Ce(2.2,3.4),2835250,0,3.4),G(Ce(2,1.1),15922939,0,4.4),G(Ce(1.7,2.8),3033654,0,4.9),G(Ce(1.5,.9),16054524,0,5.8),G(Ce(1.1,2.2),3362875,0,6.3),G(Ce(.9,1),16777215,0,7)]),r:.45,shadow:!0}),cedar:()=>({geo:Ut([G(Qt(.2,.32,3),4863012,0,1.5),G(Ce(1.9,6.5,6),2046502,0,5.6),G(Ce(1.3,4,6),2376491,0,8.4)]),r:.5,shadow:!0}),broadleaf:()=>({geo:Ut([G(Qt(.2,.3,3),wh,0,1.5),G(Fe(2.2),4156206,0,4.2,0,0,0,0,1,.85,1),G(Fe(1.5),4880948,1,4.8,.6)]),r:.5,shadow:!0}),birch:()=>({geo:Ut([G(Qt(.1,.14,5),15262940,0,2.5),G(Fe(1.3),13226700,0,5.2,0,0,0,0,1,1.3,1),G(Fe(.9),15922680,.3,5.9,.2,0,0,0,1,.5,1)]),r:.25,shadow:!0}),palm:()=>{let s=[],t=0,e=0;for(let n=0;n<6;n++)s.push(G(Qt(.16,.2,1.3),9072202,t,e+.65,0,0,0,-.06*n)),t+=.08*n,e+=1.25;for(let n=0;n<8;n++){let i=n/8*Math.PI*2;s.push(G(Tt(.95,.08,3.2),n%2?4033082:4889150,t+Math.sin(i)*1.45,e-.35,Math.cos(i)*1.45,.42,i,0))}return s.push(G(oi(.3),7031338,t,e-.2,0)),{geo:Ut(s),r:.35,shadow:!0}},acacia:()=>({geo:Ut([G(Qt(.18,.3,3.2),5914672,0,1.6,0,0,0,.12),G(Qt(.12,.16,2),5914672,.6,3.4,0,0,0,-.6),G(Qt(.12,.16,2),5914672,-.5,3.3,.3,.4,0,.6),G(Qt(3.6,3.2,.9,9),6122284,.2,4.5,0),G(Qt(2.6,3,.5,9),7043636,.2,5,0)]),r:.4,shadow:!0}),cherry:()=>({geo:Ut([G(Qt(.18,.28,2.6),4861992,0,1.3),G(Fe(1.8),16033478,0,3.6),G(Fe(1.3),16302038,1.2,3.4,.4),G(Fe(1.2),15700920,-1,3.9,-.5)]),r:.4,shadow:!0}),bush:s=>({geo:Ut([G(Fe(.9),s?.dry?8024128:4090412,0,.5,0,0,0,0,1.2,.8,1),G(Fe(.6),s?.dry?9075784:4880948,.6,.45,.3)]),r:0,shadow:!1}),gorse:()=>({geo:Ut([G(Fe(.8),4873770,0,.5,0,0,0,0,1.3,.8,1),G(Fe(.55),15123242,.3,.75,.2),G(Fe(.45),14201888,-.4,.6,-.2)]),r:0,shadow:!1}),heather:()=>({geo:Ut([G(Fe(.7),8014458,0,.2,0,0,0,0,1.5,.45,1.2),G(Fe(.5),9329290,.7,.15,.3,0,0,0,1.4,.4,1)]),r:0,shadow:!1}),rock:s=>({geo:Ut([G(bh(.8),s?.red?9062960:s?.snowy?6975092:8026226,0,.3,0,.3,.5,0,1.2,.8,1)].concat(s?.snowy?[G(bh(.6),16054267,0,.75,0,0,.2,0,1.3,.35,1.1)]:[])),r:.8,shadow:!0}),boulder:()=>({geo:Ut([G(bh(2.2),7697262,0,.9,0,.2,.8,.1,1.2,.85,1)]),r:2.3,shadow:!0}),sheep:()=>({geo:Ut([G(Fe(.45,1),15921384,0,.62,0,0,0,0,1.3,.9,.9),G(Tt(.22,.24,.3),2236962,.58,.72,0),...[[-.3,-.2],[-.3,.2],[.3,-.2],[.3,.2]].map(([s,t])=>G(Qt(.05,.05,.4),2236962,s,.2,t))]),r:.6,shadow:!0}),flamingo:()=>({geo:Ut([G(oi(.25),16744360,0,.95,0,0,0,0,1.4,.9,.9),G(Qt(.03,.04,.6),16744360,.25,1.35,0,0,0,-.3),G(oi(.09),16744360,.36,1.66,0),G(Ce(.04,.12,4),2236962,.45,1.63,0,0,0,-1.6),G(Qt(.015,.015,.75),16751288,0,.38,0)]),r:.3,shadow:!0}),house:()=>{let s=[16048577,13625064,15911352,15261864,14210288],t=s[Math.floor(Math.random()*s.length)];return{geo:Ut([G(Tt(8,3.2,6),t,0,1.6),G(Ce(6.2,2.4,4),10115648,0,4.4,0,0,Math.PI/4,0,1,1,.78),G(Tt(1.2,2.2,.1),6965808,0,1.1,3.02),G(Tt(1.4,1,.1),10274012,2.4,1.8,3.02),G(Tt(1.4,1,.1),10274012,-2.4,1.8,3.02)]),r:4.6,shadow:!0}},cabin:()=>({geo:Ut([G(Tt(6,2.8,4.6),9054752,0,1.4),G(Ce(4.8,2.2,4),2763306,0,3.9,0,0,Math.PI/4,0,1,1,.8),G(Ce(4.6,.6,4),16185852,0,4.6,0,0,Math.PI/4,0,.95,1,.78),G(Tt(1.2,1,.1),16777215,1.6,1.6,2.32),G(Tt(1,2,.1),16777215,-1.2,1,2.32)]),r:3.6,shadow:!0}),flagpin:()=>({geo:Ut([G(Qt(.03,.03,2.2),16777215,0,1.1),G(Tt(.5,.32,.02),15214126,.25,2.05,0),G(Qt(.6,.6,.04,12),6076490,0,.02,0)]),r:0,shadow:!0}),mailbox:()=>({geo:Ut([G(Tt(.1,1.1,.1),8018490,0,.55),G(Tt(.3,.28,.5),2768522,0,1.2),G(Tt(.04,.2,.04),15214126,.17,1.35,0)]),r:.25,shadow:!0}),gator:()=>({geo:Ut([G(Tt(.6,.25,2.2),4086318,0,.12),G(Tt(.4,.2,.7),3822121,0,.12,1.4),G(Tt(.25,.12,1.2),4086318,0,.1,-1.6)]),r:.8,shadow:!0}),tallgrass:()=>({geo:Ut([0,1,2,3,4].map(s=>G(Ce(.12,1.1+s%3*.3,3),s%2?13152352:11573840,Math.sin(s*2.4)*.35,.55,Math.cos(s*2.4)*.35,.1*(s-2),0,.12*(2-s)))),r:0,shadow:!1}),termite:()=>({geo:Ut([G(Ce(.8,2.6,6),10114098,0,1.3),G(Ce(.4,1.4,5),10639926,.4,.7,.1)]),r:.7,shadow:!0}),giraffe:()=>({geo:Ut([G(Tt(.7,.7,1.7),14198858,0,2.3),...[[-.22,-.6],[.22,-.6],[-.22,.6],[.22,.6]].map(([e,n])=>G(Tt(.14,2,.14),14198858,e,1,n)),G(Tt(.28,2.2,.28),14198858,0,3.6,.95,.42,0,0),G(Tt(.3,.3,.6),14198858,0,4.6,1.55),G(Tt(.72,.1,.9),8014368,0,2.66,0),G(Tt(.05,.25,.05),8014368,.1,4.85,1.4)]),r:1,shadow:!0}),zebra:()=>{let s=[G(Tt(.55,.6,1.5),16053488,0,1),G(Tt(.25,.7,.25),16053488,0,1.45,.85,.5,0,0),G(Tt(.25,.25,.5),2236962,0,1.75,1.1)];for(let t=0;t<5;t++)s.push(G(Tt(.57,.62,.08),1710618,0,1,-.6+t*.3));for(let[t,e]of[[-.18,-.55],[.18,-.55],[-.18,.55],[.18,.55]])s.push(G(Tt(.1,.75,.1),15658734,t,.38,e));return{geo:Ut(s),r:.8,shadow:!0}},bamboo:()=>({geo:Ut([0,1,2,3,4,5].map(s=>G(Qt(.06,.07,6+s%3),s%2?6986298:8038984,Math.sin(s*2.1)*.5,3.2,Math.cos(s*2.1)*.5,.04*(s-3),0,.03*(3-s))).concat([0,1,2,3].map(s=>G(Tt(.9,.05,.25),8038984,Math.sin(s*1.7)*.5,5.6+s*.6,Math.cos(s*1.7)*.5,.3,s*1.7,0)))),r:.3,shadow:!0}),lantern:()=>({geo:Ut([G(Qt(.35,.45,.3,6),9078912,0,.15),G(Qt(.12,.14,.9,6),9078912,0,.75),G(Tt(.5,.4,.5),10131598,0,1.4),G(Ce(.55,.4,4),8026222,0,1.8,0,0,Math.PI/4,0)]),r:.4,shadow:!0}),reindeer:()=>{let e=[G(Tt(.5,.55,1.3),8018494,0,1),G(Tt(.3,.55,.3),8018494,0,1.4,.65,.5,0,0),G(Tt(.26,.26,.45),8018494,0,1.68,.88),G(Tt(.5,.2,.3),15260872,0,.82,.55)];for(let[n,i]of[[-.16,-.5],[.16,-.5],[-.16,.5],[.16,.5]])e.push(G(Tt(.09,.8,.09),5914672,n,.4,i));for(let n of[-1,1])e.push(G(Qt(.025,.03,.6,4),14207144,n*.14,2.05,.8,0,0,n*.4)),e.push(G(Qt(.02,.025,.35,4),14207144,n*.3,2.25,.92,.6,0,n*.2));return{geo:Ut(e),r:.7,shadow:!0}},stone:()=>({geo:Ut([G(Tt(.8,3,.45),8289396,0,1.4,0,.04,0,.05),G(Tt(.7,.3,.4),7236708,.04,2.95,0,0,0,.1)]),r:.6,shadow:!0}),gumtree:()=>({geo:Ut([G(Qt(.16,.26,4.5),15262422,0,2.25,0,0,0,.06),G(Qt(.08,.12,2.2),15262422,.6,4.6,0,0,0,-.5),G(Fe(1.6),8030810,.4,5.6,0,0,0,0,1.4,.8,1.2),G(Fe(1.2),6978638,-.8,5,.4,0,0,0,1.2,.8,1)]),r:.35,shadow:!0}),kangaroo:()=>({geo:Ut([G(oi(.3),10510394,0,.9,0,0,0,0,.9,1.3,1),G(oi(.14),10510394,0,1.45,.12),G(Tt(.05,.16,.05),10510394,.06,1.62,.1),G(Tt(.05,.16,.05),10510394,-.06,1.62,.1),G(Qt(.06,.1,.8),10510394,0,.45,-.35,-1,0,0),G(Tt(.12,.5,.35),9064496,0,.3,.05)]),r:.4,shadow:!0}),cactus:()=>({geo:Ut([G(Qt(.22,.26,3.2,8),4094522,0,1.6),G(oi(.22,8,6),4094522,0,3.2),G(Qt(.14,.14,1,8),4094522,.45,1.8,0,0,0,0),G(Qt(.14,.14,.5,8),4094522,.3,1.35,0,0,0,1.57),G(Qt(.13,.13,.8,8),4094522,-.4,2.2,0),G(Qt(.13,.13,.4,8),4094522,-.25,1.85,0,0,0,1.57)]),r:.3,shadow:!0}),agave:()=>({geo:Ut([0,1,2,3,4,5,6,7].map(s=>G(Ce(.1,1,4),6982266,Math.sin(s*.785)*.25,.4,Math.cos(s*.785)*.25,Math.cos(s*.785)*.7,0,-Math.sin(s*.785)*.7))),r:0,shadow:!1}),cypress:()=>({geo:Ut([G(Qt(.12,.18,1.4),4863012,0,.7),G(Qt(.2,.75,7.5,7),2771494,0,5),G(Ce(.22,1.2,7),3035176,0,9.3)]),r:.3,shadow:!0}),olive:()=>({geo:Ut([G(Qt(.16,.3,1.8),5917242,0,.9,0,.15,0,.1),G(Fe(1.3),8030824,0,2.6,0,0,0,0,1.4,.8,1.3),G(Fe(.9),9083508,.8,2.4,.3)]),r:.35,shadow:!0}),vines:()=>{let s=[];for(let t=0;t<4;t++){s.push(G(Tt(.35,1,9),4876842,t*1.8,.5,0));for(let e=-4;e<=4;e+=4)s.push(G(Tt(.08,1.3,.08),6969920,t*1.8,.65,e))}return{geo:Ut(s),r:0,shadow:!0}},camel:()=>({geo:Ut([G(Tt(.6,.6,1.5),12884570,0,1.5),G(oi(.35),12884570,0,1.95,.1,0,0,0,1,.8,1.3),...[[-.2,-.55],[.2,-.55],[-.2,.55],[.2,.55]].map(([s,t])=>G(Tt(.12,1.2,.12),11831882,s,.6,t)),G(Tt(.2,.9,.2),12884570,0,2,.85,.6,0,0),G(Tt(.25,.22,.45),12884570,0,2.4,1.15)]),r:.9,shadow:!0}),moose:()=>({geo:Ut([G(Tt(.7,.8,1.7),4863012,0,1.6),G(Tt(.3,.35,.6),4074526,0,1.9,1.05,.3,0,0),...[[-.22,-.6],[.22,-.6],[-.22,.6],[.22,.6]].map(([s,t])=>G(Tt(.12,1.2,.12),3811868,s,.6,t)),G(Tt(1,.06,.3),13154458,0,2.2,.95)]),r:1,shadow:!0}),cow:()=>({geo:Ut([G(Tt(.6,.65,1.5),15921386,0,1),G(Tt(.62,.4,.4),2761760,0,1.1,-.2),G(Tt(.3,.32,.45),15921386,0,1.15,.9),...[[-.2,-.55],[.2,-.55],[-.2,.55],[.2,.55]].map(([s,t])=>G(Tt(.12,.7,.12),14538956,s,.35,t)),G(oi(.07),14196768,0,.9,1.1)]),r:.8,shadow:!0}),chalet:()=>({geo:Ut([G(Tt(7,3.4,6),9067058,0,1.7),G(Tt(7.1,1,6.1),15262940,0,.5),G(Ce(6.2,2.2,4),5913124,0,4.5,0,0,Math.PI/4,0,1.25,1,1.05),G(Tt(7.4,.15,1.2),8014378,0,2.2,3.4),G(Tt(1.4,1,.1),10274012,1.8,2.3,3.02),G(Tt(1.4,1,.1),10274012,-1.8,2.3,3.02),G(Tt(1.2,.3,.3),14166570,1.8,1.7,3.1)]),r:4.6,shadow:!0}),spectator:()=>({geo:Ut([G(Qt(.22,.2,.9,6),16777215,0,1.05),G(oi(.15),14725264,0,1.68),G(Qt(.08,.09,.62,5),3359846,-.1,.31),G(Qt(.08,.09,.62,5),3359846,.1,.31)]),r:.3,shadow:!0,tint:!0})},co=class{constructor(){this.group=new se,this.colliders=new Map,this.cell=8,this.mat=new Te({vertexColors:!0,flatShading:!0,roughness:.9,metalness:0,envMapIntensity:.3}),this.items=[]}_key(t,e){return t*73856093^e*19349663}addCollider(t,e,n,i="hard",r=0){let a={x:t,z:e,r:n,kind:i,y:r},o=Math.floor((t-n)/this.cell),l=Math.floor((t+n)/this.cell),c=Math.floor((e-n)/this.cell),h=Math.floor((e+n)/this.cell);for(let u=o;u<=l;u++)for(let d=c;d<=h;d++){let f=this._key(u,d),m=this.colliders.get(f);m||(m=[],this.colliders.set(f,m)),m.push(a)}}query(t,e,n){n.length=0;let i=this.colliders.get(this._key(Math.floor(t/this.cell),Math.floor(e/this.cell)));if(i)for(let r of i)n.push(r);return n}addInstanced(t,e,n,i=!0){if(!n.length)return;let r=hf[t](e),a=new wi(r.geo,this.mat,n.length),o=new ct;return n.forEach((l,c)=>{if(ao.set(0,l.ry||0,0),oo.setFromEuler(ao),lo.compose(lf.set(l.x,l.y,l.z),oo,cf.set(l.s,l.sy||l.s,l.s)),a.setMatrixAt(c,lo),r.tint)a.setColorAt(c,o.setHex(l.color||16777215));else{let h=.86+c*7919%97/97*.26;a.setColorAt(c,o.setRGB(h*(.97+c*31%7/100),h,h*(.96+c*17%9/100)))}}),a.name=t,a.castShadow=i&&r.shadow,a.receiveShadow=!1,a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),this.group.add(a),r}},ly={gumtree:2.4,cypress:.9,olive:2.1,chalet:5.2,cactus:.8,vines:5.5,camel:1,moose:1,cow:1,pine:2.3,snowpine:2.3,cedar:2,broadleaf:2.6,birch:1.4,palm:3.2,acacia:3.9,cherry:2,bamboo:1.2,house:5.2,cabin:4,giraffe:1.2,termite:.9};function uf(s,t,e,n,i,r,a=1){let o={},l=e.n*ue/1e3,c=e.halfW,h=i.waterLevel;for(let u of t.props){if(u.special)continue;let d=Math.round(u.n*l*3*a),f=[],m=null,x=hf[u.t](u);for(let p=0;p<d*2&&f.length<d;p++){let g,v;if(m&&u.clump&&r.chance(u.clump)){let M=r.range(0,Math.PI*2),A=r.range(4,14);g=m.x+Math.cos(M)*A,v=m.z+Math.sin(M)*A}else{let M=r.int(0,e.n-1),A=r.sign(),R=c+u.near+(u.far-u.near)*Math.pow(r.next(),1.5),b=e.hd[M];g=e.px[M]+Math.cos(b)*R*A,v=e.pz[M]-Math.sin(b)*R*A}if(!n.inBounds(g,v)||(n.sample(g,v,o),o.dist<c+Math.min(u.near,3)+.5+(x.r||0)))continue;if(h!=null){if(u.water){if(o.h>h+.8||o.h<h-.4)continue}else if(o.h<h+.35)continue}else if(u.water)continue;let y=r.range(.75,1.3),_=ly[u.t];if(_&&o.dist<c+Math.max(u.near,2.2+_*y))continue;let T={x:g,y:o.h-.05,z:v,ry:r.range(0,Math.PI*2),s:y};f.push(T),m=T,x.r>0&&o.dist<45&&s.addCollider(g,v,x.r*y,"hard")}s.addInstanced(u.t,u,f)}}function df(s,t,e,n,i,r,a){let o={},l=[],c=[15214126,2776496,16765466,2271829,16742973,16777215,10107608,1118481];for(let h of i){let u=-Math.sign(h.dir)||1,d=Math.max(2,h.i-8),f=Math.min(t.n-3,h.i+8);a.add(r(t,d,f,u,(m,x)=>e.heightAt(m,x)));for(let m=0;m<14;m++){let x=n.int(d,f),p=t.hd[x],g=t.halfW+6.2+n.range(0,4),v=t.px[x]+Math.cos(p)*g*u,y=t.pz[x]-Math.sin(p)*g*u;e.sample(v,y,o),!(o.dist<t.halfW+5.5)&&(l.push({x:v,y:o.h,z:y,ry:p+Math.PI+(u>0?-1:1)*1.2+n.range(-.5,.5),s:n.range(.92,1.08),color:n.pick(c)}),s.addCollider(v,y,.35,"hard"))}}s.addInstanced("spectator",null,l)}function cy(s=5,t=.55,e=.07){let n=[],i=[];for(let o=0;o<s;o++){let l=o/s*Math.PI*2+o*.7,c=.08+o%3*.05,h=Math.cos(l)*c,u=Math.sin(l)*c,d=.12+o%2*.1,f=h+Math.cos(l)*d,m=u+Math.sin(l)*d,x=-Math.sin(l)*e,p=Math.cos(l)*e,g=t*(.7+o%3*.2);n.push(h-x,0,u-p,h+x,0,u+p,f,g,m,h+x,0,u+p,h-x,0,u-p,f,g,m),i.push(.62,.62,.62,.62,.62,.62,1.12,1.12,1.12,.62,.62,.62,.62,.62,.62,1.12,1.12,1.12)}let r=new jt;r.setAttribute("position",new $t(n,3)),r.setAttribute("color",new $t(i,3)),r.computeVertexNormals();let a=r.attributes.normal;for(let o=0;o<a.count;o++)a.setXYZ(o,0,1,0);return r}function ff(s,t,e,n,i,r){if(!r||e.id==="sweden")return null;let a=e.id==="kenya",o=cy(a?7:8,a?.9:.42,a?.045:.06),l=new Ye({vertexColors:!0});l.onBeforeCompile=A=>{A.uniforms.time={value:0},A.vertexShader=`uniform float time;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 wp = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
      float sway = sin(time * 1.7 + wp.x * 0.35 + wp.z * 0.21) * 0.6 + sin(time * 3.1 + wp.z * 0.5) * 0.25;
      transformed.x += sway * 0.12 * position.y; transformed.z += sway * 0.08 * position.y;`),l.userData.shader=A};let c=new wi(o,l,r),h=e.palette,u=h.grass.clone().lerp(h.grass2,.5),d=h.dry,f=new re,m=new un,x=new qe,p=new P,g=new P,v=new ct,y={},_=s.halfW,T=n.waterLevel,M=0;for(let A=0;A<r*3&&M<r;A++){let R=i.int(0,s.n-1),b=i.sign(),w=_+1.3+Math.pow(i.next(),1.7)*34,I=s.hd[R],L=s.px[R]+Math.cos(I)*w*b+i.range(-1,1),D=s.pz[R]-Math.sin(I)*w*b+i.range(-1,1);if(!t.inBounds(L,D)||(t.sample(L,D,y),y.dist<_+1)||T!=null&&y.h<T+.3||Math.hypot(y.gx,y.gz)>.9||n.bunker&&n.bunker(L,D,y.dist,_)>.3)continue;let W=i.range(.7,1.4);x.set(0,i.range(0,6.28),0),m.setFromEuler(x),f.compose(g.set(L,y.h-.03,D),m,p.set(W,W*i.range(.8,1.3),W)),c.setMatrixAt(M,f),v.copy(u).lerp(d,i.next()*(a?.8:.35)).multiplyScalar(i.range(.95,1.25)),c.setColorAt(M,v),M++}return c.count=M,c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.computeBoundingSphere(),c.frustumCulled=!1,c}var pf={};function hy(s){let t=document.createElement("canvas");t.width=60,t.height=40;let e=t.getContext("2d");if(s==="scotland")e.fillStyle="#005eb8",e.fillRect(0,0,60,40),e.strokeStyle="#fff",e.lineWidth=7,e.beginPath(),e.moveTo(0,0),e.lineTo(60,40),e.moveTo(60,0),e.lineTo(0,40),e.stroke();else if(s==="florida"){for(let n=0;n<13;n++)e.fillStyle=n%2?"#fff":"#b22234",e.fillRect(0,n*40/13,60,40/13+.5);e.fillStyle="#3c3b6e",e.fillRect(0,0,26,21.5),e.fillStyle="#fff";for(let n=0;n<4;n++)for(let i=0;i<5;i++)e.beginPath(),e.arc(3+i*5+n%2*2.5,3+n*5,.9,0,7),e.fill()}else if(s==="sweden")e.fillStyle="#006aa7",e.fillRect(0,0,60,40),e.fillStyle="#fecc00",e.fillRect(17,0,8,40),e.fillRect(0,16,60,8);else if(s==="kenya")e.fillStyle="#000",e.fillRect(0,0,60,13),e.fillStyle="#fff",e.fillRect(0,12,60,16),e.fillStyle="#bb0000",e.fillRect(0,14.5,60,11),e.fillStyle="#006600",e.fillRect(0,27,60,13),e.fillStyle="#bb0000",e.beginPath(),e.ellipse(30,20,6,13,0,0,7),e.fill(),e.fillStyle="#000",e.beginPath(),e.ellipse(30,20,2.5,9,0,0,7),e.fill(),e.fillStyle="#fff",e.fillRect(29.4,8,1.2,24);else if(s==="japan")e.fillStyle="#fff",e.fillRect(0,0,60,40),e.fillStyle="#bc002d",e.beginPath(),e.arc(30,20,12,0,7),e.fill();else if(s==="australia"){e.fillStyle="#012169",e.fillRect(0,0,60,40),e.strokeStyle="#fff",e.lineWidth=3,e.beginPath(),e.moveTo(0,0),e.lineTo(30,20),e.moveTo(30,0),e.lineTo(0,20),e.stroke(),e.strokeStyle="#c8102e",e.lineWidth=1.2,e.stroke(),e.fillStyle="#fff",e.fillRect(12.5,0,5,20),e.fillRect(0,7.5,30,5),e.fillStyle="#c8102e",e.fillRect(13.5,0,3,20),e.fillRect(0,8.5,30,3),e.fillStyle="#fff";for(let[n,i,r]of[[15,31,3.2],[46,8,1.8],[40,18,1.8],[52,16,1.8],[46,32,1.8]])e.beginPath(),e.arc(n,i,r,0,7),e.fill()}else if(s==="iceland"||s==="norway"){let n=s==="iceland"?"#02529c":"#ba0c2f",i=s==="iceland"?"#dc1e35":"#00205b";e.fillStyle=n,e.fillRect(0,0,60,40),e.fillStyle="#fff",e.fillRect(16,0,10,40),e.fillRect(0,15,60,10),e.fillStyle=i,e.fillRect(18.5,0,5,40),e.fillRect(0,17.5,60,5)}else s==="mexico"||s==="italy"||s==="ireland"?({mexico:["#006847","#fff","#ce1126"],italy:["#009246","#fff","#ce2b37"],ireland:["#169b62","#fff","#ff883e"]}[s].forEach((i,r)=>{e.fillStyle=i,e.fillRect(r*20,0,20,40)}),s==="mexico"&&(e.fillStyle="#8a5a2a",e.beginPath(),e.arc(30,20,5,0,7),e.fill())):s==="egypt"?(["#ce1126","#fff","#000"].forEach((n,i)=>{e.fillStyle=n,e.fillRect(0,i*13.34,60,13.4)}),e.fillStyle="#c09300",e.beginPath(),e.arc(30,20,4,0,7),e.fill()):s==="canada"?(e.fillStyle="#d52b1e",e.fillRect(0,0,60,40),e.fillStyle="#fff",e.fillRect(15,0,30,40),e.fillStyle="#d52b1e",e.beginPath(),e.moveTo(30,7),e.lineTo(33,13),e.lineTo(38,12),e.lineTo(36,20),e.lineTo(40,22),e.lineTo(33,26),e.lineTo(31,33),e.lineTo(29,33),e.lineTo(27,26),e.lineTo(20,22),e.lineTo(24,20),e.lineTo(22,12),e.lineTo(27,13),e.closePath(),e.fill()):s==="brazil"?(e.fillStyle="#009c3b",e.fillRect(0,0,60,40),e.fillStyle="#ffdf00",e.beginPath(),e.moveTo(30,4),e.lineTo(56,20),e.lineTo(30,36),e.lineTo(4,20),e.closePath(),e.fill(),e.fillStyle="#002776",e.beginPath(),e.arc(30,20,8.5,0,7),e.fill()):s==="switzerland"?(e.fillStyle="#ff0000",e.fillRect(0,0,60,40),e.fillStyle="#fff",e.fillRect(26,8,8,24),e.fillRect(18,16,24,8)):(e.fillStyle="#888",e.fillRect(0,0,60,40));return e.strokeStyle="rgba(0,0,0,.35)",e.lineWidth=2,e.strokeRect(0,0,60,40),t.toDataURL()}function Mh(s){return pf[s]||(pf[s]=hy(s))}function Mn(s,t="flagimg"){return`<img class="${t}" src="${Mh(s)}" alt="">`}var uy=["scotland","sweden","canada","ireland","iceland"],dy=["norway","ireland","florida"],fy=["scotland","ireland","australia","kenya","iceland"],py={japan:"petals",canada:"leaves",egypt:"sand",kenya:"dust",australia:"dust",iceland:"ash",italy:"pollen",brazil:"drips",florida:"pollen",mexico:"dust"},my=["sweden","japan","canada","brazil","norway","switzerland"];function mf(s,t){let e=s.track,n=e.halfW,i=s.world,r=s.weather,a=s.group,o=s.terrain,l={anim:[],patches:[],grids:[],crowds:[],lights:[]},c=[],h=(k,j,J,F,O,Q=0,Z=0,ht=0,pt=1,Ft=1,te=1)=>c.push(Nt(k,j,J,F,O,Q,Z,ht,pt,Ft,te)),u=(k,j)=>s._latPos(k,j),d=(k,j,J)=>new Gt(k,j,J),f=(k,j,J,F=8)=>new ye(k,j,J,F),m=s.biome.waterLevel,x=!!r.night;if(m!=null&&!s.biome.ice)for(let k=2;k<e.n-2;k+=2){if(s.biome.heightFn(e.px[k],e.pz[k])>m-.2)continue;let J=e.hd[k],F=e.py[k];for(let O of[-1,1]){let[Q,Z]=u(k,O*(n+.4));h(d(.12,.12,2.2),9071178,Q,F+.9,Z,0,J,0),h(d(.14,.9,.14),6967352,Q,F+.45,Z,0,J,0),s.props.addCollider(Q,Z,.3,"rail")}if(k%8===0){let[O,Q]=u(k,0);h(d(n*2,Math.max(.5,F-m+1),1.2),8025456,O,(F+m-1)/2-.2,Q,0,J,0)}}if(fy.includes(i.id))for(let k=0;k<3;k++){let j=Math.round(Se(e.startIdx+60,e.finishIdx-60,(k+t.range(.2,.8))/3)),[J,F]=u(j,0),O=e.hd[j],Q=e.py[j];for(let Z=-4;Z<=4;Z++)h(d(n*2,.05,.08),10132122,J+Math.sin(O)*Z*.18,Q+.05,F+Math.cos(O)*Z*.18,0,O+Math.PI/2,0);for(let Z of[-1,1]){let[ht,pt]=u(j,Z*(n+.6));h(d(.2,1.1,.2),15262940,ht,Q+.55,pt)}l.grids.push(j)}if(s.def.surface==="tarmac")for(let k of s.corners){if(k.grade>2)continue;let j=Math.sign(k.dir);for(let J=Math.max(1,k.start);J<=Math.min(e.n-2,k.end);J++){let[F,O]=u(J,j*(n+.25));h(d(.5,.08,2.05),J%2?14165534:16053492,F,e.py[J]+.04,O,0,e.hd[J],0)}}let p={},g=(k,j,J,F="#ffd21a")=>{let O={x:e.px[k],y:e.py[k],z:e.pz[k],h:e.hd[k]},Q=p[J]||(p[J]=ji(J,{w:256,h:128,bg:F,fg:"#111"})),Z=new se,ht=new ut(new He(1.5,.75),new he({map:Q,side:De}));ht.position.y=1.5,Z.add(ht);let[pt,Ft]=u(k,j*(n+2));Z.position.set(pt,o.heightAt(pt,Ft),Ft),Z.rotation.y=O.h+Math.PI,a.add(Z),h(f(.05,.05,1.2,5),4473924,pt,o.heightAt(pt,Ft)+.6,Ft)};for(let k of e.crests)k.big&&k.i>e.startIdx&&k.i<e.finishIdx&&g(Math.max(2,k.i-40),1,"JUMP!");for(let k of s.corners){if(k.grade>1||k.i<e.startIdx||k.i>e.finishIdx)continue;let j=-Math.sign(k.dir);for(let J=k.apex-6;J<=k.apex+6;J+=2){let[F,O]=u(J,j*(n+1.6)),Q=o.heightAt(F,O);h(d(.55,.5,1.1),14205040,F,Q+.25,O,0,e.hd[J],0),s.props.addCollider(F,O,.5,"soft")}}for(let k of[500,200]){let j=e.finishIdx-Math.round(k/ue);j>e.startIdx&&g(j,-1,`${k} m`,"#ffffff")}let v=e.startIdx,y=e.hd[v],_=new he({map:new Ba().load(Mh(i.id)),side:De}),T=[];for(let[k,j]of[[-14,-1],[-10,-1],[-6,-1],[-14,1],[-10,1]]){let J=Math.max(1,v+k),[F,O]=u(J,j*(n+4.5)),Q=o.heightAt(F,O);if(j<0&&k>-7){h(d(3,2.2,3),16053492,F,Q+1.1,O,0,e.hd[J],0),h(new on(2.4,.9,4),i.accent?new ct(i.accent).getHex():13111342,F,Q+2.6,O,0,e.hd[J]+Math.PI/4,0);continue}h(f(.04,.04,4,5),14540253,F,Q+2,O);let Z=new ut(new He(1.2,.8),_);Z.position.set(F+.62,Q+3.55,O),T.push(Z),a.add(Z)}{let[k,j]=u(v+4,-(n+3.5)),J=o.heightAt(k,j);h(d(2,2.4,2),2776496,k,J+1.2,j,0,y,0),h(d(2.2,.15,2.2),16777215,k,J+2.5,j,0,y,0)}for(let k of[-24,-30]){let j=Math.max(1,v+k),[J,F]=u(j,n+6),O=o.heightAt(J,F);h(d(2,2.2,4.6),16053492,J,O+1.3,F,0,e.hd[j],0),h(d(1.9,1,1.4),2763306,J,O+1.9,F+0,0,e.hd[j],0);for(let Q of[-.8,.8])for(let Z of[-1.5,1.5])h(f(.35,.35,.3,10),1710618,J+Q,O+.35,F+Z,0,0,Math.PI/2)}{let k=Math.min(e.n-3,e.finishIdx+30),[j,J]=u(k,n+3.5),F=o.heightAt(j,J);h(d(2.4,2.3,2),13111342,j,F+1.15,J,0,e.hd[k],0),h(d(2.6,.15,2.2),16777215,j,F+2.35,J,0,e.hd[k],0)}let M=(k,j,J,F)=>{h(f(.2,.18,.9,6),F,k,j+1.05,J),h(new ln(.15,8,6),14725264,k,j+1.68,J),h(f(.08,.09,.62,5),3355443,k,j+.31,J)};for(let k of[...e.splits,e.finishIdx+4]){if(k>=e.n-2)continue;let[j,J]=u(k,-(n+2.6)),F=o.heightAt(j,J);M(j,F,J,16742938),h(f(.02,.02,1.4,4),2236962,j+.25,F+1.6,J);let O=new ut(new He(.6,.4),new he({color:k>e.finishIdx?16777215:16765466,side:De}));O.position.set(j+.55,F+2.1,J),T.push(O),a.add(O)}let A=[15214126,2776496,16765466,2271829,16742973,16777215,10107608],R=e.crests.filter(k=>k.big&&k.i>e.startIdx+20&&k.i<e.finishIdx-20).slice(0,3).map(k=>({i:k.i+8,side:t.sign()}));for(let k of s.corners)k.grade<=2&&k.i>e.startIdx+20&&k.i<e.finishIdx-20&&t.chance(.3)&&R.length<7&&R.push({i:k.apex,side:-Math.sign(k.dir)||1});for(let k of R){for(let O=0;O<10;O++){let Q=k.i+t.int(-10,10);if(Q<2||Q>e.n-3)continue;let[Z,ht]=u(Q,k.side*(n+7+t.range(0,4)));o.sample(Z,ht,s._t),!(s._t.dist<n+6)&&(M(Z,s._t.h,ht,t.pick(A)),s.props.addCollider(Z,ht,.35,"hard"))}let[j,J]=u(k.i+14,k.side*(n+13));if(o.sample(j,J,s._t),s._t.dist>n+10){let O=t.pick([13111342,2776496,15263976,2763306,3781962]);h(d(1.8,.9,4.2),O,j,s._t.h+.75,J,0,e.hd[k.i]+.3,0),h(d(1.6,.7,2.2),O,j,s._t.h+1.5,J,0,e.hd[k.i]+.3,0)}let F=[];for(let O=k.i-10;O<=k.i+10;O+=2){if(O<1||O>e.n-2)continue;let[Q,Z]=u(O,k.side*(n+5.6));F.push([Q,o.heightAt(Q,Z)+1.3,Z])}if(F.forEach((O,Q)=>{Q%1===0&&h(new on(.12,.25,3),A[Q%A.length],O[0],O[1]-.1,O[2],Math.PI,0,0)}),x){let[O,Q]=u(k.i,k.side*(n+6)),Z=o.heightAt(O,Q);h(f(.3,.3,.9,10),4868682,O,Z+.45,Q);let ht=new ai(16751168,6,18,1.5);ht.position.set(O,Z+1.4,Q),a.add(ht),l.lights.push({L:ht,x:O,y:Z+1,z:Q})}l.crowds.push(k.i)}let b=[];if(uy.includes(i.id))for(let k=0;k<4;k++){let j=t.int(e.startIdx,e.finishIdx),[J,F]=u(j,t.sign()*t.range(80,160));if(!o.inBounds(J,F)||(o.sample(J,F,s._t),s._t.dist<50||m!=null&&s._t.h<m+1))continue;let O=s._t.h;h(f(.6,1.1,40,10),15658734,J,O+20,F),h(d(1.4,1.4,3),15658734,J,O+40,F);let Q=new se;Q.position.set(J,O+40,F+1.6);for(let Z=0;Z<3;Z++){let ht=new ut(new Gt(.6,16,.2),s.props.mat);ht.position.y=8;let pt=new se;pt.rotation.z=Z*Math.PI*2/3,pt.add(ht),Q.add(pt)}Q.rotation.y=t.range(0,6.28),a.add(Q),b.push({o:Q,sp:t.range(.6,1.1)})}if(dy.includes(i.id)&&m!==null&&m!==void 0)for(let k=0;k<60;k++){let j=t.int(e.startIdx,e.finishIdx),[J,F]=u(j,t.sign()*t.range(60,140));if(!o.inBounds(J,F)||(o.sample(J,F,s._t),s._t.dist<40||s._t.h<m+.5||s._t.h>m+4))continue;let O=s._t.h;for(let Z=0;Z<5;Z++)h(f(1.5-Z*.12,1.6-Z*.12,3,12),Z%2?13111342:16777215,J,O+1.5+Z*3,F);h(f(1.1,1.1,1.6,12),3355443,J,O+16,F),h(new on(1.4,1.4,12),13111342,J,O+17.5,F);let Q=new ai(16773824,x?30:4,60,1.2);Q.position.set(J,O+16,F),a.add(Q);break}if(my.includes(i.id)){let k=e.bounds,j=(k.minX+k.maxX)/2,J=(k.minZ+k.maxZ)/2,F=Math.max(k.maxX-k.minX,k.maxZ-k.minZ)/2+420,O=new ct(i.id==="brazil"?1980954:1846818).lerp(new ct(r.fog),.5),Q=[];for(let ht=0;ht<240;ht++){let pt=ht/240*Math.PI*2+t.range(-.01,.01),Ft=F+t.range(-30,30),te=t.range(14,26);Q.push(Nt(new on(te*.35,te,5),O.getHex(),j+Math.sin(pt)*Ft,te/2-6,J+Math.cos(pt)*Ft))}let Z=new ut(Ut(Q),new he({vertexColors:!0,fog:!1}));a.add(Z)}let w=new se;{let k=s.props.mat,j=[Nt(new ln(1.2,10,8),2776496,0,0,0,0,0,0,1,.8,1.6),Nt(d(.3,.3,4),2776496,0,.2,-2.8),Nt(d(.1,1,.6),16777215,0,.6,-4.6),Nt(d(.1,.1,2.4),3355443,.8,-1.1,0),Nt(d(.1,.1,2.4),3355443,-.8,-1.1,0)];w.add(new ut(Ut(j),k));let J=new ut(d(9,.05,.3),new he({color:2236962,transparent:!0,opacity:.6}));J.position.y=1.1,w.add(J),w.userData.rotor=J,a.add(w)}let I=new wi(new on(.25,.9,3),new he({color:x?1118481:2763306}),24);I.frustumCulled=!1,!x&&!r.precip&&a.add(I);let L={cx:e.px[Math.round(e.n/2)],cz:e.pz[Math.round(e.n/2)],y:Math.max(e.py[Math.round(e.n/2)])+35,ph:Array.from({length:24},()=>[t.range(0,6.28),t.range(20,60),t.range(-6,6)])},D=py[i.id]||(x?"fireflies":null),W=["sweden","norway","iceland","canada","switzerland"].includes(i.id)&&(r.name==="Snowfall"||r.name==="Arctic Sun"||r.name==="Night"||i.id==="sweden"),tt=s.surface.loose>.5,Y={puddle:new Te({color:3815988,roughness:.05,metalness:.3,transparent:!0,opacity:.75,envMapIntensity:1.4}),ice:new Te({color:13625078,roughness:.08,transparent:!0,opacity:.7,envMapIntensity:1.2}),mud:new Te({color:4861984,roughness:.4,transparent:!0,opacity:.9})},st=[];if((r.precip==="rain"||r.wet||s.weatherB?.precip==="rain")&&tt&&st.push("puddle"),W&&st.push("ice"),(["brazil","ireland"].includes(i.id)||r.precip==="rain"&&s.def.surface==="dirt")&&st.push("mud"),st.length){let k=Math.round(e.length/140);for(let j=0;j<k;j++){let J=t.int(e.startIdx+20,e.finishIdx-10),F=t.range(-n*.6,n*.6),O=t.range(1.2,2.6),Q=t.pick(st),[Z,ht]=u(J,F),pt=new ut(new ri(O,16),Y[Q]);pt.rotation.x=-Math.PI/2,pt.position.set(Z,e.py[J]+.045,ht),pt.scale.set(1,1.6,1),pt.rotation.z=e.hd[J],pt.renderOrder=1,pt.material.polygonOffset=!0,pt.material.polygonOffsetFactor=-5,a.add(pt),l.patches.push({i:J,x:Z,z:ht,r:O*1.3,type:Q})}l.patches.sort((j,J)=>j.i-J.i)}if(c.length){let k=new ut(Ut(c),s.props.mat);k.castShadow=!0,a.add(k)}let V=null;if(D){let j=new Float32Array(780),J=Array.from({length:260},()=>[Math.random()*60-30,Math.random()*14,Math.random()*60-30,Math.random()*6.28]),F={petals:16758480,leaves:14184490,sand:14731408,dust:13144160,ash:5592405,pollen:16773280,drips:11061472,fireflies:14221152}[D],O=new jt;O.setAttribute("position",new Kt(j,3)),V=new Mi(O,new Xi({color:F,size:D==="fireflies"?.18:D==="sand"||D==="dust"?.12:.16,transparent:!0,opacity:D==="fireflies"?1:.85,depthWrite:!1,blending:D==="fireflies"?_i:xi})),V.frustumCulled=!1,a.add(V),V.userData={N:260,pos:j,seed:J,amb:D}}let at=r.lightning||s.weatherB?.lightning?new Oa(14543103,0):null;at&&a.add(at);let ft=()=>(r.lightning?1-s.blend:0)+(s.weatherB?.lightning?s.blend:0)>.5;return l.update=(k,j,J,F)=>{for(let zt of b)zt.o.children.forEach(()=>{}),zt.o.rotation.z+=k*zt.sp;T.forEach((zt,ae)=>{zt.rotation.y=Math.sin(j*3+ae)*.35,zt.rotation.x=Math.sin(j*2.3+ae)*.08});let O=J.x+Math.sin(j*.13)*40,Q=J.z+Math.cos(j*.13)*40;w.position.x+=(O-w.position.x)*Math.min(1,k*.6),w.position.z+=(Q-w.position.z)*Math.min(1,k*.6),w.position.y=J.y+32+Math.sin(j*.5)*3,w.lookAt(J.x,w.position.y,J.z),w.userData.rotor.rotation.y+=k*30;let Z=new re,ht=new un,pt=new qe,Ft=new P(1,1,1),te=new P;if(L.ph.forEach(([zt,ae,N],ge)=>{let Ot=j*.25+zt;te.set(L.cx+Math.cos(Ot)*ae,L.y+N+Math.sin(j*3+ge)*.6,L.cz+Math.sin(Ot)*ae),pt.set(Math.PI/2,0,-Ot),ht.setFromEuler(pt),Ft.set(1+Math.sin(j*12+ge)*.5,1,1),Z.compose(te,ht,Ft),I.setMatrixAt(ge,Z)}),I.instanceMatrix.needsUpdate=!0,V){let{N:zt,pos:ae,seed:N,amb:ge}=V.userData;for(let Ot=0;Ot<zt;Ot++){let wt=N[Ot];ge==="sand"||ge==="dust"?(wt[0]+=k*6,wt[1]+=Math.sin(j+wt[3])*k*.3):ge==="fireflies"?(wt[0]+=Math.sin(j*.7+wt[3])*k*.8,wt[1]=.8+Math.sin(j+wt[3])*.8):(wt[1]-=k*(ge==="drips"?6:.9),wt[0]+=Math.sin(j+wt[3])*k*.7),wt[1]<0&&(wt[1]+=14),wt[0]>30&&(wt[0]-=60),ae[Ot*3]=J.x+wt[0],ae[Ot*3+1]=J.y+wt[1],ae[Ot*3+2]=J.z+wt[2]}V.geometry.attributes.position.needsUpdate=!0}for(let zt of l.lights)zt.L.intensity=5+Math.random()*2.5;at&&(l.lt=(l.lt??6)-k,l.lt<0&&ft()&&(l.lt=7+Math.random()*10,at.intensity=4,l.thunder=.4+Math.random()*1.6),at.intensity*=Math.exp(-k*9),l.thunder!==void 0&&(l.thunder-=k,l.thunder<0&&(F?.thunder(),l.thunder=void 0)))},l.patchAt=(k,j,J)=>{let F=l.patches;if(!F.length)return null;for(let O of F)if(!(Math.abs(O.i-k)>6)&&(O.x-j)**2+(O.z-J)**2<O.r*O.r)return O.type;return null},l}var gf=1/260;function gy(s){return s<21?1:s<34?2:s<52?3:s<80?4:s<125?5:6}function uo(s){let t=s.kap,e=s.n,n=[],i=0;for(;i<e;){if(Math.abs(t[i])<gf){i++;continue}let o=Math.sign(t[i]),l=i;for(;l<e&&Math.sign(t[l])===o&&Math.abs(t[l])>=gf*.6;)l++;n.push({start:i,end:l-1,dir:o}),i=l}let r=[];for(let o of n){let l=r[r.length-1];l&&l.dir===o.dir&&o.start-l.end<8?l.end=o.end:r.push({...o})}let a=[];for(let o of r){let l=0,c=o.start,h=0;for(let y=o.start;y<=o.end;y++){let _=Math.abs(t[y]);h+=t[y]*ue,_>l&&(l=_,c=y)}let u=1/l,d=Math.abs(h)*180/Math.PI;if(d<14&&u>60)continue;let f=gy(u),m=(o.end-o.start)*ue,x=Math.max(1,Math.floor((o.end-o.start)/3)),p=0,g=0;for(let y=o.start;y<o.start+x;y++)p+=Math.abs(t[y]);for(let y=o.end-x;y<=o.end;y++)g+=Math.abs(t[y]);let v=[];d>135&&u<28?v.push("hairpin"):m>55&&d>60&&v.push("long"),g>p*1.45&&f<6?v.push("tightens"):p>g*1.45&&f<6&&v.push("opens"),a.push({i:o.start,start:o.start,end:o.end,apex:c,dir:o.dir,R:u,angle:d,grade:f,mods:v})}return a}var xy={1:"one",2:"two",3:"three",4:"four",5:"five",6:"six"};function xf(s,t,e){let n=[];for(let i of t){if(i.i<s.startIdx-10||i.i>s.finishIdx)continue;let r=i.dir>0?"Left":"Right",a,o;i.mods.includes("hairpin")?(a=`${r} Hairpin`,o=`${r} hairpin`):(a=`${r} ${i.grade}`,o=`${r} ${xy[i.grade]}`,i.mods.includes("long")&&(a+=" long",o+=" long")),i.mods.includes("tightens")&&(a+=" tightens",o+=" tightens"),i.mods.includes("opens")&&(a+=" opens",o+=" opens"),i.grade<=3&&e&&e.chance(.25)&&(a+=" don't cut",o+=", don't cut"),n.push({i:i.i,end:i.end,kind:"corner",dir:i.dir,grade:i.mods.includes("hairpin")?0:i.grade,text:a,say:o,caution:i.grade<=1||i.mods.includes("hairpin")})}for(let i of s.crests){if(i.i<s.startIdx||i.i>s.finishIdx)continue;let r=i.big&&i.H>2.2,a=i.big?r?"Big Jump!":"Jump":"Over crest";n.push({i:i.i-10,end:i.i+6,kind:i.big?"jump":"crest",dir:0,grade:-1,text:a,say:i.big?r?"Big jump! Flat out":"Jump":"Over crest",caution:r})}n.push({i:s.splits[0],end:s.splits[0],kind:"split",dir:0,grade:-1,text:"Split 1",say:"",silent:!0}),n.push({i:s.splits[1],end:s.splits[1],kind:"split",dir:0,grade:-1,text:"Split 2",say:"",silent:!0}),n.push({i:s.finishIdx,end:s.finishIdx,kind:"finish",dir:0,grade:-1,text:"Flying Finish",say:"Flat over the finish!"}),n.sort((i,r)=>i.i-r.i);for(let i=0;i<n.length-1;i++){let r=(n[i+1].i-n[i].end)*ue;n[i].gap=r,r<22?n[i].link="into":r<55?n[i].link="and":n[i].link=String(Math.min(400,Math.round(r/50)*50))}for(let i=1;i<n.length;i++){let r=n[i];r.kind==="corner"&&r.grade>=0&&r.grade<=2&&n[i-1].gap>140&&(r.caution=!0)}return n.filter(i=>!i.silent||i.kind==="split")}var ho=class{constructor(t,e={}){this.notes=t.filter(n=>n.kind!=="split"),this.next=0,this.voice=e,this.enabled=e.enabled!==!1,this.lead=e.lead||2.6,this.synth=typeof window<"u"?window.speechSynthesis:null,this._pickVoice(),this.visible=[]}_pickVoice(){if(!this.synth)return;let t=()=>{let e=this.synth.getVoices(),n=this.voice.lang||"en-GB";this.v=e.find(i=>i.lang===n)||e.find(i=>i.lang&&i.lang.startsWith("en"))||e[0]||null};t(),!this.v&&this.synth.onvoiceschanged!==void 0&&(this.synth.onvoiceschanged=t)}reset(t=0){for(this.next=0;this.next<this.notes.length&&this.notes[this.next].i<t;)this.next++;this.synth&&this.synth.cancel()}speak(t){if(!(!this.enabled||!this.synth||!t))try{let e=new SpeechSynthesisUtterance(t);this.v&&(e.voice=this.v),e.rate=this.voice.rate||1.18,e.pitch=this.voice.pitch||1,e.volume=this.voice.volume??1,this.synth.speak(e)}catch{}}update(t,e){let n=kt(e*this.lead,55,170)/ue,i=[];for(;this.next<this.notes.length&&this.notes[this.next].i-t<n;){let a=this.notes[this.next];if(i.push(a),this.next++,!(a.link==="into"||a.link==="and")||i.length>=3)break}if(i.length){let a=i.map((o,l)=>{let c=(o.caution&&o.kind==="corner"?"Caution! ":"")+o.say;return l<i.length-1?c+=` ${o.link}`:o.link&&/^\d+$/.test(o.link)&&Number(o.link)>=100&&(c+=`, ${o.link}`),c}).join(" ");this.speak(a)}let r=[];for(let a=Math.max(0,this.next-5);a<Math.min(this.notes.length,this.next+2)&&r.length<3;a++){let o=this.notes[a];o.end>=t-2&&r.push(o)}return this.visible=r,i}};function vf(s,t,e){let n=Object.assign({},t.track,{seed:s.seed,length:s.length,heightFn:e.heightFn,waterLevel:e.waterLevel});return s.surface==="fairway"&&(n.width=Math.max(n.width,7)),s.expert&&(n.hairpinChance=Math.min(.25,n.hairpinChance*1.8+.02),n.minR*=.9,n.chainChance=Math.min(.6,(n.chainChance||.3)+.15),n.straightMax*=.8,n.width=Math.max(5.5,n.width-.5),n.crestRate=(n.crestRate||.08)*1.3),n}var Sh=new Map;function Ir(s){if(Sh.has(s.id))return Sh.get(s.id);let t=nn[s.world],e=new wr(s.seed^1540483477),n=new Er(vf(s,t,yh(t,e)));return Sh.set(s.id,n),n}var fo=class{constructor(t,e={}){this.def=t,this.world=nn[t.world],this.weather=_n[t.weather]||_n.clear,this.weatherB=t.weather2?_n[t.weather2]:null,this.grip=this.weather.grip,this.blend=0;let n=Math.max(this.weather.wind||0,this.weatherB?.wind||0),i=t.seed%628/100;this.wind={x:Math.sin(i),z:Math.cos(i),a:this.weather.wind||0,b:this.weatherB?.wind||0,max:n,gust:0},this.surface=Ve[t.surface],this.offroad=Ve[this.world.offroad],this.quality=e.quality??1,this.renderer=e.renderer||null;let r=this.world;this.noise=new wr(t.seed^1540483477),this.biome=yh(r,this.noise),this.track=new Er(vf(t,r,this.biome)),this.terrain=new io(this.track,this.biome,this.noise),this.corners=uo(this.track),this.group=new se,this.props=new co,this._q={},this._t={},this._build()}_build(){let t=this.world,e=this.weather,n=this.track,i=this.group,r=new Ge(this.def.seed^2654435769);this.sky=_h(e,this.def.weather),i.add(this.sky),this.fog=new Ps(e.fog,e.near,e.far),this.hemi=new Ns(e.hemiSky,e.hemiGnd,e.hemiI),i.add(this.hemi),this.sun=new Ji(e.sun,e.sunI);let a=r.range(0,Math.PI*2),o=Ed.degToRad(e.elev);this.sunDir=new P(Math.cos(o)*Math.sin(a),Math.sin(o),Math.cos(o)*Math.cos(a)),this.sky.material.uniforms.sunDir.value.copy(this.sunDir),this._envMap(e),this.sun.castShadow=!0;let l=this.quality>=2?4096:this.quality>=1?2048:1024;this.sun.shadow.mapSize.set(l,l);let c=this.sun.shadow.camera;if(c.left=-45,c.right=45,c.top=45,c.bottom=-45,c.near=1,c.far=260,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,i.add(this.sun),i.add(this.sun.target),this.detail=$d(this.def.seed&255),i.add(this.terrain.buildMeshes(this.detail)),this.roadMesh=Jd(n,this.def.surface,this.def.seed&1023,e.precip==="rain"||!!e.wet||this.weatherB?.precip==="rain"),i.add(this.roadMesh),this._roadRough=this.roadMesh.material.roughness,this.biome.waterLevel!==null&&this.biome.waterLevel!==void 0){let p=n.bounds,g=(p.minX+p.maxX)/2,v=(p.minZ+p.maxZ)/2,y=Math.max(p.maxX-p.minX,p.maxZ-p.minZ)+700,_=Yd(this.def.seed&63);_.repeat.set(y/18,y/18),this.waterMat=this.biome.ice?new Te({color:14084340,roughness:.12,metalness:.05,normalMap:_,normalScale:new gt(.08,.08),envMapIntensity:1}):new Te({color:t.id==="florida"?2781050:2968154,roughness:.06,metalness:.15,transparent:!0,opacity:.86,normalMap:_,normalScale:new gt(.35,.35),envMapIntensity:1.3});let T=new ut(new He(y,y),this.waterMat);this.biome.ice&&(T.receiveShadow=!0),T.rotation.x=-Math.PI/2,T.position.set(g,this.biome.waterLevel,v),i.add(T),this.water=T}i.add(this._farHills(r)),this._landmark(r),i.add(Rr(n,n.startIdx,"START",{bg:"#1c8a3a"})),i.add(Rr(n,Math.max(2,n.startIdx-12),t.rally.toUpperCase(),{bg:t.accent||"#c8102e"})),i.add(gh(n,n.startIdx,!1)),n.splits.forEach((p,g)=>i.add(Rr(n,p,`SPLIT ${g+1}`,{bg:"#2a5db0"}))),i.add(Rr(n,n.finishIdx,"FLYING FINISH",{bg:"#c8102e"})),i.add(gh(n,n.finishIdx,!0)),i.add(xh(n,Math.min(n.n-3,n.finishIdx+30),1,"STOP",{bg:"#c8102e",fg:"#fff"}));for(let p=1;p*1e3<n.length-200;p++)i.add(xh(n,n.startIdx+p*500,-1,`${p} KM`,{bg:"#ffd21a",fg:"#111"}));for(let p of this.corners)if(p.grade<=2&&p.i>n.startIdx&&p.i<n.finishIdx){let g=-Math.sign(p.dir);i.add(Kd(n,p.apex,g,p.dir)),this.props.addCollider(...this._latPos(p.apex,g*(n.halfW+2.2)),.25,"hard")}let h=this.quality>=1?1:.55;uf(this.props,t,n,this.terrain,this.biome,r,h);let u=new Set(t.props.filter(p=>p.special).map(p=>p.t));u.has("wall")&&this._walls(r),u.has("snowbank")&&this._snowbanks(r),u.has("guardrail")&&this._guardrails(r),u.has("torii")&&this._torii(r),t.realism&&this._realism(t.realism,r),this.extras=mf(this,r);let d=this.corners.filter(p=>p.grade<=3&&p.i>n.startIdx+20&&p.i<n.finishIdx-20),f=[];for(let p of d)r.chance(.35)&&f.length<5&&f.push(p);df(this.props,n,this.terrain,r,f,jd,i),i.add(this.props.group);let m=this.quality>=2?15e3:this.quality>=1?6e3:0;this.grass=ff(n,this.terrain,t,this.biome,r,Math.round(m*Math.min(1.6,n.n*ue/2400))),this.grass&&i.add(this.grass),e.precip&&(this.precip=new Cr(e.precip,e.rate,e.wind||0),i.add(this.precip.points));let x=this.weatherB;if(x&&x.precip&&(this.precipB=new Cr(x.precip,x.rate,x.wind||0),this.precipB.setIntensity(0),i.add(this.precipB.points)),x){this._wA=this._wSnap(e),this._wB=this._wSnap(x);let p=this.track;this.changeIdx=p.startIdx+Math.round((p.finishIdx-p.startIdx)*(this.def.changeAt||.5))}}_landmark(t){let e=this.world,n=this.track,i=n.bounds,r=this.group,a=(i.minX+i.maxX)/2,o=(i.minZ+i.maxZ)/2,l=Math.max(i.maxX-i.minX,i.maxZ-i.minZ)/2+750,c=new ct(this.weather.fog),h=(g,v=.45)=>new he({color:new ct(g).lerp(c,v),fog:!1}),u=t.range(0,Math.PI*2),d=a+Math.sin(u)*l,f=o+Math.cos(u)*l,x={fuji:{H:420,Rb:620,topR:40,col:4872814,cap:.3},kilimanjaro:{H:330,Rb:900,topR:160,col:6971472,cap:.3},volcano:{H:380,Rb:720,topR:70,col:3420210,cap:.12,smoke:!0},uluru:{H:120,Rb:560,topR:430,col:11554858,cap:0},peak:{H:560,Rb:640,topR:8,col:5660780,cap:.42},matterhorn:{H:700,Rb:420,topR:4,col:5790820,cap:.4,seg:5},sugarloaf:{H:400,Rb:280,topR:110,col:6974048,cap:0}}[e.landmark];if(x||e.landmark==="pyramids"){let g=new se;if(x){let v=x.seg||40,y=new ut(new ye(x.topR,x.Rb,x.H,v,1,!0),h(x.col));if(y.position.y=x.H/2-60,g.add(y),x.cap>0){let T=x.H*x.cap,M=x.topR+(x.Rb-x.topR)*x.cap,A=new ut(new ye(x.topR,M,T,v,1,!0),h(15922682,.3));A.position.y=x.H-60-T/2+1,g.add(A)}let _=new ut(new ri(Math.max(x.topR,1),v),h(x.cap>.2?15922682:x.col,.35));if(_.rotation.x=-Math.PI/2,_.position.y=x.H-59,g.add(_),x.smoke)for(let T=0;T<6;T++){let M=new ut(new ln(60+T*22,12,8),new he({color:new ct(9078402).lerp(c,.4),fog:!1,transparent:!0,opacity:.55-T*.07}));M.position.set(T*30,x.H-20+T*70,T*12),g.add(M)}}else for(let[v,y,_]of[[0,0,300],[420,160,250],[760,260,150]]){let T=new ut(new on(_*1.05,_,4),h(13150320,.35));T.position.set(v,_/2-20,y),T.rotation.y=Math.PI/4,g.add(T)}g.position.set(d,0,f),g.renderOrder=-4,r.add(g);return}let p={};for(let g=0;g<40;g++){let v=t.int(n.startIdx+80,n.finishIdx-80),y=t.sign(),_=y*t.range(70,150),T=n.px[v]+Math.cos(n.hd[v])*_,M=n.pz[v]-Math.sin(n.hd[v])*_;if(!this.terrain.inBounds(T,M)||(this.terrain.sample(T,M,p),p.dist<40)||this.biome.waterLevel!==null&&p.h<this.biome.waterLevel+1)continue;let A=!0;for(let I=0;I<12&&A;I++){let L=I/12*Math.PI*2;for(let D of[15,32])if(this.terrain.sample(T+Math.cos(L)*D,M+Math.sin(L)*D,p),p.dist<14){A=!1;break}}if(!A)continue;this.terrain.sample(T,M,p);let R=new se;R.position.set(T,p.h-.3,M),R.rotation.y=t.range(0,6.28);let b=[];if(e.landmark==="castle"){for(let[D,W]of[[-9,-9],[9,-9],[-9,9],[9,9]])b.push(Nt(new ye(2.6,3,14,10),9078654,D,7,W)),b.push(Nt(new ye(3,3,1.2,10),7302244,D,14.4,W));for(let[D,W,tt]of[[0,-9,0],[0,9,0],[-9,0,Math.PI/2],[9,0,Math.PI/2]])b.push(Nt(new Gt(16,9,1.6),9078654,D,4.5,W,0,tt,0));for(let D=-6;D<=6;D+=2)b.push(Nt(new Gt(1,1.2,1.7),7302244,D,9.6,-9));b.push(Nt(new Gt(7,20,7),9078654,0,10,0)),b.push(Nt(new Gt(3,5,.3),2762272,0,2.5,-9.9))}else if(e.landmark==="watertower"){for(let[I,L]of[[-3,-3],[3,-3],[-3,3],[3,3]])b.push(Nt(new ye(.3,.4,22,6),14211280,I,11,L));b.push(Nt(new ln(6,16,12),8308963,0,25,0,0,0,0,1,.75,1)),b.push(Nt(new ye(6.05,6.05,1.4,16),16747100,0,25,0)),b.push(Nt(new on(1.2,2,8),14211280,0,30,0))}else if(e.landmark==="pyramid"){for(let L=0;L<6;L++)b.push(Nt(new Gt(34-L*5,3.2,34-L*5),L%2?10127984:9075298,0,1.6+L*3.2,0));b.push(Nt(new Gt(6,5,6),8022610,0,21.6,0)),b.push(Nt(new Gt(4,19,2),9075298,0,9.5,-16,.5,0,0))}else if(e.landmark==="tower"){b.push(Nt(new Gt(6,36,6),14207144,0,18,0)),b.push(Nt(new Gt(6.6,6,6.6),13153424,0,33,0));for(let[L,D]of[[0,3.31],[0,-3.31],[3.31,0],[-3.31,0]])b.push(Nt(new Gt(D?2:.1,3.4,D?.1:2),2761760,L,33,D));b.push(Nt(new on(4.8,5,4),10506282,0,38.5,0,0,Math.PI/4,0));for(let[L,D]of[[-16,6],[14,-8],[10,14]])b.push(Nt(new Gt(10,7,8),14733488,L,3.5,D)),b.push(Nt(new on(7.2,2.4,4),11032634,L,8.2,D,0,Math.PI/4,0,1,1,.8))}else if(e.landmark==="skijump"){b.push(Nt(new Gt(4,1,60),14213096,0,18,0,-.55,0,0)),b.push(Nt(new Gt(5,36,5),9054752,0,18,26)),b.push(Nt(new Gt(6,4,6),2763306,0,38,26));for(let L=0;L<6;L++)b.push(Nt(new Gt(.6,6+L*5,.6),5592405,2.4,3+L*2.5,-22+L*9))}let w=new ut(Ut(b),this.props.mat);w.castShadow=!0,R.add(w),r.add(R);return}}_envMap(t){let e=this.renderer;if(!e)return;let n=new si,i=_h(t,this.def.weather,50);i.material.uniforms.sunDir.value.copy(this.sunDir),n.add(i);let r=new ut(new ri(60,16),new he({color:this.world.palette.grass.clone().multiplyScalar(.55)}));r.rotation.x=-Math.PI/2,r.position.y=-2,n.add(r);let a=new Is(e);this.env=a.fromScene(n,.03,.1,200).texture,a.dispose(),i.geometry.dispose(),i.material.dispose(),r.geometry.dispose()}_realism(t,e){let n=this.track,i=n.halfW,r=this.group,a=this.terrain,o={},l=Math.max(2,n.startIdx-20),c=Math.min(n.n-3,n.finishIdx+25),h=(d,f,m)=>a.inBounds(d,f)?(a.sample(d,f,o),o.dist>=m):!1,u=this.biome.waterLevel;if(t.posts){let d=[],f=t.posts==="snow";for(let m=l;m<c;m+=20)for(let x of[-1,1]){let[p,g]=this._latPos(m,x*(i+1.45));if(!h(p,g,i+1.2))continue;let v=Math.min(a.heightAt(p,g),n.py[m]+.1)-.05,y=this.track.hd[m];f?(d.push(Nt(new ye(.035,.035,2.3,5),9062944,p,v+1.15,g)),d.push(Nt(new ye(.04,.04,.45,5),16734746,p,v+2.1,g))):(d.push(Nt(new Gt(.12,1,.12),15921902,p,v+.5,g,0,y,0)),d.push(Nt(new Gt(.125,.18,.125),1118481,p,v+.82,g,0,y,0)),d.push(Nt(new Gt(.13,.08,.13),x>0?16726554:16777215,p,v+.66,g,0,y,0)))}if(d.length){let m=new ut(Ut(d),this.props.mat);m.castShadow=!0,r.add(m)}if(this.weather.night&&d.length){let m=[];for(let x=l;x<c;x+=20)for(let p of[-1,1]){let[g,v]=this._latPos(x,p*(i+1.38));h(g,v,i+1.1)&&m.push(Nt(new Gt(.06,.12,.06),p>0?16726554:16777215,g,Math.min(a.heightAt(g,v),n.py[x]+.1)+(f?1.9:.66),v))}m.length&&r.add(new ut(Ut(m),new he({vertexColors:!0})))}}if(t.poles){let d=[],f=[],m=e.sign(),x=null,p=i+e.range(6.5,9);for(let g=l;g<c;g+=23){e.chance(.04)&&(m=-m,x=null);let[v,y]=this._latPos(g,m*p);if(!h(v,y,i+5)||u!=null&&o.h<u+.4){x=null;continue}let _=o.h,T=7.2,M=_+T;if(x){let w=(x[0]+v)/2,I=(x[2]+y)/2;(!h(w,I,i+3.5)||Math.hypot(x[0]-v,x[2]-y)>70)&&(x=null)}d.push(Nt(new ye(.11,.15,T,7),5916210,v,_+T/2,y)),d.push(Nt(new Gt(1.5,.1,.1),4864554,v,M-.4,y,0,n.hd[g]+Math.PI/2,0));let A=Math.cos(n.hd[g]+Math.PI/2)*.65,R=-Math.sin(n.hd[g]+Math.PI/2)*.65,b=[v,M-.3,y,A,R];if(x)for(let w of[-1,0,1]){let I=x[0]+x[3]*w,L=x[2]+x[4]*w,D=v+A*w,W=y+R*w,tt=Math.hypot(D-I,W-L)*.03;for(let Y=0;Y<6;Y++){let st=Y/6,V=(Y+1)/6,at=[I+(D-I)*st,x[1]+(b[1]-x[1])*st-tt*4*st*(1-st),L+(W-L)*st],ft=[I+(D-I)*V,x[1]+(b[1]-x[1])*V-tt*4*V*(1-V),L+(W-L)*V];f.push(...at,...ft)}}x=b,o.dist<16&&this.props.addCollider(v,y,.25,"hard")}if(d.length){let g=new ut(Ut(d),this.props.mat);g.castShadow=!0,r.add(g)}if(f.length){let g=new jt;g.setAttribute("position",new $t(f,3)),r.add(new Ls(g,new $i({color:2236962,transparent:!0,opacity:.7})))}}if(t.fence){let d=[],f=t.fence==="picket"?16053486:t.fence==="zigzag"?9071178:6967352;for(let m of[-1,1]){let x=l+e.int(0,60);for(;x<c-10;){if(!e.chance(.35)){x+=e.int(30,90);continue}let p=e.int(25,70),g=m*(i+e.range(5.5,9)),v=null;for(let y=x;y<Math.min(c,x+p);y+=2){let[_,T]=this._latPos(y,g);if(!h(_,T,i+4.5)||u!=null&&o.h<u+.3){v=null;continue}let M=o.h;if(t.fence==="zigzag"&&(d.push(Nt(new Gt(.08,.08,2.6),f,_,M+.6,T,.35,n.hd[y]+(y%4?.5:-.5),0)),d.push(Nt(new Gt(.08,.08,2.6),f,_,M+.95,T,.35,n.hd[y]+(y%4?.5:-.5),0))),(t.fence!=="zigzag"||y%4===0)&&d.push(Nt(new Gt(.1,t.fence==="picket"?.9:1.2,.1),f,_,M+(t.fence==="picket"?.45:.6),T)),v&&t.fence!=="zigzag"){let A=_-v[0],R=T-v[1],b=Math.hypot(A,R),w=Math.atan2(A,R);for(let I of t.fence==="picket"?[.35,.7]:[.55,.95])d.push(Nt(new Gt(t.fence==="wire"?.02:.06,t.fence==="wire"?.02:.08,b),t.fence==="wire"?8947848:f,(_+v[0])/2,(M+v[2])/2+I,(T+v[1])/2,0,w,0))}v=[_,T,M],o.dist<12&&this.props.addCollider(_,T,.3,"soft")}x+=p+e.int(20,80)}}if(d.length){let m=new ut(Ut(d),this.props.mat);m.castShadow=!0,r.add(m)}}if(t.outcrops){let d=[],f=this.world.palette.rock,m=Math.round(n.n*ue/1e3*14*t.outcrops);for(let x=0,p=0;x<m*6&&p<m;x++){let g=e.int(l,c),v=e.sign(),y=v*(i+e.range(12,90)),[_,T]=this._latPos(g,y);if(!h(_,T,i+10))continue;let M=Math.hypot(o.gx,o.gz);if(!t.kopje&&M<.45||t.kopje&&!e.chance(.3))continue;let A=e.int(2,5),R=o.h;for(let b=0;b<A;b++){let w=t.kopje?e.range(1.2,3.2):e.range(.9,2.6),I=e.range(-3,3),L=e.range(-3,3),D=e.range(.8,1.1),W=t.kopje?new ln(w,8,6):new Ds(w,0);d.push(Nt(W,new ct(f.r*D,f.g*D,f.b*D).getHex(),_+I,R+w*.35+(t.kopje?b*.6:0),T+L,e.range(0,3),e.range(0,3),0,1,t.kopje?.8:e.range(.6,1.1),1))}p++,o.dist<30&&this.props.addCollider(_,T,2.4,"hard")}if(d.length){let x=new ut(Ut(d),this.props.mat);x.castShadow=!0,x.receiveShadow=!0,r.add(x)}}}_wSnap(t){return{fog:new ct(t.fog),near:t.near,far:t.far,top:new ct(t.top),hor:new ct(t.hor),hs:new ct(t.hemiSky),hg:new ct(t.hemiGnd),hi:t.hemiI,sun:new ct(t.sun),si:t.sunI,grip:t.grip,cover:rf(t),dark:t.precip==="rain"?.45:0}}setBlend(t){if(!this.weatherB||Math.abs(t-this.blend)<.002)return;this.blend=t;let e=this._wA,n=this._wB,i=this.sky.material.uniforms;this.fog.color.copy(e.fog).lerp(n.fog,t),this.fog.near=Se(e.near,n.near,t),this.fog.far=Se(e.far,n.far,t),i.top.value.copy(e.top).lerp(n.top,t),i.hor.value.copy(e.hor).lerp(n.hor,t),i.cover.value=Se(e.cover,n.cover,t),i.dark.value=Se(e.dark,n.dark,t),this.hemi.color.copy(e.hs).lerp(n.hs,t),this.hemi.groundColor.copy(e.hg).lerp(n.hg,t),this.hemi.intensity=Se(e.hi,n.hi,t),this.sun.color.copy(e.sun).lerp(n.sun,t),this.sun.intensity=Se(e.si,n.si,t),this.grip=Se(e.grip,n.grip,t),this.precip&&this.precip.setIntensity(1-t),this.precipB&&this.precipB.setIntensity(t);let r=this.weather.precip==="rain"||this.weather.wet,a=this.weatherB.precip==="rain"||this.weatherB.wet;r!==a&&this.roadMesh.material.roughness!==void 0&&(this.roadMesh.material.roughness=Se(r?.28:this._roadRough,a?.28:this._roadRough,t))}_latPos(t,e){let n=this.track.hd[t];return[this.track.px[t]+Math.cos(n)*e,this.track.pz[t]-Math.sin(n)*e]}_farHills(t){let e=this.track.bounds,n=(e.minX+e.maxX)/2,i=(e.minZ+e.maxZ)/2,r=Math.max(e.maxX-e.minX,e.maxZ-e.minZ)/2+900,a=96,o=[],l=[],c=new ct(this.weather.fog),h=this.world.palette.far.clone().lerp(c,.55),u=Math.max(40,this.world.terrain.amp*3),d=null,f=[];for(let p=0;p<=a;p++)f.push(u*(.35+.65*(this.noise.noise(p*.18,9.1)*.5+.5))+u*.4*this.noise.noise(p*.6,3.3));for(let p=0;p<a;p++){let g=p/a*Math.PI*2,v=(p+1)/a*Math.PI*2,y=[n+Math.sin(g)*r,i+Math.cos(g)*r],_=[n+Math.sin(v)*r,i+Math.cos(v)*r],T=-40,M=f[p],A=f[p+1];o.push(y[0],T,y[1],_[0],T,_[1],y[0],M,y[1]),o.push(_[0],T,_[1],_[0],A,_[1],y[0],M,y[1]);for(let R=0;R<6;R++){let b=h.clone().multiplyScalar(R===2||R===4||R===5?1.05:.8);l.push(b.r,b.g,b.b)}}let m=new jt;m.setAttribute("position",new $t(o,3)),m.setAttribute("color",new $t(l,3));let x=new ut(m,new he({vertexColors:!0,fog:!1,side:De}));return x.renderOrder=-5,x}_alongSide(t,e,n,i,r){let a=this.track;for(let o=t;o<e;o+=i){let l=a.hd[o];r(a.px[o]+Math.cos(l)*n,a.py[o],a.pz[o]-Math.sin(l)*n,l,o)}}_walls(t){let e=this.track,n=[],i=e.halfW;for(let r of[-1,1]){let a=40;for(;a<e.n-40;)if(t.chance(.3)){let o=t.int(20,60),l=r*(i+t.range(3.2,4.5));this._alongSide(a,Math.min(e.n-2,a+o),l,2,(c,h,u,d)=>{let f=this.terrain.heightAt(c,u),m=.85+t.range(-.1,.12);n.push(Nt(new Gt(.7,m,4.3),t.chance(.5)?9078652:7763050,c,f+m/2-.05,u,0,d,0)),n.push(Nt(new Gt(.8,.14,4.3),6973535,c,f+m+.02,u,0,d,0)),this.props.addCollider(c,u,.55,"hard")}),a+=o+t.int(10,40)}else a+=t.int(20,60)}if(n.length){let r=new ut(Ut(n),this.props.mat);r.castShadow=!0,this.group.add(r)}}_snowbanks(t){let e=this.track,n=e.halfW,i=[[n+.8,-.05],[n+1.5,.75],[n+2.5,1.05],[n+3.7,.25]];for(let r of[-1,1]){let a=[],o=[],l=[],c=0,h=!1,u=-1;for(let m=0;m<e.n;m+=2){m>u&&t.chance(.015)&&(u=m+t.int(10,30));let x=m<=u,p=e.hd[m],g=Math.cos(p),v=-Math.sin(p),y=1+this.noise.noise(m*.05,r*7)*.35;if(x){h=!1;continue}for(let[_,T]of i){let M=_*r;a.push(e.px[m]+g*M,e.py[m]+T*y,e.pz[m]+v*M);let A=.92+T*.06;o.push(A,A+.02,A+.05)}if(h){let _=c-4;for(let T=0;T<3;T++){let M=_+T,A=_+T+1,R=c+T,b=c+T+1;r>0?l.push(M,R,A,A,R,b):l.push(M,A,R,A,b,R)}}if(c+=4,h=!0,m%4===0){let[_,T]=this._latPos(m,r*(n+1.7));this.props.addCollider(_,T,.7,"soft")}}let d=new jt;d.setAttribute("position",new $t(a,3)),d.setAttribute("color",new $t(o,3)),d.setIndex(l),d.computeVertexNormals();let f=new ut(d,new Ye({vertexColors:!0,side:De}));f.receiveShadow=!0,this.group.add(f)}}_guardrails(t){let e=this.track,n=e.halfW,i=[];for(let r of this.corners){if(r.grade>4)continue;let a=-Math.sign(r.dir),o=Math.max(1,r.start-6),l=Math.min(e.n-2,r.end+6),c=a*(n+1.3);this._alongSide(o,l,c,2,(h,u,d,f,m)=>{i.push(Nt(new Gt(.1,.32,4.45),11186872,h,u+.62,d,0,f,0)),m%4===0&&i.push(Nt(new Gt(.12,.75,.12),9080466,h+Math.cos(f)*a*.12,u+.37,d-Math.sin(f)*a*.12,0,f,0)),this.props.addCollider(h,d,.35,"rail")})}if(i.length){let r=new ut(Ut(i),this.props.mat);r.castShadow=!0,this.group.add(r)}}_torii(t){let e=this.track,n=e.halfW,i=[],r=4;for(let o=0;o<r;o++){let l=Math.round(Se(e.startIdx+60,e.finishIdx-60,(o+t.range(.1,.9))/r)),c=e.hd[l],h=e.py[l];for(let m of[-1,1]){let[x,p]=this._latPos(l,m*(n+1.6));i.push(Nt(new ye(.28,.32,5.4,8),14168094,x,h+2.7,p)),this.props.addCollider(x,p,.4,"hard")}let[u,d]=this._latPos(l,0),f=(n+1.6)*2;i.push(Nt(new Gt(f+2.4,.45,.6),1710618,u,h+5.6,d,0,c+Math.PI/2,0)),i.push(Nt(new Gt(f+1.6,.4,.5),14168094,u,h+5.2,d,0,c+Math.PI/2,0)),i.push(Nt(new Gt(f+.4,.3,.4),14168094,u,h+4.3,d,0,c+Math.PI/2,0))}let a=new ut(Ut(i),this.props.mat);a.castShadow=!0,this.group.add(a)}ground(t,e,n,i){let r=this.track,a=r.project(t,e,n,this._q),o=this.terrain.sample(t,e,this._t),l=r.halfW,c=Math.abs(a.lat),h=dn(l+.2,l+2.2,c);i.idx=a.idx,i.s=a.s,i.lat=a.lat,i.trackHd=a.hd,i.h=Se(a.y+.02,o.h,h);let u=Math.sin(a.hd)*a.grade,d=Math.cos(a.hd)*a.grade;i.gx=Se(u,o.gx,h),i.gz=Se(d,o.gz,h);let f=h<.5?this.surface:this.offroad;i.surface=f,i.onRoad=h<.5,i.mu=Se(this.surface.mu,this.offroad.mu,h)*this.grip,i.rr=Se(this.surface.rr,this.offroad.rr,h),i.rough=dn(l+3,l+12,c),i.dist=c;let m=this.biome.waterLevel;if(i.water=m!=null&&i.h<m-.15,i.water&&this.biome.ice?(i.water=!1,i.h=m,i.gx=i.gz=0,i.surface=Ve.ice,i.onRoad=!1,i.mu=Ve.ice.mu*this.grip,i.rr=Ve.ice.rr,i.rough=0):!i.onRoad&&this.biome.bunker&&this.biome.bunker(t,e,c,l)>.45&&(i.surface=Ve.bunker,i.mu=Ve.bunker.mu*this.grip,i.rr=Ve.bunker.rr),i.patch=null,i.onRoad){this.surface.loose>.5&&(i.mu*=1-.08*dn(l*.35,l,c));let x=this.extras&&this.extras.patchAt(a.idx,t,e);x&&(i.patch=x,x==="puddle"?(i.mu*=.78,i.rr+=.04):x==="ice"?i.mu*=.45:x==="mud"&&(i.mu*=.7,i.rr+=.08))}return i}collide(t,e){if(t.air&&t.y-t.gh>1.1)return;let n=t.p,i=Math.sin(t.yaw),r=Math.cos(t.yaw),a=Math.max(0,n.length/2-n.width/2),o=n.width/2+.05,l=this._cl||(this._cl=[]),c=this._vel||(this._vel={});for(let h of[a,-a]){let u=t.x+i*h,d=t.z+r*h;this.props.query(u,d,l);for(let f of l){let m=u-f.x,x=d-f.z,p=m*m+x*x,g=o+f.r;if(p>=g*g||p<1e-6)continue;if(f.kind==="soft"&&n.crusher){let w=Math.hypot(t.u,t.v);t.u*=.995,t.softHit=Math.max(t.softHit,w*.15);continue}let v=Math.sqrt(p),y=m/v,_=x/v,T=g-v;t.x+=y*T,t.z+=_*T,t.worldVel(c);let M=c.x*y+c.z*_;if(M>=0)continue;let A=f.kind==="soft"?.02:f.kind==="rail"?.2:.28;c.x-=(1+A)*M*y,c.z-=(1+A)*M*_;let R=f.kind==="soft"?.96:f.kind==="rail"?.975:.82+Math.min(.08,Math.max(0,(n.m-400)/4e3));c.x*=R,c.z*=R,t.setWorldVel(c.x,c.z);let b=-M;if(f.kind==="soft")t.softHit=Math.max(t.softHit,b);else{t.hitImpact=Math.max(t.hitImpact,f.kind==="rail"?b*.6:b);let w=y*r-_*i;t.r+=w*Math.sign(h)*b*.25}}}}update(t,e,n,i){this.precip&&this.precip.update(t,e.position.x,e.position.y,e.position.z),this.precipB&&this.precipB.update(t,e.position.x,e.position.y,e.position.z),this.weatherB&&i!==void 0&&this.setBlend(dn(this.changeIdx-60,this.changeIdx+60,i));let r=this.wind,a=Se(r.a,r.b,this.blend);this.windNow=a*(.55+.3*Math.sin((this.time||0)*.6)+.25*Math.sin((this.time||0)*1.7+1.3)),this.sky.position.copy(e.position),this.time=(this.time||0)+t,this.sky.material.uniforms.time.value=this.time,this.waterMat&&this.waterMat.normalMap&&this.waterMat.normalMap.offset.set(this.time*.012,this.time*.008),this.grass&&this.grass.material.userData.shader&&(this.grass.material.userData.shader.uniforms.time.value=this.time),this.sun.position.set(n.x+this.sunDir.x*120,n.y+this.sunDir.y*120,n.z+this.sunDir.z*120),this.sun.target.position.set(n.x,n.y,n.z),this.extras?.update(t,this.time,n,this.audio)}dispose(){this.env&&this.env.dispose(),this.group.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>{n.map&&n.map.dispose(),n.dispose()})})}};var Vn=9.81,po=class{constructor(t){this.p=t,this.g={},this.reset(0,0,0,0,-1)}reset(t,e,n,i,r){Object.assign(this,{x:t,y:e,z:n,yaw:i,u:0,v:0,r:0,vy:0,delta:0,ax:0,ay:0,air:!1,airTime:0,idx:r??-1,wheelspin:0,slide:0,wear:this.wear||0,gear:1,shiftCut:0,launch:0,lastThr:0,events:[],landImpact:0,hitImpact:0,softHit:0,offroad:!1,inWater:!1,rpm:0,spin:0}),this.gh=e,this.boost=this.boost??1}speed(){return Math.hypot(this.u,this.v)}step(t,e,n,i){let r=this.p,a=n.ground(this.x,this.z,this.idx,this.g);this.idx=a.idx,this.offroad=!a.onRoad;let o=Math.sin(this.yaw),l=Math.cos(this.yaw),c=Math.abs(this.u),h=kt(this.u/.4,-1,1),u=r.steerLock/(1+c*r.steerFalloff),d=i?i.steer*.08:0,f=kt(e.steer,-1,1)*-u+d,m=r.steerRate*(Math.abs(f)<Math.abs(this.delta)?1.6:1);this.delta+=kt(f-this.delta,-m*t,m*t);let x=e.throttle,p=e.brake;this._ebF=0;let g=0,v=i?1-i.engine*.45:1,y=r.vTop*v,_=!1;if(e.boost&&this.boost>.01&&x>.1&&!this.air&&(_=!0,y*=r.boostTop,this.boost=Math.max(0,this.boost-t/r.boostDur)),this.boosting=_,p>.05&&this.u<.6&&x<.05)g=-p*r.F0*.55*kt(1+this.u/r.vRev,0,1),p=0;else{let wt=Math.max(0,this.u)/y,At=r.electric?.55:.3,oe=wt<At?1:kt((1-wt)/(1-At),0,1)**(r.electric?.45:.55);if(g=x*r.F0*v*oe*(_?r.boostF:1),r.gears>1){let Pt=Math.min(r.gears,1+Math.floor(Math.max(0,this.u)/y*r.gears));Pt>this.gear&&x>.3&&(this.shiftCut=.11,this.events.push("shift")),this.gear=Pt,this.shiftCut>0&&(this.shiftCut-=t,g*=.35)}this.launch>0&&(this.launch-=t,g*=1.25),x>.8&&wt>.985&&!_&&(this._lim=(this._lim||0)-t,this._lim<=0&&(this._lim=.18,this.events.push("limiter"))),x<.05&&p<.05&&this.u>1.5&&(this._ebF=r.engBrake*r.m*kt(this.u/y,.2,1)*Math.min(1,a.mu*1.4),r.electric&&r.boostType==="regen"&&(this.boost=Math.min(1,this.boost+t*.04))),this.lastThr>.7&&x<.1&&this.rpm>.55&&r.backfire&&this.events.push("backfire"),this.lastThr=x,this.u<-.5&&x>0&&(p=Math.max(p,x))}let T=r.a+r.b,M=r.m*Vn*r.b/T-r.m*this.ax*r.h/T,A=r.m*Vn*r.a/T+r.m*this.ax*r.h/T;M=Math.max(M,.15*r.m*Vn),A=Math.max(A,.15*r.m*Vn);let R=i?1-i.tyres*.35:1,b=a.mu*r.grip*R*(1-this.wear*.12)*(r.surfGrip&&r.surfGrip[a.surface.name]||1);!this.air&&c>2&&(this.wear=Math.min(1,this.wear+t*(12e-5*c*(a.surface.loose?.6:1.3)+this.slide*.004+this.wheelspin*.003)/r.durability));let w=b*M,I=b*A;if(r.tc!==!1&&g>0){let wt=r.frontDrive>0?w/Math.max(r.frontDrive,.01):1/0,At=r.frontDrive<1?I/Math.max(1-r.frontDrive,.01):1/0;g=Math.min(g,Math.min(wt,At)*.92);let oe=Math.abs(Math.atan2(this.v-r.b*this.r,Math.max(c,2.5)));!e.handbrake&&oe>.22&&(g*=kt(1-(oe-.22)*2.2,.35,1))}let L=g*r.frontDrive,D=g*(1-r.frontDrive),W=p*r.brakeF;L-=W*r.bias*h,D-=W*(1-r.bias)*h;let tt=1,Y=1;e.handbrake&&(D=-h*I*.8,tt=r.handbrakeLat),this.wheelspin=0,Math.abs(L)>w&&(g*r.frontDrive&&Math.sign(L)===Math.sign(g)?this.wheelspin=Math.max(this.wheelspin,(Math.abs(L)-w)/w):Y=.55,L=Math.sign(L)*w),Math.abs(D)>I&&(g*(1-r.frontDrive)&&Math.sign(D)===Math.sign(g)?this.wheelspin=Math.max(this.wheelspin,(Math.abs(D)-I)/I):tt=Math.min(tt,.55),D=Math.sign(D)*I);let st=kt(this.u/1.2,-1,1),V=Math.max(c,2.5),at=Math.atan2(this.v+r.a*this.r,V)-this.delta*st,ft=Math.atan2(this.v-r.b*this.r,V)+(r.fourWS?this.delta*.45*st:0),k=Math.max(Math.sqrt(Math.max(0,w*w-L*L)),.35*w)*Y,j=Math.max(Math.sqrt(Math.max(0,I*I-D*D)),.3*I)*tt,J=-k*Math.sin(1.5*Math.atan(r.B*at)),F=-j*Math.sin(1.5*Math.atan(r.B*ft));this.slide=Math.max(Math.abs(ft),Math.abs(at)*.6)*kt(c/6,0,1);let O=a.gx*o+a.gz*l,Q=a.gx*l-a.gz*o,Z=-Vn*O/Math.sqrt(1+O*O),ht=-Vn*Q/Math.sqrt(1+Q*Q),pt=a.rough*(r.offroadBonus?.5:1),Ft=(a.rr*r.rrMult+pt*.04)*r.m*Vn*h,te=r.drag*this.u*c;if(this.air)this.u-=te/r.m*t,this.r*=1-.6*t,this.r+=-e.steer*.8*t;else{let wt=Math.cos(this.delta),At=Math.sin(this.delta),oe=L*wt-J*At+D-te-Ft-(this._ebF||0),Pt=L*At+J*wt+F,C=r.a*(J*wt+L*At)-r.b*F,S=oe/r.m+Z;if(this.u+=(S+this.v*this.r)*t,this.v+=(Pt/r.m+ht-this.u*this.r)*t,this.r+=C/r.Iz*t,r.pivot&&c<4){let rt=-e.steer*1.9*(1-c/4);this.r+=(rt-this.r)*Math.min(1,6*t)}i&&i.tyres>.45&&c>3&&(this.r+=(i.tyres-.45)*.25*t*Math.sign(i.steer||1));let H=kt(1-c/4,0,1);this.r*=1-(1.5*H+(e.handbrake?0:.12))*t;let nt=Math.hypot(this.u,this.v);if(!e.handbrake&&nt>3.5&&this.u>-1){let rt=Math.atan2(this.v,Math.max(.5,this.u));Math.abs(rt)>.55&&(this.r+=kt(rt-Math.sign(rt)*.55,-1.2,1.2)*3.2*t)}this.ax=tn(this.ax,oe/r.m,8,t),this.ay=tn(this.ay,Pt/r.m,8,t),r.boostType==="regen"?(p>.1||Z>.6&&x<.2)&&(this.boost=Math.min(1,this.boost+t*.12*(p+.4))):r.boostType==="mulch"?a.surface.grass&&c>3&&(this.boost=Math.min(1,this.boost+t*.22)):this.boost=Math.min(1,this.boost+t*.035),c<.08&&x<.05&&Math.abs(this.v)<.1&&(this.u*=.5,this.v*=.5,this.r*=.5)}this.r=kt(this.r,-4.5,4.5),this.u>y*1.25&&(this.u=y*1.25);let zt=this.u*o+this.v*l,ae=this.u*l-this.v*o;this.x+=zt*t,this.z+=ae*t,this.yaw+=this.r*t;let N=n.ground(this.x,this.z,this.idx,this.g);this.idx=N.idx;let ge=N.h;if(this.landImpact=0,this.air){if(this.airTime+=t,this.vy-=Vn*t,this.y+=this.vy*t,this.y<=ge){let wt=(ge-this.gh)/t;this.landImpact=Math.max(0,kt(wt,-20,20)-this.vy),this.y=ge,this.vy=kt(wt,-12,8),this.air=!1,this.lastAir=this.airTime,this.airTime=0}}else{let wt=this.y+(this.vy-Vn*t)*t;wt>ge+5e-4&&c>5?(this.air=!0,this.vy-=Vn*t,this.y=wt,this.airTime=t):(this.vy=kt((ge-this.y)/t,-15,10),this.y=ge)}this.gh=ge,this.inWater=N.water,this.inWater&&(this.u*=1-1.8*t,this.v*=1-2*t),this.hitImpact=0,this.softHit=0,n.collide(this,t),this.gq=N;let Ot=Math.abs(this.u)/Math.max(1,r.vTop);this.rpm=tn(this.rpm,kt(.18+(r.gears>1?Ot*r.gears%1*.8+.1:Ot*.9)+this.wheelspin*.3+(this.air?x*.4:0),0,1.1),14,t),this.spin+=this.u*t/r.wheelR}worldVel(t){let e=Math.sin(this.yaw),n=Math.cos(this.yaw);return t.x=this.u*e+this.v*n,t.z=this.u*n-this.v*e,t.y=this.vy,t}setWorldVel(t,e){let n=Math.sin(this.yaw),i=Math.cos(this.yaw);this.u=t*n+e*i,this.v=t*i-e*n}};var yf={stock:{name:"All-Rounder",grip:{}},gravel:{name:"Gravel Knobblies",grip:{Gravel:1.12,Dirt:1.12,"Red Dirt":1.12,Sand:1.08,Tarmac:.93,Snow:.95,Heather:1.05,Savanna:1.05}},tarmac:{name:"Tarmac Slicks",grip:{Tarmac:1.22,Fairway:1.02,Gravel:.86,Dirt:.86,"Red Dirt":.86,Sand:.8,Snow:.65,"Deep Snow":.6,Grass:.85,Lawn:.85}},snow:{name:"Snow Studs",grip:{Snow:1.38,"Deep Snow":1.3,Tarmac:.92,Gravel:1}},turf:{name:"Turf Tyres",grip:{Fairway:1.15,Grass:1.28,Lawn:1.28,Heather:1.22,Savanna:1.15,Undergrowth:1.15,Sand:1.05,Tarmac:.95}}};function Qi(s,t={},e=null){let n=t.mods||{},i=t.tune||{},r=e?.perk,a=m=>n[m]||0,o=s.mass*(1-.05*a("weight")),l=s.wheelbase,c=s.front??.45,h=i.gearing||0,u=s.top/3.6*(1+.06*a("engine")+.04*a("gearbox"))*(1+.08*h)*(r==="tune"?1.04:1),d=s.power*(1+.1*a("engine")+.06*a("gearbox"))*(1-.1*h)/(1-.05*a("weight")*.6),f=yf[n.tyreType||"stock"]||yf.stock;return{m:o,a:l*(1-c),b:l*c,h:s.cgH*(1-.05*(i.ride||0)),Iz:o*(s.length**2+s.width**2)/12*1.15,F0:o*d,vTop:u,vRev:6,drag:.35*s.width,brakeF:o*s.brake*(1+.12*a("brakes")),bias:i.bias??.62,steerLock:s.steer*(1+.15*(i.lock||0)),steerFalloff:s.cls==="mower"&&s.steer>.9?.05:.032,steerRate:2.8,grip:s.grip*(1+.035*a("tyres"))*(r==="grip"?1.03:1),surfGrip:f.grip,B:(s.cls==="kart"?10.5:s.cls==="monster"?7:s.cls==="scooter"?8:8.5)*(1+.12*(i.stiff||0)),frontDrive:s.drive==="AWD"?.45:s.drive==="FWD"?1:0,handbrakeLat:.55-.1*(i.handbrake||0),rrMult:s.offroad?.7:1,offroadBonus:!!s.offroad||a("suspension")>=2,boostType:s.boost,boostF:1.45+.08*a("boost"),boostTop:1.16,boostDur:3.2*(1+.25*a("boost"))*(r==="boost"?1.25:1),wheelR:s.wheelR,gears:s.gears||1,length:s.length,width:s.width,electric:s.engine==="electric",engBrake:s.engine==="electric"?1.1:.7,backfire:["kart","buggy","quad","utv","tuktuk","monster"].includes(s.engine),pivot:s.steer>.9&&s.cls==="mower",fourWS:!!s.fourWS,crusher:s.cls==="monster",rollK:s.cls==="tuktuk"?1.8:s.cls==="monster"?1.6:s.cls==="kart"?.4:1,durability:s.durability*(1+.2*a("armor"))*(r==="tough"?1.33:1),suspension:(1+.18*a("suspension"))*(1-.1*(i.ride||0))}}var mo=class{constructor(t,e,n,i={}){this.spec=t,this.setup=e||{},this.params=Qi(t,this.setup,i.crew),this.phys=new po(this.params),this.model=Qa(t,n),this.root=this.model.root,this.root.rotation.order="YXZ",this.body=this.model.body,this.dmg=Object.assign({engine:0,tyres:0,steer:0,susp:0,body:0},i.damage||{}),this.vis={pitch:0,roll:0,dp:0,dr:0,bounce:0,bv:0},this.lights=[],i.night&&this._addHeadlights(),this.events=[],this.dirt=0,this._dirtCol=new ct,this._paint=["body","accent","roof"].map(r=>({m:this.model.mats[r],base:this.model.mats[r].color.clone()}))}updateDirt(t,e){let n=this.phys;if(!e||n.air)return;let i=Math.min(1,Math.abs(n.u)/15),r=(e.loose??.4)*i*(n.offroad?.02:.008)+(n.inWater?.05:0);n.inWater&&e.name!=="Ice"&&(this.dirt=Math.max(0,this.dirt-t*.02)),this.dirt=Math.min(.55,this.dirt+r*t),this._dirtCol.setRGB(e.dust[0]*.75,e.dust[1]*.7,e.dust[2]*.65);let a=this.dirt+this.dmg.body*.25;for(let o of this._paint)o.m.color.copy(o.base).lerp(this._dirtCol,a)}_addHeadlights(){let t=this.spec.length,e=new za(16773848,60,90,.55,.45,1.2);e.position.set(0,1,t*.45),e.target.position.set(0,-1.5,t*.45+20),this.root.add(e),this.root.add(e.target),this.lights.push(e);let n=new ai(16773848,4,9,1.5);n.position.set(0,1.2,t*.5+1.5),this.root.add(n)}place(t,e,n,i,r){this.phys.reset(t,e,n,i,r),this.vis.pitch=this.vis.roll=this.vis.dp=this.vis.dr=this.vis.bounce=this.vis.bv=0,this.syncVisual(0)}applyDamage(t){let e=this.phys,n=this.params,i=this.dmg,r=n.durability;if(this.events.length=0,e.hitImpact>2.5){let o=(e.hitImpact-2.5)*.03/r;i.body=kt(i.body+o*1.4,0,1),i.steer=kt(i.steer+o*.6*(Math.random()<.5?-1:1),-1,1),e.hitImpact>7&&(i.engine=kt(i.engine+o*.6,0,1)),e.hitImpact>5&&(i.tyres=kt(i.tyres+o*.3,0,1)),this.events.push({type:"hit",v:e.hitImpact})}if(e.landImpact>5.5){let o=(e.landImpact-5.5)*.045/r/n.suspension;i.susp=kt(i.susp+o,0,1),i.tyres=kt(i.tyres+o*.3,0,1),this.events.push({type:"land",v:e.landImpact})}else e.landImpact>2&&this.events.push({type:"thud",v:e.landImpact});e.softHit>1&&this.events.push({type:"soft",v:e.softHit});let a=e.gq;a&&a.rough>.5&&Math.abs(e.u)>12&&i.tyres<.6&&Math.random()<t*.012*a.rough/r&&(i.tyres=Math.min(1,i.tyres+.5),this.events.push({type:"puncture"})),this.vis.bv-=e.landImpact*.06}syncVisual(t){let e=this.phys,n=this.vis,i=this.params;this.root.position.set(e.x,e.y,e.z);let r=Math.sin(e.yaw),a=Math.cos(e.yaw),o=e.gq||{gx:0,gz:0},l=0,c=0;if(e.air)l=n.pitch+(.25+(this._ctl?(this._ctl.brake-this._ctl.throttle)*.6:0))*t,c=n.roll;else{let x=o.gx*r+o.gz*a,p=o.gx*a-o.gz*r;l=-Math.atan(x),c=Math.atan(p)}let h=e.air?2:14;n.pitch=t?tn(n.pitch,kt(l,-.7,.7),h,t):l,n.roll=t?tn(n.roll,kt(c,-.6,.6),h,t):c,this.root.rotation.set(n.pitch,e.yaw,n.roll);let u=1/i.suspension,d=kt(-e.ax*.012*u,-.12,.12),f=kt(e.ay*.016*i.h*u*(i.rollK||1),-.22,.22)+this.dmg.susp*.05;if(t&&(n.dp=tn(n.dp,d,8,t),n.dr=tn(n.dr,f,8,t)),t){let x=(o.rough||0)*Math.min(1,Math.abs(e.u)/10);n.bv+=(-n.bounce*120-n.bv*9)*t+(Math.random()-.5)*x*.6,n.bounce+=n.bv*t,n.bounce=kt(n.bounce,-.12,.08)}this.body.rotation.set(n.dp,0,n.dr),this.body.position.y=n.bounce;let m=this.dmg.tyres>.45;for(let[x,p]of this.model.wheels.entries())p.spin.rotation.x=e.spin,p.group.rotation.z=m&&x===1?.08+Math.sin(e.spin*2)*.04:0,p.group.rotation.y=p.steer?e.delta*p.steer:0,p.group.position.y=p.baseY+(e.air?-.07:0)+n.bounce*.2}};var go=class{constructor(t=900){this.max=t,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.col=new Float32Array(t*3),this.alpha=new Float32Array(t),this.size=new Float32Array(t),this.life=new Float32Array(t),this.age=new Float32Array(t),this.grow=new Float32Array(t),this.grav=new Float32Array(t),this.n=0,this.head=0;let e=new jt;e.setAttribute("position",new Kt(this.pos,3)),e.setAttribute("color",new Kt(this.col,3)),e.setAttribute("alpha",new Kt(this.alpha,1)),e.setAttribute("size",new Kt(this.size,1));let n=new Ae({uniforms:{map:{value:Zd()},scale:{value:600}},vertexShader:`attribute float alpha; attribute float size; varying float vA; varying vec3 vC;
        uniform float scale;
        void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = size*scale/(-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:`uniform sampler2D map; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a*vA); if(gl_FragColor.a<0.01) discard; }`,transparent:!0,depthWrite:!1,vertexColors:!0});this.points=new Mi(e,n),this.points.frustumCulled=!1}setScale(t){this.points.material.uniforms.scale.value=t*.9}emit(t,e,n,i,r,a,o,l,c,h=1.5,u=-.5,d=.55){let f=this.head;this.head=(this.head+1)%this.max,this.pos[f*3]=t,this.pos[f*3+1]=e,this.pos[f*3+2]=n,this.vel[f*3]=i,this.vel[f*3+1]=r,this.vel[f*3+2]=a,this.col[f*3]=o[0],this.col[f*3+1]=o[1],this.col[f*3+2]=o[2],this.size[f]=l,this.life[f]=c,this.age[f]=0,this.grow[f]=h,this.grav[f]=u,this.alpha[f]=d,this._a0=this._a0||new Float32Array(this.max),this._a0[f]=d}update(t){for(let n=0;n<this.max;n++){if(this.life[n]<=0)continue;this.age[n]+=t;let i=this.age[n]/this.life[n];if(i>=1){this.life[n]=0,this.alpha[n]=0;continue}let r=n*3,a=1-1.6*t;this.vel[r]*=a,this.vel[r+2]*=a,this.vel[r+1]=this.vel[r+1]*a-this.grav[n]*t*-1,this.pos[r]+=this.vel[r]*t,this.pos[r+1]+=this.vel[r+1]*t,this.pos[r+2]+=this.vel[r+2]*t,this.size[n]+=this.grow[n]*t,this.alpha[n]=this._a0[n]*(1-i)*Math.min(1,i*8)}let e=this.points.geometry.attributes;e.position.needsUpdate=e.alpha.needsUpdate=e.size.needsUpdate=e.color.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}};var $s=[{name:"Chase \xB7 Close",type:"chase",dist:3.4,h:1.4,lag:6},{name:"Chase \xB7 Classic",type:"chase",dist:4.6,h:1.8,lag:4.5},{name:"Chase \xB7 Far",type:"chase",dist:8,h:2.9,lag:3.2},{name:"Chase \xB7 High",type:"chase",dist:6,h:4.6,lag:4},{name:"Chase \xB7 Low",type:"chase",dist:3.8,h:.7,lag:6,lookH:.6},{name:"Bonnet",type:"mount",at:"bonnet",fov:8},{name:"Bumper",type:"mount",at:"bumper",fov:10},{name:"Driver's Eye",type:"mount",at:"driver",fov:12},{name:"Co-Driver Seat",type:"mount",at:"codriver",fov:12},{name:"Roof Cam",type:"mount",at:"roof",fov:6},{name:"Wheel Cam",type:"mount",at:"wheel",fov:10},{name:"Side Cam",type:"mount",at:"side",fov:4},{name:"Rear View",type:"mount",at:"rear",fov:6},{name:"TV Onboard",type:"mount",at:"tv",fov:10},{name:"Helicopter",type:"heli"},{name:"Drone \xB7 Top Down",type:"drone"},{name:"Trackside TV",type:"trackside"},{name:"Orbit",type:"orbit"},{name:"Cinematic Swing",type:"swing"},{name:"Spectator Cam",type:"spectator"}],S_=$s.map(s=>s.name),xo=()=>new P,vo=class{constructor(t){this.cam=t,this.mode=1,this.yaw=0,this.pos=xo(),this.look=xo(),this.shake=0,this.init=!1,this.fovBase=62,this.t=0,this.tsIdx=-1,this._v=xo(),this._w=xo()}cycle(t=1){return this.mode=(this.mode+t+$s.length)%$s.length,this.init=!1,this.tsIdx=-1,$s[this.mode].name}name(){return $s[this.mode].name}_mountPoint(t,e){let n=t.spec,i=t.model.cam,r=i.seats[0]||{x:0,y:.8,z:0},a=r.y+.72,o=i.frontZ,l=i.rearZ;switch(e){case"bonnet":return[[0,Math.min(i.roofY,a)-.15+(n.cls==="monster"?.2:0),o*.35],[0,a-.6,30]];case"bumper":return[[0,.45+(n.cls==="monster"?.9:0),o+.12],[0,.4,30]];case"driver":return[[r.x,a+.05,r.z+.05],[r.x*.5,a-.5,30]];case"codriver":{let c=i.seats[1]||{x:-.3,y:r.y,z:r.z-.1};return[[c.x,c.y+.78,c.z+.05],[c.x*.2,c.y+.2,30]]}case"roof":return[[0,i.roofY+.35,l*.3],[0,i.roofY-.5,30]];case"wheel":return[[i.halfW+.22,.42,l*.7],[i.halfW+.05,.3,30]];case"side":return[[-(i.halfW+2.2),1,.2],[0,.6,.6]];case"rear":return[[0,Math.max(1.2,a),l-.25],[0,a-.4,-30]];case"tv":return[[.05,a+.12,o+.35],[0,a-.15,r.z]]}return[[0,1.5,0],[0,1,30]]}update(t,e,n){this.t+=t;let i=e.phys,r=e.spec,a=$s[this.mode],o=Math.max(1.6,r.length),l=Math.hypot(i.u,i.v),c=i.yaw;l>3&&i.u>0&&(c=i.yaw+Math.atan2(i.v,i.u)*.35),this.init||(this.yaw=c),this.yaw+=Nd(c-this.yaw)*(1-Math.exp(-(a.lag||4)*t));let h=Math.sin(this.yaw),u=Math.cos(this.yaw),d=this.cam,f=this.shake*(this.shakeAmt??1);this.shake=Math.max(0,this.shake-t*3);let m=()=>(Math.random()-.5)*f*.12,x=this.fovBase+kt(l*.35,0,14)+(i.boosting?6:0),p=this._v,g=n.track,v=(_,T,M,A)=>{p.set(_,T,M),this.init||this.pos.copy(p),this.pos.lerp(p,1-Math.exp(-A*t))},y=(_=.6)=>{let T=n.terrain.heightAt(this.pos.x,this.pos.z)+_;this.pos.y<T&&(this.pos.y=T)};if(a.type==="chase"){let _=a.dist+o*.75,T=a.h+o*.22,M=i.x-h*_,A=i.z-u*_;p.set(M,i.y+T,A),this.init||this.pos.copy(p);let R=1-Math.exp(-10*t);this.pos.x+=(p.x-this.pos.x)*R,this.pos.z+=(p.z-this.pos.z)*R,this.pos.y+=(p.y-this.pos.y)*(1-Math.exp(-6*t)),y(a.h<1?.35:.8),d.position.set(this.pos.x+m(),this.pos.y+m(),this.pos.z+m()),this.look.set(i.x+h*3,i.y+(a.lookH??.9)+o*.1,i.z+u*3),d.lookAt(this.look)}else if(a.type==="mount"){let[_,T]=this._mountPoint(e,a.at),M=e.body;M.updateMatrixWorld(!0);let A=this._v.set(_[0],_[1],_[2]).applyMatrix4(M.matrixWorld);d.position.set(A.x+m(),A.y+m(),A.z+m()),d.lookAt(this._w.set(T[0],T[1],T[2]).applyMatrix4(M.matrixWorld)),x+=a.fov||0}else if(a.type==="heli")v(i.x-h*16,i.y+14,i.z-u*16,2.5),d.position.copy(this.pos),d.lookAt(i.x+h*6,i.y,i.z+u*6);else if(a.type==="drone")v(i.x-h*3,i.y+34,i.z-u*3,3),d.position.copy(this.pos),d.up.set(h,0,u),d.lookAt(i.x+h*4,i.y,i.z+u*4),d.up.set(0,1,0),x=55;else if(a.type==="trackside"||a.type==="spectator"){let _=a.type==="trackside"?70:0;if(a.type==="trackside"){if(this.tsIdx<0||i.idx>this.tsIdx+12){this.tsIdx=Math.min(g.n-2,i.idx+_);let M=Math.floor(this.tsIdx/_)%2?1:-1,A=g.hd[this.tsIdx],R=M*(g.halfW+10),b=g.px[this.tsIdx]+Math.cos(A)*R,w=g.pz[this.tsIdx]-Math.sin(A)*R;this.pos.set(b,Math.max(n.terrain.heightAt(b,w),g.py[this.tsIdx])+4.5,w)}}else if(this.tsIdx<0||i.idx>this.tsIdx+10){let M=n.corners.find(L=>L.apex>i.idx+20)||{apex:Math.min(g.n-2,i.idx+60),dir:1};this.tsIdx=M.apex;let A=-Math.sign(M.dir)||1,R=g.hd[M.apex],b=A*(g.halfW+7),w=g.px[M.apex]+Math.cos(R)*b,I=g.pz[M.apex]-Math.sin(R)*b;this.pos.set(w,n.terrain.heightAt(w,I)+1.6,I)}d.position.copy(this.pos),this.look.set(i.x,i.y+.8,i.z),d.lookAt(this.look);let T=this.pos.distanceTo(this.look);x=kt(2*Math.atan(o*2.6/T)*180/Math.PI,8,70),this.init=!0,d.fov=x,d.updateProjectionMatrix();return}else if(a.type==="orbit"){let _=this.t*.45,T=5+o;v(i.x+Math.sin(_)*T,i.y+2.2,i.z+Math.cos(_)*T,8),y(.6),d.position.copy(this.pos),d.lookAt(i.x,i.y+.7,i.z)}else if(a.type==="swing"){let _=Math.sin(this.t*.25)*1.9,T=this.yaw+Math.PI+_,M=5.5+o*.6;v(i.x+Math.sin(T)*M,i.y+1.3+Math.abs(Math.sin(this.t*.17))*1.5,i.z+Math.cos(T)*M,5),y(.5),d.position.copy(this.pos),d.lookAt(i.x+h*1.5,i.y+.7,i.z+u*1.5),x=50}d.fov=this.init?tn(d.fov,x,4,t||1):x,d.updateProjectionMatrix(),this.init=!0}};function Ie(s,t=!1){if(s==null||!isFinite(s))return"--:--.--";let e=Math.abs(s),n=Math.floor(e/60),i=e-n*60,r=`${n}:${i<10?"0":""}${i.toFixed(2)}`;return t?(s<0?"-":"+")+r:(s<0?"-":"")+r}var vy={L:"\u2B05",R:"\u27A1"},yo=class{constructor(t){this.el=document.createElement("div"),this.el.className="hud",this.el.innerHTML=`
      <div class="hud-top">
        <div class="hud-left"><div class="hud-stage"><span class="flag"></span><span class="sname"></span></div><canvas class="hud-map" width="170" height="170"></canvas><div class="hud-togo"></div></div>
        <div class="hud-time"><div class="t">0:00.00</div><div class="split"></div></div>
        <div class="hud-pos"></div>
      </div>
      <div class="hud-notes"></div>
      <div class="hud-progress"><div class="bar"><div class="fill"></div><div class="mk s1"></div><div class="mk s2"></div><div class="car"></div></div></div>
      <div class="hud-msg"></div><div class="hud-cam"></div>
      <div class="hud-lights"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="hud-bottom">
        <div class="hud-dmg"><div class="dt">DAMAGE</div><div class="dg" data-k="engine">ENG</div><div class="dg" data-k="tyres">TYR</div><div class="dg" data-k="steer">STR</div><div class="dg" data-k="susp">SUS</div><div class="dg" data-k="body">BDY</div><div class="dg" data-k="wear">WEAR</div></div>
        <div class="hud-speedo"><div class="spd">0</div><div class="unit">KM/H</div><div class="gear"></div>
          <div class="boost"><div class="bf"></div><span class="bl">BOOST</span></div></div>
      </div>
      <div class="hud-help">W/\u2191 throttle (hold at the start for a launch) \xB7 S/\u2193 brake/reverse \xB7 A D/\u2190 \u2192 steer \xB7 SPACE handbrake \xB7 SHIFT boost \xB7 H horn \xB7 R reset (+5s) \xB7 C / V camera (20 views) \xB7 ESC pause</div>`,t.appendChild(this.el);let e=n=>this.el.querySelector(n);this.$={t:e(".hud-time .t"),split:e(".split"),sname:e(".sname"),flag:e(".flag"),notes:e(".hud-notes"),fill:e(".fill"),car:e(".car"),s1:e(".s1"),s2:e(".s2"),msg:e(".hud-msg"),lights:e(".hud-lights"),spd:e(".spd"),unit:e(".unit"),gear:e(".gear"),bf:e(".bf"),bl:e(".bl"),dmg:[...this.el.querySelectorAll(".dg")],pos:e(".hud-pos"),help:e(".hud-help"),cam:e(".hud-cam"),map:e(".hud-map"),togo:e(".hud-togo")},this.msgT=0,this.units="kmh",this._lastNotes="",setTimeout(()=>this.$.help.classList.add("fade"),9e3)}setStage(t,e,n){this.$.sname.textContent=t,this.$.flag.innerHTML=Mn(e);let i=n.finishIdx-n.startIdx;this.$.s1.style.top=100-(n.splits[0]-n.startIdx)/i*100+"%",this.$.s2.style.top=100-(n.splits[1]-n.startIdx)/i*100+"%"}setUnits(t){this.units=t,this.$.unit.textContent=t==="mph"?"MPH":"KM/H"}setMap(t){let e=Math.max(0,t.startIdx-5),n=Math.min(t.n-1,t.finishIdx+5),i=1e9,r=-1e9,a=1e9,o=-1e9;for(let g=e;g<=n;g++)i=Math.min(i,t.px[g]),r=Math.max(r,t.px[g]),a=Math.min(a,t.pz[g]),o=Math.max(o,t.pz[g]);let l=170,c=10,h=Math.min((l-2*c)/(r-i||1),(l-2*c)/(o-a||1)),u=(l-(r-i)*h)/2,d=(l-(o-a)*h)/2;this._mp=(g,v)=>[l-u-(g-i)*h,d+(o-v)*h];let f=document.createElement("canvas");f.width=f.height=l;let m=f.getContext("2d");m.lineJoin="round",m.lineCap="round";let x=(g,v,y,_)=>{m.strokeStyle=v,m.lineWidth=g,m.beginPath();for(let T=y;T<=_;T+=2){let[M,A]=this._mp(t.px[T],t.pz[T]);T===y?m.moveTo(M,A):m.lineTo(M,A)}m.stroke()};x(7,"rgba(0,0,0,.6)",e,n),x(3,"#f2f2f2",t.startIdx,t.splits[0]),x(3,"#c8f03c",t.splits[0],t.splits[1]),x(3,"#ffd21a",t.splits[1],t.finishIdx);let p=(g,v)=>{let[y,_]=this._mp(t.px[g],t.pz[g]);m.fillStyle=v,m.beginPath(),m.arc(y,_,4,0,7),m.fill(),m.strokeStyle="#000",m.lineWidth=1.5,m.stroke()};p(t.startIdx,"#3aff4a"),t.splits.forEach(g=>p(g,"#6aa0ff")),p(t.finishIdx,"#ff3a2a"),this._mapBg=f}camLabel(t){let e=this.$.cam;e.textContent=t,e.classList.add("show"),clearTimeout(this._ct),this._ct=setTimeout(()=>e.classList.remove("show"),1600)}show(t){this.el.style.display=t?"":"none"}message(t,e=2,n=""){this.$.msg.innerHTML=t,this.$.msg.className="hud-msg show "+n,this.msgT=e}lights(t,e=!1){let n=this.$.lights;n.style.display=t<0?"none":"flex",[...n.children].forEach((i,r)=>{i.className=e?"go":r<t?"on":""})}update(t,e){if(this.$.t.textContent=Ie(e.time),this._mapBg&&e.px!==void 0){let r=this.$.map.getContext("2d");r.clearRect(0,0,170,170),r.drawImage(this._mapBg,0,0);let[a,o]=this._mp(e.px,e.pz);r.fillStyle="#fff",r.strokeStyle="#000",r.lineWidth=2,r.beginPath(),r.arc(a,o,5.5,0,7),r.fill(),r.stroke(),this.$.togo.textContent=e.toGo>0?`${(e.toGo/1e3).toFixed(2)} km to go`:""}let n=e.speed*(this.units==="mph"?2.23694:3.6);this.$.spd.textContent=Math.round(n),this.$.gear.textContent=e.gear,this.$.bf.style.width=(e.boost*100).toFixed(0)+"%",this.$.bl.textContent=e.boostLabel,this.$.bf.parentElement.classList.toggle("active",e.boosting),this.$.fill.style.width=(e.progress*100).toFixed(1)+"%",this.$.car.style.top=(100-e.progress*100).toFixed(1)+"%";for(let r of this.$.dmg){let a=Math.abs(e.dmg[r.dataset.k]);r.className="dg "+(a>.66?"bad":a>.33?"mid":a>.05?"low":"")}e.splitText!==void 0&&(this.$.split.innerHTML=e.splitText),this.$.pos.innerHTML=e.posText||"";let i=e.notes.map(r=>r.text+r.i).join("|");i!==this._lastNotes&&(this._lastNotes=i,this.$.notes.innerHTML=e.notes.map((r,a)=>{let o=r.dir>0?"L":r.dir<0?"R":"",l=r.kind==="corner"?`<b class="arr ${o}">${vy[o]}</b><b class="gr">${r.grade===0?"H":r.grade}</b>`:r.kind==="jump"?'<b class="gr j">\u2934</b>':r.kind==="crest"?'<b class="gr c">\u2312</b>':'<b class="gr f">\u{1F3C1}</b>';return`<div class="note ${a===0?"now":""} ${r.caution?"caution":""}">${l}<span>${r.text}${r.link&&a===0&&(r.link==="into"||r.link==="and")?` <em>${r.link}</em>`:""}</span></div>`}).join("")),this.msgT>0&&(this.msgT-=t,this.msgT<=0&&(this.$.msg.className="hud-msg"))}destroy(){this.el.remove()}};function _f(s){return s==="on"?!0:s==="off"?!1:"ontouchstart"in window||navigator.maxTouchPoints>0}var _o=class{constructor(t){this.app=t;let e=this.t=t.input.touch;e.active=!0,e.steer=0,e.throttle=0,e.brake=0,e.handbrake=!1,e.boost=!1;let n=this.el=document.createElement("div");n.className="touch",n.innerHTML=`<div class="tzone"><div class="tknob"></div><span>STEER</span></div>
      <button class="tb gas" data-k="throttle">GAS</button><button class="tb brk" data-k="brake">BRAKE</button>
      <button class="tb hb" data-k="handbrake">HAND<br>BRAKE</button><button class="tb bst" data-k="boost">BOOST</button>
      <button class="tsm pause" data-x="pause">\u275A\u275A</button><button class="tsm cam" data-x="cam">\u{1F3A5}</button><button class="tsm rst" data-x="reset">R</button>`,t.uiRoot.appendChild(n);let i=n.querySelector(".tzone"),r=n.querySelector(".tknob"),a=null,o=0;i.addEventListener("pointerdown",c=>{a=c.pointerId,o=c.clientX,i.setPointerCapture(c.pointerId),c.preventDefault()}),i.addEventListener("pointermove",c=>{if(c.pointerId!==a)return;let h=Math.max(-1,Math.min(1,(c.clientX-o)/70));e.steer=Math.sign(h)*Math.abs(h)**1.2,r.style.transform=`translateX(${h*60}px)`});let l=c=>{c.pointerId===a&&(a=null,e.steer=0,r.style.transform="")};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l);for(let c of n.querySelectorAll(".tb")){let h=c.dataset.k,u=f=>{f.preventDefault(),c.setPointerCapture(f.pointerId),c.classList.add("on"),e[h]=h==="handbrake"||h==="boost"?!0:1},d=()=>{c.classList.remove("on"),e[h]=h==="handbrake"||h==="boost"?!1:0};c.addEventListener("pointerdown",u),c.addEventListener("pointerup",d),c.addEventListener("pointercancel",d)}for(let c of n.querySelectorAll(".tsm"))c.addEventListener("pointerdown",h=>{h.preventDefault();let u=t.race;if(u){if(c.dataset.x==="pause"&&t.menu.togglePause(),c.dataset.x==="cam"){let d=u.rig.cycle();t.settings.camera=u.rig.mode,u.hud.camLabel(`\u{1F3A5} ${u.rig.mode+1}/20 \xB7 ${d}`)}c.dataset.x==="reset"&&t.input.pressed.add("r")}})}destroy(){this.el.remove(),this.t.active=!1,this.t.steer=0,this.t.throttle=0,this.t.brake=0,this.t.handbrake=!1,this.t.boost=!1}};var yy={default:null,orange:[1,.55,.15],blue:[.35,.6,1],green:[.4,1,.3],purple:[.75,.35,1],pink:[1,.35,.7]},Eh=class{constructor(t=1400){this.max=t,this.head=0,this.pos=new Float32Array(t*18),this.col=new Float32Array(t*18);let e=new jt;e.setAttribute("position",new Kt(this.pos,3)),e.setAttribute("color",new Kt(this.col,3)),this.mesh=new ut(e,new he({vertexColors:!0,transparent:!0,opacity:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.last=[null,null]}add(t,e,n,i,r,a=.17){let o=this.last[t];if(!o){this.last[t]=[e,n,i];return}let l=e-o[0],c=i-o[2],h=Math.hypot(l,c);if(h<.5)return;if(h>3){this.last[t]=[e,n,i];return}let u=-c/h*a,d=l/h*a,f=[o[0]+u,o[1],o[2]+d,o[0]-u,o[1],o[2]-d,e+u,n,i+d,e-u,n,i-d],m=this.head*18,x=[0,1,2,1,3,2];for(let g=0;g<6;g++){let v=x[g]*3;this.pos[m+g*3]=f[v],this.pos[m+g*3+1]=f[v+1]+.035,this.pos[m+g*3+2]=f[v+2],this.col[m+g*3]=r[0],this.col[m+g*3+1]=r[1],this.col[m+g*3+2]=r[2]}this.head=(this.head+1)%this.max,this.last[t]=[e,n,i];let p=this.mesh.geometry.attributes;p.position.needsUpdate=p.color.needsUpdate=!0}break(){this.last=[null,null]}},bo=class{constructor(t,e,n,i,r){this.veh=t,this.stage=e,this.pt=n,this.audio=i,this.input=r,this.tracks=new Eh,this.v=new P,this.t=0;let a=e.weather;this.dim=!(a.night||a.precip||a.name==="Fog"),(t.model.drivers||[]).forEach(l=>{l.userData.y0=l.position.y}),this.flame=yy[t.model.look.flame]||null,this.g={}}world(t,e,n){return this.veh.root.localToWorld(this.v.set(t,e,n))}update(t,e){let n=this.veh,i=n.phys,r=n.model.mats,a=n.params,o=i.speed();this.t+=t,n._ctl=e,r.tail.emissiveIntensity=e.brake>.1&&i.u>.3?3.2:.7,r.rev.emissiveIntensity=i.u<-.3?2.5:0,r.light.emissiveIntensity=this.dim?.9:2.6;let l=n.model.steering;l&&(l.rotation.z=tn(l.rotation.z,i.delta*7,12,t)),(n.model.drivers||[]).forEach((m,x)=>{m.rotation.z=tn(m.rotation.z,kt(-i.ay*.025,-.25,.25),6,t),m.rotation.y=tn(m.rotation.y,kt(i.delta*(x===0?.9:.5),-.4,.4),5,t),m.position.y=m.userData.y0+(x>0?Math.max(-.04,n.vis.bounce*.6):0)+(i.air?.04:0)});let h=this.g;for(let m of n.model.wheels){let x=this.world(m.x,0,m.z);this.stage.ground(x.x,x.z,i.idx,h);let p=i.air?-.08:kt(h.h-x.y,-.1,.12);m.travel=tn(m.travel||0,p,25,t),m.group.position.y=m.baseY+m.travel+n.vis.bounce*.2}let u=i.gq;if(!u)return;let d=u.surface.loose||0;if(!i.air&&o>2&&(d>=.6||i.slide>.18||e.brake>.6&&o>8)&&!i.inWater){let m=n.model.wheels,x=m.slice(-2),p=u.surface.dust,g=u.onRoad?.55:.7,v=[p[0]*g,p[1]*g*.98,p[2]*g*.95];x.forEach((y,_)=>{let T=this.world(y.x,0,y.z),M=T.x,A=T.z;this.stage.ground(M,A,i.idx,h),this.tracks.add(_,M,h.h,A,v,(y.w||.18)*.55)})}else this.tracks.break();let f=n.model.exhaust;if(f){let m=this.world(f.x,f.y,f.z);e.throttle>.3&&Math.random()<t*(6+i.rpm*10)&&this.pt.emit(m.x,m.y,m.z,(Math.random()-.5)*.5,.4+Math.random()*.4,(Math.random()-.5)*.5,[.32,.32,.34],.18,.8,.9,.2,.25)}for(let m of i.events){if(m==="backfire"&&f){let x=this.world(f.x,f.y,f.z);for(let p=0;p<6;p++)this.pt.emit(x.x,x.y,x.z,(Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2,[1,.5+Math.random()*.3,.1],.25,.18,1.2,0,.9);this.audio?.backfire()}m==="shift"&&this.audio?.shift(),m==="limiter"&&this.audio?.limiter()}if(i.events.length=0,i.boosting){this._wasBoost||this.audio?.whoosh();let m=a.boostType,x=f?this.world(f.x,f.y,f.z):this.world(0,.3,n.model.cam.rearZ),p=this.flame||(m==="regen"?[.4,.75,1]:m==="mulch"?[.45,.9,.3]:[1,.55,.15]);for(let g=0;g<3;g++)this.pt.emit(x.x,x.y,x.z,(Math.random()-.5)*1.2-Math.sin(i.yaw)*2,Math.random()*.6,(Math.random()-.5)*1.2-Math.cos(i.yaw)*2,p,.22+Math.random()*.12,.25,.6,0,.85)}if(this._wasBoost=i.boosting,n.spec.cls==="mower"&&u.surface.grass&&o>2&&!i.air&&Math.random()<t*40){let m=this.world(n.spec.width*.55,.25,.1);this.pt.emit(m.x,m.y,m.z,Math.cos(i.yaw)*2.5+(Math.random()-.5),1+Math.random(),-Math.sin(i.yaw)*2.5+(Math.random()-.5),[.35+Math.random()*.1,.6,.22],.12,.7,.3,-6,.9)}}dispose(){this.tracks.mesh.geometry.dispose()}};var _y={cart:"beep",mower:"toot",kart:"beep",atv:"honk",utv:"honk",buggy:"duck",tuktuk:"toot",kei:"honk",scooter:"duck",monster:"truck"},wo=1/120,by={regen:"REGEN BOOST",mulch:"MULCH BOOST",nitro:"NITRO"},Mo=class{constructor(t,e){this.app=t,this.cfg=e;let n=t.settings;this.stage=new fo(e.stageDef,{quality:n.quality,renderer:t.renderer}),t.scene.environment=this.stage.env||null,t.scene.add(this.stage.group),t.scene.fog=this.stage.fog,t.renderer.setClearColor(this.stage.weather.fog),this.vehicle=new mo(e.spec,e.setup,e.look,{night:!!this.stage.weather.night,damage:e.damage,crew:e.crew}),t.scene.add(this.vehicle.root),this.particles=new go(n.quality>=1?1600:800),t.scene.add(this.particles.points),this.fx=new bo(this.vehicle,this.stage,this.particles,t.audio,t.input),t.scene.add(this.fx.tracks.mesh),this.rig=new vo(t.camera),this.rig.mode=(n.camera??1)%20,this.rig.fovBase=n.fov??62,this.rig.shakeAmt=n.shake??1;let i=this.stage.track;this.notes=xf(i,this.stage.corners,new Ge(e.stageDef.seed^77));let r=e.crew||{};this.codriver=new ho(this.notes,{enabled:n.voice!==!1&&!n.mute,rate:r.voice?.rate,pitch:r.voice?.pitch,lang:r.voice?.lang,lead:(r.perk==="early"?3.3:2.6)*(n.noteTiming||1),volume:(n.voiceVol??1)*n.volume}),this.codriver.lead0=this.codriver.lead/(n.noteTiming||1),this.hud=new yo(t.uiRoot),this.hud.setUnits(n.units),_f(n.touch||"auto")&&(this.touch=new _o(t),this.hud.el.classList.add("touchmode"));let a=this.stage.world;this.hud.setStage(`${e.stageDef.name} \xB7 ${(i.length/1e3).toFixed(2)} km \xB7 ${this.stage.surface.name} \xB7 ${this.stage.weather.name}${this.stage.weatherB?" \u2192 "+this.stage.weatherB.name:""}`,a.id,i),this.place(i.startIdx-3),this.state="countdown",this.cd=3.6,this.time=0,this.penalty=0,this.splits=[],this.acc=0,this.finishT=0,this.maxIdx=i.startIdx,this.oob=0,this.stuck=0,this.resets=0,this.hits=0,this.ref=e.reference||null,this.paused=!1,this.hud.lights(0),this._tmp=new P,t.audio?.startEngine(e.spec,this.vehicle.params),t.audio?.setSurfaceSounds(this.stage.weather,this.stage.weatherB),this.stage.audio=t.audio,t.audio?.startAmbient(this.stage.world.id,this.stage.weather),this.hud.setMap(i)}place(t,e=0){let n=this.stage.track;t=kt(t,1,n.n-2);let i=this.stage.ground(n.px[t],n.pz[t],t,{});this.vehicle.place(n.px[t],i.h,n.pz[t],n.hd[t],t),this.vehicle.phys.boost=this.vehicle.phys.boost??1,this.rig.init=!1,this.particles.clear(),e&&(this.penalty+=e,this.resets++,this.hud.message(`RESET +${e}s`,1.6,"warn")),this.codriver.reset(t)}update(t){if(this.paused)return;let e=this.app,n=this.stage.track,i=this.vehicle,r=i.phys,a=e.input.update(t);if(e.input.wasPressed("c","v")){let u=this.rig.cycle(e.input.wasPressed("v")?-1:1);e.settings.camera=this.rig.mode,this.hud.camLabel(`\u{1F3A5} ${this.rig.mode+1}/20 \xB7 ${u}`)}let o=a;if(this.state==="countdown"){this.cd-=t;let u=Math.min(5,Math.floor((3.6-this.cd)/.6)+0);u!==this._lastN&&(this._lastN=u,u>=1&&u<=5&&e.audio?.beep(440,.12)),this.hud.lights(Math.min(5,u)),this.cd<=0&&(this.state="racing",this.hud.lights(5,!0),e.audio?.beep(880,.35),this.hud.message("GO!",1,"go"),this._goT=1,this.codriver.speak("Go, go, go!"),(this._revs||0)>.5&&(this._revs||0)<1.01&&this._revT>.6&&(this.vehicle.phys.launch=1.2,this.hud.message("PERFECT LAUNCH!",1.2,"go"),e.audio?.whoosh())),o={steer:a.steer,throttle:0,brake:0,handbrake:!0,boost:!1},this._revs=a.throttle,this._revT=a.throttle>.5?(this._revT||0)+t:0}else this.state==="finished"&&(o={steer:0,throttle:0,brake:.55,handbrake:!1,boost:!1},this.finishT+=t,(this.finishT>2.2&&r.speed()<2||this.finishT>6)&&(this._done||(this._done=!0,this.cfg.onFinish?.(this.result()))));if(this._goT>0&&(this._goT-=t,this._goT<=0&&this.hud.lights(-1)),this.state==="racing"&&(this.time+=t,e.input.wasPressed("r")&&this.place(Math.max(n.startIdx,r.idx-2),this.resetPen())),this.state!=="countdown"){this.acc+=Math.min(t,.1);let u=0;for(;this.acc>=wo&&u<12;)r.step(wo,o,this.stage,i.dmg),i.applyDamage(wo),this._events(i.events),this.acc-=wo,u++}else r.step(1e-4,o,this.stage,i.dmg),r.u=r.v=r.r=0;let l=this.stage.windNow||0;if(l>.05&&this.state!=="countdown"&&r.speed()>2){let u=this.stage.wind,d=l*1.7*kt(450/i.params.m,.5,2.4)*Math.min(t,.05)*(r.air?1.6:1),f=Math.sin(r.yaw),m=Math.cos(r.yaw);r.u+=(u.x*f+u.z*m)*d*.3,r.v+=(u.x*m-u.z*f)*d,l>.6&&!this._windMsg&&(this._windMsg=!0,this.hud.message("\u26A0 CROSSWIND",1.6,"warn"),this.codriver.speak("Careful, strong crosswind"))}i.syncVisual(t),this.fx.update(t,o),e.input.wasPressed("h","horn")&&e.audio?.horn(i.model.look.horn&&i.model.look.horn!=="auto"?i.model.look.horn:_y[i.spec.cls]),this.state==="racing"&&this._racingLogic(t,a),this._effects(t);let c=this.codriver.update(r.idx,Math.max(8,r.speed()));this.rig.update(t,i,this.stage),this.stage.update(t,e.camera,i.root.position,r.idx),e.audio?.setWeatherMix?.(this.stage.blend||0,this.stage.windNow||0),this.particles.update(t),e.audio?.updateEngine({rpm:this.state==="countdown"?.2+(this._revs||0)*.6:r.rpm,throttle:this.state==="countdown"?this._revs||0:a.throttle,speed:r.speed(),slide:r.slide,wheelspin:r.wheelspin,surface:r.gq?.surface,air:r.air,boost:r.boosting,offroad:r.offroad,brake:this.state==="racing"?a.brake:0});let h=kt((r.idx-n.startIdx)/(n.finishIdx-n.startIdx),0,1);this.hud.update(t,{time:this.state==="countdown"?0:this.time+this.penalty,speed:r.speed(),gear:this._gear(),boost:r.boost,boosting:r.boosting,boostLabel:by[i.params.boostType],toGo:Math.max(0,(n.finishIdx-r.idx)*ue),mapIdx:r.idx,px:r.x,pz:r.z,progress:h,dmg:{...i.dmg,wear:r.wear},notes:this.codriver.visible,splitText:this._splitText,posText:this.cfg.posText})}resetPen(){return this.cfg.crew?.perk==="calm"?3:5}_gear(){let t=this.vehicle.phys,e=this.vehicle.params;return t.u<-.3?"R":e.gears<=1?"D":String(Math.min(e.gears,1+Math.floor(Math.abs(t.u)/e.vTop*e.gears)))}_events(t){for(let e of t)e.type==="hit"&&this.app.input.rumble(Math.min(1,e.v*.12),Math.min(1,e.v*.1),120+e.v*20),e.type==="land"&&this.app.input.rumble(Math.min(1,e.v*.08),.4,160),e.type==="puncture"&&this.app.input.rumble(.8,.2,400),e.type==="hit"&&(this.rig.shake=Math.min(2,e.v*.25),this.app.audio?.impact(e.v),this.hits++,e.v>7&&this.hud.message("BIG HIT!",1.2,"warn")),e.type==="land"&&(this.rig.shake=Math.min(1.5,e.v*.12),this.app.audio?.impact(e.v*.6),e.v>8&&this.hud.message("HARD LANDING",1.2,"warn")),e.type==="thud"&&this.app.audio?.thud(e.v),e.type==="soft"&&(this.app.audio?.soft(e.v),this.rig.shake=.4),e.type==="puncture"&&(this.hud.message("PUNCTURE!",2,"warn"),this.codriver.speak("Puncture! Careful now"),this.app.audio?.impact(4))}_worldFx(t){let e=this.vehicle.phys,n=this.stage.extras,i=e.gq;if(!(!n||!i)){if(i.patch&&!e.air&&e.speed()>4){let r=i.patch==="mud"?[.36,.24,.15]:i.patch==="ice"?[.85,.92,1]:[.6,.66,.72];for(let a=0;a<4;a++)this.particles.emit(e.x+(Math.random()-.5),e.y+.2,e.z+(Math.random()-.5),(Math.random()-.5)*3,1.5+Math.random()*2,(Math.random()-.5)*3,r,.3,.6,1,-6,.6);i.patch!==this._lastPatch&&this.app.audio?.splash(i.patch)}this._lastPatch=i.patch;for(let r of n.grids)Math.abs(e.idx-r)<=1&&this._lastGrid!==r&&(this._lastGrid=r,this.app.audio?.rumble(),this.vehicle.vis.bv-=.4,this.app.input.rumble(.3,.6,180));for(let r of n.crowds)e.idx>r-12&&e.idx<r+4&&!(this._cheered||(this._cheered=new Set)).has(r)&&(this._cheered.add(r),this.app.audio?.cheer())}}_racingLogic(t,e){this._worldFx(t);let n=this.vehicle.phys;this._rt=(this._rt||0)-t,this._rt<=0&&!n.air&&n.speed()>6&&(n.offroad||n.slide>.25)&&(this._rt=.25,this.app.input.rumble(n.offroad?.15:0,n.slide>.25?.2:.12,220));let i=this.stage.track,r=this.vehicle.phys;this.maxIdx=Math.max(this.maxIdx,r.idx);for(let o=0;o<i.splits.length;o++)if(this.splits[o]===void 0&&r.idx>=i.splits[o]&&this.maxIdx>=i.splits[o]){let l=this.time+this.penalty;this.splits[o]=l;let c=`Split ${o+1}: ${Ie(l)}`;if(this.ref&&this.ref.splits&&this.ref.splits[o]){let h=l-this.ref.splits[o];c+=` <b class="${h<=0?"good":"bad"}">${Ie(h,!0)}</b>`}this._splitText=c,this.app.audio?.beep(660,.1)}if(r.idx>=i.finishIdx&&this.maxIdx>=i.finishIdx-2){this.state="finished",this.final=this.time+this.penalty,this.hud.message(`FINISH<br><span>${Ie(this.final)}</span>`,5,"finish"),this.codriver.speak("Stage end. Good job!"),this.app.audio?.beep(990,.5);return}let a=r.gq;a&&a.dist>i.halfW+38?(this.oob+=t,this.oob>.4&&this.hud.message("OUT OF STAGE \u2014 RESETTING",1,"warn")):this.oob=0,r.inWater&&r.y<this.stage.biome.waterLevel-.6&&(this.oob+=t*2),this.oob>2&&(this.oob=0,this.place(Math.max(i.startIdx,Math.min(this.maxIdx,r.idx)-2),this.resetPen())),r.idx<this.maxIdx-25?this._ww||(this.hud.message("WRONG WAY",1.5,"warn"),this._ww=!0):this._ww=!1,e.throttle>.5&&r.speed()<.6?(this.stuck+=t,this.stuck>4&&(this.hud.message("STUCK? PRESS R TO RESET",2,"warn"),this.stuck=0)):this.stuck=0}_effects(t){let e=this.vehicle,n=e.phys,i=n.gq;if(e.updateDirt(t,i?.surface),e.dmg.engine>.35&&Math.random()<e.dmg.engine*t*30){let x=Math.sin(n.yaw),p=Math.cos(n.yaw),g=e.spec.engine==="electric"?-.6:.6,v=.25+e.dmg.engine*.4;this.particles.emit(n.x+x*g,n.y+1,n.z+p*g,Math.random()-.5,1.5+Math.random(),Math.random()-.5,[v,v,v],.5,1.6,2.2,-.1,.45)}if(!i||n.air)return;let r=i.surface,o=(n.speed()*.06*(r.loose??.5)+n.slide*3+n.wheelspin*2.5)*(t*60)*(this.app.settings.quality>=1?1:.5),l=Math.floor(o+Math.random());if(l<=0)return;let c=Math.sin(n.yaw),h=Math.cos(n.yaw),u=e.params.b,d=e.spec.width*.45,f=n.inWater?[.75,.85,.95]:r.dust,m=[f[0]*.72,f[1]*.72,f[2]*.72];l=Math.min(l,6);for(let x=0;x<l;x++){let p=x%2?1:-1,g=n.x-c*u+h*d*p,v=n.z-h*u-c*d*p,y=-.25-Math.random()*.3,_=r.name==="Snow"||r.name==="Deep Snow"||n.inWater;this.particles.emit(g,n.y+.15,v,c*n.u*y+(Math.random()-.5)*2,.6+Math.random()*1.6+n.wheelspin,h*n.u*y+(Math.random()-.5)*2,m,_?.7:.45,.7+Math.random()*(r.loose?1.4:.5),_?2.4:1.8,_?0:-.3,r.name==="Tarmac"&&n.slide<.1?.08:.34)}}result(){return{stage:this.cfg.stageDef,time:this.final??this.time+this.penalty,rawTime:this.time,penalty:this.penalty,splits:this.splits,resets:this.resets,hits:this.hits,damage:{...this.vehicle.dmg}}}render(){this.app.composer?this.app.composer.render():this.app.renderer.render(this.app.scene,this.app.camera)}dispose(){let t=this.app.scene;t.remove(this.stage.group),t.remove(this.vehicle.root),t.remove(this.particles.points),t.remove(this.fx.tracks.mesh),this.fx.dispose(),this.stage.dispose(),this.vehicle.root.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.hud.destroy(),this.touch?.destroy(),this.app.audio?.stopEngine(),this.app.audio?.stopAmbient(),window.speechSynthesis&&window.speechSynthesis.cancel()}};var So=[{key:"engine",name:"Motor / Engine",icon:"\u2699\uFE0F",prices:[900,2e3,3800],desc:["Street Kit: +10% power, +6% top speed","Sport Kit: +20% power, +12% top speed","Rally Spec: +30% power, +18% top speed"]},{key:"gearbox",name:"Gearbox / Controller",icon:"\u{1F529}",prices:[600,1400,2800],desc:["Quick shift: +6% acceleration","Close ratio: +12% acceleration, +8% top speed","Sequential: +18% acceleration, +12% top speed"]},{key:"tyres",name:"Tyre Compound",icon:"\u{1F6DE}",prices:[500,1200,2500],desc:["Sport compound: +3.5% grip","Rally compound: +7% grip","Works compound: +10.5% grip"]},{key:"suspension",name:"Suspension",icon:"\u{1FA9B}",prices:[700,1600,3e3],desc:["Uprated dampers: softer landings","Long travel: big landings hurt less, better off-road","Works coilovers: best landings and rough-ground grip"]},{key:"brakes",name:"Brakes",icon:"\u{1F6D1}",prices:[400,1e3,2e3],desc:["+12% braking","+24% braking","+36% braking"]},{key:"weight",name:"Weight Reduction",icon:"\u{1FAB6}",prices:[600,1500,3e3],desc:["-5% weight","-10% weight","-15% weight"]},{key:"boost",name:"Boost System",icon:"\u26A1",prices:[700,1600,3200],desc:["+25% boost duration, more push","+50% duration","+75% duration"]},{key:"armor",name:"Roll Cage & Armour",icon:"\u{1F6E1}\uFE0F",prices:[500,1200,2400],desc:["+20% durability","+40% durability","+60% durability"]}],Pr=[{key:"stock",name:"All-Rounder",price:0,desc:"Decent everywhere, great nowhere."},{key:"gravel",name:"Gravel Knobblies",price:700,desc:"More grip on gravel, dirt and sand; slightly worse on tarmac."},{key:"tarmac",name:"Tarmac Slicks",price:700,desc:"Big grip on tarmac; poor on loose surfaces and snow."},{key:"snow",name:"Snow Studs",price:900,desc:"Huge grip on snow and ice; a little worse on tarmac."},{key:"turf",name:"Turf Tyres",price:700,desc:"Grip on grass, fairways and lawns. Mowers love them."}],bf=[{key:"gearing",name:"Gearing",min:-1,max:1,step:.1,left:"Acceleration",right:"Top speed"},{key:"stiff",name:"Tyre / Spring Stiffness",min:-1,max:1,step:.1,left:"Soft & forgiving",right:"Sharp & twitchy"},{key:"lock",name:"Steering Lock",min:-1,max:1,step:.1,left:"Less",right:"More"},{key:"bias",name:"Brake Bias",min:.45,max:.8,step:.01,left:"Rear",right:"Front"},{key:"handbrake",name:"Handbrake Bite",min:-1,max:1,step:.1,left:"Gentle",right:"Savage"},{key:"ride",name:"Ride Height",min:-1,max:1,step:.1,left:"High (rough stages)",right:"Low (smooth stages)"}],Ai=["#f3f1ea","#111111","#c8102e","#ff7a1a","#ffd21a","#c8f03c","#39b54a","#1c8a3a","#2f4f2a","#1fa3d6","#2a5db0","#1a2a6a","#7a2ad8","#ff4f8b","#8a5a32","#9aa0a6","#d4af37","#40e0d0"],Eo=[{key:"steel",name:"Steel"},{key:"chrome",name:"Chrome"},{key:"black",name:"Black"},{key:"gold",name:"Gold"},{key:"color",name:"Accent"}],wf={roofrack:"Roof Rack",snorkel:"Snorkel",mudflaps:"Mud Flaps",beacon:"Amber Beacon",none:"None",golfbag:"Golf Bag",cooler:"Cooler",flamingo:"Lawn Flamingo",cone:"Traffic Cone",flag:"Safety Flag",antenna:"Whip Antenna",spoiler:"Rear Wing",lightbar:"Light Bar",trophy:"Trophy"},Th={none:"Off",lime:"Turf Lime",cyan:"Cyan",pink:"Hot Pink",purple:"Purple",red:"Red",gold:"Gold"},Ah={white:"Standard",warm:"Warm Halogen",blue:"Ice Blue"},Rh={auto:"Class default",beep:"Golf Cart Beep",toot:"Tractor Toot",honk:"Car Honk",truck:"Air Horn",duck:"Rubber Duck",tune:"Victory Tune"},Ch={default:"Class default",orange:"Orange",blue:"Blue",green:"Green",purple:"Purple",pink:"Pink"},Mf={none:"Clean",stripes:"Racing Stripes",checker:"Checkers",flames:"Flames",number:"Race Number",camo:"Camo",lightning:"Lightning"};var Lr={tough:{name:"Built Tough",desc:"Your machine takes 25% less damage."},repair:{name:"Pit Wizards",desc:"Service park repairs take 35% less time (Championship)."},early:{name:"Eagle Eyes",desc:"Pace notes are called earlier, so you have more time to react."},cash:{name:"Sponsor Magnets",desc:"Earn 20% more credits from every stage."},grip:{name:"Tyre Whisperers",desc:"+3% grip on every surface."},boost:{name:"Boost Junkies",desc:"Boost lasts 25% longer."},tune:{name:"Engine Tweakers",desc:"+4% top speed from a secret map."},calm:{name:"Cool Heads",desc:"Resetting to the road costs 3 s instead of 5 s."}},Ih=[{id:"bogey",team:"The Bogey Boys",color:"#2a5db0",codriver:'Angus "Mulligan" McTavish',mechanic:"Hamish Doig",perk:"tough",voice:{lang:"en-GB",rate:1.12,pitch:.85},bio:"Three generations of Highland greenkeepers. They have rebuilt carts with baler twine."},{id:"lawnorder",team:"Lawn & Order",color:"#39b54a",codriver:"Dolores Pruett",mechanic:'Earl "Wrench" Hollis',perk:"repair",voice:{lang:"en-US",rate:1.2,pitch:1.25},bio:"Retired traffic cop and her neighbour Earl. Nothing on four wheels scares them."},{id:"forewheel",team:"Fore Wheel Drive",color:"#ff7a1a",codriver:"Skip Fairbanks",mechanic:"Chip Delgado",perk:"early",voice:{lang:"en-US",rate:1.15,pitch:1},bio:"Ex-caddie who knows every bend by heart and calls them a beat early."},{id:"clubhouse",team:"Clubhouse Racing",color:"#7a2ad8",codriver:"Penelope Ashworth-Smythe",mechanic:"Rupert Gale",perk:"cash",voice:{lang:"en-GB",rate:1.25,pitch:1.2},bio:"Old money, new money and a great deal of sponsor money."},{id:"sandtrap",team:"Sand Trap Squad",color:"#e2b24a",codriver:"Kofi Mensah",mechanic:"Wanjiru Kamau",perk:"grip",voice:{lang:"en-GB",rate:1.1,pitch:.95},bio:"Desert and savanna specialists. Wanjiru reads tyre wear like a book."},{id:"divot",team:"Divot Diggers",color:"#e24a2b",codriver:'Bruce "Roo" Dawson',mechanic:"Sheila Watts",perk:"boost",voice:{lang:"en-AU",rate:1.2,pitch:.95},bio:"If it has a battery or a fuel tank, Sheila can make it go faster for a bit."},{id:"mulch",team:"Team Mulch Mayhem",color:"#ffd21a",codriver:"Sven Lindqvist",mechanic:"Astrid Berg",perk:"tune",voice:{lang:"en-GB",rate:1.05,pitch:.75},bio:"Swedish lawn-tractor racing champions. Their engine maps are a closely guarded secret."},{id:"menagerie",team:"The Grass Menagerie",color:"#ff4f8b",codriver:"Yuki Tanaka",mechanic:"Kenji Mori",perk:"calm",voice:{lang:"en-US",rate:1.18,pitch:1.15},bio:"Mountain-pass veterans. Unflappable, even when you are sideways into a ditch."}],We=Object.fromEntries(Ih.map(s=>[s.id,s]));var Wn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Sf(s,t){let e=s.prototype;e.garageEntry=function(){let i=this.app.profile;return i.garage[this.gv||i.current]||this.app.currentEntry()},e.perfStats=function(i,r){let a=We[this.app.profile.crew],o=Qi(i,r,a),l=Qi(i,{mods:{},tune:{}},null),c=(h,u,d,f,m)=>`<div class="pstat"><span>${h}</span><i><b style="width:${Math.min(100,d/f*100)}%"></b><u style="width:${Math.min(100,u/f*100)}%"></u></i><em>${m(u)}</em></div>`;return`<div class="pstats">
      ${c("Top speed",o.vTop*3.6,l.vTop*3.6,130,h=>h.toFixed(0)+" km/h")}
      ${c("Acceleration",o.F0/o.m,l.F0/l.m,8,h=>h.toFixed(2)+" m/s\xB2")}
      ${c("Grip",o.grip,l.grip,1.4,h=>(h*100).toFixed(0)+"%")}
      ${c("Braking",o.brakeF/o.m,l.brakeF/l.m,13,h=>h.toFixed(1)+" m/s\xB2")}
      ${c("Weight",1e3-o.m,1e3-l.m,1e3,()=>o.m.toFixed(0)+" kg")}
      ${c("Durability",o.durability,l.durability,3,h=>(h*100).toFixed(0)+"%")}
      ${c("Boost",o.boostDur,l.boostDur,8,h=>h.toFixed(1)+" s")}
    </div>`},e.prRating=function(i,r){let a=Qi(i,r||{mods:{},tune:{}},We[this.app.profile.crew]);return Math.round(a.vTop*3.6*2.2+a.F0/a.m*28+a.grip*90+a.brakeF/a.m*6+a.durability*25+a.boostDur*4)},e.prBadge=function(i,r){let a=this.prRating(i,r.setup),o=a>=420?"S":a>=380?"A":a>=340?"B":a>=300?"C":"D",l=r.stats||{};return`<p class="meta"><span class="pr pr${o}">${o} \xB7 PR ${a}</span> \xB7 \u{1F6E3} ${(l.km||0).toFixed(1)} km \xB7 ${l.stages||0} stages \xB7 ${l.wins||0} wins</p>`},e.s_garage=function(){let i=this.app.profile,r=this.garageEntry(),a=me[r.id];this.gtab=this.gtab||"perf";let l=Object.values(i.garage).filter(u=>t.includes(me[u.id].cls)).map(u=>`<button class="veh-chip ${u.id===r.id?"sel":""}" data-a="gsel" data-v="${u.id}">${On.find(d=>d.id===me[u.id].cls).icon} ${Wn(me[u.id].name)}</button>`).join(""),c=[["perf","\u2699\uFE0F Performance"],["tyres","\u{1F6DE} Tyres"],["tune","\u{1F39B}\uFE0F Tuning"],["paint","\u{1F3A8} Paint & Parts"],["dealer","\u{1F3EA} Dealer"],["share","\u{1F517} Share Build"]].map(([u,d])=>`<button class="tab ${this.gtab===u?"sel":""}" data-a="gtab" data-v="${u}">${d}</button>`).join(""),h="";return this.gtab==="perf"?h=this.g_perf(r,a):this.gtab==="tyres"?h=this.g_tyres(r):this.gtab==="tune"?h=this.g_tune(r):this.gtab==="paint"?h=this.g_paint(r,a):this.gtab==="dealer"?h=this.g_dealer():h=this.g_share(r,a),`<div class="panel left wide garage">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>Garage</h1><div class="credits">\u{1F4B0} ${i.credits.toLocaleString()} cr</div></div>
      <div class="veh-list">${l}</div>
      <div class="gtop"><div><h2 class="vname">${Wn(a.name)}</h2><p class="meta">${Wn(a.desc)}</p>
        <p class="meta">${a.drive} \xB7 ${a.engine==="electric"?"Electric":"Petrol"} \xB7 ${a.mass} kg \xB7 Boost: ${a.boost==="regen"?"Regen (brake & downhill)":a.boost==="mulch"?"Mulch (cut grass)":"Nitro"}</p>
        ${this.prBadge(a,r)}
        ${i.current===r.id?'<span class="badge">\u2605 Your active vehicle</span>':`<button class="mini" data-a="gactive" data-v="${r.id}">Make active</button>`}</div>
        ${this.perfStats(a,r.setup)}</div>
      <div class="tabs">${c}</div>
      <div class="tabbody">${h}</div>
    </div>`},e.g_perf=function(i){let r=this.app.profile,a=i.setup.mods;return`<div class="parts">${So.map(o=>{let l=a[o.key]||0,c=o.prices[l],h=[0,1,2].map(u=>`<i class="${u<l?"on":""}"></i>`).join("");return`<div class="part"><div class="pi">${o.icon}</div><div class="pn"><b>${o.name}</b><div class="pips">${h}</div>
        <small>${l<3?"Next: "+o.desc[l]:"Maxed: "+o.desc[2]}</small></div>
        ${l<3?`<button class="buy ${r.credits>=c?"":"no"}" data-a="gbuy" data-v="${o.key}">${c.toLocaleString()} cr</button>`:'<span class="maxed">MAX</span>'}
        ${l>0?`<button class="mini ghost" data-a="gsell" data-v="${o.key}" title="Sell back one level for half price">\u2212</button>`:""}</div>`}).join("")}</div>`},e.g_tyres=function(i){let r=this.app.profile,a=i.tyres||["stock"],o=i.setup.mods.tyreType||"stock";return`<p class="meta">Pick the right rubber for each world: gravel for Scotland & Kenya, slicks for Japan, studs for Sweden, turf for golf-course stages.</p>
      <div class="parts">${Pr.map(l=>{let c=a.includes(l.key);return`<div class="part ${o===l.key?"cur":""}"><div class="pi">\u{1F6DE}</div><div class="pn"><b>${l.name}</b><small>${l.desc}</small></div>
        ${o===l.key?'<span class="maxed">FITTED</span>':c?`<button class="buy" data-a="gfit" data-v="${l.key}">Fit</button>`:`<button class="buy ${r.credits>=l.price?"":"no"}" data-a="gtyre" data-v="${l.key}">${l.price} cr</button>`}</div>`}).join("")}</div>`},e.g_tune=function(i){let r=i.setup.tune;return`<p class="meta">Tuning is free. Changes apply from your next stage.</p>${bf.map(a=>{let o=r[a.key]??(a.key==="bias"?.62:0);return`<label class="tune"><b>${a.name}</b><input type="range" min="${a.min}" max="${a.max}" step="${a.step}" value="${o}" data-c="gtune" data-k="${a.key}"><span class="tl"><em>${a.left}</em><em>${a.right}</em></span></label>`}).join("")}<button class="mini" data-a="gtunereset">Reset to default</button>`},e.g_paint=function(i,r){let a=i.look,o=c=>`<div class="swrow"><span>${{body:"Body",accent:"Accent / decals",seat:"Seats",roof:"Roof / canopy",helmet:"Helmet",suit:"Race suit"}[c]}</span><div class="sws">${Ai.map(h=>`<button class="sw ${String(a[c]||"").toLowerCase()===h?"sel":""}" style="background:${h}" data-a="gpaint" data-v="${c}|${h}"></button>`).join("")}<input type="color" value="${/^#[0-9a-f]{6}$/i.test(a[c]||"")?a[c]:"#ffffff"}" data-c="gcolor" data-k="${c}"></div></div>`,l=(c,h,u)=>`<select data-c="glook" data-k="${c}">${h.map(d=>`<option value="${d}" ${String(a[c])===String(d)?"selected":""}>${u&&u[d]||d}</option>`).join("")}</select>`;return`${["body","accent","seat","roof","helmet","suit"].map(o).join("")}
      <div class="grid2">
        <label>Rims ${l("rims",Eo.map(c=>c.key),Object.fromEntries(Eo.map(c=>[c.key,c.name])))}</label>
        <label>Rim style <select data-c="glook" data-k="rimStyle">${zd.map((c,h)=>`<option value="${h}" ${+a.rimStyle===h?"selected":""}>${c}</option>`).join("")}</select></label>
        <label>Livery ${l("decal",uh,Mf)}</label>
        <label>Race number <input type="number" min="0" max="99" value="${a.number??7}" data-c="glook" data-k="number"></label>
        <label>Accessory ${l("accessory",dh,wf)}</label>
        <label>Underglow ${l("underglow",Object.keys(Th),Th)}</label>
        <label>Headlights ${l("headlight",Object.keys(Ah),Ah)}</label>
        <label>Horn (H key / L3) ${l("horn",Object.keys(Rh),Rh)} <button class="mini ghost" data-a="ghorn">\u{1F50A} Test</button></label>
        <label>Boost flame colour ${l("flame",Object.keys(Ch),Ch)}</label>
        <label>&nbsp;<button class="mini" data-a="grandom">\u{1F3B2} Randomise look</button> <button class="mini ghost" data-a="glookreset">Reset</button></label>
      </div>`},e.g_dealer=function(){let i=this.app.profile;return`<p class="meta">More classes arrive later in development. Owned vehicles keep their own upgrades and paint.</p><div class="dealer">${Gs.filter(a=>t.includes(a.cls)).map(a=>{let o=!!i.garage[a.id];return`<div class="dcard ${this.preview===a.id?"sel":""}"><b>${On.find(l=>l.id===a.cls).icon} ${Wn(a.name)}</b><small>${Wn(a.desc)}</small>
        <div class="dstats">${a.top} km/h \xB7 ${a.drive} \xB7 ${a.mass} kg \xB7 PR ${this.prRating(a)}</div>
        <div class="drow"><button class="mini ghost" data-a="gpreview" data-v="${a.id}">\u{1F441} View</button>${o?'<span class="maxed">OWNED</span>':`<button class="buy ${i.credits>=a.price?"":"no"}" data-a="gbuyveh" data-v="${a.id}">${a.price.toLocaleString()} cr</button>`}</div></div>`}).join("")}</div>`},e.g_share=function(i,r){let a="TB1-"+btoa(unescape(encodeURIComponent(JSON.stringify({id:i.id,tune:i.setup.tune,look:i.look,tyre:i.setup.mods.tyreType}))));return`<p class="meta">Share your paint job and tuning setup with friends. Codes carry the look and tuning; performance parts still have to be bought.</p>
      <label>Your build code for ${Wn(r.name)}<textarea readonly class="code">${a}</textarea></label>
      <button class="mini" data-a="gcopy">\u{1F4CB} Copy code</button>
      <label>Paste a build code<textarea class="code" id="importcode" placeholder="TB1-..."></textarea></label>
      <button class="mini" data-a="gimport">\u2B07 Apply code</button>`};let n=function(){let i=this.el.querySelector(".panel"),r=i?i.scrollTop:0;this.go(this.screen);let a=this.el.querySelector(".panel");a&&(a.scrollTop=r)};e.rerender=n,e.a_gtab=function(i){this.gtab=i,this.preview=null,this.rerender()},e.a_gsel=function(i){this.gv=i,this.preview=null,this.rerender()},e.a_gactive=function(i){this.app.profile.current=i,this.q.vehicle=i,this.app.save(),this.rerender()},e.a_gbuy=function(i){let r=this.app.profile,a=this.garageEntry(),o=So.find(h=>h.key===i),l=a.setup.mods[i]||0;if(l>=3)return;let c=o.prices[l];if(r.credits<c)return this.toast("Not enough credits \u2014 race some more stages!");r.credits-=c,a.setup.mods[i]=l+1,this.app.save(),this.app.audio.cash(),this.toast(`${o.name} upgraded to level ${l+1}`),this.rerender()},e.a_gsell=function(i){let r=this.app.profile,a=this.garageEntry(),o=So.find(c=>c.key===i),l=a.setup.mods[i]||0;l<=0||(r.credits+=Math.round(o.prices[l-1]/2),a.setup.mods[i]=l-1,this.app.save(),this.rerender())},e.a_gtyre=function(i){let r=this.app.profile,a=this.garageEntry(),o=Pr.find(l=>l.key===i);if(r.credits<o.price)return this.toast("Not enough credits");r.credits-=o.price,a.tyres=[...new Set([...a.tyres||["stock"],i])],a.setup.mods.tyreType=i,this.app.save(),this.app.audio.cash(),this.rerender()},e.a_gfit=function(i){let r=this.garageEntry();r.setup.mods.tyreType=i,this.app.save(),this.rerender()},e.c_gtune=function(i,r){let a=this.garageEntry();a.setup.tune[r.dataset.k]=+i,this.app.save();let o=this.el.querySelector(".pstats");o&&(o.outerHTML=this.perfStats(me[a.id],a.setup))},e.a_gtunereset=function(){let i=this.garageEntry();i.setup.tune={gearing:0,stiff:0,lock:0,bias:.62,handbrake:0,ride:0},this.app.save(),this.rerender()},e.a_gpaint=function(i){let[r,a]=i.split("|"),o=this.garageEntry();o.look={...o.look,[r]:a},this.app.save(),this.rerender()},e.c_gcolor=function(i,r){let a=this.garageEntry();a.look={...a.look,[r.dataset.k]:i},this.app.save()},e.c_glook=function(i,r){let a=this.garageEntry(),o=r.dataset.k;a.look={...a.look,[o]:o==="rimStyle"||o==="number"?Math.max(0,Math.min(99,+i||0)):i},this.app.save()},e.a_grandom=function(){let i=this.garageEntry(),r=a=>a[Math.floor(Math.random()*a.length)];i.look={...i.look,body:r(Ai),accent:r(Ai),seat:r(Ai),roof:r(Ai),helmet:r(Ai),suit:r(Ai),rims:r(Eo).key,rimStyle:Math.floor(Math.random()*5),decal:r(uh),number:Math.floor(Math.random()*99)+1,accessory:r(dh)},this.app.save(),this.rerender()},e.a_glookreset=function(){let i=this.garageEntry();i.look=eo(i.id).look,this.app.save(),this.rerender()},e.a_ghorn=function(){let i=this.garageEntry(),r={cart:"beep",mower:"toot",kart:"beep",atv:"honk",utv:"honk",buggy:"duck",tuktuk:"toot",kei:"honk",scooter:"duck",monster:"truck"},a=i.look.horn&&i.look.horn!=="auto"?i.look.horn:r[me[i.id].cls];this.app.audio._hornT=0,this.app.audio.horn(a)},e.a_gpreview=function(i){this.preview=i,this.rerender()},e.a_gbuyveh=function(i){let r=this.app.profile,a=me[i];if(!r.garage[i]){if(r.credits<a.price)return this.toast("Not enough credits");r.credits-=a.price,r.garage[i]=eo(i),this.gv=i,this.preview=null,this.app.save(),this.app.audio.cash(),this.toast(`${a.name} added to your garage!`),this.gtab="paint",this.rerender()}},e.a_gcopy=function(){let i=this.el.querySelector("textarea.code");i.select();try{navigator.clipboard.writeText(i.value)}catch{document.execCommand("copy")}this.toast("Build code copied")},e.a_gimport=function(){let i=(this.el.querySelector("#importcode").value||"").trim();try{let r=JSON.parse(decodeURIComponent(escape(atob(i.replace(/^TB1-/,""))))),a=this.app.profile.garage[r.id];if(!a)return this.toast(`You need to own the ${me[r.id]?.name||"vehicle"} to use this build.`);r.look&&(a.look={...a.look,...r.look}),r.tune&&(a.setup.tune={...a.setup.tune,...r.tune}),r.tyre&&(a.tyres||[]).includes(r.tyre)&&(a.setup.mods.tyreType=r.tyre),this.gv=r.id,this.app.save(),this.toast("Build applied!"),this.rerender()}catch{this.toast("That code did not work.")}},e.s_crew=function(){let i=this.app.profile;return`<div class="panel left wide">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>Pick Your Crew</h1></div>
      <p class="meta">Your co-driver calls the pace notes in their own voice. Your mechanic keeps the machine alive. Each crew brings one perk.</p>
      <div class="crews">${Ih.map(r=>`<div class="crew ${i.crew===r.id?"sel":""}" style="--cc:${r.color}">
        <div class="ch"><div class="av">${r.codriver.split(" ").filter(a=>/^[A-Z]/.test(a)).slice(0,2).map(a=>a[0]).join("")}</div><div><b>${Wn(r.team)}</b><small>Co-driver: ${Wn(r.codriver)}<br>Mechanic: ${Wn(r.mechanic)}</small></div></div>
        <div class="perk">\u2605 ${Lr[r.perk].name}: <span>${Lr[r.perk].desc}</span></div>
        <p>${Wn(r.bio)}</p>
        <div class="drow"><button class="mini ghost" data-a="crewvoice" data-v="${r.id}">\u{1F50A} Hear co-driver</button>${i.crew===r.id?'<span class="maxed">YOUR CREW</span>':`<button class="buy" data-a="crewpick" data-v="${r.id}">Sign crew</button>`}</div>
      </div>`).join("")}</div></div>`},e.a_crewpick=function(i){if(this.app.profile.champ&&this.app.profile.champ.active)return this.toast("You can't change crew mid-season.");this.app.profile.crew=i,this.app.save(),this.toast(`${We[i].team} signed!`),this.rerender()},e.a_crewvoice=function(i){let r=We[i],a=window.speechSynthesis;if(!a)return this.toast("Speech is not available in this browser.");a.cancel();let o=new SpeechSynthesisUtterance(`${r.codriver.split(" ")[0].replace(/"/g,"")} here. Left three into right two tightens. Caution! Jump. One hundred.`),l=a.getVoices();o.voice=l.find(c=>c.lang===r.voice.lang)||l.find(c=>c.lang&&c.lang.startsWith("en"))||null,o.rate=r.voice.rate,o.pitch=r.voice.pitch,a.speak(o)}}var Po={};Nf(Po,{DIFFICULTY:()=>Ri,POINTS:()=>Ef,POWER_POINTS:()=>Tf,REPAIR_MIN:()=>Af,SEASON_LEN:()=>Lh,SERVICE_BUDGET:()=>Xs,TOURS:()=>Dh,classRefParams:()=>Uh,classify:()=>Ci,currentStageDef:()=>Dr,driverColor:()=>Ro,driverName:()=>Ur,driverTeam:()=>Hh,finishRally:()=>Oh,idealTime:()=>kh,leaderRef:()=>Gh,medalTargets:()=>Io,newSeason:()=>Nh,rallyFinished:()=>zh,rallyStageIndices:()=>Rf,recordStage:()=>Bh,repairMinutes:()=>Co,rivalTimes:()=>kr,serviceDueAfter:()=>Fh,standingsList:()=>Ao,startRally:()=>To});var Ri=[{key:"rookie",name:"Rookie",base:1.3,restarts:!0,desc:"Relaxed rivals. Restarts allowed."},{key:"amateur",name:"Amateur",base:1.19,restarts:!0,desc:"A fair fight. Restarts allowed."},{key:"pro",name:"Pro",base:1.11,restarts:!1,desc:"Fast, tidy rivals. No restarts."},{key:"legend",name:"Legend",base:1.055,restarts:!1,desc:"Near-perfect rivals. Upgrades needed. No restarts."}],Lh=[{key:3,name:"Short",desc:"3 stages per rally \xB7 ~40 min season"},{key:5,name:"Standard",desc:"5 stages per rally \xB7 ~1 hr season"},{key:10,name:"Long",desc:"10 stages per rally \xB7 ~2.5 hr season"},{key:20,name:"Full",desc:"All 20 stages of every rally \xB7 the full 100"}],Dh=[{key:"classic",name:"Classic",desc:"5 rallies: Scotland, Florida, Sweden, Kenya, Japan"},{key:"new",name:"New Worlds",desc:"10 rallies: Australia \u2192 Norway"},{key:"world",name:"World Tour",desc:"All 15 rallies"}],Ef=[25,18,15,12,10,8,6,4,2,1],Tf=[5,4,3,2,1],wy=[600,460,390,330,290,250,215,185,160,140,120,100,85],My=[4e3,3e3,2400,2e3,1600,1300,1050,850,650,500,400,300,200],Xs=30,Af={engine:40,tyres:6,steer:22,susp:30,body:15},Sy=[{name:'Gordon "Gopher" Fairweather',team:"Bunker Hill Motorsport",color:"#2a5db0",fav:"scotland"},{name:"Marguerite Ostrander",team:"Pine Valley Pensioners",color:"#ff7a3d",fav:"florida"},{name:"Tadashi Kurosawa",team:"Touge Turf Club",color:"#ff4f8b",fav:"japan"},{name:"Ingrid Halvorsen",team:"Nordic Clippers",color:"#ffd21a",fav:"sweden"},{name:"Juma Otieno",team:"Rift Valley Rallying",color:"#e24a2b",fav:"kenya"},{name:"Billy-Ray Puckett",team:"Gator Bait Racing",color:"#39b54a",fav:"florida"},{name:"Fiona MacLeod",team:"Tartan Turbo",color:"#1a2a6a",fav:"scotland"},{name:'Pedro "Putt" Alvarez',team:"Hole-in-One Racing",color:"#c8102e",fav:"kenya"},{name:"Henrietta Clump",team:"Clump & Daughters",color:"#7a2ad8",fav:"sweden"},{name:'Lars "Lawnboy" Eklund',team:"Sn\xF6plog Sport",color:"#1fa3d6",fav:"sweden"},{name:"Akira Shibata",team:"Sakura Speed",color:"#d4af37",fav:"japan"},{name:"Doris Wexley",team:"Bingo Night Racing",color:"#40e0d0",fav:"florida"}];function Rf(s,t=20){if(s>=t)return[...Array(t).keys()];let e=[];for(let n=0;n<s;n++)e.push(Math.round(n*(t-1)/(s-1||1)));return[...new Set(e)]}var Ph=new Map;function kh(s,t){let e=s.id+":"+t.vTop.toFixed(2)+":"+t.grip.toFixed(3)+":"+(t.F0/t.m).toFixed(2)+":"+s.weather;if(Ph.has(e))return Ph.get(e);let n=Ir(s),i=9.81,r=Ve[s.surface],a=_n[s.weather]||_n.clear,o=r.mu*a.grip*t.grip*.95,l=n.startIdx,c=n.finishIdx,h=c-l+1,u=new Float32Array(h);for(let x=0;x<h;x++){let p=Math.abs(n.kap[l+x]);u[x]=Math.min(t.vTop,p>1e-4?Math.sqrt(o*i/p):t.vTop)}u[0]=0;let d=t.F0/t.m;for(let x=0;x<h-1;x++){let p=u[x]/t.vTop,g=p<.3?1:Math.pow(kt((1-p)/.7,0,1),.55),v=(n.py[l+x+1]-n.py[l+x])/ue,y=Math.min(d*g,o*i)-(r.rr+v)*i-t.drag*u[x]*u[x]/t.m;u[x+1]=Math.min(u[x+1],Math.sqrt(Math.max(.5,u[x]*u[x]+2*Math.max(.2,y)*ue)))}let f=Math.min(t.brakeF/t.m,o*i)*.9;for(let x=h-2;x>=0;x--)u[x]=Math.min(u[x],Math.sqrt(u[x+1]*u[x+1]+2*f*ue));let m=0;for(let x=0;x<h-1;x++)m+=ue/Math.max(.5,(u[x]+u[x+1])/2);return Ph.set(e,m),m}function Uh(s){let t=Gs.find(e=>e.cls===s&&e.price===0)||Gs.find(e=>e.cls===s);return Qi(t,{mods:{},tune:{}},null)}function Nh(s){let t=Mr(`season:${Date.now()}`),e=new Ge(t),n=Sy.map((a,o)=>({id:"ai"+o,...a,skill:+(.15+e.next()*.85).toFixed(3)})).sort(()=>e.next()-.5).slice(0,11),i=Hn.map(a=>a.id),r=s.tour==="world"?i:s.tour==="new"?i.filter(a=>!vh.includes(a)):vh.slice();return{active:!0,seed:t,tour:s.tour||"classic",cls:s.cls,vehicle:s.vehicle,crew:s.crew,diff:s.diff,len:s.len,order:r,round:0,rivals:n,standings:Object.fromEntries([["you",0],...n.map(a=>[a.id,0])]),rally:null,history:[],started:Date.now()}}function To(s){let t=s.order[s.round];return s.rally={world:t,stages:Rf(s.len,Ws(t)),next:0,totals:Object.fromEntries([["you",0],...s.rivals.map(e=>[e.id,0])]),results:[],damage:{engine:0,tyres:0,steer:0,susp:0,body:0},penalties:0,dnf:{}},s.rally}function Dr(s){let t=s.rally;if(!t)return null;let e=Gn(t.world,t.stages[t.next]);return e.power=t.next===t.stages.length-1,e}function Fh(s,t){let e=s.rally,n=s.len<=3?1:2;return t<e.stages.length&&t%n===0}function kr(s,t){let e=Ri.find(a=>a.key===s.diff)||Ri[1],n=kh(t,Uh(s.cls)),i=new Ge(Mr(`${s.seed}:${t.id}`)),r={};for(let a of s.rivals){let o=e.base*(1+(1-a.skill)*.1)*(1-.012*s.round);a.fav===t.world&&(o*=.98),o*=1+(i.next()+i.next()+i.next()-1.5)*.03;let l=n*o;i.chance(.07)&&(l+=i.range(5,25)),i.chance(.006)&&(l+=300),r[a.id]=l}return r}function Ci(s){return Object.entries(s).map(([t,e])=>({id:t,t:e})).sort((t,e)=>t.t-e.t)}function Bh(s,t,e){let n=s.rally,i=kr(s,t);i.you=e;for(let[c,h]of Object.entries(i))n.totals[c]+=h;let r=Ci(i),a=r.findIndex(c=>c.id==="you")+1,o={def:{id:t.id,name:t.name,index:t.index,world:t.world,power:t.power},times:i,pos:a};n.results.push(o),n.next++;let l=wy[a-1]||60;return l+=Math.round(t.length/10),{res:o,cls:r,pos:a,credits:l}}function zh(s){return s.rally&&s.rally.next>=s.rally.stages.length}function Oh(s){let t=s.rally,e=Ci(t.totals),n={};e.forEach((c,h)=>{n[c.id]=Ef[h]||0});let i=t.results[t.results.length-1];Ci(i.times).slice(0,5).forEach((c,h)=>{n[c.id]=(n[c.id]||0)+Tf[h]});for(let[c,h]of Object.entries(n))s.standings[c]=(s.standings[c]||0)+h;let a=e.findIndex(c=>c.id==="you")+1,o=My[a-1]||150;s.history.push({world:t.world,pos:a,points:n.you||0,time:t.totals.you}),s.rally=null,s.round++;let l=s.round>=s.order.length;return l&&(s.active=!1),{overall:e,pts:n,pos:a,credits:o,seasonOver:l}}function Ao(s){return Object.entries(s.standings).map(([t,e])=>({id:t,p:e})).sort((t,e)=>e.p-t.p)}function Ur(s,t,e="You"){return t==="you"?e:s.rivals.find(n=>n.id===t)?.name||t}function Hh(s,t){return s.rivals.find(e=>e.id===t)?.team||""}function Ro(s,t){return s.rivals.find(e=>e.id===t)?.color||"#c8f03c"}function Co(s,t){let e=t==="repair"?.65:1,n={};for(let[i,r]of Object.entries(Af))n[i]=Math.ceil(Math.abs(s[i]||0)*r*e);return n}function Io(s,t="cart"){let e=kh(s,Uh(t));return{gold:e*1.1,silver:e*1.2,bronze:e*1.32}}function Gh(s,t){let e=kr(s,t),n=Math.min(...Object.values(e)),i=Ir(t),r=i.finishIdx-i.startIdx;return{time:n,splits:i.splits.map(a=>n*(a-i.startIdx)/r*1.03)}}var cn=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Nr=s=>s+(["th","st","nd","rd"][s%100>10&&s%100<14?0:s%10<4?s%10:0]||"th");function Cf(s,t){let e=s.prototype;e.champ=function(){return this.app.profile.champ&&this.app.profile.champ.active?this.app.profile.champ:null},e.s_champ=function(){let n=this.champ();return n?this.champHub(n):this.champSetup()},e.champSetup=function(){let n=this.app.profile,i=this.cs=this.cs||{cls:"cart",diff:"amateur",len:5,vehicle:null,tour:"classic"};i.tour=i.tour||"classic";let r=Object.keys(n.garage).filter(u=>me[u].cls===i.cls);r.includes(i.vehicle)||(i.vehicle=r[0]||null);let a=We[n.crew],o=On.filter(u=>t.includes(u.id)).map(u=>`<button class="opt ${i.cls===u.id?"sel":""}" data-a="cscls" data-v="${u.id}"><b>${u.icon} ${u.cup}</b><small>${u.name}</small></button>`).join(""),l=r.map(u=>`<button class="veh-chip ${i.vehicle===u?"sel":""}" data-a="csveh" data-v="${u}">${cn(me[u].name)}</button>`).join("")||`<p class="meta">You don't own a vehicle in this class yet \u2014 visit the Garage dealer.</p>`,c=Ri.map(u=>`<button class="opt ${i.diff===u.key?"sel":""}" data-a="csdiff" data-v="${u.key}"><b>${u.name}</b><small>${u.desc}</small></button>`).join(""),h=Lh.map(u=>`<button class="opt ${i.len===u.key?"sel":""}" data-a="cslen" data-v="${u.key}"><b>${u.name}</b><small>${u.desc}</small></button>`).join("");return`<div class="panel left wide champ">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>New Championship</h1></div>
      <p class="meta">Rally against 11 rival crews. The last stage of every rally is the <b>Power Stage</b> with bonus points. New-world rallies have 5 stages each.</p>
      <h3>Calendar</h3><div class="opts">${Dh.map(u=>`<button class="opt ${i.tour===u.key?"sel":""}" data-a="cstour" data-v="${u.key}"><b>${u.name}</b><small>${u.desc}</small></button>`).join("")}</div>
      <h3>Cup</h3><div class="opts">${o}</div>
      <h3>Vehicle</h3><div class="veh-list">${l}</div>
      <h3>Difficulty</h3><div class="opts four">${c}</div>
      <h3>Season length</h3><div class="opts four">${h}</div>
      <h3>Crew</h3><p class="meta">${a?`<b>${cn(a.team)}</b> \u2014 co-driver ${cn(a.codriver)} \xB7 \u2605 ${Lr[a.perk].name}`:"No crew signed"} <button class="mini ghost" data-a="nav" data-v="crew">Change</button> <small>(locked for the season)</small></p>
      <button class="go" data-a="csstart" ${i.vehicle?"":"disabled"}>START SEASON \u25B6</button>
    </div>`},e.a_cscls=function(n){this.cs.cls=n,this.rerender()},e.a_csveh=function(n){this.cs.vehicle=n,this.app.profile.current=n,this.rerender()},e.a_csdiff=function(n){this.cs.diff=n,this.rerender()},e.a_cslen=function(n){this.cs.len=+n,this.rerender()},e.a_cstour=function(n){this.cs.tour=n,this.rerender()},e.a_csstart=function(){let n=this.app.profile,i=this.cs;i.vehicle&&(n.champ=Nh({cls:i.cls,vehicle:i.vehicle,crew:n.crew,diff:i.diff,len:i.len,tour:i.tour}),To(n.champ),n.current=i.vehicle,this.app.save(),this.go("champ"))},e.champHub=function(n){let i=this.app.profile,r=n.rally,a=On.find(d=>d.id===n.cls),o=Ri.find(d=>d.key===n.diff),l=n.order.map((d,f)=>{let m=nn[d],x=n.history[f],p=x?`<span class="done">${Nr(x.pos)} \xB7 +${x.points} pts</span>`:f===n.round?'<span class="now">\u25B6 NOW</span>':'<span class="up">upcoming</span>';return`<div class="cal ${f===n.round?"cur":""}" style="--acc:${m.accent}">${Mn(d)}<b>${m.name}</b><small>${m.rally}</small>${p}</div>`}).join(""),c="";if(r){let d=nn[r.world],f=r.stages.map((y,_)=>{let T=r.results[_],M=this.stageName(r.world,y);return`<div class="srow ${_===r.next?"next":""}"><span>SS${_+1}${_===r.stages.length-1?" \u26A1":""}</span><b>${cn(M)}</b><em>${T?`${Nr(T.pos)} \xB7 ${Ie(T.times.you)}`:_===r.next?"next":""}</em></div>`}).join(""),m=Ci(r.totals),x=m[0]?.t||0,p=r.next>0?this.classTable(n,m,x,6):'<p class="meta">No stages run yet.</p>',g=Dr(n),v=Object.entries(r.damage).filter(([y,_])=>Math.abs(_)>.02).map(([y,_])=>`${y} ${(Math.abs(_)*100).toFixed(0)}%`).join(" \xB7 ")||"none";c=`<div class="cols2"><div><h3>${Mn(r.world,"flagimg sm")} ${d.rally} \u2014 Stages</h3><div class="slist">${f}</div>
        <p class="meta">Damage carried: ${v}${r.penalties?` \xB7 Penalties: +${r.penalties}s`:""}</p></div>
        <div><h3>Rally Overall</h3>${p}</div></div>
        <button class="go" data-a="chdrive">\u25B6 DRIVE SS${r.next+1}: ${cn(g.name)}${g.power?" (POWER STAGE)":""}</button>`}let u=`<table class="ctab">${Ao(n).map((d,f)=>`<tr class="${d.id==="you"?"you":""}"><td>${f+1}</td><td><i style="background:${d.id==="you"?"#c8f03c":Ro(n,d.id)}"></i>${cn(Ur(n,d.id,i.name))}</td><td>${d.id==="you"?cn(We[n.crew]?.team||""):cn(Hh(n,d.id))}</td><td><b>${d.p}</b></td></tr>`).join("")}</table>`;return`<div class="panel left wide champ">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>${a.icon} ${a.cup}</h1><div class="credits">\u{1F4B0} ${i.credits.toLocaleString()} cr</div></div>
      <p class="meta">${o.name} \xB7 ${n.len} stages per rally \xB7 ${cn(me[n.vehicle].name)} \xB7 ${cn(We[n.crew]?.team||"")}</p>
      <div class="calendar">${l}</div>
      ${c}
      <h3>Championship Standings</h3>${u}
      <div class="btns left">${r&&r.next===0?'<button data-a="nav" data-v="garage">\u{1F527} Garage (upgrade before the rally)</button>':""}<button data-a="chabandon" class="danger">Abandon season</button></div>
    </div>`},e.stageName=function(n,i){return Ey(n,i)},e.classTable=function(n,i,r,a=10){let o=this.app.profile,l=i.findIndex(h=>h.id==="you"),c=i.slice(0,a);return l>=a&&c.push(i[l]),`<table class="ctab">${c.map(h=>{let u=i.indexOf(h);return`<tr class="${h.id==="you"?"you":""}"><td>${u+1}</td><td><i style="background:${h.id==="you"?"#c8f03c":Ro(n,h.id)}"></i>${cn(Ur(n,h.id,o.name))}</td><td>${Ie(h.t)}</td><td>${u===0?"":Ie(h.t-r,!0)}</td></tr>`}).join("")}</table>`},e.a_chdrive=function(){let n=this.champ();if(!n)return;let i=Dr(n),r=this.app.profile,a=r.garage[n.vehicle],o=n.rally,l=Gh(n,i),c=Ci(o.totals),h=c.findIndex(u=>u.id==="you")+1;this.app.startRace({stageDef:i,spec:me[a.id],setup:a.setup,look:a.look,crew:We[n.crew],damage:{...o.damage},reference:l,mode:"champ",posText:o.next>0?`Rally P${h} \xB7 SS${o.next+1}/${o.stages.length}`:`SS1/${o.stages.length}`,onFinish:u=>this.champFinished(u)})},e.a_chabandon=function(){confirm("Abandon this championship season? Progress will be lost.")&&(this.app.profile.champ=null,this.app.save(),this.go("champ"))},e.champFinished=function(n,i=!1){let r=this.champ();if(!r)return;let a=this.app.profile,o=r.rally,l=this.app.race.cfg.stageDef,c=n.time;if(i){let v=kr(r,l);c=Math.max(...Object.values(v))+60}o.damage=i?o.damage:{...n.damage};let h=Bh(r,l,c),u=We[r.crew]?.perk==="cash"?1.2:1,d=Math.round(h.credits*u);a.credits+=d,a.stats.stages++,a.stats.km+=l.length/1e3,h.pos===1&&a.stats.wins++;{let v=a.garage[r.vehicle];v&&(v.stats=v.stats||{},v.stats.km=(v.stats.km||0)+l.length/1e3,v.stats.stages=(v.stats.stages||0)+1,h.pos===1&&(v.stats.wins=(v.stats.wins||0)+1))}let f=a.bests[l.id];!i&&(!f||c<f.time)&&(a.bests[l.id]={time:c,splits:n.splits,vehicle:r.vehicle}),this.app.save(),this.app.race?.hud.show(!1);let m=nn[l.world],x=o.next,p=h.cls[0].t,g=Ci(o.totals);this.overlay.className="overlay on",this.overlay.innerHTML=`<div class="dialog results wide">
      <div class="rflag">${Mn(l.world,"flagimg lg")}</div>
      <h2>SS${x}: ${cn(l.name)}${l.power?" \u26A1":""}</h2><p class="meta">${m.rally}${i?' \xB7 <b style="color:#ff5a3c">RETIRED \u2014 time penalty applied</b>':""}</p>
      <div class="bigtime">${Ie(c)}</div><div class="pb">${Nr(h.pos)} ON STAGE \xB7 +${d} cr</div>
      <div class="cols2"><div><h3>Stage</h3>${this.classTable(r,h.cls,p,8)}</div><div><h3>Rally Overall</h3>${this.classTable(r,g,g[0].t,8)}</div></div>
      <div class="btns"><button data-a="chcontinue">Continue \u25B6</button></div></div>`,this.app.audio.cash()},e.a_chcontinue=function(){let n=this.champ();if(this.overlay.className="overlay",this.overlay.innerHTML="",this.app.endRace(),!n)return this.go("champ");let i=n.rally;if(zh(n))return this.rallyEnd();if(Fh(n,i.next))return this.svc=null,this.go("service");this.go("champ")},e.rallyEnd=function(){let n=this.app.profile.champ,i=this.app.profile,r=n.rally.world,a=nn[r],o=Oh(n),l=We[n.crew]?.perk==="cash"?1.2:1,c=Math.round(o.credits*l),h="";if(o.seasonOver){let u=Ao(n),d=u.findIndex(f=>f.id==="you")+1;d===1?(c+=15e3,i.stats.titles++,h=`<div class="trophy">\u{1F3C6}</div><h2>CHAMPION!</h2><p>You are the ${cn(On.find(f=>f.id===n.cls).cup)} champion! +15,000 cr bonus.</p>`):h=`<h2>Season complete</h2><p>You finished ${Nr(d)} in the championship.</p>`,h+=`<h3>Final Standings</h3><table class="ctab">${u.slice(0,12).map((f,m)=>`<tr class="${f.id==="you"?"you":""}"><td>${m+1}</td><td>${cn(Ur(n,f.id,i.name))}</td><td><b>${f.p}</b></td></tr>`).join("")}</table>`}else To(n);i.credits+=c,this.app.save(),this.go("champ"),this.overlay.className="overlay on",this.overlay.innerHTML=`<div class="dialog results wide">
      <div class="rflag">${Mn(r,"flagimg lg")}</div><h2>${a.rally} \u2014 Final</h2>
      <div class="pb">${Nr(o.pos)} OVERALL \xB7 +${o.pts.you||0} POINTS \xB7 +${c.toLocaleString()} cr</div>
      ${this.classTable(n,o.overall,o.overall[0].t,10)}
      ${h}
      <div class="btns"><button data-a="closeov">${o.seasonOver?"Finish":"Next Rally \u25B6"}</button></div></div>`,this.app.audio.cash()},e.a_closeov=function(){this.overlay.className="overlay",this.overlay.innerHTML="",this.go(this.champ()?"champ":"title")},e.s_service=function(){let n=this.champ(),i=n.rally,r=this.app.profile,a=r.garage[n.vehicle],o=We[n.crew],l=Co(i.damage,o?.perk);this.svc=this.svc||{fix:Object.fromEntries(Object.keys(l).map(p=>[p,l[p]>0])),tyre:a.setup.mods.tyreType||"stock"};let c=this.svc,h=c.tyre!==(a.setup.mods.tyreType||"stock")?3:0,u=Object.entries(c.fix).reduce((p,[g,v])=>p+(v?l[g]:0),0)+h,d=Math.max(0,u-Xs),f=Object.keys(l).map(p=>`<label class="svc ${l[p]?"":"ok"}"><input type="checkbox" data-c="svcfix" data-k="${p}" ${c.fix[p]?"checked":""} ${l[p]?"":"disabled"}><b>${{engine:"Engine / Motor",tyres:"Tyres & Wheels",steer:"Steering",susp:"Suspension",body:"Bodywork"}[p]}</b><span class="bar"><i style="width:${Math.abs(i.damage[p])*100}%"></i></span><em>${l[p]?l[p]+" min":"OK"}</em></label>`).join(""),m=(a.tyres||["stock"]).map(p=>`<option value="${p}" ${c.tyre===p?"selected":""}>${Pr.find(g=>g.key===p).name}</option>`).join(""),x=Dr(n);return`<div class="panel left champ">
      <div class="hdr"><h1>\u{1F527} Service Park</h1></div>
      <p class="meta">${cn(o?.mechanic||"Your mechanic")} has <b>${Xs} minutes</b>. Going over costs 10 s per minute late. ${o?.perk==="repair"?"\u2605 Pit Wizards: repairs 35% faster.":""}</p>
      ${f}
      <label>Tyres for the next stages (${Ve[x.surface].name} next) <select data-c="svctyre">${m}</select></label>
      <div class="svcsum ${d?"over":""}">Time used: <b>${u} / ${Xs} min</b>${d?` \xB7 Late by ${d} min \u2192 +${d*10}s penalty`:""}</div>
      <button class="go" data-a="svcdone">LEAVE SERVICE \u25B6</button></div>`},e.c_svcfix=function(n,i){this.svc.fix[i.dataset.k]=n,this.rerender()},e.c_svctyre=function(n){this.svc.tyre=n,this.rerender()},e.a_svcdone=function(){let n=this.champ(),i=n.rally,r=this.app.profile,a=r.garage[n.vehicle],o=this.svc,l=Co(i.damage,We[n.crew]?.perk),c=0;for(let[u,d]of Object.entries(o.fix))d&&(c+=l[u],i.damage[u]=0);o.tyre!==(a.setup.mods.tyreType||"stock")&&(c+=3,a.setup.mods.tyreType=o.tyre);let h=Math.max(0,c-Xs);h&&(i.totals.you+=h*10,i.penalties+=h*10),this.svc=null,this.app.save(),this.go("champ"),h&&this.toast(`Late out of service: +${h*10}s`)}}function Ey(s,t){return Gn(s,t).name}var Vh=["cart","mower","kart","atv","utv","buggy","tuktuk","kei","scooter","monster"],If={blizzard:"\u{1F328}\uFE0F",sandstorm:"\u{1F3DC}\uFE0F",hail:"\u{1F9CA}",monsoon:"\u{1F327}\uFE0F",heatwave:"\u{1F525}",mist:"\u{1F301}",rainbow:"\u{1F308}",aurora:"\u{1F30C}",windy:"\u{1F4A8}",dawn:"\u{1F305}",dusk:"\u{1F306}",clear:"\u2600\uFE0F",overcast:"\u2601\uFE0F",drizzle:"\u{1F326}\uFE0F",storm:"\u26C8\uFE0F",fog:"\u{1F32B}\uFE0F",golden:"\u{1F307}",haze:"\u{1F324}\uFE0F",safari:"\u2600\uFE0F",snowfall:"\u{1F328}\uFE0F",arctic:"\u2744\uFE0F",night:"\u{1F319}"},qs=class{constructor(t){this.app=t,this.el=document.createElement("div"),this.el.className="menu",t.uiRoot.appendChild(this.el),this.overlay=document.createElement("div"),this.overlay.className="overlay",t.uiRoot.appendChild(this.overlay),this.loader=document.createElement("div"),this.loader.className="loader",t.uiRoot.appendChild(this.loader),this.screen=null,this.q={world:"scotland",stage:0,weather:"default",vehicle:t.profile.current},this.el.addEventListener("click",e=>this._click(e)),this.overlay.addEventListener("click",e=>this._click(e)),this.el.addEventListener("change",e=>this._change(e)),this.overlay.addEventListener("change",e=>this._change(e));for(let e of[this.el,this.overlay])e.addEventListener("input",n=>this._slide(n))}showroomSpec(){if(!this.screen||this.screen==="results")return null;if(this.screen==="garage"&&this.preview)return{spec:me[this.preview],look:null,offset:.3};let t=this.screen==="quick"?this.q.vehicle:this.screen==="garage"?this.gv||this.app.profile.current:this.app.profile.current,e=this.app.profile.garage[t]||this.app.currentEntry();return e?{spec:me[e.id],look:e.look,offset:this.screen==="title"?.22:this.screen==="crew"?.33:.3}:null}go(t,e){if(this.screen=t,this.overlay.innerHTML="",this.overlay.className="overlay",!t){this.el.innerHTML="",this.el.style.display="none";return}this.el.style.display="";let n=this["s_"+t];this.el.innerHTML=n?n.call(this,e):"",this.el.scrollTop=0,this._after?.(),this._after=null}update(t){}loading(t,e){if(!t){this.loader.className="loader";return}let n=e?nn[e.world]:null,i=e?this.app.profile.bests[e.id]:null;this.loader.innerHTML=`<div class="ld"><div class="ldflag">${n?Mn(n.id,"flagimg lg"):""}</div><h2>${e?e.name:""}</h2><p>${n?n.rally:""} \xB7 ${e?(e.length/1e3).toFixed(2)+" km \xB7 "+Ve[e.surface].name+" \xB7 "+(_n[e.weather]?.name||""):""}</p>${e?`<div class="ldmap">${this.stageMap(e)}</div><p class="meta">${i?"Your record: "+Ie(i.time):"No record yet"}</p>`:""}<div class="spin"></div><p class="tip">${Pf[Math.floor(Math.random()*Pf.length)]}</p></div>`,this.loader.className="loader on"}_click(t){let e=t.target.closest("[data-a]");if(!e)return;let n=e.dataset.a,i=e.dataset.v;this.app.audio.click();let r=this["a_"+n];r&&r.call(this,i,e)}_change(t){let e=t.target;if(!e.dataset.c)return;let n=this["c_"+e.dataset.c];n&&n.call(this,e.type==="checkbox"?e.checked:e.value,e)}_slide(t){let e=t.target;if(e.type!=="range"||e.dataset.c!=="set")return;let n=e.dataset.k;this.app.settings[n]=+e.value,this.applySetting(n);let i=e.closest("label")?.querySelector("output");i&&(i.textContent=this.showVal(n,+e.value))}s_title(){let t=this.app.profile;return`<div class="title-screen">
      <div class="logo"><div class="l1">Off<span>Course</span>Rally</div><div class="l2">WORLD MOWER &amp; CART RALLY</div></div>
      <div class="main-menu">
        <button class="big" data-a="nav" data-v="quick">\u{1F3C1} Quick Race</button>
        <button class="big" data-a="nav" data-v="champ">\u{1F3C6} Championship <small>${t.champ&&t.champ.active?`Season in progress \xB7 Rally ${t.champ.round+1} of ${t.champ.order.length}`:"15 worlds \xB7 11 rival crews \xB7 Power Stages"}</small></button>
        <button class="big" data-a="nav" data-v="garage">\u{1F527} Garage &amp; Mods <small>parts \xB7 tyres \xB7 tuning \xB7 paint \xB7 dealer</small></button>
        <button class="big" data-a="nav" data-v="crew">\u{1F465} Pick Your Crew <small>${We[t.crew]?.team||"No crew signed"}</small></button>
        <button class="big" data-a="nav" data-v="settings">\u2699\uFE0F Settings</button>
        <button class="big" data-a="nav" data-v="about">\u2139\uFE0F About</button>
      </div>
      <div class="profile-chip">\u{1F4B0} ${t.credits.toLocaleString()} cr \xB7 ${me[t.current]?.name||""}</div>
      <div class="credit">Produced by Jack Orville Rose Jr.</div>
    </div>`}s_quick(){let t=this.q,e=this.app.profile,n=nn[t.world],i=nf(t.world),r=Hn.map(u=>`<button class="world-card ${u.id===t.world?"sel":""}" data-a="qworld" data-v="${u.id}" style="--acc:${u.accent}"><span class="wf">${Mn(u.id)}</span><b>${u.name}</b><small>${u.rally}</small></button>`).join(""),a=i.map((u,d)=>{let f=e.bests[u.id],m=(e.medals||{})[u.id];return`<button class="stage-row ${d===t.stage?"sel":""}" data-a="qstage" data-v="${d}"><span class="sn">${d+1}</span><span class="nm">${u.name}${u.expert?" <em>EXPERT</em>":""}</span><span class="meta">${(u.length/1e3).toFixed(2)} km \xB7 ${Ve[u.surface].name} \xB7 ${If[u.weather]||""}${u.weather2?"\u2192"+(If[u.weather2]||""):""}</span><span class="bt">${m?Ii[m]+" ":""}${f?Ie(f.time):""}</span></button>`}).join(""),o=Object.values(e.garage).filter(u=>Vh.includes(me[u.id].cls)).map(u=>{let d=me[u.id];return`<button class="veh-chip ${u.id===t.vehicle?"sel":""}" data-a="qveh" data-v="${u.id}">${On.find(f=>f.id===d.cls).icon} ${d.name}</button>`}).join(""),l=["default","changing",...Object.keys(_n)].map(u=>`<option value="${u}" ${t.weather===u?"selected":""}>${u==="default"?"Stage default":u==="changing"?"Changing (weather turns mid-stage)":_n[u].name}</option>`).join(""),c=i[t.stage],h=me[t.vehicle];return`<div class="panel left wide">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>Quick Race</h1><button class="mini" data-a="qrandom">\u{1F3B2} Random stage</button><div class="credits">${this.medalCount()}</div></div>
      <div class="world-row">${r}</div>
      <p class="blurb">${Mn(n.id,"flagimg sm")} <b>${n.rally}</b> \u2014 ${n.blurb}</p>
      <div class="cols">
        <div class="stage-list">${a}</div>
        <div class="side">
          <h3>${c.name}</h3>
          <p class="meta">Stage ${t.stage+1} of ${Ws(t.world)} \xB7 ${(c.length/1e3).toFixed(2)} km \xB7 ${Ve[c.surface].name}${c.expert?" \xB7 Expert":""}</p>
          ${this.stageMap(c)}
          ${this.medalLine(c)}
          <label>Weather &amp; time <select data-c="qwx">${l}</select></label>
          <h3>Vehicle</h3>
          <div class="veh-list">${o}</div>
          <p class="meta">${h.desc}</p>
          ${this.statBars(h)}
          <button class="go" data-a="qstart">START STAGE \u25B6</button>
        </div>
      </div>
    </div>`}stageMap(t){let e;try{e=Ir(t)}catch{return""}let n=Math.max(0,e.startIdx-8),i=Math.min(e.n-1,e.finishIdx+8),r=1e9,a=-1e9,o=1e9,l=-1e9,c=1e9,h=-1e9;for(let b=n;b<=i;b++)r=Math.min(r,e.px[b]),a=Math.max(a,e.px[b]),o=Math.min(o,e.pz[b]),l=Math.max(l,e.pz[b]),c=Math.min(c,e.py[b]),h=Math.max(h,e.py[b]);let u=300,d=170,f=12,m=Math.min((u-2*f)/(a-r||1),(d-2*f)/(l-o||1)),x=(u-(a-r)*m)/2,p=(d-(l-o)*m)/2,g=b=>`${(u-x-(e.px[b]-r)*m).toFixed(1)},${(p+(l-e.pz[b])*m).toFixed(1)}`,v=[];for(let b=n;b<=i;b+=3)v.push(g(b));let y=(b,w,I=5)=>{let[L,D]=g(b).split(",");return`<circle cx="${L}" cy="${D}" r="${I}" fill="${w}" stroke="#000" stroke-width="1.5"/>`},_=[],T=e.finishIdx-e.startIdx;for(let b=e.startIdx;b<=e.finishIdx;b+=4)_.push(`${((b-e.startIdx)/T*u).toFixed(1)},${(46-(e.py[b]-c)/Math.max(5,h-c)*40).toFixed(1)}`);let M=uo(e).filter(b=>b.i>=e.startIdx&&b.i<=e.finishIdx),A=M.filter(b=>b.mods.includes("hairpin")).length,R=e.crests.filter(b=>b.big&&b.i>=e.startIdx&&b.i<=e.finishIdx).length;return`<div class="smap"><svg viewBox="0 0 ${u} ${d}"><polyline points="${v.join(" ")}" fill="none" stroke="#0b130d" stroke-width="7" stroke-linejoin="round"/><polyline points="${v.join(" ")}" fill="none" stroke="#c8f03c" stroke-width="3" stroke-linejoin="round"/>${e.splits.map(b=>y(b,"#6aa0ff",4)).join("")}${y(e.startIdx,"#3aff4a")}${y(e.finishIdx,"#ff3a2a")}</svg>
      <svg class="elev" viewBox="0 0 ${u} 50" preserveAspectRatio="none"><polyline points="0,50 ${_.join(" ")} ${u},50" fill="rgba(200,240,60,.18)" stroke="#c8f03c" stroke-width="1.5"/></svg>
      <div class="smeta"><span>\u2195 ${(h-c).toFixed(0)} m climb range</span><span>\u21AA ${M.length} corners</span><span>H ${A} hairpins</span><span>\u2934 ${R} jumps</span></div></div>`}medalCount(){let t=Object.values(this.app.profile.medals||{});return`${Ii.gold} ${t.filter(e=>e==="gold").length} \xB7 ${Ii.silver} ${t.filter(e=>e==="silver").length} \xB7 ${Ii.bronze} ${t.filter(e=>e==="bronze").length} <small>/ ${ef}</small>`}medalLine(t){let e=me[this.q.vehicle]?.cls||"cart",n=Io(t,e);return`<div class="medals"><span>${Ii.gold} ${Ie(n.gold)}</span><span>${Ii.silver} ${Ie(n.silver)}</span><span>${Ii.bronze} ${Ie(n.bronze)}</span><small>${On.find(i=>i.id===e).name} targets</small></div>`}statBars(t){let e=(n,i)=>`<div class="stat"><span>${n}</span><i style="--v:${Math.max(4,Math.min(100,i))}%"></i></div>`;return`<div class="stats">${e("Top speed",(t.top-35)/60*100)}${e("Acceleration",(t.power-2.4)/3*100)}${e("Handling",(t.steer*.6+t.grip*.6-.6)*100)}${e("Toughness",t.durability/1.6*100)}${e("Off-road",t.offroad?85:40)}</div>`}settingsPanel(){let t=this.app.settings,e=this.stab||"sound",n=this.app,i=(u,d,f)=>`<option value="${d}" ${String(t[u])===String(d)?"selected":""}>${f}</option>`,r=(u,d,f,m)=>`<label>${d} <select data-c="set" data-k="${u}">${f.map(([x,p])=>i(u,x,p)).join("")}</select>${m?`<small>${m}</small>`:""}</label>`,a=(u,d)=>`<label class="chk"><input type="checkbox" ${t[u]?"checked":""} data-c="set" data-k="${u}"> ${d}</label>`,o=(u,d,f,m,x,p)=>`<label class="sld"><span>${d}</span><output>${this.showVal(u,t[u])}</output><input type="range" min="${f}" max="${m}" step="${x}" value="${t[u]}" data-c="set" data-k="${u}">${p?`<small>${p}</small>`:""}</label>`,l=(u,d,f)=>o(u,d,0,1,.05,f),c=[["sound","\u{1F50A} Sound"],["picture","\u{1F5A5}\uFE0F Picture"],["driving","\u{1F3AE} Driving"]].map(([u,d])=>`<button class="tab ${u===e?"sel":""}" data-a="stab" data-v="${u}" aria-pressed="${u===e}">${d}</button>`).join(""),h;return e==="sound"?h=`
      ${a("mute","Mute all sound")}
      ${l("volume","Everything")}
      ${l("vol_engine","Vehicle engine","Plays a short rev as you change it.")}
      ${l("vol_road","Tires, road and wind")}
      ${l("vol_ambient","Weather and surroundings")}
      ${l("vol_effects","Crashes, horn and start lights")}
      ${l("vol_menu","Menu sounds")}
      ${a("voice","Spoken co-driver pace notes")}
      ${l("voiceVol","Co-driver voice")}`:e==="picture"?h=`
      ${r("quality","World detail",[[2,"Ultra: dense grass, 4K shadows"],[1,"High: grass, soft shadows"],[0,"Performance: for older computers"]],n.race?"Grass and scenery change on the next stage. The rest of this page changes right away.":"")}
      ${r("scale","Resolution",[[1.25,"125%: sharpest"],[1,"100%"],[.75,"75%: faster"],[.5,"50%: fastest"]])}
      ${r("shadows","Shadows",[[2,"Soft"],[1,"Simple"],[0,"Off: faster"]])}
      ${a("glow","Glow and color effects (uses more graphics power)")}
      ${o("brightness","Brightness",.6,1.6,.05)}
      ${o("fov","Field of view",50,90,2,"Wider shows more of the road and feels faster.")}
      ${o("shake","Camera shake",0,1,.1)}
      ${r("fpsCap","Frame rate limit",[[0,"None"],[60,"60 FPS"],[30,"30 FPS: saves battery"]])}
      ${a("showFps","Show the frame rate")}
      <button class="mini wide" data-a="fullscreen">\u26F6 ${document.fullscreenElement?"Leave full screen":"Full screen"}</button>`:h=`
      ${n.race?"":`<label>Driver name <input type="text" maxlength="24" value="${(n.profile.name||"Driver").replace(/"/g,"")}" data-c="pname" class="txt"></label>`}
      ${r("units","Speed units",[["kmh","km/h"],["mph","mph"]])}
      ${r("noteTiming","Pace note timing",[[.8,"Late"],[1,"Normal"],[1.3,"Early"]])}
      ${r("touch","Touch controls",[["auto","Auto (show on touch screens)"],["on","Always on"],["off","Off"]],n.race?"Changes on the next stage.":"")}
      <h3>Controls</h3>
      <p class="meta">\u{1F3AE} Controller: ${n.input.padName?"connected \u2014 "+n.input.padName.slice(0,40):"none detected yet (press any button on it)"}<br>Menus: D-pad or left stick to move \xB7 left and right change a setting \xB7 A select \xB7 B back \xB7 Start pause.</p>
      <p class="meta">Keyboard: W/\u2191 throttle \xB7 S/\u2193 brake &amp; reverse \xB7 A/D or \u2190/\u2192 steer \xB7 Space handbrake \xB7 Shift boost \xB7 R reset to road (+5s) \xB7 C / V cycle 20 camera views \xB7 Esc pause.<br>Gamepad: RT (or A) throttle \xB7 LT (or X) brake/reverse \xB7 left stick steer \xB7 B or RB handbrake \xB7 LB boost \xB7 Y reset \xB7 Back/View camera \xB7 Start pause. Rumble on impacts.</p>`,`<div class="tabs">${c}</div><div class="setbody">${h}</div><button class="mini wide" data-a="sreset">\u21BA Reset ${e==="sound"?"sound":e==="picture"?"picture":"driving"} settings</button>`}showVal(t,e){return t==="fov"?`${e}\xB0`:`${Math.round(e*100)}%`}s_settings(){return`<div class="panel left settings">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>Settings</h1></div>
      ${this.settingsPanel()}
    </div>`}redrawSettings(t){let e=this.overlay.querySelector(".settings")||this.el.querySelector(".settings");if(!e)return;let n=e.querySelector(".hdr").outerHTML;e.innerHTML=n+this.settingsPanel(),e.scrollTop=0;let i=t&&e.querySelector(t),r=this.app.padnav;i&&r?.visible&&r.focus(i)}a_stab(t){this.stab=t,this.redrawSettings(`[data-a=stab][data-v=${t}]`)}a_sreset(){let t=to(),e=this.app.settings,n={sound:["mute","volume","vol_engine","vol_road","vol_ambient","vol_effects","vol_menu","voice","voiceVol"],picture:["quality","scale","shadows","glow","brightness","fov","shake","fpsCap","showFps"],driving:["units","noteTiming","touch"]}[this.stab||"sound"];for(let i of n)e[i]=t[i];for(let i of n)this.applySetting(i);this.app.save(),this.redrawSettings("[data-a=sreset]")}a_fullscreen(){let t=()=>this.redrawSettings("[data-a=fullscreen]");(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()||Promise.resolve()).then(t,()=>this.toast("Full screen needs a click or a key press. Try F11."))}a_psettings(){this.app.race&&(this.app.audio.hush(!0),this.app.audio.ctx?.resume(),this.overlay.className="overlay on",this.overlay.innerHTML=`<div class="dialog settings"><div class="hdr"><button class="back" data-a="psback" aria-label="Back to the pause menu">\u2039</button><h1>Settings</h1></div>${this.settingsPanel()}</div>`)}a_psback(){this.app.audio.stopPreview(),this.app.audio.hush(!1),window.speechSynthesis&&window.speechSynthesis.cancel(),this.showPause()}applySetting(t){let e=this.app,n=e.settings,i=e.race;if(t==="volume"||t==="mute"||t.startsWith("vol_")?e.audio.applySettings(n):t==="voice"||t==="voiceVol"||t==="mute"||(t==="units"?i?.hud.setUnits(n.units):["quality","scale","shadows","glow","brightness","fov","shake","showFps"].includes(t)&&e.applyVideo()),i){let r=i.codriver;r.enabled=n.voice!==!1&&!n.mute,r.voice.volume=(n.voiceVol??1)*n.volume,r.lead=r.lead0?r.lead0*n.noteTiming:r.lead}}previewSetting(t){let e=this.app,n=e.settings;if(t==="volume"||t==="vol_engine")e.audio.preview("engine",e.race?.cfg.spec||me[e.currentEntry().id]);else if(t==="vol_road")e.audio.preview("road",e.race?.cfg.spec||me[e.currentEntry().id]);else if(t==="vol_effects")e.audio.preview("effects");else if(t==="vol_menu")e.audio.preview("menu");else if(t==="voiceVol"&&window.speechSynthesis&&n.voice&&!n.mute){let i=window.speechSynthesis;i.cancel(),i.resume();let r=new SpeechSynthesisUtterance("Left four over crest");r.volume=n.voiceVol*n.volume,r.rate=1.1,i.speak(r)}}s_about(){return`<div class="panel left">
      <div class="hdr"><button class="back" data-a="nav" data-v="title">\u2039</button><h1>About</h1></div>
      <h2 class="about-logo">OffCourseRally</h2>
      <p>World Mower &amp; Cart Rally \u2014 a full 3D point-to-point rally game for golf carts, riding mowers and other unlikely machines. 150 procedurally built stages across 15 worlds, co-driver pace notes, damage, crews, mods and a championship.</p>
      <p class="credit-about">Produced by Jack Orville Rose Jr.</p>
      <p class="meta">Built with three.js. All 3D models, textures and sounds are generated in code.</p>
    </div>`}a_nav(t){this.go(t)}a_soon(t){this.toast(`${t} arrives in a later milestone.`)}a_qworld(t){this.q.world=t,this.q.stage=0,this.go("quick")}a_qstage(t){this.q.stage=+t,this.go("quick")}a_qveh(t){this.q.vehicle=t,this.app.profile.current=t,this.app.save(),this.go("quick")}c_qwx(t){this.q.weather=t}c_pname(t){this.app.profile.name=String(t).slice(0,24)||"Driver",this.app.save()}a_qrandom(){this.q.world=Hn[Math.floor(Math.random()*Hn.length)].id,this.q.stage=Math.floor(Math.random()*Ws(this.q.world)),this.go("quick")}c_set(t,e){let n=e.dataset.k,i=this.app.settings;if(i[n]=e.type==="checkbox"||isNaN(+t)||n==="units"?t:+t,this.applySetting(n),e.type==="range"){let r=e.closest("label")?.querySelector("output");r&&(r.textContent=this.showVal(n,i[n])),this.previewSetting(n)}this.app.save()}a_qstart(){let t=Gn(this.q.world,this.q.stage);if(this.q.weather==="changing"){let e=nn[t.world],n=e.weather.map(i=>i.v).filter(i=>i!==t.weather&&!["night","aurora"].includes(i));["night","aurora"].includes(t.weather)&&(t.weather="overcast"),t.weather2=n[Math.floor(Math.random()*n.length)]||"drizzle",t.changeAt=.3+Math.random()*.4}else this.q.weather!=="default"&&(t.weather=this.q.weather,t.weather2=null);this.lastQuick={...this.q},this.startStage(t,"quick")}startStage(t,e){let n=this.app.profile,i=n.garage[this.q.vehicle]||this.app.currentEntry(),r=n.bests[t.id];this.app.startRace({stageDef:t,spec:me[i.id],setup:i.setup,look:i.look,crew:We[n.crew],reference:r?{splits:r.splits,time:r.time}:null,mode:e,onFinish:a=>this.finished(a,e)})}finished(t,e){let n=this.app.profile,i=n.bests[t.stage.id],r=!i||t.time<i.time,a=Io(t.stage,me[this.q.vehicle]?.cls||"cart"),o=t.time<=a.gold?"gold":t.time<=a.silver?"silver":t.time<=a.bronze?"bronze":null;n.medals=n.medals||{};let l={gold:3,silver:2,bronze:1};o&&l[o]>(l[n.medals[t.stage.id]]||0)&&(n.medals[t.stage.id]=o),r&&(n.bests[t.stage.id]={time:t.time,splits:t.splits,vehicle:this.q.vehicle}),n.stats.stages++,n.stats.km+=t.stage.length/1e3;{let d=n.garage[this.q.vehicle];d&&(d.stats=d.stats||{},d.stats.km=(d.stats.km||0)+t.stage.length/1e3,d.stats.stages=(d.stats.stages||0)+1)}let c=Math.round((150+t.stage.length/20-t.penalty*10)*(We[n.crew]?.perk==="cash"?1.2:1));n.credits+=Math.max(50,c),this.app.save(),this.results={r:t,isBest:r,prev:i,earn:Math.max(50,c)},this.screen="results",this.app.race?.hud.show(!1),this.overlay.className="overlay on";let h=nn[t.stage.world],u=Object.entries(t.damage).map(([d,f])=>`<span class="dmgchip ${Math.abs(f)>.5?"bad":Math.abs(f)>.15?"mid":""}">${d} ${(Math.abs(f)*100).toFixed(0)}%</span>`).join("");this.overlay.innerHTML=`<div class="dialog results">
      <div class="rflag">${Mn(h.id,"flagimg lg")}</div>
      <h2>${t.stage.name}</h2><p class="meta">${h.rally} \xB7 Stage ${t.stage.index+1}</p>
      <div class="bigtime">${Ie(t.time)}</div>
      ${o?`<div class="medal-won">${Ii[o]} ${o.toUpperCase()} MEDAL</div>`:`<p class="meta">Bronze target: ${Ie(a.bronze)}</p>`}
      ${r?'<div class="pb">\u2605 NEW STAGE RECORD \u2605</div>':`<p class="meta">Record: ${Ie(i.time)} (${Ie(t.time-i.time,!0)})</p>`}
      <table class="rt"><tr><td>Driving time</td><td>${Ie(t.rawTime)}</td></tr><tr><td>Penalties</td><td>+${t.penalty.toFixed(0)}s (${t.resets} resets)</td></tr>
      ${t.splits.map((d,f)=>`<tr><td>Split ${f+1}</td><td>${Ie(d)}</td></tr>`).join("")}<tr><td>Credits earned</td><td>+${this.results.earn} cr</td></tr></table>
      <div class="dmgrow">${u}</div>
      <div class="btns"><button data-a="restart">\u21BB Restart</button><button data-a="nextstage">Next Stage \u25B6</button><button data-a="tomenu">Menu</button></div>
    </div>`,this.app.audio.cash()}a_restart(){let t=this.app.race?this.app.race.cfg.stageDef:null;if(this.overlay.className="overlay",this.overlay.innerHTML="",this.app.race&&(this.app.race.paused=!1),this.app.audio.ctx?.resume(),window.speechSynthesis&&(window.speechSynthesis.cancel(),window.speechSynthesis.resume()),this.app.race?.cfg.mode==="champ"){this.app.race.cfg.onFinish&&this.a_chdrive();return}t&&this.startStage(t,this.app.race?.cfg.mode||"quick")}a_nextstage(){let t=this.app.race.cfg.stageDef;this.q.world=t.world,this.q.stage=(t.index+1)%Ws(t.world),this.overlay.className="overlay",this.startStage(Gn(this.q.world,this.q.stage),"quick")}a_tomenu(){this.overlay.className="overlay",this.overlay.innerHTML="",this.app.audio.ctx?.resume(),window.speechSynthesis&&(window.speechSynthesis.cancel(),window.speechSynthesis.resume()),this.app.endRace(),this.go("quick")}togglePause(){let t=this.app.race;if(t){if(t.paused&&this.overlay.querySelector(".settings")){this.a_psback();return}t.paused=!t.paused,t.paused?(window.speechSynthesis&&window.speechSynthesis.pause(),this.showPause()):this.a_resume()}}showPause(){let t=this.app.race;if(!t)return;this.app.audio.ctx?.suspend(),this.overlay.className="overlay on";let e=t.cfg.mode==="champ",n=this.app.profile.champ,i=!e||Ri.find(r=>r.key===n?.diff)?.restarts;this.overlay.innerHTML=`<div class="dialog"><h2>Paused</h2><div class="btns col"><button data-a="resume">\u25B6 Resume</button>${i?'<button data-a="restart">\u21BB Restart Stage</button>':""}<button data-a="psettings">\u2699\uFE0F Settings</button><button data-a="camcycle">\u{1F3A5} ${this.app.race.rig.name()}</button>${e?'<button data-a="retire">\u{1F3F3} Retire from Stage (time penalty)</button>':'<button data-a="tomenu">\u2716 Quit to Menu</button>'}</div></div>`}a_retire(){let t=this.app.race;t&&(this.app.audio.ctx?.resume(),window.speechSynthesis&&window.speechSynthesis.cancel(),t.paused=!0,this.champFinished(t.result(),!0))}a_resume(){let t=this.app.race;t&&(t.paused=!1),this.overlay.className="overlay",this.overlay.innerHTML="",this.app.audio.ctx?.resume(),window.speechSynthesis&&window.speechSynthesis.resume()}a_camcycle(t,e){let n=this.app.race;if(!n)return;let i=n.rig.cycle();this.app.settings.camera=n.rig.mode,e.textContent=`\u{1F3A5} ${i}`}toast(t){let e=document.createElement("div");e.className="toast",e.textContent=t,this.app.uiRoot.appendChild(e),setTimeout(()=>e.classList.add("out"),1800),setTimeout(()=>e.remove(),2400)}};Sf(qs,Vh);Cf(qs,Vh);var Ii={gold:"\u{1F947}",silver:"\u{1F948}",bronze:"\u{1F949}"},Pf=["Tap the handbrake (Space) to flick the back end round hairpins.","Mowers recharge Mulch Boost by cutting grass off the racing line.","Golf carts regenerate boost while braking and rolling downhill.",'Listen to your co-driver: "Left 3" is quicker than "Left 1". "H" means hairpin.',"Jumps land smoother if you lift off the throttle before the crest.","Stuck? Press R to reset to the road \u2014 it costs 5 seconds.","Snowbanks in Sweden will catch you \u2014 lean on them, but not too hard.","Japanese guardrails are forgiving, cedar trees are not."];var Lo=class{constructor(t){this.app=t,this.cur=null,this.visible=!1,this.lastScreen=null,addEventListener("pointerdown",()=>this.hide(),!0)}hide(){this.visible=!1,this.cur&&this.cur.classList.remove("padfocus")}container(){let t=this.app.menu;return t.overlay.classList.contains("on")?t.overlay:this.app.race||t.el.style.display==="none"?null:t.el}items(t){return[...t.querySelectorAll("button:not([disabled]), select, input:not([type=color]):not([type=text]), [data-a].stage-row")].filter(e=>e.offsetParent!==null&&!e.closest(".touch"))}focus(t){this.cur&&this.cur.classList.remove("padfocus"),this.cur=t,t&&(t.classList.add("padfocus"),t.scrollIntoView({block:"nearest",inline:"nearest"}))}move(t,e){if(!this.cur||!e.includes(this.cur)){this.focus(e[0]);return}if(this.cur.closest(".settings")&&(t==="up"||t==="down")){let l=e.filter(h=>!h.classList.contains("tab")||h.classList.contains("sel")),c=l.indexOf(this.cur.classList.contains("tab")?l.find(h=>h.classList.contains("tab")):this.cur);this.focus(l[Math.max(0,Math.min(l.length-1,c+(t==="down"?1:-1)))]);return}let n=this.cur.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2,a=null,o=1/0;for(let l of e){if(l===this.cur)continue;let c=l.getBoundingClientRect(),h=c.left+c.width/2,u=c.top+c.height/2,d=h-i,f=u-r,m,x;if(t==="up"?(m=-f,x=Math.abs(d)):t==="down"?(m=f,x=Math.abs(d)):t==="left"?(m=-d,x=Math.abs(f)):(m=d,x=Math.abs(f)),m<=4)continue;let p=m+x*2.2;p<o&&(o=p,a=l)}a&&this.focus(a)}update(){let t=this.app.input,e=this.container();if(!e){this.cur&&this.hide();return}if(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=="range"&&document.activeElement.type!=="checkbox")return;let i=(this.app.menu.screen||"")+(e===this.app.menu.overlay?":ov":"")+e.childElementCount;i!==this.lastScreen&&(this.lastScreen=i,this.visible&&(this.cur=null));let r=this.items(e);if(!r.length)return;this.cur&&!r.includes(this.cur)&&(this.cur=null),this.visible&&!this.cur&&this.focus(r[0]);let a={ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"};for(let[o,l]of Object.entries(a)){if(!t.wasPressed(o))continue;this.visible=!0;let c=this.cur;if(c&&c.type==="range"&&(l==="left"||l==="right")){let h=+c.step||.1;c.value=Math.max(+c.min,Math.min(+c.max,+c.value+(l==="left"?-h:h))),c.dispatchEvent(new Event("change",{bubbles:!0}));continue}if(c&&c.tagName==="SELECT"&&(l==="left"||l==="right")){let h=c.options.length;c.selectedIndex=(c.selectedIndex+(l==="left"?h-1:1))%h,c.dispatchEvent(new Event("change",{bubbles:!0}));continue}this.move(l,r)}if(t.wasPressed("Enter"," "))if(this.visible=!0,!this.cur)this.focus(r[0]);else if(this.cur.tagName==="SELECT"){let o=this.cur.options.length;this.cur.selectedIndex=(this.cur.selectedIndex+1)%o,this.cur.dispatchEvent(new Event("change",{bubbles:!0}))}else this.cur.type==="checkbox"?(this.cur.checked=!this.cur.checked,this.cur.dispatchEvent(new Event("change",{bubbles:!0}))):this.cur.click();if(t.wasPressed("Backspace")){let o=this.app.menu;if(e===o.overlay){let l=e.querySelector("[data-a=psback]")||e.querySelector("[data-a=resume],[data-a=chcontinue],[data-a=closeov],[data-a=tomenu]");l&&l.click()}else{let l=e.querySelector(".back");l&&l.click()}}this.visible&&!this.cur&&this.focus(r[0])}};var Ty={uniforms:{tDiffuse:{value:null},vignette:{value:.32},sat:{value:1.1},contrast:{value:1.06},warm:{value:.02}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float vignette, sat, contrast, warm; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126,0.7152,0.0722));
      c.rgb = mix(vec3(l), c.rgb, sat); c.rgb = (c.rgb - 0.18) * contrast + 0.18; c.rgb *= vec3(1.0 + warm, 1.0, 1.0 - warm);
      vec2 d = vUv - 0.5; c.rgb *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = vec4(max(c.rgb, 0.0), c.a); }`},Vb="Produced by Jack Orville Rose Jr.",Wb="1.5.0",Wh=class{constructor(){this.scene=new si,this.scene.background=new ct(1714719),this.scene.fog=new Ps(1714719,14,40);let t=new Ns(14676223,3162160,1.6);this.scene.add(t);let e=new Ji(16773341,2.6);e.position.set(5,8,6),e.castShadow=!0,e.shadow.mapSize.set(1024,1024);let n=e.shadow.camera;n.left=n.bottom=-5,n.right=n.top=5,this.scene.add(e);let i=new Ji(10473727,1.2);i.position.set(-6,4,-6),this.scene.add(i);let r=new ut(new ye(3.4,3.6,.2,48),new Te({color:2899504,roughness:.6}));r.position.y=-.1,r.receiveShadow=!0,this.scene.add(r);let a=new ut(new ks(3.45,.04,8,64),new he({color:13168700}));a.rotation.x=Math.PI/2,a.position.y=.01,this.scene.add(a);let o=new ut(new ri(40,32),new Ye({color:2771500}));o.rotation.x=-Math.PI/2,o.position.y=-.2,o.receiveShadow=!0,this.scene.add(o),this.turn=new se,this.scene.add(this.turn),this.camera=new Oe(40,1,.1,200),this.angle=.6,this.model=null,this.key=""}show(t,e){let n=t.id+JSON.stringify(e||{});n!==this.key&&(this.key=n,this.model&&(this.turn.remove(this.model.root),this.model.root.traverse(i=>{i.geometry&&i.geometry.dispose()})),this.model=Qa(t,e),this.model.root.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),this.turn.add(this.model.root),this.size=Math.max(t.length,1.6))}render(t,e,n,i=.18){this.angle+=e*.35,this.turn.rotation.y=this.angle;let r=2.6+(this.size||2.4)*1.35;this.camera.aspect=n,this.camera.position.set(r*.9,r*.42,r*.9),this.camera.lookAt(0,.55,0),this.camera.setViewOffset(1e3,1e3/n,-i*1e3,0,1e3,1e3/n),this.camera.updateProjectionMatrix(),t.render(this.scene,this.camera)}},$h=class{constructor(){let t=Gd();this.settings=t.settings,this.profile=t.profile,this.canvas=document.getElementById("game"),this.renderer=new Ra({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.applyVideo(),this.renderer.toneMapping=yr,this.renderer.outputColorSpace=ze,this.scene=new si,this.camera=new Oe(62,1,.1,2400),this.input=new Ka,this.audio=new ja,this.audio.applySettings(this.settings),this.uiRoot=document.getElementById("ui"),this.showroom=new Wh,this.race=null,this.menu=new qs(this),this.padnav=new Lo(this),addEventListener("resize",()=>this.resize()),this.resize();let e=()=>{this.audio.ensure(),removeEventListener("pointerdown",e),removeEventListener("keydown",e)};addEventListener("pointerdown",e),addEventListener("keydown",e),this.last=performance.now(),this.menu.go("title"),this.manual=/[?&]test/.test(location.search),window.__turfburner=this,/[?&]test/.test(location.search)&&(window.__tb={CH:Po,stageDef:Gn,VEHICLE_BY_ID:me}),this.manual||requestAnimationFrame(n=>this.loop(n))}save(){Vd({settings:this.settings,profile:this.profile})}applyVideo(){let t=this.settings,e=t.quality,n=this.renderer,i=n.shadowMap;n.setPixelRatio(Math.min(devicePixelRatio,e>=2?2:e>=1?1.5:1)*t.scale),n.toneMappingExposure=t.brightness;let r=t.shadows>0,a=t.shadows>=2?zc:Ga;if(i.enabled!==r||i.type!==a){i.enabled=r,i.type=a,i.needsUpdate=!0;for(let o of[this.scene,this.showroom?.scene])o?.traverse(l=>{if(l.material)for(let c of[].concat(l.material))c.needsUpdate=!0})}this.race&&(this.race.rig.fovBase=t.fov,this.race.rig.shakeAmt=t.shake,!!this.composer!=!!t.glow&&this.setupPost()),this.camera&&this.resize(),!this.fpsEl&&t.showFps&&(this.fpsEl=document.createElement("div"),this.fpsEl.className="fps",document.body.appendChild(this.fpsEl)),this.fpsEl&&(this.fpsEl.style.display=t.showFps?"":"none")}setupPost(){if(this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer.passes.forEach(a=>a.dispose&&a.dispose())),this.composer=null,!this.settings.glow)return;let t=innerWidth,e=innerHeight,n=this.renderer.getPixelRatio(),i=new Xe(t*n,e*n,{samples:4,type:vn}),r=new Ya(this.renderer,i);r.addPass(new Za(this.scene,this.camera)),r.addPass(new Hs(new gt(t,e),.28,.45,.9)),this.grade=new Os(Ty),r.addPass(this.grade),r.addPass(new Ja),this.composer=r}resize(){let t=innerWidth,e=innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(t,e)),this.race&&this.race.particles.setScale(e)}currentEntry(){return this.profile.garage[this.profile.current]||Object.values(this.profile.garage)[0]}startRace(t){this.audio.stopPreview(),this.menu.loading(!0,t.stageDef),setTimeout(()=>{try{this.endRace(!0),this.scene=new si,this.race=new Mo(this,t),this.setupPost(),this.applyVideo(),this.race.particles.setScale(innerHeight),this.menu.go(null)}catch(e){console.error(e),this.menu.go("title"),alert("Stage failed to load: "+e.message)}this.menu.loading(!1)},40)}endRace(t){this.race&&(this.race.dispose(),this.race=null),this.scene=new si}loop(t){requestAnimationFrame(r=>this.loop(r));let e=this.settings.fpsCap,n=t-this.last;if(e&&n<1e3/e-2)return;let i=Math.min(.05,n/1e3);this.last=t,this.settings.showFps&&this.fpsEl&&(this._fn=(this._fn||0)+1,t-(this._ft||0)>500&&(this.fpsEl.textContent=Math.round(this._fn*1e3/(t-(this._ft||t-500)))+" FPS",this._ft=t,this._fn=0)),this.frame(i,!0)}frame(t,e=!0){if(this.race)this.input.wasPressed("Escape","p")&&this.race.state!=="finished"&&this.menu.togglePause(),this.race.paused&&this.input.update(t),this.race.update(t),this.padnav.update(),e&&this.race.render();else{this.input.update(t);let n=this.menu.showroomSpec();e&&(n?(this.showroom.show(n.spec,n.look),this.showroom.render(this.renderer,t,innerWidth/innerHeight,n.offset??.18)):(this.renderer.setClearColor(924178),this.renderer.clear())),this.padnav.update(),this.menu.update(t)}this.input.endFrame()}};addEventListener("DOMContentLoaded",()=>{new $h});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
