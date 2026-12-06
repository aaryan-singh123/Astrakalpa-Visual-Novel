(()=>{var zc="160";var Xf=0,Vh=1,qf=2;var Id=1,Gc=2,ri=3,Rn=0,cn=1,ft=2;var Si=0,Ai=1,vt=2,Wh=3,Xh=4,Yf=5,ts=100,$f=101,Zf=102,qh=103,Yh=104,Kf=200,Jf=201,jf=202,Qf=203,Kl=204,Jl=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,cp=0,hp=1,up=2,$o=3,dp=4,fp=5,pp=6,mp=7,Dd=0,gp=1,xp=2,Ri=0,_p=1,yp=2,vp=3,Vc=4,Mp=5,Ep=6,$h="attached",wp="detached",Nd=300,Js=301,js=302,jl=303,Ql=304,Na=306,ci=1e3,xn=1001,Vr=1002,Nt=1003,Zo=1004;var Ur=1005;var nn=1006,Wc=1007;var Pi=1008;var Ci=1009,bp=1010,Tp=1011,Xc=1012,Ud=1013,bi=1014,ai=1015,Wr=1016,Od=1017,Fd=1018,ss=1020,Sp=1021,Sn=1023,Ap=1024,Rp=1025,rs=1026,Qs=1027,Cp=1028,Bd=1029,Pp=1030,Hd=1031,kd=1033,fl=33776,pl=33777,ml=33778,gl=33779,Zh=35840,Kh=35841,Jh=35842,jh=35843,zd=36196,Qh=37492,eu=37496,tu=37808,nu=37809,iu=37810,su=37811,ru=37812,ou=37813,au=37814,lu=37815,cu=37816,hu=37817,uu=37818,du=37819,fu=37820,pu=37821,xl=36492,mu=36494,gu=36495,Lp=36283,xu=36284,_u=36285,yu=36286,qc=2200,Yc=2201,Ip=2202,er=2300,as=2301,_l=2302,Ws=2400,Xs=2401,Ko=2402,$c=2500,Dp=2501,Gd=0,Ua=1,no=2,Vd=3e3,os=3001,Np=3200,Up=3201,Wd=0,Op=1,ln="",at="srgb",Ft="srgb-linear",Zc="display-p3",Oa="display-p3-linear",Jo="linear",yt="srgb",jo="rec709",Qo="p3";var ws=7680;var vu=519,Fp=512,Bp=513,Hp=514,Xd=515,kp=516,zp=517,Gp=518,Vp=519,ec=35044;var Mu="300 es",tc=1035,li=2e3,ea=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,Or=Math.PI/180,tr=180/Math.PI;function An(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[r&255]+Zt[r>>8&255]+Zt[r>>16&255]+Zt[r>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ut(r,e,t){return Math.max(e,Math.min(t,r))}function Kc(r,e){return(r%e+e)%e}function Wp(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Xp(r,e,t){return r!==e?(t-r)/(e-r):0}function Fr(r,e,t){return(1-t)*r+t*e}function qp(r,e,t,n){return Fr(r,e,1-Math.exp(-t*n))}function Yp(r,e=1){return e-Math.abs(Kc(r,e*2)-e)}function $p(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Zp(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Kp(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Jp(r,e){return r+Math.random()*(e-r)}function jp(r){return r*(.5-Math.random())}function Qp(r){r!==void 0&&(Eu=r);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function em(r){return r*Or}function tm(r){return r*tr}function nc(r){return(r&r-1)===0&&r!==0}function nm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function ta(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function im(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function $n(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ht(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var qd={DEG2RAD:Or,RAD2DEG:tr,generateUUID:An,clamp:Ut,euclideanModulo:Kc,mapLinear:Wp,inverseLerp:Xp,lerp:Fr,damp:qp,pingpong:Yp,smoothstep:$p,smootherstep:Zp,randInt:Kp,randFloat:Jp,randFloatSpread:jp,seededRandom:Qp,degToRad:em,radToDeg:tm,isPowerOfTwo:nc,ceilPowerOfTwo:nm,floorPowerOfTwo:ta,setQuaternionFromProperEuler:im,normalize:ht,denormalize:$n},H=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],x=i[4],v=i[7],C=i[2],S=i[5],R=i[8];return s[0]=o*_+a*y+l*C,s[3]=o*m+a*x+l*S,s[6]=o*p+a*v+l*R,s[1]=c*_+h*y+u*C,s[4]=c*m+h*x+u*S,s[7]=c*p+h*v+u*R,s[2]=d*_+f*y+g*C,s[5]=d*m+f*x+g*S,s[8]=d*p+f*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*s-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yl.makeScale(e,t)),this}rotate(e){return this.premultiply(yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yl=new Ke;function Yd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Xr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sm(){let r=Xr("canvas");return r.style.display="block",r}var wu={};function Br(r){r in wu||(wu[r]=!0,console.warn(r))}var bu=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Tu=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),po={[Ft]:{transfer:Jo,primaries:jo,toReference:r=>r,fromReference:r=>r},[at]:{transfer:yt,primaries:jo,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Oa]:{transfer:Jo,primaries:Qo,toReference:r=>r.applyMatrix3(Tu),fromReference:r=>r.applyMatrix3(bu)},[Zc]:{transfer:yt,primaries:Qo,toReference:r=>r.convertSRGBToLinear().applyMatrix3(Tu),fromReference:r=>r.applyMatrix3(bu).convertLinearToSRGB()}},rm=new Set([Ft,Oa]),ot={enabled:!0,_workingColorSpace:Ft,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!rm.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let n=po[e].toReference,i=po[t].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return po[r].primaries},getTransfer:function(r){return r===ln?Jo:po[r].transfer}};function Zs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function vl(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var bs,na=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=Xr("canvas")),bs.width=e.width,bs.height=e.height;let n=bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zs(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zs(t[n]/255)*255):t[n]=Zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,ia=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=An(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Ml(i[o].image)):s.push(Ml(i[o]))}else s=Ml(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ml(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?na.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var am=0,Xt=class r extends hi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=xn,i=xn,s=nn,o=Pi,a=Sn,l=Ci,c=r.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=An(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===os?at:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===at?os:Vd}set encoding(e){Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===os?at:ln}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Nd;Xt.DEFAULT_ANISOTROPY=1;var dt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(f+1)/2,C=(p+1)/2,S=(h+d)/4,R=(u+_)/4,N=(g+m)/4;return x>v&&x>C?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=S/n,s=R/n):v>C?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=N/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=R/s,i=N/s),this.set(n,i,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===os?at:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Xt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ia(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sc=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let C=Math.sqrt(x),S=Math.atan2(C,p*y);m=Math.sin(m*S)/C,a=Math.sin(a*S)/C}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(s),n*Math.cos(s),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new A,Su=new Vt,sn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),go.subVectors(this.max,Tr),Ts.subVectors(e.a,Tr),Ss.subVectors(e.b,Tr),As.subVectors(e.c,Tr),yi.subVectors(Ss,Ts),vi.subVectors(As,Ss),Ki.subVectors(Ts,As);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Ki.z,Ki.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Ki.z,0,-Ki.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Ki.y,Ki.x,0];return!wl(t,Ts,Ss,As,go)||(t=[1,0,0,0,1,0,0,0,1],!wl(t,Ts,Ss,As,go))?!1:(xo.crossVectors(yi,vi),t=[xo.x,xo.y,xo.z],wl(t,Ts,Ss,As,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new A,new A,new A,new A,new A,new A,new A,new A],Hn=new A,mo=new sn,Ts=new A,Ss=new A,As=new A,yi=new A,vi=new A,Ki=new A,Tr=new A,go=new A,xo=new A,Ji=new A;function wl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ji.fromArray(r,s);let a=i.x*Math.abs(Ji.x)+i.y*Math.abs(Ji.y)+i.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var lm=new sn,Sr=new A,bl=new A,_n=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(bl)),this.expandByPoint(Sr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new A,Tl=new A,_o=new A,Mi=new A,Sl=new A,yo=new A,Al=new A,nr=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tl.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),Mi.copy(this.origin).sub(Tl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(_o),a=Mi.dot(this.direction),l=-Mi.dot(_o),c=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Tl).addScaledVector(_o,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,s){Sl.subVectors(t,e),yo.subVectors(n,e),Al.crossVectors(Sl,yo);let o=this.direction.dot(Al),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,e);let l=a*this.direction.dot(yo.crossVectors(Mi,yo));if(l<0)return null;let c=a*this.direction.dot(Sl.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(Al);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,d,f,g,_,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,i,s,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,n){let i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ei.crossVectors(n,mn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ei.crossVectors(n,mn)),Ei.normalize(),vo.crossVectors(mn,Ei),i[0]=Ei.x,i[4]=vo.x,i[8]=mn.x,i[1]=Ei.y,i[5]=vo.y,i[9]=mn.y,i[2]=Ei.z,i[6]=vo.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],C=n[15],S=i[0],R=i[4],N=i[8],M=i[12],w=i[1],D=i[5],B=i[9],J=i[13],L=i[2],O=i[6],k=i[10],K=i[14],Y=i[3],X=i[7],Q=i[11],ie=i[15];return s[0]=o*S+a*w+l*L+c*Y,s[4]=o*R+a*D+l*O+c*X,s[8]=o*N+a*B+l*k+c*Q,s[12]=o*M+a*J+l*K+c*ie,s[1]=h*S+u*w+d*L+f*Y,s[5]=h*R+u*D+d*O+f*X,s[9]=h*N+u*B+d*k+f*Q,s[13]=h*M+u*J+d*K+f*ie,s[2]=g*S+_*w+m*L+p*Y,s[6]=g*R+_*D+m*O+p*X,s[10]=g*N+_*B+m*k+p*Q,s[14]=g*M+_*J+m*K+p*ie,s[3]=y*S+x*w+v*L+C*Y,s[7]=y*R+x*D+v*O+C*X,s[11]=y*N+x*B+v*k+C*Q,s[15]=y*M+x*J+v*K+C*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*d*c+_*l*f-a*m*f-u*l*p+a*d*p,x=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*p+o*u*p,C=g*u*l-h*_*l-g*a*d+o*_*d+h*a*m-o*u*m,S=t*y+n*x+i*v+s*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=y*R,e[1]=(_*d*s-u*m*s-_*i*f+n*m*f+u*i*p-n*d*p)*R,e[2]=(a*m*s-_*l*s+_*i*c-n*m*c-a*i*p+n*l*p)*R,e[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*R,e[4]=x*R,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*R,e[6]=(g*l*s-o*m*s-g*i*c+t*m*c+o*i*p-t*l*p)*R,e[7]=(o*d*s-h*l*s+h*i*c-t*d*c-o*i*f+t*l*f)*R,e[8]=v*R,e[9]=(g*u*s-h*_*s-g*n*f+t*_*f+h*n*p-t*u*p)*R,e[10]=(o*_*s-g*a*s+g*n*c-t*_*c-o*n*p+t*a*p)*R,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*R,e[12]=C*R,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*m+t*u*m)*R,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*R,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,_=o*h,m=o*u,p=a*u,y=l*c,x=l*h,v=l*u,C=n.x,S=n.y,R=n.z;return i[0]=(1-(_+p))*C,i[1]=(f+v)*C,i[2]=(g-x)*C,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(d+p))*S,i[6]=(m+y)*S,i[7]=0,i[8]=(g+x)*R,i[9]=(m-y)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Rs.set(i[0],i[1],i[2]).length(),o=Rs.set(i[4],i[5],i[6]).length(),a=Rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);let c=1/s,h=1/o,u=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=li){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===li)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ea)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=li){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-s),d=(t+e)*c,f=(n+i)*h,g,_;if(a===li)g=(o+s)*u,_=-2*u;else if(a===ea)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rs=new A,kn=new Ue,cm=new A(0,0,0),hm=new A(1,1,1),Ei=new A,vo=new A,mn=new A,Au=new Ue,Ru=new Vt,ir=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ir.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,Cu=new A,Cs=new Vt,ti=new Ue,Mo=new A,Ar=new A,dm=new A,fm=new Vt,Pu=new A(1,0,0),Lu=new A(0,1,0),Iu=new A(0,0,1),pm={type:"added"},mm={type:"removed"},wt=class r extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new A,t=new ir,n=new Vt,i=new A(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ke}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mo.copy(e):Mo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Ar,Mo,this.up):ti.lookAt(Mo,Ar,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(ti),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(pm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let s=t[n];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++){let a=i[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new A(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new A,ni=new A,Rl=new A,ii=new A,Ps=new A,Ls=new A,Du=new A,Cl=new A,Pl=new A,Ll=new A,Eo=!1,is=class r{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){zn.subVectors(i,t),ni.subVectors(n,t),Rl.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(ni),l=zn.dot(Rl),c=ni.dot(ni),h=ni.dot(Rl),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getUV(e,t,n,i,s,o,a,l){return Eo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Eo=!0),this.getInterpolation(e,t,n,i,s,o,a,l)}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),ni.subVectors(e,t),zn.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),zn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,s){return Eo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Eo=!0),r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;Ps.subVectors(i,n),Ls.subVectors(s,n),Cl.subVectors(e,n);let l=Ps.dot(Cl),c=Ls.dot(Cl);if(l<=0&&c<=0)return t.copy(n);Pl.subVectors(e,i);let h=Ps.dot(Pl),u=Ls.dot(Pl);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ps,o);Ll.subVectors(e,s);let f=Ps.dot(Ll),g=Ls.dot(Ll);if(g>=0&&f<=g)return t.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ls,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Du.subVectors(s,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Du,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Il(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=at){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Kc(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Il(o,s,e+1/3),this.g=Il(o,s,e),this.b=Il(o,s,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=at){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=at){let n=$d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}copyLinearToSRGB(e){return this.r=vl(e.r),this.g=vl(e.g),this.b=vl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=at){return ot.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Ut(Kt.r*255,0,255))*65536+Math.round(Ut(Kt.g*255,0,255))*256+Math.round(Ut(Kt.b*255,0,255))}getHexString(e=at){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,i=Kt.g,s=Kt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=at){ot.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,i=Kt.b;return e!==at?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(wo);let n=Fr(wi.h,wo.h,t),i=Fr(wi.s,wo.s,t),s=Fr(wi.l,wo.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new de;de.NAMES=$d;var gm=0,hn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Ai,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Jl,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kl&&(n.blendSrc=this.blendSrc),this.blendDst!==Jl&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$o&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},st=class extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new A,bo=new H,Et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}};var oa=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var aa=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}};var xm=0,Tn=new Ue,Dl=new wt,Is=new A,gn=new sn,Rr=new sn,Gt=new A,pt=class r extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yd(e)?aa:oa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Dl.lookAt(e),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Xe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];gn.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(gn.min,Rr.min),gn.expandByPoint(Gt),Gt.addVectors(gn.max,Rr.max),gn.expandByPoint(Gt)):(gn.expandByPoint(Rr.min),gn.expandByPoint(Rr.max))}gn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Gt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Gt.fromBufferAttribute(a,c),l&&(Is.fromBufferAttribute(e,c),Gt.add(Is)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,s=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new A,h[w]=new A;let u=new A,d=new A,f=new A,g=new H,_=new H,m=new H,p=new A,y=new A;function x(w,D,B){u.fromArray(i,w*3),d.fromArray(i,D*3),f.fromArray(i,B*3),g.fromArray(o,w*2),_.fromArray(o,D*2),m.fromArray(o,B*2),d.sub(u),f.sub(u),_.sub(g),m.sub(g);let J=1/(_.x*m.y-m.x*_.y);isFinite(J)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(J),y.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(J),c[w].add(p),c[D].add(p),c[B].add(p),h[w].add(y),h[D].add(y),h[B].add(y))}let v=this.groups;v.length===0&&(v=[{start:0,count:n.length}]);for(let w=0,D=v.length;w<D;++w){let B=v[w],J=B.start,L=B.count;for(let O=J,k=J+L;O<k;O+=3)x(n[O+0],n[O+1],n[O+2])}let C=new A,S=new A,R=new A,N=new A;function M(w){R.fromArray(s,w*3),N.copy(R);let D=c[w];C.copy(D),C.sub(R.multiplyScalar(R.dot(D))).normalize(),S.crossVectors(N,D);let J=S.dot(h[w])<0?-1:1;l[w*4]=C.x,l[w*4+1]=C.y,l[w*4+2]=C.z,l[w*4+3]=J}for(let w=0,D=v.length;w<D;++w){let B=v[w],J=B.start,L=B.count;for(let O=J,k=J+L;O<k;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,s=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new Ue,ji=new nr,To=new _n,Uu=new A,Ds=new A,Ns=new A,Us=new A,Nl=new A,So=new A,Ao=new H,Ro=new H,Co=new H,Ou=new A,Fu=new A,Bu=new A,Po=new A,Lo=new A,q=class extends wt{constructor(e=new pt,t=new st){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){So.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Nl.fromBufferAttribute(u,e),o?So.addScaledVector(Nl,h):So.addScaledVector(Nl.sub(t),h))}t.add(So)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(To.containsPoint(ji.origin)===!1&&(ji.intersectSphere(To,Uu)===null||ji.origin.distanceToSquared(Uu)>(e.far-e.near)**2))&&(Nu.copy(s).invert(),ji.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,C=x;v<C;v+=3){let S=a.getX(v),R=a.getX(v+1),N=a.getX(v+2);i=Io(this,p,e,n,c,h,u,S,R,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);i=Io(this,o,e,n,c,h,u,y,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,C=x;v<C;v+=3){let S=v,R=v+1,N=v+2;i=Io(this,p,e,n,c,h,u,S,R,N),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,v=m+2;i=Io(this,o,e,n,c,h,u,y,x,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function _m(r,e,t,n,i,s,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Rn,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Lo);return c<t.near||c>t.far?null:{distance:c,point:Lo.clone(),object:r}}function Io(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ds),r.getVertexPosition(l,Ns),r.getVertexPosition(c,Us);let h=_m(r,e,t,n,Ds,Ns,Us,Po);if(h){i&&(Ao.fromBufferAttribute(i,a),Ro.fromBufferAttribute(i,l),Co.fromBufferAttribute(i,c),h.uv=is.getInterpolation(Po,Ds,Ns,Us,Ao,Ro,Co,new H)),s&&(Ao.fromBufferAttribute(s,a),Ro.fromBufferAttribute(s,l),Co.fromBufferAttribute(s,c),h.uv1=is.getInterpolation(Po,Ds,Ns,Us,Ao,Ro,Co,new H),h.uv2=h.uv1),o&&(Ou.fromBufferAttribute(o,a),Fu.fromBufferAttribute(o,l),Bu.fromBufferAttribute(o,c),h.normal=is.getInterpolation(Po,Ds,Ns,Us,Ou,Fu,Bu,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new A,materialIndex:0};is.getNormal(Ds,Ns,Us,u.normal),h.face=u}return h}var Je=class r extends pt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function g(_,m,p,y,x,v,C,S,R,N,M){let w=v/R,D=C/N,B=v/2,J=C/2,L=S/2,O=R+1,k=N+1,K=0,Y=0,X=new A;for(let Q=0;Q<k;Q++){let ie=Q*D-J;for(let me=0;me<O;me++){let W=me*w-B;X[_]=W*y,X[m]=ie*x,X[p]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(me/R),u.push(1-Q/N),K+=1}}for(let Q=0;Q<N;Q++)for(let ie=0;ie<R;ie++){let me=d+ie+O*Q,W=d+ie+O*(Q+1),ee=d+(ie+1)+O*(Q+1),ge=d+(ie+1)+O*Q;l.push(me,W,ge),l.push(W,ee,ge),Y+=6}a.addGroup(f,Y,M),f+=Y,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function sr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tn(r){let e={};for(let t=0;t<r.length;t++){let n=sr(r[t]);for(let i in n)e[i]=n[i]}return e}function ym(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Zd(r){return r.getRenderTarget()===null?r.outputColorSpace:ot.workingColorSpace}var Jc={clone:sr,merge:tn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},la=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=li}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ot=class extends la{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Or*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Fs=1,rc=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ot(Os,Fs,e,t);i.layers=this.layers,this.add(i);let s=new Ot(Os,Fs,e,t);s.layers=this.layers,this.add(s);let o=new Ot(Os,Fs,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Os,Fs,e,t);a.layers=this.layers,this.add(a);let l=new Ot(Os,Fs,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Os,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ca=class extends Xt{constructor(e,t,n,i,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oc=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===os?at:ln),this.texture=new ca(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Je(5,5,5),s=new Gn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Si});s.uniforms.tEquirect.value=t;let o=new q(i,s),a=t.minFilter;return t.minFilter===Pi&&(t.minFilter=nn),new rc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Ul=new A,Em=new A,wm=new Ke,oi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ul.subVectors(n,t).cross(Em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ul),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wm.getNormalMatrix(e),i=this.coplanarPoint(Ul).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new _n,Do=new A,qr=class{constructor(e=new oi,t=new oi,n=new oi,i=new oi,s=new oi,o=new oi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li){let n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],x=i[14],v=i[15];if(n[0].setComponents(l-s,d-c,m-f,v-p).normalize(),n[1].setComponents(l+s,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+h,m+g,v+y).normalize(),n[3].setComponents(l-o,d-h,m-g,v-y).normalize(),n[4].setComponents(l-a,d-u,m-_,v-x).normalize(),t===li)n[5].setComponents(l+a,d+u,m+_,v+x).normalize();else if(t===ea)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Do.x=i.normal.x>0?e.max.x:e.min.x,Do.y=i.normal.y>0?e.max.y:e.min.y,Do.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Do)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kd(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function bm(r,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=r.createBuffer();r.bindBuffer(h,g),r.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=r.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=r.SHORT;else if(u instanceof Uint32Array)_=r.UNSIGNED_INT;else if(u instanceof Int32Array)_=r.INT;else if(u instanceof Int8Array)_=r.BYTE;else if(u instanceof Uint8Array)_=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function s(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(r.bindBuffer(u,c),f.count===-1&&g.length===0&&r.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var et=class r extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let x=0;x<c;x++){let v=x*u-s;g.push(v,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,v=y+c*(p+1),C=y+1+c*(p+1),S=y+1+c*p;f.push(x,v,S),f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`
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
}`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,b0=`struct PhysicalMaterial {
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
}`,T0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,L0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,U0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,H0=`#ifdef USE_MORPHNORMALS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cg=`float getShadowMask() {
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
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Lg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,Vg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Tm,alphahash_pars_fragment:Sm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Lm,aomap_pars_fragment:Im,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Om,bsdfs:Fm,iridescence_fragment:Bm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:km,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Wm,color_pars_fragment:Xm,color_pars_vertex:qm,color_vertex:Ym,common:$m,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:s0,envmap_pars_fragment:r0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:_0,envmap_vertex:a0,fog_vertex:l0,fog_pars_vertex:c0,fog_fragment:h0,fog_pars_fragment:u0,gradientmap_pars_fragment:d0,lightmap_fragment:f0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:y0,lights_toon_pars_fragment:v0,lights_phong_fragment:M0,lights_phong_pars_fragment:E0,lights_physical_fragment:w0,lights_physical_pars_fragment:b0,lights_fragment_begin:T0,lights_fragment_maps:S0,lights_fragment_end:A0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:I0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:F0,morphcolor_vertex:B0,morphnormal_vertex:H0,morphtarget_pars_vertex:k0,morphtarget_vertex:z0,normal_fragment_begin:G0,normal_fragment_maps:V0,normal_pars_fragment:W0,normal_pars_vertex:X0,normal_vertex:q0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:K0,iridescence_pars_fragment:J0,opaque_fragment:j0,packing:Q0,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:lg,shadowmask_pars_fragment:cg,skinbase_vertex:hg,skinning_pars_vertex:ug,skinning_vertex:dg,skinnormal_vertex:fg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:Eg,worldpos_vertex:wg,background_vert:bg,background_frag:Tg,backgroundCube_vert:Sg,backgroundCube_frag:Ag,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Lg,distanceRGBA_vert:Ig,distanceRGBA_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Og,linedashed_frag:Fg,meshbasic_vert:Bg,meshbasic_frag:Hg,meshlambert_vert:kg,meshlambert_frag:zg,meshmatcap_vert:Gg,meshmatcap_frag:Vg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:$g,meshphysical_frag:Zg,meshtoon_vert:Kg,meshtoon_frag:Jg,points_vert:jg,points_frag:Qg,shadow_vert:ex,shadow_frag:tx,sprite_vert:nx,sprite_frag:ix},ae={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Yn={basic:{uniforms:tn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:tn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new de(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:tn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:tn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:tn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new de(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:tn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:tn([ae.points,ae.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:tn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:tn([ae.common,ae.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:tn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:tn([ae.sprite,ae.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:tn([ae.common,ae.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:tn([ae.lights,ae.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Yn.physical={uniforms:tn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var No={r:0,b:0,g:0};function sx(r,e,t,n,i,s,o){let a=new de(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),y=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Na)?(h===void 0&&(h=new q(new Je(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:sr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ot.getTransfer(x.colorSpace)!==yt,(u!==x||d!==x.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new q(new et(2,2),new Gn({name:"BackgroundMaterial",uniforms:sr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ot.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(No,Zd(r)),n.buffers.color.setClear(No.r,No.g,No.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function rx(r,e,t,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=m(null),c=l,h=!1;function u(L,O,k,K,Y){let X=!1;if(o){let Q=_(K,k,O);c!==Q&&(c=Q,f(c.object)),X=p(L,K,k,Y),X&&y(L,K,k,Y)}else{let Q=O.wireframe===!0;(c.geometry!==K.id||c.program!==k.id||c.wireframe!==Q)&&(c.geometry=K.id,c.program=k.id,c.wireframe=Q,X=!0)}Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,N(L,O,k,K),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function f(L){return n.isWebGL2?r.bindVertexArray(L):s.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?r.deleteVertexArray(L):s.deleteVertexArrayOES(L)}function _(L,O,k){let K=k.wireframe===!0,Y=a[L.id];Y===void 0&&(Y={},a[L.id]=Y);let X=Y[O.id];X===void 0&&(X={},Y[O.id]=X);let Q=X[K];return Q===void 0&&(Q=m(d()),X[K]=Q),Q}function m(L){let O=[],k=[],K=[];for(let Y=0;Y<i;Y++)O[Y]=0,k[Y]=0,K[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:K,object:L,attributes:{},index:null}}function p(L,O,k,K){let Y=c.attributes,X=O.attributes,Q=0,ie=k.getAttributes();for(let me in ie)if(ie[me].location>=0){let ee=Y[me],ge=X[me];if(ge===void 0&&(me==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),me==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor)),ee===void 0||ee.attribute!==ge||ge&&ee.data!==ge.data)return!0;Q++}return c.attributesNum!==Q||c.index!==K}function y(L,O,k,K){let Y={},X=O.attributes,Q=0,ie=k.getAttributes();for(let me in ie)if(ie[me].location>=0){let ee=X[me];ee===void 0&&(me==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),me==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let ge={};ge.attribute=ee,ee&&ee.data&&(ge.data=ee.data),Y[me]=ge,Q++}c.attributes=Y,c.attributesNum=Q,c.index=K}function x(){let L=c.newAttributes;for(let O=0,k=L.length;O<k;O++)L[O]=0}function v(L){C(L,0)}function C(L,O){let k=c.newAttributes,K=c.enabledAttributes,Y=c.attributeDivisors;k[L]=1,K[L]===0&&(r.enableVertexAttribArray(L),K[L]=1),Y[L]!==O&&((n.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,O),Y[L]=O)}function S(){let L=c.newAttributes,O=c.enabledAttributes;for(let k=0,K=O.length;k<K;k++)O[k]!==L[k]&&(r.disableVertexAttribArray(k),O[k]=0)}function R(L,O,k,K,Y,X,Q){Q===!0?r.vertexAttribIPointer(L,O,k,Y,X):r.vertexAttribPointer(L,O,k,K,Y,X)}function N(L,O,k,K){if(n.isWebGL2===!1&&(L.isInstancedMesh||K.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let Y=K.attributes,X=k.getAttributes(),Q=O.defaultAttributeValues;for(let ie in X){let me=X[ie];if(me.location>=0){let W=Y[ie];if(W===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let ee=W.normalized,ge=W.itemSize,be=t.get(W);if(be===void 0)continue;let ye=be.buffer,De=be.type,He=be.bytesPerElement,Te=n.isWebGL2===!0&&(De===r.INT||De===r.UNSIGNED_INT||W.gpuType===Ud);if(W.isInterleavedBufferAttribute){let Fe=W.data,P=Fe.stride,le=W.offset;if(Fe.isInstancedInterleavedBuffer){for(let Z=0;Z<me.locationSize;Z++)C(me.location+Z,Fe.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let Z=0;Z<me.locationSize;Z++)v(me.location+Z);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let Z=0;Z<me.locationSize;Z++)R(me.location+Z,ge/me.locationSize,De,ee,P*He,(le+ge/me.locationSize*Z)*He,Te)}else{if(W.isInstancedBufferAttribute){for(let Fe=0;Fe<me.locationSize;Fe++)C(me.location+Fe,W.meshPerAttribute);L.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Fe=0;Fe<me.locationSize;Fe++)v(me.location+Fe);r.bindBuffer(r.ARRAY_BUFFER,ye);for(let Fe=0;Fe<me.locationSize;Fe++)R(me.location+Fe,ge/me.locationSize,De,ee,ge*He,ge/me.locationSize*Fe*He,Te)}}else if(Q!==void 0){let ee=Q[ie];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(me.location,ee);break;case 3:r.vertexAttrib3fv(me.location,ee);break;case 4:r.vertexAttrib4fv(me.location,ee);break;default:r.vertexAttrib1fv(me.location,ee)}}}}S()}function M(){B();for(let L in a){let O=a[L];for(let k in O){let K=O[k];for(let Y in K)g(K[Y].object),delete K[Y];delete O[k]}delete a[L]}}function w(L){if(a[L.id]===void 0)return;let O=a[L.id];for(let k in O){let K=O[k];for(let Y in K)g(K[Y].object),delete K[Y];delete O[k]}delete a[L.id]}function D(L){for(let O in a){let k=a[O];if(k[L.id]===void 0)continue;let K=k[L.id];for(let Y in K)g(K[Y].object),delete K[Y];delete k[L.id]}}function B(){J(),h=!0,c!==l&&(c=l,f(c.object))}function J(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:B,resetDefaultState:J,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:v,disableUnusedAttributes:S}}function ox(r,e,t,n){let i=n.isWebGL2,s;function o(h){s=h}function a(h,u){r.drawArrays(s,h,u),t.update(u,s,1)}function l(h,u,d){if(d===0)return;let f,g;if(i)f=r,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,h,u,d),t.update(u,s,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(s,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];t.update(g,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function ax(r,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),p=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,v=o||e.has("OES_texture_float"),C=x&&v,S=o?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:C,maxSamples:S}}function lx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new oi,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,x=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let C=0;C!==x;++C)v[C]=t[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function cx(r){let e=new WeakMap;function t(o,a){return a===jl?o.mapping=Js:a===Ql&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===jl||a===Ql)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oc(l.height/2);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var rr=class extends la{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qs=4,Hu=[.125,.215,.35,.446,.526,.582],ns=20,Ol=new rr,ku=new de,Fl=null,Bl=0,Hl=0,es=(1+Math.sqrt(5))/2,Bs=1/es,zu=[new A(1,1,1),new A(-1,1,1),new A(1,1,-1),new A(-1,1,-1),new A(0,es,Bs),new A(0,es,-Bs),new A(Bs,0,es),new A(-Bs,0,es),new A(es,Bs,0),new A(-es,Bs,0)],ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fl,Bl,Hl),e.scissorTest=!1,Uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fl=this._renderer.getRenderTarget(),Bl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Wr,format:Sn,colorSpace:Ft,depthBuffer:!1},i=Gu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(s)),this._blurMaterial=ux(s,e,t)}return i}_compileMaterial(e){let t=new q(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,i){let a=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ku),h.toneMapping=Ri,h.autoClear=!1;let f=new st({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new q(new Je,f),_=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(ku),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Uo(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Js||e.mapping===js;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new q(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Uo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=zu[(i-1)%zu.length];this._blur(e,i-1,i,s,o)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new q(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ns-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):ns;m>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let p=[],y=0;for(let R=0;R<ns;++R){let N=R/_,M=Math.exp(-N*N/2);p.push(M),R===0?y+=M:R<m&&(y+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[i],C=3*v*(i>x-qs?i-x+qs:0),S=4*(this._cubeSize-v);Uo(t,C,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Ol)}};function hx(r){let e=[],t=[],n=[],i=r,s=r-qs+1+Hu.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-qs?l=Hu[o-r+qs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let S=0;S<f;S++){let R=S%3*2/3-1,N=S>2?0:-1,M=[R,N,0,R+2/3,N,0,R+2/3,N+1,0,R,N,0,R+2/3,N+1,0,R,N+1,0];y.set(M,_*g*S),x.set(d,m*g*S);let w=[S,S,S,S,S,S];v.set(w,p*g*S)}let C=new pt;C.setAttribute("position",new Et(y,_)),C.setAttribute("uv",new Et(x,m)),C.setAttribute("faceIndex",new Et(v,p)),e.push(C),i>qs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gu(r,e,t){let n=new ui(r,e,t);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function ux(r,e,t){let n=new Float32Array(ns),i=new A(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Vu(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Wu(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function dx(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===jl||l===Ql,h=l===Js||l===js;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new ha(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new ha(r));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function px(r,e,t,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){let C=y[x+0],S=y[x+1],R=y[x+2];d.push(C,S,S,R,R,C)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let C=x+0,S=x+1,R=x+2;d.push(C,S,S,R,R,C)}}else return;let m=new(Yd(d)?aa:oa)(d,1);m.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function mx(r,e,t,n){let i=n.isWebGL2,s;function o(f){s=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){r.drawElements(s,g,a,f*l),t.update(g,s,1)}function u(f,g,_){if(_===0)return;let m,p;if(i)m=r,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,g,a,f*l,_),t.update(g,s,_)}function d(f,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(s,g,0,a,f,0,_);let p=0;for(let y=0;y<_;y++)p+=g[y];t.update(p,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function gx(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function xx(r,e){return r[0]-e[0]}function _x(r,e){return Math.abs(e[1])-Math.abs(r[1])}function yx(r,e,t){let n={},i=new Float32Array(8),s=new WeakMap,o=new dt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=s.get(h);if(_===void 0||_.count!==g){let L=function(){B.dispose(),s.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],N=0;y===!0&&(N=1),x===!0&&(N=2),v===!0&&(N=3);let M=h.attributes.position.count*N,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let D=new Float32Array(M*w*4*g),B=new sa(D,M,w,g);B.type=ai,B.needsUpdate=!0;let J=N*4;for(let O=0;O<g;O++){let k=C[O],K=S[O],Y=R[O],X=M*w*4*O;for(let Q=0;Q<k.count;Q++){let ie=Q*J;y===!0&&(o.fromBufferAttribute(k,Q),D[X+ie+0]=o.x,D[X+ie+1]=o.y,D[X+ie+2]=o.z,D[X+ie+3]=0),x===!0&&(o.fromBufferAttribute(K,Q),D[X+ie+4]=o.x,D[X+ie+5]=o.y,D[X+ie+6]=o.z,D[X+ie+7]=0),v===!0&&(o.fromBufferAttribute(Y,Q),D[X+ie+8]=o.x,D[X+ie+9]=o.y,D[X+ie+10]=o.z,D[X+ie+11]=Y.itemSize===4?o.w:1)}}_={count:g,texture:B,size:new H(M,w)},s.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(r,"morphTargetBaseInfluence",p),u.getUniforms().setValue(r,"morphTargetInfluences",d),u.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let v=g[x];v[0]=x,v[1]=d[x]}g.sort(_x);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(xx);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let v=a[x],C=v[0],S=v[1];C!==Number.MAX_SAFE_INTEGER&&S?(_&&h.getAttribute("morphTarget"+x)!==_[C]&&h.setAttribute("morphTarget"+x,_[C]),m&&h.getAttribute("morphNormal"+x)!==m[C]&&h.setAttribute("morphNormal"+x,m[C]),i[x]=S,p+=S):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(r,"morphTargetBaseInfluence",y),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function vx(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ua=class extends Xt{constructor(e,t,n,i,s,o,a,l,c,h){if(h=h!==void 0?h:rs,h!==rs&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===rs&&(n=bi),n===void 0&&h===Qs&&(n=ss),super(null,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Nt,this.minFilter=l!==void 0?l:Nt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jd=new Xt,jd=new ua(1,1);jd.compareFunction=Xd;var Qd=new sa,ef=new sc,tf=new ca,Xu=[],qu=[],Yu=new Float32Array(16),$u=new Float32Array(9),Zu=new Float32Array(4);function fr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Xu[i];if(s===void 0&&(s=new Float32Array(i),Xu[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Ht(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Fa(r,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Mx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ex(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2fv(this.addr,e),Ht(t,e)}}function wx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;r.uniform3fv(this.addr,e),Ht(t,e)}}function bx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4fv(this.addr,e),Ht(t,e)}}function Tx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;Zu.set(n),r.uniformMatrix2fv(this.addr,!1,Zu),Ht(t,n)}}function Sx(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;$u.set(n),r.uniformMatrix3fv(this.addr,!1,$u),Ht(t,n)}}function Ax(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Bt(t,n))return;Yu.set(n),r.uniformMatrix4fv(this.addr,!1,Yu),Ht(t,n)}}function Rx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Cx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2iv(this.addr,e),Ht(t,e)}}function Px(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3iv(this.addr,e),Ht(t,e)}}function Lx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4iv(this.addr,e),Ht(t,e)}}function Ix(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Dx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2uiv(this.addr,e),Ht(t,e)}}function Nx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3uiv(this.addr,e),Ht(t,e)}}function Ux(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4uiv(this.addr,e),Ht(t,e)}}function Ox(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?jd:Jd;t.setTexture2D(e||s,i)}function Fx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ef,i)}function Bx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||tf,i)}function Hx(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Qd,i)}function kx(r){switch(r){case 5126:return Mx;case 35664:return Ex;case 35665:return wx;case 35666:return bx;case 35674:return Tx;case 35675:return Sx;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Ix;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return Hx}}function zx(r,e){r.uniform1fv(this.addr,e)}function Gx(r,e){let t=fr(e,this.size,2);r.uniform2fv(this.addr,t)}function Vx(r,e){let t=fr(e,this.size,3);r.uniform3fv(this.addr,t)}function Wx(r,e){let t=fr(e,this.size,4);r.uniform4fv(this.addr,t)}function Xx(r,e){let t=fr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function qx(r,e){let t=fr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Yx(r,e){let t=fr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $x(r,e){r.uniform1iv(this.addr,e)}function Zx(r,e){r.uniform2iv(this.addr,e)}function Kx(r,e){r.uniform3iv(this.addr,e)}function Jx(r,e){r.uniform4iv(this.addr,e)}function jx(r,e){r.uniform1uiv(this.addr,e)}function Qx(r,e){r.uniform2uiv(this.addr,e)}function e_(r,e){r.uniform3uiv(this.addr,e)}function t_(r,e){r.uniform4uiv(this.addr,e)}function n_(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Jd,s[o])}function i_(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ef,s[o])}function s_(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||tf,s[o])}function r_(r,e,t){let n=this.cache,i=e.length,s=Fa(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Qd,s[o])}function o_(r){switch(r){case 5126:return zx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return $x;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}var ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Ku(r,e){r.seq.push(e),r.map[e.id]=e}function a_(r,e,t){let n=r.name,i=n.length;for(kl.lastIndex=0;;){let s=kl.exec(n),o=kl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ku(t,c===void 0?new ac(a,r,e):new lc(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new cc(a),Ku(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);a_(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Ju(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var l_=37297,c_=0;function h_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function u_(r){let e=ot.getPrimaries(ot.workingColorSpace),t=ot.getPrimaries(r),n;switch(e===t?n="":e===Qo&&t===jo?n="LinearDisplayP3ToLinearSRGB":e===jo&&t===Qo&&(n="LinearSRGBToLinearDisplayP3"),r){case Ft:case Oa:return[n,"LinearTransferOETF"];case at:case Zc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function ju(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+h_(r.getShaderSource(e),o)}else return i}function d_(r,e){let t=u_(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function f_(r,e){let t;switch(e){case _p:t="Linear";break;case yp:t="Reinhard";break;case vp:t="OptimizedCineon";break;case Vc:t="ACESFilmic";break;case Ep:t="AgX";break;case Mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function p_(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ys).join(`
`)}function m_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ys).join(`
`)}function g_(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x_(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ys(r){return r!==""}function Qu(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(r){return r.replace(__,v_)}var y_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function v_(r,e){let t=We[e];if(t===void 0){let n=y_.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}var M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(r){return r.replace(M_,E_)}function E_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function nd(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function w_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Id?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Gc?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function b_(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Js:case js:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T_(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function S_(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Dd:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case xp:e="ENVMAP_BLENDING_ADD";break}return e}function A_(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function R_(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=w_(t),c=b_(t),h=T_(t),u=S_(t),d=A_(t),f=t.isWebGL2?"":p_(t),g=m_(t),_=g_(s),m=i.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ys).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ys).join(`
`),y.length>0&&(y+=`
`)):(p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),y=[f,nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?We.tonemapping_pars_fragment:"",t.toneMapping!==Ri?f_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,d_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),o=hc(o),o=Qu(o,t),o=ed(o,t),a=hc(a),a=Qu(a,t),a=ed(a,t),o=td(o),a=td(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=x+p+o,C=x+y+a,S=Ju(i,i.VERTEX_SHADER,v),R=Ju(i,i.FRAGMENT_SHADER,C);i.attachShader(m,S),i.attachShader(m,R),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function N(B){if(r.debug.checkShaderErrors){let J=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(S).trim(),O=i.getShaderInfoLog(R).trim(),k=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,R);else{let Y=ju(i,S,"vertex"),X=ju(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+J+`
`+Y+`
`+X)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(L===""||O==="")&&(K=!1);K&&(B.diagnostics={runnable:k,programLog:J,vertexShader:{log:L,prefix:p},fragmentShader:{log:O,prefix:y}})}i.deleteShader(S),i.deleteShader(R),M=new Ks(i,m),w=x_(i,m)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,l_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=R,this}var C_=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=C_++,this.code=e,this.usedTimes=0}};function P_(r,e,t,n,i,s,o){let a=new ra,l=new uc,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,w,D,B,J){let L=B.fog,O=J.geometry,k=M.isMeshStandardMaterial?B.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),Y=K&&K.mapping===Na?K.image.height:null,X=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ie=Q!==void 0?Q.length:0,me=0;O.morphAttributes.position!==void 0&&(me=1),O.morphAttributes.normal!==void 0&&(me=2),O.morphAttributes.color!==void 0&&(me=3);let W,ee,ge,be;if(X){let jt=Yn[X];W=jt.vertexShader,ee=jt.fragmentShader}else W=M.vertexShader,ee=M.fragmentShader,l.update(M),ge=l.getVertexShaderID(M),be=l.getFragmentShaderID(M);let ye=r.getRenderTarget(),De=J.isInstancedMesh===!0,He=J.isBatchedMesh===!0,Te=!!M.map,Fe=!!M.matcap,P=!!K,le=!!M.aoMap,Z=!!M.lightMap,re=!!M.bumpMap,$=!!M.normalMap,Ae=!!M.displacementMap,xe=!!M.emissiveMap,b=!!M.metalnessMap,E=!!M.roughnessMap,F=M.anisotropy>0,se=M.clearcoat>0,te=M.iridescence>0,j=M.sheen>0,Ee=M.transmission>0,ue=F&&!!M.anisotropyMap,ve=se&&!!M.clearcoatMap,Pe=se&&!!M.clearcoatNormalMap,ze=se&&!!M.clearcoatRoughnessMap,ne=te&&!!M.iridescenceMap,rt=te&&!!M.iridescenceThicknessMap,je=j&&!!M.sheenColorMap,Be=j&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,Me=!!M.specularColorMap,Ve=!!M.specularIntensityMap,ct=Ee&&!!M.transmissionMap,Ct=Ee&&!!M.thicknessMap,$e=!!M.gradientMap,ce=!!M.alphaMap,I=M.alphaTest>0,fe=!!M.alphaHash,pe=!!M.extensions,Ne=!!O.attributes.uv1,Le=!!O.attributes.uv2,mt=!!O.attributes.uv3,gt=Ri;return M.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(gt=r.toneMapping),{isWebGL2:h,shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:ee,defines:M.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:He,instancing:De,instancingColor:De&&J.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ye===null?r.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ft,map:Te,matcap:Fe,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:Y,aoMap:le,lightMap:Z,bumpMap:re,normalMap:$,displacementMap:d&&Ae,emissiveMap:xe,normalMapObjectSpace:$&&M.normalMapType===Op,normalMapTangentSpace:$&&M.normalMapType===Wd,metalnessMap:b,roughnessMap:E,anisotropy:F,anisotropyMap:ue,clearcoat:se,clearcoatMap:ve,clearcoatNormalMap:Pe,clearcoatRoughnessMap:ze,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:rt,sheen:j,sheenColorMap:je,sheenRoughnessMap:Be,specularMap:Ce,specularColorMap:Me,specularIntensityMap:Ve,transmission:Ee,transmissionMap:ct,thicknessMap:Ct,gradientMap:$e,opaque:M.transparent===!1&&M.blending===Ai,alphaMap:ce,alphaTest:I,alphaHash:fe,combine:M.combine,mapUv:Te&&_(M.map.channel),aoMapUv:le&&_(M.aoMap.channel),lightMapUv:Z&&_(M.lightMap.channel),bumpMapUv:re&&_(M.bumpMap.channel),normalMapUv:$&&_(M.normalMap.channel),displacementMapUv:Ae&&_(M.displacementMap.channel),emissiveMapUv:xe&&_(M.emissiveMap.channel),metalnessMapUv:b&&_(M.metalnessMap.channel),roughnessMapUv:E&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:ve&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:je&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(M.sheenRoughnessMap.channel),specularMapUv:Ce&&_(M.specularMap.channel),specularColorMapUv:Me&&_(M.specularColorMap.channel),specularIntensityMapUv:Ve&&_(M.specularIntensityMap.channel),transmissionMapUv:ct&&_(M.transmissionMap.channel),thicknessMapUv:Ct&&_(M.thicknessMap.channel),alphaMapUv:ce&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($||F),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ne,vertexUv2s:Le,vertexUv3s:mt,pointsUvs:J.isPoints===!0&&!!O.attributes.uv&&(Te||ce),fog:!!L,useFog:M.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:J.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:me,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&D.length>0,shadowMapType:r.shadowMap.type,toneMapping:gt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Te&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ft,flipSided:M.side===cn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:pe&&M.extensions.derivatives===!0,extensionFragDepth:pe&&M.extensions.fragDepth===!0,extensionDrawBuffers:pe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let D in M.defines)w.push(D),w.push(M.defines[D]);return M.isRawShaderMaterial===!1&&(y(w,M),x(w,M),w.push(r.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function y(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function v(M){let w=g[M.type],D;if(w){let B=Yn[w];D=Jc.clone(B.uniforms)}else D=M.uniforms;return D}function C(M,w){let D;for(let B=0,J=c.length;B<J;B++){let L=c[B];if(L.cacheKey===w){D=L,++D.usedTimes;break}}return D===void 0&&(D=new R_(r,w,M,s),c.push(D)),D}function S(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:N}}function L_(){let r=new WeakMap;function e(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function t(s){r.delete(s)}function n(s,o,a){r.get(s)[o]=a}function i(){r=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function I_(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function id(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function sd(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||I_),n.length>1&&n.sort(d||id),i.length>1&&i.sort(d||id)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function D_(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new sd,r.set(n,[o])):i>=s.length?(o=new sd,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function N_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new de};break;case"SpotLight":t={position:new A,direction:new A,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new A,halfWidth:new A,halfHeight:new A};break}return r[e.id]=t,t}}}function U_(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var O_=0;function F_(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function B_(r,e){let t=new N_,n=U_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new A);let s=new A,o=new Ue,a=new Ue;function l(h,u){let d=0,f=0,g=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let _=0,m=0,p=0,y=0,x=0,v=0,C=0,S=0,R=0,N=0,M=0;h.sort(F_);let w=u===!0?Math.PI:1;for(let B=0,J=h.length;B<J;B++){let L=h[B],O=L.color,k=L.intensity,K=L.distance,Y=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)d+=O.r*k*w,f+=O.g*k*w,g+=O.b*k*w;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],k);M++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*w),L.castShadow){let Q=L.shadow,ie=n.get(L);ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,i.directionalShadow[_]=ie,i.directionalShadowMap[_]=Y,i.directionalShadowMatrix[_]=L.shadow.matrix,v++}i.directional[_]=X,_++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(O).multiplyScalar(k*w),X.distance=K,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[p]=X;let Q=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,Q.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[p]=Q.matrix,L.castShadow){let ie=n.get(L);ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,i.spotShadow[p]=ie,i.spotShadowMap[p]=Y,S++}p++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(O).multiplyScalar(k),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=X,y++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*w),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Q=L.shadow,ie=n.get(L);ie.shadowBias=Q.bias,ie.shadowNormalBias=Q.normalBias,ie.shadowRadius=Q.radius,ie.shadowMapSize=Q.mapSize,ie.shadowCameraNear=Q.camera.near,ie.shadowCameraFar=Q.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=L.shadow.matrix,C++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(k*w),X.groundColor.copy(L.groundColor).multiplyScalar(k*w),i.hemi[x]=X,x++}}y>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_FLOAT_1,i.rectAreaLTC2=ae.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ae.LTC_HALF_1,i.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let D=i.hash;(D.directionalLength!==_||D.pointLength!==m||D.spotLength!==p||D.rectAreaLength!==y||D.hemiLength!==x||D.numDirectionalShadows!==v||D.numPointShadows!==C||D.numSpotShadows!==S||D.numSpotMaps!==R||D.numLightProbes!==M)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=S+R-N,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=M,D.directionalLength=_,D.pointLength=m,D.spotLength=p,D.rectAreaLength=y,D.hemiLength=x,D.numDirectionalShadows=v,D.numPointShadows=C,D.numSpotShadows=S,D.numSpotMaps=R,D.numLightProbes=M,i.version=O_++)}function c(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let v=h[y];if(v.isDirectionalLight){let C=i.directional[d];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),d++}else if(v.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let C=i.rectArea[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),a.identity(),o.copy(v.matrixWorld),o.premultiply(p),a.extractRotation(o),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function rd(r,e){let t=new B_(r,e),n=[],i=[];function s(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function H_(r,e){let t=new WeakMap;function n(s,o=0){let a=t.get(s),l;return a===void 0?(l=new rd(r,e),t.set(s,[l])):o>=a.length?(l=new rd(r,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var fc=class extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pc=class extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`;function G_(r,e,t){let n=new qr,i=new H,s=new H,o=new dt,a=new fc({depthPacking:Up}),l=new pc,c={},h=t.maxTextureSize,u={[Rn]:cn,[cn]:Rn,[ft]:ft},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:k_,fragmentShader:z_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new q(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Id;let p=this.type;this.render=function(S,R,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=r.getRenderTarget(),w=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),B=r.state;B.setBlending(Si),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=p!==ri&&this.type===ri,L=p===ri&&this.type!==ri;for(let O=0,k=S.length;O<k;O++){let K=S[O],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let X=Y.getFrameExtents();if(i.multiply(X),s.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/X.x),i.x=s.x*X.x,Y.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/X.y),i.y=s.y*X.y,Y.mapSize.y=s.y)),Y.map===null||J===!0||L===!0){let ie=this.type!==ri?{minFilter:Nt,magFilter:Nt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ui(i.x,i.y,ie),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let Q=Y.getViewportCount();for(let ie=0;ie<Q;ie++){let me=Y.getViewport(ie);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),B.viewport(o),Y.updateMatrices(K,ie),n=Y.getFrustum(),v(R,N,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===ri&&y(Y,N),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,w,D)};function y(S,R){let N=e.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ui(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(R,null,N,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(R,null,N,f,_,null)}function x(S,R,N,M){let w=null,D=N.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=N.isPointLight===!0?l:a,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=w.uuid,J=R.uuid,L=c[B];L===void 0&&(L={},c[B]=L);let O=L[J];O===void 0&&(O=w.clone(),L[J]=O,R.addEventListener("dispose",C)),w=O}if(w.visible=R.visible,w.wireframe=R.wireframe,M===ri?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let B=r.properties.get(w);B.light=N}return w}function v(S,R,N,M,w){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===ri)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld);let J=e.update(S),L=S.material;if(Array.isArray(L)){let O=J.groups;for(let k=0,K=O.length;k<K;k++){let Y=O[k],X=L[Y.materialIndex];if(X&&X.visible){let Q=x(S,X,M,w);S.onBeforeShadow(r,S,R,N,J,Q,Y),r.renderBufferDirect(N,null,J,Q,S,Y),S.onAfterShadow(r,S,R,N,J,Q,Y)}}}else if(L.visible){let O=x(S,L,M,w);S.onBeforeShadow(r,S,R,N,J,O,null),r.renderBufferDirect(N,null,J,O,S,null),S.onAfterShadow(r,S,R,N,J,O,null)}}let B=S.children;for(let J=0,L=B.length;J<L;J++)v(B[J],R,N,M,w)}function C(S){S.target.removeEventListener("dispose",C);for(let N in c){let M=c[N],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function V_(r,e,t){let n=t.isWebGL2;function i(){let I=!1,fe=new dt,pe=null,Ne=new dt(0,0,0,0);return{setMask:function(Le){pe!==Le&&!I&&(r.colorMask(Le,Le,Le,Le),pe=Le)},setLocked:function(Le){I=Le},setClear:function(Le,mt,gt,kt,jt){jt===!0&&(Le*=kt,mt*=kt,gt*=kt),fe.set(Le,mt,gt,kt),Ne.equals(fe)===!1&&(r.clearColor(Le,mt,gt,kt),Ne.copy(fe))},reset:function(){I=!1,pe=null,Ne.set(-1,0,0,0)}}}function s(){let I=!1,fe=null,pe=null,Ne=null;return{setTest:function(Le){Le?He(r.DEPTH_TEST):Te(r.DEPTH_TEST)},setMask:function(Le){fe!==Le&&!I&&(r.depthMask(Le),fe=Le)},setFunc:function(Le){if(pe!==Le){switch(Le){case cp:r.depthFunc(r.NEVER);break;case hp:r.depthFunc(r.ALWAYS);break;case up:r.depthFunc(r.LESS);break;case $o:r.depthFunc(r.LEQUAL);break;case dp:r.depthFunc(r.EQUAL);break;case fp:r.depthFunc(r.GEQUAL);break;case pp:r.depthFunc(r.GREATER);break;case mp:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=Le}},setLocked:function(Le){I=Le},setClear:function(Le){Ne!==Le&&(r.clearDepth(Le),Ne=Le)},reset:function(){I=!1,fe=null,pe=null,Ne=null}}}function o(){let I=!1,fe=null,pe=null,Ne=null,Le=null,mt=null,gt=null,kt=null,jt=null;return{setTest:function(xt){I||(xt?He(r.STENCIL_TEST):Te(r.STENCIL_TEST))},setMask:function(xt){fe!==xt&&!I&&(r.stencilMask(xt),fe=xt)},setFunc:function(xt,Qt,qn){(pe!==xt||Ne!==Qt||Le!==qn)&&(r.stencilFunc(xt,Qt,qn),pe=xt,Ne=Qt,Le=qn)},setOp:function(xt,Qt,qn){(mt!==xt||gt!==Qt||kt!==qn)&&(r.stencilOp(xt,Qt,qn),mt=xt,gt=Qt,kt=qn)},setLocked:function(xt){I=xt},setClear:function(xt){jt!==xt&&(r.clearStencil(xt),jt=xt)},reset:function(){I=!1,fe=null,pe=null,Ne=null,Le=null,mt=null,gt=null,kt=null,jt=null}}}let a=new i,l=new s,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,v=null,C=null,S=null,R=null,N=null,M=new de(0,0,0),w=0,D=!1,B=null,J=null,L=null,O=null,k=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,X=0,Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=X>=1):Q.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=X>=2);let ie=null,me={},W=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),ge=new dt().fromArray(W),be=new dt().fromArray(ee);function ye(I,fe,pe,Ne){let Le=new Uint8Array(4),mt=r.createTexture();r.bindTexture(I,mt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let gt=0;gt<pe;gt++)n&&(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)?r.texImage3D(fe,0,r.RGBA,1,1,Ne,0,r.RGBA,r.UNSIGNED_BYTE,Le):r.texImage2D(fe+gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Le);return mt}let De={};De[r.TEXTURE_2D]=ye(r.TEXTURE_2D,r.TEXTURE_2D,1),De[r.TEXTURE_CUBE_MAP]=ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(De[r.TEXTURE_2D_ARRAY]=ye(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),De[r.TEXTURE_3D]=ye(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),He(r.DEPTH_TEST),l.setFunc($o),xe(!1),b(Vh),He(r.CULL_FACE),$(Si);function He(I){d[I]!==!0&&(r.enable(I),d[I]=!0)}function Te(I){d[I]!==!1&&(r.disable(I),d[I]=!1)}function Fe(I,fe){return f[I]!==fe?(r.bindFramebuffer(I,fe),f[I]=fe,n&&(I===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=fe),I===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=fe)),!0):!1}function P(I,fe){let pe=_,Ne=!1;if(I)if(pe=g.get(fe),pe===void 0&&(pe=[],g.set(fe,pe)),I.isWebGLMultipleRenderTargets){let Le=I.texture;if(pe.length!==Le.length||pe[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,gt=Le.length;mt<gt;mt++)pe[mt]=r.COLOR_ATTACHMENT0+mt;pe.length=Le.length,Ne=!0}}else pe[0]!==r.COLOR_ATTACHMENT0&&(pe[0]=r.COLOR_ATTACHMENT0,Ne=!0);else pe[0]!==r.BACK&&(pe[0]=r.BACK,Ne=!0);Ne&&(t.isWebGL2?r.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function le(I){return m!==I?(r.useProgram(I),m=I,!0):!1}let Z={[ts]:r.FUNC_ADD,[$f]:r.FUNC_SUBTRACT,[Zf]:r.FUNC_REVERSE_SUBTRACT};if(n)Z[qh]=r.MIN,Z[Yh]=r.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(Z[qh]=I.MIN_EXT,Z[Yh]=I.MAX_EXT)}let re={[Kf]:r.ZERO,[Jf]:r.ONE,[jf]:r.SRC_COLOR,[Kl]:r.SRC_ALPHA,[sp]:r.SRC_ALPHA_SATURATE,[np]:r.DST_COLOR,[ep]:r.DST_ALPHA,[Qf]:r.ONE_MINUS_SRC_COLOR,[Jl]:r.ONE_MINUS_SRC_ALPHA,[ip]:r.ONE_MINUS_DST_COLOR,[tp]:r.ONE_MINUS_DST_ALPHA,[rp]:r.CONSTANT_COLOR,[op]:r.ONE_MINUS_CONSTANT_COLOR,[ap]:r.CONSTANT_ALPHA,[lp]:r.ONE_MINUS_CONSTANT_ALPHA};function $(I,fe,pe,Ne,Le,mt,gt,kt,jt,xt){if(I===Si){p===!0&&(Te(r.BLEND),p=!1);return}if(p===!1&&(He(r.BLEND),p=!0),I!==Yf){if(I!==y||xt!==D){if((x!==ts||S!==ts)&&(r.blendEquation(r.FUNC_ADD),x=ts,S=ts),xt)switch(I){case Ai:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vt:r.blendFunc(r.ONE,r.ONE);break;case Wh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xh:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Ai:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vt:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Wh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Xh:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,C=null,R=null,N=null,M.set(0,0,0),w=0,y=I,D=xt}return}Le=Le||fe,mt=mt||pe,gt=gt||Ne,(fe!==x||Le!==S)&&(r.blendEquationSeparate(Z[fe],Z[Le]),x=fe,S=Le),(pe!==v||Ne!==C||mt!==R||gt!==N)&&(r.blendFuncSeparate(re[pe],re[Ne],re[mt],re[gt]),v=pe,C=Ne,R=mt,N=gt),(kt.equals(M)===!1||jt!==w)&&(r.blendColor(kt.r,kt.g,kt.b,jt),M.copy(kt),w=jt),y=I,D=!1}function Ae(I,fe){I.side===ft?Te(r.CULL_FACE):He(r.CULL_FACE);let pe=I.side===cn;fe&&(pe=!pe),xe(pe),I.blending===Ai&&I.transparent===!1?$(Si):$(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let Ne=I.stencilWrite;c.setTest(Ne),Ne&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),F(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?He(r.SAMPLE_ALPHA_TO_COVERAGE):Te(r.SAMPLE_ALPHA_TO_COVERAGE)}function xe(I){B!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),B=I)}function b(I){I!==Xf?(He(r.CULL_FACE),I!==J&&(I===Vh?r.cullFace(r.BACK):I===qf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Te(r.CULL_FACE),J=I}function E(I){I!==L&&(Y&&r.lineWidth(I),L=I)}function F(I,fe,pe){I?(He(r.POLYGON_OFFSET_FILL),(O!==fe||k!==pe)&&(r.polygonOffset(fe,pe),O=fe,k=pe)):Te(r.POLYGON_OFFSET_FILL)}function se(I){I?He(r.SCISSOR_TEST):Te(r.SCISSOR_TEST)}function te(I){I===void 0&&(I=r.TEXTURE0+K-1),ie!==I&&(r.activeTexture(I),ie=I)}function j(I,fe,pe){pe===void 0&&(ie===null?pe=r.TEXTURE0+K-1:pe=ie);let Ne=me[pe];Ne===void 0&&(Ne={type:void 0,texture:void 0},me[pe]=Ne),(Ne.type!==I||Ne.texture!==fe)&&(ie!==pe&&(r.activeTexture(pe),ie=pe),r.bindTexture(I,fe||De[I]),Ne.type=I,Ne.texture=fe)}function Ee(){let I=me[ie];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ue(){try{r.compressedTexImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{r.compressedTexImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{r.texSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ze(){try{r.texSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function je(){try{r.texStorage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Be(){try{r.texStorage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{r.texImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{r.texImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(I){ge.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),ge.copy(I))}function ct(I){be.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),be.copy(I))}function Ct(I,fe){let pe=u.get(fe);pe===void 0&&(pe=new WeakMap,u.set(fe,pe));let Ne=pe.get(I);Ne===void 0&&(Ne=r.getUniformBlockIndex(fe,I.name),pe.set(I,Ne))}function $e(I,fe){let Ne=u.get(fe).get(I);h.get(fe)!==Ne&&(r.uniformBlockBinding(fe,Ne,I.__bindingPointIndex),h.set(fe,Ne))}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},ie=null,me={},f={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,v=null,C=null,S=null,R=null,N=null,M=new de(0,0,0),w=0,D=!1,B=null,J=null,L=null,O=null,k=null,ge.set(0,0,r.canvas.width,r.canvas.height),be.set(0,0,r.canvas.width,r.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:He,disable:Te,bindFramebuffer:Fe,drawBuffers:P,useProgram:le,setBlending:$,setMaterial:Ae,setFlipSided:xe,setCullFace:b,setLineWidth:E,setPolygonOffset:F,setScissorTest:se,activeTexture:te,bindTexture:j,unbindTexture:Ee,compressedTexImage2D:ue,compressedTexImage3D:ve,texImage2D:Ce,texImage3D:Me,updateUBOMapping:Ct,uniformBlockBinding:$e,texStorage2D:je,texStorage3D:Be,texSubImage2D:Pe,texSubImage3D:ze,compressedTexSubImage2D:ne,compressedTexSubImage3D:rt,scissor:Ve,viewport:ct,reset:ce}}function W_(r,e,t,n,i,s,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,E){return f?new OffscreenCanvas(b,E):Xr("canvas")}function _(b,E,F,se){let te=1;if((b.width>se||b.height>se)&&(te=se/Math.max(b.width,b.height)),te<1||E===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let j=E?ta:Math.floor,Ee=j(te*b.width),ue=j(te*b.height);u===void 0&&(u=g(Ee,ue));let ve=F?g(Ee,ue):u;return ve.width=Ee,ve.height=ue,ve.getContext("2d").drawImage(b,0,0,Ee,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+Ee+"x"+ue+")."),ve}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return nc(b.width)&&nc(b.height)}function p(b){return a?!1:b.wrapS!==xn||b.wrapT!==xn||b.minFilter!==Nt&&b.minFilter!==nn}function y(b,E){return b.generateMipmaps&&E&&b.minFilter!==Nt&&b.minFilter!==nn}function x(b){r.generateMipmap(b)}function v(b,E,F,se,te=!1){if(a===!1)return E;if(b!==null){if(r[b]!==void 0)return r[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j=E;if(E===r.RED&&(F===r.FLOAT&&(j=r.R32F),F===r.HALF_FLOAT&&(j=r.R16F),F===r.UNSIGNED_BYTE&&(j=r.R8)),E===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(j=r.R8UI),F===r.UNSIGNED_SHORT&&(j=r.R16UI),F===r.UNSIGNED_INT&&(j=r.R32UI),F===r.BYTE&&(j=r.R8I),F===r.SHORT&&(j=r.R16I),F===r.INT&&(j=r.R32I)),E===r.RG&&(F===r.FLOAT&&(j=r.RG32F),F===r.HALF_FLOAT&&(j=r.RG16F),F===r.UNSIGNED_BYTE&&(j=r.RG8)),E===r.RGBA){let Ee=te?Jo:ot.getTransfer(se);F===r.FLOAT&&(j=r.RGBA32F),F===r.HALF_FLOAT&&(j=r.RGBA16F),F===r.UNSIGNED_BYTE&&(j=Ee===yt?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function C(b,E,F){return y(b,F)===!0||b.isFramebufferTexture&&b.minFilter!==Nt&&b.minFilter!==nn?Math.log2(Math.max(E.width,E.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?E.mipmaps.length:1}function S(b){return b===Nt||b===Zo||b===Ur?r.NEAREST:r.LINEAR}function R(b){let E=b.target;E.removeEventListener("dispose",R),M(E),E.isVideoTexture&&h.delete(E)}function N(b){let E=b.target;E.removeEventListener("dispose",N),D(E)}function M(b){let E=n.get(b);if(E.__webglInit===void 0)return;let F=b.source,se=d.get(F);if(se){let te=se[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&w(b),Object.keys(se).length===0&&d.delete(F)}n.remove(b)}function w(b){let E=n.get(b);r.deleteTexture(E.__webglTexture);let F=b.source,se=d.get(F);delete se[E.__cacheKey],o.memory.textures--}function D(b){let E=b.texture,F=n.get(b),se=n.get(E);if(se.__webglTexture!==void 0&&(r.deleteTexture(se.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(F.__webglFramebuffer[te]))for(let j=0;j<F.__webglFramebuffer[te].length;j++)r.deleteFramebuffer(F.__webglFramebuffer[te][j]);else r.deleteFramebuffer(F.__webglFramebuffer[te]);F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer[te])}else{if(Array.isArray(F.__webglFramebuffer))for(let te=0;te<F.__webglFramebuffer.length;te++)r.deleteFramebuffer(F.__webglFramebuffer[te]);else r.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&r.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&r.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let te=0;te<F.__webglColorRenderbuffer.length;te++)F.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(F.__webglColorRenderbuffer[te]);F.__webglDepthRenderbuffer&&r.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let te=0,j=E.length;te<j;te++){let Ee=n.get(E[te]);Ee.__webglTexture&&(r.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(E[te])}n.remove(E),n.remove(b)}let B=0;function J(){B=0}function L(){let b=B;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),B+=1,b}function O(b){let E=[];return E.push(b.wrapS),E.push(b.wrapT),E.push(b.wrapR||0),E.push(b.magFilter),E.push(b.minFilter),E.push(b.anisotropy),E.push(b.internalFormat),E.push(b.format),E.push(b.type),E.push(b.generateMipmaps),E.push(b.premultiplyAlpha),E.push(b.flipY),E.push(b.unpackAlignment),E.push(b.colorSpace),E.join()}function k(b,E){let F=n.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){let se=b.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(F,b,E);return}}t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+E)}function K(b,E){let F=n.get(b);if(b.version>0&&F.__version!==b.version){ge(F,b,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+E)}function Y(b,E){let F=n.get(b);if(b.version>0&&F.__version!==b.version){ge(F,b,E);return}t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+E)}function X(b,E){let F=n.get(b);if(b.version>0&&F.__version!==b.version){be(F,b,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+E)}let Q={[ci]:r.REPEAT,[xn]:r.CLAMP_TO_EDGE,[Vr]:r.MIRRORED_REPEAT},ie={[Nt]:r.NEAREST,[Zo]:r.NEAREST_MIPMAP_NEAREST,[Ur]:r.NEAREST_MIPMAP_LINEAR,[nn]:r.LINEAR,[Wc]:r.LINEAR_MIPMAP_NEAREST,[Pi]:r.LINEAR_MIPMAP_LINEAR},me={[Fp]:r.NEVER,[Vp]:r.ALWAYS,[Bp]:r.LESS,[Xd]:r.LEQUAL,[Hp]:r.EQUAL,[Gp]:r.GEQUAL,[kp]:r.GREATER,[zp]:r.NOTEQUAL};function W(b,E,F){if(F?(r.texParameteri(b,r.TEXTURE_WRAP_S,Q[E.wrapS]),r.texParameteri(b,r.TEXTURE_WRAP_T,Q[E.wrapT]),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,Q[E.wrapR]),r.texParameteri(b,r.TEXTURE_MAG_FILTER,ie[E.magFilter]),r.texParameteri(b,r.TEXTURE_MIN_FILTER,ie[E.minFilter])):(r.texParameteri(b,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(b,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(b===r.TEXTURE_3D||b===r.TEXTURE_2D_ARRAY)&&r.texParameteri(b,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(E.wrapS!==xn||E.wrapT!==xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(b,r.TEXTURE_MAG_FILTER,S(E.magFilter)),r.texParameteri(b,r.TEXTURE_MIN_FILTER,S(E.minFilter)),E.minFilter!==Nt&&E.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(r.texParameteri(b,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(b,r.TEXTURE_COMPARE_FUNC,me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Nt||E.minFilter!==Ur&&E.minFilter!==Pi||E.type===ai&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Wr&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(r.texParameterf(b,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function ee(b,E){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,E.addEventListener("dispose",R));let se=E.source,te=d.get(se);te===void 0&&(te={},d.set(se,te));let j=O(E);if(j!==b.__cacheKey){te[j]===void 0&&(te[j]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,F=!0),te[j].usedTimes++;let Ee=te[b.__cacheKey];Ee!==void 0&&(te[b.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(E)),b.__cacheKey=j,b.__webglTexture=te[j].texture}return F}function ge(b,E,F){let se=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=r.TEXTURE_3D);let te=ee(b,E),j=E.source;t.bindTexture(se,b.__webglTexture,r.TEXTURE0+F);let Ee=n.get(j);if(j.version!==Ee.__version||te===!0){t.activeTexture(r.TEXTURE0+F);let ue=ot.getPrimaries(ot.workingColorSpace),ve=E.colorSpace===ln?null:ot.getPrimaries(E.colorSpace),Pe=E.colorSpace===ln||ue===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ze=p(E)&&m(E.image)===!1,ne=_(E.image,ze,!1,i.maxTextureSize);ne=xe(E,ne);let rt=m(ne)||a,je=s.convert(E.format,E.colorSpace),Be=s.convert(E.type),Ce=v(E.internalFormat,je,Be,E.colorSpace,E.isVideoTexture);W(se,E,rt);let Me,Ve=E.mipmaps,ct=a&&E.isVideoTexture!==!0&&Ce!==zd,Ct=Ee.__version===void 0||te===!0,$e=C(E,ne,rt);if(E.isDepthTexture)Ce=r.DEPTH_COMPONENT,a?E.type===ai?Ce=r.DEPTH_COMPONENT32F:E.type===bi?Ce=r.DEPTH_COMPONENT24:E.type===ss?Ce=r.DEPTH24_STENCIL8:Ce=r.DEPTH_COMPONENT16:E.type===ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===rs&&Ce===r.DEPTH_COMPONENT&&E.type!==Xc&&E.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=bi,Be=s.convert(E.type)),E.format===Qs&&Ce===r.DEPTH_COMPONENT&&(Ce=r.DEPTH_STENCIL,E.type!==ss&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ss,Be=s.convert(E.type))),Ct&&(ct?t.texStorage2D(r.TEXTURE_2D,1,Ce,ne.width,ne.height):t.texImage2D(r.TEXTURE_2D,0,Ce,ne.width,ne.height,0,je,Be,null));else if(E.isDataTexture)if(Ve.length>0&&rt){ct&&Ct&&t.texStorage2D(r.TEXTURE_2D,$e,Ce,Ve[0].width,Ve[0].height);for(let ce=0,I=Ve.length;ce<I;ce++)Me=Ve[ce],ct?t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Me.width,Me.height,je,Be,Me.data):t.texImage2D(r.TEXTURE_2D,ce,Ce,Me.width,Me.height,0,je,Be,Me.data);E.generateMipmaps=!1}else ct?(Ct&&t.texStorage2D(r.TEXTURE_2D,$e,Ce,ne.width,ne.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne.width,ne.height,je,Be,ne.data)):t.texImage2D(r.TEXTURE_2D,0,Ce,ne.width,ne.height,0,je,Be,ne.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ct&&Ct&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,Ce,Ve[0].width,Ve[0].height,ne.depth);for(let ce=0,I=Ve.length;ce<I;ce++)Me=Ve[ce],E.format!==Sn?je!==null?ct?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,ne.depth,je,Me.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,Ce,Me.width,Me.height,ne.depth,0,Me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,Me.width,Me.height,ne.depth,je,Be,Me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,Ce,Me.width,Me.height,ne.depth,0,je,Be,Me.data)}else{ct&&Ct&&t.texStorage2D(r.TEXTURE_2D,$e,Ce,Ve[0].width,Ve[0].height);for(let ce=0,I=Ve.length;ce<I;ce++)Me=Ve[ce],E.format!==Sn?je!==null?ct?t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,Me.width,Me.height,je,Me.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,Ce,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?t.texSubImage2D(r.TEXTURE_2D,ce,0,0,Me.width,Me.height,je,Be,Me.data):t.texImage2D(r.TEXTURE_2D,ce,Ce,Me.width,Me.height,0,je,Be,Me.data)}else if(E.isDataArrayTexture)ct?(Ct&&t.texStorage3D(r.TEXTURE_2D_ARRAY,$e,Ce,ne.width,ne.height,ne.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,je,Be,ne.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ce,ne.width,ne.height,ne.depth,0,je,Be,ne.data);else if(E.isData3DTexture)ct?(Ct&&t.texStorage3D(r.TEXTURE_3D,$e,Ce,ne.width,ne.height,ne.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,je,Be,ne.data)):t.texImage3D(r.TEXTURE_3D,0,Ce,ne.width,ne.height,ne.depth,0,je,Be,ne.data);else if(E.isFramebufferTexture){if(Ct)if(ct)t.texStorage2D(r.TEXTURE_2D,$e,Ce,ne.width,ne.height);else{let ce=ne.width,I=ne.height;for(let fe=0;fe<$e;fe++)t.texImage2D(r.TEXTURE_2D,fe,Ce,ce,I,0,je,Be,null),ce>>=1,I>>=1}}else if(Ve.length>0&&rt){ct&&Ct&&t.texStorage2D(r.TEXTURE_2D,$e,Ce,Ve[0].width,Ve[0].height);for(let ce=0,I=Ve.length;ce<I;ce++)Me=Ve[ce],ct?t.texSubImage2D(r.TEXTURE_2D,ce,0,0,je,Be,Me):t.texImage2D(r.TEXTURE_2D,ce,Ce,je,Be,Me);E.generateMipmaps=!1}else ct?(Ct&&t.texStorage2D(r.TEXTURE_2D,$e,Ce,ne.width,ne.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,je,Be,ne)):t.texImage2D(r.TEXTURE_2D,0,Ce,je,Be,ne);y(E,rt)&&x(se),Ee.__version=j.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function be(b,E,F){if(E.image.length!==6)return;let se=ee(b,E),te=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+F);let j=n.get(te);if(te.version!==j.__version||se===!0){t.activeTexture(r.TEXTURE0+F);let Ee=ot.getPrimaries(ot.workingColorSpace),ue=E.colorSpace===ln?null:ot.getPrimaries(E.colorSpace),ve=E.colorSpace===ln||Ee===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,ze=E.image[0]&&E.image[0].isDataTexture,ne=[];for(let ce=0;ce<6;ce++)!Pe&&!ze?ne[ce]=_(E.image[ce],!1,!0,i.maxCubemapSize):ne[ce]=ze?E.image[ce].image:E.image[ce],ne[ce]=xe(E,ne[ce]);let rt=ne[0],je=m(rt)||a,Be=s.convert(E.format,E.colorSpace),Ce=s.convert(E.type),Me=v(E.internalFormat,Be,Ce,E.colorSpace),Ve=a&&E.isVideoTexture!==!0,ct=j.__version===void 0||se===!0,Ct=C(E,rt,je);W(r.TEXTURE_CUBE_MAP,E,je);let $e;if(Pe){Ve&&ct&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ct,Me,rt.width,rt.height);for(let ce=0;ce<6;ce++){$e=ne[ce].mipmaps;for(let I=0;I<$e.length;I++){let fe=$e[I];E.format!==Sn?Be!==null?Ve?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,fe.width,fe.height,Be,fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Me,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,0,0,fe.width,fe.height,Be,Ce,fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I,Me,fe.width,fe.height,0,Be,Ce,fe.data)}}}else{$e=E.mipmaps,Ve&&ct&&($e.length>0&&Ct++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Ct,Me,ne[0].width,ne[0].height));for(let ce=0;ce<6;ce++)if(ze){Ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ne[ce].width,ne[ce].height,Be,Ce,ne[ce].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Me,ne[ce].width,ne[ce].height,0,Be,Ce,ne[ce].data);for(let I=0;I<$e.length;I++){let pe=$e[I].image[ce].image;Ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,pe.width,pe.height,Be,Ce,pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Me,pe.width,pe.height,0,Be,Ce,pe.data)}}else{Ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Be,Ce,ne[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Me,Be,Ce,ne[ce]);for(let I=0;I<$e.length;I++){let fe=$e[I];Ve?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,0,0,Be,Ce,fe.image[ce]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,I+1,Me,Be,Ce,fe.image[ce])}}}y(E,je)&&x(r.TEXTURE_CUBE_MAP),j.__version=te.version,E.onUpdate&&E.onUpdate(E)}b.__version=E.version}function ye(b,E,F,se,te,j){let Ee=s.convert(F.format,F.colorSpace),ue=s.convert(F.type),ve=v(F.internalFormat,Ee,ue,F.colorSpace);if(!n.get(E).__hasExternalTextures){let ze=Math.max(1,E.width>>j),ne=Math.max(1,E.height>>j);te===r.TEXTURE_3D||te===r.TEXTURE_2D_ARRAY?t.texImage3D(te,j,ve,ze,ne,E.depth,0,Ee,ue,null):t.texImage2D(te,j,ve,ze,ne,0,Ee,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,b),$(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,te,n.get(F).__webglTexture,0,re(E)):(te===r.TEXTURE_2D||te>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,se,te,n.get(F).__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function De(b,E,F){if(r.bindRenderbuffer(r.RENDERBUFFER,b),E.depthBuffer&&!E.stencilBuffer){let se=a===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(F||$(E)){let te=E.depthTexture;te&&te.isDepthTexture&&(te.type===ai?se=r.DEPTH_COMPONENT32F:te.type===bi&&(se=r.DEPTH_COMPONENT24));let j=re(E);$(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j,se,E.width,E.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,j,se,E.width,E.height)}else r.renderbufferStorage(r.RENDERBUFFER,se,E.width,E.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,b)}else if(E.depthBuffer&&E.stencilBuffer){let se=re(E);F&&$(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,se,r.DEPTH24_STENCIL8,E.width,E.height):$(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,se,r.DEPTH24_STENCIL8,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,b)}else{let se=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let te=0;te<se.length;te++){let j=se[te],Ee=s.convert(j.format,j.colorSpace),ue=s.convert(j.type),ve=v(j.internalFormat,Ee,ue,j.colorSpace),Pe=re(E);F&&$(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pe,ve,E.width,E.height):$(E)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pe,ve,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ve,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function He(b,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,b),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let se=n.get(E.depthTexture).__webglTexture,te=re(E);if(E.depthTexture.format===rs)$(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,se,0);else if(E.depthTexture.format===Qs)$(E)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0,te):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Te(b){let E=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!E.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");He(E.__webglFramebuffer,b)}else if(F){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]=r.createRenderbuffer(),De(E.__webglDepthbuffer[se],b,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=r.createRenderbuffer(),De(E.__webglDepthbuffer,b,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(b,E,F){let se=n.get(b);E!==void 0&&ye(se.__webglFramebuffer,b,b.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&Te(b)}function P(b){let E=b.texture,F=n.get(b),se=n.get(E);b.addEventListener("dispose",N),b.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture()),se.__version=E.version,o.memory.textures++);let te=b.isWebGLCubeRenderTarget===!0,j=b.isWebGLMultipleRenderTargets===!0,Ee=m(b)||a;if(te){F.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(a&&E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer[ue]=[];for(let ve=0;ve<E.mipmaps.length;ve++)F.__webglFramebuffer[ue][ve]=r.createFramebuffer()}else F.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){F.__webglFramebuffer=[];for(let ue=0;ue<E.mipmaps.length;ue++)F.__webglFramebuffer[ue]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(j)if(i.drawBuffers){let ue=b.texture;for(let ve=0,Pe=ue.length;ve<Pe;ve++){let ze=n.get(ue[ve]);ze.__webglTexture===void 0&&(ze.__webglTexture=r.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&$(b)===!1){let ue=j?E:[E];F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let Pe=ue[ve];F.__webglColorRenderbuffer[ve]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[ve]);let ze=s.convert(Pe.format,Pe.colorSpace),ne=s.convert(Pe.type),rt=v(Pe.internalFormat,ze,ne,Pe.colorSpace,b.isXRRenderTarget===!0),je=re(b);r.renderbufferStorageMultisample(r.RENDERBUFFER,je,rt,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,F.__webglColorRenderbuffer[ve])}r.bindRenderbuffer(r.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),De(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(te){t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture),W(r.TEXTURE_CUBE_MAP,E,Ee);for(let ue=0;ue<6;ue++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)ye(F.__webglFramebuffer[ue][ve],b,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ve);else ye(F.__webglFramebuffer[ue],b,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(E,Ee)&&x(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){let ue=b.texture;for(let ve=0,Pe=ue.length;ve<Pe;ve++){let ze=ue[ve],ne=n.get(ze);t.bindTexture(r.TEXTURE_2D,ne.__webglTexture),W(r.TEXTURE_2D,ze,Ee),ye(F.__webglFramebuffer,b,ze,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,0),y(ze,Ee)&&x(r.TEXTURE_2D)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?ue=b.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ue,se.__webglTexture),W(ue,E,Ee),a&&E.mipmaps&&E.mipmaps.length>0)for(let ve=0;ve<E.mipmaps.length;ve++)ye(F.__webglFramebuffer[ve],b,E,r.COLOR_ATTACHMENT0,ue,ve);else ye(F.__webglFramebuffer,b,E,r.COLOR_ATTACHMENT0,ue,0);y(E,Ee)&&x(ue),t.unbindTexture()}b.depthBuffer&&Te(b)}function le(b){let E=m(b)||a,F=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let se=0,te=F.length;se<te;se++){let j=F[se];if(y(j,E)){let Ee=b.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,ue=n.get(j).__webglTexture;t.bindTexture(Ee,ue),x(Ee),t.unbindTexture()}}}function Z(b){if(a&&b.samples>0&&$(b)===!1){let E=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],F=b.width,se=b.height,te=r.COLOR_BUFFER_BIT,j=[],Ee=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=n.get(b),ve=b.isWebGLMultipleRenderTargets===!0;if(ve)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){j.push(r.COLOR_ATTACHMENT0+Pe),b.depthBuffer&&j.push(Ee);let ze=ue.__ignoreDepthValues!==void 0?ue.__ignoreDepthValues:!1;if(ze===!1&&(b.depthBuffer&&(te|=r.DEPTH_BUFFER_BIT),b.stencilBuffer&&(te|=r.STENCIL_BUFFER_BIT)),ve&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ue.__webglColorRenderbuffer[Pe]),ze===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[Ee]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[Ee])),ve){let ne=n.get(E[Pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ne,0)}r.blitFramebuffer(0,0,F,se,0,0,F,se,te,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ve)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.RENDERBUFFER,ue.__webglColorRenderbuffer[Pe]);let ze=n.get(E[Pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pe,r.TEXTURE_2D,ze,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}}function re(b){return Math.min(i.maxSamples,b.samples)}function $(b){let E=n.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ae(b){let E=o.render.frame;h.get(b)!==E&&(h.set(b,E),b.update())}function xe(b,E){let F=b.colorSpace,se=b.format,te=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===tc||F!==Ft&&F!==ln&&(ot.getTransfer(F)===yt?a===!1?e.has("EXT_sRGB")===!0&&se===Sn?(b.format=tc,b.minFilter=nn,b.generateMipmaps=!1):E=na.sRGBToLinear(E):(se!==Sn||te!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),E}this.allocateTextureUnit=L,this.resetTextureUnits=J,this.setTexture2D=k,this.setTexture2DArray=K,this.setTexture3D=Y,this.setTextureCube=X,this.rebindTextures=Fe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=$}function X_(r,e,t){let n=t.isWebGL2;function i(s,o=ln){let a,l=ot.getTransfer(o);if(s===Ci)return r.UNSIGNED_BYTE;if(s===Od)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Fd)return r.UNSIGNED_SHORT_5_5_5_1;if(s===bp)return r.BYTE;if(s===Tp)return r.SHORT;if(s===Xc)return r.UNSIGNED_SHORT;if(s===Ud)return r.INT;if(s===bi)return r.UNSIGNED_INT;if(s===ai)return r.FLOAT;if(s===Wr)return n?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Sp)return r.ALPHA;if(s===Sn)return r.RGBA;if(s===Ap)return r.LUMINANCE;if(s===Rp)return r.LUMINANCE_ALPHA;if(s===rs)return r.DEPTH_COMPONENT;if(s===Qs)return r.DEPTH_STENCIL;if(s===tc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Cp)return r.RED;if(s===Bd)return r.RED_INTEGER;if(s===Pp)return r.RG;if(s===Hd)return r.RG_INTEGER;if(s===kd)return r.RGBA_INTEGER;if(s===fl||s===pl||s===ml||s===gl)if(l===yt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===fl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===pl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===fl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===pl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ml)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===gl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Zh||s===Kh||s===Jh||s===jh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Zh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Kh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Jh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===zd)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Qh||s===eu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Qh)return l===yt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===eu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===tu||s===nu||s===iu||s===su||s===ru||s===ou||s===au||s===lu||s===cu||s===hu||s===uu||s===du||s===fu||s===pu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===tu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===nu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===iu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===su)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ru)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ou)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===au)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===lu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===cu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===hu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===uu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===du)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===pu)return l===yt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===xl||s===mu||s===gu)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===xl)return l===yt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===mu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===gu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Lp||s===xu||s===_u||s===yu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===xl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===xu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_u)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===yu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ss?n?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var mc=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},oe=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},q_={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gc=class extends hi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=t.getContextAttributes(),m=null,p=null,y=[],x=[],v=new H,C=null,S=new Ot;S.layers.enable(1),S.viewport=new dt;let R=new Ot;R.layers.enable(2),R.viewport=new dt;let N=[S,R],M=new mc;M.layers.enable(1),M.layers.enable(2);let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ee=y[W];return ee===void 0&&(ee=new Hr,y[W]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(W){let ee=y[W];return ee===void 0&&(ee=new Hr,y[W]=ee),ee.getGripSpace()},this.getHand=function(W){let ee=y[W];return ee===void 0&&(ee=new Hr,y[W]=ee),ee.getHandSpace()};function B(W){let ee=x.indexOf(W.inputSource);if(ee===-1)return;let ge=y[ee];ge!==void 0&&(ge.update(W.inputSource,W.frame,c||o),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",L);for(let W=0;W<y.length;W++){let ee=x[W];ee!==null&&(x[W]=null,y[W].disconnect(ee))}w=null,D=null,e.setRenderTarget(m),f=null,d=null,u=null,i=null,p=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",J),i.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ui(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ee=null,ge=null,be=null;_.depth&&(be=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?Qs:rs,ge=_.stencil?ss:bi);let ye={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ye),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new ui(d.textureWidth,d.textureHeight,{format:Sn,type:Ci,depthTexture:new ua(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let De=e.properties.get(p);De.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(W){for(let ee=0;ee<W.removed.length;ee++){let ge=W.removed[ee],be=x.indexOf(ge);be>=0&&(x[be]=null,y[be].disconnect(ge))}for(let ee=0;ee<W.added.length;ee++){let ge=W.added[ee],be=x.indexOf(ge);if(be===-1){for(let De=0;De<y.length;De++)if(De>=x.length){x.push(ge),be=De;break}else if(x[De]===null){x[De]=ge,be=De;break}if(be===-1)break}let ye=y[be];ye&&ye.connect(ge)}}let O=new A,k=new A;function K(W,ee,ge){O.setFromMatrixPosition(ee.matrixWorld),k.setFromMatrixPosition(ge.matrixWorld);let be=O.distanceTo(k),ye=ee.projectionMatrix.elements,De=ge.projectionMatrix.elements,He=ye[14]/(ye[10]-1),Te=ye[14]/(ye[10]+1),Fe=(ye[9]+1)/ye[5],P=(ye[9]-1)/ye[5],le=(ye[8]-1)/ye[0],Z=(De[8]+1)/De[0],re=He*le,$=He*Z,Ae=be/(-le+Z),xe=Ae*-le;ee.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(xe),W.translateZ(Ae),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let b=He+Ae,E=Te+Ae,F=re-xe,se=$+(be-xe),te=Fe*Te/E*b,j=P*Te/E*b;W.projectionMatrix.makePerspective(F,se,te,j,b,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function Y(W,ee){ee===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ee.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;M.near=R.near=S.near=W.near,M.far=R.far=S.far=W.far,(w!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,D=M.far);let ee=W.parent,ge=M.cameras;Y(M,ee);for(let be=0;be<ge.length;be++)Y(ge[be],ee);ge.length===2?K(M,S,R):M.projectionMatrix.copy(S.projectionMatrix),X(W,M,ee)};function X(W,ee,ge){ge===null?W.matrix.copy(ee.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(ee.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ee.projectionMatrix),W.projectionMatrixInverse.copy(ee.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=tr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let Q=null;function ie(W,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let be=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,be=!0);for(let ye=0;ye<ge.length;ye++){let De=ge[ye],He=null;if(f!==null)He=f.getViewport(De);else{let Fe=u.getViewSubImage(d,De);He=Fe.viewport,ye===0&&(e.setRenderTargetTextures(p,Fe.colorTexture,d.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(p))}let Te=N[ye];Te===void 0&&(Te=new Ot,Te.layers.enable(ye),Te.viewport=new dt,N[ye]=Te),Te.matrix.fromArray(De.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(De.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(He.x,He.y,He.width,He.height),ye===0&&(M.matrix.copy(Te.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),be===!0&&M.cameras.push(Te)}}for(let ge=0;ge<y.length;ge++){let be=x[ge],ye=y[ge];be!==null&&ye!==void 0&&ye.update(be,ee,c||o)}Q&&Q(W,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let me=new Kd;me.setAnimationLoop(ie),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}};function Y_(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zd(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=r._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $_(r,e,t,n){let i={},s={},o=[],a=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let C=x.program;n.updateUBOMapping(y,C);let S=e.render.frame;s[y.id]!==S&&(d(y),s[y.id]=S)}function h(y){let x=u();y.__bindingPointIndex=x;let v=r.createBuffer(),C=y.__size,S=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,C,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],v=y.uniforms,C=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let S=0,R=v.length;S<R;S++){let N=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=N.length;M<w;M++){let D=N[M];if(f(D,S,M,C)===!0){let B=D.__offset,J=Array.isArray(D.value)?D.value:[D.value],L=0;for(let O=0;O<J.length;O++){let k=J[O],K=_(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,B+L,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,L),L+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,D.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,x,v,C){let S=y.value,R=x+"_"+v;if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:C[R]=S.clone(),!0;{let N=C[R];if(typeof S=="number"||typeof S=="boolean"){if(N!==S)return C[R]=S,!0}else if(N.equals(S)===!1)return N.copy(S),!0}return!1}function g(y){let x=y.uniforms,v=0,C=16;for(let R=0,N=x.length;R<N;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let w=0,D=M.length;w<D;w++){let B=M[w],J=Array.isArray(B.value)?B.value:[B.value];for(let L=0,O=J.length;L<O;L++){let k=J[L],K=_(k),Y=v%C;Y!==0&&C-Y<K.boundary&&(v+=C-Y),B.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=K.storage}}}let S=v%C;return S>0&&(v+=C-S),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Yr=class{constructor(e={}){let{canvas:t=sm(),context:n=null,depth:i=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=at,this._useLegacyLights=!1,this.toneMapping=Ri,this.toneMappingExposure=1;let x=this,v=!1,C=0,S=0,R=null,N=-1,M=null,w=new dt,D=new dt,B=null,J=new de(0),L=0,O=t.width,k=t.height,K=1,Y=null,X=null,Q=new dt(0,0,O,k),ie=new dt(0,0,O,k),me=!1,W=new qr,ee=!1,ge=!1,be=null,ye=new Ue,De=new H,He=new A,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return R===null?K:1}let P=n;function le(T,U){for(let G=0;G<T.length;G++){let V=T[G],z=t.getContext(V,U);if(z!==null)return z}return null}try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zc}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",fe,!1),P===null){let U=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&U.shift(),P=le(U,T),P===null)throw le(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Z,re,$,Ae,xe,b,E,F,se,te,j,Ee,ue,ve,Pe,ze,ne,rt,je,Be,Ce,Me,Ve,ct;function Ct(){Z=new fx(P),re=new ax(P,Z,e),Z.init(re),Me=new X_(P,Z,re),$=new V_(P,Z,re),Ae=new gx(P),xe=new L_,b=new W_(P,Z,$,xe,re,Me,Ae),E=new cx(x),F=new dx(x),se=new bm(P,re),Ve=new rx(P,Z,se,re),te=new px(P,se,Ae,Ve),j=new vx(P,te,se,Ae),je=new yx(P,re,b),ze=new lx(xe),Ee=new P_(x,E,F,Z,re,Ve,ze),ue=new Y_(x,xe),ve=new D_,Pe=new H_(Z,re),rt=new sx(x,E,F,$,j,d,l),ne=new G_(x,j,re),ct=new $_(P,Ae,re,$),Be=new ox(P,Z,Ae,re),Ce=new mx(P,Z,Ae,re),Ae.programs=Ee.programs,x.capabilities=re,x.extensions=Z,x.properties=xe,x.renderLists=ve,x.shadowMap=ne,x.state=$,x.info=Ae}Ct();let $e=new gc(x,P);this.xr=$e,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(O,k,!1))},this.getSize=function(T){return T.set(O,k)},this.setSize=function(T,U,G=!0){if($e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,k=U,t.width=Math.floor(T*K),t.height=Math.floor(U*K),G===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(O*K,k*K).floor()},this.setDrawingBufferSize=function(T,U,G){O=T,k=U,K=G,t.width=Math.floor(T*G),t.height=Math.floor(U*G),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,U,G,V){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,U,G,V),$.viewport(w.copy(Q).multiplyScalar(K).floor())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,U,G,V){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,U,G,V),$.scissor(D.copy(ie).multiplyScalar(K).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){$.setScissorTest(me=T)},this.setOpaqueSort=function(T){Y=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(T=!0,U=!0,G=!0){let V=0;if(T){let z=!1;if(R!==null){let _e=R.texture.format;z=_e===kd||_e===Hd||_e===Bd}if(z){let _e=R.texture.type,Se=_e===Ci||_e===bi||_e===Xc||_e===ss||_e===Od||_e===Fd,Ie=rt.getClearColor(),Oe=rt.getClearAlpha(),qe=Ie.r,ke=Ie.g,Ge=Ie.b;Se?(f[0]=qe,f[1]=ke,f[2]=Ge,f[3]=Oe,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=qe,g[1]=ke,g[2]=Ge,g[3]=Oe,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}U&&(V|=P.DEPTH_BUFFER_BIT),G&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ve.dispose(),Pe.dispose(),xe.dispose(),E.dispose(),F.dispose(),j.dispose(),Ve.dispose(),ct.dispose(),Ee.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",jt),$e.removeEventListener("sessionend",xt),be&&(be.dispose(),be=null),Qt.stop()};function ce(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let T=Ae.autoReset,U=ne.enabled,G=ne.autoUpdate,V=ne.needsUpdate,z=ne.type;Ct(),Ae.autoReset=T,ne.enabled=U,ne.autoUpdate=G,ne.needsUpdate=V,ne.type=z}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){let U=T.target;U.removeEventListener("dispose",pe),Ne(U)}function Ne(T){Le(T),xe.remove(T)}function Le(T){let U=xe.get(T).programs;U!==void 0&&(U.forEach(function(G){Ee.releaseProgram(G)}),T.isShaderMaterial&&Ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,G,V,z,_e){U===null&&(U=Te);let Se=z.isMesh&&z.matrixWorld.determinant()<0,Ie=zf(T,U,G,V,z);$.setMaterial(V,Se);let Oe=G.index,qe=1;if(V.wireframe===!0){if(Oe=te.getWireframeAttribute(G),Oe===void 0)return;qe=2}let ke=G.drawRange,Ge=G.attributes.position,Lt=ke.start*qe,pn=(ke.start+ke.count)*qe;_e!==null&&(Lt=Math.max(Lt,_e.start*qe),pn=Math.min(pn,(_e.start+_e.count)*qe)),Oe!==null?(Lt=Math.max(Lt,0),pn=Math.min(pn,Oe.count)):Ge!=null&&(Lt=Math.max(Lt,0),pn=Math.min(pn,Ge.count));let zt=pn-Lt;if(zt<0||zt===1/0)return;Ve.setup(z,V,Ie,G,Oe);let jn,Tt=Be;if(Oe!==null&&(jn=se.get(Oe),Tt=Ce,Tt.setIndex(jn)),z.isMesh)V.wireframe===!0?($.setLineWidth(V.wireframeLinewidth*Fe()),Tt.setMode(P.LINES)):Tt.setMode(P.TRIANGLES);else if(z.isLine){let Ze=V.linewidth;Ze===void 0&&(Ze=1),$.setLineWidth(Ze*Fe()),z.isLineSegments?Tt.setMode(P.LINES):z.isLineLoop?Tt.setMode(P.LINE_LOOP):Tt.setMode(P.LINE_STRIP)}else z.isPoints?Tt.setMode(P.POINTS):z.isSprite&&Tt.setMode(P.TRIANGLES);if(z.isBatchedMesh)Tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else if(z.isInstancedMesh)Tt.renderInstances(Lt,zt,z.count);else if(G.isInstancedBufferGeometry){let Ze=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,cl=Math.min(G.instanceCount,Ze);Tt.renderInstances(Lt,zt,cl)}else Tt.render(Lt,zt)};function mt(T,U,G){T.transparent===!0&&T.side===ft&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,fo(T,U,G),T.side=Rn,T.needsUpdate=!0,fo(T,U,G),T.side=ft):fo(T,U,G)}this.compile=function(T,U,G=null){G===null&&(G=T),m=Pe.get(G),m.init(),y.push(m),G.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),T!==G&&T.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights(x._useLegacyLights);let V=new Set;return T.traverse(function(z){let _e=z.material;if(_e)if(Array.isArray(_e))for(let Se=0;Se<_e.length;Se++){let Ie=_e[Se];mt(Ie,G,z),V.add(Ie)}else mt(_e,G,z),V.add(_e)}),y.pop(),m=null,V},this.compileAsync=function(T,U,G=null){let V=this.compile(T,U,G);return new Promise(z=>{function _e(){if(V.forEach(function(Se){xe.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){z(T);return}setTimeout(_e,10)}Z.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let gt=null;function kt(T){gt&&gt(T)}function jt(){Qt.stop()}function xt(){Qt.start()}let Qt=new Kd;Qt.setAnimationLoop(kt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(T){gt=T,$e.setAnimationLoop(T),T===null?Qt.stop():Qt.start()},$e.addEventListener("sessionstart",jt),$e.addEventListener("sessionend",xt),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&($e.cameraAutoUpdate===!0&&$e.updateCamera(U),U=$e.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,U,R),m=Pe.get(T,y.length),m.init(),y.push(m),ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(ye),ge=this.localClippingEnabled,ee=ze.init(this.clippingPlanes,ge),_=ve.get(T,p.length),_.init(),p.push(_),qn(T,U,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Y,X),this.info.render.frame++,ee===!0&&ze.beginShadows();let G=m.state.shadowsArray;if(ne.render(G,T,U),ee===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),rt.render(_,T),m.setupLights(x._useLegacyLights),U.isArrayCamera){let V=U.cameras;for(let z=0,_e=V.length;z<_e;z++){let Se=V[z];Fh(_,T,Se,Se.viewport)}}else Fh(_,T,U);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(x,T,U),Ve.resetDefaultState(),N=-1,M=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function qn(T,U,G,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){V&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);let Se=j.update(T),Ie=T.material;Ie.visible&&_.push(T,Se,Ie,G,He.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let Se=j.update(T),Ie=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),He.copy(Se.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(Ie)){let Oe=Se.groups;for(let qe=0,ke=Oe.length;qe<ke;qe++){let Ge=Oe[qe],Lt=Ie[Ge.materialIndex];Lt&&Lt.visible&&_.push(T,Se,Lt,G,He.z,Ge)}}else Ie.visible&&_.push(T,Se,Ie,G,He.z,null)}}let _e=T.children;for(let Se=0,Ie=_e.length;Se<Ie;Se++)qn(_e[Se],U,G,V)}function Fh(T,U,G,V){let z=T.opaque,_e=T.transmissive,Se=T.transparent;m.setupLightsView(G),ee===!0&&ze.setGlobalState(x.clippingPlanes,G),_e.length>0&&kf(z,_e,U,G),V&&$.viewport(w.copy(V)),z.length>0&&uo(z,U,G),_e.length>0&&uo(_e,U,G),Se.length>0&&uo(Se,U,G),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function kf(T,U,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let _e=re.isWebGL2;be===null&&(be=new ui(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?Wr:Ci,minFilter:Pi,samples:_e?4:0})),x.getDrawingBufferSize(De),_e?be.setSize(De.x,De.y):be.setSize(ta(De.x),ta(De.y));let Se=x.getRenderTarget();x.setRenderTarget(be),x.getClearColor(J),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let Ie=x.toneMapping;x.toneMapping=Ri,uo(T,G,V),b.updateMultisampleRenderTarget(be),b.updateRenderTargetMipmap(be);let Oe=!1;for(let qe=0,ke=U.length;qe<ke;qe++){let Ge=U[qe],Lt=Ge.object,pn=Ge.geometry,zt=Ge.material,jn=Ge.group;if(zt.side===ft&&Lt.layers.test(V.layers)){let Tt=zt.side;zt.side=cn,zt.needsUpdate=!0,Bh(Lt,G,V,pn,zt,jn),zt.side=Tt,zt.needsUpdate=!0,Oe=!0}}Oe===!0&&(b.updateMultisampleRenderTarget(be),b.updateRenderTargetMipmap(be)),x.setRenderTarget(Se),x.setClearColor(J,L),x.toneMapping=Ie}function uo(T,U,G){let V=U.isScene===!0?U.overrideMaterial:null;for(let z=0,_e=T.length;z<_e;z++){let Se=T[z],Ie=Se.object,Oe=Se.geometry,qe=V===null?Se.material:V,ke=Se.group;Ie.layers.test(G.layers)&&Bh(Ie,U,G,Oe,qe,ke)}}function Bh(T,U,G,V,z,_e){T.onBeforeRender(x,U,G,V,z,_e),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,U,G,V,T,_e),z.transparent===!0&&z.side===ft&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,x.renderBufferDirect(G,U,V,z,T,_e),z.side=Rn,z.needsUpdate=!0,x.renderBufferDirect(G,U,V,z,T,_e),z.side=ft):x.renderBufferDirect(G,U,V,z,T,_e),T.onAfterRender(x,U,G,V,z,_e)}function fo(T,U,G){U.isScene!==!0&&(U=Te);let V=xe.get(T),z=m.state.lights,_e=m.state.shadowsArray,Se=z.state.version,Ie=Ee.getParameters(T,z.state,_e,U,G),Oe=Ee.getProgramCacheKey(Ie),qe=V.programs;V.environment=T.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(T.isMeshStandardMaterial?F:E).get(T.envMap||V.environment),qe===void 0&&(T.addEventListener("dispose",pe),qe=new Map,V.programs=qe);let ke=qe.get(Oe);if(ke!==void 0){if(V.currentProgram===ke&&V.lightsStateVersion===Se)return kh(T,Ie),ke}else Ie.uniforms=Ee.getUniforms(T),T.onBuild(G,Ie,x),T.onBeforeCompile(Ie,x),ke=Ee.acquireProgram(Ie,Oe),qe.set(Oe,ke),V.uniforms=Ie.uniforms;let Ge=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=ze.uniform),kh(T,Ie),V.needsLights=Vf(T),V.lightsStateVersion=Se,V.needsLights&&(Ge.ambientLightColor.value=z.state.ambient,Ge.lightProbe.value=z.state.probe,Ge.directionalLights.value=z.state.directional,Ge.directionalLightShadows.value=z.state.directionalShadow,Ge.spotLights.value=z.state.spot,Ge.spotLightShadows.value=z.state.spotShadow,Ge.rectAreaLights.value=z.state.rectArea,Ge.ltc_1.value=z.state.rectAreaLTC1,Ge.ltc_2.value=z.state.rectAreaLTC2,Ge.pointLights.value=z.state.point,Ge.pointLightShadows.value=z.state.pointShadow,Ge.hemisphereLights.value=z.state.hemi,Ge.directionalShadowMap.value=z.state.directionalShadowMap,Ge.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ge.spotShadowMap.value=z.state.spotShadowMap,Ge.spotLightMatrix.value=z.state.spotLightMatrix,Ge.spotLightMap.value=z.state.spotLightMap,Ge.pointShadowMap.value=z.state.pointShadowMap,Ge.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=ke,V.uniformsList=null,ke}function Hh(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=Ks.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function kh(T,U){let G=xe.get(T);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function zf(T,U,G,V,z){U.isScene!==!0&&(U=Te),b.resetTextureUnits();let _e=U.fog,Se=V.isMeshStandardMaterial?U.environment:null,Ie=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ft,Oe=(V.isMeshStandardMaterial?F:E).get(V.envMap||Se),qe=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ke=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ge=!!G.morphAttributes.position,Lt=!!G.morphAttributes.normal,pn=!!G.morphAttributes.color,zt=Ri;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=x.toneMapping);let jn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Tt=jn!==void 0?jn.length:0,Ze=xe.get(V),cl=m.state.lights;if(ee===!0&&(ge===!0||T!==M)){let bn=T===M&&V.id===N;ze.setState(V,T,bn)}let Pt=!1;V.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==cl.state.version||Ze.outputColorSpace!==Ie||z.isBatchedMesh&&Ze.batching===!1||!z.isBatchedMesh&&Ze.batching===!0||z.isInstancedMesh&&Ze.instancing===!1||!z.isInstancedMesh&&Ze.instancing===!0||z.isSkinnedMesh&&Ze.skinning===!1||!z.isSkinnedMesh&&Ze.skinning===!0||z.isInstancedMesh&&Ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ze.instancingColor===!1&&z.instanceColor!==null||Ze.envMap!==Oe||V.fog===!0&&Ze.fog!==_e||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ze.numPlanes||Ze.numIntersection!==ze.numIntersection)||Ze.vertexAlphas!==qe||Ze.vertexTangents!==ke||Ze.morphTargets!==Ge||Ze.morphNormals!==Lt||Ze.morphColors!==pn||Ze.toneMapping!==zt||re.isWebGL2===!0&&Ze.morphTargetsCount!==Tt)&&(Pt=!0):(Pt=!0,Ze.__version=V.version);let $i=Ze.currentProgram;Pt===!0&&($i=fo(V,U,z));let zh=!1,br=!1,hl=!1,$t=$i.getUniforms(),Zi=Ze.uniforms;if($.useProgram($i.program)&&(zh=!0,br=!0,hl=!0),V.id!==N&&(N=V.id,br=!0),zh||M!==T){$t.setValue(P,"projectionMatrix",T.projectionMatrix),$t.setValue(P,"viewMatrix",T.matrixWorldInverse);let bn=$t.map.cameraPosition;bn!==void 0&&bn.setValue(P,He.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&$t.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&$t.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,br=!0,hl=!0)}if(z.isSkinnedMesh){$t.setOptional(P,z,"bindMatrix"),$t.setOptional(P,z,"bindMatrixInverse");let bn=z.skeleton;bn&&(re.floatVertexTextures?(bn.boneTexture===null&&bn.computeBoneTexture(),$t.setValue(P,"boneTexture",bn.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}z.isBatchedMesh&&($t.setOptional(P,z,"batchingTexture"),$t.setValue(P,"batchingTexture",z._matricesTexture,b));let ul=G.morphAttributes;if((ul.position!==void 0||ul.normal!==void 0||ul.color!==void 0&&re.isWebGL2===!0)&&je.update(z,G,$i),(br||Ze.receiveShadow!==z.receiveShadow)&&(Ze.receiveShadow=z.receiveShadow,$t.setValue(P,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Zi.envMap.value=Oe,Zi.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),br&&($t.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ze.needsLights&&Gf(Zi,hl),_e&&V.fog===!0&&ue.refreshFogUniforms(Zi,_e),ue.refreshMaterialUniforms(Zi,V,K,k,be),Ks.upload(P,Hh(Ze),Zi,b)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ks.upload(P,Hh(Ze),Zi,b),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&$t.setValue(P,"center",z.center),$t.setValue(P,"modelViewMatrix",z.modelViewMatrix),$t.setValue(P,"normalMatrix",z.normalMatrix),$t.setValue(P,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let bn=V.uniformsGroups;for(let dl=0,Wf=bn.length;dl<Wf;dl++)if(re.isWebGL2){let Gh=bn[dl];ct.update(Gh,$i),ct.bind(Gh,$i)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return $i}function Gf(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Vf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,U,G){xe.get(T.texture).__webglTexture=U,xe.get(T.depthTexture).__webglTexture=G;let V=xe.get(T);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,U){let G=xe.get(T);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,G=0){R=T,C=U,S=G;let V=!0,z=null,_e=!1,Se=!1;if(T){let Oe=xe.get(T);Oe.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(P.FRAMEBUFFER,null),V=!1):Oe.__webglFramebuffer===void 0?b.setupRenderTarget(T):Oe.__hasExternalTextures&&b.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);let qe=T.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Se=!0);let ke=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?z=ke[U][G]:z=ke[U],_e=!0):re.isWebGL2&&T.samples>0&&b.useMultisampledRTT(T)===!1?z=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?z=ke[G]:z=ke,w.copy(T.viewport),D.copy(T.scissor),B=T.scissorTest}else w.copy(Q).multiplyScalar(K).floor(),D.copy(ie).multiplyScalar(K).floor(),B=me;if($.bindFramebuffer(P.FRAMEBUFFER,z)&&re.drawBuffers&&V&&$.drawBuffers(T,z),$.viewport(w),$.scissor(D),$.setScissorTest(B),_e){let Oe=xe.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Oe.__webglTexture,G)}else if(Se){let Oe=xe.get(T.texture),qe=U||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Oe.__webglTexture,G||0,qe)}N=-1},this.readRenderTargetPixels=function(T,U,G,V,z,_e,Se){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Ie=Ie[Se]),Ie){$.bindFramebuffer(P.FRAMEBUFFER,Ie);try{let Oe=T.texture,qe=Oe.format,ke=Oe.type;if(qe!==Sn&&Me.convert(qe)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=ke===Wr&&(Z.has("EXT_color_buffer_half_float")||re.isWebGL2&&Z.has("EXT_color_buffer_float"));if(ke!==Ci&&Me.convert(ke)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===ai&&(re.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&G>=0&&G<=T.height-z&&P.readPixels(U,G,V,z,Me.convert(qe),Me.convert(ke),_e)}finally{let Oe=R!==null?xe.get(R).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(T,U,G=0){let V=Math.pow(2,-G),z=Math.floor(U.image.width*V),_e=Math.floor(U.image.height*V);b.setTexture2D(U,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,T.x,T.y,z,_e),$.unbindTexture()},this.copyTextureToTexture=function(T,U,G,V=0){let z=U.image.width,_e=U.image.height,Se=Me.convert(G.format),Ie=Me.convert(G.type);b.setTexture2D(G,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment),U.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,V,T.x,T.y,z,_e,Se,Ie,U.image.data):U.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,V,T.x,T.y,U.mipmaps[0].width,U.mipmaps[0].height,Se,U.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,V,T.x,T.y,Se,Ie,U.image),V===0&&G.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(T,U,G,V,z=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let _e=T.max.x-T.min.x+1,Se=T.max.y-T.min.y+1,Ie=T.max.z-T.min.z+1,Oe=Me.convert(V.format),qe=Me.convert(V.type),ke;if(V.isData3DTexture)b.setTexture3D(V,0),ke=P.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),ke=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let Ge=P.getParameter(P.UNPACK_ROW_LENGTH),Lt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),pn=P.getParameter(P.UNPACK_SKIP_PIXELS),zt=P.getParameter(P.UNPACK_SKIP_ROWS),jn=P.getParameter(P.UNPACK_SKIP_IMAGES),Tt=G.isCompressedTexture?G.mipmaps[z]:G.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Tt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,T.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,T.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,T.min.z),G.isDataTexture||G.isData3DTexture?P.texSubImage3D(ke,z,U.x,U.y,U.z,_e,Se,Ie,Oe,qe,Tt.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(ke,z,U.x,U.y,U.z,_e,Se,Ie,Oe,Tt.data)):P.texSubImage3D(ke,z,U.x,U.y,U.z,_e,Se,Ie,Oe,qe,Tt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ge),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Lt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,pn),P.pixelStorei(P.UNPACK_SKIP_ROWS,zt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,jn),z===0&&V.generateMipmaps&&P.generateMipmap(ke),$.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?b.setTextureCube(T,0):T.isData3DTexture?b.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?b.setTexture2DArray(T,0):b.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){C=0,S=0,R=null,$.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Zc?"display-p3":"srgb",t.unpackColorSpace=ot.workingColorSpace===Oa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===at?os:Vd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===os?at:Ft}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},xc=class extends Yr{};xc.prototype.isWebGL1Renderer=!0;var da=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fa=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ec,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new A,ls=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},di=class extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hs,Cr=new A,ks=new A,zs=new A,Gs=new H,Pr=new H,nf=new Ue,Oo=new A,Lr=new A,Fo=new A,od=new H,zl=new H,ad=new H,Li=class extends wt{constructor(e=new di){if(super(),this.isSprite=!0,this.type="Sprite",Hs===void 0){Hs=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new or(t,5);Hs.setIndex([0,1,2,0,2,3]),Hs.setAttribute("position",new ls(n,3,0,!1)),Hs.setAttribute("uv",new ls(n,2,3,!1))}this.geometry=Hs,this.material=e,this.center=new H(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-zs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;Bo(Oo.set(-.5,-.5,0),zs,o,ks,i,s),Bo(Lr.set(.5,-.5,0),zs,o,ks,i,s),Bo(Fo.set(.5,.5,0),zs,o,ks,i,s),od.set(0,0),zl.set(1,0),ad.set(1,1);let a=e.ray.intersectTriangle(Oo,Lr,Fo,!1,Cr);if(a===null&&(Bo(Lr.set(-.5,.5,0),zs,o,ks,i,s),zl.set(0,1),a=e.ray.intersectTriangle(Oo,Fo,Lr,!1,Cr),a===null))return;let l=e.ray.origin.distanceTo(Cr);l<e.near||l>e.far||t.push({distance:l,point:Cr.clone(),uv:is.getInterpolation(Cr,Oo,Lr,Fo,od,zl,ad,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Bo(r,e,t,n,i,s){Gs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Pr.x=s*Gs.x-i*Gs.y,Pr.y=i*Gs.x+s*Gs.y):Pr.copy(Gs),r.copy(e),r.x+=Pr.x,r.y+=Pr.y,r.applyMatrix4(nf)}var ld=new A,cd=new dt,hd=new dt,Z_=new A,ud=new Ue,Ho=new A,Gl=new _n,dd=new Ue,Vl=new nr,pa=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=$h,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingSphere.expandByPoint(Ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gl.copy(this.boundingSphere),Gl.applyMatrix4(i),e.ray.intersectsSphere(Gl)!==!1&&(dd.copy(i).invert(),Vl.copy(e.ray).applyMatrix4(dd),!(this.boundingBox!==null&&Vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===$h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;cd.fromBufferAttribute(i.attributes.skinIndex,e),hd.fromBufferAttribute(i.attributes.skinWeight,e),ld.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=hd.getComponent(s);if(o!==0){let a=cd.getComponent(s);ud.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Z_.copy(ld).applyMatrix4(ud),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},$r=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_c=class extends Xt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Nt,h=Nt,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fd=new Ue,K_=new Ue,ma=class r{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:K_;fd.multiplyMatrices(a,t[s]),fd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _c(t,e,e,Sn,ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new $r),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},cs=class extends Et{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vs=new Ue,pd=new Ue,ko=[],md=new sn,J_=new Ue,Ir=new q,Dr=new _n,Ii=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,J_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),md.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vs),Dr.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dr.copy(this.boundingSphere),Dr.applyMatrix4(n),e.ray.intersectsSphere(Dr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Vs),pd.multiplyMatrices(n,Vs),Ir.matrixWorld=pd,Ir.raycast(e,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=s,l.object=this,t.push(l)}ko.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Zr=class extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gd=new A,xd=new A,_d=new Ue,Wl=new nr,zo=new _n,ar=class extends wt{constructor(e=new pt,t=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)gd.fromBufferAttribute(t,i-1),xd.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=gd.distanceTo(xd);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(i),zo.radius+=s,e.ray.intersectsSphere(zo)===!1)return;_d.copy(i).invert(),Wl.copy(e.ray).applyMatrix4(_d);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new A,h=new A,u=new A,d=new A,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=p,v=y-1;x<v;x+=f){let C=g.getX(x),S=g.getX(x+1);if(c.fromBufferAttribute(m,C),h.fromBufferAttribute(m,S),Wl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let N=e.ray.origin.distanceTo(d);N<e.near||N>e.far||t.push({distance:N,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=p,v=y-1;x<v;x+=f){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Wl.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||t.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},yd=new A,vd=new A,ga=class extends ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)yd.fromBufferAttribute(t,i),vd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yd.distanceTo(vd);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xa=class extends ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fi=class extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Md=new Ue,yc=new nr,Go=new _n,Vo=new A,Di=class extends wt{constructor(e=new pt,t=new fi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=s,e.ray.intersectsSphere(Go)===!1)return;Md.copy(i).invert(),yc.copy(e.ray).applyMatrix4(Md);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);Vo.fromBufferAttribute(u,m),Ed(Vo,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Vo.fromBufferAttribute(u,g),Ed(Vo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ed(r,e,t,n,i,s,o){let a=yc.distanceSqToPoint(r);if(a<t){let l=new A;yc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Ni=class extends Xt{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new H:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,i=[],s=[],o=[],a=new A,l=new Ue;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ut(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Ut(s[0].dot(s[e]),-1,1));f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Kr=class extends Cn{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new H,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends Kr{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Wo=new A,Xl=new Qc,ql=new Qc,Yl=new Qc,Mc=class extends Cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Wo.subVectors(i[0],i[1]).add(i[0]),c=Wo);let u=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Wo.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Xl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),ql.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Yl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ql.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Yl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function j_(r,e){let t=1-r;return t*t*e}function Q_(r,e){return 2*(1-r)*r*e}function ey(r,e){return r*r*e}function kr(r,e,t,n){return j_(r,e)+Q_(r,t)+ey(r,n)}function ty(r,e){let t=1-r;return t*t*t*e}function ny(r,e){let t=1-r;return 3*t*t*r*e}function iy(r,e){return 3*(1-r)*r*r*e}function sy(r,e){return r*r*r*e}function zr(r,e,t,n,i){return ty(r,e)+ny(r,t)+iy(r,n)+sy(r,i)}var _a=class extends Cn{constructor(e=new H,t=new H,n=new H,i=new H){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zr(e,i.x,s.x,o.x,a.x),zr(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends Cn{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zr(e,i.x,s.x,o.x,a.x),zr(e,i.y,s.y,o.y,a.y),zr(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Cn{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Cn{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Cn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(kr(e,i.x,s.x,o.x),kr(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Cn{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(kr(e,i.x,s.x,o.x),kr(e,i.y,s.y,o.y),kr(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new H){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(wd(a,l.x,c.x,h.x,u.x),wd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new H().fromArray(i))}return this}},Tc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Mc,CubicBezierCurve:_a,CubicBezierCurve3:Ec,EllipseCurve:Kr,LineCurve:ya,LineCurve3:wc,QuadraticBezierCurve:va,QuadraticBezierCurve3:bc,SplineCurve:Ma}),Sc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Tc[i.type]().fromJSON(i))}return this}},Zn=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new va(this.currentPoint.clone(),new H(e,t),new H(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new _a(this.currentPoint.clone(),new H(e,t),new H(n,i),new H(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Kr(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rn=class r extends pt{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ut(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new A,d=new H,f=new A,g=new A,_=new A,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){let x=n+y*h*i,v=Math.sin(x),C=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*C,o.push(u.x,u.y,u.z),d.x=y/t,d.y=S/(e.length-1),a.push(d.x,d.y);let R=l[3*S+0]*v,N=l[3*S+1],M=l[3*S+0]*C;c.push(R,N,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let v=x+y*e.length,C=v,S=v+e.length,R=v+e.length+1,N=v+1;s.push(C,S,N),s.push(R,N,S)}this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},lr=class r extends rn{constructor(e=1,t=1,n=4,i=8){let s=new Zn;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Ui=class r extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new A,h=new H;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},lt=class r extends pt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(f,2));function y(){let v=new A,C=new A,S=0,R=(t-e)/n;for(let N=0;N<=s;N++){let M=[],w=N/s,D=w*(t-e)+e;for(let B=0;B<=i;B++){let J=B/i,L=J*l+a,O=Math.sin(L),k=Math.cos(L);C.x=D*O,C.y=-w*n+m,C.z=D*k,u.push(C.x,C.y,C.z),v.set(O,R,k).normalize(),d.push(v.x,v.y,v.z),f.push(J,1-w),M.push(g++)}_.push(M)}for(let N=0;N<i;N++)for(let M=0;M<s;M++){let w=_[M][N],D=_[M+1][N],B=_[M+1][N+1],J=_[M][N+1];h.push(w,D,J),h.push(D,B,J),S+=6}c.addGroup(p,S,0),p+=S}function x(v){let C=g,S=new H,R=new A,N=0,M=v===!0?e:t,w=v===!0?1:-1;for(let B=1;B<=i;B++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let D=g;for(let B=0;B<=i;B++){let L=B/i*l+a,O=Math.cos(L),k=Math.sin(L);R.x=M*k,R.y=m*w,R.z=M*O,u.push(R.x,R.y,R.z),d.push(0,w,0),S.x=O*.5+.5,S.y=k*.5*w+.5,f.push(S.x,S.y),g++}for(let B=0;B<i;B++){let J=C+B,L=D+B;v===!0?h.push(L,L+1,J):h.push(L+1,L,J),N+=3}c.addGroup(p,N,v===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},on=class r extends lt{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class r extends pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(s.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new A,v=new A,C=new A;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],v),f(t[S+2],C),l(x,v,C,y)}function l(y,x,v,C){let S=C+1,R=[];for(let N=0;N<=S;N++){R[N]=[];let M=y.clone().lerp(v,N/S),w=x.clone().lerp(v,N/S),D=S-N;for(let B=0;B<=D;B++)B===0&&N===S?R[N][B]=M:R[N][B]=M.clone().lerp(w,B/D)}for(let N=0;N<S;N++)for(let M=0;M<2*(S-N)-1;M++){let w=Math.floor(M/2);M%2===0?(d(R[N][w+1]),d(R[N+1][w]),d(R[N][w])):(d(R[N][w+1]),d(R[N+1][w+1]),d(R[N+1][w]))}}function c(y){let x=new A;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function h(){let y=new A;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];let v=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(v,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],v=o[y+2],C=o[y+4],S=Math.max(x,v,C),R=Math.min(x,v,C);S>.9&&R<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,x){let v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){let y=new A,x=new A,v=new A,C=new A,S=new H,R=new H,N=new H;for(let M=0,w=0;M<s.length;M+=9,w+=6){y.set(s[M+0],s[M+1],s[M+2]),x.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),S.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),C.copy(y).add(x).add(v).divideScalar(3);let D=m(C);_(S,w+0,y,D),_(R,w+2,x,D),_(N,w+4,v,D)}}function _(y,x,v,C){C<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var yn=class extends Zn{constructor(e){super(e),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Zn().fromJSON(i))}return this}},ry={triangulate:function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=sf(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=hy(r,e,s,t)),r.length>80*t){a=c=r[0],l=h=r[1];for(let g=t;g<i;g+=t)u=r[g],d=r[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Jr(s,o,t,a,l,f,0),o}};function sf(r,e,t,n,i){let s,o;if(i===My(r,e,t,n)>0)for(s=e;s<t;s+=n)o=bd(s,r[s],r[s+1],o);else for(s=t-n;s>=e;s-=n)o=bd(s,r[s],r[s+1],o);return o&&Ba(o,o.next)&&(Qr(o),o=o.next),o}function hs(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Ba(t,t.next)||St(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(r,e,t,n,i,s,o){if(!r)return;!o&&s&&my(r,n,i,s);let a=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,s?ay(r,n,i,s):oy(r)){e.push(l.i/t|0),e.push(r.i/t|0),e.push(c.i/t|0),Qr(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=ly(hs(r),e,t),Jr(r,e,t,n,i,s,2)):o===2&&cy(r,e,t,n,i,s):Jr(hs(r),e,t,n,i,s,1);break}}}function oy(r){let e=r.prev,t=r,n=r.next;if(St(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<s?i<o?i:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=i>s?i>o?i:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&$s(i,a,s,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ay(r,e,t,n){let i=r.prev,s=r,o=r.next;if(St(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Ac(f,g,e,t,n),y=Ac(_,m,e,t,n),x=r.prevZ,v=r.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$s(a,h,l,u,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&$s(a,h,l,u,c,d,v.x,v.y)&&St(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$s(a,h,l,u,c,d,x.x,x.y)&&St(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&$s(a,h,l,u,c,d,v.x,v.y)&&St(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ly(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!Ba(i,s)&&rf(i,n,n.next,s)&&jr(i,s)&&jr(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Qr(n),Qr(n.next),n=r=s),n=n.next}while(n!==r);return hs(n)}function cy(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_y(o,a)){let l=of(o,a);o=hs(o,o.next),l=hs(l,l.next),Jr(o,e,t,n,i,s,0),Jr(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function hy(r,e,t,n){let i=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=sf(r,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(xy(c));for(i.sort(uy),s=0;s<i.length;s++)t=dy(i[s],t);return t}function uy(r,e){return r.x-e.x}function dy(r,e){let t=fy(r,e);if(!t)return e;let n=of(t,r);return hs(n,n.next),hs(t,t.next)}function fy(r,e){let t=e,n=-1/0,i,s=r.x,o=r.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===s))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,h=1/0,u;t=i;do s>=t.x&&t.x>=l&&s!==t.x&&$s(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),jr(t,r)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&py(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function py(r,e){return St(r.prev,r,e.prev)<0&&St(e.next,r,r.next)<0}function my(r,e,t,n){let i=r;do i.z===0&&(i.z=Ac(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,gy(i)}function gy(r){let e,t,n,i,s,o,a,l,c=1;do{for(t=r,r=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;t=n}s.nextZ=null,c*=2}while(o>1);return r}function Ac(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function xy(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function $s(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function _y(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!yy(r,e)&&(jr(r,e)&&jr(e,r)&&vy(r,e)&&(St(r.prev,r,e.prev)||St(r,e.prev,e))||Ba(r,e)&&St(r.prev,r,r.next)>0&&St(e.prev,e,e.next)>0)}function St(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ba(r,e){return r.x===e.x&&r.y===e.y}function rf(r,e,t,n){let i=qo(St(r,e,t)),s=qo(St(r,e,n)),o=qo(St(t,n,r)),a=qo(St(t,n,e));return!!(i!==s&&o!==a||i===0&&Xo(r,t,e)||s===0&&Xo(r,n,e)||o===0&&Xo(t,r,n)||a===0&&Xo(t,e,n))}function Xo(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function qo(r){return r>0?1:r<0?-1:0}function yy(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function jr(r,e){return St(r.prev,r,r.next)<0?St(r,e,r.next)>=0&&St(r,r.prev,e)>=0:St(r,e,r.prev)<0||St(r,r.next,e)<0}function vy(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function of(r,e){let t=new Rc(r.i,r.x,r.y),n=new Rc(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function bd(r,e,t,n){let i=new Rc(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Qr(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Rc(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function My(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Gr=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Td(e),Sd(n,e);let o=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Sd(n,t[l]);let a=ry.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Td(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Sd(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Pn=class r extends pt{constructor(e=new yn([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Ey,x,v=!1,C,S,R,N;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,C=p.computeFrenetFrames(h,!1),S=new A,R=new A,N=new A),d||(m=0,f=0,g=0,_=0);let M=a.extractPoints(c),w=M.shape,D=M.holes;if(!Gr.isClockWise(w)){w=w.reverse();for(let P=0,le=D.length;P<le;P++){let Z=D[P];Gr.isClockWise(Z)&&(D[P]=Z.reverse())}}let J=Gr.triangulateShape(w,D),L=w;for(let P=0,le=D.length;P<le;P++){let Z=D[P];w=w.concat(Z)}function O(P,le,Z){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(le,Z)}let k=w.length,K=J.length;function Y(P,le,Z){let re,$,Ae,xe=P.x-le.x,b=P.y-le.y,E=Z.x-P.x,F=Z.y-P.y,se=xe*xe+b*b,te=xe*F-b*E;if(Math.abs(te)>Number.EPSILON){let j=Math.sqrt(se),Ee=Math.sqrt(E*E+F*F),ue=le.x-b/j,ve=le.y+xe/j,Pe=Z.x-F/Ee,ze=Z.y+E/Ee,ne=((Pe-ue)*F-(ze-ve)*E)/(xe*F-b*E);re=ue+xe*ne-P.x,$=ve+b*ne-P.y;let rt=re*re+$*$;if(rt<=2)return new H(re,$);Ae=Math.sqrt(rt/2)}else{let j=!1;xe>Number.EPSILON?E>Number.EPSILON&&(j=!0):xe<-Number.EPSILON?E<-Number.EPSILON&&(j=!0):Math.sign(b)===Math.sign(F)&&(j=!0),j?(re=-b,$=xe,Ae=Math.sqrt(se)):(re=xe,$=b,Ae=Math.sqrt(se/2))}return new H(re/Ae,$/Ae)}let X=[];for(let P=0,le=L.length,Z=le-1,re=P+1;P<le;P++,Z++,re++)Z===le&&(Z=0),re===le&&(re=0),X[P]=Y(L[P],L[Z],L[re]);let Q=[],ie,me=X.concat();for(let P=0,le=D.length;P<le;P++){let Z=D[P];ie=[];for(let re=0,$=Z.length,Ae=$-1,xe=re+1;re<$;re++,Ae++,xe++)Ae===$&&(Ae=0),xe===$&&(xe=0),ie[re]=Y(Z[re],Z[Ae],Z[xe]);Q.push(ie),me=me.concat(ie)}for(let P=0;P<m;P++){let le=P/m,Z=f*Math.cos(le*Math.PI/2),re=g*Math.sin(le*Math.PI/2)+_;for(let $=0,Ae=L.length;$<Ae;$++){let xe=O(L[$],X[$],re);ye(xe.x,xe.y,-Z)}for(let $=0,Ae=D.length;$<Ae;$++){let xe=D[$];ie=Q[$];for(let b=0,E=xe.length;b<E;b++){let F=O(xe[b],ie[b],re);ye(F.x,F.y,-Z)}}}let W=g+_;for(let P=0;P<k;P++){let le=d?O(w[P],me[P],W):w[P];v?(R.copy(C.normals[0]).multiplyScalar(le.x),S.copy(C.binormals[0]).multiplyScalar(le.y),N.copy(x[0]).add(R).add(S),ye(N.x,N.y,N.z)):ye(le.x,le.y,0)}for(let P=1;P<=h;P++)for(let le=0;le<k;le++){let Z=d?O(w[le],me[le],W):w[le];v?(R.copy(C.normals[P]).multiplyScalar(Z.x),S.copy(C.binormals[P]).multiplyScalar(Z.y),N.copy(x[P]).add(R).add(S),ye(N.x,N.y,N.z)):ye(Z.x,Z.y,u/h*P)}for(let P=m-1;P>=0;P--){let le=P/m,Z=f*Math.cos(le*Math.PI/2),re=g*Math.sin(le*Math.PI/2)+_;for(let $=0,Ae=L.length;$<Ae;$++){let xe=O(L[$],X[$],re);ye(xe.x,xe.y,u+Z)}for(let $=0,Ae=D.length;$<Ae;$++){let xe=D[$];ie=Q[$];for(let b=0,E=xe.length;b<E;b++){let F=O(xe[b],ie[b],re);v?ye(F.x,F.y+x[h-1].y,x[h-1].x+Z):ye(F.x,F.y,u+Z)}}}ee(),ge();function ee(){let P=i.length/3;if(d){let le=0,Z=k*le;for(let re=0;re<K;re++){let $=J[re];De($[2]+Z,$[1]+Z,$[0]+Z)}le=h+m*2,Z=k*le;for(let re=0;re<K;re++){let $=J[re];De($[0]+Z,$[1]+Z,$[2]+Z)}}else{for(let le=0;le<K;le++){let Z=J[le];De(Z[2],Z[1],Z[0])}for(let le=0;le<K;le++){let Z=J[le];De(Z[0]+k*h,Z[1]+k*h,Z[2]+k*h)}}n.addGroup(P,i.length/3-P,0)}function ge(){let P=i.length/3,le=0;be(L,le),le+=L.length;for(let Z=0,re=D.length;Z<re;Z++){let $=D[Z];be($,le),le+=$.length}n.addGroup(P,i.length/3-P,1)}function be(P,le){let Z=P.length;for(;--Z>=0;){let re=Z,$=Z-1;$<0&&($=P.length-1);for(let Ae=0,xe=h+m*2;Ae<xe;Ae++){let b=k*Ae,E=k*(Ae+1),F=le+re+b,se=le+$+b,te=le+$+E,j=le+re+E;He(F,se,te,j)}}}function ye(P,le,Z){l.push(P),l.push(le),l.push(Z)}function De(P,le,Z){Te(P),Te(le),Te(Z);let re=i.length/3,$=y.generateTopUV(n,i,re-3,re-2,re-1);Fe($[0]),Fe($[1]),Fe($[2])}function He(P,le,Z,re){Te(P),Te(le),Te(re),Te(le),Te(Z),Te(re);let $=i.length/3,Ae=y.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);Fe(Ae[0]),Fe(Ae[1]),Fe(Ae[3]),Fe(Ae[1]),Fe(Ae[2]),Fe(Ae[3])}function Te(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function Fe(P){s.push(P.x),s.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return wy(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Tc[i.type]().fromJSON(i)),new r(n,e.options)}},Ey={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new H(s,o),new H(a,l),new H(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new H(o,1-l),new H(c,1-u),new H(d,1-g),new H(_,1-p)]:[new H(a,1-l),new H(h,1-u),new H(f,1-g),new H(m,1-p)]}};function wy(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cr=class r extends Ea{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},wa=class r extends Ea{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ba=class r extends pt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new A,g=new H;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,x=y,v=y+n+1,C=y+n+2,S=y+1;a.push(x,v,S),a.push(v,C,S)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Oi=class r extends pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new A,d=new A,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let S=C/t;u.x=-e*Math.cos(i+S*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+S*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(S+v,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=h[p][y+1],v=h[p][y],C=h[p+1][y],S=h[p+1][y+1];(p!==0||o>0)&&f.push(x,v,S),(p!==n-1||l<Math.PI)&&f.push(v,C,S)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(_,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var At=class r extends pt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let _=g/i*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ta=class r extends pt{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new A,d=new A,f=new A,g=new A,_=new A,m=new A,p=new A;for(let x=0;x<=n;++x){let v=x/n*s*Math.PI*2;y(v,s,o,e,f),y(v+.01,s,o,e,g),m.subVectors(g,f),p.addVectors(g,f),_.crossVectors(m,p),p.crossVectors(_,m),_.normalize(),p.normalize();for(let C=0;C<=i;++C){let S=C/i*Math.PI*2,R=-t*Math.cos(S),N=t*Math.sin(S);u.x=f.x+(R*p.x+N*_.x),u.y=f.y+(R*p.y+N*_.y),u.z=f.z+(R*p.z+N*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(x/n),h.push(C/i)}}for(let x=1;x<=n;x++)for(let v=1;v<=i;v++){let C=(i+1)*(x-1)+(v-1),S=(i+1)*x+(v-1),R=(i+1)*x+v,N=(i+1)*(x-1)+v;a.push(C,S,N),a.push(S,R,N)}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2));function y(x,v,C,S,R){let N=Math.cos(x),M=Math.sin(x),w=C/v*x,D=Math.cos(w);R.x=S*(2+D)*.5*N,R.y=S*(2+D)*M*.5,R.z=S*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};var bt=class extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wd,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Yo(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function by(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ty(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ad(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function af(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:s=e,a=2*t-n;break;case Ko:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:o=e,l=2*n-t;break;case Ko:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let C=0;C!==a;++C)s[C]=p*o[h+C]+y*o[c+C]+x*o[l+C]+v*o[u+C];return s}},Sa=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Pc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case er:t=this.InterpolantFactoryMethodDiscrete;break;case as:t=this.InterpolantFactoryMethodLinear;break;case _l:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return as;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&by(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===_l,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=as;var Bi=class extends In{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=er;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends In{};Aa.prototype.ValueTypeName="color";var pi=class extends In{};pi.prototype.ValueTypeName="number";var Lc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Vt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Kn=class extends In{InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.DefaultInterpolation=as;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends In{};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=er;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends In{};mi.prototype.ValueTypeName="vector";var hr=class{constructor(e,t=-1,n,i=$c){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ay(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(In.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Ty(l);l=Ad(l,1,h),c=Ad(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new pi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];af(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new pi(".morphTargetInfluence["+_+"]",m,p))}l=f.length*o}else{let f=".bones["+t[u].name+"]";n(mi,f+".position",d,"pos",i),n(Kn,f+".quaternion",d,"rot",i),n(mi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Sy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return pi;case"vector":case"vector2":case"vector3":case"vector4":return mi;case"color":return Aa;case"quaternion":return Kn;case"bool":case"boolean":return Bi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Ay(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sy(r.type);if(r.times===void 0){let t=[],n=[];af(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ti={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ic=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Ry=new Ic,gi=class{constructor(e){this.manager=e!==void 0?e:Ry,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},Dc=class extends Error{constructor(e,t){super(e),this.response=t}},eo=class extends gi{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ti.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:i});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=si[e],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{_+=v.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let S=0,R=h.length;S<R;S++){let N=h[S];N.onProgress&&N.onProgress(C)}p.enqueue(v),y()}})}}});return new Response(m)}else throw new Dc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ti.add(e,c);let h=si[e];delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=si[e];if(h===void 0)throw this.manager.itemError(e),c;delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Nc=class extends gi{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ti.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Xr("img");function l(){h(),Ti.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ra=class extends gi{constructor(e){super(e)}load(e,t,n,i){let s=new Xt,o=new Nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ur=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ca=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$l=new Ue,Rd=new A,Cd=new A,to=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),$l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uc=class extends to{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Pa=class extends ur{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Uc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Pd=new Ue,Nr=new A,Zl=new A,Oc=class extends to{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new H(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Nr),Zl.copy(n.position),Zl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zl),n.updateMatrixWorld(),i.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pd)}},us=class extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fc=class extends to{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var La=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ti.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ti.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ti.add(e,l),s.manager.itemStart(e)}};var Ia=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ld(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ld();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ld(){return(typeof performance>"u"?Date:performance).now()}var Bc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;Vt.multiplyQuaternionsFlat(e,o,e,t,e,n),Vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},eh="\\[\\]\\.:\\/",Cy=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",Py="[^"+eh.replace("\\.","")+"]",Ly=/((?:WC+[\/:])*)/.source.replace("WC",th),Iy=/(WCOD+)?/.source.replace("WCOD",Py),Dy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),Ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Uy=new RegExp("^"+Ly+Iy+Dy+Ny+"$"),Oy=["material","materials","bones","map"],Hc=class{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cy,"")}static parseTrackName(e){let t=Uy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Oy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=Hc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:Ws,endingEnd:Ws};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Yc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Dp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case $c:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===Ip;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===qc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Xs,i.endingEnd=Xs):(e?i.endingStart=this.zeroSlopeAtStart?Xs:Ws:i.endingStart=Ko,t?i.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:i.endingEnd=Ko)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Fy=new Float32Array(1),Da=class extends hi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new Bc(ut.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Sa(new Float32Array(2),new Float32Array(2),1,Fy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?hr.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=$c),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new kc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?hr.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zc);function cf(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new pt,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=lf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=lf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function lf(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.array.length}let o=new e(s),a=0;for(let c=0;c<r.length;++c)o.set(r[c].array,a),a+=r[c].array.length;let l=new Et(o,t,n);return i!==void 0&&(l.gpuType=i),l}function nh(r,e){if(e===Gd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===no||e===Ua){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===no)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function pr(r,e,t){let n=r*374761393+e*668265263+t*982451653|0;return n=(n^n>>>13)*1274126177|0,((n^n>>>16)>>>0)/4294967295}function Gi(r){return r*r*(3-2*r)}function By(r,e,t,n){let i=Math.floor(r),s=Math.floor(e),o=r-i,a=e-s,l=(i%t+t)%t,c=(s%t+t)%t,h=(l+1)%t,u=(c+1)%t,d=pr(l,c,n),f=pr(h,c,n),g=pr(l,u,n),_=pr(h,u,n),m=Gi(o),p=Gi(a);return d+(f-d)*m+(g-d)*p+(d-f-g+_)*m*p}function qt(r,e,t,n,i){let s=0,o=.5,a=t;for(let l=0;l<n;l++)s+=o*By(r*a,e*a,a,i+l*17),a*=2,o*=.5;return s}function Hy(r,e,t,n){let i=r*t,s=e*t,o=Math.floor(i),a=Math.floor(s),l=9,c=9;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=o+u,f=a+h,g=(d%t+t)%t,_=(f%t+t)%t,m=d+pr(g,_,n),p=f+pr(_,g,n+3),y=Math.hypot(m-i,p-s);y<l?(c=l,l=y):y<c&&(c=y)}return[l,c]}function ds(r,e,t={}){let n=r,i=new Float32Array(n*n),s=new Uint8ClampedArray(n*n*4),o=t.emissive?new Uint8ClampedArray(n*n*4):null,a={h:0,r:0,g:0,b:0,er:0,eg:0,eb:0};for(let u=0;u<n;u++)for(let d=0;d<n;d++){a.er=a.eg=a.eb=0,e(d/n,u/n,a);let f=u*n+d;i[f]=a.h,s[f*4]=a.r,s[f*4+1]=a.g,s[f*4+2]=a.b,s[f*4+3]=255,o&&(o[f*4]=a.er,o[f*4+1]=a.eg,o[f*4+2]=a.eb,o[f*4+3]=255)}let l=new Uint8ClampedArray(n*n*4),c=t.bump??3;for(let u=0;u<n;u++)for(let d=0;d<n;d++){let f=(d-1+n)%n,g=(d+1)%n,_=(u-1+n)%n,m=(u+1)%n,p=(i[u*n+g]-i[u*n+f])*c,y=(i[m*n+d]-i[_*n+d])*c,x=Math.hypot(p,y,1),v=(u*n+d)*4;l[v]=(-p/x*.5+.5)*255,l[v+1]=(y/x*.5+.5)*255,l[v+2]=(1/x*.5+.5)*255,l[v+3]=255}let h=(u,d)=>{let f=document.createElement("canvas");f.width=f.height=n,f.getContext("2d").putImageData(new ImageData(u,n,n),0,0);let g=new Ni(f);return g.wrapS=g.wrapT=ci,g.colorSpace=d?at:ln,g.anisotropy=4,g};return{map:h(s,!0),normalMap:h(l,!1),emissiveMap:o?h(o,!0):null}}var _t=(r,e=0,t=255)=>r<e?e:r>t?t:r;function vn(r,e,t=1,n={}){let i=n.rows??4,s=n.cols??2;return ds(r,(o,a,l)=>{let c=Math.floor(a*i),h=c%2*.5,u=(o*s+h)%1,d=a*i%1,f=Math.min(u,1-u,d*s/i*2,(1-d)*s/i*2),g=Gi(Math.min(1,f*22)),_=qt(o,a,4,5,t),m=qt(o,a,32,2,t+9),[p,y]=Hy(o,a,6,t),x=Gi(Math.min(1,(y-p)*6)),v=g*(.55+_*.35+m*.1)*(.85+.15*x);if(n.carve&&c%i===1){let N=o*8%1,M=d,w=Math.max(0,1-Math.hypot(N-.5,(M-.5)*1.6)*2.4),D=Math.abs(Math.sin(Math.atan2(M-.5,N-.5)*4))*w,B=Math.abs((N*2+M)%1-.5)<.08?.3:0;v+=D*.35+B*.15-.15}l.h=v;let C=_*.8+m*.2,S=(.55+.45*v)*(.8+.4*C),R=qt(o,a,2,3,t+33);if(l.r=_t(e[0]*(1-R*.35)*S),l.g=_t(e[1]*(1-R*.4)*S),l.b=_t(e[2]*(1-R*.45)*S),n.cracksGlow){let N=Gi(Math.min(1,Math.max(0,(qt(o,a,3,3,t+77)-.48)*6))),M=Math.pow(Math.max(0,1-(y-p)*30),2)*N;l.er=_t(255*M*1.2),l.eg=_t(80*M),l.eb=_t(12*M),l.h-=M*.3}if(n.crystalVeins){let N=Gi(Math.min(1,Math.max(0,(qt(o,a,3,3,t+91)-.5)*7))),M=Math.pow(Math.max(0,1-(y-p)*34),2)*N;l.er=_t(150*M),l.eg=_t(60*M),l.eb=_t(255*M)}if(n.wet&&(l.r*=.75,l.g*=.85,l.b*=.9),n.moss){let N=qt(o,a,3,4,t+55),M=1-g,w=Gi(Math.min(1,Math.max(0,(N+M*.45-.56)*3.8)));l.r=_t(l.r*(1-w)+46*S*w),l.g=_t(l.g*(1-w)+84*S*w),l.b=_t(l.b*(1-w)+34*S*w)}},{bump:n.bump??3,emissive:!!(n.cracksGlow||n.crystalVeins)})}function fs(r,e,t=7){return ds(r,(n,i,s)=>{let o=qt(n,i,6,4,t),a=.5+o*.2;if(i<.12||i>.88?1:0)a=.75+.1*Math.sin(n*60);else{let h=n*3%1,u=(i-.12)/.76,d=(h-.5)*2,f=.25+.15*(1-d*d);if(Math.abs(d)<.72&&u>f*.6&&u<.97){a=.25;let _=h-.5,m=u,p=Math.hypot(_,(m-.38)*1.1)<.07,y=Math.abs(Math.hypot(_,(m-.38)*1.1)-.11)<.012,x=Math.abs(_)<.09-(m-.46)*.05&&m>.44&&m<.7,v=Math.abs(Math.abs(_)-.13)<.03&&m>.5&&m<.68,C=Math.abs(_)<.22-Math.abs(m-.8)*1.5&&m>.7&&m<.9;(p||x||v||C)&&(a=.85+o*.1),y&&(a=.6)}else Math.abs(Math.abs(d)-.8)<.06&&(a=.9)}s.h=a;let c=.45+.55*a;s.r=_t(e[0]*c*(.9+o*.3)),s.g=_t(e[1]*c*(.9+o*.3)),s.b=_t(e[2]*c*(.9+o*.3))},{bump:5})}function hf(r,e=3){return ds(r,(t,n,i)=>{let s=Math.floor(t*4),o=t*4%1,a=Gi(Math.min(1,Math.min(o,1-o)*30)),l=Math.sin((n*30+qt(t,n,4,4,e+s)*6)*3.14)*.5+.5,c=qt(t,n,8,3,e+s*5);i.h=a*(.6+l*.2+c*.2);let h=a*(.55+l*.25+c*.3);i.r=_t(120*h+20),i.g=_t(80*h+12),i.b=_t(48*h+6)},{bump:2})}function uf(r){return ds(r,(e,t,n)=>{let i=Math.sin((e*6+t*18)*Math.PI*2)*.5+.5,s=qt(e,t,16,2,11);n.h=i*.7+s*.3;let o=.6+i*.3+s*.2;n.r=_t(150*o),n.g=_t(118*o),n.b=_t(72*o)},{bump:4})}function df(r,e=2){return ds(r,(t,n,i)=>{let s=Math.sin(t*r*.9)*Math.sin(n*r*.9)*.5+.5,o=qt(t,n,8,3,e);i.h=s*.3+o*.2;let a=200+s*25+o*30;i.r=i.g=i.b=_t(a)},{bump:1.2})}function ff(r){return ds(r,(e,t,n)=>{let i=qt(e,t,24,3,5);n.h=i*.3;let s=228+i*27;n.r=_t(s),n.g=_t(s*.97),n.b=_t(s*.95)},{bump:.6})}function pf(r){return ds(r,(e,t,n)=>{let i=qt(e*40,t*.5,4,3,8);n.h=i;let s=150+i*105;n.r=n.g=n.b=_t(s)},{bump:2.5})}function mf(r="rgba(255,255,255,1)",e="rgba(255,255,255,0)"){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,r),i.addColorStop(.35,r.replace(/[\d.]+\)$/,"0.45)")),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,64,64);let s=new Ni(t);return s.colorSpace=at,s}function gf(){let r=document.createElement("canvas");r.width=32,r.height=128;let e=r.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"rgba(255,240,200,0.55)"),t.addColorStop(1,"rgba(255,240,200,0)"),e.fillStyle=t,e.fillRect(0,0,32,128);let n=e.createLinearGradient(0,0,32,0);n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(.5,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=n,e.fillRect(0,0,32,128);let i=new Ni(r);return i.colorSpace=at,i}function It(r){let e=r.map(n=>{let i=n.index?n.toNonIndexed():n;i.attributes.uv||i.setAttribute("uv",new Xe(new Float32Array(i.attributes.position.count*2),2));for(let s of Object.keys(i.attributes))["position","normal","uv"].includes(s)||i.deleteAttribute(s);return i}),t=cf(e,!1);return t.computeBoundingSphere(),t}function we(r,e=0,t=0,n=0,i=0,s=0,o=0,a=1,l,c){let h=new Ue().compose(new A(e,t,n),new Vt().setFromEuler(new ir(i,s,o)),new A(a,l??a,c??a));return r.clone().applyMatrix4(h)}function xi(r,e,t){let n=r.attributes.uv;for(let i=0;i<n.count;i++)n.setXY(i,n.getX(i)*e,n.getY(i)*t);return r}var ih=new Map;function he(r,e){return ih.has(r)||ih.set(r,e()),ih.get(r)}function Jt(r=8,e=.55,t=16,n=!1){return he(`pillar${r}_${e}_${t}_${n}`,()=>{let i=[],s=new rn([new H(e*1.55,0),new H(e*1.55,.35),new H(e*1.4,.42),new H(e*1.4,.55),new H(e*1.2,.62),new H(e*1.25,.72),new H(e*1.05,.8),new H(e,.85)],t);i.push(xi(s,2,.3));let o=n?r*.45:r-2,a=new lt(e*.92,e,o,t*2,n?6:10,!0),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c),u=l.getY(c),d=l.getZ(c),f=Math.atan2(d,h),g=1-.06*Math.pow(Math.abs(Math.cos(f*8)),.6),_=Math.abs((u/o+.5)*4%1-.5)<.05?1.05:1,m=g*_;n&&u>o/2-.4&&(m*=.7+.5*qt(f/6.283+.5,u,3,2,7)),l.setXYZ(c,h*m,u+(n&&u>o/2-.1?(qt(f/6.283+.5,.3,4,2,3)-.5)*.8:0),d*m)}if(a.computeVertexNormals(),i.push(xi(we(a,0,.85+o/2,0),2,o/3)),!n){let c=new rn([new H(e*.92,0),new H(e*1.05,.12),new H(e*.95,.22),new H(e*1.3,.45),new H(e*1.55,.7),new H(e*1.5,.82),new H(e*1.2,.9),new H(e*1.7,.95),new H(e*1.7,1.15)],t);i.push(xi(we(c,0,.85+o,0),2,.4));let h=new lt(e*1.9,e*1.9,.35,4,1);i.push(we(h,0,.85+o+1.3,0,0,Math.PI/4))}return It(i)})}function ps(r=9,e=7.5,t=.8,n=1.2,i=.82){return he(`arch${r}_${e}_${t}_${n}_${i}`,()=>{let s=r/2,o=new yn;o.moveTo(-s-t,0),o.lineTo(-s-t,e+t*1.6),o.lineTo(s+t,e+t*1.6),o.lineTo(s+t,0),o.lineTo(s,0);let a=e*.55;o.lineTo(s,a),o.quadraticCurveTo(s,e*i+a*.35,0,e),o.quadraticCurveTo(-s,e*i+a*.35,-s,a),o.lineTo(-s,0),o.lineTo(-s-t,0);let l=new Pn(o,{depth:n,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:1,curveSegments:10});return l.translate(0,0,-n/2),xi(l,.18,.18),l})}function sh(r=24,e=1){return he(`mould${r}_${e}`,()=>{let t=new yn,n=[[0,0],[.35,0],[.35,.08],[.25,.14],[.45,.3],[.45,.38],[.6,.42],[.6,.55],[0,.55]];t.moveTo(n[0][0]*e,n[0][1]*e);for(let s of n.slice(1))t.lineTo(s[0]*e,s[1]*e);let i=new Pn(t,{depth:r,bevelEnabled:!1});return i.rotateY(Math.PI/2),i.translate(-r/2,0,0),xi(i,.3,.3),i})}function Mn(r=1,e=1,t=1,n=1){let i=new cr(r,e),s=i.attributes.position;for(let o=0;o<s.count;o++){let a=new A(s.getX(o),s.getY(o),s.getZ(o)),l=qt(a.x*.3+.5,a.z*.3+a.y*.2+.5,3,3,t);a.multiplyScalar(.75+l*.55),a.y*=n,s.setXYZ(o,a.x,a.y,a.z)}return i.computeVertexNormals(),i}function mr(){return he("statue",()=>{let r=[];r.push(new lt(1,1.15,.6,12)),r.push(we(new lt(.95,.95,.15,12),0,.37,0));let e=new rn([new H(.2,0),new H(.9,.1),new H(.95,.3),new H(.7,.4)],16);r.push(we(e,0,.45,0)),r.push(we(new lr(.2,.9,4,8),0,1,.25,0,0,Math.PI/2));let t=new rn([new H(.01,0),new H(.42,.05),new H(.38,.45),new H(.48,.85),new H(.2,1.05),new H(.12,1.15)],14);r.push(we(t,0,1.05,0)),r.push(we(new Oi(.26,14,10),0,2.42,.02,0,0,0,1,1.15,1)),r.push(we(new on(.16,.42,10),0,2.8,0)),r.push(we(new At(.55,.06,6,24),0,2.45,-.25));for(let n of[-1,1])r.push(we(new lr(.1,.5,4,6),n*.5,1.7,.05,.3,0,n*.35)),r.push(we(new lr(.09,.45,4,6),n*.28,1.35,.32,1.3,n*.6,0));return It(r)})}function Vn(){return he("urn",()=>It([new rn([new H(.3,0),new H(.35,.1),new H(.2,.2),new H(.5,.55),new H(.45,.85),new H(.18,1),new H(.25,1.1),new H(.05,1.45),new H(0,1.5)],14)]))}function ms(r=3,e=16,t=.6,n=.6){return he(`gear${r}_${e}_${t}`,()=>{let i=new yn,s=e*4;for(let l=0;l<=s;l++){let c=l/s*Math.PI*2,h=l%4<2?1:.85,u=Math.cos(c)*r*h,d=Math.sin(c)*r*h;l?i.lineTo(u,d):i.moveTo(u,d)}let o=new Zn;o.absarc(0,0,r*n*.4,0,Math.PI*2,!0),i.holes.push(o);for(let l=0;l<6;l++){let c=l/6*Math.PI*2,h=r*.6,u=new Zn;u.absarc(Math.cos(c)*h,Math.sin(c)*h,r*.14,0,Math.PI*2,!0),i.holes.push(u)}let a=new Pn(i,{depth:t,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:1,curveSegments:6});return a.translate(0,0,-t/2),xi(a,.25,.25),a})}function gr(r=5,e=1,t=1){return he(`cc${r}_${e}_${t}`,()=>{let n=[],i=t,s=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<r;o++){let a=e*(.8+s()*1.6),l=e*(.12+s()*.12),c=new lt(0,l,a*.3,6,1).translate(0,a*.85,0),h=new lt(l,l*.8,a*.7,6,1).translate(0,a*.35,0),u=It([c,h]);n.push(we(u,(s()-.5)*e*.6,0,(s()-.5)*e*.6,(s()-.5)*.9,s()*3,(s()-.5)*.9))}return It(n)})}function Ha(){return he("tile",()=>{let e=new yn;e.moveTo(-1.22,-.6),e.lineTo(1.22,-.6),e.lineTo(1.22,-.06),e.lineTo(1.22-.06,0),e.lineTo(-1.22+.06,0),e.lineTo(-1.22,-.06),e.lineTo(-1.22,-.6);let t=new Pn(e,{depth:1.94,bevelEnabled:!1});t.translate(0,0,-.97);let n=t.attributes.position,i=t.attributes.uv;for(let s=0;s<n.count;s++)i.setXY(s,(n.getX(s)+1.25)/2.5,(n.getZ(s)+1)/2+(n.getY(s)<-.1?n.getY(s):0));return t})}function xf(r=24,e=10){return he(`wall${r}_${e}`,()=>{let t=[],n=new et(r,e,1,1);xi(n,r/6,e/6),t.push(we(n,0,e/2,0));let i=new Je(r,.6,.8);return xi(i,r/4,.2),t.push(we(i,0,.3,.4)),It(t)})}function _f(r=6,e=3){return he(`frieze${r}_${e}`,()=>new et(r,e,1,1))}function yf(r=9.8){return he(`beam${r}`,()=>{let e=new yn;e.moveTo(-.35,0),e.lineTo(.35,0),e.lineTo(.45,.25),e.lineTo(.3,.45),e.lineTo(.45,.65),e.lineTo(-.45,.65),e.lineTo(-.3,.45),e.lineTo(-.45,.25),e.lineTo(-.35,0);let t=new Pn(e,{depth:r,bevelEnabled:!1});return t.rotateY(Math.PI/2),t.translate(-r/2,0,0),xi(t,.4,.4),t})}var Wt=.5,Qe={gravity:30,jumpHeight:1.5,highJumpMul:1.32,slideTime:.75,laneSwitchTime:.2,standH:1.75,slideH:.82,halfW:.27,halfD:.3,formationX:.46,formationD:.95},gs={standard:{label:"Standard",speed:12,speedRamp:0,reaction:.72,minSpacing:17,gapLens:[4,4,6],complexity:3,dmgMul:1,powerMul:.9,oxygen:10,ropeWindow:.45,ropePeriod:2.6,ropeRows:7,ropeHoldLimit:12,invuln:1.1,brokenRopes:.3,movingAnchors:.2,powerEvery:155,timedCycleMul:.85}},un=[{id:"stone",name:"Collapsing Stone Temple",start:0,end:500,fog:7035461,fogNear:25,fogFar:150,sky:2760726,hemiSky:16769712,hemiGround:6967352,hemiI:.75,sun:16766362,sunI:2.4,accent:16756832,accentI:0,holeKind:"pit",exposure:1},{id:"water",name:"Waterfall & Flood Chamber",start:500,end:1e3,fog:1720909,fogNear:18,fogFar:130,sky:729642,hemiSky:10938623,hemiGround:1192502,hemiI:.92,sun:13168895,sunI:1.95,accent:4247807,accentI:1.6,holeKind:"water",exposure:1.08},{id:"fire",name:"Fire & Lava Chamber",start:1e3,end:1500,fog:4988432,fogNear:26,fogFar:138,sky:2230532,hemiSky:16757880,hemiGround:3871752,hemiI:.92,sun:16752216,sunI:1.9,accent:16738840,accentI:2.6,holeKind:"lava",exposure:1.08},{id:"rope",name:"Hanging Rope Chamber",start:1500,end:2e3,fog:2895926,fogNear:22,fogFar:160,sky:1119256,hemiSky:13161696,hemiGround:1709072,hemiI:.7,sun:15261904,sunI:1.8,accent:16763024,accentI:.8,holeKind:"abyss",exposure:1},{id:"wind",name:"Wind & Mechanism Chamber",start:2e3,end:2500,fog:5920848,fogNear:20,fogFar:140,sky:2499615,hemiSky:15787728,hemiGround:4867128,hemiI:.8,sun:16773336,sunI:2,accent:13680800,accentI:.4,holeKind:"pit",exposure:1},{id:"crystal",name:"Dark Crystal Temple",start:2500,end:3e3,fog:4534904,fogNear:30,fogFar:155,sky:1970752,hemiSky:15128831,hemiGround:5389444,hemiI:1.35,sun:15722751,sunI:2.4,accent:7403775,accentI:3.4,holeKind:"void",exposure:1.25}];function Wn(r){return Math.max(0,Math.min(5,Math.floor(r/500)))}var vf=[{id:1,env:0,key:"floorGap",name:"Broken floor gap",arch:"gap",answer:"jump"},{id:2,env:0,key:"fallingStones",name:"Falling ceiling stones",arch:"fall",answer:"jump / lane"},{id:3,env:0,key:"fallenPillar",name:"Fallen pillar",arch:"low",answer:"jump"},{id:4,env:0,key:"lowArch",name:"Low stone arch",arch:"high",answer:"slide"},{id:5,env:0,key:"collapseBridge",name:"Collapsing bridge",arch:"bridge",answer:"lane"},{id:6,env:0,key:"swingStone",name:"Swinging stone structure",arch:"high",answer:"slide"},{id:7,env:0,key:"boulder",name:"Rolling stone boulder",arch:"roller",answer:"lane"},{id:8,env:0,key:"narrowCorridor",name:"Narrow corridor",arch:"wall",answer:"lane"},{id:9,env:0,key:"crumbleWall",name:"Crumbling wall",arch:"block",answer:"lane"},{id:10,env:0,key:"multiGap",name:"Consecutive floor gaps",arch:"gap",answer:"jump x2"},{id:11,env:1,key:"waterfallSlide",name:"Waterfall slide",arch:"high",answer:"slide"},{id:12,env:1,key:"submerged",name:"Submerged passage",arch:"dive",answer:"dive"},{id:14,env:1,key:"current",name:"Strong water current",arch:"zone",answer:"react"},{id:15,env:1,key:"waterWheel",name:"Rotating water wheel",arch:"block",answer:"lane"},{id:16,env:1,key:"waterPillar",name:"Falling water pillar",arch:"timed",answer:"lane / timing"},{id:17,env:1,key:"underArch",name:"Underwater stone arch",arch:"dive",answer:"stay dived"},{id:18,env:1,key:"waterBridge",name:"Broken water bridge",arch:"bridge",answer:"lane"},{id:19,env:1,key:"geyser",name:"Water geyser",arch:"timed",answer:"lane / timing"},{id:20,env:1,key:"rapidTunnel",name:"Rapid water tunnel",arch:"zone",answer:"jump debris"},{id:55,env:1,key:"floatingLog",name:"Floating wooden log",arch:"low",answer:"jump"},{id:56,env:1,key:"riverRock",name:"Submerged river rock",arch:"block",answer:"lane"},{id:57,env:1,key:"brokenWood",name:"Broken wooden structure",arch:"block",answer:"lane"},{id:21,env:2,key:"lavaGap",name:"Lava gap",arch:"gap",answer:"jump"},{id:23,env:2,key:"fireJet",name:"Fire jet",arch:"timed",answer:"lane / timing"},{id:24,env:2,key:"burningArch",name:"Burning stone arch",arch:"high",answer:"slide"},{id:25,env:2,key:"fireRocks",name:"Falling fire rocks",arch:"fall",answer:"jump / lane"},{id:26,env:2,key:"lavaWave",name:"Lava wave",arch:"low",answer:"jump"},{id:27,env:2,key:"heatedBridge",name:"Collapsing heated bridge",arch:"bridge",answer:"lane"},{id:28,env:2,key:"fireWheel",name:"Rotating fire wheel",arch:"block",answer:"lane"},{id:29,env:2,key:"narrowLava",name:"Narrow lava path",arch:"bridge",answer:"lane x2"},{id:30,env:2,key:"multiJets",name:"Multiple fire jets",arch:"timed",answer:"lane"},{id:31,env:3,key:"ropeFirst",name:"First rope grab",arch:"rope",answer:"space"},{id:33,env:3,key:"ropeBroken",name:"Broken rope section",arch:"rope",answer:"choose rope"},{id:34,env:3,key:"ropeSwing",name:"Swinging ropes",arch:"rope",answer:"timing"},{id:35,env:3,key:"ropeAnchor",name:"Moving rope anchor",arch:"rope",answer:"track anchor"},{id:36,env:3,key:"fallPlatform",name:"Falling rope platform",arch:"gap",answer:"jump"},{id:37,env:3,key:"ropeCross",name:"Horizontal rope crossing",arch:"high",answer:"slide / jump"},{id:38,env:3,key:"ropeFinal",name:"Final rope-to-platform",arch:"rope",answer:"timing"},{id:39,env:4,key:"stoneWheel",name:"Rotating stone wheel",arch:"block",answer:"lane"},{id:40,env:4,key:"windZone",name:"Strong wind zone",arch:"zone",answer:"react"},{id:41,env:4,key:"movingBridge",name:"Moving stone bridge",arch:"bridge",answer:"lane"},{id:42,env:4,key:"rotPlatform",name:"Rotating circular platform",arch:"low",answer:"jump"},{id:43,env:4,key:"mechGate",name:"Giant mechanical gate",arch:"high",answer:"slide / lane"},{id:44,env:4,key:"windTunnel",name:"Wind tunnel",arch:"zone",answer:"jump debris"},{id:45,env:4,key:"movingWall",name:"Moving stone wall",arch:"block",answer:"lane"},{id:47,env:5,key:"vanishFloor",name:"Disappearing floor",arch:"gap",answer:"jump"},{id:48,env:5,key:"illusionWall",name:"Illusion wall",arch:"wall",answer:"read clue"},{id:49,env:5,key:"crystalBarrier",name:"Crystal barrier",arch:"magic",answer:"lane / phase"},{id:51,env:5,key:"falsePath",name:"False pathway",arch:"bridge",answer:"read clue"},{id:52,env:5,key:"energyBeam",name:"Crystal energy beam",arch:"magic",answer:"jump / slide / phase"},{id:53,env:5,key:"invisBridge",name:"Invisible bridge",arch:"bridge",answer:"trust sparkles"},{id:54,env:5,key:"illusionGates",name:"Multiple illusion gates",arch:"wall",answer:"read clues"}],xr={speed:{name:"Speed Boost",dur:10,color:16764992,icon:"\u26A1",desc:"Faster & shrug off ordinary obstacles"},slow:{name:"Time Slow",dur:8,color:6332671,icon:"\u231B",desc:"Moving hazards slow down"},jump:{name:"High Jump",dur:8,color:6356880,icon:"\u290A",desc:"Leap over tall barriers"},shield:{name:"Astra Shield",dur:10,color:16752895,icon:"\u25C8",desc:"Absorbs one collision"},dash:{name:"Wind Dash",dur:5,color:13169919,icon:"\u27B9",desc:"Forward burst of wind"},phase:{name:"Phase Power",dur:5,color:11563263,icon:"\u25CE",desc:"Pass magical barriers"}},hv=Object.keys(xr),Mf={aariv:{name:"Aariv",height:1.78,build:"male",skin:12091996,hair:1183244,hairStyle:"short",top:1784696,topDetail:13146686,bottom:2237482,shoes:4007962,accessory:1388390,accessoryType:"scarf"},lipika:{name:"Lipika",height:1.64,build:"female",skin:14664884,hair:13685982,hairStyle:"braid",top:1974308,topDetail:13149256,bottom:1579550,shoes:1579550,accessory:1711136,accessoryType:"scarf"}};var Ef={low:{pixelRatio:.75,shadows:!1,shadowSize:512,particles:.35,texSize:256,drawDist:110,antialias:!1,chunksAhead:5},medium:{pixelRatio:1,shadows:!0,shadowSize:1024,particles:.7,texSize:512,drawDist:140,antialias:!1,chunksAhead:6},high:{pixelRatio:1.5,shadows:!0,shadowSize:2048,particles:1,texSize:1024,drawDist:170,antialias:!0,chunksAhead:7}};var zy=`
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm2(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p*=2.03; a*=.5; } return s; }
`;function Jn(r){let e=Object.entries(r.uniforms).filter(([n])=>n!=="uTime").map(([n,i])=>`uniform ${i.value&&i.value.isColor?"vec3":"float"} ${n};`).join(`
`);r.fragHead=e+`
`+(r.fragHead||"");let t=Jc.merge([ae.fog,r.uniforms]);return new Gn({uniforms:t,fog:!0,transparent:!!r.transparent,depthWrite:r.depthWrite??!r.transparent,blending:r.blending??Ai,side:r.side??Rn,vertexShader:`
      #include <fog_pars_vertex>
      varying vec2 vUv; varying vec3 vW; varying vec3 vN;
      uniform float uTime;
      ${r.vertexHead||""}
      void main(){
        vUv = uv; vec3 p = position;
        ${r.vertexBody||""}
        vec4 wp = modelMatrix * vec4(p,1.0); vW = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      varying vec2 vUv; varying vec3 vW; varying vec3 vN;
      uniform float uTime;
      ${zy}
      ${r.fragHead||""}
      void main(){
        ${r.fragBody}
        #include <fog_fragment>
      }`})}function wf(r){let e=r,t={},n=(v,C={})=>new bt({map:v.map,normalMap:v.normalMap,emissiveMap:v.emissiveMap||null,roughness:C.roughness??.88,metalness:C.metalness??0,color:C.color??16777215,emissive:v.emissiveMap?C.emissive??16777215:0,emissiveIntensity:C.emissiveIntensity??1,normalScale:new H(C.ns??1,C.ns??1)}),i=(v,C,S)=>{for(let R of["map","normalMap","emissiveMap"])v[R]&&(v[R]=v[R].clone(),v[R].repeat.set(C,S),v[R].needsUpdate=!0);return v};t.rep=i;let s=vn(e,[196,160,118],1,{carve:!0}),o=vn(e,[186,152,112],4,{rows:3,cols:2}),a=vn(e,[170,140,105],9,{rows:2,cols:2,bump:2}),l=fs(e,[200,165,120],7),c=vn(e,[132,138,134],12,{wet:!0,moss:!0,carve:!0,rows:5,cols:3}),h=vn(e,[92,114,108],13,{rows:2,cols:2,wet:!0,moss:!0}),u=vn(e,[76,62,56],21,{cracksGlow:!0,bump:4}),d=vn(e,[118,102,92],22,{rows:2,cols:2,bump:3}),f=vn(e,[118,112,104],31,{carve:!0}),g=vn(e,[150,144,132],41,{rows:3,cols:3}),_=vn(e,[132,116,168],51,{crystalVeins:!0,carve:!0}),m=vn(e,[148,134,186],52,{rows:2,cols:2,crystalVeins:!0}),p=hf(e,3),y=uf(Math.min(256,e));t.stone={wall:n(s),wall2:n(o),floor:n(a,{roughness:.92}),frieze:n(l,{ns:1.4})},t.water={wall:n(c,{roughness:.45}),wall2:n(c,{roughness:.5,color:13162712}),floor:n(h,{roughness:.35}),frieze:n(fs(e,[120,145,140],8),{roughness:.4})},t.fire={wall:n(u,{emissive:16740400,emissiveIntensity:1.5}),wall2:n(u,{emissive:16740400,emissiveIntensity:.9,color:11575446}),floor:n(d,{roughness:.85}),frieze:n(fs(e,[96,78,70],23))},t.rope={wall:n(f),wall2:n(f,{color:11578532}),floor:n(p,{roughness:.8}),frieze:n(fs(e,[130,122,112],33))},t.wind={wall:n(g),wall2:n(g,{color:13156528}),floor:n(vn(e,[140,134,124],42,{rows:2,cols:2})),frieze:n(fs(e,[160,152,138],43))},t.crystal={wall:n(_,{emissive:10514687,emissiveIntensity:1.3,roughness:.35}),wall2:n(_,{emissive:5300479,emissiveIntensity:.9,roughness:.3}),floor:n(m,{emissive:9462015,emissiveIntensity:1,roughness:.3}),frieze:n(fs(e,[140,120,175],53),{roughness:.4})},t.byEnv=[t.stone,t.water,t.fire,t.rope,t.wind,t.crystal],t.wood=n(p,{roughness:.8}),t.ropeMat=new bt({map:y.map,normalMap:y.normalMap,roughness:.95}),t.ropeFrayed=new bt({map:y.map,normalMap:y.normalMap,roughness:1,color:9067080}),t.metal=new bt({color:9075296,roughness:.45,metalness:.8}),t.bronze=new bt({color:11567168,roughness:.35,metalness:.9}),t.gold=new bt({color:16762976,roughness:.25,metalness:1,emissive:8014336,emissiveIntensity:.6}),t.rubble=n(o,{roughness:.95}),t.moss=new bt({color:2905636,roughness:.88,metalness:0}),t.aquaticGrass=new bt({color:3566122,roughness:.65,side:ft}),t.crystalGem=[new bt({color:10514687,emissive:8010495,emissiveIntensity:1.6,roughness:.15,metalness:.1,transparent:!0,opacity:.92}),new bt({color:7401727,emissive:2146559,emissiveIntensity:1.6,roughness:.15,metalness:.1,transparent:!0,opacity:.92})];let x={value:0};return t.time=x,t.waterSurface=Jn({uniforms:{uTime:x,uDeep:{value:new de(406852)},uShallow:{value:new de(2661030)},uFlow:{value:1}},transparent:!0,depthWrite:!1,vertexBody:"p.z += sin(p.x*0.9 + p.y*0.35 + uTime*3.2)*0.055 + cos(p.y*0.75 + uTime*4.4)*0.04;",fragBody:`
      vec2 q = vec2(vW.x*0.55, vW.z*0.22 + uTime*2.35);
      float n = fbm2(q) * 0.62 + fbm2(q*2.6 + vec2(sin(uTime*0.6)*0.2, uTime*1.3))*0.38;
      vec3 V = normalize(cameraPosition - vW);
      float fres = pow(1.0 - max(dot(V, vec3(0,1,0)), 0.0), 3.0);
      vec3 col = mix(uDeep, uShallow, smoothstep(0.25, 0.82, n));
      float crest = smoothstep(0.67, 0.86, n);
      float edgeFoam = smoothstep(3.55, 4.45, abs(vW.x)) * (0.45 + 0.55 * fbm2(vec2(vW.x*1.6, vW.z*0.4 + uTime*2.6)));
      float spec = pow(max(0., n - 0.60)*2.5, 3.0);
      col = mix(col, vec3(0.84, 0.96, 0.98), clamp(crest*0.42 + edgeFoam*0.72, 0.0, 0.88));
      col += vec3(0.85, 0.98, 1.0)*spec*0.65 + fres*vec3(0.18, 0.38, 0.44);
      float alpha = mix(0.76, 0.92, clamp(edgeFoam*0.5 + fres*0.4 + crest*0.3, 0.0, 1.0));
      gl_FragColor = vec4(col, alpha);`}),t.waterFoam=Jn({uniforms:{uTime:x},transparent:!0,depthWrite:!1,side:ft,fragBody:`
      vec2 q = vec2(vW.x*1.4, vW.z*0.35 + uTime*2.7);
      float n = fbm2(q)*0.65 + fbm2(q*2.4 + 4.1)*0.35;
      float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
      float a = smoothstep(0.36, 0.70, n) * edgeFade * 0.85;
      gl_FragColor = vec4(mix(vec3(0.68, 0.92, 0.96), vec3(0.95, 0.99, 1.0), n), a);`}),t.waterVolume=Jn({uniforms:{uTime:x},transparent:!0,depthWrite:!1,side:ft,fragBody:`float n = fbm2(vW.xz*0.45 + vec2(0., uTime*0.8));
      gl_FragColor = vec4(mix(vec3(0.08,0.36,0.46), vec3(0.24,0.68,0.78), n), 0.14);`}),t.waterfall=Jn({uniforms:{uTime:x},transparent:!0,side:ft,fragBody:`
      vec2 q = vec2(vUv.x*8.0, vUv.y*3.0 + uTime*2.6);
      float s = fbm2(q) * 0.7 + fbm2(q*vec2(3.,1.) + 3.)*0.5;
      float a = smoothstep(0.35, 0.85, s) * 0.85 + 0.15;
      a *= smoothstep(0.0,0.08,vUv.x) * smoothstep(1.0,0.92,vUv.x);
      vec3 col = mix(vec3(0.35,0.65,0.75), vec3(0.95,1.0,1.0), s);
      gl_FragColor = vec4(col, a*0.9);`}),t.lava=Jn({uniforms:{uTime:x},vertexBody:"p.z += sin(p.x*0.5 + uTime*0.8)*0.12 + sin(p.y*0.7 - uTime)*0.1;",fragBody:`
      vec2 q = vW.xz*0.18 + vec2(uTime*0.04, uTime*0.12);
      float n = fbm2(q*2.0 + fbm2(q*3.0 + uTime*0.1)*1.5);
      float crust = smoothstep(0.56, 0.78, n);
      vec3 hot = mix(vec3(1.0,0.45,0.04), vec3(1.0,0.92,0.38), smoothstep(0.0,0.48,n));
      vec3 col = mix(hot*1.55, vec3(0.28,0.07,0.02), crust);
      float pulse = 0.85 + 0.15*sin(uTime*2.0 + vW.x*0.3);
      gl_FragColor = vec4(col*pulse, 1.0);`}),t.lavaFall=Jn({uniforms:{uTime:x},side:ft,fragBody:`vec2 q = vec2(vUv.x*5.0, vUv.y*2.0 + uTime*0.9);
      float n = fbm2(q*2.0);
      vec3 col = mix(vec3(1.0,0.3,0.02)*1.3, vec3(1.0,0.75,0.25)*1.5, n);
      col = mix(col, vec3(0.15,0.04,0.02), smoothstep(0.55,0.75,n));
      gl_FragColor = vec4(col, 1.0);`}),t.flame=Jn({uniforms:{uTime:x,uColA:{value:new de(1,.35,.05)},uColB:{value:new de(1,.9,.4)},uOn:{value:1}},transparent:!0,blending:vt,side:ft,fragBody:`
      vec2 q = vec2(vUv.x*3.0, vUv.y*2.0 - uTime*3.5);
      float n = fbm2(q*2.0);
      float shape = (1.0 - vUv.y) * smoothstep(0.5, 0.1, abs(vUv.x-0.5) + (vUv.y)*0.15 - n*0.25);
      vec3 col = mix(uColA, uColB, shape);
      gl_FragColor = vec4(col*1.6, clamp(shape*1.5,0.,1.)*uOn);`}),t.energy=Jn({uniforms:{uTime:x,uCol:{value:new de(.7,.4,1)},uAlpha:{value:1}},transparent:!0,blending:vt,side:ft,fragBody:`
      float n = fbm2(vUv*vec2(6.,3.) + vec2(uTime*0.8, -uTime*1.3));
      float lines = pow(abs(sin(vUv.y*40.0 + uTime*6.0)), 12.0)*0.5;
      float edge = smoothstep(0.0,0.1,vUv.x)*smoothstep(1.0,0.9,vUv.x)*smoothstep(0.0,0.1,vUv.y)*smoothstep(1.0,0.9,vUv.y);
      float a = (0.35 + n*0.6 + lines) * (0.4 + 0.6*edge);
      gl_FragColor = vec4(uCol*(1.2+n), a*0.75*uAlpha);`}),t.illusion=Jn({uniforms:{uTime:x,uBase:{value:new de(3812440)},uClue:{value:1}},transparent:!0,fragBody:`
      // looks almost like the real wall \u2014 but shimmers in waves (the clue)
      float n = fbm2(vUv*vec2(4.,6.) + vec2(0., uTime*0.4));
      float wave = sin(vUv.y*24.0 - uTime*4.0 + n*4.0)*0.5+0.5;
      vec3 col = uBase*(0.6+n*0.6) + vec3(0.55,0.35,1.0)*pow(wave,6.0)*0.6*uClue;
      gl_FragColor = vec4(col, 0.82 - wave*0.18*uClue);`}),t.void=Jn({uniforms:{uTime:x},fragBody:`float n = fbm2(vW.xz*0.12 + uTime*0.03);
      gl_FragColor = vec4(vec3(0.28,0.12,0.52)*n + vec3(0.05,0.28,0.42)*fbm2(vW.xz*0.3-uTime*0.05), 1.0);`}),t.abyss=new st({color:328707}),t.shaft=new st({map:gf(),transparent:!0,depthWrite:!1,blending:vt,side:ft,fog:!1,opacity:.6}),t.glowTex=mf(),t.goldLight=new st({color:16769184,transparent:!0,opacity:.8,blending:vt,depthWrite:!1,side:ft}),t.telegraph=new st({color:16723984,transparent:!0,opacity:.35,depthWrite:!1}),t.shadowBlob=new st({color:0,transparent:!0,opacity:.4,depthWrite:!1}),t.fabric=df(Math.min(256,e)),t.skin=ff(Math.min(256,e)),t.hair=pf(Math.min(256,e)),t}var Mt=24,_r=(r,e,t)=>r+(e-r)*t,bf=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)};function Gy(r){let e=r>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var za=class{constructor(e,t,n,i){this.scene=e,this.M=t,this.Q=n,this.level=i,this.root=new oe,e.add(this.root),this.templates=un.map((s,o)=>[this.buildTemplate(o,1),this.buildTemplate(o,2)]),this.gateTemplate=this.buildGate(),this.pool=new Map,this.free=un.map(()=>[[],[]]),this.animated=[],this.initTiles(),this.initUnderPlanes(),this.initLights(),this.initParticles(),this.initDebris(),this.fogColor=new de,e.fog=new da(0,20,150),this.curEnv=0}buildTemplate(e,t){let n=this.M,i=n.byEnv[e],s=Gy(e*97+t*13),o={wall:[],wall2:[],frieze:[],floor:[]},a=new oe,l=(m,p)=>o[m].push(p),c=un[e].id,h=c==="water",u=c==="rope"?10.5:h?4.85:7.2,d=c==="rope"?34:h?13:11.5;for(let m of[-1,1]){let p=xf(Mt,d);l("wall",we(p,m*u,c==="rope"?-14:h?-1.5:0,-Mt/2,0,-m*Math.PI/2));for(let y=0;y<4;y++){let x=-(y*6+3);l("frieze",we(_f(5.6,2.6),m*(u-.05),6.2,x,0,-m*Math.PI/2))}l("wall2",we(sh(Mt,1.2),m*(u-.02),4.6,-Mt/2,0,m<0?0:Math.PI)),l("wall2",we(sh(Mt,1.6),m*(u-.02),8,-Mt/2,0,m<0?0:Math.PI))}let f=c==="rope"?8.6:h?4.65:5.8;for(let m=0;m<4;m++){let p=-(m*6+3);for(let y of[-1,1]){let x=t===2&&m===2&&y===1&&c!=="rope",v=h?-1.5:c==="rope"?-10:-.2;l("wall",we(Jt(c==="rope"?22:h?10.5:9,c==="rope"?.9:h?.48:.6,14,x),y*f,v,p))}m%2===0&&c!=="rope"&&l("wall",we(ps(f*2-(h?.5:1.2),8.6,.6,1.1,c==="crystal"?.95:.8),0,-.2,p)),l("wall2",we(yf(u*2),0,c==="rope"?19:10.6,p))}if(c!=="rope"){let m=new et(u*2,Mt,1,1),p=m.attributes.uv;for(let y=0;y<p.count;y++)p.setXY(y,p.getX(y)*3,p.getY(y)*4);l("wall2",we(m,0,11.3,-Mt/2,Math.PI/2))}if(c==="stone"||c==="wind"||c==="crystal")for(let m of[-1,1]){let p=new Je(u-3.9,.8,Mt),y=p.attributes.uv;for(let x=0;x<y.count;x++)y.setXY(x,y.getX(x)*1.5,y.getY(x)*6);l("floor",we(p,m*(3.9+(u-3.9)/2),-.55,-Mt/2))}let g=[];if(c==="stone"){for(let[p,y]of[[-1,-6],[1,-18],[t===1?1:-1,-12]])l("wall2",we(mr(),p*6.55,0,y,0,-p*Math.PI/2,0,.95));for(let p=0;p<7;p++)l("wall2",we(Mn(.3+s()*.5,1,p+t*9,.7),(s()<.5?-1:1)*(4.4+s()*2),0,-s()*Mt));for(let p=0;p<4;p++)l("wall2",we(Vn(),(p%2?-1:1)*6.6,4.9,-(p*6+6),0,0,0,.7));let m=new q(new et(3.2,13),n.shaft);m.position.set((s()-.5)*6,5.5,-s()*Mt),m.rotation.set(0,s()*.6,.35),g.push(m)}else if(c==="water"){for(let m of[-1,1]){for(let y=0;y<6;y++){let x=-(y*4+2),v=1.6+(y+t)%3*.45;l("wall2",we(he("wblock",()=>new Je(.65,1,3.7)),m*(u-.25),-.35+v*.4,x,0,0,0,1,v,1))}let p=new q(he("edgeFoam",()=>new et(1.15,Mt,2,16)),n.waterFoam);p.rotation.x=-Math.PI/2,p.position.set(m*(u-.62),.02,-Mt/2),g.push(p)}for(let m=0;m<7;m++){let p=(m%2?-1:1)*(1.2+s()*3.1),y=1.2+s()*1.9,x=he(`stal${m%3}`,()=>new on(.42,1,6).rotateX(Math.PI));l("wall2",we(x,p,11.2-y*.5,-(m*3.3+1.5),0,s()*3,0,.7+s()*.6,y,.7+s()*.6))}for(let[m,p]of[[-1,-6],[1,-18]]){let y=new q(new et(3.8,11.5,1,1),n.waterfall);y.position.set(m*(u-.32),5.2,p),y.rotation.y=-m*Math.PI/2,g.push(y);let x=new q(he("wfSplash",()=>new et(2.4,4.4)),n.waterFoam);x.rotation.x=-Math.PI/2,x.position.set(m*(u-.9),.04,p),g.push(x)}for(let m=0;m<6;m++){let p=m%2?-1:1,y=-(m*3.8+1.8);l("wall2",we(Mn(.45+s()*.35,1,80+m+t*5,.7),p*(u-.55),-.15,y));let x=new q(he("reedClump",()=>{let v=[];for(let C=0;C<5;C++){let S=new et(.12,.75+C%3*.2).translate(0,.4,0);v.push(we(S,(C-2)*.14,-.1,C%2*.12,(C-2)*.12,C*.9,(C-2)*.08))}return It(v)}),n.aquaticGrass);x.position.set(p*(u-.75),-.05,y+.6),g.push(x)}for(let m=0;m<3;m++){let p=new q(he("plank",()=>new Je(1.4,.12,.35)),n.wood);p.position.set((m%2?-1:1)*(u-.85),-.02,-(m*7+4)),p.rotation.y=s()*3,p.userData.bob=s()*6,g.push(p)}l("wall2",we(mr(),-u+.5,-.35,-12,0,Math.PI/2,.08,.75))}else if(c==="fire"){for(let[m,p]of[[-1,-10],[1,-20]]){let y=new q(new et(3.4,11.5),n.lavaFall);y.position.set(m*(u-.25),5,p),y.rotation.y=-m*Math.PI/2,g.push(y)}for(let[m,p]of[[-1,-3],[1,-15]]){l("wall2",we(Jt(3,.35,10,!1),m*5,-1.2,p)),l("wall2",we(Vn(),m*5,2.1,p,0,0,0,.9));let y=new q(he("flamePlane",()=>new et(1.1,1.8)),n.flame);y.position.set(m*5,4.2,p),y.userData.billboard=!0,g.push(y)}for(let m=0;m<5;m++)l("wall2",we(Mn(.5+s()*.6,1,50+m,.6),(s()<.5?-1:1)*(5+s()*1.5),-.8,-s()*Mt))}else if(c==="rope"){for(let p of[-1,1]){for(let v=0;v<8;v++)l("wall2",we(he("post",()=>new lt(.1,.12,1.4,6)),p*4.05,.4,-(v*3+1)));let y=new q(he("rail",()=>new lt(.04,.04,Mt,5).rotateX(Math.PI/2)),n.ropeMat);y.position.set(p*4.05,1,-Mt/2),g.push(y);let x=new q(he("subbeam",()=>new Je(.3,.4,Mt)),n.wood);x.position.set(p*3.95,-.75,-Mt/2),g.push(x)}for(let p=0;p<3;p++){let y=new q(he("hangRope",()=>new lt(.06,.06,18,5)),n.ropeMat);y.position.set((s()<.5?-1:1)*(6+s()*3),10,-s()*Mt),y.userData.sway=s()*6,g.push(y)}let m=new q(he("suspPlat",()=>new lt(2.2,1.6,.6,10)),n.wood);m.position.set((t===1?-1:1)*8,-4-s()*4,-12),g.push(m)}else if(c==="wind"){for(let[p,y,x]of[[-1,-6,3.6],[1,-15,3],[-1,-19,1.8]]){let v=new q(ms(x,Math.round(x*5),.6),n.bronze);v.position.set(p*(u-.5),5.4,y),v.rotation.y=Math.PI/2,v.userData.spin=p*(x>2?.4:-.9),g.push(v)}let m=new q(ms(4.5,24,.5,1.2),n.byEnv[4].wall2);m.position.set(0,10.4,-12),m.rotation.x=Math.PI/2,m.userData.spinZ=.25,g.push(m)}else if(c==="crystal"){for(let p=0;p<6;p++){let y=p%2?-1:1,x=new q(gr(5,.9+s()*.8,p+1+t*7),n.crystalGem[p%2]);x.position.set(y*(4.6+s()*2),-.2,-s()*Mt),g.push(x)}let m=new q(he("runeRing",()=>new At(2.2,.05,6,48)),n.crystalGem[1]);m.position.set(0,8.2,-12),m.userData.spinZ=.6,g.push(m)}let _=new oe;for(let m of Object.keys(o))if(o[m].length){let p=new q(It(o[m]),i[m]);p.receiveShadow=!0,p.castShadow=m==="wall"&&this.Q.shadows,p.matrixAutoUpdate=!1,p.updateMatrix(),_.add(p)}for(let m of g)_.add(m);return _.userData.env=e,_}buildGate(){let e=new oe,t=new q(It([ps(9.4,9.5,1.3,2.4,.9),we(Jt(12,.9,14),-6.3,-.2,0),we(Jt(12,.9,14),6.3,-.2,0),we(Vn(),-6.3,12.2,0,0,0,0,1.4),we(Vn(),6.3,12.2,0,0,0,0,1.4)]),this.M.byEnv[0].wall);return t.castShadow=this.Q.shadows,e.add(t),e}initTiles(){let e=Ha(),t=3*Math.ceil((this.Q.drawDist+60)/2)+6;this.tileMeshes=this.M.byEnv.map(n=>{let i=new Ii(e,n.floor,t);return i.receiveShadow=!0,i.count=0,i.frustumCulled=!1,this.root.add(i),i}),this._m4=new Ue}updateTiles(e){let t=Math.max(-80,Math.floor((e-30)/2)),n=Math.floor((e+this.Q.drawDist)/2),i=[0,0,0,0,0,0],s=this.level;for(let o=t;o<=n;o++){let a=o*2+1;if(a>3060)break;let l=Wn(Math.max(0,a));if(l!==1)for(let c=0;c<3;c++){if(s&&s.tileMissing(c,o))continue;let h=this.tileMeshes[l];this._m4.makeTranslation((c-1)*2.6,0,-a),h.setMatrixAt(i[l]++,this._m4)}}this.tileMeshes.forEach((o,a)=>{o.count=i[a],o.instanceMatrix.needsUpdate=!0})}initUnderPlanes(){let e=this.M,t=(s,o,a)=>{let l=new q(new et(a,1,24,40),s);return l.rotation.x=-Math.PI/2,l.position.y=o,l.frustumCulled=!1,this.root.add(l),l};this.under={pit:t(e.abyss,-14,30),water:t(e.waterSurface,-.05,9.8),lava:t(e.lava,-.85,16),abyss:t(e.abyss,-40,40),void:t(e.void,-9,30)},this.under.water.geometry=new et(9.8,260,22,64),this.under.lava.geometry=new et(16,260,24,60);let n=new et(10.6,260,8,32),i=n.attributes.uv;for(let s=0;s<i.count;s++)i.setXY(s,i.getX(s)*2.5,i.getY(s)*45);this.riverBed=new q(n,e.water.floor),this.riverBed.rotation.x=-Math.PI/2,this.riverBed.position.y=-1.25,this.riverBed.receiveShadow=!0,this.riverBed.frustumCulled=!1,this.root.add(this.riverBed)}updateUnderPlanes(e){let t={pit:[],water:[],lava:[],abyss:[],void:[]};un.forEach(n=>t[n.holeKind].push([n.start,n.end])),t.pit.push([-120,0]),t.pit.push([3e3,3200]);for(let n of Object.keys(this.under)){let i=this.under[n],s=null;for(let[l,c]of t[n]){let h=Math.max(l,e-40),u=Math.min(c,e+this.Q.drawDist+20);if(u>h){s=[h,u];break}}if(i.visible=!!s,!s)continue;let o=s[1]-s[0],a=(s[0]+s[1])/2;n==="water"||n==="lava"?(i.scale.set(1,o/260,1),i.position.z=-a):(i.scale.set(1,o,1),i.position.z=-a)}this.riverBed&&(this.riverBed.visible=this.under.water.visible,this.riverBed.visible&&(this.riverBed.scale.set(1,this.under.water.scale.y,1),this.riverBed.position.z=this.under.water.position.z))}initLights(){let e=this.Q;if(this.hemi=new Ca(16777215,2236962,.8),this.scene.add(this.hemi),this.sun=new dr(16777215,2),this.sun.position.set(-6,18,6),e.shadows){this.sun.castShadow=!0,this.sun.shadow.mapSize.set(e.shadowSize,e.shadowSize);let t=this.sun.shadow.camera;t.left=-12,t.right=12,t.top=16,t.bottom=-12,t.near=1,t.far=60,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.04}this.scene.add(this.sun),this.scene.add(this.sun.target),this.accent=new us(16777215,0,28,1.6),this.scene.add(this.accent),this.goldLight=new us(16765056,0,80,1.2),this.scene.add(this.goldLight)}initParticles(){let e=Math.round(700*this.Q.particles);this.pN=e;let t=new pt;this.pPos=new Float32Array(e*3),this.pVel=new Float32Array(e*3);for(let n=0;n<e;n++)this.respawnParticle(n,0,!0);t.setAttribute("position",new Et(this.pPos,3)),this.pMat=new fi({size:.12,map:this.M.glowTex,transparent:!0,depthWrite:!1,blending:vt,color:16769200,sizeAttenuation:!0,opacity:.8}),this.points=new Di(t,this.pMat),this.points.frustumCulled=!1,this.scene.add(this.points)}respawnParticle(e,t,n){let i=this.pPos,s=this.pVel,o=this.curEnv??0;i[e*3]=(Math.random()-.5)*13,i[e*3+1]=Math.random()*10,i[e*3+2]=-(t+(n?Math.random()*80-10:50+Math.random()*30));let a=un[o].id;a==="fire"?(s[e*3]=(Math.random()-.5)*.4,s[e*3+1]=.6+Math.random()*1.2,s[e*3+2]=0,i[e*3+1]=Math.random()*3-.5):a==="wind"?(s[e*3]=6+Math.random()*6,s[e*3+1]=(Math.random()-.5)*.4,s[e*3+2]=2):a==="water"?(s[e*3]=(Math.random()-.5)*.2,s[e*3+1]=-.4-Math.random()*.8,s[e*3+2]=0):a==="crystal"?(s[e*3]=(Math.random()-.5)*.3,s[e*3+1]=.2+Math.random()*.4,s[e*3+2]=0):(s[e*3]=(Math.random()-.5)*.15,s[e*3+1]=-.05-Math.random()*.15,s[e*3+2]=0)}setParticleLook(e){let t=[16769200,13169919,16744496,16773328,15787728,11567359][e];this.pMat.color.set(t),this.pMat.size=[.1,.09,.14,.08,.1,.13][e]}updateParticles(e,t,n){let i=this.pPos,s=this.pVel;for(let o=0;o<this.pN;o++)i[o*3]+=s[o*3]*e*n,i[o*3+1]+=s[o*3+1]*e*n,i[o*3+2]+=s[o*3+2]*e*n,(-i[o*3+2]<t-12||i[o*3+1]>11||i[o*3+1]<-1||Math.abs(i[o*3])>9)&&this.respawnParticle(o,t,!1);this.points.geometry.attributes.position.needsUpdate=!0}initDebris(){this.debris=[];let e=[0,1,2].map(t=>Mn(.35+t*.15,0,70+t));for(let t=0;t<18;t++){let n=new q(e[t%3],this.M.rubble);n.visible=!1,n.castShadow=!1,this.scene.add(n),this.debris.push({m:n,v:new A,w:new A,alive:!1,t:0})}this.debrisRate=0,this._debrisAcc=0}spawnDebris(e,t=[4.2,7],n=[8,40],i=!1){let s=this.debris.find(l=>!l.alive);if(!s)return null;let o=Math.random()<.5?-1:1,a=i?(Math.random()-.5)*8:o*(t[0]+Math.random()*(t[1]-t[0]));return s.m.position.set(a,11,-(e+n[0]+Math.random()*(n[1]-n[0]))),s.v.set((Math.random()-.5)*1.5,-2,0),s.w.set(Math.random()*4,Math.random()*4,0),s.alive=!0,s.t=0,s.m.visible=!0,s.bounced=0,s}updateDebris(e,t,n){if(this.debrisRate>0)for(this._debrisAcc+=e*this.debrisRate;this._debrisAcc>1;)this._debrisAcc--,this.spawnDebris(t);for(let i of this.debris){if(!i.alive)continue;i.t+=e,i.v.y-=22*e,i.m.position.addScaledVector(i.v,e),i.m.rotation.x+=i.w.x*e,i.m.rotation.y+=i.w.y*e;let s=Math.abs(i.m.position.x)<3.9?.3:-.1;i.m.position.y<s&&i.bounced<2&&i.v.y<0&&(i.m.position.y=s,i.v.y*=-.3,i.v.x*=.6,i.bounced++,i.bounced===1&&n&&n(i.m.position)),(i.t>4||-i.m.position.z<t-15)&&(i.alive=!1,i.m.visible=!1)}}getChunk(e){let t=e*Mt,n=Wn(Math.max(0,Math.min(2999,t+1))),i=e*7919%3===0?1:0,o=this.free[n][i].pop();return o||(o=this.templates[n][i].clone(),o.userData.anim=[],o.traverse(a=>{(a.userData.spin||a.userData.spinZ||a.userData.bob!==void 0||a.userData.billboard||a.userData.sway!==void 0)&&o.userData.anim.push(a)}),o.userData.env=n,o.userData.v=i,this.root.add(o)),o.visible=!0,o.position.z=-t,o}updateChunks(e){let t=Math.floor((e-30)/Mt),n=Math.floor((e+this.Q.drawDist)/Mt);for(let[i,s]of this.pool)(i<t||i>n)&&(s.visible=!1,this.free[s.userData.env][s.userData.v].push(s),this.pool.delete(i));for(let i=t;i<=n&&!(i*Mt>3040);i++)this.pool.has(i)||this.pool.set(i,this.getChunk(i));if(!this.gates){this.gates=[];for(let i=1;i<6;i++){let s=this.gateTemplate.clone();s.children[0].material=this.M.byEnv[i].wall,s.position.z=-(i*500),this.root.add(s),this.gates.push(s)}}for(let i of this.gates)i.visible=Math.abs(-i.position.z-e)<this.Q.drawDist+20}animateChunks(e,t,n,i){for(let s of this.pool.values())for(let o of s.userData.anim){let a=o.userData;a.spin&&(o.rotation.x+=a.spin*t*n),a.spinZ&&(o.rotation.z+=a.spinZ*t*n),a.bob!==void 0&&(o.position.y=-.02+Math.sin(e*1.5+a.bob)*.05,o.rotation.z=Math.sin(e*1.1+a.bob)*.06),a.sway!==void 0&&(o.rotation.z=Math.sin(e*.5+a.sway)*.05),a.billboard&&i&&(o.rotation.y=Math.atan2(i.position.x-o.position.x,i.position.z-(o.position.z+s.position.z)))}}envParams(e){let t=Wn(Math.max(0,e)),n=un[t],i=un[Math.min(5,t+1)],s=t<5?bf(n.end-25,n.end+5,e):0;return{a:n,b:i,t:s,i:t}}updateAtmosphere(e,t,n={}){let{a:i,b:s,t:o,i:a}=this.envParams(e),l=(d,f)=>new de(d).lerp(new de(f),o),c=this.scene.fog;c.color.copy(l(i.fog,s.fog)),n.underwater&&c.color.lerp(new de(1467512),.35),c.near=_r(i.fogNear,s.fogNear,o)*(n.underwater?.85:1),c.far=Math.min(this.Q.drawDist,_r(i.fogFar,s.fogFar,o))*(n.underwater?.85:1),this.scene.background=this.scene.background||new de,this.scene.background.copy(c.color),this.hemi.color.copy(l(i.hemiSky,s.hemiSky)),this.hemi.groundColor.copy(l(i.hemiGround,s.hemiGround)),this.hemi.intensity=_r(i.hemiI,s.hemiI,o)*(n.underwater?1.3:1),this.sun.color.copy(l(i.sun,s.sun)),this.sun.intensity=_r(i.sunI,s.sunI,o)*(n.flash?1.8:1),this.accent.color.copy(l(i.accent,s.accent)),this.accent.intensity=_r(i.accentI,s.accentI,o)*(.85+.15*Math.sin(performance.now()*.004)),t.toneMappingExposure=_r(i.exposure,s.exposure,o);let h=o>.5?Math.min(5,a+1):a;h!==this.curEnv&&(this.curEnv=h,this.setParticleLook(h));let u=bf(2800,2990,e);this.goldLight.intensity=u*60,this.goldLight.position.set(0,6,-3005),u>0&&c.color.lerp(new de(9071152),u*.5)}followLights(e,t){this.sun.position.set(e-6,18,-t+8),this.sun.target.position.set(e,0,-t-6),this.accent.position.set(0,3.5,-t-10)}update(e,t,n,i,s,o=1,a={}){this.updateChunks(n),this.updateTiles(n),this.updateUnderPlanes(n),this.animateChunks(e,t,o,s),this.updateAtmosphere(n,i,a),this.updateParticles(t,n,o),this.followLights(0,n)}};var Nn=0,io=1,so=2,Ja=3,ro=4,Re=r=>(r-1)*2.6,$a=1.17,Rt=[0,1,2];function Ye(){return{marks:[],holes:[],tileGaps:[],colliders:[]}}function Xn(r,e,t,n,i){for(let s of e)r.holes.push({lane:s,x0:Re(s)-1.3,x1:Re(s)+1.3,d0:t,d1:t+n,kind:i}),r.tileGaps.push({lane:s,d0:t,d1:t+n}),r.marks.push({lane:s,d0:t,d1:t+n,cat:io})}function ja(r,e,t,n,i,s,o,a,l={}){for(let c of e)r.colliders.push({x0:Re(c)-$a,x1:Re(c)+$a,y0:i,y1:s,d0:t,d1:t+n,dmg:a,...l}),r.marks.push({lane:c,d0:t-.35,d1:t+n+.35,cat:o})}var _s=(r,e,t,n,i="minor",s=.85,o)=>ja(r,e,t,n,0,s,so,i,o),xs=(r,e,t,n,i="major",s=1.12,o)=>ja(r,e,t,n,s,7,Ja,i,o),wn=(r,e,t,n,i="major",s=7,o)=>ja(r,e,t,n,0,s,ro,i,o),an=r=>Rt.filter(e=>!r.includes(e));function ys(r,e=8.2,t=1.2,n=1,i=1.2){let s=new oe,o=new q(he(`lintel${e}_${n}_${i}`,()=>{let a=new yn;a.moveTo(-e/2,0),a.lineTo(e/2,0),a.lineTo(e/2,n),a.lineTo(-e/2,n),a.lineTo(-e/2,0);let l=new Zn,c=new Pn(a,{depth:i,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2});c.translate(0,0,-i/2);let h=c.attributes.uv;for(let u=0;u<h.count;u++)h.setXY(u,h.getX(u)*.15,h.getY(u)*.3);return c}),r);o.position.y=t,o.castShadow=!0,s.add(o);for(let a of[-1,1]){let l=new q(Jt(t+n+.4,.42,12),r);l.position.set(a*(e/2+.2),-.2,0),l.castShadow=!0,s.add(l)}return s}function Cf(r,e,t,n=.6){let i=new q(he(`slab${e}_${t}_${n}`,()=>{let s=new Je(e,n,t,2,1,Math.max(1,Math.round(t/2))),o=s.attributes.position;for(let l=0;l<o.count;l++)o.getY(l)>0&&o.setY(l,o.getY(l)+Math.sin(o.getX(l)*3+o.getZ(l)*2)*.03);let a=s.attributes.uv;for(let l=0;l<a.count;l++)a.setXY(l,a.getX(l)*e/2.5,a.getY(l)*t/2);return s.computeVertexNormals(),s.translate(0,-n/2,-t/2),s}),r);return i.receiveShadow=!0,i.castShadow=!0,i}function vr(r,e,t,n,i=!1){let s=new q(he(`wseg${e}_${t}_${n}_${i}`,()=>{let o=new Je(e,t,n,4,4,1),a=o.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c);i&&u>t/2-.01&&a.setY(c,u-Math.abs(Math.sin(h*2.3))*t*.25)}let l=o.attributes.uv;for(let c=0;c<l.count;c++)l.setXY(c,l.getX(c)*e/3,l.getY(c)*t/3);return o.computeVertexNormals(),o.translate(0,t/2,-n/2),o}),r);return s.castShadow=!0,s.receiveShadow=!0,s}function Za(r,e,t,n=5,i=1,s=1){let o=new oe;for(let a=0;a<n;a++){let l=he(`rub${a%3}_${s%4}`,()=>Mn(.35+a%3*.12,0,s*3+a)),c=new q(l,r);c.position.set(e+Math.sin(a*7.1+s)*i,.2,-(t+Math.cos(a*3.3+s)*.6)),c.rotation.set(a,a*2,0),c.castShadow=!0,o.add(c)}return o}function qa(r,e=1.2,t=2.6){let n=new q(he(`flame${e}_${t}`,()=>new et(e,t).translate(0,t/2,0)),r.flame.clone());n.material.uniforms.uTime=r.time;let i=n.clone();i.rotation.y=Math.PI/2,i.material=n.material;let s=new oe;return s.add(n,i),s.userData.mat=n.material,s}function yr(r,e=2.6,t=2.2){let n=new q(he(`fwake${e}_${t}`,()=>new et(e,t)),r.waterFoam);return n.rotation.x=-Math.PI/2,n.position.y=.03,n}function Dn(r,e,t=2){let n=new Li(new di({map:r.glowTex,color:e,blending:vt,depthWrite:!1,transparent:!0}));return n.scale.set(t,t,1),n}function rh(r,e,t,n,i,s,o){for(let a of s)t.add(Za(e,Re(a),.15,2,.9,o+a)),t.add(Za(e,Re(a),i-n-.15,2,.9,o+a+5))}function Ya(r,e,t,n,i){for(let s of t){let o=new q(he(`hg${n}`,()=>new et(2.4,n)),new st({color:i,transparent:!0,opacity:.55,blending:vt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(Re(s),-.15,-n/2),e.add(o)}}function Vy(r,e,t,n){r.clock=(r.clock||r.spec.phase||0)+e.dt*e.tScale;let i=r.clock/t%1;return{ph:i,on:i<n,warn:i>1-.28}}var Vi={floorGap:{fp:r=>{let e=Ye();return Xn(e,r.lanes||Rt,r.d,r.len,"pit"),e},build:(r,e)=>{let t=new oe;return rh(e,e.rubble,t,r.d,r.d+r.len,r.lanes||Rt,3),{g:t}}},multiGap:{fp:r=>{let e=Ye();for(let[t,n]of r.gaps)Xn(e,r.lanes||Rt,r.d+t,n,"pit");return e},build:(r,e)=>{let t=new oe;for(let[n,i]of r.gaps){let s=new oe;rh(e,e.rubble,s,0,i,r.lanes||Rt,n|0),s.position.z=-n,t.add(s)}return{g:t}}},fallingStones:{fp:r=>Tf(r),build:(r,e)=>Sf(r,e,e.rubble,!1)},fallenPillar:{fp:r=>{let e=Ye();return _s(e,r.lanes,r.d,1,"minor",.86),e},build:(r,e)=>{let t=new oe,n=Re(Math.min(...r.lanes))-1.4,i=Re(Math.max(...r.lanes))+1.4,s=new q(Jt(i-n+.6,.43,14,!0),e.stone.wall);return s.rotation.z=Math.PI/2,s.position.set(i+.3,.42,-.5),s.castShadow=!0,t.add(s),t.add(Za(e,e.rubble,n-.2,.5,3,.5,4)),{g:t}}},lowArch:{fp:r=>{let e=Ye();return xs(e,Rt,r.d,1.2),e},build:(r,e)=>{let t=ys(e.stone.frieze,8.4,1.2,1.3);t.position.z=-.6;let n=new oe;return n.add(t),{g:n}}},collapseBridge:{fp:r=>Ga(r,"pit"),build:(r,e)=>Va(r,e,e.stone.floor,0)},swingStone:{fp:r=>{let e=Ye();return xs(e,Rt,r.d,1.5,"major",1.12),e},build:(r,e)=>{let t=new oe,n=new oe;n.position.set(0,10.5,-.75);let i=new q(he("swingBlock",()=>{let a=Mn(1,1,9,1);return a.scale(1.7,.75,.8),a}),e.stone.wall2);i.position.y=-10.5+2,i.castShadow=!0;let s=new q(he("chain",()=>new lt(.06,.06,8.2,5).translate(0,-4.1,0)),e.metal);n.add(i,s),t.add(n);let o=ys(e.stone.wall,8.4,1.15,.5,.6);return o.position.z=-.75,t.add(o),{g:t,update:(a,l)=>{n.rotation.z=Math.sin(l.t*1.6*l.tScaleSmooth+r.d)*.55}}}},boulder:{fp:r=>{let e=Ye();return e.marks.push({lane:r.lane,d0:r.d-2,d1:r.d+r.len,cat:ro}),e.colliders.push({x0:Re(r.lane)-1.25,x1:Re(r.lane)+1.25,y0:0,y1:2.4,d0:0,d1:0,dmg:"major",dyn:!0,name:"boulder"}),e},build:(r,e)=>{let t=new oe,n=new q(he("boulder",()=>Mn(1.25,2,21,1)),e.stone.wall2);return n.castShadow=!0,t.add(n),n.visible=!1,{g:t,update:(i,s)=>{let o=i.colliders[0];!i.started&&s.playerD>r.d-12-s.speed*1.2&&(i.started=!0,i.bd=r.d+r.len+6,s.sfx&&s.sfx("rumble")),i.started?(i.bd-=10*s.dt*s.tScale,n.visible=!0,n.position.set(Re(r.lane),1.25,-(i.bd-r.d)),n.rotation.x-=10*s.dt*s.tScale/1.25,o.d0=i.bd-1.1,o.d1=i.bd+1.1,o.active=!0,i.bd<s.playerD-30&&(n.visible=!1,o.active=!1)):o.active=!1}}}},narrowCorridor:{fp:r=>{let e=Ye();return wn(e,an([r.open]),r.d,r.len,"major"),e},build:(r,e)=>{let t=new oe;for(let n of an([r.open])){let i=vr(e.stone.wall,2.5,4.5,r.len,!0);i.position.x=Re(n),t.add(i)}return{g:t}}},crumbleWall:{fp:r=>{let e=Ye();return wn(e,r.lanes,r.d,1,"major",2.1),e},build:(r,e)=>{let t=new oe;for(let n of r.lanes){let i=vr(e.stone.wall,2.5,2.1,1,!0);i.position.x=Re(n),t.add(i),t.add(Za(e,e.rubble,Re(n),-.6,3,1,n))}return{g:t}}},waterfallSlide:{fp:r=>{let e=Ye();return xs(e,Rt,r.d,1.6,"minor"),e},build:(r,e)=>{let t=new oe,n=ys(e.water.wall,9.2,1.2,.55,.75);n.position.z=-.4,t.add(n);let i=new q(he("curtainW",()=>new et(9.2,9.5).translate(0,4.75+1.7,0)),e.waterfall);i.position.z=-.8,t.add(i);let s=yr(e,9.2,2.4);return s.position.z=-.8,t.add(s),{g:t}}},submerged:{fp:r=>Ye(),build:(r,e)=>{let t=new oe,n=new q(he(`wvol${r.len}`,()=>new Je(9.4,2.4,r.len).translate(0,1.2-.3,-r.len/2)),e.waterVolume);t.add(n);let i=new q(he(`wtop${r.len}`,()=>new et(9.4,r.len,14,32)),e.waterSurface);i.rotation.x=-Math.PI/2,i.position.set(0,2.1,-r.len/2),t.add(i);let s=Cf(e.water.wall2,9.4,r.len,.8);s.position.y=4.6,t.add(s);let o=Dn(e,4247807,3);return o.position.set(0,2.6,2),t.add(o),{g:t}}},current:{fp:r=>Ye(),build:(r,e)=>{let t=new oe;for(let n=0;n<6;n++){let i=new q(he("arrow",()=>new on(.35,1.1,3).rotateZ(-Math.PI/2).rotateX(-Math.PI/2)),new st({color:10481919,transparent:!0,opacity:.5,blending:vt,depthWrite:!1}));i.position.set(0,.08,-(n*r.len/6)),i.userData.base=i.position.x,t.add(i)}return{g:t,update:(n,i)=>{t.children.forEach((s,o)=>{s.position.x=(i.t*4*(n.dir||1)+o*1.7)%8-4,s.rotation.y=(n.dir||1)>0?0:Math.PI})}}}},waterWheel:{fp:r=>{let e=Ye();return wn(e,[r.lane],r.d,2.6,"major"),e},build:(r,e)=>{let t=new oe,n=new q(ms(2.6,10,1.6,.5),e.wood);n.rotation.y=Math.PI/2,n.position.set(Re(r.lane),2.1,-1.3),n.castShadow=!0,t.add(n);let i=yr(e,2.6,3.2);return i.position.set(Re(r.lane),.03,-1.3),t.add(i),{g:t,update:(s,o)=>{n.rotation.x+=o.dt*o.tScale*1.4}}}},waterPillar:{fp:r=>Wa(r),build:(r,e)=>Xa(r,e,"water")},underArch:{fp:r=>{let e=Ye();return ja(e,Rt.filter(t=>!(r.pillars||[]).includes(t)),r.d,1,1.05,7,Nn,"major"),r.pillars&&wn(e,r.pillars,r.d,1,"major"),e},build:(r,e)=>{let t=new oe,n=ys(e.water.wall,9.2,1.15,2.2,1);n.position.z=-.5,t.add(n);for(let i of r.pillars||[]){let s=new q(Jt(3.5,.7,12),e.water.wall2);s.position.set(Re(i),0,-.5),t.add(s);let o=Dn(e,4253951,1.8);o.position.set(Re(i),.7,.1),t.add(o)}return{g:t}}},waterBridge:{fp:r=>Ga(r,"water"),build:(r,e)=>{let t=Va(r,e,e.wood,4241624),n=yr(e,9,r.len);return n.position.z=-r.len/2,t.g.add(n),t}},geyser:{fp:r=>Wa(r),build:(r,e)=>Xa(r,e,"geyser")},rapidTunnel:{fp:r=>Ye(),build:(r,e)=>{let t=new oe;for(let n=0;n<=r.len;n+=6){let i=new q(ps(9.2,5.5,.55,.85,.95),e.water.wall2);i.position.z=-n,t.add(i)}return{g:t}}},floatingLog:{fp:r=>{let e=Ye();return _s(e,r.lanes,r.d,1.1,"minor",.82),e},build:(r,e)=>{let t=new oe,n=[];for(let i of r.lanes){let s=new oe,o=new q(he("flog",()=>{let l=new lt(.38,.34,2.45,10);l.rotateZ(Math.PI/2);let c=we(new lt(.11,.06,.55,6),.55,.36,.1,.3,0,-.4);return It([l,c])}),e.wood);o.castShadow=!0,o.receiveShadow=!0,s.add(o),s.position.set(Re(i),.24,-.55),s.rotation.y=(i-1)*.12,t.add(s),n.push(s);let a=yr(e,2.7,2.2);a.position.set(Re(i),.03,-.55),t.add(a)}return{g:t,update:(i,s)=>{n.forEach((o,a)=>{o.position.y=.24+Math.sin(s.t*2.6+a)*.05,o.rotation.x=Math.sin(s.t*2.1+a)*.07})}}}},riverRock:{fp:r=>{let e=Ye();return wn(e,r.lanes,r.d,1.6,"major"),e},build:(r,e)=>{let t=new oe;for(let n of r.lanes){let i=new q(he(`rrock_${n}`,()=>Mn(1.05,1,130+n*7,1.35)),e.water.wall2);i.position.set(Re(n),.95,-.8),i.rotation.y=n*1.4,i.castShadow=!0,i.receiveShadow=!0,t.add(i);let s=yr(e,2.65,2.8);s.position.set(Re(n),.03,-.8),t.add(s)}return{g:t}}},brokenWood:{fp:r=>{let e=Ye();return wn(e,[r.lane],r.d,1.8,"major"),e},build:(r,e)=>{let t=new oe,n=new q(he("brkWood",()=>{let s=we(new Je(.32,2.8,.32),-.85,1.2,.1,.12,0,-.15),o=we(new Je(.3,2.4,.3),.85,1,-.2,-.1,0,.18),a=we(new Je(2.5,.28,.34),0,1.85,0,.08,.1,-.18),l=we(new Je(1.9,.22,.24),-.1,.85,.15,-.12,.2,.55);return It([s,o,a,l])}),e.wood);n.position.set(Re(r.lane),-.1,-.9),n.castShadow=!0,n.receiveShadow=!0,t.add(n);let i=yr(e,2.7,3);return i.position.set(Re(r.lane),.03,-.9),t.add(i),{g:t}}},lavaGap:{fp:r=>{let e=Ye();return Xn(e,r.lanes||Rt,r.d,r.len,"lava"),e},build:(r,e)=>{let t=new oe,n=r.lanes||Rt;rh(e,e.fire.wall2,t,r.d,r.d+r.len,n,7);let i=new st({color:16747556}),s=new st({color:16734728,transparent:!0,opacity:.78,blending:vt,depthWrite:!1});for(let l of n){let c=Re(l),h=new q(he(`lgap${r.len}`,()=>new et(2.45,r.len)),s);h.rotation.x=-Math.PI/2,h.position.set(c,.01,-r.len/2),t.add(h);for(let d of[.06,-r.len-.06]){let f=new q(he("lrim",()=>new Je(2.5,.16,.22)),i);f.position.set(c,.08,d),t.add(f)}let u=Dn(e,16742424,3.2);u.position.set(c,.65,-r.len*.5),t.add(u)}let o=Re(n[0])-1.25,a=Re(n[n.length-1])+1.25;for(let l of[o,a]){let c=qa(e,.75,1.6);c.position.set(l,0,.05),t.add(c)}return{g:t}}},fireJet:{fp:r=>Wa(r),build:(r,e)=>Xa(r,e,"fire")},burningArch:{fp:r=>{let e=Ye();return xs(e,Rt,r.d,1.2,"major"),e},build:(r,e)=>{let t=new oe,n=ys(e.fire.wall,8.4,1.2,1.1);n.position.z=-.6,t.add(n);for(let i=-1;i<=1;i++){let s=qa(e,1.6,1.8);s.position.set(i*2.6,2.3,-.6),t.add(s)}return{g:t}}},fireRocks:{fp:r=>Tf(r),build:(r,e)=>Sf(r,e,e.fire.wall2,!0)},lavaWave:{fp:r=>{let e=Ye();return _s(e,Rt,r.d,1.4,"major",.8),e},build:(r,e)=>{let t=new oe,n=new q(he("wave",()=>{let s=new lt(.75,.75,9,16,1,!1,0,Math.PI);return s.rotateZ(Math.PI/2),s}),e.lava);n.position.set(0,-1,-.7),t.add(n);let i=Dn(e,16736272,6);return i.position.set(0,.6,-.7),t.add(i),{g:t,update:(s,o)=>{let a=Math.min(1,Math.max(0,(r.d+40-o.playerD)/20));n.position.y=-1+a*1+Math.sin(o.t*3)*.05,n.scale.y=1+Math.sin(o.t*2.3)*.05}}}},heatedBridge:{fp:r=>Ga(r,"lava"),build:(r,e)=>Va(r,e,e.fire.floor,16728080)},fireWheel:{fp:r=>{let e=Ye();return wn(e,[r.lane],r.d,1,"major"),e},build:(r,e)=>{let t=new oe,n=new oe;n.position.set(Re(r.lane),2.2,-.5);for(let s=0;s<4;s++){let o=new q(he("spoke",()=>new lt(.12,.12,4.2,6)),e.metal);o.rotation.z=s*Math.PI/4,n.add(o);let a=qa(e,.9,1.3);a.position.set(Math.cos(s*Math.PI/2)*2,Math.sin(s*Math.PI/2)*2,0),n.add(a)}let i=new q(Jt(2.4,.3,8),e.fire.wall2);return i.position.set(Re(r.lane),-.2,-.5),t.add(n,i),{g:t,update:(s,o)=>{n.rotation.z+=o.dt*o.tScale*2.2}}}},narrowLava:{fp:r=>{let e=Ye(),{a:t,b:n,len1:i,overlap:s,len2:o}=r;return Xn(e,an([t]),r.d,i-s,"lava"),Xn(e,an([t,n]),r.d+i-s,s,"lava"),Xn(e,an([n]),r.d+i,o,"lava"),e},build:(r,e)=>{let t=new oe,{a:n,b:i,len1:s,overlap:o,len2:a}=r;Ya(e,t,an([n]),s-o,16733456);let l=new oe;l.position.z=-(s-o),Ya(e,l,an([n,i]),o,16733456);let c=new oe;c.position.z=-s,Ya(e,c,an([i]),a,16733456);let h=Dn(e,16736272,8);return h.position.set(0,.5,-r.len1),t.add(l,c,h),{g:t}}},multiJets:{fp:r=>Wa(r),build:(r,e)=>Xa(r,e,"fire")},fallPlatform:{fp:r=>{let e=Ye();return Xn(e,r.lanes||Rt,r.d,r.len,"abyss"),e},build:(r,e)=>{let t=new oe,n=[],i=r.lanes||Rt,s=new st({color:16751160}),o=new st({color:16738840,transparent:!0,opacity:.48,blending:vt,depthWrite:!1});for(let c of i){let h=Re(c),u=new q(he(`fgap${r.len}`,()=>new et(2.45,r.len)),o);u.rotation.x=-Math.PI/2,u.position.set(h,-.02,-r.len/2),t.add(u);for(let f of[.06,-r.len-.06]){let g=new q(he("frim",()=>new Je(2.5,.16,.22)),s);g.position.set(h,.08,f),t.add(g)}let d=Dn(e,16750656,2.6);d.position.set(h,.65,-r.len*.5),t.add(d);for(let f=0;f<r.len;f+=1){let g=new q(he("plank2",()=>new Je(2.3,.15,.85)),e.ropeFrayed);g.position.set(h,-.04,-(f+.5)),g.userData.v=0,g.userData.delay=Math.random()*.35,t.add(g),n.push(g)}}let a=Re(i[0])-1.25,l=Re(i[i.length-1])+1.25;for(let c of[a,l]){let h=new q(he("fpost",()=>new lt(.11,.13,1.8,6).translate(0,.9,0)),e.ropeFrayed);h.position.set(c,0,.05),t.add(h);let u=Dn(e,16758880,2.2);u.position.set(c,1.75,.05),t.add(u)}return{g:t,update:(c,h)=>{if(h.playerD>r.d-28){c.tf=(c.tf||0)+h.dt*h.tScale;for(let u of n)c.tf>u.userData.delay&&(u.userData.v+=18*h.dt*h.tScale,u.position.y-=u.userData.v*h.dt*h.tScale,u.rotation.x+=h.dt*2)}else for(let u of n)u.rotation.z=Math.sin(h.t*20+u.position.z)*.03}}}},ropeCross:{fp:r=>{let e=Ye();return r.low?_s(e,Rt,r.d,.4,"minor",.7):xs(e,Rt,r.d,.4,"minor",1.12),e},build:(r,e)=>{let t=new oe,n=r.low?.6:1.35,i=new q(he("xrope",()=>new lt(.07,.07,9,6).rotateZ(Math.PI/2)),e.ropeMat);if(i.position.set(0,n,-.2),t.add(i),!r.low){let s=i.clone();s.position.y=n+.5,t.add(s);let o=i.clone();o.position.y=n+1,t.add(o)}for(let s of[-1,1]){let o=new q(he("xpost",()=>new lt(.14,.16,3.2,6).translate(0,1.4,0)),e.wood);o.position.set(s*4.3,-.2,-.2),t.add(o)}return{g:t,update:(s,o)=>{i.position.y=n+Math.sin(o.t*5)*.02}}}},stoneWheel:{fp:r=>{let e=Ye();return wn(e,[r.lane],r.d,1.2,"major"),e},build:(r,e)=>{let t=new oe,n=new q(ms(2.4,12,1.1,.4),e.wind.wall2);return n.rotation.y=Math.PI/2,n.position.set(Re(r.lane),2.4,-.6),n.castShadow=!0,t.add(n),{g:t,update:(i,s)=>{n.rotation.x+=s.dt*s.tScale*1.8}}}},windZone:{fp:r=>Ye(),build:(r,e)=>{let t=new oe,n=new st({color:16777215,transparent:!0,opacity:.18,blending:vt,depthWrite:!1});for(let i=0;i<14;i++){let s=new q(he("streak",()=>new et(3.5,.05)),n);s.position.set(0,.6+i%5*.8,-(i/14)*r.len),s.userData.o=i*.7,t.add(s)}return{g:t,update:(i,s)=>{t.children.forEach(o=>{o.position.x=(s.t*14*(i.dir||1)+o.userData.o*3)%14-7})}}}},movingBridge:{fp:r=>Ga(r,"pit"),build:(r,e)=>Va(r,e,e.wind.floor,0,!0)},rotPlatform:{fp:r=>{let e=Ye();return _s(e,Rt,r.d,1,"minor",.7),e},build:(r,e)=>{let t=new oe,n=new oe;n.position.set(0,.02,-.5);let i=new q(he("rplate",()=>new lt(4.2,4.2,.1,32)),e.bronze);n.add(i);let s=new q(he("ridge",()=>new At(3.3,.3,6,32,Math.PI*2)),e.wind.wall2);s.rotation.x=Math.PI/2,s.position.y=.3,s.scale.set(1,1,1.6),n.add(s);let o=new q(he("rbar",()=>new Je(8.4,.7,.9)),e.wind.wall);return o.position.y=.35,t.add(o),o.position.z=-.5,t.add(n),{g:t,update:(a,l)=>{n.rotation.y+=l.dt*l.tScale*.9}}}},mechGate:{fp:r=>{let e=Ye();return r.open!==void 0?wn(e,an([r.open]),r.d,1.2,"major"):xs(e,Rt,r.d,1.2,"major"),e},build:(r,e)=>{let t=new oe,n=ys(e.wind.wall,8.4,5.2,1,1.2);n.position.z=-.6,t.add(n);let i=new oe;if(i.position.z=-.6,t.add(i),r.open!==void 0)for(let o of an([r.open])){let a=vr(e.bronze,2.5,5.2,.5);a.position.set(Re(o),0,.25),i.add(a)}else{let o=vr(e.bronze,8.2,4,.5);o.position.set(0,1.15,.25),i.add(o)}let s=new q(ms(1.2,10,.4),e.metal);return s.position.set(-4.6,6.2,-.6),t.add(s),{g:t,update:(o,a)=>{s.rotation.z+=a.dt*1.5*a.tScale,i.position.y=Math.sin(a.t*2)*.02}}}},windTunnel:{fp:r=>Ye(),build:(r,e)=>{let t=new oe;for(let i=0;i<=r.len;i+=5){let s=new q(he("ring",()=>new At(5.4,.35,8,28,Math.PI)),e.wind.wall2);s.position.set(0,-.3,-i),t.add(s)}let n=new st({color:16777215,transparent:!0,opacity:.2,blending:vt,depthWrite:!1});for(let i=0;i<18;i++){let s=new q(he("streakZ",()=>new et(.05,4).rotateX(Math.PI/2)),n);s.position.set(Math.sin(i*2.4)*3.5,1+i%4,0),s.userData.o=i*3.7,t.add(s)}return{g:t,update:(i,s)=>{t.children.forEach(o=>{o.userData.o!==void 0&&(o.position.z=-((s.t*30+o.userData.o)%r.len))})}}}},movingWall:{fp:r=>{let e=Ye();return wn(e,[r.a,r.a+1],r.d,1.2,"major"),e.colliders=[{x0:0,x1:0,y0:0,y1:7,d0:r.d,d1:r.d+1.2,dmg:"major",dyn:!0,name:"moving wall"}],e},build:(r,e)=>{let t=new oe,n=vr(e.wind.wall,2.5,4.2,1.2);t.add(n);let i=new q(he("wrail",()=>new Je(5.6,.2,.3)),e.metal);return i.position.set((Re(r.a)+Re(r.a+1))/2,4.4,-.6),t.add(i),{g:t,update:(s,o)=>{s.clock=(s.clock||0)+o.dt*o.tScale;let a=(Math.sin(s.clock*1.6)+1)/2,l=Re(r.a)+a*2.6;n.position.x=l;let c=s.colliders[0];c.x0=l-$a,c.x1=l+$a,c.active=!0}}}},vanishFloor:{fp:r=>{let e=Ye();return Xn(e,r.lanes||Rt,r.d,r.len,"void"),e},build:(r,e)=>{let t=new oe,n=e.crystal.floor.clone();n.transparent=!0,n.emissive=new de(3199231),n.emissiveIntensity=1.4;let i=r.lanes||Rt,s=new st({color:6353151}),o=new st({color:4241663,transparent:!0,opacity:.52,blending:vt,depthWrite:!1}),a=[];for(let h of i){let u=Re(h),d=new q(he(`vgap${r.len}`,()=>new et(2.45,r.len)),o);d.rotation.x=-Math.PI/2,d.position.set(u,.01,-r.len/2),t.add(d);for(let g of[.06,-r.len-.06]){let _=new q(he("vrim",()=>new Je(2.5,.16,.22)),s);_.position.set(u,.08,g),t.add(_)}let f=Dn(e,6353151,2.8);f.position.set(u,.65,-r.len*.5),t.add(f);for(let g=0;g<r.len;g+=2){let _=new q(Ha(),n);_.position.set(u,.01,-(g+1)),t.add(_),a.push(_)}}let l=Re(i[0])-1.25,c=Re(i[i.length-1])+1.25;for(let h of[l,c]){let u=new q(gr(3,.9,91),e.crystalGem[1]);u.position.set(h,0,.05),t.add(u);let d=Dn(e,6353151,2.4);d.position.set(h,1.35,.05),t.add(d)}return{g:t,update:(h,u)=>{let d=Math.min(1,Math.max(0,(r.d-u.playerD-12)/16));n.opacity=d*(.7+.3*Math.sin(u.t*18));for(let f of a)f.visible=d>.02}}}},illusionWall:{fp:r=>Af(r,[r]),build:(r,e)=>Rf(r,e,[r])},crystalBarrier:{fp:r=>{let e=Ye();return wn(e,an([r.open]),r.d,.6,"major",7,{magic:!0}),e},build:(r,e)=>{let t=new oe,n=e.energy.clone();n.uniforms={...e.energy.uniforms,uTime:e.time,uCol:{value:new de(.75,.35,1)},uAlpha:{value:1}};for(let i of an([r.open])){let s=new q(he("epanel",()=>new et(2.5,4.2).translate(0,2.1,0)),n);s.position.set(Re(i),0,-.3),t.add(s)}for(let i=0;i<4;i++){let s=new q(gr(3,1.1,40+i),e.crystalGem[i%2]);s.position.set(-3.9+i*2.6,0,-.3),t.add(s)}return{g:t}}},falsePath:{fp:r=>{let e=Ye();return Xn(e,r.fake,r.d,r.len,"void"),e},build:(r,e)=>{let t=new oe,n=e.illusion.clone();n.uniforms={...e.illusion.uniforms,uTime:e.time,uBase:{value:new de(3811930)},uClue:{value:r.clue}};for(let i of r.fake){let s=new q(he(`fp${r.len}`,()=>new et(2.45,r.len)),n);s.rotation.x=-Math.PI/2,s.position.set(Re(i),.01,-r.len/2),t.add(s)}return{g:t}}},energyBeam:{fp:r=>{let e=Ye();return r.low?_s(e,Rt,r.d,.5,"major",.75,{magic:!0}):xs(e,Rt,r.d,.5,"major",1.12,{magic:!0}),e},build:(r,e)=>{let t=new oe,n=r.low?.45:1.7,i=r.low?.6:1.1,s=e.energy.clone();s.uniforms={...e.energy.uniforms,uTime:e.time,uCol:{value:new de(r.low?.3:.8,r.low?.9:.4,1)},uAlpha:{value:1}};let o=new q(he(`beam${i}`,()=>new et(8.4,i)),s);o.position.set(0,n,-.25),t.add(o);for(let a of[-1,1]){let l=new q(gr(4,1.4,60+a),e.crystalGem[r.low?1:0]);l.position.set(a*4.6,0,-.25),t.add(l)}return{g:t,update:(a,l)=>{s.uniforms.uAlpha.value=.75+.25*Math.sin(l.t*9)}}}},invisBridge:{fp:r=>{let e=Ye();return Xn(e,an([r.bridge]),r.d,r.len,"void"),e},build:(r,e)=>{let t=new oe,n=e.crystalGem[1].clone();n.opacity=0;let i=new q(he(`ib${r.len}`,()=>new Je(2.4,.2,r.len).translate(0,-.1,-r.len/2)),n);i.position.x=Re(r.bridge),t.add(i);let s=[];for(let o=0;o<r.len;o+=1.5){let a=Dn(e,8454143,.5);a.position.set(Re(r.bridge)+Math.sin(o*3)*.7,.15,-o),t.add(a),s.push(a)}return{g:t,update:(o,a)=>{let l=Math.min(1,Math.max(0,r.d+6-a.playerD<18?1-(r.d-a.playerD-4)/14:0));n.opacity=Math.min(.75,l),s.forEach((c,h)=>c.material.opacity=.6+.4*Math.sin(a.t*6+h))}}}},illusionGates:{fp:r=>Af(r,r.gates),build:(r,e)=>Rf(r,e,r.gates)}};function Tf(r){let e=Ye();return _s(e,[r.lane],r.d,1.6,"minor",.85),e.colliders[0].active=!1,e.colliders[0].dyn=!0,e}function Sf(r,e,t,n){let i=new oe,s=[0,1,2].map(l=>{let c=new q(he(`fall${l}`,()=>Mn(.55+l*.1,1,30+l,.8)),t);return c.castShadow=!0,c.position.set(Re(r.lane)+(l-1)*.6,12+l*1.5,-.8+(l-1)*.3),i.add(c),c}),o=new q(he("tele",()=>new Ui(1.2,20)),e.telegraph.clone());o.rotation.x=-Math.PI/2,o.position.set(Re(r.lane),.03,-.8),o.material.opacity=0,i.add(o);let a=null;return n&&(a=Dn(e,16736272,2.5),i.add(a)),{g:i,update:(l,c)=>{let h=r.d-c.playerD;if(!l.dropping&&h<c.speed*2.6&&(l.dropping=!0,l.vy=0,c.sfx&&c.sfx("crack")),l.dropping&&!l.landed&&(o.material.opacity=.25+.25*Math.sin(c.t*20),h<c.speed*1.7)){l.vy+=26*c.dt;let u=!0;s.forEach((d,f)=>{let g=.45+f*.25;d.position.y=Math.max(g,d.position.y-l.vy*c.dt),d.rotation.x+=c.dt*3,d.position.y>g&&(u=!1)}),a&&a.position.copy(s[1].position),u&&(l.landed=!0,l.colliders[0].active=!0,o.material.opacity=0,c.sfx&&c.sfx("stone"),c.shake&&c.shake(.25),c.dust&&c.dust(Re(r.lane),r.d+.8))}}}}function Ga(r,e){let t=Ye();Xn(t,an(r.bridge),r.d,r.len,e);for(let n of r.bridge)t.tileGaps.push({lane:n,d0:r.d,d1:r.d+r.len});return t}function Va(r,e,t,n,i){let s=new oe,o=[];for(let a of r.bridge)for(let l=0;l<r.len;l+=2){let c=Cf(t,2.3,1.9,.45);c.position.set(Re(a),i?-6:0,-l-.05),s.add(c),o.push(c),c.userData.vy=0,c.userData.i=l}return n&&Ya(e,s,an(r.bridge),r.len,n),{g:s,update:(a,l)=>{for(let c of o){let h=r.d+c.userData.i;if(i){let u=Math.min(1,Math.max(0,h+30-l.playerD>0?1-(h-6-l.playerD)/24:1));c.position.y=-6*(1-Math.min(1,u))}l.playerD>h+4?(c.userData.vy+=20*l.dt,c.position.y-=c.userData.vy*l.dt,c.rotation.x+=l.dt):i||(c.position.y=Math.sin(l.t*30+h)*(l.playerD>h-10?.02:0))}}}}function Wa(r){let e=Ye();return(r.lanes||[r.lane]).forEach((n,i)=>wn(e,[n],r.d+(r.stagger?i*r.stagger:0),1,"major",7,{dyn:!0,timed:!0,lane:n,k:i})),e}function Xa(r,e,t){let n=new oe,i=r.lanes||[r.lane],s=[];i.forEach((l,c)=>{let h=new oe;h.position.set(Re(l),0,-(.5+(r.stagger?c*r.stagger:0)));let u=new q(he("nozzle",()=>new lt(.45,.6,.25,10)),t==="fire"?e.metal:e.water.wall2);h.add(u);let d;t==="fire"?d=qa(e,1.6,3.6):d=new q(he("wcol",()=>new lt(.85,.85,7,12,1,!0).translate(0,3.5,0)),e.waterfall),h.add(d),h.userData.col=d;let f=Dn(e,t==="fire"?16728064:8446207,1.6);f.position.y=.3,h.add(f),h.userData.warn=f,n.add(h),s.push(h)});let o=2.4*(r.cycleMul||1),a=.42;return{g:n,update:(l,c)=>{let h=Vy(l,c,o,a);s.forEach((u,d)=>{let f=(h.ph+d*.5)%1,g=f<a,_=f>1-.3,m=g?Math.min(1,Math.sin(f/a*Math.PI)*3):.02;u.userData.col.scale.set(1,Math.max(.02,m),1),u.userData.col.visible=m>.03,u.userData.warn.material.opacity=_?.5+.5*Math.sin(c.t*30):g?1:.15;let p=l.colliders.find(y=>y.k===d);p&&(p.active=g&&m>.4),g&&!u.userData.wasOn&&Math.abs(r.d-c.playerD)<40&&c.sfx&&c.sfx(t==="fire"?"fire":"splash"),u.userData.wasOn=g})}}}function Af(r,e){let t=Ye();for(let n of e){let i=n.real||[];i.length&&wn(t,i,n.d,.8,"major")}return t}function Rf(r,e,t){let n=new oe,i=e.illusion.clone();i.uniforms={...e.illusion.uniforms,uTime:e.time,uBase:{value:new de(3812440)},uClue:{value:r.clue??1}};for(let s of t){let o=new oe;o.position.z=-(s.d-r.d);for(let l of s.real||[]){let c=vr(e.crystal.wall,2.5,4.6,.8);c.position.x=Re(l),o.add(c)}for(let l of s.fake||[]){let c=new q(he("fakeW",()=>new Je(2.5,4.6,.8).translate(0,2.3,-.4)),i);c.position.x=Re(l),o.add(c)}let a=ys(e.crystal.wall2,8.4,4.6,.8,.9);a.position.z=-.4,o.add(a),n.add(o)}return{g:n}}var Ka=class{constructor(e,t,n){this.scene=e,this.M=t,this.level=n,this.live=new Map,this.root=new oe,e.add(this.root)}reset(){for(let e of this.live.values())this.root.remove(e.g);this.live.clear();for(let e of this.level.specs)e._done=!1}update(e,t){let n=this.level.specs;for(let i=0;i<n.length;i++){let s=n[i],o=s.d<e.playerD+t&&s.d+(s.len||4)>e.playerD-30;if(o&&!this.live.has(i)&&!s._done){let a=Vi[s.key];if(!a)continue;let l=a.build(s,this.M);l.g.position.z=-s.d,this.root.add(l.g);let c={spec:s,g:l.g,upd:l.update,colliders:s.fp.colliders};this.live.set(i,c)}else if(!o&&this.live.has(i)){let a=this.live.get(i);this.root.remove(a.g),this.live.delete(i),s.d<e.playerD&&(s._done=!0)}}for(let i of this.live.values())i.upd&&i.upd(i,e)}};function Wy(r){return()=>{r|=0,r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var dn=r=>Math.ceil(r/2)*2;function Xy(r,e){return r===e?r:r===Nn?e:e===Nn?r:r===io&&e===so||r===so&&e===io?io:ro}var oh={pit:"fell into the collapsing depths",water:"was swept away by the flood",lava:"fell into the molten lava",abyss:"fell into the bottomless abyss",void:"was swallowed by the crystal void"},oo=class{constructor(e="standard",t=Math.random()*1e9|0){this.diffKey=e,this.D=gs[e]||gs.standard,this.seed=t,this.rng=Wy(t),this.N=Math.ceil(3120/Wt),this.cats=[new Uint8Array(this.N),new Uint8Array(this.N),new Uint8Array(this.N)],this.reach=[new Uint8Array(this.N),new Uint8Array(this.N),new Uint8Array(this.N)],this.tiles=[new Uint8Array(1700),new Uint8Array(1700),new Uint8Array(1700)],this.specs=[],this.zones=[],this.powers=[],this.rope=null,this.stats={placed:0,rejected:0};let n=Math.sqrt(2*Qe.gravity*Qe.jumpHeight);this.airT=2*n/Qe.gravity;let i=Math.sqrt(n*n-2*Qe.gravity*.9);this.lowT0=(n-i)/Qe.gravity,this.lowT1=(n+i)/Qe.gravity,this.generate()}baseSpeed(e){let t=Wn(Math.max(0,e));return this.D.speed+this.D.speedRamp*t}zoneAt(e){for(let t of this.zones)if(e>=t.d0&&e<t.d1)return t;return null}speedAt(e){let t=this.zoneAt(e);return this.baseSpeed(e)*(t&&t.mul?t.mul:1)}airDist(e){return this.airT*this.speedAt(e)}applyFP(e){for(let t of e.marks){let n=Math.max(0,Math.floor(t.d0/Wt)),i=Math.min(this.N-1,Math.ceil(t.d1/Wt)),s=this.cats[t.lane];for(let o=n;o<=i;o++)s[o]=Xy(s[o],t.cat)}}snapshot(e,t){return this.cats.map(n=>n.slice(e,t))}restore(e,t){this.cats.forEach((n,i)=>n.set(t[i],e))}computeReach(e,t){let n=this.reach,i=this.cats,s=this.N,o=40;for(let l=0;l<3;l++)n[l].fill(0,e+1,Math.min(s,t+o+2));let a=Math.max(0,e-o);for(let l=a;l<=t&&l<s-2;l++){let c=l*Wt,h=this.speedAt(c),u=Math.floor(this.airT*h/Wt),d=Math.ceil(this.lowT0*h/Wt),f=Math.floor(this.lowT1*h/Wt),g=Math.floor(Qe.slideTime*h/Wt),_=Math.ceil(Qe.laneSwitchTime*h/Wt)+1;for(let m=0;m<3;m++){if(!n[m][l])continue;let p=i[m];if(p[l+1]===Nn&&(n[m][l+1]=1),l+u+1<s){let y=p[l+u]===Nn&&p[l+u+1]===Nn;for(let x=1;y&&x<u;x++){let v=p[l+x];(v===Ja||v===ro||v===so&&(x<d||x>f))&&(y=!1)}y&&(n[m][l+u]=1)}if(l+g<s){let y=p[l+g]===Nn;for(let x=1;y&&x<g;x++){let v=p[l+x];v!==Nn&&v!==Ja&&(y=!1)}y&&(n[m][l+g]=1)}for(let y of[m-1,m+1]){if(y<0||y>2||l+_>=s)continue;let x=!0;for(let v=1;x&&v<=_;v++)i[y][l+v]!==Nn&&(x=!1),v<=Math.ceil(_/2)&&p[l+v]!==Nn&&(x=!1);x&&(n[y][l+_]=1)}}}}reachableAt(e){return[0,1,2].filter(t=>this.reach[t][e])}anyReachIn(e,t){for(let n=e;n<=t;n++)for(let i=0;i<3;i++)if(this.reach[i][n])return!0;return!1}tryPlace(e){let t=e.map(h=>Vi[h.key].fp(h)),n=1/0,i=-1/0;for(let h of t)for(let u of h.marks)n=Math.min(n,u.d0),i=Math.max(i,u.d1);for(let h of e)n=Math.min(n,h.d),i=Math.max(i,h.d+(h.len||2));let s=Math.max(0,Math.floor(n/Wt)-50),o=Math.min(this.N-1,Math.ceil(i/Wt)+60),a=this.snapshot(s,o);t.forEach(h=>this.applyFP(h));let l=Math.max(1,Math.floor(n/Wt)-30);this.frontier<l&&l-this.frontier<400&&(l=this.frontier);let c=Math.min(this.N-60,Math.ceil(i/Wt)+24);return this.computeReach(l,c),this.anyReachIn(c-4,c)?(e.forEach((h,u)=>{h.fp=t[u],this.specs.push(h)}),this.frontier=Math.max(this.frontier,c-30),this.stats.placed+=e.length,!0):(this.restore(s,a),this.computeReach(l,c),this.stats.rejected++,!1)}generate(){let e=this.D,t=this.rng;this.reach[1][0]=1,this.reach[1][1]=1,this.computeReach(1,this.N-70),this.frontier=1,this.planEvents();for(let i of this.events)this.placeEvent(i);let n=2930;for(let i=0;i<6;i++){let s=un[i],o=i===0?60:s.start+22,a=Math.min(s.end-22,n),l="",c="";for(;o<a;){let h=this.events.find(g=>g.d1>o-6&&g.d0<o+40);if(h){o=h.d1+Math.max(e.minSpacing,e.reaction*this.speedAt(h.d1));continue}let u=this.pickComplexity(),d=!1;for(let g=0;g<8&&!d;g++){let _=this.buildPattern(i,o,u-(g>4?1:0)||1,[l,c]);!_||_.end>a+4||this.events.some(m=>m.d0<_.end+8&&m.d1>o)||this.tryPlace(_.specs)&&(d=!0,c=l,l=_.specs[0].key,o=_.end)}let f=this.speedAt(o);o+=Math.max(e.minSpacing,e.reaction*f+6)+t()*10+(d?0:6)}}this.specs.sort((i,s)=>i.d-s.d),this.computeReach(1,this.N-70),this.verified=this.verify(),this.buildTiles(),this.placePowers()}pickComplexity(){let e=this.rng(),t=this.D.complexity;return t===1?e<.85?1:2:t===2?e<.45?1:e<.9?2:3:e<.25?1:e<.75?2:3}planEvents(){let e=this.D,t=[],n=s=>this.baseSpeed(s),i=s=>dn(n(s)*3.4);t.push({type:"dive",d0:600,d1:600+i(600)}),t.push({type:"current",d0:690,d1:736,dir:1}),t.push({type:"speed",key:"rapidTunnel",d0:776,d1:816,mul:1.18}),t.push({type:"dive",d0:850,d1:850+i(850)}),t.push({type:"current",d0:930,d1:972,dir:-1}),t.push({type:"rope",d0:1590,d1:1600+e.ropeRows*7+10}),t.push({type:"wind",d0:2070,d1:2124,dir:1}),t.push({type:"speed",key:"windTunnel",d0:2200,d1:2246,mul:1.15}),t.push({type:"wind",d0:2330,d1:2384,dir:-1}),this.events=t}placeEvent(e){let t=this.D,n=this.rng;if(e.type==="dive"){this.zones.push({type:"dive",d0:e.d0,d1:e.d1});let i={key:"submerged",d:e.d0,len:e.d1-e.d0};i.fp=Vi.submerged.fp(i),this.specs.push(i);for(let s=e.d0+8;s<e.d1-6;s+=9){let o=t.complexity>1&&n()<.5?[Math.floor(n()*3)]:void 0,a={key:"underArch",d:s,len:1,pillars:o};this.tryPlace([a])||this.tryPlace([{key:"underArch",d:s,len:1}])}}else if(e.type==="current"||e.type==="wind"){this.zones.push({type:e.type,d0:e.d0,d1:e.d1,dir:e.dir});let i=e.type==="current"?"current":"windZone",s={key:i,d:e.d0,len:e.d1-e.d0,dir:e.dir};s.fp=Vi[i].fp(s),this.specs.push(s);let o=e.type==="current"?["waterfallSlide","floatingLog"]:["rotPlatform","mechGate"],a=e.d0+14;for(let l of o){let c=l==="floatingLog"?{key:"floatingLog",d:a,lanes:[0,1,2],len:1.1}:{key:l,d:a,len:2};this.tryPlace([c])&&(a+=Math.max(16,this.D.reaction*this.speedAt(a)+8))}}else if(e.type==="speed"){this.zones.push({type:"speed",d0:e.d0,d1:e.d1,mul:e.mul});let i={key:e.key,d:e.d0,len:e.d1-e.d0};i.fp=Vi[e.key].fp(i),this.specs.push(i);let s=e.key==="rapidTunnel"?{key:"waterfallSlide",d:e.d0+20,len:2}:{key:"mechGate",d:e.d0+20,len:2};this.tryPlace([s])}else e.type==="rope"&&this.buildRope(e)}buildRope(e){let t=this.D,n=this.rng,i=e.d0+4,s=[],o=[0,1,2];for(let c=0;c<t.ropeRows;c++){let h=i+6+c*7,u=[0,1,2].map(d=>({lane:d,broken:!1,moving:!1,phase:n()*6.28,amp:.08+n()*.1}));if(c>0&&c<t.ropeRows-1){if(n()<t.brokenRopes){let d=t.complexity>=3&&n()<.35?2:1;for(let f=0;f<10;f++){let g=[0,1,2].sort(()=>n()-.5).slice(0,d),_=[0,1,2].filter(m=>!g.includes(m));if(o.every(m=>_.some(p=>Math.abs(p-m)<=1))){g.forEach(m=>u[m].broken=!0);break}}}if(n()<t.movingAnchors){let d=u.filter(f=>!f.broken&&f.lane!==1);if(d.length){let f=d[0];f.moving=!0}}n()<.4&&u.forEach(d=>d.amp=.35+n()*.15)}o=u.filter(d=>!d.broken).map(d=>d.lane),s.push({d:h,ropes:u})}let a=s[s.length-1].d+8;this.rope={d0:e.d0,pitStart:i,rows:s,platD:a,d1:e.d1,promptD:i-18};let l={key:"ropeSection",d:i,len:a-i};l.fp={marks:[],holes:[0,1,2].map(c=>({lane:c,x0:(c-1)*2.6-1.3,x1:(c-1)*2.6+1.3,d0:i,d1:a,kind:"abyss"})),tileGaps:[0,1,2].map(c=>({lane:c,d0:i,d1:a})),colliders:[]},this.specs.push(l)}gapLen(e){let t=this.D.gapLens.filter(n=>n<=this.airDist(e)-2.6);return t.length?t[Math.floor(this.rng()*t.length)]:2}lane(){return Math.floor(this.rng()*3)}lanes2(){let e=Math.floor(this.rng()*2);return[e,e+1]}atom(e,t,n){let i=this.rng,s=this.D,o=s.timedCycleMul,a=this.lane();switch(n){case"floorGap":{t=dn(t);let l=this.gapLen(t);return{key:n,d:t,len:l,lanes:i()<.3?this.lanes2():void 0}}case"multiGap":{t=dn(t);let l=s.complexity>=2&&i()<.5?3:2,c=[],h=0,u=dn(this.airDist(t)+2+s.reaction*2);for(let d=0;d<l;d++){let f=Math.min(4,this.gapLen(t));c.push([h,f]),h+=f+u}return{key:n,d:t,gaps:c,len:h-u}}case"fallingStones":case"fireRocks":return{key:n,d:t,lane:a,len:2};case"fallenPillar":return{key:n,d:t,lanes:i()<.5?[0,1,2]:this.lanes2(),len:1};case"lowArch":case"swingStone":case"waterfallSlide":case"burningArch":case"rotPlatform":return{key:n,d:t,len:2};case"collapseBridge":case"waterBridge":case"heatedBridge":case"movingBridge":{t=dn(t);let l=dn(10+i()*6);return{key:n,d:t,len:l,bridge:i()<.6||s.complexity===1?this.lanes2():[a]}}case"boulder":return{key:n,d:t,lane:a,len:30};case"narrowCorridor":return{key:n,d:t,open:a,len:dn(10+i()*6)};case"crumbleWall":return{key:n,d:t,lanes:i()<.5?[a]:this.lanes2(),len:1};case"waterWheel":case"fireWheel":case"stoneWheel":return{key:n,d:t,lane:a,len:2.6};case"floatingLog":return{key:n,d:t,lanes:i()<.45?this.lanes2():[a],len:1.1};case"riverRock":return{key:n,d:t,lanes:i()<.35?this.lanes2():[a],len:1.6};case"brokenWood":return{key:n,d:t,lane:a,len:1.8};case"waterPillar":case"geyser":case"fireJet":return{key:n,d:t,lane:a,len:1,cycleMul:o,phase:i()*3};case"multiJets":return{key:n,d:t,lanes:this.lanes2(),stagger:6,len:7,cycleMul:o,phase:i()*3};case"lavaGap":return t=dn(t),{key:n,d:t,len:this.gapLen(t),lanes:i()<.3?this.lanes2():void 0};case"lavaWave":return{key:n,d:t,len:1.4};case"narrowLava":{t=dn(t);let l=a,c=l===0||l===2?1:i()<.5?0:2;return{key:n,d:t,a:l,b:c,len1:12,overlap:6,len2:10,len:22}}case"fallPlatform":return t=dn(t),{key:n,d:t,len:Math.min(4,this.gapLen(t)),lanes:i()<.4?this.lanes2():void 0};case"ropeCross":return{key:n,d:t,low:i()<.5,len:.5};case"mechGate":return{key:n,d:t,len:1.2,open:i()<.5?a:void 0};case"movingWall":return{key:n,d:t,a:Math.floor(i()*2),len:1.2};case"vanishFloor":return t=dn(t),{key:n,d:t,len:this.gapLen(t),lanes:i()<.5?this.lanes2():void 0};case"illusionWall":{let l=i()<.5?[a]:this.lanes2(),c=[0,1,2].filter(h=>!l.includes(h)).slice(0,i()<.6?1:2);return{key:n,d:t,real:l,fake:c,clue:this.clue(),len:1}}case"crystalBarrier":return{key:n,d:t,open:a,len:.6};case"falsePath":{t=dn(t);let l=a;return{key:n,d:t,fake:[0,1,2].filter(c=>c!==l),len:12,clue:this.clue()}}case"energyBeam":return{key:n,d:t,low:i()<.5,len:.5};case"invisBridge":return t=dn(t),{key:n,d:t,bridge:a,len:dn(10+i()*4)};case"illusionGates":{let l=[],c=s.complexity===3?10:13;for(let h=0;h<3;h++){let u=i()<.5?[this.lane()]:this.lanes2();l.push({d:t+h*c,real:u,fake:[0,1,2].filter(d=>!u.includes(d))})}return{key:n,d:t,gates:l,clue:this.clue(),len:c*2+1}}}return null}clue(){return{easy:1.6,medium:1.1,hard:.8}[this.diffKey]??.85}buildPattern(e,t,n,i){let o=[["floorGap","fallingStones","fallenPillar","lowArch","collapseBridge","swingStone","boulder","narrowCorridor","crumbleWall","multiGap"],["waterfallSlide","waterWheel","waterPillar","waterBridge","geyser","floatingLog","riverRock","brokenWood","floatingLog","riverRock"],["lavaGap","fireJet","burningArch","fireRocks","lavaWave","heatedBridge","fireWheel","narrowLava","multiJets"],["fallPlatform","ropeCross","ropeCross","fallPlatform"],["stoneWheel","movingBridge","rotPlatform","mechGate","movingWall"],["vanishFloor","illusionWall","crystalBarrier","falsePath","energyBeam","invisBridge","illusionGates"]][e],a=[],l=t;for(let h=0;h<n;h++){let u,d=0;do u=o[Math.floor(this.rng()*o.length)],d++;while(d<10&&(i.includes(u)&&o.length>3||a.some(_=>_.key===u)));let f=this.atom(e,l,u);if(!f)return null;a.push(f);let g=this.speedAt(l);l=f.d+(f.len||2)+Math.max(9,this.D.reaction*g*.6)+this.rng()*4}let c=a[a.length-1];return{specs:a,end:c.d+(c.len||2)}}buildTiles(){for(let e of this.specs)for(let t of e.fp.tileGaps)for(let n=Math.floor(t.d0/2);n<Math.ceil(t.d1/2);n++)n*2>=t.d0-.01&&n*2+2<=t.d1+.01&&(this.tiles[t.lane][n]=1)}tileMissing(e,t){return t>=0&&t<1700&&this.tiles[e][t]===1}placePowers(){let e=this.D,t=this.rng,n=["shield","speed","slow","jump","dash","shield","slow"],i=Math.floor(t()*3);for(let s=45;s<2920;s+=e.powerEvery*(.8+t()*.4))for(let o=s;o<s+60;o+=2){if(this.zones.some(g=>o>g.d0-10&&o<g.d1+10)||this.rope&&o>this.rope.d0-30&&o<this.rope.d1+5)continue;let a=Math.round(o/Wt),l=[0,1,2].filter(g=>{if(!this.reach[g][a])return!1;for(let _=-8;_<=8;_++)if(this.cats[g][a+_]!==Nn)return!1;return!0});if(!l.length)continue;let c=l[Math.floor(t()*l.length)],h=Wn(o),u=this.specs.filter(g=>g.d>o&&g.d<o+160),d=this.zones.some(g=>g.type==="dive"&&g.d0>o&&g.d0<o+160)||this.rope&&this.rope.d0>o&&this.rope.d0<o+180,f;h===5&&u.some(g=>g.key==="crystalBarrier"||g.key==="energyBeam")&&t()<.7?f="phase":u.some(g=>g.key==="crumbleWall")&&t()<.5?f="jump":f=n[i++%n.length],d&&(f==="speed"||f==="dash")&&(f=t()<.5?"shield":"slow"),this.powers.push({d:o,lane:c,type:f,taken:!1});break}}verify(){let e=Math.floor(2990/Wt),t=Math.floor(this.rope.pitStart/Wt),n=Math.ceil(this.rope.platD/Wt);for(let i=10;i<e;i+=40)if(!(i>t-5&&i<n+5)&&!this.anyReachIn(i,i+40))return!1;return!0}specsNear(e,t=60,n=40){let i=[];for(let s of this.specs){if(s.d>e+n)break;s.d+(s.len||2)+40>=e-t&&i.push(s)}return i}resetDynamic(){for(let e of this.specs)Vi[e.key]&&e.key!=="ropeSection"&&(e.fp=Vi[e.key].fp(e));for(let e of this.powers)e.taken=!1}};var Qa=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Sh(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);o=ki.resolveURL(c,this.path)}else o=ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new eo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Nf){try{o[tt.KHR_BINARY_GLTF]=new Ah(e)}catch(u){i&&i(u);return}s=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new uh;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Rh(s,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Ch;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Ph;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function qy(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hh=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new de(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ft);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new dr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new us(h),c.distance=u;break;case"spot":c=new Pa(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Xi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},uh=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return st}extendParams(e,t,n){let i=[];e.color=new de(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ft),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,at))}return Promise.all(i)}},dh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},fh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(a,a)}return Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ft)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,at)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(a[0],a[1],a[2],Ft),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(a[0],a[1],a[2],Ft),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,at)),Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Mh=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},wh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bh=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Th=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Sh=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let _=new Ue,m=new A,p=new Vt,y=new A(1,1,1),x=new Ii(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),x.setMatrixAt(v,_.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let C=l[v];x.instanceColor=new cs(C.array,C.itemSize,C.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);wt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Nf="glTF",ao=12,Pf={JSON:1313821514,BIN:5130562},Ah=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Nf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ao,s=new DataView(e,ao),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Pf.JSON){let c=new Uint8Array(e,ao+o,a);this.content=n.decode(c)}else if(l===Pf.BIN){let c=ao+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ih[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ih[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Er[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(f)},a,c,Ft,d)})})}},Ch=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Ph=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},el=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+u;for(let v=0;v!==a;v++){let C=o[_+v+a],S=o[_+v+l]*h,R=o[g+v+a],N=o[g+v]*h;s[v]=y*C+x*S+m*R+p*N}return s}},Yy=new Vt,Lh=class extends el{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Yy.fromArray(s).normalize().toArray(s),s}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lf={9728:Nt,9729:nn,9984:Zo,9985:Wc,9986:Ur,9987:Pi},If={33071:xn,33648:Vr,10497:ci},ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ih={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$y={CUBICSPLINE:void 0,LINEAR:as,STEP:er},lh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new bt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rn})),r.DefaultMaterial}function vs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Xi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Jy(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jy(r){let e,t=r.extensions&&r.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ch(t.attributes):e=r.indices+":"+ch(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+ch(r.targets[n]);return e}function ch(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Dh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qy(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var ev=new Ue,Nh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,s=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,s=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&s<98?this.textureLoader=new Ra(this.options.manager):this.textureLoader=new La(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return vs(s,a,i),Xi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(ki.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ah[i.type],a=Er[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Et(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=ah[i.type],c=Er[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(_=new c(a,p*f,i.count*f/h),x=new or(_,f/h),t.cache.add(y,x)),m=new ls(x,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),m=new Et(_,l,g);if(i.sparse!==void 0){let p=ah.SCALAR,y=Er[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,C=new y(o[1],x,i.sparse.count*p),S=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Et(m.array.slice(),m.itemSize,m.normalized));for(let R=0,N=C.length;R<N;R++){let M=C[R];if(m.setX(M,S[R*l]),l>=2&&m.setY(M,S[R*l+1]),l>=3&&m.setZ(M,S[R*l+2]),l>=4&&m.setW(M,S[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Lf[d.magFilter]||nn,h.minFilter=Lf[d.minFilter]||Pi,h.wrapS=If[d.wrapS]||ci,h.wrapT=If[d.wrapT]||ci,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Xt(_);m.needsUpdate=!0,d(m)}),t.load(ki.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||Qy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new fi,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zr,hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=i[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ft),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,at)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=ft);let h=s.alphaMode||lh.OPAQUE;if(h===lh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===lh.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==st&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new H(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==st&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==st){let u=s.emissiveFactor;a.emissive=new de().setRGB(u[0],u[1],u[2],Ft)}return s.emissiveTexture!==void 0&&o!==st&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,at)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Xi(u,s),t.associations.set(u,{materials:e}),s.extensions&&vs(i,u,s),u})}createUniqueName(e){let t=ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Df(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=jy(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Df(new pt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Zy(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,y=c[f];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new pa(_,y):new q(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Un.TRIANGLE_STRIP?p.geometry=nh(p.geometry,Ua):m.mode===Un.TRIANGLE_FAN&&(p.geometry=nh(p.geometry,no));else if(m.mode===Un.LINES)p=new ga(_,y);else if(m.mode===Un.LINE_STRIP)p=new ar(_,y);else if(m.mode===Un.LINE_LOOP)p=new xa(_,y);else if(m.mode===Un.POINTS)p=new Di(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Xi(p,s),m.extensions&&vs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&vs(i,u[0],s),u[0];let d=new oe;s.extensions&&vs(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(qd.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new rr(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Xi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ue;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ma(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let v=d[y],C=f[y],S=g[y],R=_[y],N=m[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=n._createAnimationTracks(v,C,S,R,N);if(M)for(let w=0;w<M.length;w++)p.push(M[w])}return new hr(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ev)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new $r:c.length>1?h=new oe:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Xi(h,s),s.extensions&&vs(n,h,s),s.matrix!==void 0){let u=new Ue;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new oe;n.name&&(s.name=i.createUniqueName(n.name)),Xi(s,n),n.extensions&&vs(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof hn||d instanceof Xt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,l=[];Wi[s.path]===Wi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Wi[s.path]){case Wi.weights:c=pi;break;case Wi.rotation:c=Kn;break;case Wi.position:case Wi.scale:c=mi;break;default:switch(n.itemSize){case 1:c=pi;break;case 2:case 3:default:c=mi;break}break}let h=i.interpolation!==void 0?$y[i.interpolation]:as,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Wi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dh(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Kn?Lh:el;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function tv(r,e,t){let n=e.attributes,i=new sn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let h=Dh(Er[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new A,l=new A;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Dh(Er[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new _n;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Df(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=Ih[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ot.workingColorSpace!==Ft&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Xi(r,e),tv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ky(r,e.targets,t):r})}var Uf=["idle","walk","run","sprint","jump","land","slide","dive","ropeGrab","ropeSwing","ropeTransfer","fall","hit","victory","look"],nv={idle:["idle","breath","stand"],walk:["walk"],run:["run","jog"],sprint:["sprint","fastrun","fast_run","run_fast"],jump:["jump"],land:["land"],slide:["slide"],dive:["dive","swim"],ropeGrab:["ropegrab","rope_grab","grab"],ropeSwing:["ropeswing","rope_swing","hang","swing"],ropeTransfer:["ropetransfer","rope_transfer","transfer","leap"],fall:["fall"],hit:["hit","collision","stumble","react"],victory:["victory","celebrate","cheer","win"],look:["look","idle"]};function On(r,e,t=.8,n={}){return new bt({color:r,map:e?.map||null,normalMap:e?.normalMap||null,roughness:t,metalness:0,...n})}function _i(r,e,t,n=10){let i=[];for(let a=0;a<=10;a++){let l=a/10,c=r+(e-r)*l;l<.12&&(c*=Math.sqrt(1-Math.pow((.12-l)/.12,2))*.6+.4),l>.88&&(c*=Math.sqrt(1-Math.pow((l-.88)/.12,2))*.6+.4),c*=1+.08*Math.sin(l*Math.PI),i.push(new H(Math.max(.005,c),-l*t))}return i[0].x=.005,i[10].x=.005,new rn(i.reverse(),n)}function Yt(r,e,t,n=16,i=12){let s=new Oi(1,n,i);return s.scale(r,e,t),s}var Uh=class{constructor(e,t,n){this.look=e,this.root=new oe,this.J={};let i=e.height,s=i/1.75,o=e.build==="female";this.s=s;let a=On(e.skin,t.skin,.55,{roughness:.55}),l=On(e.hair,t.hair,.5),c=On(e.top,t.fabric,.85),h=On(e.topDetail,t.fabric,.7),u=On(e.bottom,t.fabric,.9),d=On(e.shoes,null,.6),f=On(e.accessory,t.fabric,.7),g=new bt({color:16052200,roughness:.3}),_=new bt({color:2759184,roughness:.2}),m=On(new de(e.skin).multiplyScalar(.78).getHex(),null,.5),p=this.J,y=(D,B,J,L,O)=>{let k=new oe;return k.position.set(J*s,L*s,O*s),D.add(k),p[B]=k,k},x=(D,B,J,L=0,O=0,k=0)=>{let K=new q(B,J);return K.position.set(L*s,O*s,k*s),K.scale.setScalar(s),K.castShadow=!0,D.add(K),K},v=y(this.root,"hips",0,.98,0);x(v,Yt(o?.17:.16,.12,.11),u,0,-.02,0);let C=y(v,"spine",0,.08,0),S=o?[[.15,-.1],[.14,.05],[.12,.15],[.15,.27],[.16,.36],[.13,.44],[.07,.5]]:[[.15,-.1],[.15,.05],[.15,.18],[.18,.3],[.19,.38],[.15,.46],[.07,.51]],R=new rn(S.map(D=>new H(D[0],D[1])),14);if(R.scale(1,1,.68),x(C,R,c,0,0,0),o){let D=new rn([new H(.15,0),new H(.2,-.22),new H(.24,-.4)],16,0,Math.PI*2);D.scale(1,1,.75);let B=x(v,D,c,0,0,0);B.material=c.clone(),B.material.side=ft,x(v,new At(.24,.012,4,24).rotateX(Math.PI/2).scale(1,1,.75),h,0,-.4,0),x(C,new At(.075,.012,4,16).rotateX(Math.PI/2),h,0,.49,0)}else x(C,new Je(.03,.42,.01),h,0,.22,.105),x(v,new At(.155,.02,4,20).rotateX(Math.PI/2).scale(1,1,.7),d,0,.05,0),x(C,new At(.08,.018,4,16).rotateX(Math.PI/2.4),h,0,.49,.01);let N=y(C,"chest",0,.3,0),M=y(N,"neck",0,.2,0);x(M,_i(.055,.06,.12),a,0,.1,0);let w=y(M,"head",0,.12,.01);x(w,Yt(.092,.115,.105,20,16),a,0,.1,0),x(w,Yt(.07,.05,.07),a,0,.03,.025),x(w,new on(.016,.045,8).rotateX(Math.PI/2.3),a,0,.08,.105);for(let D of[-1,1])x(w,Yt(.016,.011,.01),g,D*.035,.115,.088),x(w,Yt(.008,.008,.005),_,D*.035,.115,.097),x(w,new Je(.035,.007,.01),l,D*.036,.137,.094).rotation.z=D*-.1,x(w,Yt(.014,.026,.012),a,D*.093,.1,0);if(x(w,Yt(.022,.007,.008),m,0,.045,.092),e.hairStyle==="short"){let D=Yt(.1,.1,.112,18,12);x(w,D,l,0,.135,-.008),x(w,Yt(.085,.04,.09),l,0,.21,.01),x(w,Yt(.06,.03,.04),l,.02,.19,.075).rotation.z=.3}else{x(w,Yt(.1,.105,.112,18,12),l,0,.13,-.012),x(w,Yt(.06,.05,.05),l,0,.12,-.1);let D=y(w,"braid0",0,.1,-.11);for(let B=0;B<6;B++)x(D,Yt(.032-B*.003,.04,.032-B*.003),l,0,-.035,0),D=y(D,`braid${B+1}`,0,-.06,0);x(D,Yt(.018,.02,.018),h,0,0,0)}for(let[D,B]of[[-1,"L"],[1,"R"]]){let J=y(N,`shoulder${B}`,D*(o?.165:.19),.15,0);x(J,Yt(.06,.055,.055),c,0,0,0);let L=y(J,`upperArm${B}`,0,0,0);x(L,_i(.052,.045,.29),c,0,0,0);let O=y(L,`foreArm${B}`,0,-.29,0);x(O,_i(.043,.032,.25),o?a:c,0,0,0),o?x(O,new At(.035,.008,4,12).rotateX(Math.PI/2),t?On(14196800,null,.3,{metalness:.9}):h,0,-.22,0):x(O,_i(.038,.031,.12),a,0,-.13,0);let k=y(O,`hand${B}`,0,-.25,0);x(k,Yt(.035,.048,.018),a,0,-.04,0);for(let Y=0;Y<4;Y++){let X=(Y-1.5)*.016,Q=y(k,`finger${B}${Y}`,X,-.08,0);x(Q,_i(.009,.007,.06-Math.abs(Y-1.5)*.008,5),a,0,0,0)}let K=y(k,`thumb${B}`,-D*.03,-.035,.012);K.rotation.z=D*.6,x(K,_i(.01,.008,.045,5),a,0,0,0)}for(let[D,B]of[[-1,"L"],[1,"R"]]){let J=y(v,`thigh${B}`,D*.09,-.04,0);x(J,_i(o?.078:.082,.058,.44),u,0,0,0);let L=y(J,`shin${B}`,0,-.44,0);x(L,_i(.056,.042,.42),u,0,0,0),x(L,_i(.05,.047,.14),d,0,-.3,0);let O=y(L,`foot${B}`,0,-.42,0),k=Yt(.048,.04,.12);k.translate(0,-.02,.05),x(O,k,d,0,0,0),x(O,new Je(.095,.018,.24).translate(0,-.055,.05),On(1708556,null,.9),0,0,0)}if(e.accessoryType==="satchel"){x(N,new At(.2,.012,4,24).scale(.9,1.3,.7).rotateZ(.6),f,0,-.08,0);let D=x(v,new Je(.22,.17,.07),f,.17,.02,.05);D.rotation.y=-.4,x(v,new Je(.23,.07,.08),On(new de(e.accessory).multiplyScalar(.7).getHex(),null,.7),.17,.09,.05).rotation.y=-.4}else if(e.accessoryType==="scarf"){x(N,new At(.11,.03,6,18).rotateX(Math.PI/2.2),f,0,.15,0);let D=y(N,"scarfTail",.08,.12,-.08);x(D,new Je(.08,.36,.01).translate(0,-.18,0),On(e.accessory,t.fabric,.7,{side:ft}))}this.root.traverse(D=>{D.isMesh&&(D.castShadow=n.shadows,D.receiveShadow=!1)}),this.pose={},this.state="idle",this.t=0}setState(e){this.state=e}update(e,t){this.t+=e*(t.animSpeed||1);let n=tl[this.state]?tl[this.state](this.t,t):tl.idle(this.t,t),i=1-Math.exp(-e*(t.blend||14));for(let l in n){let c=this.J[l];if(!c)continue;let h=n[l];c.rotation.x+=(h[0]-c.rotation.x)*i,c.rotation.y+=((h[1]||0)-c.rotation.y)*i,c.rotation.z+=((h[2]||0)-c.rotation.z)*i}for(let l in this.J)if(!(l in n)&&!l.startsWith("finger")&&!l.startsWith("thumb")&&l!=="scarfTail"){let c=this.J[l];c.rotation.x*=1-i,c.rotation.y*=1-i,c.rotation.z*=1-i}let s=n._hipY??0,o=n._hipZ??0;this.J.hips.position.y+=(.98*this.s+s-this.J.hips.position.y)*i,this.J.hips.position.z+=(o-this.J.hips.position.z)*i;for(let l=0;l<7;l++){let c=this.J[`braid${l}`];c&&(c.rotation.x=.25+Math.sin(this.t*9-l*.6)*.08*(t.speed01??.5)+(t.speed01??0)*.35)}this.J.scarfTail&&(this.J.scarfTail.rotation.x=.5+(t.speed01??0)*.9+Math.sin(this.t*14)*.15);let a=n._grip??.4;for(let l of["L","R"])for(let c=0;c<4;c++){let h=this.J[`finger${l}${c}`];h&&(h.rotation.x=a*1.2)}}},nt=Math.sin,lo=Math.cos,tl={idle:r=>({spine:[.02+nt(r*1.6)*.015,0,0],neck:[0,nt(r*.5)*.15,0],upperArmL:[.05,0,.1],upperArmR:[.05,0,-.1],foreArmL:[-.15,0,0],foreArmR:[-.15,0,0],thighL:[0,0,.03],thighR:[0,0,-.03],_hipY:nt(r*1.6)*.005}),look:r=>({spine:[-.08,nt(r*.8)*.3,0],neck:[-.35,nt(r*.7+1)*.5,0],head:[-.1,0,0],upperArmL:[.1,0,.15],upperArmR:[-.6,0,-.35],foreArmR:[-1.4,0,0],foreArmL:[-.2,0,0]}),walk:r=>{let e=r*6.5;return{spine:[.04,nt(e)*.06,0],neck:[0,-nt(e)*.06+nt(r*.6)*.3,0],upperArmL:[-nt(e)*.4,0,.08],upperArmR:[nt(e)*.4,0,-.08],foreArmL:[-.35,0,0],foreArmR:[-.35,0,0],thighL:[nt(e)*.45,0,0],thighR:[-nt(e)*.45,0,0],shinL:[Math.max(0,-lo(e))*.7+.05,0,0],shinR:[Math.max(0,lo(e))*.7+.05,0,0],footL:[-.1,0,0],footR:[-.1,0,0],_hipY:-Math.abs(nt(e))*.025}},run:(r,e)=>{let t=r*(e.cadence||10.5),n=e.sprint?1.25:1;return{spine:[.22*n,nt(t)*.12,0],chest:[0,-nt(t)*.1,0],neck:[-.18*n,0,0],upperArmL:[-nt(t)*.95*n,0,.12],upperArmR:[nt(t)*.95*n,0,-.12],foreArmL:[-1.35-nt(t)*.25,0,0],foreArmR:[-1.35+nt(t)*.25,0,0],thighL:[nt(t)*.95*n-.15,0,0],thighR:[-nt(t)*.95*n-.15,0,0],shinL:[Math.max(0,-lo(t))*1.6*n+.25,0,0],shinR:[Math.max(0,lo(t))*1.6*n+.25,0,0],footL:[-.3+nt(t)*.25,0,0],footR:[-.3-nt(t)*.25,0,0],_hipY:-.03+Math.abs(lo(t))*.06}},jump:(r,e)=>{let t=e.vy01??0;return{spine:[.15-t*.15,0,0],neck:[-.15,0,0],upperArmL:[-2.4*Math.max(.3,t),0,.3],upperArmR:[-2.4*Math.max(.3,t),0,-.3],foreArmL:[-.5,0,0],foreArmR:[-.5,0,0],thighL:[-1.1,0,0],thighR:[-.2,0,0],shinL:[1.5,0,0],shinR:[.6,0,0],footL:[.3,0,0],footR:[.2,0,0],_hipY:.05}},land:()=>({spine:[.55,0,0],neck:[-.4,0,0],upperArmL:[-.6,0,.5],upperArmR:[-.6,0,-.5],foreArmL:[-.8,0,0],foreArmR:[-.8,0,0],thighL:[-1,0,.05],thighR:[-1,0,-.05],shinL:[1.5,0,0],shinR:[1.5,0,0],footL:[-.4,0,0],footR:[-.4,0,0],_hipY:-.28}),slide:()=>({spine:[-.9,0,0],neck:[.55,0,0],upperArmL:[-.4,0,.9],upperArmR:[-.2,0,-.9],foreArmL:[-.4,0,0],foreArmR:[-.3,0,0],thighL:[-1.45,0,.05],thighR:[-.6,0,-.05],shinL:[.25,0,0],shinR:[1.9,0,0],footL:[.5,0,0],footR:[.2,0,0],_hipY:-.72}),dive:r=>{let e=r*7;return{hips:[1.35,0,0],spine:[.1,nt(e)*.15,0],neck:[-.9,0,0],upperArmL:[-2.9+nt(e)*.6,0,.3],upperArmR:[-2.9-nt(e)*.6,0,-.3],foreArmL:[-.2,0,0],foreArmR:[-.2,0,0],thighL:[nt(e*1.4)*.35,0,0],thighR:[-nt(e*1.4)*.35,0,0],shinL:[.3,0,0],shinR:[.3,0,0],footL:[.8,0,0],footR:[.8,0,0],_hipY:-.55}},ropeGrab:()=>({spine:[-.15,0,0],neck:[-.2,0,0],upperArmL:[-3,0,.12],upperArmR:[-3,0,-.12],foreArmL:[-.35,0,0],foreArmR:[-.35,0,0],thighL:[-.9,0,.1],thighR:[-.5,0,-.1],shinL:[1.2,0,0],shinR:[.9,0,0],_grip:1.3}),ropeSwing:(r,e)=>{let t=e.swing??0;return{spine:[-.1-t*.25,0,0],neck:[-.15+t*.1,0,0],upperArmL:[-3.05,0,.1],upperArmR:[-3.05,0,-.1],foreArmL:[-.15,0,0],foreArmR:[-.15,0,0],thighL:[-.5-t*.6,0,.12],thighR:[-.4-t*.6,0,-.12],shinL:[.6+t*.3,0,0],shinR:[.5+t*.3,0,0],footL:[.3,0,0],footR:[.3,0,0],_grip:1.4}},ropeTransfer:()=>({spine:[-.25,0,0],neck:[-.3,0,0],upperArmL:[-2.6,0,.35],upperArmR:[-2.6,0,-.35],foreArmL:[-.2,0,0],foreArmR:[-.2,0,0],thighL:[-1.3,0,0],thighR:[-.3,0,0],shinL:[1.4,0,0],shinR:[.4,0,0],_grip:.2}),fall:r=>({spine:[-.4,0,nt(r*5)*.2],neck:[-.5,0,0],upperArmL:[-2.2+nt(r*9)*.6,0,.9],upperArmR:[-2.2-nt(r*9)*.6,0,-.9],foreArmL:[-.5,0,0],foreArmR:[-.5,0,0],thighL:[-.6+nt(r*8)*.5,0,.2],thighR:[-.6-nt(r*8)*.5,0,-.2],shinL:[.9,0,0],shinR:[.9,0,0]}),hit:(r,e)=>({...tl.run(r,e),spine:[-.35,.3,.15],neck:[.3,-.3,0],upperArmL:[-1.5,0,.9],upperArmR:[-.8,0,-1.1]}),victory:r=>({spine:[-.12,0,0],neck:[-.3,0,0],upperArmL:[-2.9+nt(r*4)*.15,0,.35],upperArmR:[-2.9-nt(r*4)*.15,0,-.35],foreArmL:[-.3,0,0],foreArmR:[-.3,0,0],thighL:[0,0,.06],thighR:[0,0,-.06],_hipY:Math.max(0,nt(r*4))*.12})},Oh=class{constructor(e,t){this.root=new oe;let n=e.scene,i=new sn().setFromObject(n),s=i.max.y-i.min.y||1,o=t.height/s;n.scale.multiplyScalar(o);let a=new sn().setFromObject(n);n.position.y-=a.min.y,n.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.frustumCulled=!1)}),this.root.add(n),this.mixer=new Da(n),this.actions={};let l=e.animations||[],c=u=>l.find(d=>u.some(f=>d.name.toLowerCase().replace(/[^a-z_]/g,"").includes(f.replace(/[^a-z_]/g,""))));for(let u of Uf){let d=c(nv[u]);d&&(this.actions[u]=this.mixer.clipAction(d))}let h={sprint:"run",walk:"run",land:"run",dive:"slide",ropeGrab:"ropeSwing",ropeTransfer:"jump",fall:"jump",hit:"run",victory:"idle",look:"idle",ropeSwing:"jump",jump:"run",slide:"run",run:"idle"};for(let u of Uf){let d=u,f=0;for(;!this.actions[d]&&h[d]&&f++<5;)d=h[d];this.alias=this.alias||{},this.alias[u]=this.actions[d]?d:null}this.hasClips=l.length>0,this.current=null,this.state=null,this.clipCount=Object.keys(this.actions).length}setState(e){if(e===this.state)return;this.state=e;let t=this.actions[this.alias[e]];if(!t)return;let n=["jump","land","ropeGrab","ropeTransfer","hit"].includes(e)&&this.actions[e];t.reset(),t.setLoop(n?qc:Yc),t.clampWhenFinished=!!n,t.timeScale=e==="sprint"&&!this.actions.sprint?1.35:1,t.play(),this.current&&this.current!==t&&this.current.crossFadeTo(t,.15,!1),this.current=t}update(e,t){this.mixer.update(e*(t.animSpeed||1))}},co=class{constructor(e,t,n){this.key=e,this.look=Mf[e],this.name=this.look.name,this.M=t,this.quality=n,this.group=new oe,this.model=new Uh(this.look,t,n),this.group.add(this.model.root),this.source="built-in";let i=new q(new Ui(.35,16),t.shadowBlob);i.rotation.x=-Math.PI/2,i.position.y=.02,this.blob=i,i.visible=!n.shadows,this.state="idle"}async tryLoadGLB(e){try{let t=await new Qa().loadAsync(e),n=new Oh(t,this.look);return this.group.remove(this.model.root),this.model=n,this.group.add(n.root),this.source=`GLB (${n.clipCount} clips)`,this.model.setState(this.state),!0}catch{return!1}}setState(e){e!==this.state&&(this.state=e,this.model.setState(e))}update(e,t){this.model.update(e,t)}};var Es=r=>(r-1)*2.6,ho=13,qi=10.5,iv=1.7,Ms=8,Of=.42,nl=class{constructor(e,t,n,i){this.M=t,this.level=n,this.D=i,this.data=n.rope,this.w0=2*Math.PI/i.ropePeriod,this.group=new oe,e.add(this.group);let s=this.data.rows;this.ropes=[];for(let u of s)for(let d of u.ropes)this.ropes.push({row:u,...d,theta:0,omega:0,held:!1,stretch:0,x:Es(d.lane),snapped:!1,fray:0,tail:0});let o=this.ropes.length*2*Ms,a=new lt(.05,.05,1,6,1,!0);this.inst=new Ii(a,t.ropeMat,o),this.inst.frustumCulled=!1,this.inst.castShadow=!1;let l=new de;this.ropes.forEach((u,d)=>{for(let f=0;f<2*Ms;f++)this.inst.setColorAt(d*2*Ms+f,u.broken?l.set(10115648):l.set(16777215))}),this.group.add(this.inst);let c=he("ropeBeam",()=>It([new Je(9.4,.5,.5),we(Vn(),-4.9,-.6,0,Math.PI,0,0,.4),we(Vn(),4.9,-.6,0,Math.PI,0,0,.4)]));for(let u of s){let d=new q(c,t.wood);d.position.set(0,ho+.25,-u.d),this.group.add(d)}for(let u of this.ropes){if(u.moving){let d=new q(he("mrail",()=>new Je(2.4,.15,.3)),t.metal);d.position.set(Es(u.lane)+(u.lane<1?.8:-.8),ho-.1,-u.row.d),this.group.add(d)}if(u.broken){let d=new q(he("tuft",()=>new on(.12,.35,6)),t.ropeFrayed);u.tuftMesh=d,this.group.add(d)}}let h=new q(he("ropePlat",()=>It([new lt(5.2,3.8,1.2,12).translate(0,-.6,0),we(Jt(14,1.2,12),0,-15,0)])),t.byEnv[4].wall);h.position.set(0,0,-(this.data.platD+3.5)),h.receiveShadow=!0,this.group.add(h),this.target=new q(new At(.45,.05,6,24),new st({color:8257456,transparent:!0,opacity:.85,depthWrite:!1})),this.group.add(this.target),this.target.visible=!1,this._m=new Ue,this._q=new Vt,this._v=new A,this._up=new A(0,1,0),this.t=0}ropeAt(e,t){return this.ropes.find(n=>n.row===this.data.rows[e]&&n.lane===t)}anchorX(e,t){return e.moving?Es(e.lane)+(e.lane<1?1:-1)*(Math.sin(t*.9+e.phase)*.5+.5)*1.6:Es(e.lane)}grabPoint(e,t,n=0,i=0){let s=qi+e.stretch-i;return t.set(e.x+n*Of,ho-Math.cos(e.theta)*s,-(e.row.d+Math.sin(e.theta)*s)),t}predictGrab(e,t,n){let i=this.t+t,s=e.held?e.theta:e.amp*Math.sin(this.w0*i+e.phase),o=this.anchorX(e,i);return n.set(o,ho-Math.cos(s)*qi,-(e.row.d+Math.sin(s)*qi)),n}update(e,t,n){this.t+=e*t;let i=this.w0*this.w0,s=0;for(let o of this.ropes){if(o.x=this.anchorX(o,this.t),o.snapped)o.omega+=-i*Math.sin(o.theta)*e,o.theta+=o.omega*e,o.tail=Math.min(qi,o.tail+e*12);else if(o.held){let h=(.62-Math.sqrt(o.theta*o.theta+(o.omega/this.w0)**2))*1.6*Math.sign(o.omega||1);o.omega+=(-i*Math.sin(o.theta)-.15*o.omega+h*this.w0)*e*t,o.theta+=o.omega*e*t,o.stretch+=(.25-o.stretch)*Math.min(1,e*6)}else{let l=o.amp*Math.sin(this.w0*this.t+o.phase);o.omega=(l-o.theta)/Math.max(1e-4,e),o.theta=l,o.stretch*=.9}let a=Math.abs(o.row.d-n)<120;for(let l=0;l<2;l++){let c=(l?1:-1)*Of,h=o.x+c,u=ho,d=-o.row.d,f=qi+o.stretch+iv,g=Math.max(-.5,Math.min(.5,-o.omega*.08)),_=h,m=u,p=d;for(let y=1;y<=Ms;y++){let x=y/Ms,v=o.theta+g*Math.sin(x*Math.PI);o.held&&x*f>qi&&(v=o.theta*.4);let C=x*f;o.snapped&&y>Ms/2&&(C=Math.min(C,qi*.5+(x-.5)*2));let S=h,R=u-Math.cos(v)*C,N=d-Math.sin(v)*C,M=s++;if(!a||o.snapped&&y>Ms/2&&o.tail>1){this._m.makeScale(0,0,0),this.inst.setMatrixAt(M,this._m),_=S,m=R,p=N;continue}this._v.set(S-_,R-m,N-p);let w=this._v.length();this._q.setFromUnitVectors(this._up,this._v.normalize()),this._m.compose(new A((_+S)/2,(m+R)/2,(p+N)/2),this._q,new A(1,w,1)),this.inst.setMatrixAt(M,this._m),_=S,m=R,p=N}}if(o.tuftMesh){let l=this.grabPoint(o,this._v,-1,qi*.45);o.tuftMesh.position.copy(l),o.tuftMesh.visible=!o.snapped}}this.inst.instanceMatrix.needsUpdate=!0}},il=class{constructor(e,t){this.sys=e,this.game=t,this.D=e.D,this.mode="idle",this.row=-1,this.lane=1,this.target=1,this.rope=null,this.p=new A,this.p0=new A,this.p1=new A,this.flyT=0,this.flyDur=.6,this.hold=0,this.fail=null}get active(){return this.mode!=="idle"&&this.mode!=="done"}start(e,t){this.mode="fly",this.row=-1,this.lane=t,this.target=t,this.launch(e,0,t,!0,.75),this.game.audio.play("jump")}launch(e,t,n,i,s=.6){this.p0.copy(e),this.flyT=0,this.flyDur=s,this.nextRow=t,this.nextLane=n,this.good=i;let o=this.sys.data.rows;if(t>=o.length)this.p1.set(Es(n),.02+2.2,-(this.sys.data.platD+1.5)),this.toPlatform=!0;else{this.toPlatform=!1;let a=this.sys.ropeAt(t,n);this.sys.predictGrab(a,s,this.p1),i||this.p1.set(this.p0.x+(this.p1.x-this.p0.x)*.5,this.p1.y-2.5,this.p1.z+2.8),this.targetRope=a}this.mode="fly"}timingPhase(){let e=this.rope;return e?Math.atan2(-e.omega/this.sys.w0,e.theta):0}timingOK(){let e=this.timingPhase(),t=this.D.ropeWindow*Math.PI;return Math.hypot(this.rope.theta,this.rope.omega/this.sys.w0)>.25&&e>=-t&&e<=t*.85}input(e){this.mode==="hang"&&(e==="left"&&(this.target=Math.max(0,Math.max(this.lane-1,this.target-1))),e==="right"&&(this.target=Math.min(2,Math.min(this.lane+1,this.target+1))),(e==="jump"||e==="action")&&this.release())}release(){this.failMsg=null;let e=this.timingOK(),t=this.sys.grabPoint(this.rope,new A,-1);this.rope.held=!1,this.rope.omega*=.6;let n=this.row+1,i=e;if(n<this.sys.data.rows.length){let s=this.sys.ropeAt(n,this.target),o=this.sys.predictGrab(s,.6,new A);Math.abs(o.x-Es(this.target))>1.5&&(i=!1,this.failMsg="reached for a rope that had slid away")}e||(this.failMsg="let go at the wrong moment and missed the rope"),this.launch(t,n,this.target,i),this.game.audio.play("whoosh")}update(e,t){let n=this.game,i=this.sys;if(this.mode==="fly"){this.flyT+=e/this.flyDur;let s=Math.min(1,this.flyT),o=this.toPlatform?2.2:1.2;if(this.p.lerpVectors(this.p0,this.p1,s),this.p.y+=Math.sin(s*Math.PI)*o,this.good&&!this.toPlatform&&this.targetRope&&s>.6){let a=i.grabPoint(this.targetRope,new A,-1);this.p.lerp(a,(s-.6)/.4)}if(n.setRopePose("ropeTransfer",this.p,0,s),s>=1){if(this.toPlatform){this.mode="land",this.landT=0,n.audio.play("land"),n.ropeLanded(this.p1.x,i.data.platD+1.5,this.nextLane);return}if(!this.good){this.fall(this.failMsg||"missed the rope");return}this.row=this.nextRow,this.lane=this.nextLane,this.target=this.lane,this.rope=this.targetRope,this.rope.held=!0,this.rope.omega=Math.max(this.rope.omega,0)+1.1,this.rope.stretch=.6,this.hold=0,this.mode="hang",this.grabT=0,n.audio.play("rope"),this.rope.broken&&(this.snapIn=.45)}}else if(this.mode==="hang"){this.grabT+=e,this.hold+=e;let s=i.grabPoint(this.rope,this.p,-1);if(n.setRopePose(this.grabT<.3?"ropeGrab":"ropeSwing",s,this.rope.theta,this.rope.omega/i.w0),this.snapIn!==void 0&&(this.snapIn-=e,this.snapIn<=0)){this.rope.snapped=!0,this.rope.held=!1,this.snapIn=void 0,n.audio.play("snap"),this.fall("grabbed a frayed rope and it snapped");return}let o=this.D.ropeHoldLimit;if(o>0&&this.hold>o){this.rope.snapped=!0,this.rope.held=!1,n.audio.play("snap"),this.fall("held on too long \u2014 the old rope gave way");return}if(Math.abs(this.rope.omega)<.15&&this.hold-(this._lastCreak||0)>.6&&(this._lastCreak=this.hold,n.audio.play("creak")),this.row+1<i.data.rows.length){let a=i.ropeAt(this.row+1,this.target),l=i.grabPoint(a,new A,0);i.target.position.copy(l),i.target.visible=!0,i.target.material.color.set(a.broken?16732224:8257456),i.target.lookAt(n.camera.position)}else i.target.position.set(Es(this.target),.2,-(i.data.platD+1.5)),i.target.visible=!0,i.target.rotation.set(-Math.PI/2,0,0)}else this.mode==="fall"&&(this.vy-=22*e,this.p.y+=this.vy*e,this.p.z-=1.5*e,n.setRopePose("fall",this.p,0,0),i.target.visible=!1)}fall(e){this.mode="fall",this.vy=0,this.sys.target.visible=!1,this.game.failRun(`Aariv and Lipika ${e}.`,1.6)}reset(){this.mode="idle",this.rope=null,this.sys.target.visible=!1;for(let e of this.sys.ropes)e.held=!1,e.snapped=!1,e.tail=0,e.stretch=0}};var sl=class{constructor(){this.ctx=null,this.vol=.8,this.music=.6,this.beds={},this.curBed=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.vol,this.master.connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.connect(this.master),this.ambBus=t.createGain(),this.ambBus.gain.value=.9,this.ambBus.connect(this.master),this.musBus=t.createGain(),this.musBus.gain.value=this.music*.35,this.musBus.connect(this.master);let n=t.sampleRate*2;this.noise=t.createBuffer(1,n,t.sampleRate);let i=this.noise.getChannelData(0),s=0;for(let o=0;o<n;o++){let a=Math.random()*2-1;s=(s+.02*a)/1.02,i[o]=a*.5+s*3}this.buildBeds(),this.buildMusic()}setVolume(e){this.vol=e,this.master&&(this.master.gain.value=e)}noiseSrc(e=!0){let t=this.ctx.createBufferSource();return t.buffer=this.noise,t.loop=e,t}buildBeds(){let e=this.ctx,t=(s,o)=>{let a=e.createGain();a.gain.value=0,a.connect(this.ambBus),o(a),this.beds[s]=a},n=(s,o,a,l,c,h=0,u=0)=>{let d=this.noiseSrc(),f=e.createBiquadFilter();f.type=o,f.frequency.value=a,f.Q.value=l;let g=e.createGain();if(g.gain.value=c,d.connect(f),f.connect(g),g.connect(s),d.start(),h){let _=e.createOscillator();_.frequency.value=h;let m=e.createGain();m.gain.value=u,_.connect(m),m.connect(f.frequency),_.start()}},i=(s,o,a,l="sine")=>{let c=e.createOscillator();c.type=l,c.frequency.value=o;let h=e.createGain();return h.gain.value=a,c.connect(h),h.connect(s),c.start(),c};t("stone",s=>{n(s,"lowpass",120,.7,.9,.15,60),i(s,41,.15)}),t("water",s=>{n(s,"bandpass",900,.6,.6,.3,300),n(s,"lowpass",300,.5,.7)}),t("fire",s=>{n(s,"lowpass",200,1,.8,.5,80),i(s,55,.12,"sawtooth")}),t("rope",s=>{n(s,"bandpass",400,2,.25,.08,200),i(s,65,.06)}),t("wind",s=>{n(s,"bandpass",600,1.4,.8,.25,450),i(s,49,.08,"triangle")}),t("crystal",s=>{i(s,220,.04),i(s,331,.03),i(s,442.5,.02),n(s,"highpass",5e3,.5,.05,.2,2e3)}),t("intro",s=>{i(s,55,.08),i(s,82.4,.05),n(s,"lowpass",400,.5,.15)}),this.bubbleTimer=0}setBed(e,t=2.5){if(!this.ctx||e===this.curBed)return;let n=this.ctx.currentTime;for(let[i,s]of Object.entries(this.beds))s.gain.cancelScheduledValues(n),s.gain.setTargetAtTime(i===e?1:0,n,t/3);this.curBed=e}buildMusic(){this.musicOn=!1,this.step=0,this.nextNote=0,this.tempo=120,this.scale=[0,1,4,5,7,8,10,12]}startMusic(){this.ctx&&(this.musicOn=!0,this.nextNote=this.ctx.currentTime+.1)}stopMusic(){this.musicOn=!1}tick(e){if(!this.ctx||!this.musicOn)return;let t=this.ctx,n=[110,98,92.5,104,116.5,123.5][e]||110;for(;this.nextNote<t.currentTime+.15;){let i=this.nextNote,s=this.step++,o=60/this.tempo/2;if(s%4===0&&this.drum(i,60,.5),s%8===6&&this.drum(i,90,.25),s%2===0){let a=this.scale[[0,2,4,3,5,4,2,1][s/2%8|0]];this.pluck(i,n*2*Math.pow(2,a/12),.12)}s%16===0&&this.pad(i,n,o*16),this.nextNote+=o}}drum(e,t,n){let i=this.ctx,s=i.createOscillator(),o=i.createGain();s.frequency.setValueAtTime(t*2,e),s.frequency.exponentialRampToValueAtTime(t*.5,e+.2),o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(.001,e+.3),s.connect(o),o.connect(this.musBus),s.start(e),s.stop(e+.32)}pluck(e,t,n){let i=this.ctx,s=i.createOscillator(),o=i.createGain(),a=i.createBiquadFilter();s.type="sawtooth",s.frequency.value=t,a.type="lowpass",a.frequency.setValueAtTime(3e3,e),a.frequency.exponentialRampToValueAtTime(300,e+.3),o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(.001,e+.4),s.connect(a),a.connect(o),o.connect(this.musBus),s.start(e),s.stop(e+.42)}pad(e,t,n){let i=this.ctx;for(let s of[1,1.5,2]){let o=i.createOscillator(),a=i.createGain();o.type="triangle",o.frequency.value=t*s,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.05,e+1),a.gain.linearRampToValueAtTime(0,e+n),o.connect(a),a.connect(this.musBus),o.start(e),o.stop(e+n+.1)}}env(e,t,n,i,s){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(s,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+i)}nz(e,t,n,i,s,o,a,l){let c=this.ctx,h=this.noiseSrc(!1),u=c.createBiquadFilter(),d=c.createGain();u.type=t,u.frequency.setValueAtTime(n,e),l&&u.frequency.exponentialRampToValueAtTime(l,e+s+o),u.Q.value=i,h.connect(u),u.connect(d),d.connect(this.sfxBus),this.env(d,e,s,o,a),h.start(e,Math.random()),h.stop(e+s+o+.05)}tone(e,t,n,i,s,o,a){let l=this.ctx,c=l.createOscillator(),h=l.createGain();c.type=t,c.frequency.setValueAtTime(n,e),a&&c.frequency.exponentialRampToValueAtTime(a,e+i+s),c.connect(h),h.connect(this.sfxBus),this.env(h,e,i,s,o),c.start(e),c.stop(e+i+s+.05)}play(e,t={}){if(!this.ctx)return;let n=this.ctx.currentTime;switch(e){case"step":this.nz(n,"bandpass",t.water?1400:t.wood?700:300+Math.random()*100,1.2,.005,.07,t.water?.25:.35),t.water&&this.nz(n,"highpass",3e3,.5,.01,.12,.08);break;case"jump":this.nz(n,"bandpass",600,.8,.02,.2,.25,1600);break;case"land":this.nz(n,"lowpass",400,.7,.005,.18,.7),this.tone(n,"sine",90,.005,.15,.4,50);break;case"slide":this.nz(n,"bandpass",1200,.5,.03,.45,.22,400);break;case"hit":this.tone(n,"sine",110,.005,.25,.8,40),this.nz(n,"lowpass",1200,.5,.005,.25,.7,200);break;case"stone":this.tone(n,"sine",60,.01,.5,.7,30),this.nz(n,"lowpass",600,.6,.01,.5,.6,100);break;case"crack":this.nz(n,"highpass",2e3,.6,.002,.08,.5),this.nz(n+.07,"bandpass",900,2,.002,.2,.35);break;case"rumble":this.nz(n,"lowpass",90,.6,.4,2.2,1,50);break;case"pillar":this.nz(n,"lowpass",300,.7,.05,1.6,.9,60),this.tone(n,"sine",45,.05,1.4,.8,25);break;case"splash":this.nz(n,"bandpass",1500,.4,.01,.5,.45,500);break;case"dive":this.nz(n,"lowpass",800,.4,.01,.6,.6,150),this.tone(n,"sine",300,.01,.3,.2,120);break;case"bubble":this.tone(n,"sine",400+Math.random()*500,.005,.08,.08,900);break;case"fire":this.nz(n,"bandpass",500,.5,.05,.6,.4,1500);break;case"rope":this.tone(n,"triangle",180,.01,.25,.25,140),this.nz(n,"bandpass",900,3,.01,.2,.2);break;case"creak":{let i=140+Math.random()*40;this.tone(n,"sawtooth",i,.05,.35,.05,i*1.3);break}case"snap":this.nz(n,"highpass",1500,1,.001,.12,.8),this.tone(n,"square",220,.001,.1,.2,60);break;case"whoosh":this.nz(n,"bandpass",500,1,.08,.35,.3,2e3);break;case"gust":this.nz(n,"bandpass",400,1.2,.3,1,.5,1200);break;case"gear":this.tone(n,"square",70,.01,.08,.1,60);break;case"magic":[0,4,7].forEach((i,s)=>this.tone(n+s*.05,"sine",660*Math.pow(2,i/12),.01,.6,.12));break;case"pickup":[0,4,7,12,16].forEach((i,s)=>this.tone(n+s*.06,"triangle",523*Math.pow(2,i/12),.01,.3,.2));break;case"activate":this.tone(n,"sawtooth",200,.05,.6,.15,1200),this.nz(n,"bandpass",1e3,2,.05,.6,.2,4e3);break;case"shieldBreak":this.tone(n,"triangle",1200,.005,.5,.3,200),this.nz(n,"highpass",3e3,.5,.005,.4,.3);break;case"warn":this.tone(n,"square",880,.005,.08,.08),this.tone(n+.12,"square",880,.005,.08,.08);break;case"fail":[0,-3,-7].forEach((i,s)=>this.tone(n+s*.18,"triangle",330*Math.pow(2,i/12),.02,.5,.25));break;case"victory":[0,4,7,12,7,12,16,19].forEach((i,s)=>this.tone(n+s*.14,"triangle",392*Math.pow(2,i/12),.02,.6,.22)),this.pad(n,196,4);break;case"ui":this.tone(n,"sine",880,.005,.07,.1,660);break}}};var rl=class{constructor(e){this.queue=[],this.listeners=[];let t={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",ArrowDown:"down",KeyS:"down",Space:"action",Enter:"enter"};window.addEventListener("keydown",a=>{let l=t[a.code];l&&(a.repeat&&l!=="down"||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(a.code)&&a.preventDefault(),this.push(l)))});let n=0,i=0,s=0,o=!1;e.addEventListener("touchstart",a=>{let l=a.changedTouches[0];n=l.clientX,i=l.clientY,s=performance.now(),o=!1},{passive:!0}),e.addEventListener("touchmove",a=>{if(o)return;let l=a.changedTouches[0],c=l.clientX-n,h=l.clientY-i;Math.hypot(c,h)>28&&(o=!0,this.push(Math.abs(c)>Math.abs(h)?c<0?"left":"right":h<0?"jump":"down"))},{passive:!0}),e.addEventListener("touchend",()=>{!o&&performance.now()-s<250&&this.push("tap")},{passive:!0}),this.isTouch=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window}push(e){this.queue.push(e);for(let t of this.listeners)t(e)}on(e){this.listeners.push(e)}drain(){let e=this.queue;return this.queue=[],e}};var Yi=r=>(r-1)*2.6,wr=Object.fromEntries(vf.map(r=>[r.key,r.name.toLowerCase()]));wr.underArch="underwater stone arch";wr.boulder="rolling boulder";wr.illusionWall="solid crystal wall (not an illusion!)";wr.illusionGates="solid gate panel (not an illusion!)";wr.underArch="underwater stone arch \u2014 dive deeper";var Fn=(r,e,t)=>Math.max(e,Math.min(t,r)),fn=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),Ff=Math.sqrt(2*Qe.gravity*Qe.jumpHeight),al=class{constructor(e,t){this.canvas=e,this.ui=t,this.state="loading",this.diffKey="medium"}async init(e,t){let n=this.Q={...Ef[e]};this.qualityKey=e;let i=this.renderer=new Yr({canvas:this.canvas,antialias:n.antialias,powerPreference:"low-power",precision:"mediump",failIfMajorPerformanceCaveat:!1,stencil:!1});i.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pixelRatio)),i.setSize(innerWidth,innerHeight),i.outputColorSpace=at,i.toneMapping=Vc,i.toneMappingExposure=1,i.shadowMap.enabled=n.shadows,i.shadowMap.type=Gc,this.scene=new fa,this.camera=new Ot(62,innerWidth/innerHeight,.1,400),addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)}),t(.1,"Carving temple stone\u2026"),await ol(),this.M=wf(n.texSize),t(.45,"Raising the chambers\u2026"),await ol(),this.level=new oo("medium",1),this.env=new za(this.scene,this.M,n,this.level),t(.7,"Waking Aariv & Lipika\u2026"),await ol(),this.audio=new sl,this.input=new rl(this.canvas),this.chars=[new co("aariv",this.M,n),new co("lipika",this.M,n)];for(let a of this.chars)this.scene.add(a.group),this.scene.add(a.blob);let[s,o]=await Promise.all([this.chars[0].tryLoadGLB("assets/models/aariv.glb"),this.chars[1].tryLoadGLB("assets/models/lipika.glb")]);this.modelInfo=`Aariv: ${this.chars[0].source} \xB7 Lipika: ${this.chars[1].source}`,t(.85,"Lighting the torches\u2026"),this.buildFX(),this.buildExit(),this.buildIntroSet(),await ol(),this.camera.position.set(0,4,10),this.camera.lookAt(0,1,-10),this.env.update(0,.016,0,this.renderer,this.camera),i.compile(this.scene,this.camera),t(1,"Ready"),this.clock=new Ia,this.t=0,this.fps={acc:0,n:0,low:0},this.input.on(a=>this.onInput(a)),this.toMenu(),i.setAnimationLoop(()=>this.frame())}buildFX(){let e=this.M,t=(s,o=1.1,a=.35)=>{let l=new q(new Oi(o,20,14),new st({color:s,transparent:!0,opacity:a,blending:vt,depthWrite:!1,side:ft}));return l.visible=!1,this.scene.add(l),l};this.fx={shield:[t(16752895,1.05,.28),t(16752895,1,.28)],phase:[t(11563263,.95,.22),t(11563263,.9,.22)],jumpRing:[0,1].map(()=>{let s=new q(new At(.45,.04,6,24),new st({color:6356880,transparent:!0,opacity:.8,blending:vt,depthWrite:!1}));return s.rotation.x=Math.PI/2,s.visible=!1,this.scene.add(s),s}),trail:[]};for(let s=0;s<16;s++){let o=new Li(new di({map:e.glowTex,color:16764992,blending:vt,transparent:!0,depthWrite:!1}));o.visible=!1,this.scene.add(o),this.fx.trail.push({s:o,life:0})}let n=120,i=new pt;this.dustP=new Float32Array(n*3),this.dustV=new Float32Array(n*3),this.dustL=new Float32Array(n),i.setAttribute("position",new Et(this.dustP,3)),this.dust=new Di(i,new fi({size:.6,map:e.glowTex,color:11573888,transparent:!0,opacity:.55,depthWrite:!1})),this.dust.frustumCulled=!1,this.scene.add(this.dust),this.dustI=0,this.pickups=new Map}burst(e,t,n,i=11573888,s=24,o=3){this.dust.material.color.set(i);for(let a=0;a<s;a++){let l=this.dustI=(this.dustI+1)%this.dustL.length;this.dustP[l*3]=e,this.dustP[l*3+1]=t,this.dustP[l*3+2]=-n,this.dustV[l*3]=(Math.random()-.5)*o,this.dustV[l*3+1]=Math.random()*o*.7,this.dustV[l*3+2]=(Math.random()-.5)*o,this.dustL[l]=1+Math.random()}}updateDust(e){for(let t=0;t<this.dustL.length;t++){if(this.dustL[t]<=0){this.dustP[t*3+1]=-100;continue}this.dustL[t]-=e*.8,this.dustV[t*3+1]-=e*.8;for(let n=0;n<3;n++)this.dustP[t*3+n]+=this.dustV[t*3+n]*e,this.dustV[t*3+n]*=.97}this.dust.geometry.attributes.position.needsUpdate=!0}pickupMesh(e){let t=this.M,n=xr[e],i=new bt({color:n.color,emissive:n.color,emissiveIntensity:1.4,metalness:.6,roughness:.25}),s;if(e==="speed"){let h=new yn;h.moveTo(.1,.5),h.lineTo(-.25,0),h.lineTo(0,0),h.lineTo(-.1,-.5),h.lineTo(.25,.05),h.lineTo(0,.05),h.lineTo(.1,.5),s=new Pn(h,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}),s.center()}else e==="slow"?s=new rn([new H(.3,-.45),new H(.28,-.3),new H(.05,0),new H(.28,.3),new H(.3,.45)],16):e==="jump"?s=It([new on(.28,.35,4).translate(0,.2,0),new on(.28,.35,4).translate(0,-.15,0)]):e==="shield"?s=It([new At(.38,.05,6,24),new wa(.22)]):e==="dash"?s=new Ta(.25,.06,48,6,2,3):s=It([new cr(.28,0),new At(.42,.025,4,32)]);let o=new oe,a=new q(s,i);o.add(a);let l=new Li(new di({map:t.glowTex,color:n.color,blending:vt,transparent:!0,depthWrite:!1}));l.scale.set(2.2,2.2,1),o.add(l);let c=new q(new ba(.5,.62,32),new st({color:n.color,transparent:!0,opacity:.5,side:ft,blending:vt,depthWrite:!1}));return c.rotation.x=-Math.PI/2,c.position.y=-.95,o.add(c),o.userData.inner=a,o}buildExit(){let e=this.M,t=new oe,n=new q(It([ps(9,12,2.2,3,.95),we(Jt(16,1.4,16),-7.6,-.2,0),we(Jt(16,1.4,16),7.6,-.2,0),we(Vn(),-7.6,16.3,0,0,0,0,2),we(Vn(),7.6,16.3,0,0,0,0,2),we(mr(),0,13.2,0,0,0,0,1.6)]),e.gold);t.add(n);let i=new q(new et(9.5,12),e.goldLight);i.position.set(0,6,-.5),t.add(i);for(let a=0;a<5;a++){let l=new Li(new di({map:e.glowTex,color:16767120,blending:vt,transparent:!0,depthWrite:!1}));l.scale.set(14+a*4,14+a*4,1),l.position.set(0,6,-2-a),t.add(l)}t.position.z=-3e3,this.scene.add(t),this.exitGate=t;let s=new oe,o=new q(new Ui(80,32),new bt({color:13148272,roughness:1}));o.rotation.x=-Math.PI/2,s.add(o);for(let a=0;a<9;a++){let l=new q(Mn(2+Math.random()*3,1,90+a,.6),e.byEnv[0].wall2);l.position.set((a-4)*9,0,-20-Math.random()*25),s.add(l)}s.position.z=-3045,s.visible=!1,this.scene.add(s),this.outside=s}buildIntroSet(){let e=this.M,t=new oe;for(let[l,c]of[[-5.2,-62],[5.2,-62],[-5.2,-40],[5.2,-40]]){let h=new q(mr(),e.stone.wall2);h.scale.setScalar(1.5),h.position.set(l,0,-c),h.rotation.y=l<0?Math.PI/2:-Math.PI/2,h.castShadow=!0,t.add(h)}this.toppler=new oe,this.toppler.position.set(-4.6,0,58);let n=new q(Jt(9,.6,14),e.stone.wall);n.castShadow=!0,this.toppler.add(n),t.add(this.toppler);let i=document.createElement("canvas");i.width=i.height=256;let s=i.getContext("2d");s.strokeStyle="rgba(10,6,3,0.95)",s.lineCap="round";let o=(l,c,h,u,d,f)=>{if(f>5||u<4)return;let g=l+Math.cos(h)*u,_=c+Math.sin(h)*u;s.lineWidth=d,s.beginPath(),s.moveTo(l,c),s.lineTo(g,_),s.stroke(),o(g,_,h+(Math.random()-.5)*.9,u*.75,d*.7,f+1),Math.random()<.5&&o(g,_,h+(Math.random()-.5)*2,u*.5,d*.5,f+1)};for(let l=0;l<6;l++)o(128,128,l*1.05,34,5,0);let a=new Ni(i);a.colorSpace=at,this.cracks=[];for(let[l,c,h]of[[-1,-52,4],[1,-47,5],[-1,-44,2.5],[1,-56,3]]){let u=new q(new et(4,4),new st({map:a,transparent:!0,opacity:0,depthWrite:!1}));u.position.set(l*7.1,h,-c),u.rotation.y=-l*Math.PI/2,t.add(u),this.cracks.push(u)}this.scene.add(t),this.introSet=t}newRun(e="standard"){this.diffKey=e,this.D=gs[e]||gs.standard;let t=Math.random()*1e9|0,n;for(let i=0;i<6&&(n=new oo(e,t+i),!n.verified);i++);this.level=n,this.env.level=n,this.obst&&this.scene.remove(this.obst.root),this.obst=new Ka(this.scene,this.M,n),this.ropeSys&&this.scene.remove(this.ropeSys.group),this.ropeSys=new nl(this.scene,this.M,n,this.D),this.ropeCtl=new il(this.ropeSys,this);for(let i of this.pickups.values())this.scene.remove(i);this.pickups.clear(),this.resetRunState()}resetRunState(){let e=this.D;this.run={d:0,speed:e.speed,health:100,power:null,shieldUp:!1,mode:"run",oxygen:e.oxygen,stumble:0,log:[],env:-1,failT:0,gust:0,gustWarn:!1,stepT:0,time:0,hits:0,ropeReq:!1,endT:0},this.chars.forEach((t,n)=>Object.assign(t,{lane:1,x:(n?1:-1)*Qe.formationX,y:0,vy:0,ground:!0,slideT:0,inv:0,hitT:0,falling:!1,dived:!1,landT:0,hitSet:new Set,d:n?-Qe.formationD:0,pendingSlide:!1})),this.trauma=0,this.tScale=1,this.tScaleSmooth=1,this.camPos=new A(0,4,8),this.camLook=new A(0,1.4,-10),this.env.debrisRate=0,this.outside.visible=!1,this.exitGate.visible=!0,this.introSet.visible=!0,this.ui.hidePrompt(),this.ui.setOxygen(null),this.ui.ropeHelp(!1),this.env.root.visible=!0,this.env.points.visible=!0,this.obst&&(this.obst.root.visible=!0)}toMenu(){this.env.points.visible=!0,this.state="menu",this.ui.show("menu"),this.ui.hud(!1),this.menuT=0,this.audio.stopMusic&&this.audio.stopMusic(),this.D||(this.D=gs.standard,this.resetRunState()),this.chars.forEach((e,t)=>{e.lane=1,e.x=t?.6:-.6,e.d=-48,e.y=0,e.setState("idle")}),this.audio.setBed&&this.audio.ctx&&this.audio.setBed("intro")}startGame(e="standard"){this.audio.init(),this.audio.play("ui"),this.newRun(e),this.startIntro()}startIntro(){this.state="intro",this.introT=0,this.ui.show("intro"),this.ui.hud(!1),this.chars.forEach((e,t)=>{e.x=t?.7:-.7,e.d=-56-t*.6,e.y=0,e.lane=1}),this.toppler.rotation.set(0,0,0),this.cracks.forEach(e=>e.material.opacity=0),this.audio.setBed("intro",1),this.introFlags={}}beginGameplay(){this.state="play",this.ui.show("none"),this.ui.hud(!0);let e=this.chars[0].d;this.run.d=e,this.chars[0].d=e,this.chars[1].d=e-Qe.formationD,this.chars.forEach((t,n)=>{t.lane=1,t.x=(n?1:-1)*Qe.formationX,t.y=0,t.ground=!0,t.falling=!1}),this.ui.flashControls(this.input.isTouch),this.audio.startMusic(),this.env.debrisRate=.8}restart(){this.newRun(this.diffKey),this.chars.forEach((e,t)=>{e.d=-24-t*Qe.formationD}),this.beginGameplay(),this.ui.show("none")}failRun(e,t=1.2){this.run.mode!=="dead"&&(this.run.mode="dead",this.run.failT=t,this.run.failReason=e,this.trauma=Math.min(1,this.trauma+.5),this.audio.play("fail"))}onInput(e){if(this.state==="intro"||this.state!=="play"||e==="enter")return;if(this.audio.init(),this.run.mode==="rope"){this.ropeCtl.input(e==="tap"?"action":e);return}if(this.run.mode!=="run")return;let t=e==="tap"?"action":e,n=this.level.rope;if((t==="action"||t==="jump")&&this.run.d>=n.promptD&&this.run.d<n.pitStart+1){this.run.ropeReq=!0;return}let i=this.chars[0];this.applyAction(i,t,!0),this.run.log.push({d:i.d,a:t})}skipIntro(){this.chars.forEach((e,t)=>{e.d=-24-t*Qe.formationD,e.x=(t?1:-1)*Qe.formationX}),this.toppler.rotation.z=Math.PI/2*.98,this.beginGameplay()}zoneAt(e){return this.level.zoneAt(e)}applyAction(e,t,n){let i=this.zoneAt(e.d),s=i&&i.type==="dive";if(t==="left")e.lane=Math.max(0,e.lane-1),n&&this.audio.play("whoosh");else if(t==="right")e.lane=Math.min(2,e.lane+1),n&&this.audio.play("whoosh");else if(t==="jump"||t==="action"){if(s){e.dived&&(e.dived=!1,n&&this.audio.play("splash"));return}if(e.ground&&!e.falling){let o=this.run.power&&this.run.power.type==="jump";e.vy=Ff*(o?Qe.highJumpMul:1),e.ground=!1,e.slideT=0,n&&this.audio.play("jump")}}else if(t==="down"){if(s){e.dived||(e.dived=!0,n&&this.audio.play("dive"));return}!e.ground&&!e.falling?(e.vy=Math.min(e.vy,-16),e.pendingSlide=!0):e.ground&&(e.slideT=Qe.slideTime,n&&this.audio.play("slide"))}}activatePower(e){let t=xr[e],n=t.dur*this.D.powerMul;this.run.power={type:e,t:n,dur:n},this.run.shieldUp=e==="shield",this.audio.play("pickup"),setTimeout(()=>this.audio.play("activate"),180),this.ui.toast(`${t.icon} ${t.name} \u2014 ${t.desc}`,t.color)}hit(e,t,n){let i=this.run,s=wr[n.key]||"an obstacle";e.hitSet.add(t);let o=i.power&&i.power.type;if((o==="speed"||o==="dash")&&!t.magic){this.audio.play("stone"),this.trauma+=.15,this.burst(e.x,1,e.d,16769184,16,4);return}if(i.shieldUp){i.shieldUp=!1,i.power=null,e.inv=1,this.chars.forEach(l=>l.inv=Math.max(l.inv,.6)),this.audio.play("shieldBreak"),this.ui.toast(`\u25C8 Astra Shield protected ${e.name} from the ${s}`,16752895);return}let a=(t.dmg==="major"?34:18)*this.D.dmgMul;i.health=Math.max(0,i.health-a),i.hits++,e.inv=this.D.invuln,e.hitT=.45,i.stumble=.55,this.trauma=Math.min(1,this.trauma+(t.dmg==="major"?.55:.3)),this.audio.play("hit"),this.ui.damageFlash(),this.ui.toast(`${e.name} was hit by the ${s}!`,16736320),this.burst(e.x,1,e.d,11573888,20,3),i.health<=0&&this.failRun(`${e.name} was too badly hurt by the ${s}.`,1.2)}updateRun(e){let t=this.run,n=this.D,i=this.level,[s,o]=this.chars;t.time+=e;let a=this.zoneAt(s.d),l=a&&a.type==="dive",c=t.power&&t.power.type,h=i.speedAt(Math.max(0,s.d));for(l?h*=.85:(c==="speed"&&(h*=1.35),c==="dash"&&(h*=1.75)),t.mode==="run"&&s.d>=i.rope.pitStart-16&&s.d<i.rope.pitStart&&(h*=.65),t.stumble>0&&(h*=.78,t.stumble-=e),t.mode==="ending"&&(h=Math.max(h,12)),t.speed=fn(t.speed,h,4,e),t.mode!=="dead"&&(s.d+=t.speed*e),o.d=s.d-Qe.formationD,t.d=s.d;t.log.length&&o.d>=t.log[0].d;)this.applyAction(o,t.log.shift().a,!1);if(a&&(a.type==="wind"||a.type==="current")&&t.mode==="run"){if(t.gust+=e,!t.gustWarn&&t.gust>1.7&&(t.gustWarn=!0,t.gustDir=Math.random()<.5?-1:1,this.audio.play("warn"),this.ui.gust(t.gustDir,a.type)),t.gust>2.6){t.gust=0,t.gustWarn=!1,this.audio.play("gust");for(let d of this.chars)d.lane=Fn(d.lane+t.gustDir,0,2);t.log=t.log.filter(d=>d.a!=="left"&&d.a!=="right")}}else t.gust=0,t.gustWarn&&(t.gustWarn=!1);l?(s.dived?(t.oxygen-=e,Math.random()<e*4&&this.audio.play("bubble")):t.oxygen=Math.min(n.oxygen,t.oxygen+e*1.5),this.ui.setOxygen(t.oxygen/n.oxygen),s.dived?this.ui.prompt(null):this.ui.prompt("DIVE!  Press S / Swipe \u2193","Swim under the stone arches \u2014 W to surface"),t.oxygen<=0&&this.failRun("Aariv and Lipika ran out of air in the flooded passage.",1.2),t._wasDive||(this.audio.play("splash"),this.burst(0,.3,s.d,9494783,30,4))):(t._wasDive&&(this.chars.forEach(d=>d.dived=!1),this.ui.prompt(null),this.audio.play("splash")),t.oxygen=Math.min(n.oxygen,t.oxygen+e*3),this.ui.setOxygen(null)),t._wasDive=l;let u=i.rope;if(t.mode==="run"&&s.d>=u.promptD&&s.d<u.pitStart+.6){let d=s.d>=u.pitStart-13;if(this.ui.prompt(d?"JUMP!  Press SPACE":"Rope chamber ahead",d?"Grab the rope":"Slowing down \u2014 get ready for the rope"),t.ropeReq&&d||s.d>=u.pitStart-1.5){t.ropeReq=!1,t.mode="rope",this.ui.prompt(null),this.ui.ropeHelp(!0);let f=new A(s.x,s.y+2.2,-s.d);this.ropeCtl.start(f,s.lane)}}else t.mode==="run"&&s.d>=u.pitStart+.6&&s.d<u.pitStart+3&&!l&&this.ui.prompt(null);for(let d of this.chars)this.updateChar(d,e,l,t.mode!=="run"&&t.mode!=="ending");if(t.mode==="run"&&(this.collide(),this.pickupsUpdate()),t.power&&t.mode==="run"&&(l&&(c==="speed"||c==="dash")||(t.power.t-=e),t.power.t<=0&&(t.power=null,t.shieldUp=!1)),this.tScale=c==="slow"?.35:1,t.mode==="run"&&s.d>=2940&&(t.mode="ending",this.env.debrisRate=5,this.ui.prompt(null),this.audio.play("rumble"),this.chars.forEach(d=>{d.lane=1}),t.power=null),t.mode==="ending"&&(this.trauma=Math.max(this.trauma,.25+Math.min(.5,(s.d-2940)/120)),Math.random()<e*1.5&&this.audio.play("rumble"),s.d>=3006&&this.victory()),s.ground&&!s.falling&&t.mode!=="rope"&&(t.stepT-=e,t.stepT<=0)){t.stepT=3.6/Math.max(6,t.speed);let d=Wn(Math.max(0,s.d));this.audio.play("step",{water:l||d===1,wood:d===3})}}updateChar(e,t,n,i){if(i)return;let s=this.run;e.inv-=t,e.hitT-=t,e.landT-=t;let o=(e===this.chars[0]?-1:1)*Qe.formationX,a=this.zoneAt(e.d),l=a&&(a.type==="wind"||a.type==="current")?Math.sin(s.time*2.2)*.12:0;if(e.x=fn(e.x,Yi(e.lane)+o+l,15,t),n)e.ground=!0,e.vy=0,e.slideT=0,e.y=fn(e.y,e.dived?.2:1.15,6,t);else if(!e.ground||e.falling){if(e.vy-=Qe.gravity*t,e.y+=e.vy*t,e.y<=0&&!e.falling&&(this.overHole(e)?e.falling=!0:(e.y=0,e.vy=0,e.ground=!0,e.landT=.18,e===this.chars[0]&&this.audio.play("land"),e.pendingSlide&&(e.slideT=Qe.slideTime,e.pendingSlide=!1))),e.falling&&e.y<-2.5&&this.run.mode==="run"){let c=this.overHole(e)||{kind:"pit"};this.failRun(`${e.name} ${oh[c.kind]||oh.pit}.`,1.4)}}else e.y>.01?e.y=fn(e.y,0,8,t):e.y=0,e.slideT-=t,this.overHole(e)&&(e.ground=!1,e.falling=!0,e.vy=0)}overHole(e){for(let t of this.level.specsNear(e.d,40,20))for(let n of t.fp.holes)if(e.d>n.d0+.3&&e.d<n.d1-.3&&e.x>n.x0&&e.x<n.x1)return n;return null}charBox(e){let t=this.zoneAt(e.d)?.type==="dive",n=Qe.standH;return t?n=e.dived?.6:.8:e.slideT>0?n=Qe.slideH:e.ground||(n=1.45),{x0:e.x-Qe.halfW,x1:e.x+Qe.halfW,y0:e.y,y1:e.y+n,d0:e.d-Qe.halfD,d1:e.d+Qe.halfD}}collide(){let e=this.run.power&&this.run.power.type;for(let t of this.chars){if(t.falling)continue;let n=this.charBox(t);for(let i of this.level.specsNear(t.d,45,25))for(let s of i.fp.colliders)if(!(s.dyn?s.active!==!0:s.active===!1)&&!(s.magic&&e==="phase")&&!(n.x1<s.x0||n.x0>s.x1||n.y1<s.y0||n.y0>s.y1||n.d1<s.d0||n.d0>s.d1)&&!t.hitSet.has(s)){if(t.inv>0){t.hitSet.add(s);continue}if(this.hit(t,s,i),this.run.mode!=="run")return}}}pickupsUpdate(){let e=this.run.d;for(let t of this.level.powers){if(t.taken){this.pickups.has(t)&&(this.scene.remove(this.pickups.get(t)),this.pickups.delete(t));continue}let n=t.d>e-10&&t.d<e+this.Q.drawDist-10;if(n&&!this.pickups.has(t)){let s=this.pickupMesh(t.type);s.position.set(Yi(t.lane),1.05,-t.d),this.scene.add(s),this.pickups.set(t,s)}if(!n&&this.pickups.has(t)&&(this.scene.remove(this.pickups.get(t)),this.pickups.delete(t)),!n)continue;let i=this.pickups.get(t);i.userData.inner.rotation.y+=.04,i.position.y=1.05+Math.sin(this.t*3+t.d)*.12;for(let s of this.chars)if(Math.abs(s.d-t.d)<1&&Math.abs(s.x-Yi(t.lane))<1.25&&s.y<2.4){t.taken=!0,this.activatePower(t.type),this.burst(Yi(t.lane),1.1,t.d,xr[t.type].color,30,5);break}}}setRopePose(e,t,n,i){let s=[2.15,1.98];this.chars.forEach((o,a)=>{let l=t.x+(a?.84:0),c=t.y-(a?.35:0),h=t.z+(a?.15:0),u=s[a]*o.look.height/1.75;o.ropeTheta=n,o.ropeState=e,o.ropeSwing=i,o.rx=l,o.ry=c-Math.cos(n)*u,o.rz=h-Math.sin(n)*u,o.d=-o.rz,o.x=l}),this.run.d=this.chars[0].d}ropeLanded(e,t,n){let i=this.run;i.mode="run",this.ui.ropeHelp(!1),this.chars.forEach((s,o)=>{s.lane=n,s.x=Yi(n)+(o?1:-1)*Qe.formationX,s.y=0,s.vy=0,s.ground=!0,s.falling=!1,s.landT=.35,s.ropeState=null}),this.chars[0].d=t,this.chars[1].d=t-Qe.formationD,i.d=t,i.log=[],this.trauma+=.2,this.burst(Yi(n),.2,t,12628112,24,3),this.ui.toast("The rope chamber is behind you!",16767120)}victory(){this.state="victory",this.run.mode="won",this.audio.stopMusic(),this.audio.play("victory");try{let e=JSON.parse(localStorage.getItem("astrakalp_games_completed")||"[]");e.includes("chp6-g5")||(e.push("chp6-g5"),localStorage.setItem("astrakalp_games_completed",JSON.stringify(e)));let t=JSON.parse(localStorage.getItem("astrakalp_games_played")||"[]");t.includes("chp6-g5")||(t.push("chp6-g5"),localStorage.setItem("astrakalp_games_played",JSON.stringify(t))),localStorage.getItem("astrakalp_current_game_id")==="chp6-g5"&&(localStorage.removeItem("astrakalp_current_game"),localStorage.removeItem("astrakalp_current_game_id")),localStorage.setItem("astrakalp_last_active_time",new Date().toLocaleString())}catch{}this.ui.whiteout(()=>{window.location.href="next.html"})}frame(){let e=Math.min(.05,this.clock.getDelta());if(this.t+=e,this.adaptQuality(e),this.M.time.value=this.t,this.state==="loading"){this.renderer.render(this.scene,this.camera);return}this.tScaleSmooth=fn(this.tScaleSmooth,this.tScale,5,e);let t=this.chars[0].d;this.state==="menu"?this.updateMenu(e):this.state==="intro"?this.updateIntro(e):this.state==="play"?(this.updateRun(e),this.run.mode==="rope"&&this.ropeCtl.update(e,this.tScale),this.run.mode==="dead"&&(this.run.failT-=e,this.run.failT<=0&&this.gameOver()),t=this.run.d,this.updateHUD()):(this.state==="victory"||this.state==="over")&&(t=this.chars[0].d);let n=Math.max(-80,t),i={t:this.t,dt:this.state==="play"?e:e*.5,tScale:this.tScale,tScaleSmooth:this.tScaleSmooth,playerD:n,speed:this.run?this.run.speed:12,sfx:o=>this.audio.play(o),shake:o=>{this.trauma=Math.min(1,this.trauma+o)},dust:(o,a)=>this.burst(o,.3,a)},s=this.state==="play"&&this.zoneAt(n)?.type==="dive"&&this.chars[0].dived;if(this.state!=="victory"?this.env.update(this.t,e,n,this.renderer,this.camera,this.tScale,{underwater:s}):this.env.points.visible=!1,this.env.updateDebris(e,n,o=>{Math.abs(o.z+n)<30&&(this.trauma=Math.min(1,this.trauma+.06),this.burst(o.x,.2,-o.z,10521200,8,2))}),this.obst&&this.obst.update(i,this.Q.drawDist),this.ropeSys&&this.state!=="victory"){let o=Math.abs(this.level.rope.d0-n)<220;this.ropeSys.group.visible=o,o&&this.ropeSys.update(e,this.tScale,n)}if(this.updateDust(e),this.updateCharsVisual(e),this.updateFX(e),this.updateCamera(e),this.state==="play"){let o=Wn(Math.max(0,n));if(o!==this.run.env){let a=this.run.env;this.run.env=o,a>=0&&o>a&&(this.run.health=Math.min(100,this.run.health+50),this.ui.toast("\u2665 +50% Health restored!",7405456)),n>5&&this.ui.envTitle(un[o].name,o+1),this.audio.ctx&&(this.audio.setBed(un[o].id),this.audio.tempo=[120,126,132,128,136,142][o])}this.audio.ctx&&this.audio.tick(o)}this.renderer.render(this.scene,this.camera)}updateMenu(e){this.menuT+=e,this.chars.forEach((n,i)=>{n.setState(i?"idle":"look")});let t=this.menuT*.12;this.camPosOverride=new A(Math.sin(t)*6,2.4+Math.sin(t*.7)*.4,48+Math.cos(t)*6),this.camLookOverride=new A(0,1.4,48)}updateIntro(e){let t=this.introT+=e,n=this.introFlags,[i,s]=this.chars,o,a;if(t<6.5){this.ui.caption(t<3.2?"Deep beneath the jungle lies the forgotten temple of Suryagarh\u2026":"Aariv and Lipika have finally found its sanctum."),i.d=-56+t*.9,s.d=-55.4+t*.85,i.setState(t>3?"look":"walk"),s.setState(t>4?"look":"walk");let l=t/6.5;o=new A(2.8-l*1.4,4.6-l*2.3,66-l*6.5),a=new A(0,1.5,53-l*2.5),n.amb||(n.amb=1,this.audio.setBed("intro"))}else if(t<11){let l=(t-6.5)/4.5;if(this.ui.caption(l<.5?"A deep rumble shakes the sanctum\u2026":"The temple is collapsing!"),n.rumble||(n.rumble=1,this.audio.play("rumble"),this.audio.setBed("stone")),this.trauma=Math.max(this.trauma,.25+l*.5),this.cracks.forEach((c,h)=>{c.material.opacity=Fn((l-h*.12)*3,0,1),c.material.opacity>0&&!c.userData.s&&(c.userData.s=1,this.audio.play("crack"))}),Math.random()<e*(3+l*10)){let c=this.env.spawnDebris(-62,[0,7],[2,18],Math.random()<.4)}if(l>.35){let c=Fn((l-.35)/.35,0,1);this.toppler.rotation.z=-Math.PI/2*c*c,c>=1&&!n.pillar&&(n.pillar=1,this.audio.play("pillar"),this.burst(0,.5,-58,11047024,60,6),this.trauma=1)}i.setState("look"),s.setState(l>.6?"hit":"look"),o=new A(-3,1.8,45),a=new A(0,2+l,51)}else if(t<14){let l=(t-11)/3;this.ui.caption(l<.6?"\u201CLipika \u2014 RUN!\u201D":"");let c=2+l*9;i.d+=c*e,s.d=i.d-Qe.formationD,i.x=fn(i.x,-Qe.formationX,3,e),s.x=fn(s.x,Qe.formationX,3,e),i.setState("run"),s.setState("run"),i.animSpeed=.5+l*.6,o=new A(-3+l*3,1.9+l*1.6,-i.d+7*l+(1-l)*(-i.d-4)),o.z=-i.d+4+l*3.5,a=new A(0,1.5,-(i.d+6*l)),Math.random()<e*6&&this.env.spawnDebris(i.d-10,[4,7],[0,20])}else{this.ui.caption(""),this.beginGameplay();return}this.camPosOverride=o,this.camLookOverride=a}updateCharsVisual(e){let t=this.run;this.chars.forEach((n,i)=>{let s=n.group,o;if(this.state==="play"&&t.mode==="rope"||this.state==="play"&&t.mode==="dead"&&n.ropeState)s.position.set(n.rx,n.ry,n.rz),s.rotation.set(n.ropeTheta||0,0,0),o=n.ropeState||"ropeSwing";else if(s.position.set(n.x,n.y,-n.d),s.rotation.set(0,0,0),this.state==="play"){let l=this.zoneAt(n.d)?.type==="dive";t.mode==="won"?o="victory":n.falling?o="fall":l?o="dive":n.hitT>0?o="hit":n.ground?n.slideT>0?o="slide":n.landT>0?o="land":o=t.speed>15.5?"sprint":"run":o="jump",s.rotation.z=Fn((Yi(n.lane)+(i?1:-1)*Qe.formationX-n.x)*-.08,-.25,.25),s.rotation.y=Fn((Yi(n.lane)-n.x)*.06,-.2,.2)}else this.state==="victory"&&(o="victory");o&&n.setState(o);let a={cadence:6+(t?t.speed:10)*.42,sprint:o==="sprint",vy01:Fn((n.vy||0)/Ff,-1,1),swing:n.ropeSwing||0,speed01:Fn((t?t.speed:0)/16,0,1),animSpeed:n.animSpeed||1};this.state==="menu"&&(a.speed01=0),n.animSpeed=void 0,n.update(e,a),n.model.root.rotation.y=Math.PI,n.blob.position.set(s.position.x,.02,s.position.z),n.blob.visible=!this.Q.shadows&&s.position.y<2&&s.position.y>-.5,n.blob.scale.setScalar(1-Fn(n.y/3,0,.6))})}updateFX(e){let t=this.run&&this.state==="play"&&this.run.power?this.run.power.type:null;if(this.chars.forEach((n,i)=>{let s=n.group.position,o=this.fx.shield[i];o.visible=t==="shield"&&this.run.shieldUp,o.position.set(s.x,s.y+.95,s.z),o.scale.setScalar(1+Math.sin(this.t*6)*.03);let a=this.fx.phase[i];a.visible=t==="phase",a.position.set(s.x,s.y+.9,s.z),a.material.opacity=.15+.12*Math.sin(this.t*14+i);let l=this.fx.jumpRing[i];l.visible=t==="jump",l.position.set(s.x,s.y+.06+Math.abs(Math.sin(this.t*4))*.2,s.z)}),t==="speed"||t==="dash")for(this._trailAcc=(this._trailAcc||0)+e*40;this._trailAcc>1;){this._trailAcc--;let n=this.fx.trail.find(s=>s.life<=0);if(!n)break;let i=this.chars[Math.random()<.5?0:1];n.life=.5,n.s.visible=!0,n.s.material.color.set(t==="speed"?16764992:13169919),n.s.position.set(i.x+(Math.random()-.5)*.4,i.y+.4+Math.random()*1.2,-i.d+.4)}for(let n of this.fx.trail)n.life>0&&(n.life-=e,n.s.material.opacity=n.life*1.6,n.s.scale.setScalar(.4+n.life),n.life<=0&&(n.s.visible=!1));this.ui.timeSlow(t==="slow")}updateCamera(e){let t=this.camera,n,i,s=62;if((this.state==="menu"||this.state==="intro")&&this.camPosOverride)n=this.camPosOverride,i=this.camLookOverride,this.camPos.copy(n),this.camLook.copy(i);else if(this.state==="play"||this.state==="over"){let[a,l]=this.chars,c=this.run;if(c.mode==="rope"||c.mode==="dead"&&this.ropeCtl.mode==="fall"){let h=a.group.position;n=new A(h.x+5.5,h.y+3.2,h.z+8.5),i=new A(h.x*.5,h.y+.6,h.z-5),s=66}else{let h=(a.x+l.x)/2,u=(a.y+l.y)/2,d=a.slideT>0?-.5:0,f=this.zoneAt(a.d)?.type==="dive";if(f&&a.dived)n=new A(h*.65,.85+u*.25,-a.d+5.6),i=new A(h*.8,.65,-a.d-14),s=66;else{let g=f?-.65:0;n=new A(h*.55,3.35+u*.45+d+g,-a.d+7.4),i=new A(h*.75,1.3+u*.35+d*.5,-a.d-9),s=60+Fn((c.speed-11)*.8,0,12)}if(c.mode==="ending"){let g=Fn((a.d-2940)/70,0,1);n.y+=g*1.5,n.z+=g*3,s+=g*6}c.mode==="dead"&&a.falling&&(n.y+=1.5,i.y-=2)}this.camPos.x=fn(this.camPos.x,n.x,6,e),this.camPos.y=fn(this.camPos.y,n.y,5,e),this.camPos.z=fn(this.camPos.z,n.z,12,e),this.camLook.x=fn(this.camLook.x,i.x,6,e),this.camLook.y=fn(this.camLook.y,i.y,5,e),this.camLook.z=fn(this.camLook.z,i.z,14,e)}else if(this.state==="victory"){let a=this.chars[0].group.position;n=new A(Math.sin(this.t*.2)*4,1.8,a.z-5.5),i=new A(0,1.3,a.z),this.camPos.lerp(n,1-Math.exp(-e*2)),this.camLook.lerp(i,1-Math.exp(-e*3))}t.position.copy(this.camPos),this.trauma=Math.max(0,this.trauma-e*.9);let o=this.trauma*this.trauma;o>0&&(t.position.x+=(Math.random()-.5)*o*.6,t.position.y+=(Math.random()-.5)*o*.5),t.lookAt(this.camLook),o>0&&(t.rotation.z+=(Math.random()-.5)*o*.05),Math.abs(t.fov-s)>.05&&(t.fov=fn(t.fov,s,3,e),t.updateProjectionMatrix())}updateHUD(){let e=this.run,t=e.power;this.ui.updateHUD({d:Fn(e.d,0,3e3),total:3e3,health:e.health,power:t?{...xr[t.type],key:t.type,frac:t.t/t.dur,t:t.t}:null,rope:e.mode==="rope"&&this.ropeCtl.mode==="hang"?{phase:this.ropeCtl.timingPhase(),window:this.D.ropeWindow,ok:this.ropeCtl.timingOK(),hold:this.D.ropeHoldLimit?1-this.ropeCtl.hold/this.D.ropeHoldLimit:null}:null})}gameOver(){this.state="over",this.audio.stopMusic(),this.ui.showGameOver({reason:this.run.failReason,d:Math.round(Fn(this.run.d,0,3e3)),env:un[Wn(Math.max(0,this.run.d))].name,diff:this.D.label})}adaptQuality(e){if(this.qualityAuto===!1)return;let t=this.fps;if(t.acc+=e,t.n++,t.acc>=2){let n=t.n/t.acc;if(t.acc=0,t.n=0,this.ui.fps(n),this.state!=="play")return;if(n<38?t.low++:t.low=0,t.low>=2){t.low=0;let i=this.renderer.getPixelRatio();this.renderer.shadowMap.enabled?(this.renderer.shadowMap.enabled=!1,this.env.sun.castShadow=!1,this.chars.forEach(s=>s.blob.visible=!0),this.Q.shadows=!1,this.scene.traverse(s=>{s.material&&!Array.isArray(s.material)&&(s.material.needsUpdate=!0)})):i>.6&&this.renderer.setPixelRatio(Math.max(.6,i-.15))}}}};function ol(){return new Promise(r=>setTimeout(r,0))}var it=r=>document.getElementById(r),Bf=r=>"#"+r.toString(16).padStart(6,"0"),ll=class{constructor(){this.screens=["menu","intro","over","win","help"],this._prompt="",this._last={}}show(e){for(let t of this.screens)it(`scr-${t}`)?.classList.toggle("on",t===e)}hud(e){it("hud").classList.toggle("on",e),it("touch").classList.toggle("on",e&&this.touch)}setTouch(e){this.touch=e}caption(e){if(this._cap!==e){this._cap=e;let t=it("caption");t.textContent=e,t.classList.toggle("on",!!e)}}prompt(e,t=""){let n=e?e+t:"";if(n===this._prompt)return;this._prompt=n,it("prompt").classList.toggle("on",!!e),e&&(it("prompt-t").textContent=e,it("prompt-s").textContent=t),it("btn-act").classList.toggle("pulse",!!e)}hidePrompt(){this.prompt(null)}ropeHelp(e){it("ropehud").classList.toggle("on",e)}setOxygen(e){it("oxy").classList.toggle("on",e!==null),e!==null&&(it("oxy-fill").style.width=`${Math.max(0,e)*100}%`,it("oxy-fill").classList.toggle("low",e<.3))}flashControls(e){let t=it("controls");t.innerHTML=e?"<b>Swipe \u25C0 \u25B6</b> change lane \xB7 <b>Swipe \u25B2</b> jump \xB7 <b>Swipe \u25BC</b> slide / dive \xB7 <b>ACTION</b> rope grab":"<b>A / D</b> or <b>\u2190 \u2192</b> lane \xB7 <b>W / \u2191</b> jump \xB7 <b>S / \u2193</b> slide / dive \xB7 <b>SPACE</b> jump / rope",t.classList.add("on"),clearTimeout(this._ct),this._ct=setTimeout(()=>t.classList.remove("on"),6e3)}toast(e,t=16767120){let n=document.createElement("div");for(n.className="toast",n.textContent=e,n.style.borderColor=Bf(t),it("toasts").appendChild(n),setTimeout(()=>n.classList.add("out"),2300),setTimeout(()=>n.remove(),2900);it("toasts").children.length>3;)it("toasts").firstChild.remove()}damageFlash(){let e=it("dmg");e.classList.remove("on"),e.offsetWidth,e.classList.add("on")}gust(e,t){let n=it("gust");n.textContent=(e<0?"\u27F8 ":"")+(t==="wind"?"WIND GUST":"STRONG CURRENT")+(e>0?" \u27F9":""),n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}envTitle(e,t){let n=it("envtitle");n.innerHTML=`<small>Chamber ${t} of 6</small>${e}`,n.classList.remove("on"),n.offsetWidth,n.classList.add("on")}timeSlow(e){this._slow!==e&&(this._slow=e,document.body.classList.toggle("slowmo",e))}fps(e){it("fps").textContent=`${e.toFixed(0)} fps`}whiteout(e){let t=it("white");t.classList.add("on"),setTimeout(()=>{e(),setTimeout(()=>t.classList.remove("on"),300)},1300)}updateHUD(e){let t=this._last,n=Math.round(e.health);t.hp!==n&&(t.hp=n,it("hp-fill").style.width=`${n}%`,it("hp-fill").classList.toggle("low",n<35),it("hp-num").textContent=n);let i=e.power?e.power.key+Math.ceil(e.power.t*10):"";if(t.pk!==i){t.pk=i;let o=it("power");o.classList.toggle("on",!!e.power),e.power&&(it("pw-icon").textContent=e.power.icon,it("pw-name").textContent=e.power.name,it("pw-time").textContent=`${e.power.t.toFixed(1)}s`,o.style.setProperty("--pc",Bf(e.power.color)),it("pw-ring").style.setProperty("--f",e.power.frac))}let s=it("ropehud");if(e.rope){let o=e.rope.phase;it("rope-needle").style.transform=`rotate(${-o/Math.PI*90}deg)`,it("rope-zone").style.setProperty("--w",`${e.rope.window*90}deg`),s.classList.toggle("ok",e.rope.ok),it("rope-hold").style.width=e.rope.hold===null?"0":`${Math.max(0,e.rope.hold)*100}%`}}showGameOver(e){it("over-reason").textContent=e.reason,it("over-env").textContent=e.env,this.hud(!1),this.prompt(null),this.ropeHelp(!1),this.setOxygen(null),this.show("over")}showVictory(e){let t=Math.floor(e.time/60),n=Math.floor(e.time%60).toString().padStart(2,"0");it("win-stats").innerHTML=`<div><b>${e.diff}</b>Difficulty</div><div><b>${t}:${n}</b>Escape time</div><div><b>${e.health}%</b>Health left</div><div><b>${e.hits}</b>Hits taken</div>`,this.hud(!1),this.prompt(null),setTimeout(()=>this.show("win"),1500)}};var Bn=r=>document.getElementById(r),Hf={get:(r,e)=>{try{return localStorage.getItem(r)??e}catch{return e}},set:(r,e)=>{try{localStorage.setItem(r,e)}catch{}}};function sv(){let r=navigator.hardwareConcurrency||4,e=navigator.deviceMemory||4,t=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||matchMedia("(pointer: coarse)").matches,n="";try{let s=document.createElement("canvas").getContext("webgl"),o=s&&s.getExtension("WEBGL_debug_renderer_info");n=o?s.getParameter(o.UNMASKED_RENDERER_WEBGL):""}catch{}let i=!n||/Intel|UHD|HD Graphics|Iris|Mali|Adreno|PowerVR|SwiftShader|llvmpipe|Microsoft Basic Render/i.test(n);return t||r<=4||e<=4||i?"low":"medium"}async function rv(){let r=new ll,e=Hf.get("te_quality","auto"),t=e==="auto"?sv():e,n=new al(Bn("c"),r);window.__game=n,n.qualityAuto=e==="auto",await n.init(t,(s,o)=>{Bn("load-fill").style.width=`${s*100}%`,Bn("load-msg").textContent=o}),r.setTouch(n.input.isTouch),Bn("loading").classList.add("done"),Bn("btn-start").onclick=()=>n.startGame("standard"),Bn("btn-help").onclick=()=>r.show("help"),Bn("btn-help-back").onclick=()=>r.show("menu"),n.audio.vol=+Hf.get("te_vol","0.8"),Bn("btn-retry").onclick=()=>n.restart(),Bn("btn-over-menu").onclick=()=>n.toMenu(),Bn("btn-win-again").onclick=()=>n.startGame("standard"),Bn("btn-win-menu").onclick=()=>n.toMenu();let i=(s,o)=>{let a=Bn(s);a.addEventListener("touchstart",l=>{l.preventDefault(),l.stopPropagation(),n.input.push(o)},{passive:!1}),a.addEventListener("mousedown",()=>n.input.push(o))};i("btn-l","left"),i("btn-r","right"),i("btn-u","jump"),i("btn-d","down"),i("btn-act","action")}rv().catch(r=>{console.error(r);let e=document.getElementById("load-msg");e&&(e.textContent="WebGL error: "+r.message)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
