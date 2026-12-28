(()=>{var ed=0,Lh=1,td=2;var Yu=1,nd=2,Xn=3,Nn=0,Jt=1,Tn=2,xi=0,_s=1,Dh=2,Nh=3,Uh=4,id=5,Oi=100,sd=101,rd=102,od=103,ad=104,cd=200,ld=201,hd=202,ud=203,ic=204,sc=205,fd=206,dd=207,pd=208,md=209,gd=210,xd=211,_d=212,yd=213,vd=214,rc=0,oc=1,ac=2,bs=3,cc=4,lc=5,hc=6,uc=7,Ku=0,Md=1,bd=2,_i=0,Sd=1,Ed=2,Ad=3,Sr=4,Td=5,wd=6,Rd=7,Fh="attached",Cd="detached",Zu=300,Ss=301,Es=302,fc=303,dc=304,qo=306,zi=1e3,Yn=1001,ur=1002,Wt=1003,ml=1004;var gs=1005;var jt=1006,ar=1007;var Dn=1008;var Zn=1009,ju=1010,Ju=1011,fr=1012,gl=1013,Hi=1014,Rn=1015,Er=1016,xl=1017,_l=1018,As=1020,$u=35902,Qu=1021,ef=1022,fn=1023,tf=1024,nf=1025,ys=1026,Ts=1027,yl=1028,vl=1029,sf=1030,Ml=1031;var bl=1033,ho=33776,uo=33777,fo=33778,po=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,yc=37492,vc=37496,Mc=37808,bc=37809,Sc=37810,Ec=37811,Ac=37812,Tc=37813,wc=37814,Rc=37815,Cc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Nc=37821,mo=36492,Uc=36494,Fc=36495,rf=36283,Oc=36284,Bc=36285,kc=36286;var ws=2300,Rs=2301,Ea=2302,Oh=2400,Bh=2401,kh=2402,Id=2500;var of=0,Yo=1,Ar=2,Pd=3200,Ld=3201;var af=0,Dd=1,mi="",Tt="srgb",Lt="srgb-linear",Sl="display-p3",Ko="display-p3-linear",xo="linear",mt="srgb",_o="rec709",yo="p3";var ts=7680;var zh=519,Nd=512,Ud=513,Fd=514,cf=515,Od=516,Bd=517,kd=518,zd=519,zc=35044;var Hh="300 es",Kn=2e3,vo=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vh=1234567,cr=Math.PI/180,Cs=180/Math.PI;function Cn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function El(i,e){return(i%e+e)%e}function Hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vd(i,e,t){return i!==e?(t-i)/(e-i):0}function lr(i,e,t){return(1-t)*i+t*e}function Gd(i,e,t,n){return lr(i,e,1-Math.exp(-t*n))}function Wd(i,e=1){return e-Math.abs(El(i,e*2)-e)}function Xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Kd(i,e){return i+Math.random()*(e-i)}function Zd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(Vh=i);let e=Vh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(i){return i*cr}function $d(i){return i*Cs}function Qd(i){return(i&i-1)===0&&i!==0}function ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function np(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),g=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*g,a*l);break;case"YXY":i.set(c*g,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*g,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var lf={DEG2RAD:cr,RAD2DEG:Cs,generateUUID:Cn,clamp:Gt,euclideanModulo:El,mapLinear:Hd,inverseLerp:Vd,lerp:lr,damp:Gd,pingpong:Wd,smoothstep:Xd,smootherstep:qd,randInt:Yd,randFloat:Kd,randFloatSpread:Zd,seededRandom:jd,degToRad:Jd,radToDeg:$d,isPowerOfTwo:Qd,ceilPowerOfTwo:ep,floorPowerOfTwo:tp,setQuaternionFromProperEuler:np,normalize:lt,denormalize:wn},it=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],g=n[5],m=n[8],x=s[0],p=s[3],d=s[6],y=s[1],M=s[4],b=s[7],R=s[2],T=s[5],w=s[8];return r[0]=o*x+a*y+c*R,r[3]=o*p+a*M+c*T,r[6]=o*d+a*b+c*w,r[1]=l*x+u*y+h*R,r[4]=l*p+u*M+h*T,r[7]=l*d+u*b+h*w,r[2]=f*x+g*y+m*R,r[5]=f*p+g*M+m*T,r[8]=f*d+g*b+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,g=l*r-o*c,m=t*h+n*f+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=g*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new Je;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){let i=dr("canvas");return i.style.display="block",i}var Gh={};function go(i){i in Gh||(Gh[i]=!0,console.warn(i))}function sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function op(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Wh=new Je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xh=new Je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Js={[Lt]:{transfer:xo,primaries:_o,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Tt]:{transfer:mt,primaries:_o,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ko]:{transfer:xo,primaries:yo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Xh),fromReference:i=>i.applyMatrix3(Wh)},[Sl]:{transfer:mt,primaries:yo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Xh),fromReference:i=>i.applyMatrix3(Wh).convertLinearToSRGB()}},ap=new Set([Lt,Ko]),st={enabled:!0,_workingColorSpace:Lt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ap.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Js[e].toReference,s=Js[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Js[i].primaries},getTransfer:function(i){return i===mi?xo:Js[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Js[e].luminanceCoefficients)}};function vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Hc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ns===void 0&&(ns=dr("canvas")),ns.width=e.width,ns.height=e.height;let n=ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vs(t[n]/255)*255):t[n]=vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,Mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wa(s[o].image)):r.push(wa(s[o]))}else r=wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lp=0,Ot=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=jt,o=Dn,a=fn,c=Zn,l=i.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Cn(),this.name="",this.source=new Mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Zu;Ot.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],g=c[5],m=c[9],x=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,b=(g+1)/2,R=(d+1)/2,T=(u+f)/4,w=(h+x)/4,I=(m+p)/4;return M>b&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=w/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=w/r,s=I/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+g+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ot(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Mo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],g=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=g,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==f||l!==g||u!==m){let p=1-a,d=c*f+l*g+u*m+h*x,y=d>=0?1:-1,M=1-d*d;if(M>Number.EPSILON){let R=Math.sqrt(M),T=Math.atan2(R,d*y);p=Math.sin(p*T)/R,a=Math.sin(a*T)/R}let b=a*y;if(c=c*p+f*b,l=l*p+g*b,u=u*p+m*b,h=h*p+x*b,p===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],g=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*g-l*f,e[t+1]=c*m+u*f+l*h-a*g,e[t+2]=l*m+u*g+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),g=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*g*m,this._y=l*g*h-f*u*m,this._z=l*u*m+f*g*h,this._w=l*u*h-f*g*m;break;case"YXZ":this._x=f*u*h+l*g*m,this._y=l*g*h-f*u*m,this._z=l*u*m-f*g*h,this._w=l*u*h+f*g*m;break;case"ZXY":this._x=f*u*h-l*g*m,this._y=l*g*h+f*u*m,this._z=l*u*m+f*g*h,this._w=l*u*h-f*g*m;break;case"ZYX":this._x=f*u*h-l*g*m,this._y=l*g*h+f*u*m,this._z=l*u*m-f*g*h,this._w=l*u*h+f*g*m;break;case"YZX":this._x=f*u*h+l*g*m,this._y=l*g*h+f*u*m,this._z=l*u*m-f*g*h,this._w=l*u*h-f*g*m;break;case"XZY":this._x=f*u*h-l*g*m,this._y=l*g*h-f*u*m,this._z=l*u*m+f*g*h,this._w=l*u*h+f*g*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-c)*g,this._y=(r-l)*g,this._z=(o-s)*g}else if(n>a&&n>h){let g=2*Math.sqrt(1+n-a-h);this._w=(u-c)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+l)/g}else if(a>h){let g=2*Math.sqrt(1+a-n-h);this._w=(r-l)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+h-n-a);this._w=(o-s)/g,this._x=(r+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let g=1-t;return this._w=g*o+t*this._w,this._x=g*n+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ra=new D,qh=new ft,Rt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Or.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(e.matrixWorld),this.union(Or)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Br.subVectors(this.max,$s),is.subVectors(e.a,$s),ss.subVectors(e.b,$s),rs.subVectors(e.c,$s),li.subVectors(ss,is),hi.subVectors(rs,ss),Ii.subVectors(is,rs);let t=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,li.z,0,-li.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!Ca(t,is,ss,rs,Br)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,is,ss,rs,Br))?!1:(kr.crossVectors(li,hi),t=[kr.x,kr.y,kr.z],Ca(t,is,ss,rs,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},kn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,Or=new Rt,is=new D,ss=new D,rs=new D,li=new D,hi=new D,Ii=new D,$s=new D,Br=new D,kr=new D,Pi=new D;function Ca(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),u=n.dot(Pi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var hp=new Rt,Qs=new D,Ia=new D,nn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qs.subVectors(e,this.center);let t=Qs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ia.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qs.copy(e.center).add(Ia)),this.expandByPoint(Qs.copy(e.center).sub(Ia))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new D,Pa=new D,zr=new D,ui=new D,La=new D,Hr=new D,Da=new D,Is=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pa.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(Pa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zr),a=ui.dot(this.direction),c=-ui.dot(zr),l=ui.lengthSq(),u=Math.abs(1-o*o),h,f,g,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,g=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),g=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),g=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Pa).addScaledVector(zr,f),g}intersectSphere(e,t){zn.subVectors(e.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,s,r){La.subVectors(t,e),Hr.subVectors(n,e),Da.crossVectors(La,Hr);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,e);let c=a*this.direction.dot(Hr.crossVectors(ui,Hr));if(c<0)return null;let l=a*this.direction.dot(La.cross(ui));if(l<0||c+l>o)return null;let u=-a*ui.dot(Da);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,g,m,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,g,m,x,p)}set(e,t,n,s,r,o,a,c,l,u,h,f,g,m,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=g,d[7]=m,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),o=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,g=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=g+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+g*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,g=c*h,m=l*u,x=l*h;t[0]=f+x*a,t[4]=m*a-g,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=g*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,g=c*h,m=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+g*a,t[1]=g+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,g=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-g,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=g*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,g=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=m*h+g,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=g*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,g=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=g*h-m,t[2]=m*h-g,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,fp)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),fi.crossVectors(n,en),fi.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),fi.crossVectors(n,en)),fi.normalize(),Vr.crossVectors(en,fi),s[0]=fi.x,s[4]=Vr.x,s[8]=en.x,s[1]=fi.y,s[5]=Vr.y,s[9]=en.y,s[2]=fi.z,s[6]=Vr.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],g=n[13],m=n[2],x=n[6],p=n[10],d=n[14],y=n[3],M=n[7],b=n[11],R=n[15],T=s[0],w=s[4],I=s[8],F=s[12],v=s[1],E=s[5],B=s[9],O=s[13],L=s[2],k=s[6],U=s[10],J=s[14],W=s[3],ee=s[7],de=s[11],xe=s[15];return r[0]=o*T+a*v+c*L+l*W,r[4]=o*w+a*E+c*k+l*ee,r[8]=o*I+a*B+c*U+l*de,r[12]=o*F+a*O+c*J+l*xe,r[1]=u*T+h*v+f*L+g*W,r[5]=u*w+h*E+f*k+g*ee,r[9]=u*I+h*B+f*U+g*de,r[13]=u*F+h*O+f*J+g*xe,r[2]=m*T+x*v+p*L+d*W,r[6]=m*w+x*E+p*k+d*ee,r[10]=m*I+x*B+p*U+d*de,r[14]=m*F+x*O+p*J+d*xe,r[3]=y*T+M*v+b*L+R*W,r[7]=y*w+M*E+b*k+R*ee,r[11]=y*I+M*B+b*U+R*de,r[15]=y*F+M*O+b*J+R*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],g=e[14],m=e[3],x=e[7],p=e[11],d=e[15];return m*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*g-n*c*g)+x*(+t*c*g-t*l*f+r*o*f-s*o*g+s*l*u-r*c*u)+p*(+t*l*h-t*a*g-r*o*h+n*o*g+r*a*u-n*l*u)+d*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],g=e[11],m=e[12],x=e[13],p=e[14],d=e[15],y=h*p*l-x*f*l+x*c*g-a*p*g-h*c*d+a*f*d,M=m*f*l-u*p*l-m*c*g+o*p*g+u*c*d-o*f*d,b=u*x*l-m*h*l+m*a*g-o*x*g-u*a*d+o*h*d,R=m*h*c-u*x*c-m*a*f+o*x*f+u*a*p-o*h*p,T=t*y+n*M+s*b+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return e[0]=y*w,e[1]=(x*f*r-h*p*r-x*s*g+n*p*g+h*s*d-n*f*d)*w,e[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*d+n*c*d)*w,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*g-n*c*g)*w,e[4]=M*w,e[5]=(u*p*r-m*f*r+m*s*g-t*p*g-u*s*d+t*f*d)*w,e[6]=(m*c*r-o*p*r-m*s*l+t*p*l+o*s*d-t*c*d)*w,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*g+t*c*g)*w,e[8]=b*w,e[9]=(m*h*r-u*x*r-m*n*g+t*x*g+u*n*d-t*h*d)*w,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*d+t*a*d)*w,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*g-t*a*g)*w,e[12]=R*w,e[13]=(u*x*s-m*h*s+m*n*f-t*x*f-u*n*p+t*h*p)*w,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*p-t*a*p)*w,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,g=r*u,m=r*h,x=o*u,p=o*h,d=a*h,y=c*l,M=c*u,b=c*h,R=n.x,T=n.y,w=n.z;return s[0]=(1-(x+d))*R,s[1]=(g+b)*R,s[2]=(m-M)*R,s[3]=0,s[4]=(g-b)*T,s[5]=(1-(f+d))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(m+M)*w,s[9]=(p-y)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);let l=1/r,u=1/o,h=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,t.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Kn){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,m;if(a===Kn)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Kn){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,g=(n+s)*u,m,x;if(a===Kn)m=(o+r)*h,x=-2*h;else if(a===vo)m=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new D,En=new Ve,up=new D(0,0,0),fp=new D(1,1,1),fi=new D,Vr=new D,en=new D,Yh=new Ve,Kh=new ft,pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kh.setFromEuler(this),this.setFromQuaternion(Kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,Zh=new D,as=new ft,Hn=new Ve,Gr=new D,er=new D,pp=new D,mp=new ft,jh=new D(1,0,0),Jh=new D(0,1,0),$h=new D(0,0,1),Qh={type:"added"},gp={type:"removed"},cs={type:"childadded",child:null},Na={type:"childremoved",child:null},xt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new pn,n=new ft,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Je}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(jh,e)}rotateY(e){return this.rotateOnAxis(Jh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jh,e)}translateY(e){return this.translateOnAxis(Jh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(er,Gr,this.up):Hn.lookAt(Gr,er,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Hn),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),g=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new D(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new D,Vn=new D,Ua=new D,Gn=new D,ls=new D,hs=new D,eu=new D,Fa=new D,Oa=new D,Ba=new D,ka=new rt,za=new rt,Ha=new rt,Bi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Vn.subVectors(n,t),Ua.subVectors(e,t);let o=An.dot(An),a=An.dot(Vn),c=An.dot(Ua),l=Vn.dot(Vn),u=Vn.dot(Ua),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,g=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-g-m,m,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ka.setScalar(0),za.setScalar(0),Ha.setScalar(0),ka.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),Ha.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ka,r.x),o.addScaledVector(za,r.y),o.addScaledVector(Ha,r.z),o}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Vn.subVectors(e,t),An.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),An.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ls.subVectors(s,n),hs.subVectors(r,n),Fa.subVectors(e,n);let c=ls.dot(Fa),l=hs.dot(Fa);if(c<=0&&l<=0)return t.copy(n);Oa.subVectors(e,s);let u=ls.dot(Oa),h=hs.dot(Oa);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ls,o);Ba.subVectors(e,r);let g=ls.dot(Ba),m=hs.dot(Ba);if(m>=0&&g<=m)return t.copy(r);let x=g*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(hs,a);let p=u*m-g*h;if(p<=0&&h-u>=0&&g-m>=0)return eu.subVectors(r,s),a=(h-u)/(h-u+(g-m)),t.copy(s).addScaledVector(eu,a);let d=1/(p+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(ls,o).addScaledVector(hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Va(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=El(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Va(o,r,e+1/3),this.g=Va(o,r,e),this.b=Va(o,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return st.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Gt(Vt.r*255,0,255))*65536+Math.round(Gt(Vt.g*255,0,255))*256+Math.round(Gt(Vt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Tt){st.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Wr);let n=lr(di.h,Wr.h,t),s=lr(di.s,Wr.s,t),r=lr(di.l,Wr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new We;We.NAMES=uf;var xp=0,sn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=_s,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ic&&(n.blendSrc=this.blendSrc),this.blendDst!==sc&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Un=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new D,Xr=new it,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var Eo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_p=0,un=new Ve,Ga=new xt,us=new D,tn=new Rt,tr=new Rt,Pt=new D,mn=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?Ao:Eo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new dn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(tn.min,tr.min),tn.expandByPoint(Pt),Pt.addVectors(tn.max,tr.max),tn.expandByPoint(Pt)):(tn.expandByPoint(tr.min),tn.expandByPoint(tr.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pt.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(e,l),Pt.add(us)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;let l=new D,u=new D,h=new D,f=new it,g=new it,m=new it,x=new D,p=new D;function d(I,F,v){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),h.fromBufferAttribute(n,v),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,F),m.fromBufferAttribute(r,v),u.sub(l),h.sub(l),g.sub(f),m.sub(f);let E=1/(g.x*m.y-m.x*g.y);isFinite(E)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-g.y).multiplyScalar(E),p.copy(h).multiplyScalar(g.x).addScaledVector(u,-m.x).multiplyScalar(E),a[I].add(x),a[F].add(x),a[v].add(x),c[I].add(p),c[F].add(p),c[v].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,F=y.length;I<F;++I){let v=y[I],E=v.start,B=v.count;for(let O=E,L=E+B;O<L;O+=3)d(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new D,b=new D,R=new D,T=new D;function w(I){R.fromBufferAttribute(s,I),T.copy(R);let F=a[I];M.copy(F),M.sub(R.multiplyScalar(R.dot(F))).normalize(),b.crossVectors(T,F);let E=b.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,E)}for(let I=0,F=y.length;I<F;++I){let v=y[I],E=v.start,B=v.count;for(let O=E,L=E+B;O<L;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,g=e.count;f<g;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),g=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?g=c[x]*a.data.stride+a.offset:g=c[x]*u;for(let d=0;d<u;d++)f[m++]=l[g++]}return new wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],g=e(f,n);c.push(g)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let g=l[h];u.push(g.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new Ve,Li=new Is,qr=new nn,nu=new D,Yr=new D,Kr=new D,Zr=new D,Wa=new D,jr=new D,iu=new D,Jr=new D,Xt=class extends xt{constructor(e=new mn,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Wa.fromBufferAttribute(h,e),o?jr.addScaledVector(Wa,u):jr.addScaledVector(Wa.sub(t),u))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(qr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(qr,nu)===null||Li.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(r).invert(),Li.copy(e.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],d=o[p.materialIndex],y=Math.max(p.start,g.start),M=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let b=y,R=M;b<R;b+=3){let T=a.getX(b),w=a.getX(b+1),I=a.getX(b+2);s=$r(this,d,e,n,l,u,h,T,w,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let p=m,d=x;p<d;p+=3){let y=a.getX(p),M=a.getX(p+1),b=a.getX(p+2);s=$r(this,o,e,n,l,u,h,y,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],d=o[p.materialIndex],y=Math.max(p.start,g.start),M=Math.min(c.count,Math.min(p.start+p.count,g.start+g.count));for(let b=y,R=M;b<R;b+=3){let T=b,w=b+1,I=b+2;s=$r(this,d,e,n,l,u,h,T,w,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),x=Math.min(c.count,g.start+g.count);for(let p=m,d=x;p<d;p+=3){let y=p,M=p+1,b=p+2;s=$r(this,o,e,n,l,u,h,y,M,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function yp(i,e,t,n,s,r,o,a){let c;if(e.side===Jt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Nn,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,Kr),i.getVertexPosition(l,Zr);let u=yp(i,e,t,n,Yr,Kr,Zr,iu);if(u){let h=new D;Bi.getBarycoord(iu,Yr,Kr,Zr,h),s&&(u.uv=Bi.getInterpolatedAttribute(s,a,c,l,h,new it)),r&&(u.uv1=Bi.getInterpolatedAttribute(r,a,c,l,h,new it)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Bi.getNormal(Yr,Kr,Zr,f.normal),u.face=f,u.barycoord=h}return u}var pr=class i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,g=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(h,2));function m(x,p,d,y,M,b,R,T,w,I,F){let v=b/w,E=R/I,B=b/2,O=R/2,L=T/2,k=w+1,U=I+1,J=0,W=0,ee=new D;for(let de=0;de<U;de++){let xe=de*E-O;for(let ue=0;ue<k;ue++){let Re=ue*v-B;ee[x]=Re*y,ee[p]=xe*M,ee[d]=L,l.push(ee.x,ee.y,ee.z),ee[x]=0,ee[p]=0,ee[d]=T>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(ue/w),h.push(1-de/I),J+=1}}for(let de=0;de<I;de++)for(let xe=0;xe<w;xe++){let ue=f+xe+k*de,Re=f+xe+k*(de+1),q=f+(xe+1)+k*(de+1),$=f+(xe+1)+k*de;c.push(ue,Re,$),c.push(Re,q,$),W+=6}a.addGroup(g,W,F),g+=W,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Ps(i[t]);for(let s in n)e[s]=n[s]}return e}function vp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ff(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Mp={clone:Ps,merge:Zt},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},To=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new D,su=new it,ru=new it,Et=class extends To{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,su,ru),t.subVectors(ru,su)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,Wc=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Et(fs,ds,e,t);s.layers=this.layers,this.add(s);let r=new Et(fs,ds,e,t);r.layers=this.layers,this.add(r);let o=new Et(fs,ds,e,t);o.layers=this.layers,this.add(o);let a=new Et(fs,ds,e,t);a.layers=this.layers,this.add(a);let c=new Et(fs,ds,e,t);c.layers=this.layers,this.add(c);let l=new Et(fs,ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,g),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wo=class extends Ot{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Ss,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xc=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pr(5,5,5),r=new Fn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:xi});r.uniforms.tEquirect.value=t;let o=new Xt(s,r),a=t.minFilter;return t.minFilter===Dn&&(t.minFilter=jt),new Wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xa=new D,Ep=new D,Ap=new Je,qn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Xa.subVectors(n,t).cross(Ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ap.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new nn,Qr=new D,mr=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],g=s[8],m=s[9],x=s[10],p=s[11],d=s[12],y=s[13],M=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,p-g,b-d).normalize(),n[1].setComponents(c+r,f+l,p+g,b+d).normalize(),n[2].setComponents(c+o,f+u,p+m,b+y).normalize(),n[3].setComponents(c-o,f-u,p-m,b-y).normalize(),n[4].setComponents(c-a,f-h,p-x,b-M).normalize(),t===Kn)n[5].setComponents(c+a,f+h,p+x,b+M).normalize();else if(t===vo)n[5].setComponents(a,h,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qr.x=s.normal.x>0?e.max.x:e.min.x,Qr.y=s.normal.y>0?e.max.y:e.min.y,Qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tp(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((g,m)=>g.start-m.start);let f=0;for(let g=1;g<h.length;g++){let m=h[f],x=h[g];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let g=0,m=h.length;g<m;g++){let x=h[g];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ro=class i extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,g=[],m=[],x=[],p=[];for(let d=0;d<u;d++){let y=d*f-o;for(let M=0;M<l;M++){let b=M*h-r;m.push(b,-y,0),x.push(0,0,1),p.push(M/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let M=y+l*d,b=y+l*(d+1),R=y+1+l*(d+1),T=y+1+l*d;g.push(M,b,T),g.push(b,R,T)}this.setIndex(g),this.setAttribute("position",new dn(m,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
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
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dp=`#ifdef USE_AOMAP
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
#endif`,Np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Up=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zp=`#ifdef USE_IRIDESCENCE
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
#endif`,Hp=`#ifdef USE_BUMPMAP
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jp=`#define PI 3.141592653589793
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
} // validated`,Jp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`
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
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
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
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,Am=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zm=`#ifdef USE_NORMALMAP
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
#endif`,jm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,o0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,X0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,Z0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:wp,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Ip,alphatest_fragment:Pp,alphatest_pars_fragment:Lp,aomap_fragment:Dp,aomap_pars_fragment:Np,batching_pars_vertex:Up,batching_vertex:Fp,begin_vertex:Op,beginnormal_vertex:Bp,bsdfs:kp,iridescence_fragment:zp,bumpmap_pars_fragment:Hp,clipping_planes_fragment:Vp,clipping_planes_pars_fragment:Gp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:qp,color_pars_fragment:Yp,color_pars_vertex:Kp,color_vertex:Zp,common:jp,cube_uv_reflection_fragment:Jp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Qp,displacementmap_vertex:em,emissivemap_fragment:tm,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:om,envmap_pars_fragment:am,envmap_pars_vertex:cm,envmap_physical_pars_fragment:ym,envmap_vertex:lm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:xm,lights_pars_begin:_m,lights_toon_fragment:vm,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:Em,lights_physical_pars_fragment:Am,lights_fragment_begin:Tm,lights_fragment_maps:wm,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Pm,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:km,morphcolor_vertex:zm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:Ym,normal_vertex:Km,normalmap_pars_fragment:Zm,clearcoat_normal_fragment_begin:jm,clearcoat_normal_fragment_maps:Jm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Qm,opaque_fragment:e0,packing:t0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:o0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:c0,shadowmap_pars_vertex:l0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:x0,tonemapping_fragment:_0,tonemapping_pars_fragment:y0,transmission_fragment:v0,transmission_pars_fragment:M0,uv_pars_fragment:b0,uv_pars_vertex:S0,uv_vertex:E0,worldpos_vertex:A0,background_vert:T0,background_frag:w0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:I0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distanceRGBA_vert:N0,distanceRGBA_frag:U0,equirect_vert:F0,equirect_frag:O0,linedashed_vert:B0,linedashed_frag:k0,meshbasic_vert:z0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:W0,meshmatcap_frag:X0,meshnormal_vert:q0,meshnormal_frag:Y0,meshphong_vert:K0,meshphong_frag:Z0,meshphysical_vert:j0,meshphysical_frag:J0,meshtoon_vert:$0,meshtoon_frag:Q0,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Ln={basic:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Zt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Zt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Zt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Zt([Ee.points,Ee.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Zt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Zt([Ee.common,Ee.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Zt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Zt([Ee.sprite,Ee.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Zt([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Zt([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ln.physical={uniforms:Zt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var eo={r:0,b:0,g:0},Ni=new pn,og=new Ve;function ag(i,e,t,n,s,r,o){let a=new We(0),c=r===!0?0:1,l,u,h=null,f=0,g=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function x(y){let M=!1,b=m(y);b===null?d(a,c):b&&b.isColor&&(d(b,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){let b=m(M);b&&(b.isCubeTexture||b.mapping===qo)?(u===void 0&&(u=new Xt(new pr(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ps(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ni.copy(M.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(og.makeRotationFromEuler(Ni)),u.material.toneMapped=st.getTransfer(b.colorSpace)!==mt,(h!==b||f!==b.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,g=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Xt(new Ro(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ps(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=st.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,g=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,M){y.getRGB(eo,ff(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:p}}function cg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,E,B,O,L){let k=!1,U=h(O,B,E);r!==U&&(r=U,l(r.object)),k=g(v,O,B,L),k&&m(v,O,B,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,b(v,E,B,O),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,E,B){let O=B.wireframe===!0,L=n[v.id];L===void 0&&(L={},n[v.id]=L);let k=L[E.id];k===void 0&&(k={},L[E.id]=k);let U=k[O];return U===void 0&&(U=f(c()),k[O]=U),U}function f(v){let E=[],B=[],O=[];for(let L=0;L<t;L++)E[L]=0,B[L]=0,O[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:B,attributeDivisors:O,object:v,attributes:{},index:null}}function g(v,E,B,O){let L=r.attributes,k=E.attributes,U=0,J=B.getAttributes();for(let W in J)if(J[W].location>=0){let de=L[W],xe=k[W];if(xe===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(xe=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(xe=v.instanceColor)),de===void 0||de.attribute!==xe||xe&&de.data!==xe.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function m(v,E,B,O){let L={},k=E.attributes,U=0,J=B.getAttributes();for(let W in J)if(J[W].location>=0){let de=k[W];de===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));let xe={};xe.attribute=de,de&&de.data&&(xe.data=de.data),L[W]=xe,U++}r.attributes=L,r.attributesNum=U,r.index=O}function x(){let v=r.newAttributes;for(let E=0,B=v.length;E<B;E++)v[E]=0}function p(v){d(v,0)}function d(v,E){let B=r.newAttributes,O=r.enabledAttributes,L=r.attributeDivisors;B[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),L[v]!==E&&(i.vertexAttribDivisor(v,E),L[v]=E)}function y(){let v=r.newAttributes,E=r.enabledAttributes;for(let B=0,O=E.length;B<O;B++)E[B]!==v[B]&&(i.disableVertexAttribArray(B),E[B]=0)}function M(v,E,B,O,L,k,U){U===!0?i.vertexAttribIPointer(v,E,B,L,k):i.vertexAttribPointer(v,E,B,O,L,k)}function b(v,E,B,O){x();let L=O.attributes,k=B.getAttributes(),U=E.defaultAttributeValues;for(let J in k){let W=k[J];if(W.location>=0){let ee=L[J];if(ee===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(ee=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(ee=v.instanceColor)),ee!==void 0){let de=ee.normalized,xe=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let Re=ue.buffer,q=ue.type,$=ue.bytesPerElement,ce=q===i.INT||q===i.UNSIGNED_INT||ee.gpuType===gl;if(ee.isInterleavedBufferAttribute){let le=ee.data,Ne=le.stride,we=ee.offset;if(le.isInstancedInterleavedBuffer){for(let X=0;X<W.locationSize;X++)d(W.location+X,le.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let X=0;X<W.locationSize;X++)p(W.location+X);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let X=0;X<W.locationSize;X++)M(W.location+X,xe/W.locationSize,q,de,Ne*$,(we+xe/W.locationSize*X)*$,ce)}else{if(ee.isInstancedBufferAttribute){for(let le=0;le<W.locationSize;le++)d(W.location+le,ee.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let le=0;le<W.locationSize;le++)p(W.location+le);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let le=0;le<W.locationSize;le++)M(W.location+le,xe/W.locationSize,q,de,xe*$,xe/W.locationSize*le*$,ce)}}else if(U!==void 0){let de=U[J];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(W.location,de);break;case 3:i.vertexAttrib3fv(W.location,de);break;case 4:i.vertexAttrib4fv(W.location,de);break;default:i.vertexAttrib1fv(W.location,de)}}}}y()}function R(){I();for(let v in n){let E=n[v];for(let B in E){let O=E[B];for(let L in O)u(O[L].object),delete O[L];delete E[B]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let B in E){let O=E[B];for(let L in O)u(O[L].object),delete O[L];delete E[B]}delete n[v.id]}function w(v){for(let E in n){let B=n[E];if(B[v.id]===void 0)continue;let O=B[v.id];for(let L in O)u(O[L].object),delete O[L];delete B[v.id]}}function I(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:F,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function lg(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let g=0;for(let m=0;m<h;m++)g+=u[m];t.update(g,n,1)}function c(l,u,h,f){if(h===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{g.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x];for(let x=0;x<f.length;x++)t.update(m,n,f[x])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let I=w===Er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Zn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Rn&&!I)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let w=e.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:R,maxSamples:T}}function ug(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let g=h.length!==0||f||n!==0||s;return s=f,n=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,g){let m=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||r&&!p)r?u(null):l();else{let y=r?0:n,M=y*4,b=d.clippingState||null;c.value=b,b=u(m,f,M,g);for(let R=0;R!==M;++R)b[R]=t[R];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,g,m){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let d=g+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,b=g;M!==x;++M,b+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function fg(i){let e=new WeakMap;function t(o,a){return a===fc?o.mapping=Ss:a===dc&&(o.mapping=Es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fc||a===dc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ls=class extends To{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,ou=[.125,.215,.35,.446,.526,.582],ki=20,qa=new Ls,au=new We,Ya=null,Ka=0,Za=0,ja=!1,Fi=(1+Math.sqrt(5))/2,ps=1/Fi,cu=[new D(-Fi,ps,0),new D(Fi,ps,0),new D(-ps,0,Fi),new D(ps,0,Fi),new D(0,Fi,-ps),new D(0,Fi,ps),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Co=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,Ka,Za),this._renderer.xr.enabled=ja,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Er,format:fn,colorSpace:Lt,depthBuffer:!1},s=lu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(r)),this._blurMaterial=pg(r,e,t)}return s}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,s){let a=new Et(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(au),u.toneMapping=_i,u.autoClear=!1;let g=new Un({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),m=new Xt(new pr,g),x=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,x=!0):(g.color.copy(au),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):y===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let M=this._cubeSize;to(s,y*M,d>2?M:0,M,M),u.setRenderTarget(s),x&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;to(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cu[(s-r-1)%cu.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xt(this._lodPlanes[s],l),f=l.uniforms,g=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*ki-1),x=r/m,p=isFinite(r)?1+Math.floor(u*x):ki;p>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ki}`);let d=[],y=0;for(let w=0;w<ki;++w){let I=w/x,F=Math.exp(-I*I/2);d.push(F),w===0?y+=F:w<p&&(y+=2*F)}for(let w=0;w<d.length;w++)d[w]=d[w]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;let b=this._sizeLods[s],R=3*b*(s>M-xs?s-M+xs:0),T=4*(this._cubeSize-b);to(t,R,T,3*b,2*b),c.setRenderTarget(t),c.render(h,qa)}};function dg(i){let e=[],t=[],n=[],s=i,r=i-xs+1+ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-xs?c=ou[o-i+xs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,m=6,x=3,p=2,d=1,y=new Float32Array(x*m*g),M=new Float32Array(p*m*g),b=new Float32Array(d*m*g);for(let T=0;T<g;T++){let w=T%3*2/3-1,I=T>2?0:-1,F=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];y.set(F,x*m*T),M.set(f,p*m*T);let v=[T,T,T,T,T,T];b.set(v,d*m*T)}let R=new mn;R.setAttribute("position",new wt(y,x)),R.setAttribute("uv",new wt(M,p)),R.setAttribute("faceIndex",new wt(b,d)),e.push(R),s>xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function lu(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function pg(i,e,t){let n=new Float32Array(ki),s=new D(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function hu(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function uu(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function mg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fc||c===dc,u=c===Ss||c===Es;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Co(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let g=a.image;return l&&g&&g.height>0||u&&g&&s(g)?(t===null&&(t=new Co(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function gg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&go("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function xg(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let p=0,d=x.length;p<d;p++)e.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let g=r.get(f);g&&(e.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let g=h.morphAttributes;for(let m in g){let x=g[m];for(let p=0,d=x.length;p<d;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(h){let f=[],g=h.index,m=h.attributes.position,x=0;if(g!==null){let y=g.array;x=g.version;for(let M=0,b=y.length;M<b;M+=3){let R=y[M+0],T=y[M+1],w=y[M+2];f.push(R,T,T,w,w,R)}}else if(m!==void 0){let y=m.array;x=m.version;for(let M=0,b=y.length/3-1;M<b;M+=3){let R=M+0,T=M+1,w=M+2;f.push(R,T,T,w,w,R)}}else return;let p=new(hf(f)?Ao:Eo)(f,1);p.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){let f=r.get(h);if(f){let g=h.index;g!==null&&f.version<g.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function _g(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,g){i.drawElements(n,g,r,f*o),t.update(g,n,1)}function l(f,g,m){m!==0&&(i.drawElementsInstanced(n,g,r,f*o,m),t.update(g,n,m))}function u(f,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,m);let p=0;for(let d=0;d<m;d++)p+=g[d];t.update(p,n,1)}function h(f,g,m,x){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,g[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(n,g,0,r,f,0,x,0,m);let d=0;for(let y=0;y<m;y++)d+=g[y];for(let y=0;y<x.length;y++)t.update(d,n,x[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,e,t){let n=new WeakMap,s=new rt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let F=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;g===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let b=a.attributes.position.count*M,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*R*4*h),w=new bo(T,b,R,h);w.type=Rn,w.needsUpdate=!0;let I=M*4;for(let v=0;v<h;v++){let E=p[v],B=d[v],O=y[v],L=b*R*4*v;for(let k=0;k<E.count;k++){let U=k*I;g===!0&&(s.fromBufferAttribute(E,k),T[L+U+0]=s.x,T[L+U+1]=s.y,T[L+U+2]=s.z,T[L+U+3]=0),m===!0&&(s.fromBufferAttribute(B,k),T[L+U+4]=s.x,T[L+U+5]=s.y,T[L+U+6]=s.z,T[L+U+7]=0),x===!0&&(s.fromBufferAttribute(O,k),T[L+U+8]=s.x,T[L+U+9]=s.y,T[L+U+10]=s.z,T[L+U+11]=O.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new it(b,R)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let x=0;x<l.length;x++)g+=l[x];let m=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mg(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Io=class extends Ot{constructor(e,t,n,s,r,o,a,c,l,u=ys){if(u!==ys&&u!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ys&&(n=Hi),n===void 0&&u===Ts&&(n=As),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=c!==void 0?c:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pf=new Ot,fu=new Io(1,1),mf=new bo,gf=new Gc,xf=new wo,du=[],pu=[],mu=new Float32Array(16),gu=new Float32Array(9),xu=new Float32Array(4);function ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zo(i,e){let t=pu[e];t===void 0&&(t=new Int32Array(e),pu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;xu.set(n),i.uniformMatrix2fv(this.addr,!1,xu),It(t,n)}}function wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;gu.set(n),i.uniformMatrix3fv(this.addr,!1,gu),It(t,n)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Ct(t,n))return;mu.set(n),i.uniformMatrix4fv(this.addr,!1,mu),It(t,n)}}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fu.compareFunction=cf,r=fu):r=pf,t.setTexture2D(e||r,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gf,s)}function kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||xf,s)}function zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mf,s)}function Hg(i){switch(i){case 5126:return bg;case 35664:return Sg;case 35665:return Eg;case 35666:return Ag;case 35674:return Tg;case 35675:return wg;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Ig;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Dg;case 36294:return Ng;case 36295:return Ug;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return zg}}function Vg(i,e){i.uniform1fv(this.addr,e)}function Gg(i,e){let t=ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Wg(i,e){let t=ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Xg(i,e){let t=ks(e,this.size,4);i.uniform4fv(this.addr,t)}function qg(i,e){let t=ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yg(i,e){let t=ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kg(i,e){let t=ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function Jg(i,e){i.uniform3iv(this.addr,e)}function $g(i,e){i.uniform4iv(this.addr,e)}function Qg(i,e){i.uniform1uiv(this.addr,e)}function ex(i,e){i.uniform2uiv(this.addr,e)}function tx(i,e){i.uniform3uiv(this.addr,e)}function nx(i,e){i.uniform4uiv(this.addr,e)}function ix(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pf,r[o])}function sx(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function rx(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||xf,r[o])}function ox(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function ax(i){switch(i){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Kg;case 5124:case 35670:return Zg;case 35667:case 35671:return jg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Qg;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}var qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hg(t.type)}},Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}},Kc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function _u(i,e){i.seq.push(e),i.map[e.id]=e}function cx(i,e,t){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),o=Ja.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){_u(t,l===void 0?new qc(a,i,e):new Yc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Kc(a),_u(t,h)),t=h}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);cx(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lx=37297,hx=0;function ux(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function fx(i){let e=st.getPrimaries(st.workingColorSpace),t=st.getPrimaries(i),n;switch(e===t?n="":e===yo&&t===_o?n="LinearDisplayP3ToLinearSRGB":e===_o&&t===yo&&(n="LinearSRGBToLinearDisplayP3"),i){case Lt:case Ko:return[n,"LinearTransferOETF"];case Tt:case Sl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function vu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(e),o)}else return s}function dx(i,e){let t=fx(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function px(i,e){let t;switch(e){case Sd:t="Linear";break;case Ed:t="Reinhard";break;case Ad:t="Cineon";break;case Sr:t="ACESFilmic";break;case wd:t="AgX";break;case Rd:t="Neutral";break;case Td:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var no=new D;function mx(){st.getLuminanceCoefficients(no);let i=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function xx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _x(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function or(i){return i!==""}function Mu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(yx,Mx)}var vx=new Map;function Mx(i,e){let t=je[e];if(t===void 0){let n=vx.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zc(t)}var bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(i){return i.replace(bx,Sx)}function Sx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===nd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ax(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Es:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Es&&(e="ENVMAP_MODE_REFRACTION"),e}function wx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case bd:e="ENVMAP_BLENDING_ADD";break}return e}function Rx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Cx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ex(t),l=Ax(t),u=Tx(t),h=wx(t),f=Rx(t),g=gx(t),m=xx(r),x=s.createProgram(),p,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(or).join(`
`),d.length>0&&(d+=`
`)):(p=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),d=[Eu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?je.tonemapping_pars_fragment:"",t.toneMapping!==_i?px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,dx("linearToOutputTexel",t.outputColorSpace),mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),o=Zc(o),o=Mu(o,t),o=bu(o,t),a=Zc(a),a=Mu(a,t),a=bu(a,t),o=Su(o),a=Su(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=y+p+o,b=y+d+a,R=yu(s,s.VERTEX_SHADER,M),T=yu(s,s.FRAGMENT_SHADER,b);s.attachShader(x,R),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(R).trim(),L=s.getShaderInfoLog(T).trim(),k=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,T);else{let J=vu(s,R,"vertex"),W=vu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+J+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||L==="")&&(U=!1);U&&(E.diagnostics={runnable:k,programLog:B,vertexShader:{log:O,prefix:p},fragmentShader:{log:L,prefix:d}})}s.deleteShader(R),s.deleteShader(T),I=new Ms(s,x),F=_x(s,x)}let I;this.getUniforms=function(){return I===void 0&&w(this),I};let F;this.getAttributes=function(){return F===void 0&&w(this),F};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,lx)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=T,this}var Ix=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jc(e),t.set(e,n)),n}},Jc=class{constructor(e){this.id=Ix++,this.code=e,this.usedTimes=0}};function Px(i,e,t,n,s,r,o){let a=new So,c=new jc,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,g=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,E,B,O,L){let k=O.fog,U=L.geometry,J=v.isMeshStandardMaterial?O.environment:null,W=(v.isMeshStandardMaterial?t:e).get(v.envMap||J),ee=W&&W.mapping===qo?W.image.height:null,de=x[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let xe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ue=xe!==void 0?xe.length:0,Re=0;U.morphAttributes.position!==void 0&&(Re=1),U.morphAttributes.normal!==void 0&&(Re=2),U.morphAttributes.color!==void 0&&(Re=3);let q,$,ce,le;if(de){let zt=Ln[de];q=zt.vertexShader,$=zt.fragmentShader}else q=v.vertexShader,$=v.fragmentShader,c.update(v),ce=c.getVertexShaderID(v),le=c.getFragmentShaderID(v);let Ne=i.getRenderTarget(),we=L.isInstancedMesh===!0,X=L.isBatchedMesh===!0,ye=!!v.map,Q=!!v.matcap,C=!!W,Ke=!!v.aoMap,pe=!!v.lightMap,me=!!v.bumpMap,ie=!!v.normalMap,De=!!v.displacementMap,Me=!!v.emissiveMap,S=!!v.metalnessMap,_=!!v.roughnessMap,P=v.anisotropy>0,V=v.clearcoat>0,K=v.dispersion>0,G=v.iridescence>0,he=v.sheen>0,ne=v.transmission>0,ve=P&&!!v.anisotropyMap,Ze=V&&!!v.clearcoatMap,re=V&&!!v.clearcoatNormalMap,Ae=V&&!!v.clearcoatRoughnessMap,se=G&&!!v.iridescenceMap,Le=G&&!!v.iridescenceThicknessMap,ge=he&&!!v.sheenColorMap,Oe=he&&!!v.sheenRoughnessMap,Ue=!!v.specularMap,tt=!!v.specularColorMap,N=!!v.specularIntensityMap,Se=ne&&!!v.transmissionMap,j=ne&&!!v.thicknessMap,te=!!v.gradientMap,Te=!!v.alphaMap,Ce=v.alphaTest>0,Qe=!!v.alphaHash,ht=!!v.extensions,Nt=_i;v.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let nt={shaderID:de,shaderType:v.type,shaderName:v.name,vertexShader:q,fragmentShader:$,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:X,batchingColor:X&&L._colorsTexture!==null,instancing:we,instancingColor:we&&L.instanceColor!==null,instancingMorph:we&&L.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:Lt,alphaToCoverage:!!v.alphaToCoverage,map:ye,matcap:Q,envMap:C,envMapMode:C&&W.mapping,envMapCubeUVHeight:ee,aoMap:Ke,lightMap:pe,bumpMap:me,normalMap:ie,displacementMap:g&&De,emissiveMap:Me,normalMapObjectSpace:ie&&v.normalMapType===Dd,normalMapTangentSpace:ie&&v.normalMapType===af,metalnessMap:S,roughnessMap:_,anisotropy:P,anisotropyMap:ve,clearcoat:V,clearcoatMap:Ze,clearcoatNormalMap:re,clearcoatRoughnessMap:Ae,dispersion:K,iridescence:G,iridescenceMap:se,iridescenceThicknessMap:Le,sheen:he,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:Ue,specularColorMap:tt,specularIntensityMap:N,transmission:ne,transmissionMap:Se,thicknessMap:j,gradientMap:te,opaque:v.transparent===!1&&v.blending===_s&&v.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Qe,combine:v.combine,mapUv:ye&&p(v.map.channel),aoMapUv:Ke&&p(v.aoMap.channel),lightMapUv:pe&&p(v.lightMap.channel),bumpMapUv:me&&p(v.bumpMap.channel),normalMapUv:ie&&p(v.normalMap.channel),displacementMapUv:De&&p(v.displacementMap.channel),emissiveMapUv:Me&&p(v.emissiveMap.channel),metalnessMapUv:S&&p(v.metalnessMap.channel),roughnessMapUv:_&&p(v.roughnessMap.channel),anisotropyMapUv:ve&&p(v.anisotropyMap.channel),clearcoatMapUv:Ze&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:re&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(v.sheenRoughnessMap.channel),specularMapUv:Ue&&p(v.specularMap.channel),specularColorMapUv:tt&&p(v.specularColorMap.channel),specularIntensityMapUv:N&&p(v.specularIntensityMap.channel),transmissionMapUv:Se&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:Te&&p(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ie||P),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(ye||Te),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:L.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Re,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:ye&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Tn,flipSided:v.side===Jt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ht&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&v.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function y(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)E.push(B),E.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(M(E,v),b(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function M(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function b(v,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),v.push(a.mask)}function R(v){let E=x[v.type],B;if(E){let O=Ln[E];B=Mp.clone(O.uniforms)}else B=v.uniforms;return B}function T(v,E){let B;for(let O=0,L=u.length;O<L;O++){let k=u[O];if(k.cacheKey===E){B=k,++B.usedTimes;break}}return B===void 0&&(B=new Cx(i,E,v,r),u.push(B)),B}function w(v){if(--v.usedTimes===0){let E=u.indexOf(v);u[E]=u[u.length-1],u.pop(),v.destroy()}}function I(v){c.remove(v)}function F(){c.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:R,acquireProgram:T,releaseProgram:w,releaseShaderCache:I,programs:u,dispose:F}}function Lx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Au(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,g,m,x,p){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:g,groupOrder:m,renderOrder:h.renderOrder,z:x,group:p},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=g,d.groupOrder=m,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function a(h,f,g,m,x,p){let d=o(h,f,g,m,x,p);g.transmission>0?n.push(d):g.transparent===!0?s.push(d):t.push(d)}function c(h,f,g,m,x,p){let d=o(h,f,g,m,x,p);g.transmission>0?n.unshift(d):g.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||Dx),n.length>1&&n.sort(f||Au),s.length>1&&s.sort(f||Au)}function u(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Nx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Tu,i.set(n,[o])):s>=r.length?(o=new Tu,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Fx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ox=0;function Bx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kx(i){let e=new Ux,t=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new Ve,o=new Ve;function a(l){let u=0,h=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let g=0,m=0,x=0,p=0,d=0,y=0,M=0,b=0,R=0,T=0,w=0;l.sort(Bx);for(let F=0,v=l.length;F<v;F++){let E=l[F],B=E.color,O=E.intensity,L=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=B.r*O,h+=B.g*O,f+=B.b*O;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],O);w++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let J=E.shadow,W=t.get(E);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=E.shadow.matrix,y++}n.directional[g]=U,g++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(B).multiplyScalar(O),U.distance=L,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[x]=U;let J=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,J.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=J.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=k,b++}x++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(B).multiplyScalar(O),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=U,p++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let J=E.shadow,W=t.get(E);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=E.shadow.matrix,M++}n.point[m]=U,m++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(O),U.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[d]=U,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==g||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==d||I.numDirectionalShadows!==y||I.numPointShadows!==M||I.numSpotShadows!==b||I.numSpotMaps!==R||I.numLightProbes!==w)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=p,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,I.directionalLength=g,I.pointLength=m,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=d,I.numDirectionalShadows=y,I.numPointShadows=M,I.numSpotShadows=b,I.numSpotMaps=R,I.numLightProbes=w,n.version=Ox++)}function c(l,u){let h=0,f=0,g=0,m=0,x=0,p=u.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let M=l[d];if(M.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(M.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let b=n.rectArea[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function wu(i){let e=new kx(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function zx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new wu(i),e.set(s,[a])):r>=o.length?(a=new wu(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $c=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qc=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`;function Gx(i,e,t){let n=new mr,s=new it,r=new it,o=new rt,a=new $c({depthPacking:Ld}),c=new Qc,l={},u=t.maxTextureSize,h={[Nn]:Jt,[Jt]:Nn,[Tn]:Tn},f=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let m=new mn;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let d=this.type;this.render=function(T,w,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let F=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),B=i.state;B.setBlending(xi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=d!==Xn&&this.type===Xn,L=d===Xn&&this.type!==Xn;for(let k=0,U=T.length;k<U;k++){let J=T[k],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ee=W.getFrameExtents();if(s.multiply(ee),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,W.mapSize.y=r.y)),W.map===null||O===!0||L===!0){let xe=this.type!==Xn?{minFilter:Wt,magFilter:Wt}:{};W.map!==null&&W.map.dispose(),W.map=new jn(s.x,s.y,xe),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let de=W.getViewportCount();for(let xe=0;xe<de;xe++){let ue=W.getViewport(xe);o.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),B.viewport(o),W.updateMatrices(J,xe),n=W.getFrustum(),b(w,I,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Xn&&y(W,I),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(F,v,E)};function y(T,w){let I=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new jn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,I,f,x,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,I,g,x,null)}function M(T,w,I,F){let v=null,E=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)v=E;else if(v=I.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let B=v.uuid,O=w.uuid,L=l[B];L===void 0&&(L={},l[B]=L);let k=L[O];k===void 0&&(k=v.clone(),L[O]=k,w.addEventListener("dispose",R)),v=k}if(v.visible=w.visible,v.wireframe=w.wireframe,F===Xn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=I}return v}function b(T,w,I,F,v){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===Xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let O=e.update(T),L=T.material;if(Array.isArray(L)){let k=O.groups;for(let U=0,J=k.length;U<J;U++){let W=k[U],ee=L[W.materialIndex];if(ee&&ee.visible){let de=M(T,ee,F,v);T.onBeforeShadow(i,T,w,I,O,de,W),i.renderBufferDirect(I,null,O,de,T,W),T.onAfterShadow(i,T,w,I,O,de,W)}}}else if(L.visible){let k=M(T,L,F,v);T.onBeforeShadow(i,T,w,I,O,k,null),i.renderBufferDirect(I,null,O,k,T,null),T.onAfterShadow(i,T,w,I,O,k,null)}}let B=T.children;for(let O=0,L=B.length;O<L;O++)b(B[O],w,I,F,v)}function R(T){T.target.removeEventListener("dispose",R);for(let I in l){let F=l[I],v=T.target.uuid;v in F&&(F[v].dispose(),delete F[v])}}}var Wx={[rc]:oc,[ac]:hc,[cc]:uc,[bs]:lc,[oc]:rc,[hc]:ac,[uc]:cc,[lc]:bs};function Xx(i){function e(){let N=!1,Se=new rt,j=null,te=new rt(0,0,0,0);return{setMask:function(Te){j!==Te&&!N&&(i.colorMask(Te,Te,Te,Te),j=Te)},setLocked:function(Te){N=Te},setClear:function(Te,Ce,Qe,ht,Nt){Nt===!0&&(Te*=ht,Ce*=ht,Qe*=ht),Se.set(Te,Ce,Qe,ht),te.equals(Se)===!1&&(i.clearColor(Te,Ce,Qe,ht),te.copy(Se))},reset:function(){N=!1,j=null,te.set(-1,0,0,0)}}}function t(){let N=!1,Se=!1,j=null,te=null,Te=null;return{setReversed:function(Ce){Se=Ce},setTest:function(Ce){Ce?ce(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Ce){j!==Ce&&!N&&(i.depthMask(Ce),j=Ce)},setFunc:function(Ce){if(Se&&(Ce=Wx[Ce]),te!==Ce){switch(Ce){case rc:i.depthFunc(i.NEVER);break;case oc:i.depthFunc(i.ALWAYS);break;case ac:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=Ce}},setLocked:function(Ce){N=Ce},setClear:function(Ce){Te!==Ce&&(i.clearDepth(Ce),Te=Ce)},reset:function(){N=!1,j=null,te=null,Te=null}}}function n(){let N=!1,Se=null,j=null,te=null,Te=null,Ce=null,Qe=null,ht=null,Nt=null;return{setTest:function(nt){N||(nt?ce(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(nt){Se!==nt&&!N&&(i.stencilMask(nt),Se=nt)},setFunc:function(nt,zt,Mn){(j!==nt||te!==zt||Te!==Mn)&&(i.stencilFunc(nt,zt,Mn),j=nt,te=zt,Te=Mn)},setOp:function(nt,zt,Mn){(Ce!==nt||Qe!==zt||ht!==Mn)&&(i.stencilOp(nt,zt,Mn),Ce=nt,Qe=zt,ht=Mn)},setLocked:function(nt){N=nt},setClear:function(nt){Nt!==nt&&(i.clearStencil(nt),Nt=nt)},reset:function(){N=!1,Se=null,j=null,te=null,Te=null,Ce=null,Qe=null,ht=null,Nt=null}}}let s=new e,r=new t,o=new n,a=new WeakMap,c=new WeakMap,l={},u={},h=new WeakMap,f=[],g=null,m=!1,x=null,p=null,d=null,y=null,M=null,b=null,R=null,T=new We(0,0,0),w=0,I=!1,F=null,v=null,E=null,B=null,O=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,U=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=U>=1):J.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=U>=2);let W=null,ee={},de=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),ue=new rt().fromArray(de),Re=new rt().fromArray(xe);function q(N,Se,j,te){let Te=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(N,Ce),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<j;Qe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Se+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ce}let $={};$[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),r.setFunc(bs),pe(!1),me(Lh),ce(i.CULL_FACE),C(xi);function ce(N){l[N]!==!0&&(i.enable(N),l[N]=!0)}function le(N){l[N]!==!1&&(i.disable(N),l[N]=!1)}function Ne(N,Se){return u[N]!==Se?(i.bindFramebuffer(N,Se),u[N]=Se,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function we(N,Se){let j=f,te=!1;if(N){j=h.get(Se),j===void 0&&(j=[],h.set(Se,j));let Te=N.textures;if(j.length!==Te.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Qe=Te.length;Ce<Qe;Ce++)j[Ce]=i.COLOR_ATTACHMENT0+Ce;j.length=Te.length,te=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,te=!0);te&&i.drawBuffers(j)}function X(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let ye={[Oi]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};ye[od]=i.MIN,ye[ad]=i.MAX;let Q={[cd]:i.ZERO,[ld]:i.ONE,[hd]:i.SRC_COLOR,[ic]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[fd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[sc]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[dd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(N,Se,j,te,Te,Ce,Qe,ht,Nt,nt){if(N===xi){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),N!==id){if(N!==x||nt!==I){if((p!==Oi||M!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,M=Oi),nt)switch(N){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}d=null,y=null,b=null,R=null,T.set(0,0,0),w=0,x=N,I=nt}return}Te=Te||Se,Ce=Ce||j,Qe=Qe||te,(Se!==p||Te!==M)&&(i.blendEquationSeparate(ye[Se],ye[Te]),p=Se,M=Te),(j!==d||te!==y||Ce!==b||Qe!==R)&&(i.blendFuncSeparate(Q[j],Q[te],Q[Ce],Q[Qe]),d=j,y=te,b=Ce,R=Qe),(ht.equals(T)===!1||Nt!==w)&&(i.blendColor(ht.r,ht.g,ht.b,Nt),T.copy(ht),w=Nt),x=N,I=!1}function Ke(N,Se){N.side===Tn?le(i.CULL_FACE):ce(i.CULL_FACE);let j=N.side===Jt;Se&&(j=!j),pe(j),N.blending===_s&&N.transparent===!1?C(xi):C(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);let te=N.stencilWrite;o.setTest(te),te&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),De(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function me(N){N!==ed?(ce(i.CULL_FACE),N!==v&&(N===Lh?i.cullFace(i.BACK):N===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),v=N}function ie(N){N!==E&&(k&&i.lineWidth(N),E=N)}function De(N,Se,j){N?(ce(i.POLYGON_OFFSET_FILL),(B!==Se||O!==j)&&(i.polygonOffset(Se,j),B=Se,O=j)):le(i.POLYGON_OFFSET_FILL)}function Me(N){N?ce(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function S(N){N===void 0&&(N=i.TEXTURE0+L-1),W!==N&&(i.activeTexture(N),W=N)}function _(N,Se,j){j===void 0&&(W===null?j=i.TEXTURE0+L-1:j=W);let te=ee[j];te===void 0&&(te={type:void 0,texture:void 0},ee[j]=te),(te.type!==N||te.texture!==Se)&&(W!==j&&(i.activeTexture(j),W=j),i.bindTexture(N,Se||$[N]),te.type=N,te.texture=Se)}function P(){let N=ee[W];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(N){ue.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ue.copy(N))}function ge(N){Re.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Re.copy(N))}function Oe(N,Se){let j=c.get(Se);j===void 0&&(j=new WeakMap,c.set(Se,j));let te=j.get(N);te===void 0&&(te=i.getUniformBlockIndex(Se,N.name),j.set(N,te))}function Ue(N,Se){let te=c.get(Se).get(N);a.get(Se)!==te&&(i.uniformBlockBinding(Se,te,N.__bindingPointIndex),a.set(Se,te))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},W=null,ee={},u={},h=new WeakMap,f=[],g=null,m=!1,x=null,p=null,d=null,y=null,M=null,b=null,R=null,T=new We(0,0,0),w=0,I=!1,F=null,v=null,E=null,B=null,O=null,ue.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ce,disable:le,bindFramebuffer:Ne,drawBuffers:we,useProgram:X,setBlending:C,setMaterial:Ke,setFlipSided:pe,setCullFace:me,setLineWidth:ie,setPolygonOffset:De,setScissorTest:Me,activeTexture:S,bindTexture:_,unbindTexture:P,compressedTexImage2D:V,compressedTexImage3D:K,texImage2D:Ae,texImage3D:se,updateUBOMapping:Oe,uniformBlockBinding:Ue,texStorage2D:Ze,texStorage3D:re,texSubImage2D:G,texSubImage3D:he,compressedTexSubImage2D:ne,compressedTexSubImage3D:ve,scissor:Le,viewport:ge,reset:tt}}function Ru(i,e,t,n){let s=qx(n);switch(t){case Qu:return i*e;case tf:return i*e;case nf:return i*e*2;case yl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case sf:return i*e*2/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case ef:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(e,8)/2;case _c:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mo:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rf:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qx(i){switch(i){case Zn:case ju:return{byteLength:1,components:1};case fr:case Ju:case Er:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Hi:case gl:case Rn:return{byteLength:4,components:1};case $u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,_){return g?new OffscreenCanvas(S,_):dr("canvas")}function x(S,_,P){let V=1,K=Me(S);if((K.width>P||K.height>P)&&(V=P/Math.max(K.width,K.height)),V<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let G=Math.floor(V*K.width),he=Math.floor(V*K.height);h===void 0&&(h=m(G,he));let ne=_?m(G,he):h;return ne.width=G,ne.height=he,ne.getContext("2d").drawImage(S,0,0,G,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+G+"x"+he+")."),ne}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function p(S){return S.generateMipmaps&&S.minFilter!==Wt&&S.minFilter!==jt}function d(S){i.generateMipmap(S)}function y(S,_,P,V,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let G=_;if(_===i.RED&&(P===i.FLOAT&&(G=i.R32F),P===i.HALF_FLOAT&&(G=i.R16F),P===i.UNSIGNED_BYTE&&(G=i.R8)),_===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.R8UI),P===i.UNSIGNED_SHORT&&(G=i.R16UI),P===i.UNSIGNED_INT&&(G=i.R32UI),P===i.BYTE&&(G=i.R8I),P===i.SHORT&&(G=i.R16I),P===i.INT&&(G=i.R32I)),_===i.RG&&(P===i.FLOAT&&(G=i.RG32F),P===i.HALF_FLOAT&&(G=i.RG16F),P===i.UNSIGNED_BYTE&&(G=i.RG8)),_===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RG8UI),P===i.UNSIGNED_SHORT&&(G=i.RG16UI),P===i.UNSIGNED_INT&&(G=i.RG32UI),P===i.BYTE&&(G=i.RG8I),P===i.SHORT&&(G=i.RG16I),P===i.INT&&(G=i.RG32I)),_===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RGB8UI),P===i.UNSIGNED_SHORT&&(G=i.RGB16UI),P===i.UNSIGNED_INT&&(G=i.RGB32UI),P===i.BYTE&&(G=i.RGB8I),P===i.SHORT&&(G=i.RGB16I),P===i.INT&&(G=i.RGB32I)),_===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),P===i.UNSIGNED_INT&&(G=i.RGBA32UI),P===i.BYTE&&(G=i.RGBA8I),P===i.SHORT&&(G=i.RGBA16I),P===i.INT&&(G=i.RGBA32I)),_===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),_===i.RGBA){let he=K?xo:st.getTransfer(V);P===i.FLOAT&&(G=i.RGBA32F),P===i.HALF_FLOAT&&(G=i.RGBA16F),P===i.UNSIGNED_BYTE&&(G=he===mt?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function M(S,_){let P;return S?_===null||_===Hi||_===As?P=i.DEPTH24_STENCIL8:_===Rn?P=i.DEPTH32F_STENCIL8:_===fr&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hi||_===As?P=i.DEPTH_COMPONENT24:_===Rn?P=i.DEPTH_COMPONENT32F:_===fr&&(P=i.DEPTH_COMPONENT16),P}function b(S,_){return p(S)===!0||S.isFramebufferTexture&&S.minFilter!==Wt&&S.minFilter!==jt?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function R(S){let _=S.target;_.removeEventListener("dispose",R),w(_),_.isVideoTexture&&u.delete(_)}function T(S){let _=S.target;_.removeEventListener("dispose",T),F(_)}function w(S){let _=n.get(S);if(_.__webglInit===void 0)return;let P=S.source,V=f.get(P);if(V){let K=V[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&I(S),Object.keys(V).length===0&&f.delete(P)}n.remove(S)}function I(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let P=S.source,V=f.get(P);delete V[_.__cacheKey],o.memory.textures--}function F(S){let _=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(_.__webglFramebuffer[V]))for(let K=0;K<_.__webglFramebuffer[V].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[V][K]);else i.deleteFramebuffer(_.__webglFramebuffer[V]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[V])}else{if(Array.isArray(_.__webglFramebuffer))for(let V=0;V<_.__webglFramebuffer.length;V++)i.deleteFramebuffer(_.__webglFramebuffer[V]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let V=0;V<_.__webglColorRenderbuffer.length;V++)_.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[V]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let P=S.textures;for(let V=0,K=P.length;V<K;V++){let G=n.get(P[V]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(P[V])}n.remove(S)}let v=0;function E(){v=0}function B(){let S=v;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),v+=1,S}function O(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function L(S,_){let P=n.get(S);if(S.isVideoTexture&&ie(S),S.isRenderTargetTexture===!1&&S.version>0&&P.__version!==S.version){let V=S.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(P,S,_);return}}t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+_)}function k(S,_){let P=n.get(S);if(S.version>0&&P.__version!==S.version){Re(P,S,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+_)}function U(S,_){let P=n.get(S);if(S.version>0&&P.__version!==S.version){Re(P,S,_);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+_)}function J(S,_){let P=n.get(S);if(S.version>0&&P.__version!==S.version){q(P,S,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+_)}let W={[zi]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},ee={[Wt]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[ar]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},de={[Nd]:i.NEVER,[zd]:i.ALWAYS,[Ud]:i.LESS,[cf]:i.LEQUAL,[Fd]:i.EQUAL,[kd]:i.GEQUAL,[Od]:i.GREATER,[Bd]:i.NOTEQUAL};function xe(S,_){if(_.type===Rn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===jt||_.magFilter===ar||_.magFilter===gs||_.magFilter===Dn||_.minFilter===jt||_.minFilter===ar||_.minFilter===gs||_.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,W[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,W[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,W[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ee[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ee[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,de[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Wt||_.minFilter!==gs&&_.minFilter!==Dn||_.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ue(S,_){let P=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",R));let V=_.source,K=f.get(V);K===void 0&&(K={},f.set(V,K));let G=O(_);if(G!==S.__cacheKey){K[G]===void 0&&(K[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,P=!0),K[G].usedTimes++;let he=K[S.__cacheKey];he!==void 0&&(K[S.__cacheKey].usedTimes--,he.usedTimes===0&&I(_)),S.__cacheKey=G,S.__webglTexture=K[G].texture}return P}function Re(S,_,P){let V=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(V=i.TEXTURE_3D);let K=ue(S,_),G=_.source;t.bindTexture(V,S.__webglTexture,i.TEXTURE0+P);let he=n.get(G);if(G.version!==he.__version||K===!0){t.activeTexture(i.TEXTURE0+P);let ne=st.getPrimaries(st.workingColorSpace),ve=_.colorSpace===mi?null:st.getPrimaries(_.colorSpace),Ze=_.colorSpace===mi||ne===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let re=x(_.image,!1,s.maxTextureSize);re=De(_,re);let Ae=r.convert(_.format,_.colorSpace),se=r.convert(_.type),Le=y(_.internalFormat,Ae,se,_.colorSpace,_.isVideoTexture);xe(V,_);let ge,Oe=_.mipmaps,Ue=_.isVideoTexture!==!0,tt=he.__version===void 0||K===!0,N=G.dataReady,Se=b(_,re);if(_.isDepthTexture)Le=M(_.format===Ts,_.type),tt&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Le,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Le,re.width,re.height,0,Ae,se,null));else if(_.isDataTexture)if(Oe.length>0){Ue&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Le,Oe[0].width,Oe[0].height);for(let j=0,te=Oe.length;j<te;j++)ge=Oe[j],Ue?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ge.width,ge.height,Ae,se,ge.data):t.texImage2D(i.TEXTURE_2D,j,Le,ge.width,ge.height,0,Ae,se,ge.data);_.generateMipmaps=!1}else Ue?(tt&&t.texStorage2D(i.TEXTURE_2D,Se,Le,re.width,re.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Ae,se,re.data)):t.texImage2D(i.TEXTURE_2D,0,Le,re.width,re.height,0,Ae,se,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ue&&tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Le,Oe[0].width,Oe[0].height,re.depth);for(let j=0,te=Oe.length;j<te;j++)if(ge=Oe[j],_.format!==fn)if(Ae!==null)if(Ue){if(N)if(_.layerUpdates.size>0){let Te=Ru(ge.width,ge.height,_.format,_.type);for(let Ce of _.layerUpdates){let Qe=ge.data.subarray(Ce*Te/ge.data.BYTES_PER_ELEMENT,(Ce+1)*Te/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,Ce,ge.width,ge.height,1,Ae,Qe,0,0)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ge.width,ge.height,re.depth,Ae,ge.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Le,ge.width,ge.height,re.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,ge.width,ge.height,re.depth,Ae,se,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,Le,ge.width,ge.height,re.depth,0,Ae,se,ge.data)}else{Ue&&tt&&t.texStorage2D(i.TEXTURE_2D,Se,Le,Oe[0].width,Oe[0].height);for(let j=0,te=Oe.length;j<te;j++)ge=Oe[j],_.format!==fn?Ae!==null?Ue?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,ge.width,ge.height,Ae,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,j,Le,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,ge.width,ge.height,Ae,se,ge.data):t.texImage2D(i.TEXTURE_2D,j,Le,ge.width,ge.height,0,Ae,se,ge.data)}else if(_.isDataArrayTexture)if(Ue){if(tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Le,re.width,re.height,re.depth),N)if(_.layerUpdates.size>0){let j=Ru(re.width,re.height,_.format,_.type);for(let te of _.layerUpdates){let Te=re.data.subarray(te*j/re.data.BYTES_PER_ELEMENT,(te+1)*j/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,re.width,re.height,1,Ae,se,Te)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ae,se,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,re.width,re.height,re.depth,0,Ae,se,re.data);else if(_.isData3DTexture)Ue?(tt&&t.texStorage3D(i.TEXTURE_3D,Se,Le,re.width,re.height,re.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ae,se,re.data)):t.texImage3D(i.TEXTURE_3D,0,Le,re.width,re.height,re.depth,0,Ae,se,re.data);else if(_.isFramebufferTexture){if(tt)if(Ue)t.texStorage2D(i.TEXTURE_2D,Se,Le,re.width,re.height);else{let j=re.width,te=re.height;for(let Te=0;Te<Se;Te++)t.texImage2D(i.TEXTURE_2D,Te,Le,j,te,0,Ae,se,null),j>>=1,te>>=1}}else if(Oe.length>0){if(Ue&&tt){let j=Me(Oe[0]);t.texStorage2D(i.TEXTURE_2D,Se,Le,j.width,j.height)}for(let j=0,te=Oe.length;j<te;j++)ge=Oe[j],Ue?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,Ae,se,ge):t.texImage2D(i.TEXTURE_2D,j,Le,Ae,se,ge);_.generateMipmaps=!1}else if(Ue){if(tt){let j=Me(re);t.texStorage2D(i.TEXTURE_2D,Se,Le,j.width,j.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,se,re)}else t.texImage2D(i.TEXTURE_2D,0,Le,Ae,se,re);p(_)&&d(V),he.__version=G.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function q(S,_,P){if(_.image.length!==6)return;let V=ue(S,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+P);let G=n.get(K);if(K.version!==G.__version||V===!0){t.activeTexture(i.TEXTURE0+P);let he=st.getPrimaries(st.workingColorSpace),ne=_.colorSpace===mi?null:st.getPrimaries(_.colorSpace),ve=_.colorSpace===mi||he===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ze=_.isCompressedTexture||_.image[0].isCompressedTexture,re=_.image[0]&&_.image[0].isDataTexture,Ae=[];for(let te=0;te<6;te++)!Ze&&!re?Ae[te]=x(_.image[te],!0,s.maxCubemapSize):Ae[te]=re?_.image[te].image:_.image[te],Ae[te]=De(_,Ae[te]);let se=Ae[0],Le=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),Oe=y(_.internalFormat,Le,ge,_.colorSpace),Ue=_.isVideoTexture!==!0,tt=G.__version===void 0||V===!0,N=K.dataReady,Se=b(_,se);xe(i.TEXTURE_CUBE_MAP,_);let j;if(Ze){Ue&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Oe,se.width,se.height);for(let te=0;te<6;te++){j=Ae[te].mipmaps;for(let Te=0;Te<j.length;Te++){let Ce=j[Te];_.format!==fn?Le!==null?Ue?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,Ce.width,Ce.height,Le,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,Oe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,0,0,Ce.width,Ce.height,Le,ge,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te,Oe,Ce.width,Ce.height,0,Le,ge,Ce.data)}}}else{if(j=_.mipmaps,Ue&&tt){j.length>0&&Se++;let te=Me(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Oe,te.width,te.height)}for(let te=0;te<6;te++)if(re){Ue?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae[te].width,Ae[te].height,Le,ge,Ae[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Ae[te].width,Ae[te].height,0,Le,ge,Ae[te].data);for(let Te=0;Te<j.length;Te++){let Qe=j[Te].image[te].image;Ue?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,Qe.width,Qe.height,Le,ge,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,Oe,Qe.width,Qe.height,0,Le,ge,Qe.data)}}else{Ue?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Le,ge,Ae[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Le,ge,Ae[te]);for(let Te=0;Te<j.length;Te++){let Ce=j[Te];Ue?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,0,0,Le,ge,Ce.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Te+1,Oe,Le,ge,Ce.image[te])}}}p(_)&&d(i.TEXTURE_CUBE_MAP),G.__version=K.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function $(S,_,P,V,K,G){let he=r.convert(P.format,P.colorSpace),ne=r.convert(P.type),ve=y(P.internalFormat,he,ne,P.colorSpace);if(!n.get(_).__hasExternalTextures){let re=Math.max(1,_.width>>G),Ae=Math.max(1,_.height>>G);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,G,ve,re,Ae,_.depth,0,he,ne,null):t.texImage2D(K,G,ve,re,Ae,0,he,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),me(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,K,n.get(P).__webglTexture,0,pe(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,K,n.get(P).__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(S,_,P){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let V=_.depthTexture,K=V&&V.isDepthTexture?V.type:null,G=M(_.stencilBuffer,K),he=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=pe(_);me(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,G,_.width,_.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,G,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,G,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,S)}else{let V=_.textures;for(let K=0;K<V.length;K++){let G=V[K],he=r.convert(G.format,G.colorSpace),ne=r.convert(G.type),ve=y(G.internalFormat,he,ne,G.colorSpace),Ze=pe(_);P&&me(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,ve,_.width,_.height):me(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,ve,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ve,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),L(_.depthTexture,0);let V=n.get(_.depthTexture).__webglTexture,K=pe(_);if(_.depthTexture.format===ys)me(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(_.depthTexture.format===Ts)me(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ne(S){let _=n.get(S),P=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let V=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),V){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,V.removeEventListener("dispose",K)};V.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=V}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");le(_.__webglFramebuffer,S)}else if(P){_.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[V]),_.__webglDepthbuffer[V]===void 0)_.__webglDepthbuffer[V]=i.createRenderbuffer(),ce(_.__webglDepthbuffer[V],S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,G)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ce(_.__webglDepthbuffer,S,!1);else{let V=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(S,_,P){let V=n.get(S);_!==void 0&&$(V.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Ne(S)}function X(S){let _=S.texture,P=n.get(S),V=n.get(_);S.addEventListener("dispose",T);let K=S.textures,G=S.isWebGLCubeRenderTarget===!0,he=K.length>1;if(he||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=_.version,o.memory.textures++),G){P.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer[ne]=[];for(let ve=0;ve<_.mipmaps.length;ve++)P.__webglFramebuffer[ne][ve]=i.createFramebuffer()}else P.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){P.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)P.__webglFramebuffer[ne]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(he)for(let ne=0,ve=K.length;ne<ve;ne++){let Ze=n.get(K[ne]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&me(S)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let ne=0;ne<K.length;ne++){let ve=K[ne];P.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[ne]);let Ze=r.convert(ve.format,ve.colorSpace),re=r.convert(ve.type),Ae=y(ve.internalFormat,Ze,re,ve.colorSpace,S.isXRRenderTarget===!0),se=pe(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,P.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(P.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),xe(i.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)$(P.__webglFramebuffer[ne][ve],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve);else $(P.__webglFramebuffer[ne],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let ne=0,ve=K.length;ne<ve;ne++){let Ze=K[ne],re=n.get(Ze);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),xe(i.TEXTURE_2D,Ze),$(P.__webglFramebuffer,S,Ze,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,0),p(Ze)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ne=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,V.__webglTexture),xe(ne,_),_.mipmaps&&_.mipmaps.length>0)for(let ve=0;ve<_.mipmaps.length;ve++)$(P.__webglFramebuffer[ve],S,_,i.COLOR_ATTACHMENT0,ne,ve);else $(P.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,ne,0);p(_)&&d(ne),t.unbindTexture()}S.depthBuffer&&Ne(S)}function ye(S){let _=S.textures;for(let P=0,V=_.length;P<V;P++){let K=_[P];if(p(K)){let G=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,he=n.get(K).__webglTexture;t.bindTexture(G,he),d(G),t.unbindTexture()}}}let Q=[],C=[];function Ke(S){if(S.samples>0){if(me(S)===!1){let _=S.textures,P=S.width,V=S.height,K=i.COLOR_BUFFER_BIT,G=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(S),ne=_.length>1;if(ne)for(let ve=0;ve<_.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ve]);let Ze=n.get(_[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,P,V,0,0,P,V,K,i.NEAREST),c===!0&&(Q.length=0,C.length=0,Q.push(i.COLOR_ATTACHMENT0+ve),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Q.push(G),C.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<_.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,he.__webglColorRenderbuffer[ve]);let Ze=n.get(_[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function pe(S){return Math.min(s.maxSamples,S.samples)}function me(S){let _=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ie(S){let _=o.render.frame;u.get(S)!==_&&(u.set(S,_),S.update())}function De(S,_){let P=S.colorSpace,V=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||P!==Lt&&P!==mi&&(st.getTransfer(P)===mt?(V!==fn||K!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),_}function Me(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=E,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=U,this.setTextureCube=J,this.rebindTextures=we,this.setupRenderTarget=X,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=$,this.useMultisampledRTT=me}function Kx(i,e){function t(n,s=mi){let r,o=st.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.BYTE;if(n===Ju)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Er)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ef)return i.RGB;if(n===fn)return i.RGBA;if(n===tf)return i.LUMINANCE;if(n===nf)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===sf)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===yc||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===yc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===Ec||n===Ac||n===Tc||n===wc||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===Uc||n===Fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rf||n===Oc||n===Bc||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var el=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),d=this._getHandJoint(l,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,m=.005;l.inputState.pinching&&f>g+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=g-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Ot,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:jx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Ro(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,g=null,m=null,x=new tl,p=t.getContextAttributes(),d=null,y=null,M=[],b=[],R=new it,T=null,w=new Et;w.layers.enable(1),w.viewport=new rt;let I=new Et;I.layers.enable(2),I.viewport=new rt;let F=[w,I],v=new el;v.layers.enable(1),v.layers.enable(2);let E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=M[q];return $===void 0&&($=new hr,M[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=M[q];return $===void 0&&($=new hr,M[q]=$),$.getGripSpace()},this.getHand=function(q){let $=M[q];return $===void 0&&($=new hr,M[q]=$),$.getHandSpace()};function O(q){let $=b.indexOf(q.inputSource);if($===-1)return;let ce=M[$];ce!==void 0&&(ce.update(q.inputSource,q.frame,l||o),ce.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let q=0;q<M.length;q++){let $=b[q];$!==null&&(b[q]=null,M[q].disconnect($))}E=null,B=null,x.reset(),e.setRenderTarget(d),g=null,f=null,h=null,s=null,y=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(R),s.renderState.layers===void 0){let $={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new jn(g.framebufferWidth,g.framebufferHeight,{format:fn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let $=null,ce=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=p.stencil?Ts:ys,ce=p.stencil?As:Hi);let Ne={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new jn(f.textureWidth,f.textureHeight,{format:fn,type:Zn,depthTexture:new Io(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(q){for(let $=0;$<q.removed.length;$++){let ce=q.removed[$],le=b.indexOf(ce);le>=0&&(b[le]=null,M[le].disconnect(ce))}for(let $=0;$<q.added.length;$++){let ce=q.added[$],le=b.indexOf(ce);if(le===-1){for(let we=0;we<M.length;we++)if(we>=b.length){b.push(ce),le=we;break}else if(b[we]===null){b[we]=ce,le=we;break}if(le===-1)break}let Ne=M[le];Ne&&Ne.connect(ce)}}let U=new D,J=new D;function W(q,$,ce){U.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(ce.matrixWorld);let le=U.distanceTo(J),Ne=$.projectionMatrix.elements,we=ce.projectionMatrix.elements,X=Ne[14]/(Ne[10]-1),ye=Ne[14]/(Ne[10]+1),Q=(Ne[9]+1)/Ne[5],C=(Ne[9]-1)/Ne[5],Ke=(Ne[8]-1)/Ne[0],pe=(we[8]+1)/we[0],me=X*Ke,ie=X*pe,De=le/(-Ke+pe),Me=De*-Ke;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Me),q.translateZ(De),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ne[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let S=X+De,_=ye+De,P=me-Me,V=ie+(le-Me),K=Q*ye/_*S,G=C*ye/_*S;q.projectionMatrix.makePerspective(P,V,K,G,S,_),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ee(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,ce=q.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),v.near=I.near=w.near=$,v.far=I.far=w.far=ce,(E!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,B=v.far);let le=q.parent,Ne=v.cameras;ee(v,le);for(let we=0;we<Ne.length;we++)ee(Ne[we],le);Ne.length===2?W(v,w,I):v.projectionMatrix.copy(w.projectionMatrix),de(q,v,le)};function de(q,$,ce){ce===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(ce.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Cs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&g===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let xe=null;function ue(q,$){if(u=$.getViewerPose(l||o),m=$,u!==null){let ce=u.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let le=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,le=!0);for(let we=0;we<ce.length;we++){let X=ce[we],ye=null;if(g!==null)ye=g.getViewport(X);else{let C=h.getViewSubImage(f,X);ye=C.viewport,we===0&&(e.setRenderTargetTextures(y,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(y))}let Q=F[we];Q===void 0&&(Q=new Et,Q.layers.enable(we),Q.viewport=new rt,F[we]=Q),Q.matrix.fromArray(X.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(X.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ye.x,ye.y,ye.width,ye.height),we===0&&(v.matrix.copy(Q.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),le===!0&&v.cameras.push(Q)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let we=h.getDepthInformation(ce[0]);we&&we.isValid&&we.texture&&x.init(e,we,s.renderState)}}for(let ce=0;ce<M.length;ce++){let le=b[ce],Ne=M[ce];le!==null&&Ne!==void 0&&Ne.update(le,$,l||o)}xe&&xe(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let Re=new df;Re.setAnimationLoop(ue),this.setAnimationLoop=function(q){xe=q},this.dispose=function(){}}},Ui=new pn,$x=new Ve;function Qx(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,ff(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,M,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&g(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),m(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,y,M):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Jt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Jt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=e.get(d),M=y.envMap,b=y.envMapRotation;M&&(p.envMap.value=M,Ui.copy(b),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),p.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(Ui)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,y,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,y){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Jt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let y=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function e_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let b=M.program;n.uniformBlockBinding(y,b)}function l(y,M){let b=s[y.id];b===void 0&&(m(y),b=u(y),s[y.id]=b,y.addEventListener("dispose",p));let R=M.program;n.updateUBOMapping(y,R);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let M=h();y.__bindingPointIndex=M;let b=i.createBuffer(),R=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,w=b.length;T<w;T++){let I=Array.isArray(b[T])?b[T]:[b[T]];for(let F=0,v=I.length;F<v;F++){let E=I[F];if(g(E,T,F,R)===!0){let B=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],L=0;for(let k=0;k<O.length;k++){let U=O[k],J=x(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,B+L,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(y,M,b,R){let T=y.value,w=M+"_"+b;if(R[w]===void 0)return typeof T=="number"||typeof T=="boolean"?R[w]=T:R[w]=T.clone(),!0;{let I=R[w];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return R[w]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(y){let M=y.uniforms,b=0,R=16;for(let w=0,I=M.length;w<I;w++){let F=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,E=F.length;v<E;v++){let B=F[v],O=Array.isArray(B.value)?B.value:[B.value];for(let L=0,k=O.length;L<k;L++){let U=O[L],J=x(U),W=b%R,ee=W%J.boundary,de=W+ee;b+=ee,de!==0&&R-de<J.storage&&(b+=R-de),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=J.storage}}}let T=b%R;return T>0&&(b+=R-T),y.__size=b,y.__cache={},this}function x(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ds=class{constructor(e={}){let{canvas:t=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),m=new Int32Array(4),x=null,p=null,d=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=_i,this.toneMappingExposure=1;let M=this,b=!1,R=0,T=0,w=null,I=-1,F=null,v=new rt,E=new rt,B=null,O=new We(0),L=0,k=t.width,U=t.height,J=1,W=null,ee=null,de=new rt(0,0,k,U),xe=new rt(0,0,k,U),ue=!1,Re=new mr,q=!1,$=!1,ce=new Ve,le=new Ve,Ne=new D,we=new rt,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Q(){return w===null?J:1}let C=n;function Ke(A,z){return t.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),C===null){let z="webgl2";if(C=Ke(z,A),C===null)throw Ke(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let pe,me,ie,De,Me,S,_,P,V,K,G,he,ne,ve,Ze,re,Ae,se,Le,ge,Oe,Ue,tt,N;function Se(){pe=new gg(C),pe.init(),Ue=new Kx(C,pe),me=new hg(C,pe,e,Ue),ie=new Xx(C),me.reverseDepthBuffer&&ie.buffers.depth.setReversed(!0),De=new yg(C),Me=new Lx,S=new Yx(C,pe,ie,Me,me,Ue,De),_=new fg(M),P=new mg(M),V=new Tp(C),tt=new cg(C,V),K=new xg(C,V,De,tt),G=new Mg(C,K,V,De),Le=new vg(C,me,S),re=new ug(Me),he=new Px(M,_,P,pe,me,tt,re),ne=new Qx(M,Me),ve=new Nx,Ze=new zx(pe),se=new ag(M,_,P,ie,G,f,c),Ae=new Gx(M,G,me),N=new e_(C,De,me,ie),ge=new lg(C,pe,De),Oe=new _g(C,pe,De),De.programs=he.programs,M.capabilities=me,M.extensions=pe,M.properties=Me,M.renderLists=ve,M.shadowMap=Ae,M.state=ie,M.info=De}Se();let j=new nl(M,C);this.xr=j,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(k,U,!1))},this.getSize=function(A){return A.set(k,U)},this.setSize=function(A,z,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,U=z,t.width=Math.floor(A*J),t.height=Math.floor(z*J),Y===!0&&(t.style.width=A+"px",t.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(k*J,U*J).floor()},this.setDrawingBufferSize=function(A,z,Y){k=A,U=z,J=Y,t.width=Math.floor(A*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(v)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,z,Y,Z){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,z,Y,Z),ie.viewport(v.copy(de).multiplyScalar(J).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,z,Y,Z){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,z,Y,Z),ie.scissor(E.copy(xe).multiplyScalar(J).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){ie.setScissorTest(ue=A)},this.setOpaqueSort=function(A){W=A},this.setTransparentSort=function(A){ee=A},this.getClearColor=function(A){return A.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor.apply(se,arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha.apply(se,arguments)},this.clear=function(A=!0,z=!0,Y=!0){let Z=0;if(A){let H=!1;if(w!==null){let _e=w.texture.format;H=_e===bl||_e===Ml||_e===vl}if(H){let _e=w.texture.type,Ie=_e===Zn||_e===Hi||_e===fr||_e===As||_e===xl||_e===_l,Fe=se.getClearColor(),ke=se.getClearAlpha(),Ge=Fe.r,Ye=Fe.g,ze=Fe.b;Ie?(g[0]=Ge,g[1]=Ye,g[2]=ze,g[3]=ke,C.clearBufferuiv(C.COLOR,0,g)):(m[0]=Ge,m[1]=Ye,m[2]=ze,m[3]=ke,C.clearBufferiv(C.COLOR,0,m))}else Z|=C.COLOR_BUFFER_BIT}z&&(Z|=C.DEPTH_BUFFER_BIT,C.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&(Z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ve.dispose(),Ze.dispose(),Me.dispose(),_.dispose(),P.dispose(),G.dispose(),tt.dispose(),N.dispose(),he.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ri),j.removeEventListener("sessionend",Ci),ln.stop()};function te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=De.autoReset,z=Ae.enabled,Y=Ae.autoUpdate,Z=Ae.needsUpdate,H=Ae.type;Se(),De.autoReset=A,Ae.enabled=z,Ae.autoUpdate=Y,Ae.needsUpdate=Z,Ae.type=H}function Ce(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qe(A){let z=A.target;z.removeEventListener("dispose",Qe),ht(z)}function ht(A){Nt(A),Me.remove(A)}function Nt(A){let z=Me.get(A).programs;z!==void 0&&(z.forEach(function(Y){he.releaseProgram(Y)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Y,Z,H,_e){z===null&&(z=X);let Ie=H.isMesh&&H.matrixWorld.determinant()<0,Fe=jf(A,z,Y,Z,H);ie.setMaterial(Z,Ie);let ke=Y.index,Ge=1;if(Z.wireframe===!0){if(ke=K.getWireframeAttribute(Y),ke===void 0)return;Ge=2}let Ye=Y.drawRange,ze=Y.attributes.position,ct=Ye.start*Ge,pt=(Ye.start+Ye.count)*Ge;_e!==null&&(ct=Math.max(ct,_e.start*Ge),pt=Math.min(pt,(_e.start+_e.count)*Ge)),ke!==null?(ct=Math.max(ct,0),pt=Math.min(pt,ke.count)):ze!=null&&(ct=Math.max(ct,0),pt=Math.min(pt,ze.count));let yt=pt-ct;if(yt<0||yt===1/0)return;tt.setup(H,Z,Fe,Y,ke);let $t,ot=ge;if(ke!==null&&($t=V.get(ke),ot=Oe,ot.setIndex($t)),H.isMesh)Z.wireframe===!0?(ie.setLineWidth(Z.wireframeLinewidth*Q()),ot.setMode(C.LINES)):ot.setMode(C.TRIANGLES);else if(H.isLine){let He=Z.linewidth;He===void 0&&(He=1),ie.setLineWidth(He*Q()),H.isLineSegments?ot.setMode(C.LINES):H.isLineLoop?ot.setMode(C.LINE_LOOP):ot.setMode(C.LINE_STRIP)}else H.isPoints?ot.setMode(C.POINTS):H.isSprite&&ot.setMode(C.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ot.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))ot.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,Ut=H._multiDrawCounts,at=H._multiDrawCount,bn=ke?V.get(ke).bytesPerElement:1,es=Me.get(Z).currentProgram.getUniforms();for(let Qt=0;Qt<at;Qt++)es.setValue(C,"_gl_DrawID",Qt),ot.render(He[Qt]/bn,Ut[Qt])}else if(H.isInstancedMesh)ot.renderInstances(ct,yt,H.count);else if(Y.isInstancedBufferGeometry){let He=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,He);ot.renderInstances(ct,yt,Ut)}else ot.render(ct,yt)};function nt(A,z,Y){A.transparent===!0&&A.side===Tn&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,Fr(A,z,Y),A.side=Nn,A.needsUpdate=!0,Fr(A,z,Y),A.side=Tn):Fr(A,z,Y)}this.compile=function(A,z,Y=null){Y===null&&(Y=A),p=Ze.get(Y),p.init(z),y.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==Y&&A.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let _e=H.material;if(_e)if(Array.isArray(_e))for(let Ie=0;Ie<_e.length;Ie++){let Fe=_e[Ie];nt(Fe,Y,H),Z.add(Fe)}else nt(_e,Y,H),Z.add(_e)}),y.pop(),p=null,Z},this.compileAsync=function(A,z,Y=null){let Z=this.compile(A,z,Y);return new Promise(H=>{function _e(){if(Z.forEach(function(Ie){Me.get(Ie).currentProgram.isReady()&&Z.delete(Ie)}),Z.size===0){H(A);return}setTimeout(_e,10)}pe.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let zt=null;function Mn(A){zt&&zt(A)}function Ri(){ln.stop()}function Ci(){ln.start()}let ln=new df;ln.setAnimationLoop(Mn),typeof self<"u"&&ln.setContext(self),this.setAnimationLoop=function(A){zt=A,j.setAnimationLoop(A),A===null?ln.stop():ln.start()},j.addEventListener("sessionstart",Ri),j.addEventListener("sessionend",Ci),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,z,w),p=Ze.get(A,y.length),p.init(z),y.push(p),le.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Re.setFromProjectionMatrix(le),$=this.localClippingEnabled,q=re.init(this.clippingPlanes,$),x=ve.get(A,d.length),x.init(),d.push(x),j.enabled===!0&&j.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();_e!==null&&js(_e,z,-1/0,M.sortObjects)}js(A,z,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(W,ee),ye=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ye&&se.addToRenderList(x,A),this.info.render.frame++,q===!0&&re.beginShadows();let Y=p.state.shadowsArray;Ae.render(Y,A,z),q===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=x.opaque,H=x.transmissive;if(p.setupLights(),z.isArrayCamera){let _e=z.cameras;if(H.length>0)for(let Ie=0,Fe=_e.length;Ie<Fe;Ie++){let ke=_e[Ie];Qi(Z,H,A,ke)}ye&&se.render(A);for(let Ie=0,Fe=_e.length;Ie<Fe;Ie++){let ke=_e[Ie];Nr(x,A,ke,ke.viewport)}}else H.length>0&&Qi(Z,H,A,z),ye&&se.render(A),Nr(x,A,z);w!==null&&(S.updateMultisampleRenderTarget(w),S.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(M,A,z),tt.resetDefaultState(),I=-1,F=null,y.pop(),y.length>0?(p=y[y.length-1],q===!0&&re.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,d.pop(),d.length>0?x=d[d.length-1]:x=null};function js(A,z,Y,Z){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Re.intersectsSprite(A)){Z&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);let Ie=G.update(A),Fe=A.material;Fe.visible&&x.push(A,Ie,Fe,Y,we.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Re.intersectsObject(A))){let Ie=G.update(A),Fe=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),we.copy(Ie.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(Fe)){let ke=Ie.groups;for(let Ge=0,Ye=ke.length;Ge<Ye;Ge++){let ze=ke[Ge],ct=Fe[ze.materialIndex];ct&&ct.visible&&x.push(A,Ie,ct,Y,we.z,ze)}}else Fe.visible&&x.push(A,Ie,Fe,Y,we.z,null)}}let _e=A.children;for(let Ie=0,Fe=_e.length;Ie<Fe;Ie++)js(_e[Ie],z,Y,Z)}function Nr(A,z,Y,Z){let H=A.opaque,_e=A.transmissive,Ie=A.transparent;p.setupLightsView(Y),q===!0&&re.setGlobalState(M.clippingPlanes,Y),Z&&ie.viewport(v.copy(Z)),H.length>0&&Ur(H,z,Y),_e.length>0&&Ur(_e,z,Y),Ie.length>0&&Ur(Ie,z,Y),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Qi(A,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new jn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Er:Zn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let _e=p.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||v;_e.setSize(Ie.z,Ie.w);let Fe=M.getRenderTarget();M.setRenderTarget(_e),M.getClearColor(O),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),ye&&se.render(Y);let ke=M.toneMapping;M.toneMapping=_i;let Ge=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),q===!0&&re.setGlobalState(M.clippingPlanes,Z),Ur(A,Y,Z),S.updateMultisampleRenderTarget(_e),S.updateRenderTargetMipmap(_e),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ze=0,ct=z.length;ze<ct;ze++){let pt=z[ze],yt=pt.object,$t=pt.geometry,ot=pt.material,He=pt.group;if(ot.side===Tn&&yt.layers.test(Z.layers)){let Ut=ot.side;ot.side=Jt,ot.needsUpdate=!0,Rh(yt,Y,Z,$t,ot,He),ot.side=Ut,ot.needsUpdate=!0,Ye=!0}}Ye===!0&&(S.updateMultisampleRenderTarget(_e),S.updateRenderTargetMipmap(_e))}M.setRenderTarget(Fe),M.setClearColor(O,L),Ge!==void 0&&(Z.viewport=Ge),M.toneMapping=ke}function Ur(A,z,Y){let Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,_e=A.length;H<_e;H++){let Ie=A[H],Fe=Ie.object,ke=Ie.geometry,Ge=Z===null?Ie.material:Z,Ye=Ie.group;Fe.layers.test(Y.layers)&&Rh(Fe,z,Y,ke,Ge,Ye)}}function Rh(A,z,Y,Z,H,_e){A.onBeforeRender(M,z,Y,Z,H,_e),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(M,z,Y,Z,A,_e),H.transparent===!0&&H.side===Tn&&H.forceSinglePass===!1?(H.side=Jt,H.needsUpdate=!0,M.renderBufferDirect(Y,z,Z,H,A,_e),H.side=Nn,H.needsUpdate=!0,M.renderBufferDirect(Y,z,Z,H,A,_e),H.side=Tn):M.renderBufferDirect(Y,z,Z,H,A,_e),A.onAfterRender(M,z,Y,Z,H,_e)}function Fr(A,z,Y){z.isScene!==!0&&(z=X);let Z=Me.get(A),H=p.state.lights,_e=p.state.shadowsArray,Ie=H.state.version,Fe=he.getParameters(A,H.state,_e,z,Y),ke=he.getProgramCacheKey(Fe),Ge=Z.programs;Z.environment=A.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(A.isMeshStandardMaterial?P:_).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Qe),Ge=new Map,Z.programs=Ge);let Ye=Ge.get(ke);if(Ye!==void 0){if(Z.currentProgram===Ye&&Z.lightsStateVersion===Ie)return Ih(A,Fe),Ye}else Fe.uniforms=he.getUniforms(A),A.onBeforeCompile(Fe,M),Ye=he.acquireProgram(Fe,ke),Ge.set(ke,Ye),Z.uniforms=Fe.uniforms;let ze=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=re.uniform),Ih(A,Fe),Z.needsLights=$f(A),Z.lightsStateVersion=Ie,Z.needsLights&&(ze.ambientLightColor.value=H.state.ambient,ze.lightProbe.value=H.state.probe,ze.directionalLights.value=H.state.directional,ze.directionalLightShadows.value=H.state.directionalShadow,ze.spotLights.value=H.state.spot,ze.spotLightShadows.value=H.state.spotShadow,ze.rectAreaLights.value=H.state.rectArea,ze.ltc_1.value=H.state.rectAreaLTC1,ze.ltc_2.value=H.state.rectAreaLTC2,ze.pointLights.value=H.state.point,ze.pointLightShadows.value=H.state.pointShadow,ze.hemisphereLights.value=H.state.hemi,ze.directionalShadowMap.value=H.state.directionalShadowMap,ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ze.spotShadowMap.value=H.state.spotShadowMap,ze.spotLightMatrix.value=H.state.spotLightMatrix,ze.spotLightMap.value=H.state.spotLightMap,ze.pointShadowMap.value=H.state.pointShadowMap,ze.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ye,Z.uniformsList=null,Ye}function Ch(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Ms.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Ih(A,z){let Y=Me.get(A);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function jf(A,z,Y,Z,H){z.isScene!==!0&&(z=X),S.resetTextureUnits();let _e=z.fog,Ie=Z.isMeshStandardMaterial?z.environment:null,Fe=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Lt,ke=(Z.isMeshStandardMaterial?P:_).get(Z.envMap||Ie),Ge=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!Y.morphAttributes.position,ct=!!Y.morphAttributes.normal,pt=!!Y.morphAttributes.color,yt=_i;Z.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(yt=M.toneMapping);let $t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ot=$t!==void 0?$t.length:0,He=Me.get(Z),Ut=p.state.lights;if(q===!0&&($===!0||A!==F)){let hn=A===F&&Z.id===I;re.setState(Z,A,hn)}let at=!1;Z.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Ut.state.version||He.outputColorSpace!==Fe||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==ke||Z.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==Ye||He.morphTargets!==ze||He.morphNormals!==ct||He.morphColors!==pt||He.toneMapping!==yt||He.morphTargetsCount!==ot)&&(at=!0):(at=!0,He.__version=Z.version);let bn=He.currentProgram;at===!0&&(bn=Fr(Z,z,H));let es=!1,Qt=!1,Ma=!1,St=bn.getUniforms(),ci=He.uniforms;if(ie.useProgram(bn.program)&&(es=!0,Qt=!0,Ma=!0),Z.id!==I&&(I=Z.id,Qt=!0),es||F!==A){me.reverseDepthBuffer?(ce.copy(A.projectionMatrix),rp(ce),op(ce),St.setValue(C,"projectionMatrix",ce)):St.setValue(C,"projectionMatrix",A.projectionMatrix),St.setValue(C,"viewMatrix",A.matrixWorldInverse);let hn=St.map.cameraPosition;hn!==void 0&&hn.setValue(C,Ne.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&St.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&St.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,Qt=!0,Ma=!0)}if(H.isSkinnedMesh){St.setOptional(C,H,"bindMatrix"),St.setOptional(C,H,"bindMatrixInverse");let hn=H.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),St.setValue(C,"boneTexture",hn.boneTexture,S))}H.isBatchedMesh&&(St.setOptional(C,H,"batchingTexture"),St.setValue(C,"batchingTexture",H._matricesTexture,S),St.setOptional(C,H,"batchingIdTexture"),St.setValue(C,"batchingIdTexture",H._indirectTexture,S),St.setOptional(C,H,"batchingColorTexture"),H._colorsTexture!==null&&St.setValue(C,"batchingColorTexture",H._colorsTexture,S));let ba=Y.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&Le.update(H,Y,bn),(Qt||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,St.setValue(C,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ci.envMap.value=ke,ci.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(ci.envMapIntensity.value=z.environmentIntensity),Qt&&(St.setValue(C,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&Jf(ci,Ma),_e&&Z.fog===!0&&ne.refreshFogUniforms(ci,_e),ne.refreshMaterialUniforms(ci,Z,J,U,p.state.transmissionRenderTarget[A.id]),Ms.upload(C,Ch(He),ci,S)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ms.upload(C,Ch(He),ci,S),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&St.setValue(C,"center",H.center),St.setValue(C,"modelViewMatrix",H.modelViewMatrix),St.setValue(C,"normalMatrix",H.normalMatrix),St.setValue(C,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let hn=Z.uniformsGroups;for(let Sa=0,Qf=hn.length;Sa<Qf;Sa++){let Ph=hn[Sa];N.update(Ph,bn),N.bind(Ph,bn)}}return bn}function Jf(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function $f(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,z,Y){Me.get(A.texture).__webglTexture=z,Me.get(A.depthTexture).__webglTexture=Y;let Z=Me.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){let Y=Me.get(A);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,Y=0){w=A,R=z,T=Y;let Z=!0,H=null,_e=!1,Ie=!1;if(A){let ke=Me.get(A);if(ke.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(C.FRAMEBUFFER,null),Z=!1;else if(ke.__webglFramebuffer===void 0)S.setupRenderTarget(A);else if(ke.__hasExternalTextures)S.rebindTextures(A,Me.get(A.texture).__webglTexture,Me.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ze=A.depthTexture;if(ke.__boundDepthTexture!==ze){if(ze!==null&&Me.has(ze)&&(A.width!==ze.image.width||A.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(A)}}let Ge=A.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ie=!0);let Ye=Me.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[z])?H=Ye[z][Y]:H=Ye[z],_e=!0):A.samples>0&&S.useMultisampledRTT(A)===!1?H=Me.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?H=Ye[Y]:H=Ye,v.copy(A.viewport),E.copy(A.scissor),B=A.scissorTest}else v.copy(de).multiplyScalar(J).floor(),E.copy(xe).multiplyScalar(J).floor(),B=ue;if(ie.bindFramebuffer(C.FRAMEBUFFER,H)&&Z&&ie.drawBuffers(A,H),ie.viewport(v),ie.scissor(E),ie.setScissorTest(B),_e){let ke=Me.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,ke.__webglTexture,Y)}else if(Ie){let ke=Me.get(A.texture),Ge=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ke.__webglTexture,Y||0,Ge)}I=-1},this.readRenderTargetPixels=function(A,z,Y,Z,H,_e,Ie){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){ie.bindFramebuffer(C.FRAMEBUFFER,Fe);try{let ke=A.texture,Ge=ke.format,Ye=ke.type;if(!me.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-Z&&Y>=0&&Y<=A.height-H&&C.readPixels(z,Y,Z,H,Ue.convert(Ge),Ue.convert(Ye),_e)}finally{let ke=w!==null?Me.get(w).__webglFramebuffer:null;ie.bindFramebuffer(C.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,z,Y,Z,H,_e,Ie){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Me.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ie!==void 0&&(Fe=Fe[Ie]),Fe){let ke=A.texture,Ge=ke.format,Ye=ke.type;if(!me.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-Z&&Y>=0&&Y<=A.height-H){ie.bindFramebuffer(C.FRAMEBUFFER,Fe);let ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.bufferData(C.PIXEL_PACK_BUFFER,_e.byteLength,C.STREAM_READ),C.readPixels(z,Y,Z,H,Ue.convert(Ge),Ue.convert(Ye),0);let ct=w!==null?Me.get(w).__webglFramebuffer:null;ie.bindFramebuffer(C.FRAMEBUFFER,ct);let pt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await sp(C,pt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_e),C.deleteBuffer(ze),C.deleteSync(pt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,Y=0){A.isTexture!==!0&&(go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);let Z=Math.pow(2,-Y),H=Math.floor(A.image.width*Z),_e=Math.floor(A.image.height*Z),Ie=z!==null?z.x:0,Fe=z!==null?z.y:0;S.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,Ie,Fe,H,_e),ie.unbindTexture()},this.copyTextureToTexture=function(A,z,Y=null,Z=null,H=0){A.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,A=arguments[1],z=arguments[2],H=arguments[3]||0,Y=null);let _e,Ie,Fe,ke,Ge,Ye;Y!==null?(_e=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Fe=Y.min.x,ke=Y.min.y):(_e=A.image.width,Ie=A.image.height,Fe=0,ke=0),Z!==null?(Ge=Z.x,Ye=Z.y):(Ge=0,Ye=0);let ze=Ue.convert(z.format),ct=Ue.convert(z.type);S.setTexture2D(z,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let pt=C.getParameter(C.UNPACK_ROW_LENGTH),yt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),$t=C.getParameter(C.UNPACK_SKIP_PIXELS),ot=C.getParameter(C.UNPACK_SKIP_ROWS),He=C.getParameter(C.UNPACK_SKIP_IMAGES),Ut=A.isCompressedTexture?A.mipmaps[H]:A.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,Ut.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ut.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Fe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,H,Ge,Ye,_e,Ie,ze,ct,Ut.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,H,Ge,Ye,Ut.width,Ut.height,ze,Ut.data):C.texSubImage2D(C.TEXTURE_2D,H,Ge,Ye,_e,Ie,ze,ct,Ut),C.pixelStorei(C.UNPACK_ROW_LENGTH,pt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,$t),C.pixelStorei(C.UNPACK_SKIP_ROWS,ot),C.pixelStorei(C.UNPACK_SKIP_IMAGES,He),H===0&&z.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(A,z,Y=null,Z=null,H=0){A.isTexture!==!0&&(go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,A=arguments[2],z=arguments[3],H=arguments[4]||0);let _e,Ie,Fe,ke,Ge,Ye,ze,ct,pt,yt=A.isCompressedTexture?A.mipmaps[H]:A.image;Y!==null?(_e=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Fe=Y.max.z-Y.min.z,ke=Y.min.x,Ge=Y.min.y,Ye=Y.min.z):(_e=yt.width,Ie=yt.height,Fe=yt.depth,ke=0,Ge=0,Ye=0),Z!==null?(ze=Z.x,ct=Z.y,pt=Z.z):(ze=0,ct=0,pt=0);let $t=Ue.convert(z.format),ot=Ue.convert(z.type),He;if(z.isData3DTexture)S.setTexture3D(z,0),He=C.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)S.setTexture2DArray(z,0),He=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let Ut=C.getParameter(C.UNPACK_ROW_LENGTH),at=C.getParameter(C.UNPACK_IMAGE_HEIGHT),bn=C.getParameter(C.UNPACK_SKIP_PIXELS),es=C.getParameter(C.UNPACK_SKIP_ROWS),Qt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,yt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ke),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ge),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ye),A.isDataTexture||A.isData3DTexture?C.texSubImage3D(He,H,ze,ct,pt,_e,Ie,Fe,$t,ot,yt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(He,H,ze,ct,pt,_e,Ie,Fe,$t,yt.data):C.texSubImage3D(He,H,ze,ct,pt,_e,Ie,Fe,$t,ot,yt),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ut),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,at),C.pixelStorei(C.UNPACK_SKIP_PIXELS,bn),C.pixelStorei(C.UNPACK_SKIP_ROWS,es),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Qt),H===0&&z.generateMipmaps&&C.generateMipmap(He),ie.unbindTexture()},this.initRenderTarget=function(A){Me.get(A).__webglFramebuffer===void 0&&S.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?S.setTextureCube(A,0):A.isData3DTexture?S.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?S.setTexture2DArray(A,0):S.setTexture2D(A,0),ie.unbindTexture()},this.resetState=function(){R=0,T=0,w=null,ie.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Sl?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===Ko?"display-p3":"srgb"}};var Ns=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new D,xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),s=lt(s,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cu=new D,Iu=new rt,Pu=new rt,t_=new D,Lu=new Ve,io=new D,$a=new nn,Du=new Ve,Qa=new Is,Po=class extends Xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fh,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(s),e.ray.intersectsSphere($a)!==!1&&(Du.copy(s).invert(),Qa.copy(e.ray).applyMatrix4(Du),!(this.boundingBox!==null&&Qa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Iu.fromBufferAttribute(s.attributes.skinIndex,e),Pu.fromBufferAttribute(s.attributes.skinWeight,e),Cu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Pu.getComponent(r);if(o!==0){let a=Iu.getComponent(r);Lu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(t_.copy(Cu).applyMatrix4(Lu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},_r=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Lo=class extends Ot{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Wt,u=Wt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new Ve,n_=new Ve,Do=class i{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:n_;Nu.multiplyMatrices(a,t[r]),Nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Lo(t,e,e,fn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Vi=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ms=new Ve,Uu=new Ve,so=[],Fu=new Rt,i_=new Ve,nr=new Xt,ir=new nn,No=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),Fu.copy(e.boundingBox).applyMatrix4(ms),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ms),ir.copy(e.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),e.ray.intersectsSphere(ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),Uu.multiplyMatrices(n,ms),nr.matrixWorld=Uu,nr.raycast(e,so);for(let o=0,a=so.length;o<a;o++){let c=so[o];c.instanceId=r,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,yl,Rn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var yr=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uo=new D,Fo=new D,Ou=new Ve,sr=new Is,ro=new nn,ec=new D,Bu=new D,Us=class extends xt{constructor(e=new mn,t=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uo.fromBufferAttribute(t,s-1),Fo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uo.distanceTo(Fo);e.setAttribute("lineDistance",new dn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;Ou.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let g=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=g,p=m-1;x<p;x+=l){let d=u.getX(x),y=u.getX(x+1),M=oo(this,e,sr,c,d,y);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(m-1),p=u.getX(g),d=oo(this,e,sr,c,x,p);d&&t.push(d)}}else{let g=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=g,p=m-1;x<p;x+=l){let d=oo(this,e,sr,c,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=oo(this,e,sr,c,m-1,g);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oo(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Uo.fromBufferAttribute(o,s),Fo.fromBufferAttribute(o,r),t.distanceSqToSegment(Uo,Fo,ec,Bu)>n)return;ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:Bu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ku=new D,zu=new D,Oo=class extends Us{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ku.fromBufferAttribute(t,s),zu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ku.distanceTo(zu);e.setAttribute("lineDistance",new dn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bo=class extends Us{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vr=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hu=new Ve,il=new Is,ao=new nn,co=new D,ko=class extends xt{constructor(e=new mn,t=new vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Hu.copy(s).invert(),il.copy(e.ray).applyMatrix4(Hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let m=f,x=g;m<x;m++){let p=l.getX(m);co.fromBufferAttribute(h,p),Vu(co,p,c,s,e,t,this)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let m=f,x=g;m<x;m++)co.fromBufferAttribute(h,m),Vu(co,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vu(i,e,t,n,s,r,o){let a=il.distanceSqToPoint(i);if(a<t){let c=new D;il.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rn=class extends Fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function lo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function s_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function r_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gu(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function _f(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sl=class extends vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,a=2*t-n;break;case kh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bh:o=e,c=2*n-t;break;case kh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,g=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,d=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-g)*p+(1.5+g)*x+.5*m,b=g*p-g*x;for(let R=0;R!==a;++R)r[R]=d*o[u+R]+y*o[l+R]+M*o[c+R]+b*o[h+R];return r}},rl=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ol=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ws:t=this.InterpolantFactoryMethodDiscrete;break;case Rs:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Rs;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&s_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,g=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[g+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let g=0;g!==n;++g)t[f+g]=t[h+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Rs;var Mi=class extends gn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ws;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends gn{};zo.prototype.ValueTypeName="color";var Jn=class extends gn{};Jn.prototype.ValueTypeName="number";var al=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)ft.slerpFlat(r,0,o,l-a,o,l,c);return r}},$n=class extends gn{InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends gn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=ws;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qn=class extends gn{};Qn.prototype.ValueTypeName="vector";var Ho=class{constructor(e="",t=-1,n=[],s=Id){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Cn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(a_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=r_(c);c=Gu(c,1,u),l=Gu(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,g,m,x){if(g.length!==0){let p=[],d=[];_f(g,p,d,m),p.length!==0&&x.push(new h(f,p,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let g={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)g[f[m].morphTargets[x]]=-1;for(let x in g){let p=[],d=[];for(let y=0;y!==f[m].morphTargets.length;++y){let M=f[m];p.push(M.time),d.push(M.morphTarget===x?1:0)}s.push(new Jn(".morphTargetInfluence["+x+"]",p,d))}c=g.length*o}else{let g=".bones["+t[h].name+"]";n(Qn,g+".position",f,"pos",s),n($n,g+".quaternion",f,"rot",s),n(Qn,g+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function o_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return Qn;case"color":return zo;case"quaternion":return $n;case"bool":case"boolean":return Mi;case"string":return bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function a_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=o_(i.type);if(i.times===void 0){let t=[],n=[];_f(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},cl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let g=l[h],m=l[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return m}return null}}},c_=new cl,ei=class{constructor(e){this.manager=e!==void 0?e:c_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wn={},ll=class extends Error{constructor(e,t){super(e),this.response=t}},Mr=class extends ei{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:s});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Wn[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),g=f?parseInt(f):0,m=g!==0,x=0,p=new ReadableStream({start(d){y();function y(){h.read().then(({done:M,value:b})=>{if(M)d.close();else{x+=b.byteLength;let R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:g});for(let T=0,w=u.length;T<w;T++){let I=u[T];I.onProgress&&I.onProgress(R)}d.enqueue(b),y()}},M=>{d.error(M)})}}});return new Response(p)}else throw new ll(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,g=new TextDecoder(f);return l.arrayBuffer().then(m=>g.decode(m))}}}).then(l=>{gi.add(e,l);let u=Wn[e];delete Wn[e];for(let h=0,f=u.length;h<f;h++){let g=u[h];g.onLoad&&g.onLoad(l)}}).catch(l=>{let u=Wn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Wn[e];for(let h=0,f=u.length;h<f;h++){let g=u[h];g.onError&&g.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var hl=class extends ei{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=dr("img");function c(){u(),gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Vo=class extends ei{constructor(e){super(e)}load(e,t,n,s){let r=new Ot,o=new hl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Os=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bs=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},tc=new Ve,Wu=new D,Xu=new D,br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),tc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=class extends br{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Cs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Go=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ul}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qu=new Ve,rr=new D,nc=new D,fl=class extends br{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rr.setFromMatrixPosition(e.matrixWorld),n.position.copy(rr),nc.copy(n.position),nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nc),n.updateMatrixWorld(),s.makeTranslation(-rr.x,-rr.y,-rr.z),qu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qu)}},Wo=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},dl=class extends br{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},On=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new dl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Si=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xo=class extends ei{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return gi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(e,c),r.manager.itemStart(e)}};var Tl="\\[\\]\\.:\\/",l_=new RegExp("["+Tl+"]","g"),wl="[^"+Tl+"]",h_="[^"+Tl.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",wl),f_=/(WCOD+)?/.source.replace("WCOD",h_),d_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wl),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wl),m_=new RegExp("^"+u_+f_+d_+p_+"$"),g_=["material","materials","bones","map"],pl=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(e){let t=m_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=pl;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var qt={"fa-18f":{name:"F/A-18F Super Hornet",asset:"boeing_fa-18f_super_hornet_-_free.glb",role:"multirole",carrier:!0,maxMach:1.8,visualType:1,flightModel:{thrust:1,turn:1,roll:1,drag:1.02,stall:51},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]},"f-22":{name:"F-22 Raptor",asset:"f-22_raptor_-_fighter_jet_-_free.glb",role:"air-superiority",carrier:!1,maxMach:2,visualType:0,flightModel:{thrust:1.22,turn:1.08,roll:1.05,drag:.96,stall:54},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","flares","cannon"]},"f-15":{name:"F-15 Eagle",asset:"mcdonnell_douglas_f-15_eagle_fighter_jet.glb",role:"air-superiority",carrier:!1,maxMach:2.5,visualType:0,flightModel:{thrust:1.18,turn:1.08,roll:1.02,drag:.98,stall:49},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]},"su-57":{name:"Sukhoi Su-57",asset:"sukhoi_su-57_felon_-_fighter_jet_-_free.glb",role:"multirole",carrier:!1,maxMach:2,visualType:0,flightModel:{thrust:1.14,turn:1.14,roll:1.08,drag:.97,stall:52},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"su-35":{name:"Sukhoi Su-35",asset:"sukhoi_su-35_-_fighter_jet_-_free.glb",role:"air-superiority",carrier:!1,maxMach:2.25,visualType:0,flightModel:{thrust:1.12,turn:1.2,roll:1.16,drag:1.01,stall:56},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"su-35s":{name:"Sukhoi Su-35S",asset:"su-35s_flanker-e_sead__russian_af_warno_mod.glb",role:"multirole-strike",carrier:!1,maxMach:2.25,visualType:0,flightModel:{thrust:1.1,turn:1.17,roll:1.14,drag:1.03,stall:57},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"rafale-c":{name:"Rafale C",asset:"rafale_c_air-to-air_2__french_af_warno_mod.glb",role:"multirole",carrier:!1,maxMach:1.8,visualType:1,flightModel:{thrust:1.06,turn:1.12,roll:1.1,drag:1,stall:49},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"mirage-2000d":{name:"Mirage 2000D",asset:"mirage_2000d_strike_3__french_af_warno_mod.glb",role:"strike",carrier:!1,maxMach:1.4,visualType:0,flightModel:{thrust:.91,turn:.96,roll:.96,drag:1.08,stall:53},weaponRoles:["air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]}},Cl=[{id:"aim-7",name:"AIM-7 Sparrow",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AIM-7 Sparrow_8"},{id:"r-77",name:"R-77",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"R-77_9"},{id:"r-27",name:"R-27",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"R-27_11"},{id:"aim-9",name:"AIM-9 Sidewinder",role:"air-to-air-short",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AIM-9 Sidewinder_12"},{id:"gbu-12",name:"GBU-12 Paveway II",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"GBU-12 Paveway II_10"},{id:"jdam",name:"JDAM",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"JDAM_1"},{id:"kab-500l",name:"KAB-500L",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"KAB-500L_3"},{id:"agm-65",name:"AGM-65 Maverick",role:"stand-off",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AGM-65 Maverick_4"},{id:"kh-29",name:"Kh-29",role:"stand-off",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"Kh-29_2"}],Gi=[{id:"deck-shield",title:"Deck Shield",brief:"Launch from the Enterprise, intercept the incoming formation before it reaches the carrier, then recover on deck.",role:"air-defense",aircraft:["fa-18f"],launch:"carrier",recovery:"carrier",loadout:[{role:"air-to-air-medium",storeId:"aim-7",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:"carrier"},{id:"runway-guard",title:"Runway Guard",brief:"Stop an inbound strike from reaching the island airfield, then return to the runway.",role:"air-defense",aircraft:["f-22","f-15","su-35","su-57"],launch:"runway",recovery:"runway",loadout:[{role:"air-to-air-medium",storeId:"r-77",count:4},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[1,2,4],protect:"airfield"},{id:"blue-water-escort",title:"Blue Water Escort",brief:"Protect the friendly flight through a layered intercept and return to the Enterprise.",role:"escort",aircraft:["fa-18f"],launch:"carrier",recovery:"carrier",loadout:[{role:"air-to-air-medium",storeId:"aim-7",count:4},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[2,3,4],protect:"flight"},{id:"precision-return",title:"Precision Return",brief:"Use a compatible guided-bomb fit on the marked target, defend the route home, and land at the airfield.",role:"precision-strike",aircraft:["mirage-2000d","f-15","su-35s"],launch:"runway",recovery:"runway",loadout:[{role:"guided-bomb",storeId:"gbu-12",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:4},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:null},{id:"deep-strike",title:"Deep Strike",brief:"Hit the marked hardened site with stand-off weapons, break contact, and recover on the runway.",role:"stand-off-strike",aircraft:["mirage-2000d","su-35s","su-57"],launch:"runway",recovery:"runway",loadout:[{role:"stand-off",storeId:"kh-29",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:4},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:null}];function xn(i){return Gi.find(e=>e.id===i)||Gi[0]}function yf(i){return i.aircraft.map(e=>qt[e]).filter(Boolean)}function Il(i,e,t=Cl){let n=xn(i),s=qt[e];if(!s||!n.aircraft.includes(e))return{valid:!1,selected:[],missing:n.loadout.map(c=>c.role),aircraft:null};let r=[],o=[],a=new Set(["flares","cannon"]);for(let c of n.loadout){if(!s.weaponRoles.includes(c.role)){o.push(c.role);continue}if(a.has(c.role)){r.push({...c,installed:!0});continue}let l=t.find(u=>u.id===c.storeId&&u.role===c.role);l?r.push({...c,store:l}):o.push(c.role)}return{valid:o.length===0,selected:r,missing:o,aircraft:s}}function Pl(i,e=1){let t=xn(i),n=Math.max(1,Math.min(3,Math.round(e)||1));return{level:n,bogeys:t.bogeys[n-1],accuracy:[.34,.48,.62][n-1],reactionDelay:[1.25,.92,.68][n-1],coordination:[.22,.48,.72][n-1]}}var gt=Math.PI,ii=gt/180,Xe=(i,e=-1,t=1)=>Math.max(e,Math.min(t,i)),$e=i=>Xe(i,0,1),Ei=(i,e,t)=>i+(e-i)*t,ti=(i,e,t,n)=>Ei(i,e,1-Math.exp(-n*t)),Be=(i,e,t)=>new D(i,e,t),Bt=(i,e,t)=>new ft().setFromEuler(new pn(i,e,t,"YXZ")),vt=i=>Be(0,0,-1).applyQuaternion(i);function Mf(i){return(e,t)=>{let n=e/62.5+256,s=t/62.5+256,r=Math.floor(n),o=Math.floor(s);if(r<0||o<0||r>510||o>510)return 0;let a=r+512*o;return Math.max(0,Ei(Ei(i[a],i[a+1],n-r),Ei(i[a+512],i[a+513],n-r),s-o)/8)}}function si(i=12){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function x_(){let i=si(127),e=[];for(let t=0;t<118;t++){let n=i()*34e3-17e3,s=i()*34e3-17e3,r=i()*1250+1550,o=500+i()*2250;Math.abs(n)<2e3&&Math.abs(s)<6200||e.push({pos:Be(n,r,s),w:o})}for(let[t,n,s,r]of[[2550,1960,2150,1690],[3750,2850,2510,980],[4200,1770,2210,780],[5150,-990,2640,1640],[6580,2480,2280,1320],[7510,1390,2480,980],[6460,320,2330,870],[7950,-700,2400,1730],[3880,-570,2190,1100],[2830,1030,2450,720],[6300,3280,2610,730],[3080,2850,2150,1530]])e.push({pos:Be(t,s,n),w:r});return e}var ri=x_();function Wi(i,e,t,n,s,r=0){let o=Bt(0,s,r);return{type:i,p:Be(e,t,n),q:o,v:vt(o).multiplyScalar(227),speed:227,power:.79,rpm:.79,g:1,pr:0,rr:0,yr:0,th:0,rounds:650,msl:2,bombs:0,flares:6,gear:!1,gun:0,ready:0,cool:0,flareCool:0,damage:0,wing:0,engine:0,tail:0,dead:!1,lock:!1,los:!0,flash:0,sweep:.25,fuel:100}}function Hs(i,e){return e.clone().sub(i.p).applyQuaternion(i.q.clone().invert())}function zs(i,e,t){let n=e.clone().sub(i),s=n.length();if(s>16e3)return!1;for(let r=70/s;r<1;r+=70/s)if(t(i.x+n.x*r,i.z+n.z*r)>i.y+n.y*r)return!1;if(Math.max(i.y,e.y)>1250&&Math.min(i.y,e.y)<3600)for(let r of ri){let o=r.pos.clone().sub(i),a=$e(o.dot(n)/(s*s||1));if(o.addScaledVector(n,-a),o.y*=2,o.length()<r.w*.225)return!1}return!0}function __(i,e,t,n){let s=vt(i.q),r=Be(0,1,0).applyQuaternion(i.q),o=i.v.length(),a=i.type===1,c=i.performance||{},l=c.stall||(a?47:50);i.power=Xe(i.power+(e.throttle||0)*t*.55,0,1.15),i.rpm=ti(i.rpm,i.power,2.4,t),i.fuel=Math.max(0,i.fuel-t*(.03+i.rpm*.07+Math.max(0,i.rpm-1)*1.3)),i.sweep=ti(i.sweep,$e((o-152)/183),.95,t);let u=$e((o-l)/(a?96:110)),h=(a?.55:.49)*u*Xe(222/o,.58,1.15)*(c.turn||1)*(1-.55*i.tail),f=Xe(e.pitch||0),g=Be(1,0,0).applyQuaternion(i.q).y,m=-(e.roll||0)*(a?2.45:2.16)*(c.roll||1)*(.26+.74*u)+i.wing*.32,x=f*h*(f<0?.65:1)-.38*(1-u)-.035*i.tail;n&&(x+=.042*(r.y-1),Math.abs(e.roll||0)<.01&&Math.abs(g)<.19&&r.y>.65&&(m-=g*1.65)),i.pr=ti(i.pr,x,5,t),i.rr=ti(i.rr,m,6,t),i.yr=ti(i.yr,-(e.yaw||0)*.25*u+g*(n?.105:.042)+i.engine*.033,4,t),i.q.multiply(Bt(i.pr*t,i.yr*t,i.rr*t)).normalize();let p=i.v.angleTo(s),d=vt(i.q);i.g=Xe(r.y+i.pr*o/9.81,-5,10);let y=(i.fuel>0?i.rpm*24+Math.max(0,i.rpm-1)*91:0)*(c.thrust||1)*(1-Math.abs(i.engine)*.45),M=3.1+o*o*((a?304e-6:32e-5-38e-6*i.sweep)*(c.drag||1)+(i.loadoutDrag||0))+Math.abs(f)**2*(a?18:14)+p*37+i.damage*.04,b=340.3-Math.min(11e3,Math.max(0,i.p.y))*.003,R=(c.maxMach||2)*b;o=Xe(o+(y-M-9.81*s.y)*t,l,R),i.v.normalize().lerp(d,1-Math.exp(-t*(3.25+3.1*u))),i.v.y-=(1-u)*t*.22,i.v.setLength(o),i.speed=o,i.p.addScaledVector(i.v,t)}var Vs=20;function Ll(i,e){let t=i.type?0:i.sweep*.69,n=(i.type?6.6:9.55)-2.1,s=i.type?3.87:4.06,r=Math.cos(t),o=Math.sin(t),a=2.1+n*r-s*o,c=s*r+n*o,l=u=>Be(a*u,.27,c).applyQuaternion(i.q).add(i.p);return{t:e,left:l(-1),right:l(1),strength:$e((Math.abs(i.g)-3.4)/3.3)*$e((i.speed-85)/88)}}var ni=2,Xi=3,Bn=4;function jo(i){let e=qt[i];return{...e?.flightModel||{},maxMach:e?.maxMach||2}}function bf(i={}){let e=i.mode??Xi;return e===0&&!i.missionVersion&&(e=Xi),{...i,mode:e,missionVersion:2}}function vf(i,e,t){let n=Be(1,0,0).applyQuaternion(i.q).y,s=Be(0,1,0).applyQuaternion(i.q).y,r=t;for(let c=1;c<=6;c++)r=Math.max(r,e(i.p.x+i.v.x*c,i.p.z+i.v.z*c)+200);let o=Math.atan2(n,s),a=Xe((r-i.p.y)*.0012,-.12,.52);return{roll:Xe(o*1.65),pitch:s>.25?Xe((a-vt(i.q).y)*3.9):0}}var Jo=class{constructor(e={},t=()=>0){this.cfg=e,this.ground=t,this.time=0,this.effects=[],this.shots=[],this.events=[],this.seed=si(82+(e.round||0)*17),this.n=0,this.lost=0,this.near=!1,this.until=0,this.message="",this.outcome=null,this.hits=0,this.decoys=0,this.gunHits=0,this.fin=0,this.cause="",this.lastSeen=null,this.dry=0,this.continuous=e.mode===Xi||e.mode===ni,this.wins=0,this.losses=0,this.waveStart=0,this.life=0,this.waves=1,this.kill=!1,this.initialAssist=!!e.missionId||e.mode===ni&&!e.expert&&(e.entry===1||e.entry===2);let n=e.entry===1,s=e.entry===2,r=e.entry===3,o=e.mode===2,a=n?145:s?4160:r?1320:1680,c=n?-240:s?4890:560,l=n?1450:s?3490:3020;if(this.a=Wi(e.air||0,c,a,l,n?-.16:s?-.13:0,n?-1.05:s?-.43:0),this.b=Wi(e.air?0:1,c+(o?35:r?7:n?90:180),a+(o?6:r?2:68),l-(o?95:r?345:n?2200:4950),o||r?0:gt),n&&!o&&this.b.p.set(285,225,-1640),s&&(this.a.q=Bt(-.46,-.13,-.43),this.a.v=vt(this.a.q).multiplyScalar(this.a.speed),this.b.p.set(4900,4090,3398),this.b.q=Bt(-.4,.28,.8),this.b.v=vt(this.b.q).multiplyScalar(260)),e.missionId){this.mission=xn(e.missionId),this.phase="combat",this.missionTotal=e.bogeys||1,this.missionRemaining=this.missionTotal,this.missionKills=0;let h=this.mission.launch==="carrier",f=h?Be(3500,10,5e3):Be(-602,this.ground(-602,2200)+12,2200);this.a=Wi(e.air||0,f.x,f.y,f.z,0),this.a.speed=120,this.a.v=vt(this.a.q).multiplyScalar(this.a.speed),this.a.power=.82,this.a.rpm=.82,this.a.gear=!0,this.a.msl=0,this.a.bombs=0,this.a.flares=0,this.b=Wi(e.air?0:1,f.x,f.y+520,f.z-3200,gt),this.b.speed=208,this.b.v=vt(this.b.q).multiplyScalar(this.b.speed),this.b.lock=!0,this.bogeys=[this.b];let g=[[-760,-180,-680],[820,260,-1130],[1180,-110,-510]];for(let m=1;m<Math.min(this.missionTotal,4);m++){let[x,p,d]=g[m-1],y=Wi(e.air?0:1,f.x+x,f.y+520+p,f.z-3200+d,gt+(m%2?.12:-.12));y.speed=202+m*4,y.v=vt(y.q).multiplyScalar(y.speed),y.lock=!0,y.modelId=m%2?"f-22":"su-35",this.bogeys.push(y)}for(let m of e.loadout||[])m.role==="air-to-air-medium"||m.role==="air-to-air-short"?this.a.msl+=m.count||0:["guided-bomb","unguided-bomb","stand-off"].includes(m.role)?this.a.bombs+=m.count||0:m.role==="flares"?this.a.flares=m.count||0:m.role==="cannon"&&(this.a.rounds=m.rounds||this.a.rounds);this.a.airWeaponId=(e.loadout||[]).find(m=>["air-to-air-medium","air-to-air-short"].includes(m.role)&&m.store)?.store.id||null,this.a.groundWeaponId=(e.loadout||[]).find(m=>["guided-bomb","unguided-bomb","stand-off"].includes(m.role)&&m.store)?.store.id||null,this.a.groundWeaponRole=(e.loadout||[]).find(m=>["guided-bomb","unguided-bomb","stand-off"].includes(m.role))?.role||null,this.objective=this.mission.role==="precision-strike"||this.mission.role==="stand-off-strike"?{name:"MARKED STRIKE SITE",p:Be(-35,105,1245),radius:180,defend:!1,destroyed:!1}:{name:this.mission.protect==="carrier"?"USS ENTERPRISE":this.mission.protect==="airfield"?"ISLAND AIRFIELD":"FRIENDLY FLIGHT",p:h?Be(3500,10,5e3):Be(-602,10,1040),radius:260,defend:!0,destroyed:!1},this.recovery=h?Be(3500,10,5e3):Be(-602,10,1040),this.b.modelId="su-35",this.a.modelId=e.airframeId}this.bogeys||(this.bogeys=[this.b]),this.a.modelId=e.airframeId||this.a.modelId||(e.air===1?"fa-18f":"f-22"),this.a.performance=jo(this.a.modelId);for(let h of this.bogeys)h.modelId=h.modelId||"f-22",h.performance=jo(h.modelId);let u=(e.loadout||[]).reduce((h,f)=>h+(f.count||0)*(f.role?.includes("bomb")||f.role==="stand-off"?1.6:1),0);if(this.a.loadoutDrag=u*8e-6,e.rules)for(let h of[this.a,this.b])h.flares=h.msl=0;this.armed=!!(e.missionId||s||r||o||e.open),this.dist=this.a.p.distanceTo(this.b.p),this.b.lock=!o,this.a.lock=!!e.auto,this.tip(e.missionId?`LAUNCH   /   ${this.mission.title.toUpperCase()}`:o?"FORMATION   /   FREE FLIGHT":r?"PURSUIT   /   WEAPONS LIVE":s?"DIVE   /   WEAPONS LIVE":n?"LOW PASS   /   WATCH ALTITUDE":"MERGE   /   LOCK TARGET",2.4)}tip(e,t=1.5){this.message=e,this.until=this.time+t}emit(e,t=0){this.events.push([e,t])}toggle(){this.a.lock?(this.a.lock=!1,this.tip("TARGET RELEASED",.7)):this.a.los&&!this.b.dead?(this.a.lock=!0,this.emit("lock"),this.tip("VISUAL LOCK",.7)):this.tip("NO VISUAL")}nextTarget(){let e=this.bogeys.filter(n=>!n.dead);if(e.length<2)return this.tip("NO OTHER CONTACT",.8),!1;let t=e.indexOf(this.b);return this.b=e[(t+1)%e.length],this.dist=this.a.p.distanceTo(this.b.p),this.a.los=zs(this.a.p,this.b.p,this.ground),this.a.lock=this.a.los,this.a.ready=0,this.tip("TARGET "+(e.indexOf(this.b)+1)+" / "+e.length,.8),this.emit("lock"),!0}flare(e){if(!(e.dead||e.flareCool>0)){if(e.flares===0){e===this.a&&this.tip("NO FLARES");return}e.flares--,e.flareCool=.65,this.emit("flare",e===this.b);for(let t=-3;t<=3;t+=2){let n=Be(t*13,-12-this.seed()*20,38+25*this.seed()).applyQuaternion(e.q).addScaledVector(e.v,.55);this.fx("flare",e.p.clone().addScaledVector(vt(e.q),-6),n,2.4,1.2)}for(let t of this.shots)t.rocket&&t.a!==e&&!t.decoy&&t.p.distanceTo(e.p)<3e3&&this.seed()<.78&&(t.decoy=this.effects[this.effects.length-1],this.decoys++,e===this.a&&this.tip("MISSILE DIVERTED"))}}fx(e,t,n,s,r){let o={kind:e,p:t.clone(),v:n,life:s,max:s,size:r};return this.effects.push(o),o}dropBomb(e){if(e.dead||e.bombs<=0||this.phase==="recovery")return e===this.a&&this.tip(e.bombs<=0?"NO STRIKE STORES":"STRIKE COMPLETE"),!1;e.bombs--;let t=Be(0,-1.1,2.4).applyQuaternion(e.q).add(e.p),n=e.groundWeaponRole==="stand-off";return this.shots.push({a:e,p:t,v:e.v.clone(),life:n?14:20,bomb:!n,groundStrike:n,rocket:n,guided:!0,target:this.objective?.p?.clone(),storeId:e.groundWeaponId}),this.emit("launch",e===this.b),e===this.a&&this.tip((n?"STAND-OFF MISSILE AWAY":"BOMB AWAY")+"   /   "+e.bombs+" REMAINING"),!0}toggleGear(e=this.a){return e.gear=!e.gear,e===this.a&&this.tip(e.gear?"LANDING GEAR DOWN":"LANDING GEAR UP",.8),e.gear}launch(e){if(e.dead)return;if(e.ready<1||e.msl<1||e.cool>0||!this.armed||!e.lock){e===this.a&&this.tip(e.msl?this.armed?e.lock?e.cool>0?"CYCLING":"ACQUIRE IN FORWARD SIGHT":"LOCK A TARGET":"HOLD UNTIL MERGE":"MISSILES EMPTY");return}e.msl--,e.ready=0,e.cool=2;let t=Be(e.msl?-3:3,-1,-2).applyQuaternion(e.q).add(e.p);this.shots.push({a:e,p:t,v:vt(e.q).multiplyScalar(e.speed+160),life:9,rocket:!0,storeId:e.airWeaponId||(e.modelId?.startsWith("su-")?"r-77":"aim-9")}),this.emit("launch",e===this.b),e===this.a&&this.tip("MISSILE AWAY")}fire(e,t){if(e.dead||e.gun>0||e.rounds<=0)return;e.rounds--,e.gun=.025,e.flash=.052;let n=vt(e.q),s=e.p.clone().addScaledVector(n,10);n.x+=(this.seed()-.5)*.009,n.y+=(this.seed()-.5)*.009,n.z+=(this.seed()-.5)*.009,this.shots.push({p:s,v:n.multiplyScalar(990).add(e.v),a:e,life:2.1,rocket:!1,tracer:e.rounds%3===0}),e.rounds%3===0&&this.emit("gun",e===this.b)}hurt(e,t,n){if(e.dead)return;let s=e===this.a;!s&&(n==="Cannon"||n==="Missile")&&(e.hitByPlayer=!0,this.hits++,n==="Cannon"&&this.gunHits++,this.tip("HIT   /   "+n.toUpperCase(),.45)),e.damage+=t;let r=this.seed();if(r<.32?e.tail=1:r<.64?e.wing=this.seed()<.5?-1:1:e.engine=this.seed()<.5?-1:1,s&&(this.emit("hit"),this.tip(e.engine?"ENGINE FIRE":e.wing?"WING DAMAGE":"STABILIZER HIT")),e.damage>=100){e.dead=!0,this.emit("boom",!s),this.cause=n,s||(this.kill=!!e.hitByPlayer&&["Cannon","Missile","Engine fire"].includes(n)),this.fx("boom",e.p,e.v.clone().multiplyScalar(.38),1.6,45);for(let o=0;o<18;o++)this.fx("spark",e.p,Be(this.seed()-.5,this.seed()-.5,this.seed()-.5).multiplyScalar(120).addScaledVector(e.v,.4),1.1+this.seed(),3)}}ai(e){let{a:t,b:n,time:s,dist:r,cfg:o}=this,a=o.level??1;if(o.mode===ni)return vf(n,this.ground,Math.max(800,t.p.y+75));s-=this.waveStart;let c=this.objective?.defend&&this.phase==="combat"?this.objective.p.clone():t.p.clone().addScaledVector(t.v.clone().sub(n.v),Math.min(1,r/1060)),l=this.cfg.coordination||0;if(this.cfg.missionId&&this.b!==this.bogeys[0]&&l){let R=this.bogeys.indexOf(this.b)%2?1:-1;c.add(Be(R*l*250,l*70,R*l*90))}n.los?this.lastSeen=c.clone():c=this.lastSeen?.clone()||n.p.clone().add(n.v);let u=0;for(let R=1;R<=5;R++)u=Math.max(u,this.ground(n.p.x+n.v.x*R,n.p.z+n.v.z*R)+260-n.p.y-n.v.y*R*(n.v.y<0?1.04:.65));let h=this.shots.find(R=>R.rocket&&R.a===t&&!R.decoy);h&&h.life<8.5&&h.p.distanceTo(n.p)<1100&&this.n%23===0&&n.flareCool<=0&&this.seed()<[.07,.23,.47][a]&&this.flare(n);let f=Hs(n,c),g=Math.atan2(f.x,-f.z),m=Math.atan2(f.y,Math.hypot(f.x,f.z)),x=Be(1,0,0).applyQuaternion(n.q).y,p=Be(0,1,0).applyQuaternion(n.q).y,d=Xe(g*2.15+x*1.2),y=Xe(m*3.1+Math.abs(g)*.52);if(Math.abs(g)>1.3&&(d=Xe(Math.atan2(f.x,f.y)*1.65),y=.94),r<330&&-f.z>0&&Math.abs(g)<.35&&(d=.67,y=.47),(!this.armed&&r>700||o.entry===3&&s<2.8)&&(y=0,d=0),h&&h.p.distanceTo(n.p)<1600&&(d=Math.cos(s)*.55,y=.83),u>0){let R=Math.atan2(x,p),T=Math.hypot(x,p)<.22;return{roll:T?0:Xe(R*1.8),pitch:T||Math.abs(R)<1.17?Xe(.22+u/340):0,yaw:0,throttle:Xe((.9-n.power)*8)}}n.p.y>7200&&(y=p>0?-.3:.4);let M=this.cfg.accuracy??[.34,.48,.62][a],b=this.cfg.reactionDelay??[1.25,.92,.68][a];return n.los&&s>3&&r<1320&&f.z<0&&Math.hypot(f.x,f.y)<Math.max(14,r*.057)&&Math.sin(s*5)>.22-a*.28&&this.seed()<Math.min(.92,M*1.45)&&this.fire(n,e),n.ready>=1&&s>[16,12,8][a]-b&&r>500&&this.n%41===0&&this.seed()<.23+a*.24&&this.launch(n),{roll:d*(.68+a*.14),pitch:y*(.73+a*.13),yaw:Xe(g*1.7),throttle:Xe(((r>1600?1.08:.865)-n.power)*8)}}reinforce(){let e=this.cfg.mode===ni,t=this.a.dead,n=this.b.dead;if(this.shots=[],this.effects=[],this.lastSeen=null,this.lost=0,this.near=!1,this.fin=0,this.dry=0,this.waveStart=this.time,this.waves++,t){this.life++,this.losses++;let h=this.a.modelId;this.a=Wi(this.a.type,560,1680,3020,0),this.a.modelId=h,this.a.performance=jo(h)}!e&&n&&this.kill&&this.wins++,this.kill=!1;let s=this.a,r=vt(s.q),o=Math.atan2(-r.x,-r.z),a=Be(e?110:260,0,e?-260:-2850).applyQuaternion(Bt(0,o,0)),c=s.p.x+a.x,l=s.p.z+a.z,u=Math.max(s.p.y+(e?35:100),this.ground(c,l)+420);if(this.b=Wi(this.b.type,c,u,l,e?o:o+gt),this.b.modelId=this.cfg.missionId?"su-35":this.cfg.opponentModelId||"f-22",this.b.performance=jo(this.b.modelId),this.bogeys=[this.b],this.continuous&&!t&&!this.cfg.rules&&(s.msl=2,s.flares=6,s.cool=0,s.flareCool=0),this.b.lock=!e,this.dist=s.p.distanceTo(this.b.p),s.los=this.b.los=zs(s.p,this.b.p,this.ground),s.lock=!!(this.cfg.auto&&s.los),s.ready=0,this.cfg.rules)for(let h of[s,this.b])h.flares=h.msl=0;this.armed=e||!!this.cfg.open,this.tip(e?t?"BACK IN FLIGHT":"FORMATION REJOINED":(t?"BACK IN FLIGHT":"NEW OPPONENT")+"   /   "+this.wins+" \u2013 "+this.losses,2.1),this.cause=""}canRecover(e=this.a){if(!this.cfg.missionId||this.phase!=="recovery"||!e.gear)return!1;let t=this.mission.recovery==="carrier",n=t?this.recovery.y:this.ground(this.recovery.x,this.recovery.z),s=Math.abs(e.p.x-this.recovery.x),r=Math.abs(e.p.z-this.recovery.z),o=e.p.y-n,a=vt(e.q);return s<(t?155:72)&&r<(t?145:105)&&o>=-1&&o<(t?14:8)&&e.speed>45&&e.speed<(t?95:115)&&a.z<-.42&&Math.abs(a.x)<.42}step(e,t={}){if(this.outcome)return;this.time+=e,this.n++;let{a:n,b:s}=this;if(this.dist=n.p.distanceTo(s.p),this.n%6===1){for(let c of this.bogeys)c.los=!n.dead&&!c.dead&&zs(n.p,c.p,this.ground);n.los=!n.dead&&!s.dead&&zs(n.p,s.p,this.ground)}n.los?this.lost=0:(this.lost+=e,this.lost>1&&n.lock&&(n.lock=!1,this.tip("VISUAL LOST"))),(s.dead||n.dead)&&(n.lock=!1),this.armed||(this.dist<500&&(this.near=!0),(this.time-this.waveStart>15||this.near&&Hs(n,s.p).z>0)&&(this.armed=!0,this.cfg.rules||this.tip("MISSILES LIVE")));for(let c of[n,...this.bogeys]){c.cool-=e,c.gun-=e,c.flash-=e,c.flareCool-=e;let l=c===n?s:n,u=c.p.distanceTo(l.p),h=vt(c.q).angleTo(l.p.clone().sub(c.p)),f=c.lock&&c.msl&&c.los&&this.armed&&c.cool<=0&&h<.34&&u<5300&&u>75&&!l.dead,g=c.ready;c.ready=f?$e(c.ready+e*1.55):0,c===n&&c.ready===1&&g<1&&this.emit("ready")}this.initialAssist&&(t.roll||t.pitch||t.yaw||this.time>5||this.life?this.initialAssist=!1:t={...t,...vf(n,this.ground,this.cfg.entry===2?3650:350)}),this.continuous&&n.rounds===0&&!n.dead&&(n.reload=(n.reload??2.5)-e,n.reload<=0&&(n.rounds=650,n.reload=void 0,this.tip("CANNON READY",.75))),t.fire&&this.fire(n,e),t.bomb&&this.dropBomb(n);let r=this.ai(e),o=new Map([[s,r]]);if(this.cfg.missionId&&this.bogeys.length>1){let c=this.b,l=this.dist,u=this.lastSeen;for(let h of this.bogeys)h!==c&&!h.dead&&(this.b=h,this.dist=n.p.distanceTo(h.p),this.lastSeen=h.lastSeen||null,o.set(h,this.ai(e)),h.lastSeen=this.lastSeen);this.b=c,this.dist=l,this.lastSeen=u}for(let c of[n,...this.bogeys]){if(c.dead){c.v.y-=e*23,c.p.addScaledVector(c.v,e),c.q.multiply(Bt(0,0,e));continue}if(__(c,c===n?t:o.get(c)||r,e,c!==n||!this.cfg.expert),this.n%4===0&&(Math.abs(c.g)>3.4||c.wake)){let l=Ll(c,this.time);c.wake=[l,...(c.wake||[]).slice(0,Vs-1)],c.wake.some(u=>u.strength>0)||(c.wake=null)}c===n&&this.cfg.missionId&&this.canRecover(c)?(this.outcome="Mission complete",this.cause=this.mission.recovery==="carrier"?"Arrested carrier landing":"Runway landing secured",this.emit("land")):c.p.y<this.ground(c.p.x,c.p.z)+2?this.hurt(c,110,"Terrain"):c.p.y<102&&Math.abs(c.p.x+35)<19&&Math.abs(c.p.z-1245)<39&&this.hurt(c,110,"Hotel impact"),c.engine&&this.n%5===0&&this.fx("smoke",c.p,Be(0,4,0),3,8),c.engine&&(c.damage+=e*.32),c.damage>=100&&this.hurt(c,1,"Engine fire")}for(let c of this.bogeys)n.p.distanceTo(c.p)<10&&!n.dead&&!c.dead&&(this.hurt(n,120,"Collision"),this.hurt(c,120,"Collision"));for(let c of this.shots){let l=c.bomb||c.groundStrike?null:c.a===n?s:n;if(c.life-=e,c.rocket){let m=c.decoy?.p||c.target||l?.p,x=m.clone().sub(c.p),p=c.v.length();if(c.life>0&&(c.decoy||c.a.los)&&c.v.angleTo(x)<1.9){!c.decoy&&!c.groundStrike&&l&&x.addScaledVector(l.v,Math.min(1.15,x.length()/Math.max(p,300))*.86);let d=new ft().setFromUnitVectors(c.v.clone().normalize(),x.normalize()),y=new ft().rotateTowards(d,e*1.72);c.v.applyQuaternion(y)}c.v.setLength(Math.min(810,p+275*e)),this.n%3===0&&this.fx("trail",c.p,Be(0,1,0),1.55,3.8),c.decoy&&(c.decoy.life<0||x.length()<30)&&(c.life=0,this.fx("boom",c.p,Be(),.42,12))}else if(c.bomb){if(c.guided&&c.target){let m=c.target.clone().sub(c.p);m.y=0,m.lengthSq()>1&&(m.normalize(),c.v.x+=m.x*24*e,c.v.z+=m.z*24*e)}c.v.y-=9.81*e}else c.v.y-=9.81*e;let u=c.v.clone().multiplyScalar(e),h=l?l.p.clone().sub(c.p):Be(),f=l?h.clone().addScaledVector(u,-$e(h.dot(u)/(u.lengthSq()||1))).length():1/0;if(c.p.add(u),(c.bomb||c.groundStrike)&&c.p.y<=this.ground(c.p.x,c.p.z)+1){c.life=0,this.fx("boom",c.p,Be(0,20,0),1.3,42);let m=this.objective,x=m?Math.hypot(c.p.x-m.p.x,c.p.z-m.p.z):1/0;m&&!m.defend&&!m.destroyed&&x<=m.radius?(m.destroyed=!0,this.tip("STRIKE CONFIRMED   /   TARGET DESTROYED",2.2),this.emit("boom",!0)):c.a===this.a&&this.tip("STRIKE MISS   /   "+Math.round(x)+" M",1.2);continue}let g=c.rocket?f<17||f<27&&h.dot(u)<=u.lengthSq():f<10;l&&!l.dead&&!c.decoy&&g&&(c.life=0,this.hurt(l,c.rocket?f<17?108:72:18,c.rocket?"Missile":"Cannon"),this.fx("boom",c.p,l.v.clone(),.25,4)),c.p.y<this.ground(c.p.x,c.p.z)&&(c.life=0)}this.shots=this.shots.filter(c=>c.life>0);for(let c of this.effects)c.life-=e,c.p.addScaledVector(c.v,e),c.kind==="flare"&&(c.v.multiplyScalar(1-.8*e),c.v.y-=e*10);if(this.effects=this.effects.filter(c=>c.life>0),this.cfg.missionId){if(this.a.dead){this.fin+=e,this.fin>=2&&(this.outcome="Aircraft lost",this.cause=this.cause||"Aircraft lost");return}if(this.phase==="recovery")return;for(let l of this.bogeys)l.dead&&!l.missionCounted&&(l.missionCounted=!0,l.hitByPlayer&&(this.missionKills++,this.wins++));let c=this.bogeys.filter(l=>!l.dead);if(this.missionRemaining=c.length,this.objective?.defend&&c.some(l=>l.p.distanceTo(this.objective.p)<this.objective.radius)){this.objective.failed=!0,this.outcome="Mission failed",this.cause=this.objective.name+" breached";return}if(!c.length){this.objective&&!this.objective.defend&&!this.objective.destroyed?(this.outcome="Mission failed",this.cause="Strike target intact"):(this.phase="recovery",this.fin=0,this.a.lock=!1,this.tip("RTB   /   LANDING GEAR DOWN",3.2));return}this.b.dead&&(this.b=c[0],this.dist=this.a.p.distanceTo(this.b.p),this.a.lock=!1,this.a.ready=0,this.tip("NEW CONTACT   /   "+this.missionRemaining+" REMAIN",1.8));return}let a=s.dead&&!this.kill&&!n.dead;if(this.continuous||a){(n.dead||s.dead)&&(!this.fin&&a&&this.cfg.mode!==ni&&this.tip("OPPONENT CRASHED   /   NO KILL",1.8),!this.fin&&n.dead&&this.tip(this.cause.toUpperCase()+"   /   RESPAWNING",1.8),this.fin+=e,this.fin>=2&&this.reinforce());return}n.dead||s.dead?(this.fin+=e,this.fin>=2&&(this.outcome=n.dead&&s.dead?"Draw":n.dead?"Aircraft lost":this.kill?"Victory":"Draw")):this.cfg.mode!==2&&(n.rounds+s.rounds+n.msl+s.msl===0&&!this.shots.length&&(this.dry+=e),(this.time>=360||this.dry>=10)&&(this.outcome="Draw"))}};var kt=72,Dt=36,on=72,In=3,Dl=.754/.592,Nl=-.283/.592,Ul=i=>i*i*(3-2*i);function $o(){let i=si(719),e=Float32Array.from({length:32768},()=>i()-.5);function t(c,l,u){let h=Math.floor(c),f=Math.floor(l),g=Math.floor(u),m=Ul(c-h),x=Ul(l-f),p=Ul(u-g),d=h&31,y=h+1&31,M=(f&31)*32,b=(f+1&31)*32,R=(g&31)*1024,T=(g+1&31)*1024;return((e[d+M+R]*(1-m)+e[y+M+R]*m)*(1-x)+(e[d+b+R]*(1-m)+e[y+b+R]*m)*x)*(1-p)+((e[d+M+T]*(1-m)+e[y+M+T]*m)*(1-x)+(e[d+b+T]*(1-m)+e[y+b+T]*m)*x)*p}let n=new Uint8Array(kt*Dt*on*In*2),s=[],r=kt*Dt;for(let c=0;c<In;c++){let l=c*r*on,u=[],h=[{spread:1,depth:.86,top:.5,base:.17},{spread:.92,depth:1,top:.63,base:.15},{spread:1.15,depth:1.06,top:.43,base:.22}][c];u.push([.47,h.top,.52,.136],[.53,.35,.45,.154]);for(let m=0;m<11;m++){let x=m*2.39996+c*.85,p=.19+.13*i();u.push([.5+Math.cos(x)*p*h.spread,.3+i()*.21,.5+Math.sin(x)*p*h.depth,.045+.036*i()])}for(let m=0;m<29;m++){let x=i()*6.283,p=.09+.31*i(),d=.5+p*Math.cos(x)*h.spread,y=.5+p*Math.sin(x)*h.depth,M=.25+i()*(h.top+.08-.81*p);u.push([d,M,y,.045+i()*(.156-.25*p)])}let f=new Float32Array(r*on),g=new Float32Array(12544);for(let m=1;m<on-1;m++)for(let x=2;x<Dt-1;x++)for(let p=1;p<kt-1;p++){let d=p/kt,y=x/Dt,M=m/on,b=-1;for(let U=0;U<u.length;U++){let J=u[U],W=d-J[0],ee=(y-J[1])*.58,de=M-J[2];b=Math.max(b,J[3]-Math.sqrt(W*W+ee*ee+de*de))}if(b<-.1)continue;let R=p+kt*x+r*m,T=d*5+c*7,w=y*2.7,I=M*5,F=.42*t(T*.86+7,w*.91,I*.86-4),v=.155*t(T+F,w,I-F)+.105*t(2.23*T,2.38*w,2.23*I)+.073*t(T*5,w*5,I*5),E=.078*(Math.abs(t(T*8.2,w*8.2,I*8.2))+.48*Math.abs(t(T*14,w*14,I*14))),B=Math.min(b+v-E,(y-h.base)*.48+v*.36,(.88-y)*.51+v*.52),O=$e((B+.022)*13)*$e(Math.min(d,1-d,M,1-M,y,1-y)*7.5)**1.5;f[R]=O,n[(l+R)*2]=Math.round(255*O);let L=Math.round(p+20-(x-18)*Dl),k=Math.round(m+20-(x-18)*Nl);L>=0&&L<112&&k>=0&&k<112&&(g[L+k*112]+=O*.16)}for(let m=0;m<on;m++)for(let x=0;x<Dt;x++)for(let p=0;p<kt;p++){let d=0;for(let y=1;x+y<Dt;y+=1+(y>>3)){let M=Math.round(p+y*Dl),b=Math.round(m+y*Nl);if(M>=kt||b<0)break;d+=f[M+kt*(x+y)+r*b]*(1+(y>>3))}n[2*(l+p+x*kt+m*r)+1]=Math.round(255*Math.exp(-.331*d))}s.push(g)}let o=768,a=new Uint8Array(o*o);for(let c=0;c<ri.length;c++){let{pos:l,w:u}=ri[c],h=s[c%In],f=o*(.5+(l.x-l.y*Dl)/4e4),g=o*(.5+(l.z-l.y*Nl)/4e4),m=o*u/(4e4*kt);for(let x=Math.max(0,Math.floor(g-55*m));x<Math.min(o,g+55*m);x++)for(let p=Math.max(0,Math.floor(f-55*m));p<Math.min(o,f+55*m);p++){let d=Xe(Math.round((p-f)/m)+56,1,110)+112*Xe(Math.round((x-g)/m)+56,1,110),y=1-Math.exp(-.2*(h[d]+h[d+1]+h[d-1]+h[d-112]+h[d+112])),M=p+o*x;a[M]+=Math.round((255-a[M])*y)}}return{pixels:n,shade:a,size:o}}var y_=`#version 300 es
precision highp float;
uniform vec4 rect;
uniform mat3 toWorld;
uniform vec2 lens;
out vec3 direction;
void main(){
 vec2 uv=vec2(gl_VertexID%2,gl_VertexID/2);
 vec2 p=mix(rect.xy,rect.zw,uv);
 direction=toWorld*vec3(p/lens,-1.);
 gl_Position=vec4(p,0.,1.);
}`,v_=`#version 300 es
precision highp float;
precision highp sampler3D;
in vec3 direction;
uniform sampler3D volume;
uniform vec4 cloud;
uniform vec3 style;
out vec4 result;
void main(){
 vec3 n=normalize(direction);
 vec3 h=vec3(.5,.25,.5),inv=1./(n+vec3(1e-7));
 vec3 a=(cloud.xyz-h)*inv,b=(cloud.xyz+h)*inv;
 vec3 lo=min(a,b),hi=max(a,b);
 float t=max(max(lo.x,lo.y),max(lo.z,0.)),end=min(hi.x,min(hi.y,hi.z));
 if(end<=t)discard;
 float mu=clamp(dot(n,vec3(.754,.592,-.283)),-1.,1.);
 float forwardScatter=pow(max(0.,mu),8.);
 float backScatter=pow(max(0.,-mu),3.);
 // Low amplitude static interleaving avoids a noisy screen-door appearance.
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 float steps=clamp(ceil((end-t)*style.z),5.,32.);
 float dt=(end-t)/steps;
 float rate=dt*16.5,transmit=1.,depth=0.,sun=0.,ambient=0.,powder=0.;
 vec3 p=n*(t+dt*(.4+.20*jitter))-cloud.xyz;
 for(int k=0;k<32;k++){
  if(float(k)>=steps||transmit<.018)break;
  vec3 tc=vec3(p.x+.5,p.y*2.+.5,(p.z+.5+style.x)/3.);
  vec2 sampleRG=textureLod(volume,tc,0.).rg;
  float weight=transmit*(1.-exp2(-rate*sampleRG.r));
  depth+=weight*(t+dt*(float(k)+.5));
  sun+=weight*sampleRG.g;
  ambient+=weight*clamp(p.y*2.+.5,0.,1.);
  powder+=weight*(1.-exp(-2.8*sampleRG.r));
  transmit-=weight;
  p+=dt*n;
 }
 float alpha=1.-transmit;
 if(alpha<.005)discard;
 float z=max(1.,depth*cloud.w/(alpha*length(direction)));
 gl_FragDepth=.9999995-.8/z;
 // Warm direct sunlight and a cooler sky-filled underside. The powder term
 // approximates multiple scattering, avoiding both black cores and clipped white blobs.
 float up=ambient/alpha,lit=sun/alpha,dense=powder/alpha;
 vec3 c=mix(vec3(.36,.46,.59),vec3(.69,.77,.87),up);
 c+=vec3(.13,.145,.155)*dense;
 c+=vec3(.48,.445,.38)*lit*(.91+.37*forwardScatter+.09*backScatter);
 c+=vec3(.10,.075,.04)*forwardScatter*(1.-dense);
 c=mix(c,vec3(.67,.80,.93),1.-exp(-.000035*z));
 // Roll off highlights softly; preserve texture in the sunlit tops.
 c=c/(1.+max(vec3(0.),c-.88)*.55);
 result=vec4(clamp(c,0.,1.),alpha*style.y);
}`;function Sf(i,e,t){let n=e(y_,v_),s={};for(let a of["lens","rect","toWorld","cloud","style","volume"])s[a]=i.getUniformLocation(n,a);let r=i.TEXTURE_3D;i.activeTexture(i.TEXTURE6),i.bindTexture(r,i.createTexture());for(let a of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T,i.TEXTURE_WRAP_R])i.texParameteri(r,a,i.CLAMP_TO_EDGE);for(let a of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(r,a,i.LINEAR);i.texImage3D(r,0,i.RG8,kt,Dt,on*In,0,i.RG,i.UNSIGNED_BYTE,t.pixels),i.activeTexture(i.TEXTURE0);let o=new Float32Array(9);return(a,c,l,u)=>{let h=a.elements,f=[];o.set([h[0],h[1],h[2],h[4],h[5],h[6],h[8],h[9],h[10]]),i.useProgram(n),i.uniformMatrix3fv(s.toWorld,!1,o),i.uniform2f(s.lens,c,l),i.uniform1i(s.volume,6);for(let g=0;g<ri.length;g++){let{pos:m,w:x}=ri[g],p=m.x-h[12],d=m.y-h[13],y=m.z-h[14],M=Math.hypot(p,d,y);if(M>18500||-(p*h[8]+d*h[9]+y*h[10])<-.76*x)continue;let R=1,T=-1,w=1,I=-1;for(let F=0;F<8;F++){let v=p+((F&1)-.5)*x,E=d+((F&2)-1)*x*.25,B=y+((F&4)-2)*x*.25,O=Math.max(.1,-(v*h[8]+E*h[9]+B*h[10])),L=c*(v*h[0]+E*h[1]+B*h[2])/O,k=l*(v*h[4]+E*h[5]+B*h[6])/O;R=Math.min(R,L),T=Math.max(T,L),w=Math.min(w,k),I=Math.max(I,k)}R<T&&w<I&&f.push({i:g,d:M,x:p,y:d,z:y,w:x,l:R,r:T,b:w,t:I})}f.sort((g,m)=>m.d-g.d);for(let{i:g,d:m,x,y:p,z:d,w:y,l:M,r:b,b:R,t:T}of f)i.uniform4f(s.rect,Math.max(-1,M),Math.max(-1,R),Math.min(1,b),Math.min(1,T)),i.uniform4f(s.cloud,x/y,p/y,d/y,y),i.uniform3f(s.style,g%In,$e((18500-m)/4600),u*(m>6*y?22:36)),i.drawArrays(i.TRIANGLE_STRIP,0,4)}}var M_=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=p*.5+.5;
 gl_Position=vec4(p,0.,1.);
}`,b_=`#version 300 es
precision highp float;
in vec2 uv;
uniform vec4 rain; // time, aspect, visible airflow, intensity
out vec4 result;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float drop(vec2 p,float scale,float seed){
 float drift=mix(.17,1.3,rain.z);
 p.x+=(p.y-.5)*mix(.05,.28,rain.z);
 p*=vec2(scale,scale*.40);
 p.y+=rain.x*drift;
 vec2 id=floor(p),f=fract(p);
 float r=h(id+seed),x=.20+.60*h(id+seed+2.17);
 if(r>.54)return 0.;
 float d=abs(f.x-x+.014*sin(f.y*16.+r*6.28));
 float width=mix(.052,.029,rain.z)*(.65+r);
 float y=f.y-.14-.58*h(id+13.2+seed);
 float length=mix(.25,.86,rain.z)*(.68+r);
 float tail=smoothstep(-length,-.01,y)*(1.-smoothstep(.015,.08,y));
 float core=exp(-pow(d/max(width,.005),2.));
 float head=exp(-pow(d/(width*1.9),2.)-pow(y/.055,2.));
 return clamp((core*tail*.62+head*.73),0.,1.);
}
void main(){
 vec2 p=vec2((uv.x-.5)*rain.y+.5,uv.y);
 float a=drop(p,21.,1.)*.68+drop(p+vec2(.071,.23),37.,7.)*.46;
 float shadow=drop(p-vec2(.0024,0.),21.,1.)*.38+drop(p+vec2(.0686,.23),37.,7.)*.23;
 float inAir=1.-.34*rain.z;
 // Highlights and faint trails, no opaque white dots and no cabin-side overlay.
 float opacity=clamp((a+shadow)*rain.w*inAir,0.,.47);
 if(opacity<.006)discard;
 result=vec4(mix(vec3(.16,.24,.31),vec3(.88,.95,.99),a/max(.001,a+shadow)),opacity);
}`;function Ef(i,e){let t=e(M_,b_),n=i.getUniformLocation(t,"rain");return(s,r,o,a,c)=>{i.useProgram(t),i.uniform4f(n,s,r/Math.max(1,o),$e((a-25)/260),$e(c)),i.drawArrays(i.TRIANGLES,0,3)}}function Af(i,e,t,n,s,r=1){let o=$e((s-25)/260),a=f=>{let g=Math.sin(f*127.1+311.7)*43758.5453;return g-Math.floor(g)};if(r<=0||!i||e<2||t<2)return;let c=(f,g,m,x)=>{if(f<0||f>=e||g<0||g>=t)return;let p=4*(f+g*e);for(let d=0;d<3;d++)i[p+d]=Math.round(i[p+d]*(1-m)+x[d]*m)},l=Math.round(Math.min(180,88*e/t)),u=[38,56,73],h=[219,239,249];for(let f=0;f<l;f++){let g=(n*(.13+.48*o)*(.75+.5*a(f+700))+a(f+300))%1,m=Math.round((1-g)*t),x=Math.round((a(f+9)+(.19+.08*a(f+200))*g)%1*e),p=Math.max(3,Math.round(t*(.017+.042*o)*(.45+a(f+1)))),d=Math.min(1,g*8,(1-g)*8)*r*(1-.31*o)*(.13+.17*a(f+51));for(let y=0;y<p;y++){let M=y/p,b=m+y,R=x-Math.round(y*(.14+.12*o)),T=d*(1-M);c(R-1,b,T*.52,u),c(R,b,T,h),y<2&&c(R+1,b,T*.48,h)}}}var S_=`#version 300 es
out vec2 uv;
void main(){
 vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=v*.5+.5;gl_Position=vec4(v,0.,1.);
}`,E_=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D src;
uniform vec2 texel;
uniform float cut;
out vec4 result;
void main(){
 vec3 c=(texture(src,uv+texel*vec2(-1,-1)).rgb+texture(src,uv+texel*vec2(1,-1)).rgb
        +texture(src,uv+texel*vec2(-1,1)).rgb+texture(src,uv+texel*vec2(1,1)).rgb)*.25;
 if(cut>0.)c=min(max(c-cut,0.),vec3(8.));
 result=vec4(c,1.);
}`,A_=`#version 300 es
precision highp float;
in vec2 uv;
uniform sampler2D src,glow;
uniform float strength;
out vec4 result;
vec3 shoulder(vec3 c){
 float peak=max(c.r,max(c.g,c.b));
 if(peak<=.8)return c;
 float top=1.-.04/(peak-.6);
 c*=top/peak;
 return mix(c,vec3(top),1.-1./(.15*(peak-top)+1.));
}
void main(){
 vec3 c=texture(src,uv).rgb+texture(glow,uv).rgb*strength;
 c=shoulder(c);
 float noise=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 result=vec4(c+(noise-.5)/255.,1.);
}`;function Tf(i,e){let t=i.createProgram();for(let[n,s]of[[i.VERTEX_SHADER,S_],[i.FRAGMENT_SHADER,e]]){let r=i.createShader(n);if(i.shaderSource(r,s),i.compileShader(r),!i.getShaderParameter(r,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(r));i.attachShader(t,r)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t));return t}function wf(i){if(!i.getExtension("EXT_color_buffer_float"))return null;let e=4,t=6,n=Tf(i,E_),s=Tf(i,A_),r=i.createVertexArray(),o=(b,R)=>i.getUniformLocation(b,R),a={src:o(n,"src"),texel:o(n,"texel"),cut:o(n,"cut"),scene:o(s,"src"),glow:o(s,"glow"),strength:o(s,"strength")},c=Math.max(1,Math.min(4,i.getParameter(i.MAX_SAMPLES))),l=0,u=0,h,f,g,m,x=[];function p(b,R){let T=i.createTexture(),w=i.createFramebuffer();i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,T),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA16F,b,R);for(let[I,F]of[[i.TEXTURE_MIN_FILTER,i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]])i.texParameteri(i.TEXTURE_2D,I,F);return i.bindFramebuffer(i.FRAMEBUFFER,w),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0),{tex:T,fb:w,w:b,h:R}}function d(b){i.deleteTexture(b.tex),i.deleteFramebuffer(b.fb)}function y(b,R){if(!(b===l&&R===u)){if(h&&(i.deleteFramebuffer(h),i.deleteRenderbuffer(f),i.deleteRenderbuffer(g),d(m),x.forEach(d)),l=b,u=R,h=i.createFramebuffer(),f=i.createRenderbuffer(),g=i.createRenderbuffer(),i.bindFramebuffer(i.FRAMEBUFFER,h),i.bindRenderbuffer(i.RENDERBUFFER,f),i.renderbufferStorageMultisample(i.RENDERBUFFER,c,i.RGBA16F,b,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,f),i.bindRenderbuffer(i.RENDERBUFFER,g),i.renderbufferStorageMultisample(i.RENDERBUFFER,c,i.DEPTH_COMPONENT24,b,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,g),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("HDR scene target");m=p(b,R),x=Array.from({length:e},(T,w)=>p(Math.max(1,b>>w+1),Math.max(1,R>>w+1))),i.activeTexture(i.TEXTURE0)}}function M(b,R,T){i.bindFramebuffer(i.FRAMEBUFFER,R.fb),i.viewport(0,0,R.w,R.h),i.bindTexture(i.TEXTURE_2D,b.tex),i.uniform2f(a.texel,1/b.w,1/b.h),i.uniform1f(a.cut,T),i.drawArrays(i.TRIANGLES,0,3)}return{begin(b,R){y(b,R),i.bindFramebuffer(i.FRAMEBUFFER,h)},end(b){if(i.bindFramebuffer(i.READ_FRAMEBUFFER,h),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,m.fb),i.blitFramebuffer(0,0,l,u,0,0,l,u,i.COLOR_BUFFER_BIT,i.NEAREST),i.disable(i.DEPTH_TEST),i.disable(i.BLEND),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.bindVertexArray(r),i.activeTexture(i.TEXTURE0+t),b){i.useProgram(n),i.uniform1i(a.src,t),M(m,x[0],.92);for(let R=1;R<e;R++)M(x[R-1],x[R],0);i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE);for(let R=e-1;R>0;R--)M(x[R],x[R-1],0);i.disable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,l,u),i.useProgram(s),i.uniform1i(a.scene,t),i.uniform1i(a.glow,t+1),i.uniform1f(a.strength,b?.16:0),i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,m.tex),i.activeTexture(i.TEXTURE0+t+1),i.bindTexture(i.TEXTURE_2D,x[0].tex),i.drawArrays(i.TRIANGLES,0,3),i.activeTexture(i.TEXTURE0)}}}var T_=`#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec2 uv;
layout(location=2) in vec4 paint;
layout(location=3) in vec3 localNormal;
out vec3 normal;
out vec3 pos;
uniform mat4 matrix;
uniform vec2 lens;
uniform int mode;
out vec3 ray;
out vec2 st;
out vec4 color;
void main(){
 pos=position;normal=mat3(matrix)*localNormal;
 if(mode==-1){
   vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
   ray=mat3(matrix)*vec3(v/lens,-1.);
   gl_Position=vec4(v,1.,1.);
   st=vec2(0);color=vec4(1);
 }else{
   ray=(matrix*vec4(position,1.)).xyz;
   float z=-ray.z;
   gl_Position=vec4(lens*ray.xy,(mode==1||mode==2||mode==10||mode==11||mode==12)?-.09*z-.04:.999999*z-1.6,z);
   st=uv;color=paint;
 }
}`,w_=`#version 300 es
precision highp float;
precision highp int;
in vec3 ray;
in vec3 pos;
in vec3 normal;
in vec2 st;
in vec4 color;
uniform highp sampler2DShadow cityDepth,jetDepth;
uniform mat4 lightProj;
uniform sampler2D skin,grass,rock,noiseMap,mirrorView,skyShade,skyTex;
uniform float height,clock;
uniform vec2 lighting;
uniform int mode;
uniform vec3 sunlight;
uniform mat3 toWorld;
uniform vec3 eye;
out vec4 result;
const vec3 sun=vec3(.754,.592,-.283),sea=vec3(.019,.151,.363);
float sat(float t){return clamp(t,0.,1.);}
float jetLight(vec3 p){
 vec3 uv=(lightProj*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(uv.xy-.5),vec2(.497)))||uv.z<.0||uv.z>24.)return 1.;
 uv.z=min(.999,uv.z-.0049);
 float light=texture(jetDepth,uv);
 return mix(light,1.,smoothstep(4.,24.,(lightProj*vec4(p,1.)).z*.5));
}
float cityLight(vec3 p,float bias){
 vec2 uv=.5+(p.xz-(p.y-9.)*vec2(1.27365,-.47804)-vec2(-340.,1040.))/vec2(1024.,3072.);
 if(any(greaterThan(abs(uv-.5),vec2(.499)))||p.y>104.)return 1.;
 float depth=1.-(p.y+bias)/128.;
 return texture(cityDepth,vec3(uv,depth));
}
float shade(vec3 p){
 vec2 uv=.5+(p.xz-p.y*vec2(1.27365,-.47804))/40000.;
 return textureLod(skyShade,uv,1.3).r*(1.-smoothstep(.46,.5,max(abs(uv.x-.5),abs(uv.y-.5))))*(1.-smoothstep(1850.,3050.,p.y));
}
vec3 skyColor(vec3 n){
 float u=.5+atan(n.x,-n.z)*.15915494,v=.948-.727*asin(clamp(n.y,-1.,1.));
 vec2 t=vec2(.015+u*.97,v);
 vec3 c=textureLod(skyTex,t,0.).rgb;
 if(u<.048||u>.952)c=mix(c,textureLod(skyTex,vec2(1.-t.x,v),0.).rgb,.5*sat(1.-min(u,1.-u)/.048));
 c=mix(c,vec3(.025,.19,.477),sat((.3-v)*4.5));
 // Thin high cirrus: world-direction noise, elongated by upper atmosphere wind.
 // Applied only above the horizon; no extra geometry or simulation changes.
 if(n.y>.035){
   vec2 plane=n.xz/max(.07,n.y);
   vec2 q=vec2(plane.x+.39*plane.y,plane.y-.17*plane.x);
   float a=texture(noiseMap,q*vec2(.027,.082)+vec2(.22,.63)).r;
   float b=texture(noiseMap,q*vec2(.056,.172)+vec2(.67,.17)).r;
   float streak=smoothstep(.36,.74,a*.76+b*.24);
   float layer=streak*.24*smoothstep(.035,.19,n.y)*(1.-smoothstep(.66,1.,n.y));
   c=mix(c,vec3(.78,.85,.93),layer);
 }
 return c;
}
vec3 horizon(vec3 n){
 float facing=max(0.,dot(n,sun));
 return mix(vec3(.647,.816,.971),vec3(.999,.949,.858),.82*pow(facing,4.));
}
vec3 mist(vec3 surface,vec3 n,float d){
 // Bluish skylight scatters at shorter distances than the warm solar haze.
 // Exponential atmosphere, denser near the ground with a gentle horizon transition.
 float altitude=max(0.,height);
 float lowAir=.32*exp(-altitude/1650.);
 float x=max(0.,d-160.)*.000044*(.84+lowAir);
 vec3 air=1.-exp(-x*vec3(.82,1.,1.16));
 return mix(surface,horizon(n),air);
}
vec3 ocean(vec3 p,vec3 n,vec3 col,float d,float shadow){
 vec2 q=p.xz;
 vec2 drift=clock*vec2(.72,.41);
 vec2 a=texture(noiseMap,(q+drift)*.0091).gb-.5;
 vec2 b=texture(noiseMap,(q.yx-drift)*vec2(.0013,.0021)).bg-.5;
 vec2 g=texture(noiseMap,q*vec2(.00018,.00041)+a*.012+drift*.0006).gb-.5;
 vec2 slope=.24*a+.265*b+.175*g;
 vec3 norm=normalize(vec3(slope.x,1.,slope.y));
 vec3 refl=reflect(n,norm);
 float wave=slope.x-.53*slope.y;
 float shore=smoothstep(.31,.67,col.g);
 float deep=1.-smoothstep(.242,.46,col.g);
 float swell=texture(noiseMap,q*.00037+drift*.00028).r;
 vec3 body=mix(col,sea,deep);
 body+=vec3(.008,.066,.122)*(.5+swell)*deep;
 body*=1.+wave*.93+(swell-.42)*(.14+.24*shore);
 float fres=.039+.8*pow(sat(1.+n.y),4.);
 vec3 sky=skyColor(refl);
 vec3 c=mix(body,sky,fres);
 // Wide reflection lobe, individual wave glints and surf around the reef.
 float l=max(0.,dot(refl,sun));
 float spec=.145*pow(l,19.)+.47*pow(l,167.)+1.23*pow(l,1420.);
 float foam=smoothstep(.175,.29,wave)*(.21+.50*shore);
 float surf=smoothstep(.775,.95,col.g)*smoothstep(.15,.55,col.r);
 foam+=surf*(.46+.47*sat(sin(68.*col.r+11.*swell-clock*1.6)+wave*4.));
 c=mix(c,vec3(.92,.997,.986),sat(foam));
 c*=1.-shadow*vec3(.58,.46,.39);
 c+=vec3(1.,.959,.822)*spec*(1.-.94*shadow);
 return c;
}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 n=normalize(ray);
 vec3 view=mode==-1?n:toWorld*n;
 vec3 c=color.rgb;
 float a=1.;
 if(mode==-1){
  if(n.y<0.){
   float d=max(1.,height)/(-n.y);
   c=mist(sea+vec3(.01,.12,.19)*pow(1.+n.y,3.),n,min(d,32500.+.24*d));
   float horizontal=length(n.xz*d);
   if(horizontal>12900.&&d<84000.)c+=vec3(.15,.128,.096)*pow(max(0.,dot(vec3(n.x,-n.y,n.z),sun)),27.)*exp(-.00004*d);
  }else{
   c=skyColor(n);
   c=mix(c,horizon(n),1.-smoothstep(.0,.053,n.y));
   float l=max(0.,dot(n,sun));
   c+=vec3(1.,.869,.65)*(.215*pow(l,15.)+.38*pow(l,211.)+1.37*pow(l,3890.));
   c*=1.-.12*smoothstep(.18,.93,n.y)*smoothstep(2000.,7800.,height);
  }
 }else if(mode==3){
  float d=length(ray),shadow=shade(pos);
  c=texture(skin,st,-.6).rgb;
  vec3 turf=texture(grass,st*357.,-.42).rgb;
  vec3 stone=texture(rock,st*216.,-.42).rgb;
  float canopy=texture(noiseMap,st*35.).r;
  if(pos.y<3.8&&c.b>c.r*1.36&&c.g>c.r*1.18){
    c=ocean(pos,view,c,d,shadow);
  }else{
    float forest=smoothstep(-.018,.083,c.g-c.r);
    vec2 mountainUV=st*71.+pos.y*vec2(.00067,.0029);
    vec3 outcrop=texture(rock,mountainUV,-.68).rgb;
    vec3 detail=mix(stone,turf,forest);
    vec3 grain=texture(grass,st*52.+.28,-.43).rgb;
    float hills=smoothstep(13.,83.,pos.y);
    c*=1.+(detail-vec3(.46,.45,.39))*1.13*sat(1.16-d/4800.);
    c*=1.+(grain.g-.4)*.84+(canopy-.3)*.17;
    vec3 crags=texture(rock,mountainUV*.29+vec2(.4,.1),-.6).rgb;
    float relief=clamp(.015+1.02*outcrop.g+1.09*crags.g,.54,1.44);
    c*=mix(1.,relief,hills*(1.-forest*.64));
    c*=mix(1.,clamp(.26+grain.g*1.58+.14*outcrop.g,.42,1.3),forest*hills);
    c=mix(c,c*vec3(.895,.956,1.08),hills*(1.-forest));
    c*=mix(vec3(1.037,1.,.923),vec3(.88,1.018,.79),forest*hills);
    c*=1.-vec3(.5,.4,.31)*shadow;
    c*=1.-vec3(.64,.54,.42)*(1.-cityLight(pos,.65));
  }
  c*=1.-vec3(.54,.44,.34)*(1.-jetLight(pos));
  float edge=smoothstep(.41,.499,max(abs(st.x-.5),abs(st.y-.5)));
  c=mix(c,sea+vec3(.01,.12,.19)*pow(sat(1.+view.y),3.),edge);
  c=mist(c,view,min(32500.+.24*d,d));
 }else if(mode==1||mode==2){
  vec4 v=texture(skin,st,-.39);
  a=clamp((v.a-.47)/max(fwidth(v.a),.001)+.5,0.,1.);
  if(a<=0.)discard;
  c=v.rgb/max(.82,v.a);
  float mirrorMask=smoothstep(.035,.18,c.b-c.r)*smoothstep(.028,.102,c.b-c.g);
  vec2 m=(st-vec2(.402,.081))*vec2(5.12,9.85);
  if(mode==1&&st.y>.16&&st.y<.56&&abs(st.x-.5)>.261){
    float side=sign(st.x-.5);
    vec2 sideUV=vec2(.5+side*.27-(st.x-.5-side*.335)*2.12,.52-(st.y-.38)*2.54);
    c=mix(c,texture(mirrorView,clamp(sideUV,.015,.985)).rgb,.67*mirrorMask);
  }
  if(mode==1&&all(greaterThan(m,vec2(0)))&&all(lessThan(m,vec2(1))))
    c=mix(c,texture(mirrorView,1.-m).rgb,.91*mirrorMask);
  float lit=lighting.x+lighting.y*(st.x-.5);
  float shiny=smoothstep(.18,.77,max(c.r,c.b));
  float light=1.-.43*shade(eye);
  if(c.g<c.r*1.5){
   float high=(1.-smoothstep(.15,.62,st.y));
   c*=mix(vec3(.847,.932,1.079),vec3(1.094,1.016,.908),sat(lit-.32))*lit*(.64+.36*light);
   float glint=pow(max(0.,dot(sunlight,normalize(vec3(n.xy*.87,-.74)))),7.);
   c+=vec3(1.,.826,.601)*light*(.036+.41*glint)*shiny*high;
   c+=vec3(.012,.019,.032)*high*(1.-shiny);
  }
 }else if(mode==7||mode==8){
  vec4 t=texture(skin,st);c=t.rgb;a=t.a*color.r;
 }else if(mode==9){
   a=color.a;
   if(lighting.y<0.)a*=1.-smoothstep(.0,.51,abs(st.x-.5));
 }
 else if(mode==4){
  vec3 p=eye+toWorld*ray,dir=normalize(toWorld*ray);
  vec3 nw=normalize(cross(dFdx(p),dFdy(p)));if(dot(nw,dir)>0.)nw=-nw;
  bool wall=abs(nw.y)<.5;
  float facade=step(.55,dot(c,vec3(.3,.6,.1)))*step(12.5,p.y);
  c*=.80+.30*max(dot(nw,sun),0.);
  c*=.92+.16*texture(noiseMap,p.xz*.9+p.y*.7).r;
  c*=.93+.14*texture(noiseMap,p.xz*.07+p.y*.05).r;
  if(wall&&facade>0.){
   float t=abs(nw.x)>abs(nw.z)?p.z:p.x;
   vec2 cell=vec2(t/2.1,p.y/3.8),f=fract(cell);
   float w=step(.18,f.x)*step(f.x,.82)*step(.28,f.y)*step(f.y,.78);
   float blurAmount=sat(max(fwidth(cell.x),fwidth(cell.y))*2.-.5);
   w=mix(w,.32,blurAmount);
   c=mix(c,vec3(.10,.17,.23)+.06*hash(floor(cell)),w);
   if(w>.5){
    vec3 refl=reflect(dir,nw);
    float fres=.08+.92*pow(1.-max(dot(-dir,nw),0.),5.);
    c=mix(c,skyColor(refl),fres*.48);
    c+=vec3(1.,.9,.72)*pow(max(dot(refl,sun),0.),300.)*2.2;
   }
  }
  c=mist(c,dir,length(ray));
 }
 else if(mode==13){
  vec3 norm=normalize(normal);
  if(dot(norm,n)>0.)norm=-norm;
  vec3 R=reflect(n,norm),r=toWorld*R;
  float l=max(0.,dot(R,sunlight)),up=(toWorld*norm).y;
  float spec=pow(l,41.),rim=pow(sat(1.+dot(n,norm)),3.);
  vec3 point=eye+toWorld*ray;
  float direct=jetLight(point);
  float light=(1.-.74*shade(point))*direct;
  float diff=max(0.,dot(norm,sunlight))*light;
  vec3 env=mix(vec3(.03,.167,.30),skyColor(vec3(r.x,max(.0,r.y),r.z)),smoothstep(-.13,.14,r.y));
  float skinValue=texture(skin,st,-.36).r;
  if(color.a<.6){
    c=mix(vec3(.015,.05,.083),env,.41+.42*rim);
    c+=vec3(1.,.93,.79)*light*(.24*spec+2.9*pow(l,440.));
  }else{
    float ambient=.564+.122*up-.055*(1.-direct);
    float ao=1.-.235*(1.-smoothstep(.01,.94,abs(pos.x)))*smoothstep(-2.,.84,pos.z)*(1.-smoothstep(5.6,7.7,pos.z));
    c*=(.24+skinValue*.932)*ao;
    c*=vec3(.885,.945,1.014)*ambient+vec3(1.,.969,.891)*(.574*diff);
    c+=env*(.032+.21*rim)+vec3(1.,.937,.79)*light*(.19*spec+.41*pow(l,190.))*(.4+skinValue);
  }
  c=mist(c,view,length(ray));
 }else if(mode==15){
  float leaves=texture(grass,(pos.xz+pos.y*vec2(.55,.41))*.031,-.45).g;
  float canopy=texture(noiseMap,pos.xz*.011).g;
  c*=clamp(.17+1.41*leaves+.44*canopy,.38,1.48);
  c*=1.-.33*shade(pos);
  c=mist(c,view,length(ray));
 }else if(mode==14){
  c*=texture(skin,st).rgb*1.24;
  c*=1.-vec3(.61,.53,.42)*(1.-cityLight(pos,.47));
  c=mist(c*(1.-.4*shade(pos))*(.51+.49*jetLight(pos)),view,length(ray));
 }else if(mode==12||mode==11){
  c*=texture(skin,st).rgb*mix(.68,1.08,smoothstep(-.8,-.25,pos.y));
  c+=vec3(.008,.015,.022);
 }else if(mode==10){
  c*=.81+.16*sat(dot(normalize(cross(dFdx(ray),dFdy(ray))),sunlight));
  c+=vec3(.01,.014,.023);
 }
 else if(mode!=10){
   if(mode==0){
    vec3 wp=eye+toWorld*ray;
    c*=(1.-.4*shade(wp))*(.56+.44*jetLight(wp));
    c*=1.-vec3(.48,.412,.30)*(1.-cityLight(wp,1.18));
   }
   c=mist(c,view,length(ray));
 }
 result=vec4(c,a);
}`;function Rf(i,e,t,n,s){function r(ue,Re){let q=i.createProgram();for(let[$,ce]of[[i.VERTEX_SHADER,ue],[i.FRAGMENT_SHADER,Re]]){let le=i.createShader($);if(i.shaderSource(le,ce),i.compileShader(le),!i.getShaderParameter(le,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(le));i.attachShader(q,le)}if(i.linkProgram(q),!i.getProgramParameter(q,i.LINK_STATUS))throw Error(i.getProgramInfoLog(q));return q}let o=r(T_,w_),a=$o(),c=Sf(i,r,a),l=Ef(i,r),u=new Float32Array(9);i.useProgram(o);let h={};for(let ue of"skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight skyShade skyTex toWorld eye cityDepth jetDepth lightProj".split(" "))h[ue]=i.getUniformLocation(o,ue);let f=i.TEXTURE_2D,g=ue=>i.bindTexture(f,ue),m=i.getExtension("EXT_texture_filter_anisotropic"),x=m?Math.min(8,i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1;function p(ue,Re,q,$=!1,ce=!0){let le=i.createTexture();g(le),i.texImage2D(f,0,i.RGBA,ue,Re,0,i.RGBA,i.UNSIGNED_BYTE,q);for(let Ne of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(f,Ne,$?i.REPEAT:i.CLAMP_TO_EDGE);return i.texParameteri(f,i.TEXTURE_MIN_FILTER,ce?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(f,i.TEXTURE_MAG_FILTER,i.LINEAR),ce&&(i.generateMipmap(f),m&&i.texParameterf(f,m.TEXTURE_MAX_ANISOTROPY_EXT,x)),le}let d=t.map(({w:ue,h:Re,p:q},$)=>p(ue,Re,new Uint8Array(e,q,ue*Re*4),[4,5,6,13,14].includes($)));i.activeTexture(i.TEXTURE5),g(i.createTexture()),i.texImage2D(f,0,i.R8,a.size,a.size,0,i.RED,i.UNSIGNED_BYTE,a.shade),i.generateMipmap(f),i.texParameteri(f,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR);for(let ue of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(f,ue,i.CLAMP_TO_EDGE);i.uniform1i(h.skyShade,5),i.activeTexture(i.TEXTURE7),g(d[0]),i.uniform1i(h.skyTex,7),i.activeTexture(i.TEXTURE0);let y=p(192,64,null,!1,!1),M=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,M),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,f,y,0);let b=i.createRenderbuffer();if(i.bindRenderbuffer(i.RENDERBUFFER,b),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT24,192,64),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("mirror buffer");i.bindFramebuffer(i.FRAMEBUFFER,null);let R=wf(i);["skin","grass","rock","noiseMap","mirrorView"].forEach((ue,Re)=>{i.uniform1i(h[ue],Re),i.activeTexture(i.TEXTURE0+Re),g([d[0],d[4],d[5],d[6],y][Re])}),i.activeTexture(i.TEXTURE0),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA);let T=new Map,w=i.createVertexArray();function I(ue,Re){i.bindBuffer(ue,i.createBuffer()),i.bufferData(ue,Re,i.STATIC_DRAW)}function F(ue,Re,q,$,ce){let le=i.createVertexArray(),Ne=ce===3||ce===1||ce===2;i.bindVertexArray(le);let we=new Uint32Array(e,q,$*4),X=new Float32Array(e,ue,5*Re);if(Ne){let Q=new Uint32Array($*3);for(let C=0;C<$*3;C++)Q[C]=we[C+Math.floor(C/3)];I(i.ARRAY_BUFFER,X),I(i.ELEMENT_ARRAY_BUFFER,Q)}else{let Q=new ArrayBuffer($*72),C=new Float32Array(Q),Ke=new Uint32Array(Q);for(let pe=0,me=0;pe<we.length;pe+=4)for(let ie=pe;ie<pe+3;ie++){let De=5*we[ie];for(let Me=0;Me<5;Me++)C[me++]=X[De+Me];Ke[me++]=we[pe+3]}if(ce===13){let pe=new Float32Array(3*Re);for(let ie=0;ie<we.length;ie+=4){let De=we[ie]*5,Me=we[ie+1]*5,S=we[ie+2]*5,_=X[Me]-X[De],P=X[Me+1]-X[De+1],V=X[Me+2]-X[De+2],K=X[S]-X[De],G=X[S+1]-X[De+1],he=X[S+2]-X[De+2],ne=P*he-V*G,ve=V*K-_*he,Ze=_*G-P*K,re=1/(Math.hypot(ne,ve,Ze)||1);for(let Ae=ie;Ae<ie+3;Ae++){let se=we[Ae]*3;pe[se]+=ne*re,pe[se+1]+=ve*re,pe[se+2]+=Ze*re}}let me=new Float32Array($*9);for(let ie=0,De=0;ie<we.length;ie+=4)for(let Me=ie;Me<ie+3;Me++){let S=we[Me]*3,_=1/(Math.hypot(pe[S],pe[S+1],pe[S+2])||1);me[De++]=pe[S]*_,me[De++]=pe[S+1]*_,me[De++]=pe[S+2]*_}I(i.ARRAY_BUFFER,me),i.enableVertexAttribArray(3),i.vertexAttribPointer(3,3,i.FLOAT,!1,12,0)}I(i.ARRAY_BUFFER,new Uint8Array(Q)),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20)}i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,Ne?20:24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,Ne?20:24,12);let ye={vao:le,idx:Ne};return T.set(q,ye),ye}let v=r(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 void main(){
  vec2 p=position.xz-(position.y-9.)*vec2(1.27365,-.47804);
  gl_Position=vec4((p-vec2(-340.,1040.))/vec2(512.,1536.),1.-position.y/64.,1.);
 }`,`#version 300 es
 precision highp float;
 void main(){}`);i.useProgram(v);let E=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,E),i.activeTexture(i.TEXTURE8);let B=i.createTexture();g(B),i.texImage2D(f,0,i.DEPTH_COMPONENT16,1024,3072,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let ue of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(f,ue,i.CLAMP_TO_EDGE);for(let ue of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(f,ue,i.LINEAR);if(i.texParameteri(f,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(f,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,f,B,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Shadow atlas");i.enable(i.DEPTH_TEST),i.viewport(0,0,1024,3072),i.clear(i.DEPTH_BUFFER_BIT);for(let{a:ue,count:Re,b:q,n:$,mode:ce}of[s.city,s.palms,s.trees]){let le=F(ue,Re,q,$,ce);i.bindVertexArray(le.vao),i.drawArrays(i.TRIANGLES,0,$*3)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.deleteFramebuffer(E),i.deleteProgram(v),i.useProgram(o),i.uniform1i(h.cityDepth,8),i.activeTexture(i.TEXTURE0);let O=r(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 uniform mat4 xform;
 void main(){gl_Position=xform*vec4(position,1.);}`,`#version 300 es
 precision highp float;
 void main(){}`),L=i.getUniformLocation(O,"xform"),k=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,k),i.activeTexture(i.TEXTURE9);let U=i.createTexture();g(U),i.texImage2D(f,0,i.DEPTH_COMPONENT16,512,512,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let ue of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(f,ue,i.CLAMP_TO_EDGE);for(let ue of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(f,ue,i.LINEAR);if(i.texParameteri(f,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(f,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,f,U,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Airframe depth map");i.bindFramebuffer(i.FRAMEBUFFER,null),i.uniform1i(h.jetDepth,9),i.activeTexture(i.TEXTURE0);let J=i.createVertexArray(),W=i.createBuffer();i.bindVertexArray(J),i.bindBuffer(i.ARRAY_BUFFER,W),i.bufferData(i.ARRAY_BUFFER,4*Vs*72,i.DYNAMIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,24,12),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20);let ee=new Float32Array(4*Vs*18),de=new Uint32Array(ee.buffer),xe=!1;return{start(ue,Re,q,$,ce,le=!1){i.activeTexture(i.TEXTURE4),g(le?d[0]:y),i.activeTexture(i.TEXTURE0),le||!R?i.bindFramebuffer(i.FRAMEBUFFER,le?M:null):R.begin(ue,Re),i.viewport(0,0,ue,Re),i.disable(i.BLEND),xe=!1,i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),u.set([n[0],n[1],n[2],n[4],n[5],n[6],n[8],n[9],n[10]]),i.uniformMatrix3fv(h.toWorld,!1,u),i.uniform3f(h.eye,n[12],n[13],n[14]),i.uniform2f(h.lens,2*q/ue,2*q/Re),i.uniformMatrix4fv(h.matrix,!1,n),i.uniform1i(h.mode,-1),i.uniform1f(h.clock,$),i.uniform1f(h.height,ce);let Ne=we=>n[we]*.754+n[we+1]*.592-n[we+2]*.283;i.uniform3f(h.sunlight,Ne(0),Ne(4),Ne(8)),g(d[0]),i.bindVertexArray(w),i.drawArrays(i.TRIANGLES,0,3),i.enable(i.DEPTH_TEST)},capture(){},jetShadow(ue,Re){i.bindFramebuffer(i.FRAMEBUFFER,k),i.useProgram(O),i.viewport(0,0,512,512),i.enable(i.DEPTH_TEST),i.enable(i.POLYGON_OFFSET_FILL),i.polygonOffset(1.4,1),i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT);for(let[{a:q,count:$,b:ce,n:le,mode:Ne},we]of Re){let X=T.get(ce)||F(q,$,ce,le,Ne);i.bindVertexArray(X.vao),i.uniformMatrix4fv(L,!1,ue.clone().multiply(we).elements),i.drawArrays(i.TRIANGLES,0,le*3)}i.disable(i.POLYGON_OFFSET_FILL),i.useProgram(o),i.uniformMatrix4fv(h.lightProj,!1,ue.elements)},clouds(ue,Re,q,$){i.enable(i.BLEND),i.depthMask(!1),xe=!0,i.bindVertexArray(w),c(ue,Re,q,$),i.useProgram(o)},canopyRain(ue,Re,q,$,ce){ce<=0||(i.enable(i.BLEND),i.depthMask(!1),xe=!0,i.disable(i.DEPTH_TEST),i.bindVertexArray(w),l(ue,Re,q,$,ce),i.enable(i.DEPTH_TEST),i.useProgram(o))},finish(ue){R?.end(ue)},draw(ue,Re,q,$,ce,le,Ne,we=!1){let X;if(we){let Q=new Uint32Array(e,q,4*$),C=new Float32Array(e,ue,5*Re);for(let Ke=0,pe=0;Ke<$*4;Ke+=4)for(let me=Ke;me<Ke+3;me++){let ie=Q[me]*5;ee[pe]=C[ie],ee[pe+1]=C[ie+1],ee[pe+2]=C[ie+2],ee[pe+3]=C[ie+3],ee[pe+4]=C[ie+4],de[pe+5]=Q[Ke+3],pe+=6}i.bindBuffer(i.ARRAY_BUFFER,W),i.bufferSubData(i.ARRAY_BUFFER,0,new Uint8Array(ee.buffer,0,$*72)),X={vao:J,idx:!1}}else X=T.get(q)||F(ue,Re,q,$,ce);let ye=ce>=7&&ce<=9;ye!==xe&&(xe=ye,i.depthMask(!ye),ye?i.enable(i.BLEND):i.disable(i.BLEND)),ce===1||ce===2?i.enable(i.SAMPLE_ALPHA_TO_COVERAGE):i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.uniformMatrix4fv(h.matrix,!1,n),i.uniform1i(h.mode,ce),i.uniform2f(h.lighting,le,Ne),g(d[ce]||d[0]),i.bindVertexArray(X.vao),X.idx?i.drawElements(i.TRIANGLES,$*3,i.UNSIGNED_INT,0):i.drawArrays(i.TRIANGLES,0,$*3)}}}var Mt=(i,e,t,n=255)=>Math.floor(Xe(i,0,255))|Math.floor(Xe(e,0,255))<<8|Math.floor(Xe(t,0,255))<<16|n<<24,ut=(i,e)=>Mt((i&255)*e,(i>>8&255)*e,(i>>16&255)*e),be=i=>Mt(i>>16,i>>8&255,i&255),_t=class{constructor(){this.v=[],this.t=[]}point(e,t,n,s=0,r=0){return this.v.push(e,t,n,s,r),this.v.length/5-1}tri(e,t,n,s){this.t.push(e,t,n,s)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(n,s,e,r)}grid(e,t,n,s=-1){let r=this.v.length/5;for(let o=0;o<=t;o++)for(let a=0;a<=e;a++){let c=a/e,l=o/t,u=n(c,l,a,o),h=this.point(...u,...u.length===3?[c,l]:[]);o&&a&&this.quad(h-e-2,h-e-1,h,h-1,typeof s=="function"?s(c,l,a,o):s)}return this}face(e,t,n,s,r,o=1){this.quad(this.point(...e,0,0),this.point(...t,o,0),this.point(...n,o,o),this.point(...s,0,o),r)}box(e,t,n,s,r,o,a){let c=e-s/2,l=e+s/2,u=n-o/2,h=n+o/2,f=t-r/2,g=t+r/2;this.face([c,g,u],[l,g,u],[l,g,h],[c,g,h],a),this.face([c,f,u],[l,f,u],[l,f,h],[c,f,h],ut(a,.38)),this.face([c,g,u],[c,g,h],[c,f,h],[c,f,u],ut(a,.48)),this.face([l,g,u],[l,g,h],[l,f,h],[l,f,u],ut(a,.94)),this.face([c,g,h],[l,g,h],[l,f,h],[c,f,h],ut(a,.69)),this.face([c,g,u],[l,g,u],[l,f,u],[c,f,u],ut(a,.79))}bake(e,t=0){let n=e.reserve(this.v.length*4),s=e.reserve(this.t.length*4);if(!n||!s||this.v.length>16e5)throw Error("Scene buffer full");return new Float32Array(e.memory.buffer,n,this.v.length).set(this.v),new Uint32Array(e.memory.buffer,s,this.t.length).set(this.t),{a:n,b:s,count:this.v.length/5,n:this.t.length/4,mode:t}}};function Qo(i,e,t=!1){for(let n=0;n<i.v.length;n+=5){let s=i.v[n],r=i.v[n+1],o=i.v[n+2];i.v[n+3]=(t?r:s+.19*r)*.118+.39,i.v[n+4]=o*.117+.45}return i.bake(e,13)}function an(i,e,t,n=24,s=0,r=0){i.grid(n,e.length-1,(o,a,c,l)=>{let[u,h,f,g,m=s]=e[l],x=2*gt*o;return[m+h*Math.sin(x),g+f*Math.cos(x),u]},(o,a,c,l)=>{let u=(c-.5)*gt*2/n,h=ut(t,(.77+.142*Math.cos(u)+.045*Math.sin(u)+.026*Math.cos(2*u)+l%2*.021)*(r&&c%2?.74:1));return t===be(4813190)?h&16777215|1711276032:h})}function ea(i,e,t,n=.12){let s=e.map(([r,o,a])=>[r,o-n,a]);for(let r=1;r<e.length-1;r++)i.tri(...[e[0],e[r],e[r+1]].map(o=>i.point(...o)),t),i.tri(...[s[0],s[r],s[r+1]].map(o=>i.point(...o)),ut(t,.59));for(let r=0;r<e.length;r++){let o=(r+1)%e.length;i.face(e[r],e[o],s[o],s[r],ut(t,.72))}}function Fl(i,e){let t=new _t,n=new _t,s=[],r=[],o=[],a=[],c=be(e?11976643:10267065),l=be(2372420),u=be(5920082),h=be(e?16760360:14357035),f=e?.915:1,g=e?6.6:9.55,m=e?.93:1.55;an(n,[[-10.6*f,.024,.024,-.1],[-9.5*f,.34,.32,-.05],[-8.3*f,.59,.56,0],[-7.6*f,.68,.67,0],[-6,.81,.82,.02],[-4,.91,.92,0],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],c,32),an(n,[[-8.2,.06,.02,.57],[-7,.56,.14,.67],[-4,.78,.24,.87],[-2.2,.49,.2,.99],[-1.4,.15,.09,1]],l),an(n,[[-7.36,.1,.04,.79],[-6.85,.45,.48,.87],[-6.2,.61,.7,.87],[-5.65,.635,.77,.88],[-4.5,.65,.76,.9],[-3.65,.61,.66,.94],[-2.65,.44,.49,.97],[-1.85,.1,.1,1.08]],be(4813190),32);for(let[x,p,d]of[[-6.3,.61,.71],[-4.72,.66,.77],[-3.1,.56,.58]])an(n,[[x-.045,p,d,.91],[x+.045,p,d,.91]],l);n.box(0,1.68,-5.7,.07,.02,.91,be(15005439));for(let x of[-1,1]){let y=function(L,k,U=0){return[p+x*(.15+k*(e?.39:.18)+U),k,L]},p=x*m;an(n,[[-3.4,.69,.58,-.38,p*.95],[-2.95,.84,.76,-.38,p],[0,.96,.96,-.24,p],[3,.95,.94,-.15,p],[5.5,.86,.92,-.13,p],[6.4,.8,.82,-.1,p],[7,.76,.78,-.1,p]],c),n.box(p,-.37,-3.4,1.43,1.38,.71,c),n.box(p,-.37,-3.77,1.24,1.13,.05,be(1120034)),an(n,[[6.2,.82,.84,-.09],[6.5,.85,.85,-.09],[7.25,.78,.78,-.09],[7.55,.8,.8,-.09],[8.25,.635,.635,-.09],[8.26,.575,.575,-.09]],u,32,p,1),an(n,[[8.22,.58,.58,-.09],[8.26,.55,.55,-.09],[8.27,0,0,-.09]],be(2299925),32,p);let d=new _t,M=[y(2.1,.5),y(5.77,4.32),y(7.7,4.37),y(6.76,.49)];d.face(...M,ut(c,.7));let b=[y(2.1,.5,-.106),y(5.77,4.32,-.081),y(7.7,4.37,-.081),y(6.76,.49,-.106)];d.face(...b,l);for(let L=0;L<4;L++)d.face(M[L],M[(L+1)%4],b[(L+1)%4],b[L],ut(c,.69));d.face(y(2.77,1.15,.01),y(5.8,4.22,.01),y(7.59,4.26,.01),y(6.84,1.3,.01),l);for(let L of[-.113,.018])d.face(y(5.42,3.8,L),y(5.77,4.33,L),y(7.73,4.38,L),y(7.6,3.85,L),h),d.face(y(3.83,2.1,L),y(4.05,2.34,L),y(7.41,3.63,L),y(7.39,3.44,L),h),d.face(y(3.68,1.91,L),y(3.79,2.01,L),y(7.4,3.35,L),y(7.38,3.24,L),be(16448250));for(let L of[-.118,.022]){let k=(U,J)=>y(U,J,L);d.face(k(5,2.38),k(5.48,3.56),k(5.83,3.58),k(5.33,2.4),be(16773598)),d.face(k(5.6,2.58),k(6,3.54),k(6.34,3.54),k(5.93,2.57),be(16773598))}a.push(Qo(d,i,!0)),ea(n,[[(m+.72)*x,.15,4.1],[4.87*x,-.25,7.3],[4.91*x,-.24,8.5],[(m+.7)*x,.04,8.54],[(m+.57)*x,.02,7.4]],ut(c,.86)),ea(n,[[.5*x,.42,e?-6.5:-5.2],[x*(e?2.45:3.88),.51,.3],[3.1*x,.35,4.4],[.5*x,.37,4]],ut(c,.94));let R=new _t,T=g-2.1,w=e?2.36:2.55,I=w+1.51;ea(R,[[0,.47,-.74],[x*T,.27,w],[x*T,.27,I],[x*T*.23,.42,3.73],[0,.45,4.26]],c,.15),R.face([0,.48,-.75],[x*T,.28,w],[x*T,.28,w+.14],[0,.48,-.45],ut(c,.76)),R.face([x*.3,.48,3.15],[x*(T-.12),.29,I-.48],[x*(T-.12),.29,I-.38],[x*.3,.48,3.24],ut(c,.51)),R.face([x*(T-.37),.31,w-.09],[x*T,.29,w],[x*T,.29,I],[x*(T-.37),.31,I-.02],h),R.box(x*T,.22,w+.48,.1,.08,.28,be(x>0?1179520:16720384));for(let L of[.42,.69,.88]){let k=Math.abs(L);R.face([x*T*k,.54-k*.2,-.68+k*3.29],[x*T*(k+.006),.54-k*.2,-.68+k*3.29],[x*T*(k+.006),.54-k*.2,3.32+k*.28],[x*T*k,.54-k*.2,3.32+k*.28],ut(c,.54))}let F=(L,k,U,J,W,ee,de=.065)=>{let xe=ue=>.475-.2*ue/T+de;R.face([x*L,xe(L),k],[x*U,xe(U),J],[x*U,xe(U),J+W],[x*L,xe(L),k+W],ee)};for(let L=0;L<3;L++)F(.78+L*.23,.8+L*.11,.975+L*.23,.87+L*.11,.075,be(14994562));F(.48,2.77,T-.2,I-.67,.029,be(3622227)),F(.37,2.86,T-.2,I-.58,.024,be(12830403));for(let L=0;L<5;L++){let k=.14+L*.152;F(T*k,-.34+3.28*k,T*(k+.13),-.34+3.28*(k+.13),.04,be(3753561))}for(let L=0;L<3;L++)F(T-1.43+L*.16,w-.41,T-1.32+L*.16,w-.353,.058,be(3422779));let v=T*.6,E=e?2.36:2.39;F(v-.95,E-.13,v+.95,E-.13,.26,be(3621712),.076);for(let[L,k,U,J]of[[.46,.46,.085,3490640],[.345,.135,.094,14409947]]){let W=R.point(x*v,.475-.2*v/T+U,E),ee=[];for(let de=0;de<10;de++){let xe=de*gt/5,ue=de%2?k:L,Re=v+Math.sin(xe)*ue;ee.push(R.point(x*Re,.475-.2*Re/T+U,E-Math.cos(xe)*ue))}for(let de=0;de<10;de++)R.tri(W,ee[de],ee[(de+1)%10],be(J))}s.push(Qo(R,i));for(let[L,k]of[[6.56,.848],[7.34,.807],[7.62,.8],[8.18,.679]])an(n,[[L,k,k,-.09],[L+.062,k-.003,k-.003,-.09]],be(3157297),32,p);for(let L=0;L<24;L++){let k=(J,W,ee)=>[p+Math.sin(J)*W,-.09+Math.cos(J)*W,ee],U=L*gt/12;n.face(k(U,.841,7.53),k(U+.232,.841,7.53),k(U+.224,.66,8.26),k(U+.018,.66,8.26),ut(u,.83+.27*Math.cos(U)))}let B=new _t;an(B,[[8.26,.545,.545,-.09],[8.29,.438,.438,-.09]],be(14897172),30,p),an(B,[[8.29,.42,.42,-.09],[8.3,.22,.22,-.09],[8.31,0,0,-.09]],be(11808785),30,p);for(let L=0;L<22;L++){let k=(J,W)=>[p+Math.sin(W)*J,-.09+Math.cos(W)*J,8.319],U=L*2*gt/22;B.face(k(.408,U),k(.408,U+.083),k(.09,U+.13),k(.09,U),be(15099166))}r.push(B.bake(i));let O=new _t;an(O,[[-2,.01,.01,0],[-1.56,.127,.127,0],[1.54,.127,.127,0],[1.63,.085,.085,0]],be(16184811),10),O.box(0,0,1.19,.7,.03,.44,l),O.box(0,0,1.18,.03,.63,.4,l),o.push(O.bake(i))}an(t,[[-3.9,.75,.9,.03],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],c,32);for(let x of[-1,1]){an(t,[[-2.8,.85,.77,-.32],[0,.96,.96,-.24],[3,.95,.94,-.15],[5.5,.86,.92,-.13],[6.4,.8,.82,-.1],[7.2,.74,.72,-.1]],c,24,m*x),ea(t,[[.5*x,.42,-3.6],[x*(e?2.45:3.88),.51,.3],[3.1*x,.35,4.4],[.5*x,.37,4]],ut(c,.94));for(let p of[t,n]){p.face([.14*x,1.043,-1.7],[.55*x,.925,-1.55],[.6*x,.852,2],[.13*x,.86,2],ut(c,.85));for(let d=0;d<7;d++){let y=1.45+d*.155;p.face([1.13*x,.769,y],[1.77*x,.813,y],[1.77*x,.813,y+.073],[1.13*x,.769,y+.073],ut(c,.38))}p.box(.64*x,.875,-1.28,.074,.07,2.74,ut(c,.86)),p.box(.788*x,.724,3.54,.063,.071,3.23,ut(c,.62)),p.box(.16*x,.69,4.9,.055,.052,1.6,l)}}return{back:Qo(t,i),body:Qo(n,i),engines:r,w:s,tail:a,missiles:o,span:g,d:m}}function Cf(i,e,t){let n=[],s=si(322),r=be(15065814);for(let m=0;m<16;m++)for(let x=0;x<16;x++){let p=m*32-256,d=x*32-256,y=new _t,M=0,b=0;for(let I=0;I<=32;I++)for(let F=0;F<=32;F++){let v=e[Math.min(511,p+F+256)*512+Math.min(511,d+I+256)]/8;M=Math.max(M,v),b=Math.min(b,v)}let R=M===0?2:32;y.grid(R,R,(I,F,v,E)=>{let B=v*(32/R)+d,O=E*(32/R)+p;return[B*62.5,Math.max(0,e[Math.min(511,O+256)*512+Math.min(511,B+256)]/8),O*62.5,(B+256)/512,(O+256)/512]});let T=y.bake(i,3),w=T;if(R>4){let I=new _t,F=R+1;for(let v=0;v<R;v+=4)for(let E=0;E<R;E+=4){let B=v+F*E,O=B+2+2*F;for(let L=0;L<4;L++){let k=B+L;E||I.tri(k,k+1,O,-1),E+4===R&&I.tri(k+4*F+1,k+4*F,O,-1),v||I.tri(B+(L+1)*F,B+L*F,O,-1),v+4===R&&I.tri(B+L*F+4,B+(L+1)*F+4,O,-1)}E&&I.tri(B,B+4,O,-1),v&&I.tri(B+4*F,B,O,-1),E+4<R&&I.tri(B+4*F+4,B+4*F,O,-1),v+4<R&&I.tri(B+4,B+4*F+4,O,-1)}w={...T,b:i.reserve(I.t.length*4),n:I.t.length/4},new Uint32Array(i.memory.buffer,w.b,I.t.length).set(I.t)}n.push({p:Be(d*62.5+1e3,M*.5,p*62.5+1e3),radius:Math.hypot(1415,M*.5),m:T,lod:w})}let o=si(5335),a=new _t,c=new _t,l=new _t,u=new _t,h=new _t;function f(m,x,p,d,y=5462883,M=9.6){u.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,R])=>u.point(m+b*p/2,M,x+R*d/2,(m+b*p/2)*.041,(x+R*d/2)*.041)),be(y))}function g(m,x,p,d,y,M=r){let b=t(m,x);a.box(m,b+d/2,x,p,d,y,M);let R=m-p/2,T=x+y/2,w=b+d,I=o();if(f(m,x,p-.44,y-.44,d>48?15328727:I<.18?10706497:I<.37?9016986:I<.62?13944223:13223355,w+.13),d<48&&I>.42)for(let F=0;F<3;F++){let v=m+p*.17+F*1.98;a.box(v,w+.34,x-y*.25,1.88,.28,4.35,be(13619923)),a.box(v,w+.51,x-y*.25,1.7,.15,4.18,be(2639194))}if(d>12){for(let F=0;F<4;F++)a.box(m-p*.33+F*2.15,w+.69,x+y*.33,1.62,1.13,1.29,be(12040632));a.box(m-p*.37,w+2.6,x,.143,5,.143,be(7829625))}for(let F of[-1,1])a.box(m+F*(p*.5-.25),w+.32,x,.44,.69,y,ut(M,1.07));a.box(m,w+.55,x+y*.19,p*.138,1.32,y*.23,ut(M,.85)),a.box(m,w+1.23,x+y*.19,p*.11,.092,y*.18,be(5464169)),a.box(m-p*.27,w+.44,x-y*.27,3,1.12,2.71,be(10921636)),c.face([R+.08,b+.54,T],[R+.08,b+.54,T-y],[R-d*.98,b+.54,T-y+d*.45],[R-d*.98,b+.54,T+d*.45],Mt(8,19,32,115));for(let F of[-1,1])a.box(m+F*(p*.5+.09),b+2.1,x,.23,1.94,y*.84,be(2506320)),a.box(m,b+2.1,x+F*(y*.5+.08),p*.88,1.96,.21,be(2702665));if(c.face([R,b+.6,T],[R+p,b+.6,T],[R+p-d*.98,b+.6,T+d*.45],[R-d*.98,b+.6,T+d*.45],Mt(8,19,32,115)),d>12){for(let F=4;F<d-1;F+=3.8)if(a.box(m,b+F,x,p+.26,d>48?2.24:1.75,y+.26,be(d>48?9280420:5665672)),d>48)for(let v of[-1,1])a.box(m+v*(p*.5+.08),b+F-1.42,x,.87,.49,y+.95,be(16777195)),a.box(m,b+F-1.42,x+v*(y*.5+.08),p+.75,.49,.87,be(16777195));a.box(m,b+d+.6,x,p*.23,1.3,y*.4,ut(M,.83));for(let F of[-1,1]){for(let v=-y/2+.5;v<=y/2;v+=4.2)a.box(m+F*(p/2+.17),b+d/2,x+v,.34,d,.59,M);for(let v=-p/2+.5;v<=p/2;v+=4.8)a.box(m+v,b+d/2,x+F*(y/2+.14),.74,d,.34,M);d>48&&(a.box(m+F*(p*.5-.05),b+d/2,x-.5*y+.7,1.4,d+1.8,2.3,be(16770979)),a.box(m,b+d-2.7,x+F*(y*.5+.47),p+1.4,4.65,.88,be(15525590)),a.box(m,b+d-2.1,x+F*(y*.5+1),6,1.72,.24,be(12606518)))}}}f(-602,1040,68,2820,8814192,9.3),f(-602,1040,62,2820,4277322),f(-507,1040,18,2730,6251106,9.4);for(let m of[-280,40,630,1040,1530,1970,2350])f(-546,m,79,18,6448488,9.46),f(-545,m,77,.43,16234569,9.68);f(-507,1040,.55,2722,16703327,9.75);for(let m of[-1,1]){f(-602+8*m,1080,4.5,2420,3751491,9.72);for(let x=0;x<3;x++)for(let p of[-1,1])f(-602+17*m,1040+p*(1090-x*156),x===0?6:3,x===0?51:26,15855851,9.92)}for(let m of[40,640,1530,2050]){f(-457,m,76,275,10329236,9.24);for(let x=-1;x<=1;x++){let p=m+78*x;a.box(-445,15,p,41,12,51,be(10923694)),a.box(-465.7,14,p,.8,10,46,be(3425878)),a.box(-445,21.13,p,42,.61,52,be(x===0?10332845:14275524));for(let d=0;d<4;d++)a.box(-445,21.52,p-19+d*12,32,.31,2,be(6321281));f(-479,p,22,.58,16765776,9.8)}}for(let m=-325;m<2390;m+=68)f(-602,m,2.6,33,16777215,9.83);for(let m=-1;m<=1;m+=2){f(-602+m*29,1040,.9,2800,16181665,10);for(let x=0;x<6;x++)f(-602+m*(3+4*x),2370,2,45,16777215,9.9)}for(let m=0;m<3;m++){let x=-391+128*m;f(x,1100,18,2540,11250082,9.3),f(x,1100,14,2540,6579818,9.7);for(let p=-145;p<2350;p+=17)f(x,p,.22,6,16772533,9.94);for(let p=0;p<15;p++){let d=-145+175*p;f(-240,d,500,12,7303283,9.81),f(x+36,d+87,46,149,10131856,9.22);for(let y=0;y<8;y++){let M=x+11,b=d+15+y*6;if(f(M,b,6,.26,16116682,9.8),(m+y)%3===1)continue;let R=be([15067099,11546400,1588824,1909028,2132864,11582660][(y+m)%6]);a.box(M,10.36,b+2.1,4.7,1.2,2.4,R),a.box(M,11.02,b+2.1,2.7,.5,2.22,be(2307136)),a.box(M,11.32,b+2.1,1.78,.11,2.2,R)}for(let y=0;y<4;y++){let M=d+24+y*39;g(x+59,M,25+s()*39,4+s()**3*29,21+s()*10,ut(r,.68+s()*.32)),a.box(x+3,10.66,M,2,1.4,4,be([16138786,2648459,15658734][y%3]))}}}g(-35,1245,32,91,73),g(-33,1170,33,32,55),g(-31,1309,28,21,32);for(let m of[82,426,778,1245,1623,1950,2185]){f(6,m,57,79,14339510,10.01),f(8,m,25,54,16775917,10.1),f(8,m,22,51,1755097,10.17);for(let x=-3;x<=3;x++)a.box(26,10.42,m+x*8,3.8,.72,1.22,be(16773080)),a.box(30,11.58,m+x*8,.15,3,.15,be(5591371)),a.box(30,13.07,m+x*8,3.2,.26,3.2,be(x%2?15947318:16775633))}f(43,1100,3.8,2430,14204048,8.5),f(-65,1250,112,212,12696754,9.34);for(let m=0;m<3300;m++){let x=s()*3400-3350,p=s()*7400-3200;m<300&&(x=11+s()*69,p=s()*2500-150),m>=300&&m<725&&(x=-(m%3)*128-391+(m%2?9:-9),p=s()*2460-117);let d=t(x,p);if(d<3||m>=725&&x>-730&&x<10&&p>-320&&p<2500)continue;let y=6+s()*12;if(m<725){let T=d+y,w=h.point(x,T,p);h.tri(w,h.point(x+.3,d,p+.23),h.point(x-.3,d,p-.23),be(5783851)),h.tri(w,h.point(x+.22,d,p-.29),h.point(x-.22,d,p+.29),be(7361835));for(let I=0;I<11;I++){let F=2.4*I+m,v=Math.cos(F)*y*(.29+.17*s()),E=Math.sin(F)*y*(.29+.17*s()),B=h.point(x+.54*v+.18*E,T+y*.052,p+.54*E-.18*v),O=h.point(x+.54*v-.18*E,T+y*.052,p+.54*E+.18*v),L=h.point(x+v*.56,T+y*.129,p+E*.56),k=h.point(x+v,T-y*s()*.32,p+E),U=be([7312425,3627290,5993756,8623406][I%4]);h.quad(w,B,L,O,U),h.quad(L,B,k,O,ut(U,.66));let J=x-y*.75,W=p+.34*y;c.tri(c.point(J,d+.78,W),c.point(J+v*.54-E*.21,d+.79,W+E*.54+v*.21),c.point(J+v,d+.78,W+E),Mt(7,22,18,127))}c.face([x-.38,d+.79,p-.2],[x+.38,d+.79,p+.2],[x-y*.75+.38,d+.79,p+y*.34],[x-y*.75-.38,d+.79,p+y*.34],Mt(7,21,14,103));continue}let M=l.point(x,d+y,p),b=l.point(x+.8,d,p),R=l.point(x-.8,d,p);l.tri(M,b,R,be(7361835));for(let T=0;T<6;T++){let w=T*gt/3,I=Math.cos(w)*y*.44,F=Math.sin(w)*y*.44;l.tri(M,l.point(x+I,d+y*.68,p+F),l.point(x+I*.57+F*.38,d+y*1.08,p+F*.57-I*.38),be(T%2?4742945:6849328))}c.face([x-2,d+.55,p-2],[x+2,d+.55,p+2],[x-y+3,d+.55,p+5],[x-y-5,d+.55,p+2],Mt(12,21,14,100))}for(let m=0;m<910;m++){let x=-391+128*(m%3)+96,p=o()*2560-175,d=x+o()*19,y=p,M=t(d,y);if((y+145)%175<11||(y+145)%175>167||M<5||d>-59&&Math.abs(y-1245)<140)continue;let b=5+o()*11,R=2+o()*4,T=be([6787118,5338914,3297056,4749357,7572006][m%5]),w=l.point(d,M+.57*b,y);l.tri(w,l.point(d-.27,M,y+.25),l.point(d+.27,M,y-.25),be(6115384)),l.tri(w,l.point(d+.27,M,y+.25),l.point(d-.27,M,y-.25),be(6115384));for(let I=0;I<4;I++){let F=1.98*I+m,v=I?d+R*.62*Math.cos(F):d,E=I?y+R*.6*Math.sin(F):y,B=M+b*(I?.68+.12*o():.83),O=R*(I?.5+o()*.36:.85),L=l.point(v,B+.71*O,E),k=l.point(v,B-1.11*O,E),U=[];for(let J=0;J<8;J++){let W=J*gt*.25+m*.12,ee=O*(.75+o()*.48);U.push(l.point(v+ee*Math.cos(W),B+O*(.47*o()-.37),E+ee*Math.sin(W)))}for(let J=0;J<8;J++){let W=.98+.14*Math.cos(J*gt*.25+m*.12)-I*.075;l.tri(L,U[J],U[(J+1)%8],ut(T,W)),l.tri(k,U[J],U[(J+1)%8],ut(T,.6*W))}}}return{chunks:n,palms:h.bake(i),street:u.bake(i,14),city:a.bake(i,4),trees:l.bake(i,15),shadows:c.bake(i,9)}}var R_=Be(1,1,1),C_=Be(),_n=(i,e=new ft,t=R_)=>new Ve().compose(i,e,t),If=i=>i-Math.floor(i);function I_(i){let e=si(196),t=new Float32Array(65536).map(()=>e());function n(a,c){let l=Math.floor(a)&255,u=Math.floor(c)&255,h=If(a),f=If(c),g=l+1&255,m=u+1&255;return h=h*h*(3-2*h),f=f*f*(3-2*f),Ei(Ei(t[l+256*u],t[g+256*u],h),Ei(t[l+256*m],t[g+256*m],h),f)}function s(a,c){let l=0;for(let u=1;u<=64;u*=2)l+=(n(a*u,c*u)-.5)/u;return l}function r(a,c,l,u){let h=new Uint32Array(i.memory.buffer,i.texture(a,c,l),c*l);for(let f=0;f<l;f++)for(let g=0;g<c;g++)h[f*c+g]=u(g/c,f/l,g,f)}let o=new Float32Array(512*512);for(let a=0;a<512;a++)for(let c=0;c<512;c++){let l=c/512,u=a/512;o[c+512*a]=n(l*256,u*256)+.82*n(u*256,l*256)+1.4*n(l*256+u*256,u*256)}r(6,512,512,(a,c,l,u)=>{let h=o[(l+1&511)+u*512]-o[(l+511&511)+512*u],f=o[l+(u+1&511)*512]-o[l+(u+511&511)*512];return Mt(255*$e(.28+s(a*5,c*6)*$e(Math.min(a,c,1-a,1-c)*8)),128+h*104,128+f*104)}),r(14,512,512,(a,c,l,u)=>{let h=202+e()*22+s(18*a,18*c)*29+s(3*a,3*c)*21;return(l%128===0||u%128===0)&&(h-=36),Mt(h,h,h)}),r(7,512,256,(a,c)=>{let l=s(a*5,c*4),u=s(100+a*10,44+c*8),h=(a-.5)*2,f=(c-.55)*2,g=.73-h*h-f*f+.4*l+.24*u-.31*Math.abs(Math.sin(a*11))*Math.abs(f),m=Xe(259-c*82+38*u+45*l+26*h+17*g,160,255);return Mt(m,m+8,Math.min(255,m+22),Math.floor($e(g*3.2)*$e((.94-c)*11)*$e((1-Math.abs(h))*11)*$e(c*11)*245))}),r(8,128,128,(a,c)=>{let l=Math.hypot(a-.5,c-.5)*2,u=$e(1-l);return Mt(255,98+157*u,16+218*u**3,Math.floor(u**2*255))}),r(13,1024,1024,(a,c,l,u)=>{let h=l%128,f=(u+Math.floor(l/128)%2*57)%202,g=183+25*n(a*7,c*9)+28*s(a*11,c*11)+e()*13;return(h<2||f<2)&&(g*=.68),(h===3||f===3)&&(g+=27),((h===5||h===122)&&f%8<2||f===5&&h%8<2)&&(g*=.56),h>41&&h<85&&f>20&&f<73&&(f<23||h<44||h>81||f>70)&&(g*=.69),h>52&&h<76&&f>32&&f<43&&f%4<2&&(g*=.48),Mt(g,g,g)}),r(12,512,512,(a,c,l,u)=>{let h=l%64,f=u%80,g=28+e()*12,m=(Math.floor(u/80)*7+Math.floor(l/64)*11)%8;(h<3||f<3)&&(g=13),(h===4||f===4)&&(g=53),f>9&&f<15&&h%5>1&&h>14&&h<51&&(g=195);let x=Math.hypot(h-32,f-42);if(x<21&&(g=12),x<18&&(g=78-f*.7),x<15&&(g=25+e()*13),x<12&&Math.abs((h-32)*Math.cos(m)+(f-42)*Math.sin(m))<1.6&&(g=226),x>11&&x<14&&Math.sin(12*Math.atan2(f-42,h-32))>.75&&(g=178),(m===4||m===6||m===2)&&(h>9&&h<56&&f>20&&f<58&&(g=17),h>14&&h<53&&f>26&&f<51)){if(m===6&&f%4<1&&h%8>1)return Mt(30,182,117);if(m===4&&f%9<3&&h%10<7)return Mt(208,164,92);if(m===2&&h%12<9)return Mt(73,83,86)}return f>68&&f<72&&h>16&&h<48&&h%3&&(g=155),l<64&&x<14?Mt(169,28,21):Mt(g,g+4,g+8)}),r(11,512,512,(a,c,l,u)=>{let h=51+s(a*5,c*8)*28+e()*12-23*(a%.25<.013||c<.01);return l%128===9&&u%10<6&&(h+=67),(l%4===0||u%4===0)&&(h-=9),Mt(h*.84,h*.91,h*.72)})}var Tr=class{constructor(){this.yaw=this.pitch=this.zy=this.zp=0,this.zoom=1,this.desired=1,this.track=!0,this.override=0,this.chase=!1,this.orbitX=this.orbitY=0,this.z2=1,this.heading=new ft}center(e=!1){this.zy=this.zp=this.orbitX=this.orbitY=0,this.track=!1,this.override=0,e&&(this.desired=1)}swap(){this.chase=!this.chase;let e=this.desired;this.desired=this.zoom=this.z2,this.z2=e}step(e,t,n,s){let r=t.lookX||0,o=t.lookY||0;this.desired=Xe(this.desired*Math.exp((t.zoom||0)*s*1.6),1,4),this.zoom=ti(this.zoom,this.desired,14,s);let a=s*2.7*n.look/this.zoom,c=Math.abs(r)+Math.abs(o)>.015;if(c?(this.override||(this.zy=this.yaw,this.zp=this.pitch),this.override=.86,this.zy+=r*a,this.zp=Xe(this.zp-o*a,-1.54,1.54)):this.override=Math.max(0,this.override-s),this.chase&&(this.orbitX+=r*a,this.orbitY=Xe(this.orbitY+o*a,-1.43,1.43),!this.override&&n.returnOrbit&&(this.orbitX=ti(this.orbitX,0,3.8,s),this.orbitY=ti(this.orbitY,0,3.8,s))),!this.override&&e.a.lock&&this.track){if(e.a.los){let h=Hs(e.a,e.b.p),f=Math.atan2(h.x,-h.z),g=Math.atan2(h.y,Math.hypot(h.x,h.z)),m=$e((h.angleTo(Be(0,0,-1))/ii*this.zoom-4)/12);m=m*m*(3-2*m),this.zy=f*m,this.zp=g*m}}else!this.override&&this.track&&!e.a.lock&&this.wasLocked&&(this.zy=this.zp=0);this.wasLocked=e.a.lock;let l=this.zy-this.yaw;l=Math.atan2(Math.sin(l),Math.cos(l));let u=c?22:n.follow;this.yaw+=Xe(l*(1-Math.exp(-s*u)),-s*4.6,s*4.6),this.pitch+=Xe((this.zp-this.pitch)*(1-Math.exp(-s*u)),-s*4.6,s*4.6),this.heading=Bt(this.pitch,-this.yaw,0)}};async function Pf(i){let{instance:{exports:e}}=await WebAssembly.instantiate(await(await fetch("render.wasm?v=4")).arrayBuffer()),t=document.createElement("canvas"),n,s=e.memory.buffer,r=e,o=[];e={...r,texture(X,ye,Q){let C=r.texture(X,ye,Q);return o[X]={w:ye,h:Q,p:C},C}};let a=["sky.png","cat.png","hornet.png","albedo.webp","grass.jpg","rock.jpg"];await Promise.all(a.map(async(X,ye)=>{let Q=new Image;Q.src=X,await Q.decode();let C=document.createElement("canvas");C.width=Q.width,C.height=Q.height;let Ke=C.getContext("2d");Ke.drawImage(Q,0,0);let pe=Ke.getImageData(0,0,C.width,C.height);new Uint8Array(s,e.texture(ye,C.width,C.height),pe.data.length).set(pe.data)})),I_(e),e.prepare();let c=new Int16Array(await(await fetch("height.bin")).arrayBuffer()),l=Mf(c),u=Cf(e,c,l),h=[Fl(e,0),Fl(e,1)],f=new _t;f.grid(40,22,(X,ye)=>{let Q=(X-.5)*2.12,C=(.443-ye)*1.193,Ke=.64-.24*Q*Q+.06*(ye>.53?1:0);return[Q*Ke,C*Ke,-Ke]});let g=[f.bake(e,1),f.bake(e,2)],m=new _t,x=new _t;m.box(0,-.935,0,1.3,.14,2.4,be(1646376)),m.box(0,-.86,-.76,1.3,.51,.22,be(1514274));let p=new _t;m.box(0,-.69,.99,1.14,.91,.33,be(2106417)),m.box(0,-.44,.65,.59,.62,.22,be(1053721)),p.face([-.255,-.16,.52],[.255,-.16,.52],[.255,-.71,.5],[-.255,-.71,.5],-1);for(let X of[-1,1]){let ye=X*.56;m.box(ye,-.61,.39,.18,.61,1.68,be(2434865)),m.box(ye,-.29,.39,.13,.04,1.68,be(5066835)),m.box(ye,-.26,.39,.083,.05,1.68,be(1251359)),m.box(X*.31,-.7,.03,.24,.14,.77,be(4344377));for(let Q=0;Q<28;Q++)m.box(ye,-.23,.055*Q-.39,.013,.012,.014,be(12369088));p.face([X*.105,-.18,.49],[X*.18,-.18,.49],[X*.226,-.59,.48],[X*.151,-.59,.48],Mt(200,191,146)),m.box(.17*X,-.27,.477,.086,.055,.021,be(10265767)),m.box(.17*X,-.27,.455,.06,.026,.021,be(2435380)),x.face([X*.23,-.52,-.59],[X*.5,-.405,-.59],[X*.5,-.405,.34],[X*.23,-.53,.34],-1),x.face([X*.52,-.411,-.739],[0,-.411,-.739],[0,-.83,-.53],[X*.51,-.83,-.53],-1);for(let Q=0;Q<6;Q++){let C=X*(.046+Q*.067);m.box(C,-.465,-.625,.058,.021,.036,be(1645857)),m.box(C,-.467,-.601,.045,.013,.012,be(Q===1?11807522:3159875)),m.box(C,-.466,-.593,.028,.0025,.005,be(Q===1?16760403:11450029)),m.box(C+.021,-.469,-.596,.003,.003,.004,be(8949137))}}m.box(0,-.65,-.25,.04,.45,.04,be(5199449)),m.box(0,-.41,-.25,.082,.14,.083,be(1119516)),m.box(.018,-.34,-.21,.032,.03,.03,be(16459553));let d=m.bake(e,10),y=x.bake(e,12),M=p.bake(e,11),b=[],R=[];for(let X=0;X<8;X++){let ye=new _t().grid(1,1,(Q,C)=>[Q-.5,.5-C,0],(X+1)*31);R.push(ye.bake(e,7)),b.push(ye.bake(e,8))}let T=new Float32Array(s,e.matrix(),16),w=new Ve,I,F,v,E,B,O,L,k,U=!1,J;function W(){if(J)return;let{pixels:X,shade:ye,size:Q}=$o(),C=[],Ke=new Uint8Array(s,o[6].p,512*512*4);for(let ie=0;ie<512;ie++)for(let De=0;De<512;De++)Ke[4*(De+ie*512)]=ye[Math.round(De*1.5)+Q*Math.round(ie*1.5)];let pe=new Uint32Array(s,r.texture(7,512,512),512*512),me=new Uint32Array(s,o[7].p,512*256);for(let ie=0;ie<128;ie++)for(let De=0;De<256;De++)pe[ie*512+De]=me[ie*1024+De*2];for(let ie=0;ie<=In*2;ie++){let De=ie%2*256,Me=(ie>>1)*128,S=[];for(let G=0;G<8;G++){let he=new _t().grid(1,1,(ne,ve)=>[ne-.5,.5-ve,0,(De+1+ne*253)/511,(Me+1+ve*125)/511],(G+1)*31);S.push(he.bake(r,7))}if(ie===0){R=S;continue}C.push(S);let _=ie>In,P=(ie-1)%In*kt*Dt*on;for(let G=0;G<128;G++)for(let he=0;he<256;he++){let ne=0,ve=0,Ze=0,re=he*(kt-1)/255,Ae=Math.floor(re),se=re-Ae,Le=Math.min(Ae+1,kt-1),ge=G*((_?on:Dt)-1)/127,Oe=Math.floor(ge),Ue=ge-Oe,tt=Math.min(Oe+1,(_?on:Dt)-1);for(let ht=0;ht<(_?Dt:on);ht++){let Nt=_?Oe:on-1-ht,nt=_?Dt-1-ht:Dt-1-Oe,zt=_?tt:Nt,Mn=_?nt:Dt-1-tt,Ri=2*(P+Ae+kt*(nt+Dt*Nt)),Ci=2*(P+Ae+kt*(Mn+Dt*zt)),ln=(Le-Ae)*2,js=(X[Ri]*(1-se)+X[Ri+ln]*se)*(1-Ue)+(X[Ci]*(1-se)+X[Ci+ln]*se)*Ue,Nr=(X[Ri+1]*(1-se)+X[Ri+ln+1]*se)*(1-Ue)+(X[Ci+1]*(1-se)+X[Ci+ln+1]*se)*Ue,Qi=(1-ne)*js*58e-5;ne+=Qi,ve+=Qi*Nr,Ze+=Qi*nt/Dt}let N=Math.max(.001,ne),Se=Ze/N,j=ve/(255*N),te=255*(.36+.34*Se+.49*j),Te=255*(.45+.3*Se+.45*j),Ce=255*(.57+.24*Se+.37*j),Qe=ht=>Math.min(255,ht/(1+Math.max(0,ht/255-.88)*.55));pe[De+he+512*(Me+G)]=Mt(Qe(te),Qe(Te),Qe(Ce),Math.round(ne*252))}let V=new Uint8Array(pe.buffer,pe.byteOffset+4*(De+512*Me),4*(127*512+256)),K=V.slice();for(let G=2;G<126;G++)for(let he=8;he<1016;he++){let ne=G*2048+he;K[ne]=(V[ne-8]+4*V[ne-4]+6*V[ne]+4*V[ne+4]+V[ne+8])/16}for(let G=2;G<126;G++)for(let he=8;he<1016;he++){let ne=G*2048+he;V[ne]=(K[ne-4096]+4*K[ne-2048]+6*K[ne]+4*K[ne+2048]+K[ne+4096])/16}}J=C}try{let X=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(X?.createShader){let ye=Rf(X,s,o,T,u);U=!0,e={...e,...ye},t.addEventListener?.("webglcontextlost",()=>{if(!U)return;let Q=document.createElement("canvas");n=Q.getContext("2d",{alpha:!1,desynchronized:!0}),t.replaceWith(Q),t=Q,U=!1,e=r,I=F=0,Ne=-10,W()},{once:!0})}}catch(X){console.warn("Graphics fallback",X),t=document.createElement("canvas")}U||(W(),n=t.getContext("2d",{alpha:!1,desynchronized:!0})),i.append(t);function ee(X,ye=w,Q=1,C=0){T.set((ye===w?O:new Ve().multiplyMatrices(O,ye)).elements),e.draw(X.a,X.count,X.b,X.n,X.mode,Q,C)}function de(X){let ye=X.clone().applyMatrix4(O),Q=-ye.z||1e-5;return{x:.5+v*ye.x/Q/I,y:.5-v*ye.y/Q/F,d:Q,f:v/I}}function xe(X,ye,Q,C=Q){ee(X,_n(ye,L,Be(Q,C,1)))}function ue(X,ye,Q){let C=h[X.type],Ke=X.p,pe=_n(Ke,X.q),me=X.type?0:X.sweep*.69,ie=Be(.754,.592,-.283).applyQuaternion(X.q.clone().invert()),De=.52+.43*$e(ie.y)+.08*Math.abs(ie.x),Me=13*$e(ie.y*2-.5);ee(Q?C.back:C.body,pe,De,Me);for(let S=0;S<2;S++){let _=S?1:-1;if(ee(C.w[S],pe.clone().multiply(_n(Be(_*2.1,0,0),Bt(0,-_*me,0))),De,Me),(!X.tail||S)&&ee(C.tail[S],pe,.63+.43*$e(_*ie.x),1),X.msl>S&&ee(C.missiles[S],pe.clone().multiply(_n(Be(_*3,-.13,1.47)))),!Q&&X.rpm>.62&&X.engine!==_){ee(C.engines[S],pe);let P=Be(_*C.d,-.09,8.47).applyMatrix4(pe),V=X.rpm>.99?3.5:1.85+.24*X.rpm;if(xe(b[X.rpm>.99?7:4],P,V),X.rpm>1)for(let K=1;K<=9;K++){let G=(X.rpm-1)*3.2+.22;xe(b[Math.max(0,7-K)],Be(_*C.d,-.09,8.36+K*G).applyMatrix4(pe),1.82-.057*K)}}if(Math.abs(X.g)>4)for(let P=0;P<5;P++){let V=Be(_*(2.5+P*.61),.65,.85+P*.64).applyMatrix4(pe);xe(R[0],V,3.9,1.1)}}}let Re=new _t;for(let X=0;X<2*Vs;X++)Re.face([0,0,0],[0,0,0],[0,0,0],[0,0,0],0);let q=Re.bake(e,9),$=new Float32Array(s,q.a,q.count*5),ce=new Uint32Array(s,q.b,q.n*4);function le(X,ye){if(!X.wake||X.dead||X.p.distanceTo(B)>2300)return;let Q=[Ll(X,ye),...X.wake],C=0;for(let Ke of["left","right"]){let pe=null;for(let me=0;me<Q.length;me++){let ie=Q[me][Ke],De=$e((ye-Q[me].t)*1.5),Me=me?ie.clone().sub(Q[me-1][Ke]):X.v.clone().negate();Me.lengthSq()<.001&&(Me=X.v.clone().negate());let S=Me.cross(B.clone().sub(ie)).normalize().multiplyScalar(.074+De*.54),_=[ie.clone().add(S),ie.clone().sub(S)];if(pe){let P=Q[me].strength*(1-De)**1.39,V=Mt(237,249,255,Math.round((U?76:31)*P));ce[C*8+3]=ce[C*8+7]=V;let K=20*C;for(let G of[pe[0],pe[1],_[1],_[0]])$[K]=G.x,$[K+1]=G.y,$[K+2]=G.z,K+=5;C++}pe=_}}T.set(O.elements),e.draw(q.a,q.count,q.b,C*2,9,1,-1,!0)}let Ne=-10;function we(X,ye,Q,C,Ke,pe){let me=X.a,ie=X.b,De=C/Ke,Me=Math.max(32,Math.round(C*pe)),S=Math.max(32,Math.round(Ke*pe));Me*S>25e5&&(Me=Math.floor(Math.sqrt(247e4*De)),S=Math.floor(Me/De)),(I!==Me||F!==S)&&(I=t.width=Me,F=t.height=S,U||(E=new ImageData(new Uint8ClampedArray(s,e.pixels(),Me*S*4),Me,S)));let _=ye.chase||me.dead,P=Be(Q.x*.01,Q.y*.01,Q.z*.01),V=ye.zoom,K=$e((Math.abs(Math.sin(ye.yaw))-.052)*5.8);P.x+=.104*K*Math.sign(Math.sin(ye.yaw)),P.y+=.038*K+.032*$e(-ye.pitch*2);let G=Q.motion*(Math.max(0,Math.abs(me.g)-4)*57e-5+(me.flash>0?.002:0));if(!_)L=me.q.clone().multiply(ye.heading).multiply(Bt((Q.pitch||0)*ii+Math.sin(X.time*43)*G,-Q.yaw*ii,Q.tilt*ii)),B=Be(0,1.37,-5.84).add(P).applyQuaternion(me.q).add(me.p),v=Math.max(F*1.02,Math.min(I,F*2.25))*.5/Math.tan(Q.fov*ii*.5)*V;else{let se=me.q.clone(),Le=Be(1,0,0).applyQuaternion(se).y,ge=Be(0,1,0).applyQuaternion(se).y;se.multiply(Bt(0,0,-Math.atan2(Le,ge)*(1-Q.roll)));let Oe=Q.distance*Math.max(1,.82/De);L=se.multiply(Bt(-Math.atan2(Q.height,Oe)-ye.orbitY,-ye.orbitX,0)),B=Be(Q.offset,0,Oe).applyQuaternion(L).add(me.p),B.y=Math.max(B.y,l(B.x,B.z)+2),L=L.clone().multiply(Bt(.135/V,0,0)),v=Math.max(F*1.05,Math.min(I,F*2.2))*.5/Math.tan(Q.lens*ii*.5)*V}if(U){let se=Be(.754,.592,-.283).normalize(),Le=new Ve().lookAt(se,C_,Be(0,1,0)).setPosition(me.p).invert(),ge=new Ve().makeScale(1/12,1/12,-1/12).multiply(Le),Oe=_n(me.p,me.q),Ue=h[me.type],tt=[[Ue.body,Oe]];for(let N=0;N<2;N++){let Se=N?1:-1,j=Oe.clone().multiply(_n(Be(Se*2.1,0,0),Bt(0,me.type?0:-Se*me.sweep*.69,0)));tt.push([Ue.w[N],j]),(!me.tail||N)&&tt.push([Ue.tail[N],Oe])}e.jetShadow(ge,tt)}if(!_&&me.type===0&&(Math.abs(X.time-Ne)>.14||X.time===0)){Ne=X.time;let se=_n(B,me.q.clone().multiply(Bt(.018,gt,0)));T.set(se.elements),e.start(192,64,100,X.time,B.y,!0),O=se.clone().invert();for(let Le of u.chunks)Le.p.clone().applyMatrix4(O).z<1600&&ee(Le.lod);ee(h[ie.type].body,_n(ie.p,ie.q)),e.capture()}let he=_n(B,L);O=he.clone().invert(),k=vt(L),T.set(he.elements),e.start(I,F,v,X.time,B.y);let ne=(se,Le)=>{let ge=se.clone().applyMatrix4(O);return ge.z<Le&&Math.abs(ge.x)<-ge.z*I/(2*v)+Le*1.7&&Math.abs(ge.y)<-ge.z*F/(2*v)+Le*1.7};for(let se of u.chunks)ne(se.p,se.radius)&&ee(se.p.distanceToSquared(B)>41e6?se.lod:se.m);B.length()<13e3&&ne(Be(-250,0,1e3),1800)&&(ee(u.street),ee(u.city),B.length()<5900&&(ee(u.trees),ee(u.palms),U||ee(u.shadows)));for(let se of X.bogeys||[ie])Q.originalAirframes?.has(se.modelId)||ue(se,ye,!1);_?Q.originalAirframes?.has(me.modelId)||ue(me,ye,!1):Q.originalCockpit||ue(me,ye,!0),_&&le(me,X.time);for(let se of X.bogeys||[ie])se.los&&le(se,X.time);let ve=0;if(U)e.clouds(he,2*v/I,2*v/F,Q.quality===1?.59:pe<.81?.78:1);else{let se=Be(0,1,0),Le=new ft().setFromRotationMatrix(new Ve().lookAt(B,B.clone().add(k),se));for(let ge=0;ge<ri.length;ge++){let Oe=ri[ge],Ue=Oe.pos.distanceTo(B);if(Ue<Oe.w*.37&&(ve=Math.max(ve,$e((.37-Ue/Oe.w)*3.1))),Ue>17900||!ne(Oe.pos,Oe.w*.69)||Ue<Oe.w*.1)continue;let tt=Math.abs(Oe.pos.y-B.y)/Ue,N=$e((18e3-Ue)/5e3)*$e((Ue/Oe.w-.1)*3),Se=$e((tt-.37)*3.9);for(let j=0;j<2;j++){let te=N*(j?Se:1-Se);if(te<.06)continue;let Te=J[ge%In+j*In][Xe(Math.round(te*8)-1,0,7)];ee(Te,_n(Oe.pos,Le,Be(Oe.w,Oe.w*(.5+.47*tt),1)))}}}for(let se of X.effects){let Le=1-se.life/se.max;se.kind==="smoke"||se.kind==="trail"?xe(R[Math.floor((1-Le)*4)],se.p,(3+se.size*Le)*2):xe(b[Math.floor(7*(1-Le))],se.p,se.size*(se.kind==="boom"?Le*4+.6:5))}for(let se of X.shots)se.rocket&&!Q.originalStores?.has(se.storeId)&&xe(b[7],se.p,7);let Ze=_n(me.p,me.q),re=Ze.clone().multiply(_n(Be(0,1.37,-5.84)));if(!_&&(Q.canopyRain&&(U?e.canopyRain(X.time,I,F,me.speed,.95):Af(E.data,I,F,X.time,me.speed,.95)),!Q.originalCockpit)){ee(d,re),ee(y,re),ee(M,re);let se=Be(.754,.592,-.283).applyQuaternion(me.q.clone().invert());ee(g[me.type],re,.91+.2*se.y,.42*se.x)}return e.finish?.(Q.quality!==1),U||n.putImageData(E,0,0),{project:de,cam:B,rot:L,external:_,cockpit:(se,Le)=>{let ge=(se-.5)*2.12,Oe=(.443-Le)*1.193,Ue=.64-.24*ge*ge+(Le>.53?.06:0);return de(Be(ge*Ue,Oe*Ue,-Ue).applyMatrix4(re))},haze:ve,front:k,ground:l,renderer:U?"WebGL":"Software"}}return{render:we,ground:l,get canvas(){return t},get gpu(){return U}}}function P_(i,e=.12){return Math.sign(i)*Math.pow(Math.max(0,(Math.abs(i)-e)/(1-e)),1.28)}var ta=class{constructor(){this.before=[],this.held=!1,this.pressAt=0,this.lastTap=-1e3,this.block=!1}poll(e,t,n=!1){let s={events:[]};if(!e)return this.before=[],this.held=this.block=!1,this.dir="",s;let r=e.buttons.map(f=>f.pressed),o=f=>r[f]&&!this.before[f],a=(f,g)=>{o(f)&&s.events.push(g)},[c,l,u,h]=e.axes.map(f=>P_(f));if(n){this.held=!1,this.block=!1,a(0,"enter"),a(1,"back"),a(9,"continue"),a(12,"prev"),a(13,"next"),a(14,"minus"),a(15,"plus");let f=Math.abs(l)>.45?l>0?"next":"prev":Math.abs(c)>.45?c>0?"plus":"minus":"";f&&f!==this.dir&&s.events.push(f),this.dir=f}else{if(s.fire=!!r[0],s.throttle=(e.buttons[7]?.value||0)-(e.buttons[6]?.value||0),s.pitch=l,s.roll=c,s.yaw=+!!r[15]-+!!r[14],a(1,"missile"),a(2,"lock"),a(3,"cam"),a(4,"flare"),a(5,"eye"),a(8,"view"),a(9,"pause"),o(11)&&(this.held=!0,this.pressAt=t,this.used=!1),this.held&&r[11]&&(s.zoom=-h,Math.abs(h)>.015&&(this.used=!0)),this.held&&!r[11]){if(!this.used&&t-this.pressAt<330){let f=t-this.lastTap<360;s.events.push(f?"reset":"center"),this.lastTap=f?-1e5:t}this.held=!1,this.block=!0}!u&&!h&&(this.block=!1),!this.held&&!this.block&&(s.lookX=u,s.lookY=h)}return this.before=r,s}};var na=class{start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}let e=this.ctx=new AudioContext,t=this.out=e.createGain();t.gain.value=0,t.connect(e.destination);let n=this.buf=e.createBuffer(1,e.sampleRate*3,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.nodes=[];for(let r=0;r<5;r++){let o=e.createGain(),a=e.createBiquadFilter(),c=r>1?e.createOscillator():e.createBufferSource();o.gain.value=0,a.type="lowpass",a.frequency.value=180,r<2?(c.buffer=n,c.loop=!0):c.type=r===2?"triangle":"sine",c.connect(a),a.connect(o),o.connect(t),c.start(),this.nodes.push({f:a,g:o,o:c})}}event(e,t){if(!this.ctx)return;let n=this.ctx,s=n.currentTime,r=n.createGain(),o={lock:[780,.09,.13],ready:[1210,.22,.11],warn:[945,.14,.23],hit:[110,.45,.8],gun:[350,.09,1.3],boom:[210,1.8,1.6],launch:[730,.87,.79],flare:[1800,.25,.44]}[e];if(!o)return;let[a,c,l]=o,u;if(["ready","lock","warn"].includes(e))u=n.createOscillator(),u.frequency.value=a,u.connect(r);else{u=n.createBufferSource(),u.buffer=this.buf;let h=n.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(a,s),h.frequency.exponentialRampToValueAtTime(70,s+c),u.connect(h),h.connect(r)}r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(l*(t?.35:1),s+.009),r.gain.exponentialRampToValueAtTime(1e-4,s+c),r.connect(this.out),u.start(s),u.stop(s+c+.02)}run(e,t,n){if(!this.ctx)return;let s=this.ctx.currentTime;if(this.out.gain.setTargetAtTime(n?.54:0,s,.045),!n)return;let r=e.a.rpm,o=e.a.speed/265;this.nodes.forEach(({f:a,g:c,o:l},u)=>{a.frequency.setTargetAtTime([100+r*(t?475:216),450+1650*o,230,2200,2400][u],s,.22),c.gain.setTargetAtTime([.49+r*.41,o*.096,.049+r*.038,.017,.01][u],s,.15),u>=2&&l.frequency.setTargetAtTime([0,0,45+49*r,361+446*r,378+450*r][u],s,.18)}),e.shots.some(a=>a.a===e.b&&a.rocket&&!a.decoy)&&(!this.warn||s>this.warn)&&(this.event("warn"),this.warn=s+.46)}};var bt="#83ffab",Lf="#ffd45c",Ol="#75f7ff",Df="#ff4b3b";function Nf(i){let e=i.getContext("2d");function t(a,c,l,u,h,f=1.5){e.beginPath(),e.moveTo(a,c),e.lineTo(l,u),e.strokeStyle=h,e.lineWidth=f,e.stroke()}function n(a,c,l,u,h=1.5){e.beginPath(),e.arc(a,c,l,0,2*gt),h?(e.lineWidth=h,e.strokeStyle=u,e.stroke()):(e.fillStyle=u,e.fill())}function s(a,c,l,u="#fff",h=16,f="center",g="Fly"){e.font=h+"px "+g,e.fillStyle=u,e.textAlign=f,e.textBaseline="middle",e.fillText(a,c,l)}function r(a,c,l,u){e.fillStyle="#021729b8",e.beginPath(),e.roundRect(a,c,l,u,4),e.fill()}function o(a,c,l){let u=e.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,"#ffffe9"),u.addColorStop(.24,"#ffb32ead"),u.addColorStop(1,"#ff520000"),e.fillStyle=u,e.fillRect(a-l,c-l,l*2,l*2)}return(a,c,l,u,h,f,g)=>{let m=innerWidth,x=innerHeight,p=Math.min(1.7,devicePixelRatio||1);(i.width!==Math.round(m*p)||i.height!==Math.round(x*p))&&(i.width=Math.round(m*p),i.height=Math.round(x*p)),e.setTransform(p,0,0,p,0,0),e.clearRect(0,0,m,x);let d=a.a,y=a.b,M=m<650,b=m/2,R=M?14:16,{project:T,cockpit:w,external:I,haze:F,cam:v,rot:E}=u;function B(S){return{x:S.x*m,y:S.y*x,d:S.d}}let O=S=>B(T(S)),L=(S,_)=>B(w(S,_)),k=O(y.p),U=O(d.p.clone().addScaledVector(vt(d.q),Math.max(300,a.dist))),J=U.y,W=U.x,ee=S=>S.d>0&&S.x>=0&&S.x<m&&S.y>=0&&S.y<x,de=Math.round(d.speed*1.944),xe=Math.round(d.p.y*3.28084),ue=vt(d.q),Re=(Math.atan2(ue.x,-ue.z)/ii+360)%360,q=Math.atan2(Be(1,0,0).applyQuaternion(d.q).y,Be(0,1,0).applyQuaternion(d.q).y);F>.01&&(e.fillStyle="rgba(232,244,249,"+F*.91+")",e.fillRect(0,0,m,x));let $=O(v.clone().addScaledVector(Be(.754,.592,-.283),1e4));$.d>0&&Math.abs($.x-b)<m&&(e.save(),e.globalAlpha=.22,o($.x,$.y,m*.45),e.restore());for(let S of a.shots)if(S.rocket||S.tracer){let _=O(S.p),P=O(S.p.clone().addScaledVector(S.v,S.rocket?-.028:-.012));if(ee(_)&&P.d>0){if(!I&&S.a===d&&_.d<28)continue;t(_.x,_.y,P.x,P.y,S.rocket?"#fff9eeaa":"#fe6604aa",S.rocket?3:2.6),t(_.x,_.y,P.x,P.y,"#fffed8",1.25),S.rocket&&o(_.x,_.y,5)}}for(let S of a.effects)if(S.kind==="flare"){let _=O(S.p);ee(_)&&o(_.x,_.y,Xe(3800/_.d,2,14)*$e(S.life*1.7))}if(!I){let S=function(P,V,K,G){let he=L(P,V),ne=L(P+K,V),ve=L(P,V+K*1.777);!ee(he)||ne.d<=0||ve.d<=0||(e.save(),e.transform((ne.x-he.x)/100,(ne.y-he.y)/100,(ve.x-he.x)/100,(ve.y-he.y)/100,he.x,he.y),e.beginPath(),e.rect(-48,-48,96,96),e.clip(),e.shadowColor="#69ff93",e.shadowBlur=2,G(),e.restore())},_=function(){n(0,0,41,bt,1),n(0,0,21,bt,.6);for(let V=0;V<8;V++)e.rotate(gt/4),t(0,37,0,42,bt,1);let P=38/Math.max(1500,a.dist);for(let V of a.bogeys||[y])if(!V.dead){let K=Hs(d,V.p),G=38/Math.max(1500,d.p.distanceTo(V.p));V===y?n(K.x*G,K.z*G,3,bt,0):n(K.x*G,K.z*G,2,"#ffd45c",0)}e.rotate(a.time*1.8),t(0,0,0,40,bt,1)};if(!d.type){let P=L(.5,.419),V=L(.428,.419),K=L(.5,.282),G=L(.5,.574);if(ee(P)&&V.d>0&&K.d>0&&G.d>0){e.save(),e.transform(P.x-V.x,P.y-V.y,(G.x-K.x)*.5,(G.y-K.y)*.5,P.x,P.y);let he=e.createLinearGradient(0,-1,0,1);he.addColorStop(0,"#1cd68e0b"),he.addColorStop(.9,"#16e75a37"),e.fillStyle=he,e.beginPath(),e.ellipse(0,0,.98,1.01,0,0,2*gt),e.fill(),e.restore()}}if(S(d.type?.328:.499,d.type?.81:.846,d.type?.099:.09,()=>{e.save(),e.rotate(-q);for(let P=-5;P<=5;P++){let V=P*13+ue.y*65;t(-29,V,29,V,bt,P===0?2:.65)}e.restore(),t(-16,0,-4,0,bt),t(4,0,16,0,bt),n(0,0,2,bt),s(de,-27,-34,bt,12),s(xe,24,-34,bt,12),s(Math.round(Re)+"\xB0",0,36,bt,12)}),S(d.type?.669:.681,d.type?.81:.881,d.type?.098:.048,_),!d.type)for(let[P,V,K]of[[.301,.884,de*.012],[.368,.878,xe*48e-5],[.371,.765,d.g*.51],[.617,.878,d.rpm*4.8]])S(P,V,.049,()=>{let G=K-2.2;t(0,0,Math.sin(G)*31,-Math.cos(G)*31,"#f3ebc8",2)})}if(l.clean)return;e.save(),e.shadowColor="#00151eee",e.shadowBlur=3;let ce=k.d<0,le=a.dist>999?(a.dist/1e3).toFixed(1)+" KM":Math.round(a.dist)+" M";if(!y.dead&&d.los&&l.mark&&!f){let S=d.lock?d.ready>=1?bt:Lf:"#fff";if(ee(k)&&k.y>26&&k.y<x-24&&k.x>17&&k.x<m-17){let _=k.x,P=k.y,V=Xe(8.5*m/a.dist,M?9:10,43);if(d.lock)e.save(),e.translate(_,P),e.rotate(gt/4),e.lineWidth=1.5,e.strokeStyle=S,e.strokeRect(-V*.74,-V*.74,1.48*V,1.48*V),e.restore(),d.ready&&(e.strokeStyle=bt,e.lineWidth=2,e.beginPath(),e.arc(_,P,V+4,-gt/2,-gt/2+d.ready*gt*2),e.stroke());else for(let K of[-1,1])t(_+K*V,P-5,_+K*V,P+5,S),t(_+K*V,P-5,_+K*(V-4),P-5,S),t(_+K*V,P+5,_+K*(V-4),P+5,S);s(le,_,P-V-13,S,13)}else{let _=ce?-1:1,P=Math.atan2((k.y-x/2)*_,(k.x-b)*_),V=Math.min((x*.4-18)/Math.abs(Math.sin(P)),(m*.46-18)/Math.abs(Math.cos(P))),K=b+Math.cos(P)*V,G=x*.5+Math.sin(P)*V;e.save(),e.translate(K,G),e.rotate(P),t(-8,-7,4,0,S,3),t(4,0,-8,7,S,3),e.restore(),s(le,Xe(K,35,m-35),G+16,S,14)}}if(ee(U)&&!d.dead){e.save(),e.translate(W,J);let S=Xe(Math.min(m,x)*.019,8,21);e.shadowColor="#143410",e.shadowBlur=1.6,n(0,0,S,bt,1.3),n(0,0,1.6,bt,0);for(let _=0;_<4;_++)e.rotate(gt*.5),t(S-2,0,S+6,0,bt,1);if(!I&&Math.abs(c.yaw)<.6){let _=Math.min(x*.074,m*.054)*c.zoom;e.globalAlpha=.86,s(de,-_,0,bt,12),s(xe,_,0,bt,12),e.rotate(-q);for(let P of[-1,1])t(16*P,0,_*.7*P,0,bt,.9)}if(e.restore(),d.lock&&d.los&&a.dist<1200&&l.lead&&k.d>0){let _=y.p.clone().addScaledVector(y.v.clone().sub(d.v),a.dist/990);_.y+=4.905*(a.dist/990)**2;let P=O(_);ee(P)&&(t(k.x,k.y,P.x,P.y,"#92ffcf69",1),n(P.x,P.y,5,bt,1.4))}}if(a.cfg.missionId&&a.objective){let S=a.phase==="recovery"?a.recovery:a.objective.p,_=O(S),P=ee(_);if(e.save(),e.strokeStyle=a.phase==="recovery"?"#70eaff":"#ffb84b",e.fillStyle=e.strokeStyle,e.lineWidth=2,P)e.beginPath(),e.moveTo(_.x,_.y-9),e.lineTo(_.x+8,_.y),e.lineTo(_.x,_.y+9),e.lineTo(_.x-8,_.y),e.closePath(),e.stroke(),t(_.x-13,_.y,_.x-7,_.y,e.strokeStyle,2),t(_.x+7,_.y,_.x+13,_.y,e.strokeStyle,2),s(a.phase==="recovery"?"RTB":"OBJ",_.x,_.y-20,e.strokeStyle,13);else{let V=_.x-b,K=_.y-x/2,G=Math.atan2(K,V),he=Math.min(m,x)*.34,ne=b+Math.cos(G)*he,ve=x/2+Math.sin(G)*he;e.translate(ne,ve),e.rotate(G),t(-8,-6,4,0,e.strokeStyle,3),t(4,0,-8,6,e.strokeStyle,3)}e.restore(),s("SORTIE "+String(a.missionKills+1).padStart(2,"0")+" / "+String(a.missionTotal).padStart(2,"0"),b,M?126:82,"#9feaff",14)}d.flash>0&&ee(U)&&(e.save(),e.globalAlpha=.47,o(W-x*.049,J+x*.065,x*.095),e.restore());let Ne=Math.max(0,360-Math.floor(a.time)),we=a.cfg.mode===ni?"FREE":a.cfg.mode===Xi?a.wins+" \u2013 "+a.losses:Math.floor(Ne/60)+":"+String(Ne%60).padStart(2,"0"),X=M?27:30;r(m-92,X-16,80,32),s(we,m-52,X,"white",18),l.fps&&s(h+" FPS \xB7 "+u.renderer,m-90,X+28,Ol,14);let ye=a.cfg.rules?"GUNS":d.msl?a.armed?d.ready>=1?"READY":d.ready?"ACQ":"SEARCH":"HOLD":"EMPTY",Q=M?b-152:b-200,C=g?M?68:34:x-27,Ke=[de+" KT",xe+" FT",Math.round(d.power*100)+"%","G "+d.rounds,...a.cfg.rules?[]:["M "+d.msl,"F "+d.flares,ye],...d.bombs?["B "+d.bombs]:[]],pe=M?Math.min(m-18,345):g?367:446;g&&!M&&m<1090&&(C=69),Q=b-pe/2,r(Q,C-14,pe,28);let me=a.cfg.rules?[1,1.1,1,1]:[1.07,1.26,.91,.94,.66,.66,1.08,...d.bombs?[.62]:[]],ie=me.reduce((S,_)=>S+_);Ke.forEach((S,_)=>{let P=pe*me[_]/ie;s(S,Q+P/2,C,S==="READY"?bt:_>3?Ol:"white",R),Q+=P}),!g&&!M&&s(d.g.toFixed(1)+" G    /    "+String(Math.round(Re)%360).padStart(3,"0")+"\xB0",17,x-24,"white",16,"left"),c.zoom>1.02&&s(c.zoom.toFixed(1)+"\xD7",m-17,M?102:x-24,Ol,16,"right");let De=a.shots.find(S=>S.rocket&&S.a===y&&!S.decoy),Me=d.dead&&a.continuous?"RESPAWNING":De?"\u26A0  MISSILE   /   FLARE":d.p.y-a.ground(d.p.x,d.p.z)<96?"PULL UP":d.speed<102?"STALL":d.reload?"RELOADING   /   "+d.reload.toFixed(1)+" S":a.time<a.until?a.message:"";if(f&&(Me="REPLAY    /    "+f),Me){let S=Math.max(98,x*.177);r(b-110,S-14,220,28),s(Me,b,S,De?Df:Lf,16)}d.damage&&!d.dead&&s(d.engine?"ENGINE FIRE":d.wing?"WING DAMAGE":"TAIL DAMAGE",b,x*.76,Df,17),e.restore()}}function Bl(i,e){if(e===of)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ar||e===Yo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ar)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ia=class extends ei{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new th(t)}),this.register(function(t){return new nh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new eh(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new rh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Si.extractUrlBase(e);o=Si.resolveURL(l,this.path)}else o=Si.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Mr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===kf){try{o[et.KHR_BINARY_GLTF]=new oh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new dh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:o[h]=new Gl;break;case et.KHR_DRACO_MESH_COMPRESSION:o[h]=new ah(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[h]=new ch;break;case et.KHR_MESH_QUANTIZATION:o[h]=new lh;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function L_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Vl=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new We(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Lt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new On(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Wo(u),l.distance=h;break;case"spot":l=new Go(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,oi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Gl=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Un}extendParams(e,t,n){let s=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Lt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},Wl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(a,a)}return Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Yl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Lt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],Lt),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],Lt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},eh=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:rn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},th=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},nh=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ih=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},sh=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(g){return g.buffer}):o.ready.then(function(){let g=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(g),u,h,f,s.mode,s.filter),g})})}else return null}},rh=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==yn.TRIANGLES&&l.mode!==yn.TRIANGLE_STRIP&&l.mode!==yn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,g=[];for(let m of h){let x=new Ve,p=new D,d=new ft,y=new D(1,1,1),M=new No(m.geometry,m.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&y.fromBufferAttribute(c.SCALE,b),M.setMatrixAt(b,x.compose(p,d,y));for(let b in c)if(b==="_COLOR_0"){let R=c[b];M.instanceColor=new Vi(R.array,R.itemSize,R.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&m.geometry.setAttribute(b,c[b]);xt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),g.push(M)}return u.isGroup?(u.clear(),u.add(...g),u):g[0]}))}},kf="glTF",wr=12,Uf={JSON:1313821514,BIN:5130562},oh=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==kf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wr,r=new DataView(e,wr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Uf.JSON){let l=new Uint8Array(e,wr+o,a);this.content=n.decode(l)}else if(c===Uf.BIN){let l=wr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ah=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=uh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=uh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],g=Gs[f.componentType];l[h]=g.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(g){for(let m in g.attributes){let x=g.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}h(g)},a,l,Lt,f)})})}},ch=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},lh=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},sa=class extends vi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,g=f*h,m=e*l,x=m-l,p=-2*g+3*f,d=g-f,y=1-p,M=d-f+h;for(let b=0;b!==a;b++){let R=o[x+b+a],T=o[x+b+c]*u,w=o[m+b+a],I=o[m+b]*u;r[b]=y*R+M*T+p*w+d*I}return r}},D_=new ft,hh=class extends sa{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return D_.fromArray(r).normalize().toArray(r),r}},yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ff={9728:Wt,9729:jt,9984:ml,9985:ar,9986:gs,9987:Dn},Of={33071:Yn,33648:ur,10497:zi},kl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ai={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},N_={CUBICSPLINE:void 0,LINEAR:Rs,STEP:ws},zl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function U_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Nn})),i.DefaultMaterial}function qi(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function oi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function O_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function B_(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Hl(t.attributes):e=i.indices+":"+Hl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Hl(i.targets[n]);return e}function Hl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function fh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function k_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var z_=new Ve,dh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new L_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Vo(this.options.manager):this.textureLoader=new Xo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return qi(r,a,s),oi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Si.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=kl[s.type],a=Gs[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new wt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=kl[s.type],l=Gs[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,g=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(g&&g!==h){let d=Math.floor(f/g),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,M=t.cache.get(y);M||(x=new l(a,d*g,s.count*g/u),M=new gr(x,g/u),t.cache.add(y,M)),p=new xr(M,c,f%g/u,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new wt(x,c,m);if(s.sparse!==void 0){let d=kl.SCALAR,y=Gs[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,R=new y(o[1],M,s.sparse.count*d),T=new l(o[2],b,s.sparse.count*c);a!==null&&(p=new wt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,I=R.length;w<I;w++){let F=R[w];if(p.setX(F,T[w*c]),c>=2&&p.setY(F,T[w*c+1]),c>=3&&p.setZ(F,T[w*c+2]),c>=4&&p.setW(F,T[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Ff[f.magFilter]||jt,u.minFilter=Ff[f.minFilter]||Dn,u.wrapS=Of[f.wrapS]||zi,u.wrapT=Of[f.wrapT]||zi,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,g){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let p=new Ot(x);p.needsUpdate=!0,f(p)}),t.load(Si.resolveURL(h,r.path),m,void 0,g)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),oi(h,o),h.userData.mimeType=o.mimeType||k_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new vr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new yr,sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Fs}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[et.KHR_MATERIALS_UNLIT]){let h=s[et.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Lt),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Tn);let u=r.alphaMode||zl.OPAQUE;if(u===zl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===zl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Un&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Un&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Un){let h=r.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],Lt)}return r.emissiveTexture!==void 0&&o!==Un&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),oi(h,r),t.associations.set(h,{materials:e}),r.extensions&&qi(s,h,r),h})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Bf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=B_(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[et.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Bf(new mn,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?U_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let g=0,m=u.length;g<m;g++){let x=u[g],p=o[g],d,y=l[g];if(p.mode===yn.TRIANGLES||p.mode===yn.TRIANGLE_STRIP||p.mode===yn.TRIANGLE_FAN||p.mode===void 0)d=r.isSkinnedMesh===!0?new Po(x,y):new Xt(x,y),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),p.mode===yn.TRIANGLE_STRIP?d.geometry=Bl(d.geometry,Yo):p.mode===yn.TRIANGLE_FAN&&(d.geometry=Bl(d.geometry,Ar));else if(p.mode===yn.LINES)d=new Oo(x,y);else if(p.mode===yn.LINE_STRIP)d=new Us(x,y);else if(p.mode===yn.LINE_LOOP)d=new Bo(x,y);else if(p.mode===yn.POINTS)d=new ko(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(d.geometry.morphAttributes).length>0&&O_(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),oi(d,r),p.extensions&&qi(s,d,p),t.assignFinalMaterial(d),h.push(d)}for(let g=0,m=h.length;g<m;g++)t.associations.set(h[g],{meshes:e,primitives:g});if(h.length===1)return r.extensions&&qi(s,h[0],r),h[0];let f=new Ft;r.extensions&&qi(s,f,r),t.associations.set(f,{meshes:e});for(let g=0,m=h.length;g<m;g++)f.add(h[g]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(lf.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ve;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Do(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let g=s.channels[h],m=s.samplers[g.sampler],x=g.target,p=x.node,d=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],g=h[1],m=h[2],x=h[3],p=h[4],d=[];for(let y=0,M=f.length;y<M;y++){let b=f[y],R=g[y],T=m[y],w=x[y],I=p[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let F=n._createAnimationTracks(b,R,T,w,I);if(F)for(let v=0;v<F.length;v++)d.push(F[v])}return new Ho(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(g){g.isSkinnedMesh&&g.bind(f,z_)});for(let g=0,m=h.length;g<m;g++)u.add(h[g]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new _r:l.length>1?u=new Ft:l.length===1?u=l[0]:u=new xt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),oi(u,r),r.extensions&&qi(n,u,r),r.matrix!==void 0){let h=new Ve;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ft;n.name&&(r.name=s.createUniqueName(n.name)),oi(r,n),n.extensions&&qi(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,g]of s.associations)(f instanceof sn||f instanceof Ot)&&h.set(f,g);return u.traverse(f=>{let g=s.associations.get(f);g!=null&&h.set(f,g)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ai[r.path]===Ai.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Ai[r.path]){case Ai.weights:l=Jn;break;case Ai.rotation:l=$n;break;case Ai.position:case Ai.scale:l=Qn;break;default:n.itemSize===1?l=Jn:l=Qn;break}let u=s.interpolation!==void 0?N_[s.interpolation]:Rs,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let m=new l(c[f]+"."+Ai[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=fh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof $n?hh:sa;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function H_(i,e,t){let n=e.attributes,s=new Rt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=fh(Gs[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],g=f.min,m=f.max;if(g!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(g[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(g[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(g[2]),Math.abs(m[2]))),f.normalized){let x=fh(Gs[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=uh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Lt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),oi(i,e),H_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?F_(i,e.targets,t):i})}var mh=typeof document>"u"?null:new URL("models/",document.baseURI),ph,ra=new Map,Ws=new Map,V_=3,G_=i=>[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,"0")).join("");async function W_(){return ph||(ph=fetch(new URL("manifest.json",mh)).then(i=>{if(!i.ok)throw new Error(`Aircraft manifest request failed (${i.status})`);return i.json()})),ph}async function Xs(i){if(!mh)throw new Error("Original model loading requires a browser page");if(Ws.has(i)){let t=Ws.get(i);return t.used=performance.now(),t.gltf}if(ra.has(i))return ra.get(i);let e=(async()=>{let n=(await W_()).assets.find(l=>l.fileName===i);if(!n)throw new Error(`No supplied GLB is registered for ${i}`);let s=await Promise.all(n.parts.map(async l=>{let u=await fetch(new URL(`chunks/${l}`,mh));if(!u.ok)throw new Error(`Model chunk ${l} failed (${u.status})`);return new Uint8Array(await u.arrayBuffer())})),r=s.reduce((l,u)=>l+u.byteLength,0);if(r!==n.bytes)throw new Error(`Model byte count mismatch for ${i}`);let o=new Uint8Array(r),a=0;for(let l of s)o.set(l,a),a+=l.byteLength;if(globalThis.crypto?.subtle&&G_(await globalThis.crypto.subtle.digest("SHA-256",o))!==n.sha256)throw new Error(`Model integrity check failed for ${i}`);let c=await new ia().parseAsync(o.buffer,"");for(Ws.set(i,{gltf:c,used:performance.now()});Ws.size>V_;){let[l,u]=[...Ws.entries()].sort((h,f)=>h[1].used-f[1].used)[0];if(l===i)break;Ws.delete(l)}return c})().finally(()=>ra.delete(i));return ra.set(i,e),e}var X_=new Set(["boeing_fa-18f_super_hornet_-_free.glb","f-22_raptor_-_fighter_jet_-_free.glb","sukhoi_su-35_-_fighter_jet_-_free.glb","sukhoi_su-57_felon_-_fighter_jet_-_free.glb"]),q_=new Set(["mcdonnell_douglas_f-15_eagle_fighter_jet.glb"]),zf=/cockpit|hud|instrument|instrglass|seat|panel|interior/i;function Y_(i){if(X_.has(i)){let e=new ft().setFromAxisAngle(new D(1,0,0),-Math.PI/2);return new ft().setFromAxisAngle(new D(0,1,0),Math.PI/2).multiply(e)}return q_.has(i)?new ft().setFromAxisAngle(new D(1,0,0),-Math.PI/2):i.includes("aircraft_carrier")?new ft().setFromAxisAngle(new D(0,1,0),Math.PI/2):i.includes("missile__bomb_collection")?new ft().setFromAxisAngle(new D(1,0,0),Math.PI/2):i.includes("rafale")||i.includes("mirage")||i.includes("su-35s")?new ft().setFromAxisAngle(new D(0,1,0),Math.PI/2):new ft}function oa(i,e,t=22,n=!1){let s=i.scene.clone(!0);s.updateMatrixWorld(!0);let r=new Rt().setFromObject(s),o=r.getSize(new D),a=r.getCenter(new D),c=t/Math.max(o.x,o.y,o.z);if(n){let u=!1,h=(f,g)=>{let m=g||zf.test(f.name||"");zf.test(f.name||"")&&f.isMesh&&(u=!0),f.visible=m;for(let x of f.children)h(x,m)};if(h(s,!1),!u)return null}s.scale.setScalar(c),s.position.set(-a.x*c,-a.y*c,-a.z*c);let l=new Ft;return l.quaternion.copy(Y_(e)),l.add(s),{group:l,source:s,size:o,scale:c}}var aa=class{constructor(e){this.canvas=e,this.renderer=null;try{this.renderer=new Ds({canvas:e,alpha:!0,antialias:!0,powerPreference:"low-power"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=Sr,this.renderer.toneMappingExposure=1.22}catch(s){this.unavailable=!0,e.classList.remove("ready"),console.warn("3D hangar preview is unavailable; retaining the original hero image.",s)}this.scene=new Ns,this.camera=new Et(38,1,.05,3e3),this.camera.position.set(22,10,25),this.camera.lookAt(0,0,0),this.scene.add(new Bs(12314111,1648701,2.1));let t=new On(16773333,3.2);t.position.set(-8,18,15),this.scene.add(t);let n=new On(5094143,1.8);n.position.set(18,4,-12),this.scene.add(n),this.model=null,this.modelName="",this.requestedName="",this.generation=0,this.visible=!1,this.onStatus=()=>{},this.render=this.render.bind(this),requestAnimationFrame(this.render)}async show(e){if(this.unavailable)return;if(this.modelName===e&&this.model){this.visible=!0,this.canvas.classList.add("ready");return}if(this.requestedName===e){this.visible=!0;return}this.requestedName=e;let t=++this.generation;this.onStatus("Loading original aircraft model\u2026"),this.canvas.classList.remove("ready");try{let n=await Xs(e);if(t!==this.generation)return;this.clear();let s=n.scene.clone(!0);s.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),s.updateMatrixWorld(!0);let r=new Rt().setFromObject(s),o=r.getSize(new D),a=r.getCenter(new D),c=22/Math.max(o.x,o.y,o.z),l=new Ft;s.scale.setScalar(c),s.position.set(-a.x*c,-a.y*c,-a.z*c),l.add(s),this.scene.add(l),this.model=l,this.modelName=e,this.visible=!0,this.canvas.classList.add("ready"),this.onStatus("ORIGINAL MODEL LOADED")}catch(n){t===this.generation&&(this.requestedName="",this.onStatus(`MODEL LOAD ERROR \xB7 ${n.message}`))}}hide(){this.visible=!1,this.canvas.classList.remove("ready")}clear(){this.model&&this.scene.remove(this.model),this.model=null,this.modelName="",this.requestedName=""}render(){if(requestAnimationFrame(this.render),!this.renderer||!this.visible||!this.model||this.canvas.hidden||!this.canvas.isConnected)return;let e=Math.max(1,Math.round(this.canvas.clientWidth*Math.min(devicePixelRatio||1,1.5))),t=Math.max(1,Math.round(this.canvas.clientHeight*Math.min(devicePixelRatio||1,1.5)));(this.canvas.width!==e||this.canvas.height!==t)&&this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.model.rotation.y+=.0024,this.model.rotation.x=-.04,this.renderer.render(this.scene,this.camera)}};var Hf=22;function K_(i,e,t){i.position.copy(t.p),i.quaternion.copy(t.q).multiply(e.quaternion),i.visible=!0}function Z_(i,e){i.traverse(t=>{/landing.*off/i.test(t.name)?t.visible=!e:/landing.*on/i.test(t.name)&&(t.visible=e)})}var ca=class{constructor(e){this.parent=e,this.renderer=null,this.scene=new Ns,this.camera=new Et(70,1,.08,5e4),this.scene.add(new Bs(12314111,3358794,2.3));let t=new On(16773337,3.5);t.position.set(-8e3,12e3,-5e3),this.scene.add(t);let n=new On(6146047,1.35);n.position.set(7e3,2e3,7e3),this.scene.add(n),this.airframes=new Map,this.stores=new Map,this.pending=new Set,this.instances=new Map,this.errors=new Map,this.pixelRatio=0,this.visible=!1,this.unavailable=!1}ensureRenderer(){if(this.unavailable)return!1;if(this.renderer)return!0;try{let e=document.createElement("canvas");return e.className="flight-model-layer",this.renderer=new Ds({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=Sr,this.renderer.toneMappingExposure=1.13,this.parent.append(e),e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.unavailable=!0,this.renderer=null,this.airframes.clear(),this.stores.clear(),this.instances.clear(),e.hidden=!0},{once:!0}),!0}catch(e){return this.unavailable=!0,console.warn("Supplied 3D models are unavailable in this browser; using the built-in flight renderer.",e),!1}}ensureAirframe(e){let t=qt[e];!t||this.airframes.has(e)||this.pending.has(e)||this.errors.has(e)||(this.pending.add(e),Xs(t.asset).then(n=>{let s=oa(n,t.asset,Hf),r=oa(n,t.asset,Hf,!0);this.airframes.set(e,{template:s.group,cockpit:r?.group||null})}).catch(n=>{this.errors.set(e,n),console.error(`Could not load supplied aircraft model ${e}`,n)}).finally(()=>this.pending.delete(e)))}hasAirframe(e){return this.airframes.has(e)}hasCockpit(e){return!!this.airframes.get(e)?.cockpit}hasStore(e){return this.stores.has(e)}ensureStore(e){let t=Cl.find(s=>s.id===e);if(!t||this.stores.has(e)||this.pending.has(`store:${e}`)||this.errors.has(`store:${e}`))return;let n=`store:${e}`;this.pending.add(n),Xs(t.model).then(s=>{s.scene.updateMatrixWorld(!0);let r=s.scene.getObjectByName(t.node);if(!r)throw new Error(`Supplied weapon node ${t.node} is missing`);let o=r.clone(!0);r.matrixWorld.decompose(o.position,o.quaternion,o.scale);let a=new Ft;a.add(o),a.updateMatrixWorld(!0);let c=new Rt().setFromObject(a),l=c.getSize(new D),u=l.x>=l.y&&l.x>=l.z?new D(1,0,0):l.y>=l.z?new D(0,1,0):new D(0,0,1),h=new Ft;h.quaternion.setFromUnitVectors(u,new D(0,0,-1)),h.add(a),h.updateMatrixWorld(!0);let f=new Rt().setFromObject(h),g=f.getCenter(new D),m=f.getSize(new D),x=3.35/Math.max(m.x,m.y,m.z);h.scale.setScalar(x),h.position.set(-g.x*x,-g.y*x,-g.z*x),this.stores.set(e,h)}).catch(s=>{this.errors.set(n,s),console.error(`Could not load supplied weapon model ${e}`,s)}).finally(()=>this.pending.delete(n))}instance(e,t){let n=this.instances.get(e);if(n?.template===t)return n.object;n&&this.scene.remove(n.object);let s=t.clone(!0);return s.visible=!1,this.scene.add(s),this.instances.set(e,{template:t,object:s}),s}setActor(e,t,n,s=!1){let r=this.airframes.get(t.modelId),o=s?r?.cockpit:r?.template;if(!o)return!1;let a=this.instance(e,o);return K_(a,o,t),s||Z_(a,!!t.gear),a.visible=n,!0}renderStores(e,t,n,s){let r=e.cfg.loadout||[];for(let c of r)c.store?.id&&this.ensureStore(c.store.id);let o=[[-2.8,-.16,.35],[2.8,-.16,.35],[-3.45,-.16,1.45],[3.45,-.16,1.45],[-2.35,-.16,2.45],[2.35,-.16,2.45],[-4.1,-.16,.68],[4.1,-.16,.68]],a=e.a;if(n&&!a.dead){let c=0;for(let l of r)if(l.store?.id)for(let u=0;u<(l.count||1)&&c<o.length;u++,c++){let h=this.stores.get(l.store.id);if(!h)continue;let f=`pylon:${c}`,g=this.instance(f,h),[m,x,p]=o[c],d=new D(m,x,p).applyQuaternion(a.q);g.position.copy(a.p).add(d),g.quaternion.copy(a.q).multiply(h.quaternion),g.visible=!0,s.add(f)}}for(let c=0;c<e.shots.length;c++){let l=e.shots[c];if(!l.storeId||!(l.rocket||l.bomb||l.groundStrike))continue;this.ensureStore(l.storeId);let u=this.stores.get(l.storeId);if(!u)continue;let h=`shot:${c}`,f=this.instance(h,u);f.position.copy(l.p);let g=l.v.clone().normalize();f.quaternion.setFromUnitVectors(new D(0,0,-1),g).multiply(u.quaternion),f.visible=!0,s.add(h)}}removeUnused(e){for(let[t,n]of this.instances)e.has(t)||(n.object.visible=!1,this.scene.remove(n.object),this.instances.delete(t))}render(e,t,n,s,r){if(!e?.cfg?.missionId||!n){this.renderer&&(this.renderer.domElement.hidden=!0),this.visible=!1;return}if(!this.ensureRenderer())return;let o=[e.a,...e.bogeys||[e.b]];for(let g of o)this.ensureAirframe(g.modelId);let a=Math.min(devicePixelRatio||1,1.5),c=this.renderer.domElement;c.hidden=!1,(c.width!==Math.round(s*a)||c.height!==Math.round(r*a))&&(this.renderer.setPixelRatio(a),this.renderer.setSize(s,r,!1),this.pixelRatio=a),this.camera.aspect=s/Math.max(1,r);let l=n.project(n.cam.clone().add(vt(n.rot)));Number.isFinite(l.f)&&l.f>0&&(this.camera.fov=2*Math.atan(1/(2*l.f*this.camera.aspect))*180/Math.PI),this.camera.position.copy(n.cam),this.camera.quaternion.copy(n.rot),this.camera.updateProjectionMatrix();let u=new Set,h=(g,m)=>zs(g,m,(x,p)=>n.ground?n.ground(x,p):0),f=t.chase||e.a.dead;for(let g=0;g<o.length;g++){let m=o[g],x=`airframe:${g}`;if(!this.airframes.has(m.modelId))continue;if(m===e.a?f:!m.dead){u.add(x);let y=h(n.cam,m.p);this.setActor(x,m,y)}}if(this.renderStores(e,o,f,u),!f&&!e.a.dead&&this.hasCockpit(e.a.modelId)&&(u.add("cockpit:player"),this.setActor("cockpit:player",e.a,!0,!0)),e.mission?.recovery==="carrier"){let g="uss_enterprise_cvn-65_aircraft_carrier.glb",m="carrier";if(!this.carrierTemplate&&!this.errors.has("carrier"))this.carrierPending||(this.carrierPending=!0,Xs(g).then(x=>{this.carrierTemplate=oa(x,g,365).group}).catch(x=>{this.errors.set("carrier",x),console.error("Could not load supplied carrier model",x)}).finally(()=>{this.carrierPending=!1}));else{let x=this.instance(m,this.carrierTemplate);x.position.copy(e.recovery),x.position.y-=13,x.quaternion.copy(this.carrierTemplate.quaternion);let p=n.cam.distanceTo(e.recovery)<18e3&&h(n.cam,e.recovery);x.visible=p,u.add(m)}}this.removeUnused(u),this.renderer.render(this.scene,this.camera),this.visible=!0}};var Pe=i=>document.getElementById(i),j_=Nf(Pe("hud")),J_=new ta,fa=new na,$_={air:1,airframeId:"fa-18f",missionId:"deck-shield",missionDifficulty:1,mode:Xi,entry:0,rules:0,level:1,auto:!1,open:!1,expert:!1,sound:!0,chase:!1,clean:!1,touch:"Auto",look:1,follow:10,mark:!0,lead:!0,invert:!1,returnOrbit:!0,fps:!1,motion:.65,quality:0,canopyRain:!1,profiles:{}},Cr={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1},Xf={};try{Xf=JSON.parse(localStorage.topGunfight||"{}")}catch{}var ae={...$_,...bf(Xf)},Ir=()=>{let i=oe?.cfg.entry===2,e=ae.air+"_"+(innerWidth<innerHeight?"v":"h")+(i?"_high":"");return ae.profiles[e]??(ae.profiles[e]={...Cr,...i?{height:42,distance:82,roll:.1,lens:76}:{}})};function bh(){try{localStorage.topGunfight=JSON.stringify(ae)}catch{}}var qe="menu",xa="",oe,fe,Zi,da,Sh=!1,gh=!1,Rr=60,xh=1,ha=0,cn=[],qs=0,ji=1,_h=[0,0],yh=0,vh=0,_a="";var pa=!1,Mh=!1,Ks={},Pr={},Ji={},Yi=null,ma=!1,Ys=null,Ti=()=>performance.now();function qf(){document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}var Eh=Object.keys(qt),ai={air:Eh.map(i=>qt[i].name),mode:["Quick duel","Three rounds","Free flight","Continuous","Missions"],rules:["Guns + missiles","Guns only"],entry:["Coastal merge","Hotel pass","Above clouds","Pursuit"]},Vf=new aa(Pe("modelPreview")),la=new ca(Pe("world"));function Yf(){return yf(xn(ae.missionId))}function $i(){ae.mode===Bn&&!Yf().some(i=>i===qt[ae.airframeId])&&(ae.airframeId=xn(ae.missionId).aircraft[0]),ae.air=qt[ae.airframeId]?.visualType??1}function Q_(){ae.mode===Bn&&qe!=="fly"&&qe!=="replay"?($i(),Vf.show(qt[ae.airframeId].asset)):Vf.hide()}function Yt(){$i(),Pe("air").querySelector("span").textContent=qt[ae.airframeId]?.name||ai.air[ae.air],Pe("mode").querySelector("span").textContent=ai.mode[ae.mode]||ai.mode[3],Pe("rules").querySelector("span").textContent=ai.rules[ae.rules],ae.mode===Bn?(Pe("entry").querySelector("small").textContent="SORTIE",Pe("entry").querySelector("span").textContent=xn(ae.missionId).title):(Pe("entry").querySelector("small").textContent="START",Pe("entry").querySelector("span").textContent=ai.entry[ae.entry]),Pe("sound").textContent="Sound "+(ae.sound?"on":"off"),Pe("load").textContent=Sh?"READY":pa?"Loading\u2026":"Preparing flight\u2026",gh=ae.touch==="On"||ae.touch==="Auto"&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0),Pe("touch").hidden=!gh||qe!=="fly"||ae.clean,Pe("bar").hidden=(qe!=="fly"||ae.clean)&&qe!=="replay",Pe("bar").classList.toggle("replaying",qe==="replay"),Pe("flare").hidden=Pe("missile").hidden=!!ae.rules,Pe("bomb").hidden=qe!=="fly"||!oe?.cfg.missionId||!oe.a.bombs,Pe("gear").hidden=qe!=="fly"||!oe?.cfg.missionId,Pe("gear").classList.toggle("on",!!oe?.a.gear),Pe("nextTarget").hidden=qe!=="fly"||!oe?.cfg.missionId||(oe?.missionTotal||0)<2,Pe("menu").hidden=qe!=="menu"&&!(qe==="modal"&&_a==="menu"),Pe("modal").hidden=!["modal","end"].includes(qe),Pe("world").hidden=Pe("hud").hidden=!Pe("menu").hidden,fe&&(Pe("cam").textContent=fe.chase?"PILOT":"CHASE"),Q_(),bh()}for(let[i,e]of Object.entries(ai))i!=="air"&&i!=="entry"&&(Pe(i).onclick=()=>{ae[i]=(ae[i]+1)%e.length,i==="mode"&&ae.mode===Bn&&$i(),Yt()});Pe("air").onclick=()=>{let i=ae.mode===Bn?xn(ae.missionId).aircraft:Eh,e=i.indexOf(ae.airframeId);ae.airframeId=i[(e+1)%i.length],$i(),Yt()};Pe("entry").onclick=()=>{if(ae.mode===Bn){let i=Gi.findIndex(e=>e.id===ae.missionId);ae.missionId=Gi[(i+1)%Gi.length].id,$i()}else ae.entry=(ae.entry+1)%ai.entry.length;Yt()};Pe("sound").onclick=()=>{ae.sound=!ae.sound,Yt()};function Zs(){Ks={},Pr={},Ji={},Yi=null,ma=!1;for(let i of["left","right"])Pe(i).querySelector("i").style.transform="";Pe("gun").classList.remove("down")}function Ki(i=!0){if(ae.mode===Bn&&!Mh){Pn("mission");return}if(qf(),ae.sound)try{fa.start()}catch{}if(!Sh){pa=!0,Yt();return}pa=!1,i&&(_h=[0,0],ji=1),cn=[],vh=-1,ha=0,fe=new Tr,fe.chase=ae.chase;let e={...ae,entry:ae.mode===1?(ae.entry+ji-1)%4:ae.entry,round:ji};if(ae.mode===Bn){let t=xn(ae.missionId),n=Il(t.id,ae.airframeId),s=Pl(t.id,ae.missionDifficulty);e={...e,air:qt[ae.airframeId].visualType,rules:0,missionId:t.id,airframeId:ae.airframeId,level:s.level-1,bogeys:s.bogeys,missionLevel:s.level,accuracy:s.accuracy,reactionDelay:s.reactionDelay,coordination:s.coordination,loadout:n.selected}}oe=new Jo(e,Zi.ground),oe.a.modelId=ae.airframeId,oe.b.modelId=ae.mode===Bn&&xn(ae.missionId).aircraft.includes("su-35")?"su-35":"f-22",Mh=!1,oe.cfg.entry===2&&(fe.chase=!0),oe.cfg.entry===1&&!ae.auto&&!fe.chase&&(fe.yaw=.41,fe.pitch=.48,fe.heading=Bt(fe.pitch,-fe.yaw,0),fe.override=.35,fe.zy=fe.yaw,fe.zp=fe.pitch,fe.entryLook=!0),qe="fly",Zs(),Yt(),da=Ti(),document.activeElement?.blur(),wi()}Pe("fly").onclick=()=>Ki();function ya(i){if(qe==="replay"){i==="pause"?(oe=Dr,fe=Lr,wi(),ga(!1)):i==="cam"&&(fe.swap(),Pe("cam").textContent=fe.chase?"PILOT":"CHASE");return}if(qe==="fly"){if(i==="pause"){Pn("pause");return}if(i==="view"){Pn("view");return}(i==="lock"||i==="center"||i==="reset"||i==="eye")&&(fe.entryLook=!1),i==="lock"&&(oe.toggle(),fe.track=!0,fe.override=0,oe.a.lock||fe.center()),i==="missile"&&oe.launch(oe.a),i==="bomb"&&oe.dropBomb(oe.a),i==="gear"&&oe.toggleGear(oe.a),i==="nextTarget"&&(oe.nextTarget(),fe.track=!0,fe.override=0,fe.entryLook=!1),i==="flare"&&oe.flare(oe.a),i==="eye"&&(oe.a.lock?fe.track?fe.center():(fe.track=!0,fe.override=0):(oe.toggle(),fe.track=!0)),(i==="center"||i==="reset")&&fe.center(i==="reset"),i==="cam"&&(fe.swap(),ae.chase=fe.chase,Yt()),i==="clean"&&(ae.clean=!ae.clean,Yt())}}for(let i of["lock","cam","eye","pause","missile","flare","bomb","gear","nextTarget"])Pe(i).onclick=()=>ya(i);Pe("fs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():qf()};Pe("manual").onclick=()=>Pn("help");Pe("prefs").onclick=()=>Pn("prefs");function ua(i,e,t=!1){return'<button data-do="'+e+'" class="'+(t?"hot":"")+'">'+i+"</button>"}function ey(i,e,t){let n=ae[e];return"<label>"+i+(t?'<select data-key="'+e+'">'+t.map((s,r)=>"<option "+(r===n||s===n?"selected":"")+">"+s+"</option>").join("")+"</select>":'<input type="checkbox" data-key="'+e+'" '+(n?"checked":"")+">")+"</label>"}function ty(i,e,t,n,s=1){let r=e in Cr?Ir()[e]:ae[e];return"<label>"+i+" <output>"+r+'</output><input type="range" min="'+t+'" max="'+n+'" step="'+s+'" value="'+r+'" data-key="'+e+'"></label>'}function Ah(){if(qe==="end"){Th();return}qe=_a||"menu",xa="",Ys=null,Zs(),Yt(),da=Ti(),document.activeElement?.blur()}function Th(){qe="menu",oe=null,fe=null,cn=[],Lr=Dr=null,ae.clean=!1,Zs(),Yt()}function ga(i=!0){i&&oe.outcome!=="Draw"&&_h[oe.outcome==="Victory"?0:1]++,qe="end",xa="end",Zs(),Pe("modal").classList.remove("view");let e=ae.mode===1;Pe("card").innerHTML="<h1>"+oe.outcome+"</h1><p>"+(oe.cause||"Time limit")+" \xB7 "+Math.floor(oe.time)+" seconds \xB7 "+oe.hits+" hits"+(e?"<br>Round "+ji+" of 3 &nbsp; "+_h.join(" \u2013 "):"")+"</p>"+ua(e&&ji<3?"Next round":"Fly again","again",1)+(cn.length?ua("Replay last "+Math.min(20,Math.ceil(oe.time))+" seconds","replay"):"")+ua("Flight setup","home"),Yt(),Ys=null}function Pn(i){qe!=="modal"&&(_a=qe),qe="modal",xa=i,Zs(),Ys=null;let e=ey,t=ty,n=ua,s="";if(i==="pause"&&(s="<h1>Paused</h1><p>"+ai.air[ae.air]+" \xB7 "+ai.mode[ae.mode]+"</p>"+n("Resume","resume",1)+n("Adjust view","view")+n("Controls","help")+n("Settings","prefs")+n("Restart flight","restart")+(oe.continuous?n("End flight","endflight"):"")+n("Flight setup","home")),i==="help"&&(s="<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>"+[["Pitch / roll","Left stick","W S / A D"],["Throttle + / \u2013","RT / LT","R / F"],["Rudder","D-pad L / R","Q / E"],["Cannon","A","Space"],["Air-to-air missile","B","M"],["Ground store","Mission button","G"],["Landing gear","Mission button","L"],["Next bogey","Mission button","N"],["Flares","LB","X"],["Lock target","X","T"],["Follow / hold view","RB","H"],["Camera","Y","C"],["Look","Right stick","Drag"],["Zoom","Hold R3 + \u2191 \u2193","Wheel"],["Recenter","Tap R3","V"],["Reset zoom","Double R3","Z"],["View setup","View","Tab"],["Pause","Menu","P / Esc"]].map(r=>"<tr>"+r.map(o=>"<td>"+o+"</td>").join("")+"</tr>").join("")+"</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>"+n("Done","back",1)),i==="prefs"&&(s="<h1>Settings</h1>"+e("Sound","sound")+e("Touch controls","touch",["Auto","On","Off"])+e("Opponent","level",["Rookie","Veteran","Ace"])+e("Start locked","auto")+e("Missiles before merge","open")+e("Expert flight","expert")+e("Invert pitch","invert")+e("Target marker","mark")+e("Cannon lead cue","lead")+e("Show FPS","fps")+e("Rendering","quality",["Adaptive","Performance","High detail"])+e("Canopy rain (visual)","canopyRain")+t("Look sensitivity","look",.4,2.4,.1)+t("Tracking speed","follow",4,18)+t("Head motion","motion",0,1,.05)+n("Done","back",1)),i==="mission"){let r=xn(ae.missionId),o=Yf(),a=Il(r.id,ae.airframeId),c=Pl(r.id,ae.missionDifficulty);s="<h1>"+r.title+"</h1><p>"+r.brief+'</p><label>Mission <select data-mission="mission">'+Gi.map(l=>'<option value="'+l.id+'" '+(l.id===r.id?"selected":"")+">"+l.title+"</option>").join("")+'</select></label><label>Aircraft <select data-mission="aircraft">'+o.map(l=>'<option value="'+Eh.find(u=>qt[u]===l)+'" '+(l===qt[ae.airframeId]?"selected":"")+">"+l.name+"</option>").join("")+'</select></label><label>Threat level <select data-mission="difficulty">'+["Rookie","Veteran","Ace"].map((l,u)=>"<option "+(ae.missionDifficulty===u+1?"selected":"")+">"+l+"</option>").join("")+"</select></label><p><strong>"+c.bogeys+" bogeys</strong> \xB7 launch: "+r.launch+" \xB7 recovery: "+r.recovery+"</p><p><strong>Automatic loadout</strong><br>"+a.selected.map(l=>(l.store?.name||l.role)+" \xD7 "+(l.count||l.rounds||1)).join("<br>")+"</p>"+n("Launch sortie","launchMission",1)+n("Back to hangar","back")}i==="view"&&(s="<h1>"+(fe.chase?"Chase view":"Pilot view")+"</h1>"+n(fe.chase?"Switch to cockpit":"Switch to chase","swap")+(fe.chase?t("Distance","distance",18,90)+t("Height","height",0,50)+t("Offset","offset",-9,9)+t("Field of view","lens",40,100)+t("Roll follow","roll",0,1,.05)+e("Return orbit","returnOrbit"):t("Field of view","fov",55,115)+t("Seat height","y",-10,11)+t("Fore / aft","z",-13,13)+t("Lean","x",-11,11)+t("Pitch","pitch",-24,24)+t("Yaw","yaw",-45,45)+t("Head tilt","tilt",-25,25))+n("Save preset","save")+n("Recall preset","recall")+n("Reset view","reset")+n("Resume","resume",1)),Pe("card").innerHTML=s,Pe("card").scrollTop=0,Yt(),Pe("modal").classList.toggle("view",i==="view"),oe&&i==="view"&&wi()}Pe("card").oninput=i=>{let e=i.target,t=e.dataset.key;if(e.dataset.mission){let s=e.dataset.mission;s==="mission"?(ae.missionId=e.value,$i()):s==="aircraft"?(ae.airframeId=e.value,$i()):s==="difficulty"&&(ae.missionDifficulty=e.selectedIndex+1),Pn("mission");return}if(!t)return;let n=e.type==="checkbox"?e.checked:e.type==="select-one"?t==="touch"?e.value:e.selectedIndex:+e.value;if(t in Cr?Ir()[t]=n:ae[t]=n,e.type==="range"&&(e.previousElementSibling.textContent=n),t==="sound"&&ae.sound)try{fa.start()}catch{}oe&&(oe.cfg.level=ae.level,oe.cfg.expert=ae.expert,wi()),bh()};function wh(){qe==="end"?Th():_a==="fly"&&xa!=="pause"?Pn("pause"):Ah()}Pe("card").onclick=i=>{let e=i.target.dataset.do;if(e)if(e==="back")wh();else if(e==="launchMission")Mh=!0,qe="menu",Ki();else if(e==="resume")Ah();else if(e==="home")Th();else if(e==="restart")Ki();else if(e==="endflight")oe.outcome="Flight complete",oe.cause=ae.mode===ni?"Free flight":oe.wins+" kills \xB7 "+oe.losses+" losses",Dr=oe,Lr=fe,ga(!1);else if(e==="again")ae.mode===1&&ji<3?(ji++,Ki(!1)):Ki();else if(e==="swap")fe.swap(),ae.chase=fe.chase,Pn("view");else if(["reset","save","recall"].includes(e)){let t="saved"+ae.air+fe.chase+(innerWidth<innerHeight?"v":"h");e==="save"?(ae[t]={...Ir()},i.target.textContent="Preset saved",bh()):(Object.assign(Ir(),e==="reset"?Cr:ae[t]||Cr),fe.center(!0),Pn("view"))}else e==="replay"?(qe="replay",yh=0,qs=0,Yt(),Pe("bar").hidden=!1,Pe("bar").classList.add("replaying")):Pn(e)};function ny(i){let e=Array.from(document.querySelectorAll((qe==="menu"?"#hangar":"#card")+" :is(button,input,select)")).filter(n=>!n.disabled);if(i==="back"){qe!=="menu"&&wh();return}if(i==="continue"){qe==="menu"?Ki():qe==="modal"&&Ah();return}let t=e.indexOf(Ys);if(t===-1&&(t=qe==="menu"?e.indexOf(Pe("fly")):0),i==="enter"){e[t]?.click();return}if(["plus","minus"].includes(i)&&["range","select-one"].includes(e[t]?.type)){let n=e[t];n.type==="range"?i==="plus"?n.stepUp():n.stepDown():n.selectedIndex=Xe(n.selectedIndex+(i==="plus"?1:-1),0,n.length-1),n.dispatchEvent(new Event("input",{bubbles:!0}));return}["prev","next","minus","plus"].includes(i)&&(Ys=e[(t+(["next","plus"].includes(i)?1:-1)+e.length)%e.length],Ys.focus())}var Gf={KeyC:"cam",KeyT:"lock",KeyH:"eye",KeyM:"missile",KeyG:"bomb",KeyL:"gear",KeyN:"nextTarget",KeyX:"flare",KeyV:"center",KeyZ:"reset",KeyP:"pause",Escape:"pause",Tab:"view",KeyU:"clean"};addEventListener("keydown",i=>{if(qe==="menu"||qe==="modal"||qe==="end"){i.code==="Escape"&&qe!=="menu"&&wh();return}i.preventDefault(),Ks[i.code]=!0,!i.repeat&&Gf[i.code]&&ya(Gf[i.code])});addEventListener("keyup",i=>Ks[i.code]=!1);function va(i,e,t,n){let s=null;i.onpointerdown=r=>{s===null&&(s=r.pointerId,i.setPointerCapture(s),e(r))},i.onpointermove=r=>{r.pointerId===s&&t(r)},i.onlostpointercapture=i.onpointercancel=i.onpointerup=r=>{s===r.pointerId&&(s=null,n(r))}}for(let i of["left","right"]){let o=function(a){let c=2*(a.clientX-s.left)/s.width-1,l=2*(a.clientY-s.top)/s.height-1,u=Math.max(1,Math.hypot(c,l));c/=u,l/=u,!n&&(Math.abs(c)+Math.abs(l)>.14||Ti()-t>250)&&(n=Ti()-t>250?"zoom":"look"),i==="left"?Pr={x:c,y:l}:Ji=n==="zoom"?{z:-l}:n?{x:c,y:l}:{},e.querySelector("i").style.transform="translate("+c*87+"%,"+l*87+"%)"},e=Pe(i),t,n,s,r=-1e4;va(e,a=>{s=e.getBoundingClientRect(),t=Ti(),n=null,o(a)},o,()=>{e.querySelector("i").style.transform="",i==="left"?Pr={}:(!n&&Ti()-t<250&&(ya(Ti()-r<380?"reset":"center"),r=Ti()),Ji={},e.querySelector("span").textContent="LOOK")}),i==="right"&&setInterval(()=>{Ji.z!=null&&(e.querySelector("span").textContent="ZOOM")},100)}va(Pe("gun"),()=>{ma=!0,Pe("gun").classList.add("down")},()=>{},()=>{ma=!1,Pe("gun").classList.remove("down")});function Wf(i){let e=Pe("power").getBoundingClientRect();oe.a.power=$e(1-(i.clientY-e.top)/e.height)*1.15}va(Pe("power"),Wf,Wf,()=>{});va(Pe("world"),i=>Yi=[i.clientX,i.clientY],i=>{if(!Yi||!fe||qe!=="fly")return;fe.entryLook=!1;let e=(i.clientX-Yi[0])*.004*ae.look/fe.zoom,t=(i.clientY-Yi[1])*.004*ae.look/fe.zoom;fe.chase?(fe.orbitX+=e,fe.orbitY=Xe(fe.orbitY+t,-1.4,1.4)):(fe.override||(fe.zy=fe.yaw,fe.zp=fe.pitch),fe.zy+=e,fe.zp=Xe(fe.zp-t,-1.55,1.55)),fe.override=1,Yi=[i.clientX,i.clientY]},()=>Yi=null);addEventListener("wheel",i=>{fe&&qe==="fly"&&(fe.desired=Xe(fe.desired*Math.exp(-i.deltaY*.0019),1,4))},{passive:!0});function Kf(){Zs(),qe==="fly"&&Pn("pause")}addEventListener("blur",Kf);document.addEventListener("visibilitychange",()=>{document.hidden&&Kf()});addEventListener("resize",()=>{Yt(),oe&&wi()});function wi(){if(!Zi||!oe)return;let i=ae.quality===1?.59:ae.quality===2?1.27:xh;!Zi.gpu&&!ae.quality&&(i=Math.min(i,Math.sqrt(525e3/(innerWidth*innerHeight))));let e=[oe.a,...oe.bogeys||[oe.b]],t=new Set(e.filter(r=>la.hasAirframe(r.modelId)).map(r=>r.modelId)),n=new Set((oe.cfg.loadout||[]).filter(r=>r.store&&la.hasStore(r.store.id)).map(r=>r.store.id)),s=Zi.render(oe,fe,{...ae,...Ir(),originalAirframes:t,originalStores:n,originalCockpit:la.hasCockpit(oe.a.modelId)},innerWidth,innerHeight,i);la.render(oe,fe,s,innerWidth,innerHeight),j_(oe,fe,ae,s,Math.round(Rr),qe==="replay"?Math.max(1,Math.round(cn.at(-1)[0].time-oe.time))+" S":null,gh),Pe("lock").classList.toggle("on",oe.a.lock),Pe("lock").textContent=oe.a.lock?"UNLOCK":"LOCK",Pe("eye").classList.toggle("on",oe.a.lock&&fe.track),Pe("missile").classList.toggle("ready",oe.a.ready>=1),Pe("power").querySelector("i").style.height=100*oe.a.power/1.15+"%",Pe("bomb").hidden=qe!=="fly"||!oe.cfg.missionId||!oe.a.bombs,Pe("gear").hidden=qe!=="fly"||!oe.cfg.missionId,Pe("gear").classList.toggle("on",!!oe.a.gear),Pe("gear").textContent=oe.a.gear?"GEAR DOWN":"GEAR",Pe("nextTarget").hidden=qe!=="fly"||!oe.cfg.missionId||oe.missionTotal<2}function iy(i){return{...i,p:i.p.clone(),q:i.q.clone(),v:i.v.clone()}}function sy(){if(oe.time-vh<1/24-1e-6)return;vh=oe.time;let i=[oe.a,...oe.bogeys||[oe.b]],e=i.map(iy),t=new Map(i.map((c,l)=>[c,e[l]])),n=t.get(oe.a),s=t.get(oe.b),r=(oe.bogeys||[oe.b]).map(c=>t.get(c)),o=oe.shots.filter(c=>c.rocket||c.tracer||c.bomb||c.groundStrike).map(c=>({rocket:c.rocket,tracer:c.tracer,bomb:c.bomb,groundStrike:c.groundStrike,storeId:c.storeId,p:c.p.clone(),v:c.v.clone(),a:t.get(c.a)||s,decoy:!!c.decoy})),a=oe.effects.map(({kind:c,life:l,max:u,size:h,p:f})=>({kind:c,life:l,max:u,size:h,p:f.clone()}));for(cn.push([{...oe,a:n,b:s,bogeys:r,shots:o,effects:a},{...fe,heading:fe.heading.clone()}]);cn.length>480||cn[0][0].time<oe.time-20;)cn.shift()}var Lr,Dr,ry=0,vn=i=>Ks[i]?1:0;function Zf(i){requestAnimationFrame(Zf);let e=(i-da)*.001||.016,t=Xe(e,0,.17);da=i;let n;try{n=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}let s=qe==="fly"||qe==="replay",r=J_.poll(n,i,!s);qe==="menu"&&(Pe("padState").textContent=n?"CONTROLLER CONNECTED":"SOLO");for(let o of r.events)s?ya(o):ny(o);if(qe==="fly"){let o={roll:Xe((Pr.x||0)+(r.roll||0)+vn("KeyD")-vn("KeyA")+vn("ArrowRight")-vn("ArrowLeft")),pitch:Xe((Pr.y||0)+(r.pitch||0)+vn("KeyS")-vn("KeyW")+vn("ArrowDown")-vn("ArrowUp"))*(ae.invert?-1:1),yaw:Xe((r.yaw||0)+vn("KeyE")-vn("KeyQ")),throttle:(r.throttle||0)+vn("KeyR")-vn("KeyF"),fire:ma||s&&r.fire||Ks.Space,lookX:(r.lookX||0)+(Ji.x||0),lookY:(r.lookY||0)+(Ji.y||0),zoom:(r.zoom||0)+(Ji.z||0)};Ks.ShiftLeft&&(oe.a.power=1.15);let a=oe.life;for(ha+=t;ha>=1/120;)oe.step(1/120,o),ha-=1/120;if(oe.life!==a&&(fe.center(!0),fe.yaw=fe.pitch=0,fe.track=!0,fe.entryLook=!1,fe.wasLocked=!1),fe.entryLook){if(oe.a.lock||fe.chase||o.lookX||o.lookY||o.zoom||o.roll||o.pitch||o.fire)fe.entryLook=!1,!oe.a.lock&&!o.lookX&&!o.lookY&&fe.center();else if(oe.time>.37){let c=$e(1-(oe.time-.37)/1.16);c=c*c*(3-2*c),fe.zy=.41*c,fe.zp=.48*c,c||(fe.entryLook=!1)}}fe.step(oe,o,ae,t);for(let[c,l]of oe.events)ae.sound&&fa.event(c,l);oe.events.length=0,sy(),wi(),Rr=Rr*.94+.06/Math.max(.004,e),++ry%16===0&&(xh=Xe(xh+(Rr<44?-.085:Rr>56?.04:0),Zi.gpu?.68:.49,Math.min(Zi.gpu?2:1.36,devicePixelRatio))),oe.outcome&&(Dr=oe,Lr=fe,ga())}else if(qe==="replay"){for(yh+=t;qs<cn.length&&cn[qs][0].time-cn[0][0].time<yh-.03;)qs++;if(qs>=cn.length)oe=Dr,fe=Lr,wi(),ga(!1);else{let o=cn[qs];oe=o[0];let a=fe.chase;fe=Object.assign(new Tr,o[1]),fe.chase=a,wi()}}fa.run(oe,fe?.chase,qe==="fly"&&ae.sound)}Yt();requestAnimationFrame(Zf);Pf(Pe("world")).then(i=>{Zi=i,Sh=!0,Yt(),pa&&Ki()}).catch(i=>{throw Pe("load").textContent="Flight unavailable \xB7 reload",i});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
