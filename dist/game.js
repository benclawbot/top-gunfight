(()=>{var iy=0,Qf=1,ny=2;var gm=1,ry=2,An=3,dn=0,ai=1,Oi=2,Qn=0,_s=1,ep=2,tp=3,ip=4,Gu=5,Ur=100,sy=101,ay=102,oy=103,ly=104,Wu=200,Xu=201,cy=202,hy=203,Ih=204,Lh=205,uy=206,dy=207,fy=208,py=209,my=210,gy=211,yy=212,xy=213,_y=214,Dh=0,Uh=1,Nh=2,Ss=3,Oh=4,Fh=5,ul=6,kh=7,qu=0,vy=1,by=2,er=0,My=1,Sy=2,Ty=3,Vr=4,wy=5,Ey=6,Ay=7,np="attached",Ry="detached",ym=300,Ts=301,ws=302,Bh=303,zh=304,Ol=306,Pn=1e3,Rn=1001,Or=1002,Qt=1003,Yu=1004;var ys=1005;var si=1006,Ea=1007;var un=1008,xm=1008,sn=1009,_m=1010,vm=1011,Pa=1012,ju=1013,Fr=1014,Fi=1015,Va=1016,Zu=1017,$u=1018,Es=1020,bm=35902,Mm=1021,Sm=1022,ki=1023,Tm=1024,wm=1025,vs=1026,As=1027,Fl=1028,Ku=1029,kl=1030,Ju=1031;var Bl=1033,sl=33776,al=33777,ol=33778,ll=33779,Vh=35840,Hh=35841,Gh=35842,Wh=35843,Xh=36196,qh=37492,Yh=37496,jh=37808,Zh=37809,$h=37810,Kh=37811,Jh=37812,Qh=37813,eu=37814,tu=37815,iu=37816,nu=37817,ru=37818,su=37819,au=37820,ou=37821,cl=36492,lu=36494,cu=36495,Em=36283,hu=36284,uu=36285,du=36286;var Rs=2300,Cs=2301,Jc=2302,rp=2400,sp=2401,ap=2402,Cy=2500;var Am=0,zl=1,Ha=2,Py=3200,Iy=3201;var Qu=0,Ly=1,Kn="",pt="srgb",Bt="srgb-linear",ed="display-p3",Vl="display-p3-linear",dl="linear",St="srgb",fl="rec709",pl="p3";var is=7680;var op=519,Dy=512,Uy=513,Ny=514,Rm=515,Oy=516,Fy=517,ky=518,By=519,fu=35044;var lp="300 es",Cn=2e3,ml=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cp=1234567,Aa=Math.PI/180,Ps=180/Math.PI;function rn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]).toLowerCase()}function Jt(i,e,t){return Math.max(e,Math.min(t,i))}function td(i,e){return(i%e+e)%e}function zy(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Vy(i,e,t){return i!==e?(t-i)/(e-i):0}function Ra(i,e,t){return(1-t)*i+t*e}function Hy(i,e,t,n){return Ra(i,e,1-Math.exp(-t*n))}function Gy(i,e=1){return e-Math.abs(td(i,e*2)-e)}function Wy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xy(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qy(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yy(i,e){return i+Math.random()*(e-i)}function jy(i){return i*(.5-Math.random())}function Zy(i){i!==void 0&&(cp=i);let e=cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $y(i){return i*Aa}function Ky(i){return i*Ps}function Jy(i){return(i&i-1)===0&&i!==0}function Qy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ex(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tx(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),p=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var We={DEG2RAD:Aa,RAD2DEG:Ps,generateUUID:rn,clamp:Jt,euclideanModulo:td,mapLinear:zy,inverseLerp:Vy,lerp:Ra,damp:Hy,pingpong:Gy,smoothstep:Wy,smootherstep:Xy,randInt:qy,randFloat:Yy,randFloatSpread:jy,seededRandom:Zy,degToRad:$y,radToDeg:Ky,isPowerOfTwo:Jy,ceilPowerOfTwo:Qy,floorPowerOfTwo:ex,setQuaternionFromProperEuler:tx,normalize:ft,denormalize:tn},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=r[0],g=r[3],m=r[6],x=r[1],_=r[4],b=r[7],S=r[2],T=r[5],A=r[8];return s[0]=a*y+o*x+l*S,s[3]=a*g+o*_+l*T,s[6]=a*m+o*b+l*A,s[1]=c*y+h*x+u*S,s[4]=c*g+h*_+u*T,s[7]=c*m+h*b+u*A,s[2]=d*y+f*x+p*S,s[5]=d*g+f*_+p*T,s[8]=d*m+f*b+p*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=u*y,e[1]=(r*c-h*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qc=new Qe;function Cm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ix(){let i=Ia("canvas");return i.style.display="block",i}var hp={};function hl(i){i in hp||(hp[i]=!0,console.warn(i))}function nx(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function rx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var up=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dp=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ga={[Bt]:{transfer:dl,primaries:fl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[pt]:{transfer:St,primaries:fl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Vl]:{transfer:dl,primaries:pl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(dp),fromReference:i=>i.applyMatrix3(up)},[ed]:{transfer:St,primaries:pl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(dp),fromReference:i=>i.applyMatrix3(up).convertLinearToSRGB()}},ax=new Set([Bt,Vl]),lt={enabled:!0,_workingColorSpace:Bt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ax.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ga[e].toReference,r=ga[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ga[i].primaries},getTransfer:function(i){return i===Kn?dl:ga[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ga[e].luminanceCoefficients)}};function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eh(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,pu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ns===void 0&&(ns=Ia("canvas")),ns.width=e.width,ns.height=e.height;let n=ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=bs(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bs(t[n]/255)*255):t[n]=bs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ox=0,La=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(th(r[a].image)):s.push(th(r[a]))}else s=th(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function th(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lx=0,Nt=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,r=Rn,s=si,a=un,o=ki,l=sn,c=i.DEFAULT_ANISOTROPY,h=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=rn(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ym)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=ym;Nt.DEFAULT_ANISOTROPY=1;var rt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,S=(m+1)/2,T=(h+d)/4,A=(u+y)/4,C=(p+g)/4;return _>b&&_>S?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=T/n,s=A/n):b>S?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=T/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=A/s,r=C/s),this.set(n,r,s,t),this}let x=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mu=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Nt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new La(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends mu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gl=class extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gu=class extends Nt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],f=s[a+1],p=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==p){let g=1-o,m=l*d+c*f+h*p+u*y,x=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,m*x);g=Math.sin(g*T)/S,o=Math.sin(o*T)/S}let b=o*x;if(l=l*g+d*b,c=c*g+f*b,h=h*g+p*b,u=u*g+y*b,g===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ih.copy(this).projectOnVector(e),this.sub(ih)}reflect(e){return this.sub(ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ih=new I,fp=new yt,Et=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ki):Ki.fromBufferAttribute(s,a),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),Do.subVectors(this.max,ya),rs.subVectors(e.a,ya),ss.subVectors(e.b,ya),as.subVectors(e.c,ya),Xn.subVectors(ss,rs),qn.subVectors(as,ss),Ar.subVectors(rs,as);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-Ar.z,Ar.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,Ar.z,0,-Ar.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-Ar.y,Ar.x,0];return!nh(t,rs,ss,as,Do)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,rs,ss,as,Do))?!1:(Uo.crossVectors(Xn,qn),t=[Uo.x,Uo.y,Uo.z],nh(t,rs,ss,as,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bn=[new I,new I,new I,new I,new I,new I,new I,new I],Ki=new I,Lo=new Et,rs=new I,ss=new I,as=new I,Xn=new I,qn=new I,Ar=new I,ya=new I,Do=new I,Uo=new I,Rr=new I;function nh(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Rr.fromArray(i,s);let o=r.x*Math.abs(Rr.x)+r.y*Math.abs(Rr.y)+r.z*Math.abs(Rr.z),l=e.dot(Rr),c=t.dot(Rr),h=n.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cx=new Et,xa=new I,rh=new I,qt=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cx.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(rh)),this.expandByPoint(xa.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mn=new I,sh=new I,No=new I,Yn=new I,ah=new I,Oo=new I,oh=new I,zi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sh.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Yn.copy(this.origin).sub(sh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(No),o=Yn.dot(this.direction),l=-Yn.dot(No),c=Yn.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sh).addScaledVector(No,d),f}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let n=Mn.dot(this.direction),r=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,r,s){ah.subVectors(t,e),Oo.subVectors(n,e),oh.crossVectors(ah,Oo);let a=this.direction.dot(oh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,e);let l=o*this.direction.dot(Oo.crossVectors(Yn,Oo));if(l<0)return null;let c=o*this.direction.dot(ah.cross(Yn));if(c<0||l+c>a)return null;let h=-o*Yn.dot(oh);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,f,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,f,p,y,g)}set(e,t,n,r,s,a,o,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/os.setFromMatrixColumn(e,0).length(),s=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hx,e,ux)}lookAt(e,t,n){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),jn.crossVectors(n,wi),jn.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),jn.crossVectors(n,wi)),jn.normalize(),Fo.crossVectors(wi,jn),r[0]=jn.x,r[4]=Fo.x,r[8]=wi.x,r[1]=jn.y,r[5]=Fo.y,r[9]=wi.y,r[2]=jn.z,r[6]=Fo.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],x=n[3],_=n[7],b=n[11],S=n[15],T=r[0],A=r[4],C=r[8],O=r[12],v=r[1],w=r[5],B=r[9],D=r[13],U=r[2],N=r[6],L=r[10],Y=r[14],V=r[3],Z=r[7],$=r[11],ae=r[15];return s[0]=a*T+o*v+l*U+c*V,s[4]=a*A+o*w+l*N+c*Z,s[8]=a*C+o*B+l*L+c*$,s[12]=a*O+o*D+l*Y+c*ae,s[1]=h*T+u*v+d*U+f*V,s[5]=h*A+u*w+d*N+f*Z,s[9]=h*C+u*B+d*L+f*$,s[13]=h*O+u*D+d*Y+f*ae,s[2]=p*T+y*v+g*U+m*V,s[6]=p*A+y*w+g*N+m*Z,s[10]=p*C+y*B+g*L+m*$,s[14]=p*O+y*D+g*Y+m*ae,s[3]=x*T+_*v+b*U+S*V,s[7]=x*A+_*w+b*N+S*Z,s[11]=x*C+_*B+b*L+S*$,s[15]=x*O+_*D+b*Y+S*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15];return p*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*f-n*l*f)+y*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+g*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+m*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],x=u*g*c-y*d*c+y*l*f-o*g*f-u*l*m+o*d*m,_=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,b=h*y*c-p*u*c+p*o*f-a*y*f-h*o*m+a*u*m,S=p*u*l-h*y*l-p*o*d+a*y*d+h*o*g-a*u*g,T=t*x+n*_+r*b+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=x*A,e[1]=(y*d*s-u*g*s-y*r*f+n*g*f+u*r*m-n*d*m)*A,e[2]=(o*g*s-y*l*s+y*r*c-n*g*c-o*r*m+n*l*m)*A,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*f-n*l*f)*A,e[4]=_*A,e[5]=(h*g*s-p*d*s+p*r*f-t*g*f-h*r*m+t*d*m)*A,e[6]=(p*l*s-a*g*s-p*r*c+t*g*c+a*r*m-t*l*m)*A,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*f+t*l*f)*A,e[8]=b*A,e[9]=(p*u*s-h*y*s-p*n*f+t*y*f+h*n*m-t*u*m)*A,e[10]=(a*y*s-p*o*s+p*n*c-t*y*c-a*n*m+t*o*m)*A,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*A,e[12]=S*A,e[13]=(h*y*r-p*u*r+p*n*d-t*y*d-h*n*g+t*u*g)*A,e[14]=(p*o*r-a*y*r-p*n*l+t*y*l+a*n*g-t*o*g)*A,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,y=a*h,g=a*u,m=o*u,x=l*c,_=l*h,b=l*u,S=n.x,T=n.y,A=n.z;return r[0]=(1-(y+m))*S,r[1]=(f+b)*S,r[2]=(p-_)*S,r[3]=0,r[4]=(f-b)*T,r[5]=(1-(d+m))*T,r[6]=(g+x)*T,r[7]=0,r[8]=(p+_)*A,r[9]=(g-x)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=os.set(r[0],r[1],r[2]).length(),a=os.set(r[4],r[5],r[6]).length(),o=os.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ji.copy(this);let c=1/s,h=1/a,u=1/o;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Cn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===Cn)f=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===ml)f=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Cn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,f=(n+r)*h,p,y;if(o===Cn)p=(a+s)*u,y=-2*u;else if(o===ml)p=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},os=new I,Ji=new Ie,hx=new I(0,0,0),ux=new I(1,1,1),jn=new I,Fo=new I,wi=new I,pp=new Ie,mp=new yt,ui=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mp.setFromEuler(this),this.setFromQuaternion(mp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dx=0,gp=new I,ls=new yt,Sn=new Ie,ko=new I,_a=new I,fx=new I,px=new yt,yp=new I(1,0,0),xp=new I(0,1,0),_p=new I(0,0,1),vp={type:"added"},mx={type:"removed"},cs={type:"childadded",child:null},lh={type:"childremoved",child:null},At=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new ui,n=new yt,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Qe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(yp,e)}rotateY(e){return this.rotateOnAxis(xp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return gp.copy(e).applyQuaternion(this.quaternion),this.position.add(gp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yp,e)}translateY(e){return this.translateOnAxis(xp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(_a,ko,this.up):Sn.lookAt(ko,_a,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),ls.setFromRotationMatrix(Sn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),cs.child=e,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mx),lh.child=e,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};At.DEFAULT_UP=new I(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new I,Tn=new I,ch=new I,wn=new I,hs=new I,us=new I,bp=new I,hh=new I,uh=new I,dh=new I,fh=new rt,ph=new rt,mh=new rt,nn=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qi.subVectors(e,t),r.cross(Qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qi.subVectors(r,t),Tn.subVectors(n,t),ch.subVectors(e,t);let a=Qi.dot(Qi),o=Qi.dot(Tn),l=Qi.dot(ch),c=Tn.dot(Tn),h=Tn.dot(ch),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return fh.setScalar(0),ph.setScalar(0),mh.setScalar(0),fh.fromBufferAttribute(e,t),ph.fromBufferAttribute(e,n),mh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fh,s.x),a.addScaledVector(ph,s.y),a.addScaledVector(mh,s.z),a}static isFrontFacing(e,t,n,r){return Qi.subVectors(n,t),Tn.subVectors(e,t),Qi.cross(Tn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),Qi.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;hs.subVectors(r,n),us.subVectors(s,n),hh.subVectors(e,n);let l=hs.dot(hh),c=us.dot(hh);if(l<=0&&c<=0)return t.copy(n);uh.subVectors(e,r);let h=hs.dot(uh),u=us.dot(uh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(hs,a);dh.subVectors(e,s);let f=hs.dot(dh),p=us.dot(dh);if(p>=0&&f<=p)return t.copy(s);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(us,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return bp.subVectors(s,r),o=(u-h)/(u-h+(f-p)),t.copy(r).addScaledVector(bp,o);let m=1/(g+y+d);return a=y*m,o=d*m,t.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function gh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=td(e,1),t=Jt(t,0,1),n=Jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=gh(a,s,e+1/3),this.g=gh(a,s,e),this.b=gh(a,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Pm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=eh(e.r),this.g=eh(e.g),this.b=eh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return lt.fromWorkingColorSpace(ri.copy(this),e),Math.round(Jt(ri.r*255,0,255))*65536+Math.round(Jt(ri.g*255,0,255))*256+Math.round(Jt(ri.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(ri.copy(this),t);let n=ri.r,r=ri.g,s=ri.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(ri.copy(this),t),e.r=ri.r,e.g=ri.g,e.b=ri.b,e}getStyle(e=pt){lt.fromWorkingColorSpace(ri.copy(this),e);let t=ri.r,n=ri.g,r=ri.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Bo);let n=Ra(Zn.h,Bo.h,t),r=Ra(Zn.s,Bo.s,t),s=Ra(Zn.l,Bo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new Ve;Ve.NAMES=Pm;var gx=0,xi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=_s,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Lh,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ih&&(n.blendSrc=this.blendSrc),this.blendDst!==Lh&&(n.blendDst=this.blendDst),this.blendEquation!==Ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==op&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vi=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new I,zo=new He,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fu&&(e.usage=this.usage),e}};var yl=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xl=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},yx=0,Ni=new Ie,yh=new At,ds=new I,Ei=new Et,va=new Et,Wt=new I,Rt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cm(e)?xl:yl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,n){return Ni.makeTranslation(e,t,n),this.applyMatrix4(Ni),this}scale(e,t,n){return Ni.makeScale(e,t,n),this.applyMatrix4(Ni),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Xt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ei.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];va.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(Ei.min,va.min),Ei.expandByPoint(Wt),Wt.addVectors(Ei.max,va.max),Ei.expandByPoint(Wt)):(Ei.expandByPoint(va.min),Ei.expandByPoint(va.max))}Ei.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Wt.add(ds)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let c=new I,h=new I,u=new I,d=new He,f=new He,p=new He,y=new I,g=new I;function m(C,O,v){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,O),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,O),p.fromBufferAttribute(s,v),h.sub(c),u.sub(c),f.sub(d),p.sub(d);let w=1/(f.x*p.y-p.x*f.y);isFinite(w)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(w),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(w),o[C].add(y),o[O].add(y),o[v].add(y),l[C].add(g),l[O].add(g),l[v].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,O=x.length;C<O;++C){let v=x[C],w=v.start,B=v.count;for(let D=w,U=w+B;D<U;D+=3)m(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new I,b=new I,S=new I,T=new I;function A(C){S.fromBufferAttribute(r,C),T.copy(S);let O=o[C];_.copy(O),_.sub(S.multiplyScalar(S.dot(O))).normalize(),b.crossVectors(T,O);let w=b.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,w)}for(let C=0,O=x.length;C<O;++C){let v=x[C],w=v.start,B=v.count;for(let D=w,U=w+B;D<U;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mp=new Ie,Cr=new zi,Vo=new qt,Sp=new I,Ho=new I,Go=new I,Wo=new I,xh=new I,Xo=new I,Tp=new I,qo=new I,Tt=class extends At{constructor(e=new Rt,t=new Vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Xo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(xh.fromBufferAttribute(u,e),a?Xo.addScaledVector(xh,h):Xo.addScaledVector(xh.sub(t),h))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(Vo.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Vo,Sp)===null||Cr.origin.distanceToSquared(Sp)>(e.far-e.near)**2))&&(Mp.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Mp),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,S=_;b<S;b+=3){let T=o.getX(b),A=o.getX(b+1),C=o.getX(b+2);r=Yo(this,m,e,n,c,h,u,T,A,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let x=o.getX(g),_=o.getX(g+1),b=o.getX(g+2);r=Yo(this,a,e,n,c,h,u,x,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=x,S=_;b<S;b+=3){let T=b,A=b+1,C=b+2;r=Yo(this,m,e,n,c,h,u,T,A,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let x=g,_=g+1,b=g+2;r=Yo(this,a,e,n,c,h,u,x,_,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function xx(i,e,t,n,r,s,a,o){let l;if(e.side===ai?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===dn,o),l===null)return null;qo.copy(o),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ho),i.getVertexPosition(l,Go),i.getVertexPosition(c,Wo);let h=xx(i,e,t,n,Ho,Go,Wo,Tp);if(h){let u=new I;nn.getBarycoord(Tp,Ho,Go,Wo,u),r&&(h.uv=nn.getInterpolatedAttribute(r,o,l,c,u,new He)),s&&(h.uv1=nn.getInterpolatedAttribute(s,o,l,c,u,new He)),a&&(h.normal=nn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};nn.getNormal(Ho,Go,Wo,d.normal),h.face=d,h.barycoord=u}return h}var Is=class i extends Rt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,r,a,2),p("x","z","y",1,-1,e,n,-t,r,a,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function p(y,g,m,x,_,b,S,T,A,C,O){let v=b/A,w=S/C,B=b/2,D=S/2,U=T/2,N=A+1,L=C+1,Y=0,V=0,Z=new I;for(let $=0;$<L;$++){let ae=$*w-D;for(let re=0;re<N;re++){let pe=re*v-B;Z[y]=pe*x,Z[g]=ae*_,Z[m]=U,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[m]=T>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(re/A),u.push(1-$/C),Y+=1}}for(let $=0;$<C;$++)for(let ae=0;ae<A;ae++){let re=d+ae+N*$,pe=d+ae+N*($+1),k=d+(ae+1)+N*($+1),X=d+(ae+1)+N*$;l.push(re,pe,X),l.push(pe,k,X),V+=6}o.addGroup(f,V,O),f+=V,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function hi(i){let e={};for(let t=0;t<i.length;t++){let n=Ls(i[t]);for(let r in n)e[r]=n[r]}return e}function _x(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Im(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var vx={clone:Ls,merge:hi},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=Mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=_x(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_l=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new I,wp=new He,Ep=new He,wt=class extends _l{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Ep),t.subVectors(Ep,wp)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ps=1,yu=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wt(fs,ps,e,t);r.layers=this.layers,this.add(r);let s=new wt(fs,ps,e,t);s.layers=this.layers,this.add(s);let a=new wt(fs,ps,e,t);a.layers=this.layers,this.add(a);let o=new wt(fs,ps,e,t);o.layers=this.layers,this.add(o);let l=new wt(fs,ps,e,t);l.layers=this.layers,this.add(l);let c=new wt(fs,ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ml)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vl=class extends Nt{constructor(e,t,n,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ts,super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xu=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Is(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:Qn});s.uniforms.tEquirect.value=t;let a=new Tt(r,s),o=t.minFilter;return t.minFilter===un&&(t.minFilter=si),new yu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},_h=new I,Sx=new I,Tx=new Qe,en=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_h.subVectors(n,t).cross(Sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_h),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tx.getNormalMatrix(e),r=this.coplanarPoint(_h).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Pr=new qt,jo=new I,tr=class{constructor(e=new en,t=new en,n=new en,r=new en,s=new en,a=new en){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],p=r[9],y=r[10],g=r[11],m=r[12],x=r[13],_=r[14],b=r[15];if(n[0].setComponents(l-s,d-c,g-f,b-m).normalize(),n[1].setComponents(l+s,d+c,g+f,b+m).normalize(),n[2].setComponents(l+a,d+h,g+p,b+x).normalize(),n[3].setComponents(l-a,d-h,g-p,b-x).normalize(),n[4].setComponents(l-o,d-u,g-y,b-_).normalize(),t===Cn)n[5].setComponents(l+o,d+u,g+y,b+_).normalize();else if(t===ml)n[5].setComponents(o,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(e){return Pr.center.set(0,0,0),Pr.radius=.7071067811865476,Pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(jo.x=r.normal.x>0?e.max.x:e.min.x,jo.y=r.normal.y>0?e.max.y:e.min.y,jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lm(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],y=u[f];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ds=class i extends Rt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let _=0;_<c;_++){let b=_*u-s;p.push(b,-x,0),y.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,b=x+c*(m+1),S=x+1+c*(m+1),T=x+1+c*m;f.push(_,b,T),f.push(b,S,T)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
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
#endif`,Dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ux=`#ifdef USE_BATCHING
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
#endif`,Nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zx=`#define PI 3.141592653589793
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
} // validated`,$x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Jx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",n_=`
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
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#endif`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,b_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S_=`PhysicalMaterial material;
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
#endif`,T_=`struct PhysicalMaterial {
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
}`,w_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V_=`#ifdef USE_MORPHTARGETS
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
#endif`,H_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,K_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,uv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,fv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Dv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,Zv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Kv=`#define TOON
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
}`,Jv=`#define TOON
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
}`,Qv=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,i1=`uniform vec3 color;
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
}`,n1=`uniform float rotation;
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
}`,r1=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Ex,alphahash_pars_fragment:Ax,alphamap_fragment:Rx,alphamap_pars_fragment:Cx,alphatest_fragment:Px,alphatest_pars_fragment:Ix,aomap_fragment:Lx,aomap_pars_fragment:Dx,batching_pars_vertex:Ux,batching_vertex:Nx,begin_vertex:Ox,beginnormal_vertex:Fx,bsdfs:kx,iridescence_fragment:Bx,bumpmap_pars_fragment:zx,clipping_planes_fragment:Vx,clipping_planes_pars_fragment:Hx,clipping_planes_pars_vertex:Gx,clipping_planes_vertex:Wx,color_fragment:Xx,color_pars_fragment:qx,color_pars_vertex:Yx,color_vertex:jx,common:Zx,cube_uv_reflection_fragment:$x,defaultnormal_vertex:Kx,displacementmap_pars_vertex:Jx,displacementmap_vertex:Qx,emissivemap_fragment:e_,emissivemap_pars_fragment:t_,colorspace_fragment:i_,colorspace_pars_fragment:n_,envmap_fragment:r_,envmap_common_pars_fragment:s_,envmap_pars_fragment:a_,envmap_pars_vertex:o_,envmap_physical_pars_fragment:x_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:d_,gradientmap_pars_fragment:f_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:y_,lights_toon_fragment:__,lights_toon_pars_fragment:v_,lights_phong_fragment:b_,lights_phong_pars_fragment:M_,lights_physical_fragment:S_,lights_physical_pars_fragment:T_,lights_fragment_begin:w_,lights_fragment_maps:E_,lights_fragment_end:A_,logdepthbuf_fragment:R_,logdepthbuf_pars_fragment:C_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:I_,map_fragment:L_,map_pars_fragment:D_,map_particle_fragment:U_,map_particle_pars_fragment:N_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:F_,morphinstance_vertex:k_,morphcolor_vertex:B_,morphnormal_vertex:z_,morphtarget_pars_vertex:V_,morphtarget_vertex:H_,normal_fragment_begin:G_,normal_fragment_maps:W_,normal_pars_fragment:X_,normal_pars_vertex:q_,normal_vertex:Y_,normalmap_pars_fragment:j_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:K_,iridescence_pars_fragment:J_,opaque_fragment:Q_,packing:ev,premultiplied_alpha_fragment:tv,project_vertex:iv,dithering_fragment:nv,dithering_pars_fragment:rv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:lv,shadowmap_vertex:cv,shadowmask_pars_fragment:hv,skinbase_vertex:uv,skinning_pars_vertex:dv,skinning_vertex:fv,skinnormal_vertex:pv,specularmap_fragment:mv,specularmap_pars_fragment:gv,tonemapping_fragment:yv,tonemapping_pars_fragment:xv,transmission_fragment:_v,transmission_pars_fragment:vv,uv_pars_fragment:bv,uv_pars_vertex:Mv,uv_vertex:Sv,worldpos_vertex:Tv,background_vert:wv,background_frag:Ev,backgroundCube_vert:Av,backgroundCube_frag:Rv,cube_vert:Cv,cube_frag:Pv,depth_vert:Iv,depth_frag:Lv,distanceRGBA_vert:Dv,distanceRGBA_frag:Uv,equirect_vert:Nv,equirect_frag:Ov,linedashed_vert:Fv,linedashed_frag:kv,meshbasic_vert:Bv,meshbasic_frag:zv,meshlambert_vert:Vv,meshlambert_frag:Hv,meshmatcap_vert:Gv,meshmatcap_frag:Wv,meshnormal_vert:Xv,meshnormal_frag:qv,meshphong_vert:Yv,meshphong_frag:jv,meshphysical_vert:Zv,meshphysical_frag:$v,meshtoon_vert:Kv,meshtoon_frag:Jv,points_vert:Qv,points_frag:e1,shadow_vert:t1,shadow_frag:i1,sprite_vert:n1,sprite_frag:r1},Ce={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},hn={basic:{uniforms:hi([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:hi([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:hi([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:hi([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:hi([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ve(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:hi([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:hi([Ce.points,Ce.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:hi([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:hi([Ce.common,Ce.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:hi([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:hi([Ce.sprite,Ce.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:hi([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:hi([Ce.lights,Ce.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};hn.physical={uniforms:hi([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Zo={r:0,b:0,g:0},Ir=new ui,s1=new Ie;function a1(i,e,t,n,r,s,a){let o=new Ve(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function p(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,b=p(x);b===null?m(o,l):b&&b.isColor&&(m(b,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===Ol)?(h===void 0&&(h=new Tt(new Is(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ls(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ir.copy(_.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(Ir)),h.material.toneMapped=lt.getTransfer(b.colorSpace)!==St,(u!==b||d!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Tt(new Ds(2,2),new di({name:"BackgroundMaterial",uniforms:Ls(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,_){x.getRGB(Zo,Im(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:y,addToRenderList:g}}function o1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(v,w,B,D,U){let N=!1,L=u(D,B,w);s!==L&&(s=L,c(s.object)),N=f(v,D,B,U),N&&p(v,D,B,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,b(v,w,B,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,w,B){let D=B.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let N=U[w.id];N===void 0&&(N={},U[w.id]=N);let L=N[D];return L===void 0&&(L=d(l()),N[D]=L),L}function d(v){let w=[],B=[],D=[];for(let U=0;U<t;U++)w[U]=0,B[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:B,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,w,B,D){let U=s.attributes,N=w.attributes,L=0,Y=B.getAttributes();for(let V in Y)if(Y[V].location>=0){let $=U[V],ae=N[V];if(ae===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),$===void 0||$.attribute!==ae||ae&&$.data!==ae.data)return!0;L++}return s.attributesNum!==L||s.index!==D}function p(v,w,B,D){let U={},N=w.attributes,L=0,Y=B.getAttributes();for(let V in Y)if(Y[V].location>=0){let $=N[V];$===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&($=v.instanceColor));let ae={};ae.attribute=$,$&&$.data&&(ae.data=$.data),U[V]=ae,L++}s.attributes=U,s.attributesNum=L,s.index=D}function y(){let v=s.newAttributes;for(let w=0,B=v.length;w<B;w++)v[w]=0}function g(v){m(v,0)}function m(v,w){let B=s.newAttributes,D=s.enabledAttributes,U=s.attributeDivisors;B[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),U[v]!==w&&(i.vertexAttribDivisor(v,w),U[v]=w)}function x(){let v=s.newAttributes,w=s.enabledAttributes;for(let B=0,D=w.length;B<D;B++)w[B]!==v[B]&&(i.disableVertexAttribArray(B),w[B]=0)}function _(v,w,B,D,U,N,L){L===!0?i.vertexAttribIPointer(v,w,B,U,N):i.vertexAttribPointer(v,w,B,D,U,N)}function b(v,w,B,D){y();let U=D.attributes,N=B.getAttributes(),L=w.defaultAttributeValues;for(let Y in N){let V=N[Y];if(V.location>=0){let Z=U[Y];if(Z===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){let $=Z.normalized,ae=Z.itemSize,re=e.get(Z);if(re===void 0)continue;let pe=re.buffer,k=re.type,X=re.bytesPerElement,te=k===i.INT||k===i.UNSIGNED_INT||Z.gpuType===ju;if(Z.isInterleavedBufferAttribute){let ne=Z.data,ge=ne.stride,ve=Z.offset;if(ne.isInstancedInterleavedBuffer){for(let q=0;q<V.locationSize;q++)m(V.location+q,ne.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let q=0;q<V.locationSize;q++)g(V.location+q);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let q=0;q<V.locationSize;q++)_(V.location+q,ae/V.locationSize,k,$,ge*X,(ve+ae/V.locationSize*q)*X,te)}else{if(Z.isInstancedBufferAttribute){for(let ne=0;ne<V.locationSize;ne++)m(V.location+ne,Z.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ne=0;ne<V.locationSize;ne++)g(V.location+ne);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ne=0;ne<V.locationSize;ne++)_(V.location+ne,ae/V.locationSize,k,$,ae*X,ae/V.locationSize*ne*X,te)}}else if(L!==void 0){let $=L[Y];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(V.location,$);break;case 3:i.vertexAttrib3fv(V.location,$);break;case 4:i.vertexAttrib4fv(V.location,$);break;default:i.vertexAttrib1fv(V.location,$)}}}}x()}function S(){C();for(let v in n){let w=n[v];for(let B in w){let D=w[B];for(let U in D)h(D[U].object),delete D[U];delete w[B]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let B in w){let D=w[B];for(let U in D)h(D[U].object),delete D[U];delete w[B]}delete n[v.id]}function A(v){for(let w in n){let B=n[w];if(B[v.id]===void 0)continue;let D=B[v.id];for(let U in D)h(D[U].object),delete D[U];delete B[v.id]}}function C(){O(),a=!0,s!==r&&(s=r,c(s.object))}function O(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:O,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function l1(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let y=0;y<u;y++)p+=h[y];for(let y=0;y<d.length;y++)t.update(p,n,d[y])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==ki&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Va&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fi&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let A=e.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:S,maxSamples:T}}function h1(i){let e=this,t=null,n=0,r=!1,s=!1,a=new en,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let x=s?0:n,_=x*4,b=m.clippingState||null;l.value=b,b=h(p,d,_,f);for(let S=0;S!==_;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=f;_!==y;++_,b+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function u1(i){let e=new WeakMap;function t(a,o){return o===Bh?a.mapping=Ts:o===zh&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bh||o===zh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var In=class extends _l{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,Ap=[.125,.215,.35,.446,.526,.582],Nr=20,vh=new In,Rp=new Ve,bh=null,Mh=0,Sh=0,Th=!1,Dr=(1+Math.sqrt(5))/2,ms=1/Dr,Cp=[new I(-Dr,ms,0),new I(Dr,ms,0),new I(-ms,0,Dr),new I(ms,0,Dr),new I(0,Dr,-ms),new I(0,Dr,ms),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Mh,Sh),this._renderer.xr.enabled=Th,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===ws?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),Th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:Va,format:ki,colorSpace:Bt,depthBuffer:!1},r=Pp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=d1(s)),this._blurMaterial=f1(s,e,t)}return r}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,r){let o=new wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rp),h.toneMapping=er,h.autoClear=!1;let f=new Vi({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),p=new Tt(new Is,f),y=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,y=!0):(f.color.copy(Rp),y=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):x===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let _=this._cubeSize;$o(r,x*_,m>2?_:0,_,_),h.setRenderTarget(r),y&&h.render(p,o),h.render(e,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ts||e.mapping===ws;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ip());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;$o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Cp[(r-s-1)%Cp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Nr-1),y=s/p,g=isFinite(s)?1+Math.floor(h*y):Nr;g>Nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Nr}`);let m=[],x=0;for(let A=0;A<Nr;++A){let C=A/y,O=Math.exp(-C*C/2);m.push(O),A===0?x+=O:A<g&&(x+=2*O)}for(let A=0;A<m.length;A++)m[A]=m[A]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let b=this._sizeLods[r],S=3*b*(r>_-xs?r-_+xs:0),T=4*(this._cubeSize-b);$o(t,S,T,3*b,2*b),l.setRenderTarget(t),l.render(u,vh)}};function d1(i){let e=[],t=[],n=[],r=i,s=i-xs+1+Ap.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-xs?l=Ap[a-i+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,x=new Float32Array(y*p*f),_=new Float32Array(g*p*f),b=new Float32Array(m*p*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,C=T>2?0:-1,O=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];x.set(O,y*p*T),_.set(d,g*p*T);let v=[T,T,T,T,T,T];b.set(v,m*p*T)}let S=new Rt;S.setAttribute("position",new tt(x,y)),S.setAttribute("uv",new tt(_,g)),S.setAttribute("faceIndex",new tt(b,m)),e.push(S),r>xs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pp(i,e,t){let n=new Bi(i,e,t);return n.texture.mapping=Ol,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function f1(i,e,t){let n=new Float32Array(Nr),r=new I(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:id(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ip(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Lp(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function p1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bh||l===zh,h=l===Ts||l===ws;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new bl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new bl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function m1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&hl("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function g1(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let y=d.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)e.remove(y[g])}d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let y=f[p];for(let g=0,m=y.length;g<m;g++)e.update(y[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let _=0,b=x.length;_<b;_+=3){let S=x[_+0],T=x[_+1],A=x[_+2];d.push(S,T,T,A,A,S)}}else if(p!==void 0){let x=p.array;y=p.version;for(let _=0,b=x.length/3-1;_<b;_+=3){let S=_+0,T=_+1,A=_+2;d.push(S,T,T,A,A,S)}}else return;let g=new(Cm(d)?xl:yl)(d,1);g.version=y;let m=s.get(u);m&&e.remove(m),s.set(u,g)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function y1(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,s,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,y){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,y,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x];for(let x=0;x<y.length;x++)t.update(m,n,y[x])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function _1(i,e,t){let n=new WeakMap,r=new rt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let O=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),y===!0&&(_=3);let b=o.attributes.position.count*_,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*S*4*u),A=new gl(T,b,S,u);A.type=Fi,A.needsUpdate=!0;let C=_*4;for(let v=0;v<u;v++){let w=g[v],B=m[v],D=x[v],U=b*S*4*v;for(let N=0;N<w.count;N++){let L=N*C;f===!0&&(r.fromBufferAttribute(w,N),T[U+L+0]=r.x,T[U+L+1]=r.y,T[U+L+2]=r.z,T[U+L+3]=0),p===!0&&(r.fromBufferAttribute(B,N),T[U+L+4]=r.x,T[U+L+5]=r.y,T[U+L+6]=r.z,T[U+L+7]=0),y===!0&&(r.fromBufferAttribute(D,N),T[U+L+8]=r.x,T[U+L+9]=r.y,T[U+L+10]=r.z,T[U+L+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:A,size:new He(b,S)},n.set(o,d),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function v1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Ml=class extends Nt{constructor(e,t,n,r,s,a,o,l,c,h=vs){if(h!==vs&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Fr),n===void 0&&h===As&&(n=Es),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dm=new Nt,Dp=new Ml(1,1),Um=new gl,Nm=new gu,Om=new vl,Up=[],Np=[],Op=new Float32Array(16),Fp=new Float32Array(9),kp=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Up[r];if(s===void 0&&(s=new Float32Array(r),Up[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function w1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;kp.set(n),i.uniformMatrix2fv(this.addr,!1,kp),Ht(t,n)}}function E1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Fp.set(n),i.uniformMatrix3fv(this.addr,!1,Fp),Ht(t,n)}}function A1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),Ht(t,n)}}function R1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function O1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Dp.compareFunction=Rm,s=Dp):s=Dm,t.setTexture2D(e||s,r)}function F1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Nm,r)}function k1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Om,r)}function B1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Um,r)}function z1(i){switch(i){case 5126:return b1;case 35664:return M1;case 35665:return S1;case 35666:return T1;case 35674:return w1;case 35675:return E1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return C1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return U1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return B1}}function V1(i,e){i.uniform1fv(this.addr,e)}function H1(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function G1(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function W1(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function X1(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q1(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y1(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function j1(i,e){i.uniform1iv(this.addr,e)}function Z1(i,e){i.uniform2iv(this.addr,e)}function $1(i,e){i.uniform3iv(this.addr,e)}function K1(i,e){i.uniform4iv(this.addr,e)}function J1(i,e){i.uniform1uiv(this.addr,e)}function Q1(i,e){i.uniform2uiv(this.addr,e)}function eb(i,e){i.uniform3uiv(this.addr,e)}function tb(i,e){i.uniform4uiv(this.addr,e)}function ib(i,e,t){let n=this.cache,r=e.length,s=Hl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Dm,s[a])}function nb(i,e,t){let n=this.cache,r=e.length,s=Hl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Nm,s[a])}function rb(i,e,t){let n=this.cache,r=e.length,s=Hl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Om,s[a])}function sb(i,e,t){let n=this.cache,r=e.length,s=Hl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Um,s[a])}function ab(i){switch(i){case 5126:return V1;case 35664:return H1;case 35665:return G1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return j1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return ib;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return sb}}var _u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=z1(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ab(t.type)}},bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Bp(i,e){i.seq.push(e),i.map[e.id]=e}function ob(i,e,t){let n=i.name,r=n.length;for(wh.lastIndex=0;;){let s=wh.exec(n),a=wh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Bp(t,c===void 0?new _u(o,i,e):new vu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new bu(o),Bp(t,u)),t=u}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ob(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lb=37297,cb=0;function hb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function ub(i){let e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(i),n;switch(e===t?n="":e===pl&&t===fl?n="LinearDisplayP3ToLinearSRGB":e===fl&&t===pl&&(n="LinearSRGBToLinearDisplayP3"),i){case Bt:case Vl:return[n,"LinearTransferOETF"];case pt:case ed:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Vp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+hb(i.getShaderSource(e),a)}else return r}function db(i,e){let t=ub(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function fb(i,e){let t;switch(e){case My:t="Linear";break;case Sy:t="Reinhard";break;case Ty:t="Cineon";break;case Vr:t="ACESFilmic";break;case Ey:t="AgX";break;case Ay:t="Neutral";break;case wy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new I;function pb(){lt.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function gb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wa(i){return i!==""}function Hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(xb,vb)}var _b=new Map;function vb(i,e){let t=et[e];if(t===void 0){let n=_b.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mu(t)}var bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(i){return i.replace(bb,Mb)}function Mb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Sb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ry?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function Tb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case ws:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ws&&(e="ENVMAP_MODE_REFRACTION"),e}function Eb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qu:e="ENVMAP_BLENDING_MULTIPLY";break;case vy:e="ENVMAP_BLENDING_MIX";break;case by:e="ENVMAP_BLENDING_ADD";break}return e}function Ab(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Rb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sb(t),c=Tb(t),h=wb(t),u=Eb(t),d=Ab(t),f=mb(t),p=gb(s),y=r.createProgram(),g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(g=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?et.tonemapping_pars_fragment:"",t.toneMapping!==er?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,db("linearToOutputTexel",t.outputColorSpace),pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),a=Mu(a),a=Hp(a,t),a=Gp(a,t),o=Mu(o),o=Hp(o,t),o=Gp(o,t),a=Wp(a),o=Wp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=x+g+a,b=x+m+o,S=zp(r,r.VERTEX_SHADER,_),T=zp(r,r.FRAGMENT_SHADER,b);r.attachShader(y,S),r.attachShader(y,T),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(w){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(y).trim(),D=r.getShaderInfoLog(S).trim(),U=r.getShaderInfoLog(T).trim(),N=!0,L=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,S,T);else{let Y=Vp(r,S,"vertex"),V=Vp(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+Y+`
`+V)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||U==="")&&(L=!1);L&&(w.diagnostics={runnable:N,programLog:B,vertexShader:{log:D,prefix:g},fragmentShader:{log:U,prefix:m}})}r.deleteShader(S),r.deleteShader(T),C=new Ms(r,y),O=yb(r,y)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let O;this.getAttributes=function(){return O===void 0&&A(this),O};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(y,lb)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cb++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=T,this}var Cb=0,Su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=Cb++,this.code=e,this.usedTimes=0}};function Pb(i,e,t,n,r,s,a){let o=new Da,l=new Su,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,f=r.vertexTextures,p=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,B,D,U){let N=D.fog,L=U.geometry,Y=v.isMeshStandardMaterial?D.environment:null,V=(v.isMeshStandardMaterial?t:e).get(v.envMap||Y),Z=V&&V.mapping===Ol?V.image.height:null,$=y[v.type];v.precision!==null&&(p=r.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ae=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=ae!==void 0?ae.length:0,pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let k,X,te,ne;if($){let ii=hn[$];k=ii.vertexShader,X=ii.fragmentShader}else k=v.vertexShader,X=v.fragmentShader,l.update(v),te=l.getVertexShaderID(v),ne=l.getFragmentShaderID(v);let ge=i.getRenderTarget(),ve=U.isInstancedMesh===!0,q=U.isBatchedMesh===!0,de=!!v.map,ie=!!v.matcap,P=!!V,qe=!!v.aoMap,ye=!!v.lightMap,ue=!!v.bumpMap,ce=!!v.normalMap,Oe=!!v.displacementMap,Te=!!v.emissiveMap,E=!!v.metalnessMap,M=!!v.roughnessMap,F=v.anisotropy>0,G=v.clearcoat>0,K=v.dispersion>0,j=v.iridescence>0,xe=v.sheen>0,oe=v.transmission>0,be=F&&!!v.anisotropyMap,Je=G&&!!v.clearcoatMap,fe=G&&!!v.clearcoatNormalMap,we=G&&!!v.clearcoatRoughnessMap,he=j&&!!v.iridescenceMap,De=j&&!!v.iridescenceThicknessMap,Me=xe&&!!v.sheenColorMap,Be=xe&&!!v.sheenRoughnessMap,Fe=!!v.specularMap,at=!!v.specularColorMap,z=!!v.specularIntensityMap,Re=oe&&!!v.transmissionMap,ee=oe&&!!v.thicknessMap,le=!!v.gradientMap,Pe=!!v.alphaMap,Ue=v.alphaTest>0,nt=!!v.alphaHash,mt=!!v.extensions,$t=er;v.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&($t=i.toneMapping);let ot={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:k,fragmentShader:X,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:q,batchingColor:q&&U._colorsTexture!==null,instancing:ve,instancingColor:ve&&U.instanceColor!==null,instancingMorph:ve&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:Bt,alphaToCoverage:!!v.alphaToCoverage,map:de,matcap:ie,envMap:P,envMapMode:P&&V.mapping,envMapCubeUVHeight:Z,aoMap:qe,lightMap:ye,bumpMap:ue,normalMap:ce,displacementMap:f&&Oe,emissiveMap:Te,normalMapObjectSpace:ce&&v.normalMapType===Ly,normalMapTangentSpace:ce&&v.normalMapType===Qu,metalnessMap:E,roughnessMap:M,anisotropy:F,anisotropyMap:be,clearcoat:G,clearcoatMap:Je,clearcoatNormalMap:fe,clearcoatRoughnessMap:we,dispersion:K,iridescence:j,iridescenceMap:he,iridescenceThicknessMap:De,sheen:xe,sheenColorMap:Me,sheenRoughnessMap:Be,specularMap:Fe,specularColorMap:at,specularIntensityMap:z,transmission:oe,transmissionMap:Re,thicknessMap:ee,gradientMap:le,opaque:v.transparent===!1&&v.blending===_s&&v.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ue,alphaHash:nt,combine:v.combine,mapUv:de&&g(v.map.channel),aoMapUv:qe&&g(v.aoMap.channel),lightMapUv:ye&&g(v.lightMap.channel),bumpMapUv:ue&&g(v.bumpMap.channel),normalMapUv:ce&&g(v.normalMap.channel),displacementMapUv:Oe&&g(v.displacementMap.channel),emissiveMapUv:Te&&g(v.emissiveMap.channel),metalnessMapUv:E&&g(v.metalnessMap.channel),roughnessMapUv:M&&g(v.roughnessMap.channel),anisotropyMapUv:be&&g(v.anisotropyMap.channel),clearcoatMapUv:Je&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:fe&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:De&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Be&&g(v.sheenRoughnessMap.channel),specularMapUv:Fe&&g(v.specularMap.channel),specularColorMapUv:at&&g(v.specularColorMap.channel),specularIntensityMapUv:z&&g(v.specularIntensityMap.channel),transmissionMapUv:Re&&g(v.transmissionMap.channel),thicknessMapUv:ee&&g(v.thicknessMap.channel),alphaMapUv:Pe&&g(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ce||F),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(de||Pe),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:U.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:de&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Oi,flipSided:v.side===ai,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:mt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&v.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)w.push(B),w.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(_(w,v),b(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function b(v,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),v.push(o.mask)}function S(v){let w=y[v.type],B;if(w){let D=hn[w];B=vx.clone(D.uniforms)}else B=v.uniforms;return B}function T(v,w){let B;for(let D=0,U=h.length;D<U;D++){let N=h[D];if(N.cacheKey===w){B=N,++B.usedTimes;break}}return B===void 0&&(B=new Rb(i,w,v,s),h.push(B)),B}function A(v){if(--v.usedTimes===0){let w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),v.destroy()}}function C(v){l.remove(v)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:O}}function Ib(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Lb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,f,p,y,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),e++,m}function o(u,d,f,p,y,g){let m=a(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?r.push(m):t.push(m)}function l(u,d,f,p,y,g){let m=a(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?r.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Lb),n.length>1&&n.sort(d||qp),r.length>1&&r.sort(d||qp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Db(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Yp,i.set(n,[a])):r>=s.length?(a=new Yp,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ub(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ve};break;case"SpotLight":t={position:new I,direction:new I,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function Nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ob=0;function Fb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kb(i){let e=new Ub,t=Nb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let r=new I,s=new Ie,a=new Ie;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,y=0,g=0,m=0,x=0,_=0,b=0,S=0,T=0,A=0;c.sort(Fb);for(let O=0,v=c.length;O<v;O++){let w=c[O],B=w.color,D=w.intensity,U=w.distance,N=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=B.r*D,u+=B.g*D,d+=B.b*D;else if(w.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(w.sh.coefficients[L],D);A++}else if(w.isDirectionalLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y=w.shadow,V=t.get(w);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=w.shadow.matrix,x++}n.directional[f]=L,f++}else if(w.isSpotLight){let L=e.get(w);L.position.setFromMatrixPosition(w.matrixWorld),L.color.copy(B).multiplyScalar(D),L.distance=U,L.coneCos=Math.cos(w.angle),L.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),L.decay=w.decay,n.spot[y]=L;let Y=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,Y.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[y]=Y.matrix,w.castShadow){let V=t.get(w);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=N,b++}y++}else if(w.isRectAreaLight){let L=e.get(w);L.color.copy(B).multiplyScalar(D),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=L,g++}else if(w.isPointLight){let L=e.get(w);if(L.color.copy(w.color).multiplyScalar(w.intensity),L.distance=w.distance,L.decay=w.decay,w.castShadow){let Y=w.shadow,V=t.get(w);V.shadowIntensity=Y.intensity,V.shadowBias=Y.bias,V.shadowNormalBias=Y.normalBias,V.shadowRadius=Y.radius,V.shadowMapSize=Y.mapSize,V.shadowCameraNear=Y.camera.near,V.shadowCameraFar=Y.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=w.shadow.matrix,_++}n.point[p]=L,p++}else if(w.isHemisphereLight){let L=e.get(w);L.skyColor.copy(w.color).multiplyScalar(D),L.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[m]=L,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==x||C.numPointShadows!==_||C.numSpotShadows!==b||C.numSpotMaps!==S||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=b+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,C.directionalLength=f,C.pointLength=p,C.spotLength=y,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=x,C.numPointShadows=_,C.numSpotShadows=b,C.numSpotMaps=S,C.numLightProbes=A,n.version=Ob++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let _=c[m];if(_.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:o,setupView:l,state:n}}function jp(i){let e=new kb(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Bb(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new jp(i),e.set(r,[o])):s>=a.length?(o=new jp(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var wu=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Py,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eu=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vb=`uniform sampler2D shadow_pass;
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
}`;function Hb(i,e,t){let n=new tr,r=new He,s=new He,a=new rt,o=new wu({depthPacking:Iy}),l=new Eu,c={},h=t.maxTextureSize,u={[dn]:ai,[ai]:dn,[Oi]:Oi},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:zb,fragmentShader:Vb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gm;let m=this.type;this.render=function(T,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let O=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=m!==An&&this.type===An,U=m===An&&this.type!==An;for(let N=0,L=T.length;N<L;N++){let Y=T[N],V=Y.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let Z=V.getFrameExtents();if(r.multiply(Z),s.copy(V.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,V.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,V.mapSize.y=s.y)),V.map===null||D===!0||U===!0){let ae=this.type!==An?{minFilter:Qt,magFilter:Qt}:{};V.map!==null&&V.map.dispose(),V.map=new Bi(r.x,r.y,ae),V.map.texture.name=Y.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let $=V.getViewportCount();for(let ae=0;ae<$;ae++){let re=V.getViewport(ae);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),B.viewport(a),V.updateMatrices(Y,ae),n=V.getFrustum(),b(A,C,V.camera,Y,this.type)}V.isPointLightShadow!==!0&&this.type===An&&x(V,C),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(O,v,w)};function x(T,A){let C=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(r.x,r.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,C,d,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,C,f,y,null)}function _(T,A,C,O){let v=null,w=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)v=w;else if(v=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let B=v.uuid,D=A.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let N=U[D];N===void 0&&(N=v.clone(),U[D]=N,A.addEventListener("dispose",S)),v=N}if(v.visible=A.visible,v.wireframe=A.wireframe,O===An?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=C}return v}function b(T,A,C,O,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===An)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let D=e.update(T),U=T.material;if(Array.isArray(U)){let N=D.groups;for(let L=0,Y=N.length;L<Y;L++){let V=N[L],Z=U[V.materialIndex];if(Z&&Z.visible){let $=_(T,Z,O,v);T.onBeforeShadow(i,T,A,C,D,$,V),i.renderBufferDirect(C,null,D,$,T,V),T.onAfterShadow(i,T,A,C,D,$,V)}}}else if(U.visible){let N=_(T,U,O,v);T.onBeforeShadow(i,T,A,C,D,N,null),i.renderBufferDirect(C,null,D,N,T,null),T.onAfterShadow(i,T,A,C,D,N,null)}}let B=T.children;for(let D=0,U=B.length;D<U;D++)b(B[D],A,C,O,v)}function S(T){T.target.removeEventListener("dispose",S);for(let C in c){let O=c[C],v=T.target.uuid;v in O&&(O[v].dispose(),delete O[v])}}}var Gb={[Dh]:Uh,[Nh]:ul,[Oh]:kh,[Ss]:Fh,[Uh]:Dh,[ul]:Nh,[kh]:Oh,[Fh]:Ss};function Wb(i){function e(){let z=!1,Re=new rt,ee=null,le=new rt(0,0,0,0);return{setMask:function(Pe){ee!==Pe&&!z&&(i.colorMask(Pe,Pe,Pe,Pe),ee=Pe)},setLocked:function(Pe){z=Pe},setClear:function(Pe,Ue,nt,mt,$t){$t===!0&&(Pe*=mt,Ue*=mt,nt*=mt),Re.set(Pe,Ue,nt,mt),le.equals(Re)===!1&&(i.clearColor(Pe,Ue,nt,mt),le.copy(Re))},reset:function(){z=!1,ee=null,le.set(-1,0,0,0)}}}function t(){let z=!1,Re=!1,ee=null,le=null,Pe=null;return{setReversed:function(Ue){Re=Ue},setTest:function(Ue){Ue?te(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Ue){ee!==Ue&&!z&&(i.depthMask(Ue),ee=Ue)},setFunc:function(Ue){if(Re&&(Ue=Gb[Ue]),le!==Ue){switch(Ue){case Dh:i.depthFunc(i.NEVER);break;case Uh:i.depthFunc(i.ALWAYS);break;case Nh:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Oh:i.depthFunc(i.EQUAL);break;case Fh:i.depthFunc(i.GEQUAL);break;case ul:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Ue}},setLocked:function(Ue){z=Ue},setClear:function(Ue){Pe!==Ue&&(i.clearDepth(Ue),Pe=Ue)},reset:function(){z=!1,ee=null,le=null,Pe=null}}}function n(){let z=!1,Re=null,ee=null,le=null,Pe=null,Ue=null,nt=null,mt=null,$t=null;return{setTest:function(ot){z||(ot?te(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(ot){Re!==ot&&!z&&(i.stencilMask(ot),Re=ot)},setFunc:function(ot,ii,Zi){(ee!==ot||le!==ii||Pe!==Zi)&&(i.stencilFunc(ot,ii,Zi),ee=ot,le=ii,Pe=Zi)},setOp:function(ot,ii,Zi){(Ue!==ot||nt!==ii||mt!==Zi)&&(i.stencilOp(ot,ii,Zi),Ue=ot,nt=ii,mt=Zi)},setLocked:function(ot){z=ot},setClear:function(ot){$t!==ot&&(i.clearStencil(ot),$t=ot)},reset:function(){z=!1,Re=null,ee=null,le=null,Pe=null,Ue=null,nt=null,mt=null,$t=null}}}let r=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],f=null,p=!1,y=null,g=null,m=null,x=null,_=null,b=null,S=null,T=new Ve(0,0,0),A=0,C=!1,O=null,v=null,w=null,B=null,D=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,L=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(Y)[1]),N=L>=1):Y.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),N=L>=2);let V=null,Z={},$=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),re=new rt().fromArray($),pe=new rt().fromArray(ae);function k(z,Re,ee,le){let Pe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(z,Ue),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<ee;nt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Re+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ue}let X={};X[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),te(i.DEPTH_TEST),s.setFunc(Ss),ye(!1),ue(Qf),te(i.CULL_FACE),P(Qn);function te(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function ne(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function ge(z,Re){return h[z]!==Re?(i.bindFramebuffer(z,Re),h[z]=Re,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function ve(z,Re){let ee=d,le=!1;if(z){ee=u.get(Re),ee===void 0&&(ee=[],u.set(Re,ee));let Pe=z.textures;if(ee.length!==Pe.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,nt=Pe.length;Ue<nt;Ue++)ee[Ue]=i.COLOR_ATTACHMENT0+Ue;ee.length=Pe.length,le=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,le=!0);le&&i.drawBuffers(ee)}function q(z){return f!==z?(i.useProgram(z),f=z,!0):!1}let de={[Ur]:i.FUNC_ADD,[sy]:i.FUNC_SUBTRACT,[ay]:i.FUNC_REVERSE_SUBTRACT};de[oy]=i.MIN,de[ly]=i.MAX;let ie={[Wu]:i.ZERO,[Xu]:i.ONE,[cy]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[my]:i.SRC_ALPHA_SATURATE,[fy]:i.DST_COLOR,[uy]:i.DST_ALPHA,[hy]:i.ONE_MINUS_SRC_COLOR,[Lh]:i.ONE_MINUS_SRC_ALPHA,[py]:i.ONE_MINUS_DST_COLOR,[dy]:i.ONE_MINUS_DST_ALPHA,[gy]:i.CONSTANT_COLOR,[yy]:i.ONE_MINUS_CONSTANT_COLOR,[xy]:i.CONSTANT_ALPHA,[_y]:i.ONE_MINUS_CONSTANT_ALPHA};function P(z,Re,ee,le,Pe,Ue,nt,mt,$t,ot){if(z===Qn){p===!0&&(ne(i.BLEND),p=!1);return}if(p===!1&&(te(i.BLEND),p=!0),z!==Gu){if(z!==y||ot!==C){if((g!==Ur||_!==Ur)&&(i.blendEquation(i.FUNC_ADD),g=Ur,_=Ur),ot)switch(z){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ep:i.blendFunc(i.ONE,i.ONE);break;case tp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ip:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ep:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ip:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}m=null,x=null,b=null,S=null,T.set(0,0,0),A=0,y=z,C=ot}return}Pe=Pe||Re,Ue=Ue||ee,nt=nt||le,(Re!==g||Pe!==_)&&(i.blendEquationSeparate(de[Re],de[Pe]),g=Re,_=Pe),(ee!==m||le!==x||Ue!==b||nt!==S)&&(i.blendFuncSeparate(ie[ee],ie[le],ie[Ue],ie[nt]),m=ee,x=le,b=Ue,S=nt),(mt.equals(T)===!1||$t!==A)&&(i.blendColor(mt.r,mt.g,mt.b,$t),T.copy(mt),A=$t),y=z,C=!1}function qe(z,Re){z.side===Oi?ne(i.CULL_FACE):te(i.CULL_FACE);let ee=z.side===ai;Re&&(ee=!ee),ye(ee),z.blending===_s&&z.transparent===!1?P(Qn):P(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),r.setMask(z.colorWrite);let le=z.stencilWrite;a.setTest(le),le&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(z){O!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),O=z)}function ue(z){z!==iy?(te(i.CULL_FACE),z!==v&&(z===Qf?i.cullFace(i.BACK):z===ny?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),v=z}function ce(z){z!==w&&(N&&i.lineWidth(z),w=z)}function Oe(z,Re,ee){z?(te(i.POLYGON_OFFSET_FILL),(B!==Re||D!==ee)&&(i.polygonOffset(Re,ee),B=Re,D=ee)):ne(i.POLYGON_OFFSET_FILL)}function Te(z){z?te(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function E(z){z===void 0&&(z=i.TEXTURE0+U-1),V!==z&&(i.activeTexture(z),V=z)}function M(z,Re,ee){ee===void 0&&(V===null?ee=i.TEXTURE0+U-1:ee=V);let le=Z[ee];le===void 0&&(le={type:void 0,texture:void 0},Z[ee]=le),(le.type!==z||le.texture!==Re)&&(V!==ee&&(i.activeTexture(ee),V=ee),i.bindTexture(z,Re||X[z]),le.type=z,le.texture=Re)}function F(){let z=Z[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function G(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Je(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(z){re.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),re.copy(z))}function Me(z){pe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),pe.copy(z))}function Be(z,Re){let ee=l.get(Re);ee===void 0&&(ee=new WeakMap,l.set(Re,ee));let le=ee.get(z);le===void 0&&(le=i.getUniformBlockIndex(Re,z.name),ee.set(z,le))}function Fe(z,Re){let le=l.get(Re).get(z);o.get(Re)!==le&&(i.uniformBlockBinding(Re,le,z.__bindingPointIndex),o.set(Re,le))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},V=null,Z={},h={},u=new WeakMap,d=[],f=null,p=!1,y=null,g=null,m=null,x=null,_=null,b=null,S=null,T=new Ve(0,0,0),A=0,C=!1,O=null,v=null,w=null,B=null,D=null,re.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:te,disable:ne,bindFramebuffer:ge,drawBuffers:ve,useProgram:q,setBlending:P,setMaterial:qe,setFlipSided:ye,setCullFace:ue,setLineWidth:ce,setPolygonOffset:Oe,setScissorTest:Te,activeTexture:E,bindTexture:M,unbindTexture:F,compressedTexImage2D:G,compressedTexImage3D:K,texImage2D:we,texImage3D:he,updateUBOMapping:Be,uniformBlockBinding:Fe,texStorage2D:Je,texStorage3D:fe,texSubImage2D:j,texSubImage3D:xe,compressedTexSubImage2D:oe,compressedTexSubImage3D:be,scissor:De,viewport:Me,reset:at}}function Xb(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function qb(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function Yb(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function Au(i,e,t,n){let r=jb(n);switch(t){case Mm:return i*e;case Tm:return i*e;case wm:return i*e*2;case Fl:return i*e/r.components*r.byteLength;case Ku:return i*e/r.components*r.byteLength;case kl:return i*e*2/r.components*r.byteLength;case Ju:return i*e*2/r.components*r.byteLength;case Sm:return i*e*3/r.components*r.byteLength;case ki:return i*e*4/r.components*r.byteLength;case Bl:return i*e*4/r.components*r.byteLength;case sl:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ol:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hh:case Wh:return Math.max(i,16)*Math.max(e,8)/4;case Vh:case Gh:return Math.max(i,8)*Math.max(e,8)/2;case Xh:case qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cl:case lu:case cu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Em:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uu:case du:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jb(i){switch(i){case sn:case _m:return{byteLength:1,components:1};case Pa:case vm:case Va:return{byteLength:2,components:1};case Zu:case $u:return{byteLength:2,components:4};case Fr:case ju:case Fi:return{byteLength:4,components:1};case bm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Gl={contain:Xb,cover:qb,fill:Yb,getByteLength:Au};function Zb(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,M){return f?new OffscreenCanvas(E,M):Ia("canvas")}function y(E,M,F){let G=1,K=Te(E);if((K.width>F||K.height>F)&&(G=F/Math.max(K.width,K.height)),G<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let j=Math.floor(G*K.width),xe=Math.floor(G*K.height);u===void 0&&(u=p(j,xe));let oe=M?p(j,xe):u;return oe.width=j,oe.height=xe,oe.getContext("2d").drawImage(E,0,0,j,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+xe+")."),oe}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function g(E){return E.generateMipmaps&&E.minFilter!==Qt&&E.minFilter!==si}function m(E){i.generateMipmap(E)}function x(E,M,F,G,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let j=M;if(M===i.RED&&(F===i.FLOAT&&(j=i.R32F),F===i.HALF_FLOAT&&(j=i.R16F),F===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.R8UI),F===i.UNSIGNED_SHORT&&(j=i.R16UI),F===i.UNSIGNED_INT&&(j=i.R32UI),F===i.BYTE&&(j=i.R8I),F===i.SHORT&&(j=i.R16I),F===i.INT&&(j=i.R32I)),M===i.RG&&(F===i.FLOAT&&(j=i.RG32F),F===i.HALF_FLOAT&&(j=i.RG16F),F===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RG8UI),F===i.UNSIGNED_SHORT&&(j=i.RG16UI),F===i.UNSIGNED_INT&&(j=i.RG32UI),F===i.BYTE&&(j=i.RG8I),F===i.SHORT&&(j=i.RG16I),F===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGB8UI),F===i.UNSIGNED_SHORT&&(j=i.RGB16UI),F===i.UNSIGNED_INT&&(j=i.RGB32UI),F===i.BYTE&&(j=i.RGB8I),F===i.SHORT&&(j=i.RGB16I),F===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),F===i.UNSIGNED_INT&&(j=i.RGBA32UI),F===i.BYTE&&(j=i.RGBA8I),F===i.SHORT&&(j=i.RGBA16I),F===i.INT&&(j=i.RGBA32I)),M===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),M===i.RGBA){let xe=K?dl:lt.getTransfer(G);F===i.FLOAT&&(j=i.RGBA32F),F===i.HALF_FLOAT&&(j=i.RGBA16F),F===i.UNSIGNED_BYTE&&(j=xe===St?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(E,M){let F;return E?M===null||M===Fr||M===Es?F=i.DEPTH24_STENCIL8:M===Fi?F=i.DEPTH32F_STENCIL8:M===Pa&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Fr||M===Es?F=i.DEPTH_COMPONENT24:M===Fi?F=i.DEPTH_COMPONENT32F:M===Pa&&(F=i.DEPTH_COMPONENT16),F}function b(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qt&&E.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function S(E){let M=E.target;M.removeEventListener("dispose",S),A(M),M.isVideoTexture&&h.delete(M)}function T(E){let M=E.target;M.removeEventListener("dispose",T),O(M)}function A(E){let M=n.get(E);if(M.__webglInit===void 0)return;let F=E.source,G=d.get(F);if(G){let K=G[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&C(E),Object.keys(G).length===0&&d.delete(F)}n.remove(E)}function C(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let F=E.source,G=d.get(F);delete G[M.__cacheKey],a.memory.textures--}function O(E){let M=n.get(E);if(E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let K=0;K<M.__webglFramebuffer[G].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[G][K]);else i.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)i.deleteFramebuffer(M.__webglFramebuffer[G]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let F=E.textures;for(let G=0,K=F.length;G<K;G++){let j=n.get(F[G]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(F[G])}n.remove(E)}let v=0;function w(){v=0}function B(){let E=v;return E>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+r.maxTextures),v+=1,E}function D(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function U(E,M){let F=n.get(E);if(E.isVideoTexture&&ce(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let G=E.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(F,E,M);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function N(E,M){let F=n.get(E);if(E.version>0&&F.__version!==E.version){pe(F,E,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function L(E,M){let F=n.get(E);if(E.version>0&&F.__version!==E.version){pe(F,E,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function Y(E,M){let F=n.get(E);if(E.version>0&&F.__version!==E.version){k(F,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}let V={[Pn]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},Z={[Qt]:i.NEAREST,[Yu]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},$={[Dy]:i.NEVER,[By]:i.ALWAYS,[Uy]:i.LESS,[Rm]:i.LEQUAL,[Ny]:i.EQUAL,[ky]:i.GEQUAL,[Oy]:i.GREATER,[Fy]:i.NOTEQUAL};function ae(E,M){if(M.type===Fi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===si||M.magFilter===Ea||M.magFilter===ys||M.magFilter===un||M.minFilter===si||M.minFilter===Ea||M.minFilter===ys||M.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,V[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,V[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,V[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,$[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==ys&&M.minFilter!==un||M.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function re(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",S));let G=M.source,K=d.get(G);K===void 0&&(K={},d.set(G,K));let j=D(M);if(j!==E.__cacheKey){K[j]===void 0&&(K[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[j].usedTimes++;let xe=K[E.__cacheKey];xe!==void 0&&(K[E.__cacheKey].usedTimes--,xe.usedTimes===0&&C(M)),E.__cacheKey=j,E.__webglTexture=K[j].texture}return F}function pe(E,M,F){let G=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=i.TEXTURE_3D);let K=re(E,M),j=M.source;t.bindTexture(G,E.__webglTexture,i.TEXTURE0+F);let xe=n.get(j);if(j.version!==xe.__version||K===!0){t.activeTexture(i.TEXTURE0+F);let oe=lt.getPrimaries(lt.workingColorSpace),be=M.colorSpace===Kn?null:lt.getPrimaries(M.colorSpace),Je=M.colorSpace===Kn||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let fe=y(M.image,!1,r.maxTextureSize);fe=Oe(M,fe);let we=s.convert(M.format,M.colorSpace),he=s.convert(M.type),De=x(M.internalFormat,we,he,M.colorSpace,M.isVideoTexture);ae(G,M);let Me,Be=M.mipmaps,Fe=M.isVideoTexture!==!0,at=xe.__version===void 0||K===!0,z=j.dataReady,Re=b(M,fe);if(M.isDepthTexture)De=_(M.format===As,M.type),at&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,De,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,De,fe.width,fe.height,0,we,he,null));else if(M.isDataTexture)if(Be.length>0){Fe&&at&&t.texStorage2D(i.TEXTURE_2D,Re,De,Be[0].width,Be[0].height);for(let ee=0,le=Be.length;ee<le;ee++)Me=Be[ee],Fe?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Me.width,Me.height,we,he,Me.data):t.texImage2D(i.TEXTURE_2D,ee,De,Me.width,Me.height,0,we,he,Me.data);M.generateMipmaps=!1}else Fe?(at&&t.texStorage2D(i.TEXTURE_2D,Re,De,fe.width,fe.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,we,he,fe.data)):t.texImage2D(i.TEXTURE_2D,0,De,fe.width,fe.height,0,we,he,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,De,Be[0].width,Be[0].height,fe.depth);for(let ee=0,le=Be.length;ee<le;ee++)if(Me=Be[ee],M.format!==ki)if(we!==null)if(Fe){if(z)if(M.layerUpdates.size>0){let Pe=Au(Me.width,Me.height,M.format,M.type);for(let Ue of M.layerUpdates){let nt=Me.data.subarray(Ue*Pe/Me.data.BYTES_PER_ELEMENT,(Ue+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ue,Me.width,Me.height,1,we,nt,0,0)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Me.width,Me.height,fe.depth,we,Me.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,De,Me.width,Me.height,fe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Me.width,Me.height,fe.depth,we,he,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,De,Me.width,Me.height,fe.depth,0,we,he,Me.data)}else{Fe&&at&&t.texStorage2D(i.TEXTURE_2D,Re,De,Be[0].width,Be[0].height);for(let ee=0,le=Be.length;ee<le;ee++)Me=Be[ee],M.format!==ki?we!==null?Fe?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,De,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Me.width,Me.height,we,he,Me.data):t.texImage2D(i.TEXTURE_2D,ee,De,Me.width,Me.height,0,we,he,Me.data)}else if(M.isDataArrayTexture)if(Fe){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,De,fe.width,fe.height,fe.depth),z)if(M.layerUpdates.size>0){let ee=Au(fe.width,fe.height,M.format,M.type);for(let le of M.layerUpdates){let Pe=fe.data.subarray(le*ee/fe.data.BYTES_PER_ELEMENT,(le+1)*ee/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,fe.width,fe.height,1,we,he,Pe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,we,he,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,fe.width,fe.height,fe.depth,0,we,he,fe.data);else if(M.isData3DTexture)Fe?(at&&t.texStorage3D(i.TEXTURE_3D,Re,De,fe.width,fe.height,fe.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,we,he,fe.data)):t.texImage3D(i.TEXTURE_3D,0,De,fe.width,fe.height,fe.depth,0,we,he,fe.data);else if(M.isFramebufferTexture){if(at)if(Fe)t.texStorage2D(i.TEXTURE_2D,Re,De,fe.width,fe.height);else{let ee=fe.width,le=fe.height;for(let Pe=0;Pe<Re;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,De,ee,le,0,we,he,null),ee>>=1,le>>=1}}else if(Be.length>0){if(Fe&&at){let ee=Te(Be[0]);t.texStorage2D(i.TEXTURE_2D,Re,De,ee.width,ee.height)}for(let ee=0,le=Be.length;ee<le;ee++)Me=Be[ee],Fe?z&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,we,he,Me):t.texImage2D(i.TEXTURE_2D,ee,De,we,he,Me);M.generateMipmaps=!1}else if(Fe){if(at){let ee=Te(fe);t.texStorage2D(i.TEXTURE_2D,Re,De,ee.width,ee.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,he,fe)}else t.texImage2D(i.TEXTURE_2D,0,De,we,he,fe);g(M)&&m(G),xe.__version=j.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function k(E,M,F){if(M.image.length!==6)return;let G=re(E,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let j=n.get(K);if(K.version!==j.__version||G===!0){t.activeTexture(i.TEXTURE0+F);let xe=lt.getPrimaries(lt.workingColorSpace),oe=M.colorSpace===Kn?null:lt.getPrimaries(M.colorSpace),be=M.colorSpace===Kn||xe===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Je=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,we=[];for(let le=0;le<6;le++)!Je&&!fe?we[le]=y(M.image[le],!0,r.maxCubemapSize):we[le]=fe?M.image[le].image:M.image[le],we[le]=Oe(M,we[le]);let he=we[0],De=s.convert(M.format,M.colorSpace),Me=s.convert(M.type),Be=x(M.internalFormat,De,Me,M.colorSpace),Fe=M.isVideoTexture!==!0,at=j.__version===void 0||G===!0,z=K.dataReady,Re=b(M,he);ae(i.TEXTURE_CUBE_MAP,M);let ee;if(Je){Fe&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Be,he.width,he.height);for(let le=0;le<6;le++){ee=we[le].mipmaps;for(let Pe=0;Pe<ee.length;Pe++){let Ue=ee[Pe];M.format!==ki?De!==null?Fe?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe,0,0,Ue.width,Ue.height,De,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe,Be,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe,0,0,Ue.width,Ue.height,De,Me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe,Be,Ue.width,Ue.height,0,De,Me,Ue.data)}}}else{if(ee=M.mipmaps,Fe&&at){ee.length>0&&Re++;let le=Te(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Be,le.width,le.height)}for(let le=0;le<6;le++)if(fe){Fe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,we[le].width,we[le].height,De,Me,we[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Be,we[le].width,we[le].height,0,De,Me,we[le].data);for(let Pe=0;Pe<ee.length;Pe++){let nt=ee[Pe].image[le].image;Fe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe+1,0,0,nt.width,nt.height,De,Me,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe+1,Be,nt.width,nt.height,0,De,Me,nt.data)}}else{Fe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,De,Me,we[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Be,De,Me,we[le]);for(let Pe=0;Pe<ee.length;Pe++){let Ue=ee[Pe];Fe?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe+1,0,0,De,Me,Ue.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Pe+1,Be,De,Me,Ue.image[le])}}}g(M)&&m(i.TEXTURE_CUBE_MAP),j.__version=K.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function X(E,M,F,G,K,j){let xe=s.convert(F.format,F.colorSpace),oe=s.convert(F.type),be=x(F.internalFormat,xe,oe,F.colorSpace);if(!n.get(M).__hasExternalTextures){let fe=Math.max(1,M.width>>j),we=Math.max(1,M.height>>j);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,j,be,fe,we,M.depth,0,xe,oe,null):t.texImage2D(K,j,be,fe,we,0,xe,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,K,n.get(F).__webglTexture,0,ye(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,K,n.get(F).__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(E,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let G=M.depthTexture,K=G&&G.isDepthTexture?G.type:null,j=_(M.stencilBuffer,K),xe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=ye(M);ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,j,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,E)}else{let G=M.textures;for(let K=0;K<G.length;K++){let j=G[K],xe=s.convert(j.format,j.colorSpace),oe=s.convert(j.type),be=x(j.internalFormat,xe,oe,j.colorSpace),Je=ye(M);F&&ue(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Je,be,M.width,M.height):ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Je,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);let G=n.get(M.depthTexture).__webglTexture,K=ye(M);if(M.depthTexture.format===vs)ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,G,0);else if(M.depthTexture.format===As)ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,G,0);else throw new Error("Unknown depthTexture format")}function ge(E){let M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let G=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",K)};G.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=G}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ne(M.__webglFramebuffer,E)}else if(F){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=i.createRenderbuffer(),te(M.__webglDepthbuffer[G],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),te(M.__webglDepthbuffer,E,!1);else{let G=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(E,M,F){let G=n.get(E);M!==void 0&&X(G.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&ge(E)}function q(E){let M=E.texture,F=n.get(E),G=n.get(M);E.addEventListener("dispose",T);let K=E.textures,j=E.isWebGLCubeRenderTarget===!0,xe=K.length>1;if(xe||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=M.version,a.memory.textures++),j){F.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[oe]=[];for(let be=0;be<M.mipmaps.length;be++)F.__webglFramebuffer[oe][be]=i.createFramebuffer()}else F.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let oe=0;oe<M.mipmaps.length;oe++)F.__webglFramebuffer[oe]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xe)for(let oe=0,be=K.length;oe<be;oe++){let Je=n.get(K[oe]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ue(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oe=0;oe<K.length;oe++){let be=K[oe];F.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[oe]);let Je=s.convert(be.format,be.colorSpace),fe=s.convert(be.type),we=x(be.internalFormat,Je,fe,be.colorSpace,E.isXRRenderTarget===!0),he=ye(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,we,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,F.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),te(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),ae(i.TEXTURE_CUBE_MAP,M);for(let oe=0;oe<6;oe++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)X(F.__webglFramebuffer[oe][be],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else X(F.__webglFramebuffer[oe],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);g(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let oe=0,be=K.length;oe<be;oe++){let Je=K[oe],fe=n.get(Je);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),ae(i.TEXTURE_2D,Je),X(F.__webglFramebuffer,E,Je,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),g(Je)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(oe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,G.__webglTexture),ae(oe,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)X(F.__webglFramebuffer[be],E,M,i.COLOR_ATTACHMENT0,oe,be);else X(F.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,oe,0);g(M)&&m(oe),t.unbindTexture()}E.depthBuffer&&ge(E)}function de(E){let M=E.textures;for(let F=0,G=M.length;F<G;F++){let K=M[F];if(g(K)){let j=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,xe=n.get(K).__webglTexture;t.bindTexture(j,xe),m(j),t.unbindTexture()}}}let ie=[],P=[];function qe(E){if(E.samples>0){if(ue(E)===!1){let M=E.textures,F=E.width,G=E.height,K=i.COLOR_BUFFER_BIT,j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(E),oe=M.length>1;if(oe)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let be=0;be<M.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[be]);let Je=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Je,0)}i.blitFramebuffer(0,0,F,G,0,0,F,G,K,i.NEAREST),l===!0&&(ie.length=0,P.length=0,ie.push(i.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ie.push(j),P.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,xe.__webglColorRenderbuffer[be]);let Je=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ye(E){return Math.min(r.maxSamples,E.samples)}function ue(E){let M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ce(E){let M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Oe(E,M){let F=E.colorSpace,G=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Bt&&F!==Kn&&(lt.getTransfer(F)===St?(G!==ki||K!==sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function Te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=w,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=L,this.setTextureCube=Y,this.rebindTextures=ve,this.setupRenderTarget=q,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ue}function $b(i,e){function t(n,r=Kn){let s,a=lt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===Zu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_m)return i.BYTE;if(n===vm)return i.SHORT;if(n===Pa)return i.UNSIGNED_SHORT;if(n===ju)return i.INT;if(n===Fr)return i.UNSIGNED_INT;if(n===Fi)return i.FLOAT;if(n===Va)return i.HALF_FLOAT;if(n===Mm)return i.ALPHA;if(n===Sm)return i.RGB;if(n===ki)return i.RGBA;if(n===Tm)return i.LUMINANCE;if(n===wm)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ku)return i.RED_INTEGER;if(n===kl)return i.RG;if(n===Ju)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===sl||n===al||n===ol||n===ll)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ll)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ll)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vh||n===Hh||n===Gh||n===Wh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xh||n===qh||n===Yh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xh||n===qh)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jh||n===Zh||n===$h||n===Kh||n===Jh||n===Qh||n===eu||n===tu||n===iu||n===nu||n===ru||n===su||n===au||n===ou)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$h)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qh)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===iu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ru)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===su)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===au)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===lu||n===cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===cl)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Em||n===hu||n===uu||n===du)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===cl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ru=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kb={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Nt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new di({vertexShader:Jb,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends yi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=new Cu,g=t.getContextAttributes(),m=null,x=null,_=[],b=[],S=new He,T=null,A=new wt;A.layers.enable(1),A.viewport=new rt;let C=new wt;C.layers.enable(2),C.viewport=new rt;let O=[A,C],v=new Ru;v.layers.enable(1),v.layers.enable(2);let w=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=_[k];return X===void 0&&(X=new Ca,_[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=_[k];return X===void 0&&(X=new Ca,_[k]=X),X.getGripSpace()},this.getHand=function(k){let X=_[k];return X===void 0&&(X=new Ca,_[k]=X),X.getHandSpace()};function D(k){let X=b.indexOf(k.inputSource);if(X===-1)return;let te=_[X];te!==void 0&&(te.update(k.inputSource,k.frame,c||a),te.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",N);for(let k=0;k<_.length;k++){let X=b[k];X!==null&&(b[k]=null,_[k].disconnect(X))}w=null,B=null,y.reset(),e.setRenderTarget(m),f=null,d=null,u=null,r=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",U),r.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0){let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Bi(f.framebufferWidth,f.framebufferHeight,{format:ki,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let X=null,te=null,ne=null;g.depth&&(ne=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?As:vs,te=g.stencil?Es:Fr);let ge={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(ge),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Bi(d.textureWidth,d.textureHeight,{format:ki,type:sn,depthTexture:new Ml(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function N(k){for(let X=0;X<k.removed.length;X++){let te=k.removed[X],ne=b.indexOf(te);ne>=0&&(b[ne]=null,_[ne].disconnect(te))}for(let X=0;X<k.added.length;X++){let te=k.added[X],ne=b.indexOf(te);if(ne===-1){for(let ve=0;ve<_.length;ve++)if(ve>=b.length){b.push(te),ne=ve;break}else if(b[ve]===null){b[ve]=te,ne=ve;break}if(ne===-1)break}let ge=_[ne];ge&&ge.connect(te)}}let L=new I,Y=new I;function V(k,X,te){L.setFromMatrixPosition(X.matrixWorld),Y.setFromMatrixPosition(te.matrixWorld);let ne=L.distanceTo(Y),ge=X.projectionMatrix.elements,ve=te.projectionMatrix.elements,q=ge[14]/(ge[10]-1),de=ge[14]/(ge[10]+1),ie=(ge[9]+1)/ge[5],P=(ge[9]-1)/ge[5],qe=(ge[8]-1)/ge[0],ye=(ve[8]+1)/ve[0],ue=q*qe,ce=q*ye,Oe=ne/(-qe+ye),Te=Oe*-qe;if(X.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Te),k.translateZ(Oe),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ge[10]===-1)k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let E=q+Oe,M=de+Oe,F=ue-Te,G=ce+(ne-Te),K=ie*de/M*E,j=P*de/M*E;k.projectionMatrix.makePerspective(F,G,K,j,E,M),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let X=k.near,te=k.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(te=y.depthFar)),v.near=C.near=A.near=X,v.far=C.far=A.far=te,(w!==v.near||B!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,B=v.far);let ne=k.parent,ge=v.cameras;Z(v,ne);for(let ve=0;ve<ge.length;ve++)Z(ge[ve],ne);ge.length===2?V(v,A,C):v.projectionMatrix.copy(A.projectionMatrix),$(k,v,ne)};function $(k,X,te){te===null?k.matrix.copy(X.matrixWorld):(k.matrix.copy(te.matrixWorld),k.matrix.invert(),k.matrix.multiply(X.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ps*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let ae=null;function re(k,X){if(h=X.getViewerPose(c||a),p=X,h!==null){let te=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ne=!1;te.length!==v.cameras.length&&(v.cameras.length=0,ne=!0);for(let ve=0;ve<te.length;ve++){let q=te[ve],de=null;if(f!==null)de=f.getViewport(q);else{let P=u.getViewSubImage(d,q);de=P.viewport,ve===0&&(e.setRenderTargetTextures(x,P.colorTexture,d.ignoreDepthValues?void 0:P.depthStencilTexture),e.setRenderTarget(x))}let ie=O[ve];ie===void 0&&(ie=new wt,ie.layers.enable(ve),ie.viewport=new rt,O[ve]=ie),ie.matrix.fromArray(q.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(q.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(de.x,de.y,de.width,de.height),ve===0&&(v.matrix.copy(ie.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ne===!0&&v.cameras.push(ie)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let ve=u.getDepthInformation(te[0]);ve&&ve.isValid&&ve.texture&&y.init(e,ve,r.renderState)}}for(let te=0;te<_.length;te++){let ne=b[te],ge=_[te];ne!==null&&ge!==void 0&&ge.update(ne,X,c||a)}ae&&ae(k,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),p=null}let pe=new Lm;pe.setAnimationLoop(re),this.setAnimationLoop=function(k){ae=k},this.dispose=function(){}}},Lr=new ui,eM=new Ie;function tM(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Im(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,x,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(g,m):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),y(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ai&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ai&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),_=x.envMap,b=x.envMapRotation;_&&(g.envMap.value=_,Lr.copy(b),Lr.x*=-1,Lr.y*=-1,Lr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Lr.y*=-1,Lr.z*=-1),g.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(Lr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ai&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function iM(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let b=_.program;n.uniformBlockBinding(x,b)}function c(x,_){let b=r[x.id];b===void 0&&(p(x),b=h(x),r[x.id]=b,x.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(x,S);let T=e.render.frame;s[x.id]!==T&&(d(x),s[x.id]=T)}function h(x){let _=u();x.__bindingPointIndex=_;let b=i.createBuffer(),S=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,b),b}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=r[x.id],b=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=b.length;T<A;T++){let C=Array.isArray(b[T])?b[T]:[b[T]];for(let O=0,v=C.length;O<v;O++){let w=C[O];if(f(w,T,O,S)===!0){let B=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],U=0;for(let N=0;N<D.length;N++){let L=D[N],Y=y(L);typeof L=="number"||typeof L=="boolean"?(w.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,B+U,w.__data)):L.isMatrix3?(w.__data[0]=L.elements[0],w.__data[1]=L.elements[1],w.__data[2]=L.elements[2],w.__data[3]=0,w.__data[4]=L.elements[3],w.__data[5]=L.elements[4],w.__data[6]=L.elements[5],w.__data[7]=0,w.__data[8]=L.elements[6],w.__data[9]=L.elements[7],w.__data[10]=L.elements[8],w.__data[11]=0):(L.toArray(w.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,b,S){let T=x.value,A=_+"_"+b;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{let C=S[A];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return S[A]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function p(x){let _=x.uniforms,b=0,S=16;for(let A=0,C=_.length;A<C;A++){let O=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,w=O.length;v<w;v++){let B=O[v],D=Array.isArray(B.value)?B.value:[B.value];for(let U=0,N=D.length;U<N;U++){let L=D[U],Y=y(L),V=b%S,Z=V%Y.boundary,$=V+Z;b+=Z,$!==0&&S-$<Y.storage&&(b+=S-$),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=Y.storage}}}let T=b%S;return T>0&&(b+=S-T),x.__size=b,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function g(x){let _=x.target;_.removeEventListener("dispose",g);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function m(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:m}}var an=class{constructor(e={}){let{canvas:t=ix(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),p=new Int32Array(4),y=null,g=null,m=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=er,this.toneMappingExposure=1;let _=this,b=!1,S=0,T=0,A=null,C=-1,O=null,v=new rt,w=new rt,B=null,D=new Ve(0),U=0,N=t.width,L=t.height,Y=1,V=null,Z=null,$=new rt(0,0,N,L),ae=new rt(0,0,N,L),re=!1,pe=new tr,k=!1,X=!1,te=new Ie,ne=new Ie,ge=new I,ve=new rt,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ie(){return A===null?Y:1}let P=n;function qe(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),P===null){let H="webgl2";if(P=qe(H,R),P===null)throw qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ye,ue,ce,Oe,Te,E,M,F,G,K,j,xe,oe,be,Je,fe,we,he,De,Me,Be,Fe,at,z;function Re(){ye=new m1(P),ye.init(),Fe=new $b(P,ye),ue=new c1(P,ye,e,Fe),ce=new Wb(P),ue.reverseDepthBuffer&&ce.buffers.depth.setReversed(!0),Oe=new x1(P),Te=new Ib,E=new Zb(P,ye,ce,Te,ue,Fe,Oe),M=new u1(_),F=new p1(_),G=new wx(P),at=new o1(P,G),K=new g1(P,G,Oe,at),j=new v1(P,K,G,Oe),De=new _1(P,ue,E),fe=new h1(Te),xe=new Pb(_,M,F,ye,ue,at,fe),oe=new tM(_,Te),be=new Db,Je=new Bb(ye),he=new a1(_,M,F,ce,j,d,l),we=new Hb(_,j,ue),z=new iM(P,Oe,ue,ce),Me=new l1(P,ye,Oe),Be=new y1(P,ye,Oe),Oe.programs=xe.programs,_.capabilities=ue,_.extensions=ye,_.properties=Te,_.renderLists=be,_.shadowMap=we,_.state=ce,_.info=Oe}Re();let ee=new Pu(_,P);this.xr=ee,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let R=ye.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ye.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(N,L,!1))},this.getSize=function(R){return R.set(N,L)},this.setSize=function(R,H,J=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,L=H,t.width=Math.floor(R*Y),t.height=Math.floor(H*Y),J===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(N*Y,L*Y).floor()},this.setDrawingBufferSize=function(R,H,J){N=R,L=H,Y=J,t.width=Math.floor(R*J),t.height=Math.floor(H*J),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(v)},this.getViewport=function(R){return R.copy($)},this.setViewport=function(R,H,J,Q){R.isVector4?$.set(R.x,R.y,R.z,R.w):$.set(R,H,J,Q),ce.viewport(v.copy($).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,H,J,Q){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,H,J,Q),ce.scissor(w.copy(ae).multiplyScalar(Y).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){ce.setScissorTest(re=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor.apply(he,arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha.apply(he,arguments)},this.clear=function(R=!0,H=!0,J=!0){let Q=0;if(R){let W=!1;if(A!==null){let Se=A.texture.format;W=Se===Bl||Se===Ju||Se===Ku}if(W){let Se=A.texture.type,Ne=Se===sn||Se===Fr||Se===Pa||Se===Es||Se===Zu||Se===$u,ke=he.getClearColor(),ze=he.getClearAlpha(),je=ke.r,Ke=ke.g,Ge=ke.b;Ne?(f[0]=je,f[1]=Ke,f[2]=Ge,f[3]=ze,P.clearBufferuiv(P.COLOR,0,f)):(p[0]=je,p[1]=Ke,p[2]=Ge,p[3]=ze,P.clearBufferiv(P.COLOR,0,p))}else Q|=P.COLOR_BUFFER_BIT}H&&(Q|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),J&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),be.dispose(),Je.dispose(),Te.dispose(),M.dispose(),F.dispose(),j.dispose(),at.dispose(),z.dispose(),xe.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",wr),ee.removeEventListener("sessionend",Er),Di.stop()};function le(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let R=Oe.autoReset,H=we.enabled,J=we.autoUpdate,Q=we.needsUpdate,W=we.type;Re(),Oe.autoReset=R,we.enabled=H,we.autoUpdate=J,we.needsUpdate=Q,we.type=W}function Ue(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function nt(R){let H=R.target;H.removeEventListener("dispose",nt),mt(H)}function mt(R){$t(R),Te.remove(R)}function $t(R){let H=Te.get(R).programs;H!==void 0&&(H.forEach(function(J){xe.releaseProgram(J)}),R.isShaderMaterial&&xe.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,Q,W,Se){H===null&&(H=q);let Ne=W.isMesh&&W.matrixWorld.determinant()<0,ke=J0(R,H,J,Q,W);ce.setMaterial(Q,Ne);let ze=J.index,je=1;if(Q.wireframe===!0){if(ze=K.getWireframeAttribute(J),ze===void 0)return;je=2}let Ke=J.drawRange,Ge=J.attributes.position,dt=Ke.start*je,Mt=(Ke.start+Ke.count)*je;Se!==null&&(dt=Math.max(dt,Se.start*je),Mt=Math.min(Mt,(Se.start+Se.count)*je)),ze!==null?(dt=Math.max(dt,0),Mt=Math.min(Mt,ze.count)):Ge!=null&&(dt=Math.max(dt,0),Mt=Math.min(Mt,Ge.count));let Ut=Mt-dt;if(Ut<0||Ut===1/0)return;at.setup(W,Q,ke,J,ze);let Si,ct=Me;if(ze!==null&&(Si=G.get(ze),ct=Be,ct.setIndex(Si)),W.isMesh)Q.wireframe===!0?(ce.setLineWidth(Q.wireframeLinewidth*ie()),ct.setMode(P.LINES)):ct.setMode(P.TRIANGLES);else if(W.isLine){let Xe=Q.linewidth;Xe===void 0&&(Xe=1),ce.setLineWidth(Xe*ie()),W.isLineSegments?ct.setMode(P.LINES):W.isLineLoop?ct.setMode(P.LINE_LOOP):ct.setMode(P.LINE_STRIP)}else W.isPoints?ct.setMode(P.POINTS):W.isSprite&&ct.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ct.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Xe=W._multiDrawStarts,Kt=W._multiDrawCounts,ht=W._multiDrawCount,$i=ze?G.get(ze).bytesPerElement:1,ts=Te.get(Q).currentProgram.getUniforms();for(let Ti=0;Ti<ht;Ti++)ts.setValue(P,"_gl_DrawID",Ti),ct.render(Xe[Ti]/$i,Kt[Ti])}else if(W.isInstancedMesh)ct.renderInstances(dt,Ut,W.count);else if(J.isInstancedBufferGeometry){let Xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Kt=Math.min(J.instanceCount,Xe);ct.renderInstances(dt,Ut,Kt)}else ct.render(dt,Ut)};function ot(R,H,J){R.transparent===!0&&R.side===Oi&&R.forceSinglePass===!1?(R.side=ai,R.needsUpdate=!0,Io(R,H,J),R.side=dn,R.needsUpdate=!0,Io(R,H,J),R.side=Oi):Io(R,H,J)}this.compile=function(R,H,J=null){J===null&&(J=R),g=Je.get(J),g.init(H),x.push(g),J.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),R!==J&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(g.pushLight(W),W.castShadow&&g.pushShadow(W))}),g.setupLights();let Q=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Se=W.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let ke=Se[Ne];ot(ke,J,W),Q.add(ke)}else ot(Se,J,W),Q.add(Se)}),x.pop(),g=null,Q},this.compileAsync=function(R,H,J=null){let Q=this.compile(R,H,J);return new Promise(W=>{function Se(){if(Q.forEach(function(Ne){Te.get(Ne).currentProgram.isReady()&&Q.delete(Ne)}),Q.size===0){W(R);return}setTimeout(Se,10)}ye.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ii=null;function Zi(R){ii&&ii(R)}function wr(){Di.stop()}function Er(){Di.start()}let Di=new Lm;Di.setAnimationLoop(Zi),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ii=R,ee.setAnimationLoop(R),R===null?Di.stop():Di.start()},ee.addEventListener("sessionstart",wr),ee.addEventListener("sessionend",Er),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(H),H=ee.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,A),g=Je.get(R,x.length),g.init(H),x.push(g),ne.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),pe.setFromProjectionMatrix(ne),X=this.localClippingEnabled,k=fe.init(this.clippingPlanes,X),y=be.get(R,m.length),y.init(),m.push(y),ee.enabled===!0&&ee.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&ma(Se,H,-1/0,_.sortObjects)}ma(R,H,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(V,Z),de=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,de&&he.addToRenderList(y,R),this.info.render.frame++,k===!0&&fe.beginShadows();let J=g.state.shadowsArray;we.render(J,R,H),k===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=y.opaque,W=y.transmissive;if(g.setupLights(),H.isArrayCamera){let Se=H.cameras;if(W.length>0)for(let Ne=0,ke=Se.length;Ne<ke;Ne++){let ze=Se[Ne];es(Q,W,R,ze)}de&&he.render(R);for(let Ne=0,ke=Se.length;Ne<ke;Ne++){let ze=Se[Ne];Co(y,R,ze,ze.viewport)}}else W.length>0&&es(Q,W,R,H),de&&he.render(R),Co(y,R,H);A!==null&&(E.updateMultisampleRenderTarget(A),E.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,H),at.resetDefaultState(),C=-1,O=null,x.pop(),x.length>0?(g=x[x.length-1],k===!0&&fe.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function ma(R,H,J,Q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||pe.intersectsSprite(R)){Q&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);let Ne=j.update(R),ke=R.material;ke.visible&&y.push(R,Ne,ke,J,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||pe.intersectsObject(R))){let Ne=j.update(R),ke=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ve.copy(Ne.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(ke)){let ze=Ne.groups;for(let je=0,Ke=ze.length;je<Ke;je++){let Ge=ze[je],dt=ke[Ge.materialIndex];dt&&dt.visible&&y.push(R,Ne,dt,J,ve.z,Ge)}}else ke.visible&&y.push(R,Ne,ke,J,ve.z,null)}}let Se=R.children;for(let Ne=0,ke=Se.length;Ne<ke;Ne++)ma(Se[Ne],H,J,Q)}function Co(R,H,J,Q){let W=R.opaque,Se=R.transmissive,Ne=R.transparent;g.setupLightsView(J),k===!0&&fe.setGlobalState(_.clippingPlanes,J),Q&&ce.viewport(v.copy(Q)),W.length>0&&Po(W,H,J),Se.length>0&&Po(Se,H,J),Ne.length>0&&Po(Ne,H,J),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function es(R,H,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new Bi(1,1,{generateMipmaps:!0,type:ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float")?Va:sn,minFilter:un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Se=g.state.transmissionRenderTarget[Q.id],Ne=Q.viewport||v;Se.setSize(Ne.z,Ne.w);let ke=_.getRenderTarget();_.setRenderTarget(Se),_.getClearColor(D),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),de&&he.render(J);let ze=_.toneMapping;_.toneMapping=er;let je=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),k===!0&&fe.setGlobalState(_.clippingPlanes,Q),Po(R,J,Q),E.updateMultisampleRenderTarget(Se),E.updateRenderTargetMipmap(Se),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Ge=0,dt=H.length;Ge<dt;Ge++){let Mt=H[Ge],Ut=Mt.object,Si=Mt.geometry,ct=Mt.material,Xe=Mt.group;if(ct.side===Oi&&Ut.layers.test(Q.layers)){let Kt=ct.side;ct.side=ai,ct.needsUpdate=!0,Zf(Ut,J,Q,Si,ct,Xe),ct.side=Kt,ct.needsUpdate=!0,Ke=!0}}Ke===!0&&(E.updateMultisampleRenderTarget(Se),E.updateRenderTargetMipmap(Se))}_.setRenderTarget(ke),_.setClearColor(D,U),je!==void 0&&(Q.viewport=je),_.toneMapping=ze}function Po(R,H,J){let Q=H.isScene===!0?H.overrideMaterial:null;for(let W=0,Se=R.length;W<Se;W++){let Ne=R[W],ke=Ne.object,ze=Ne.geometry,je=Q===null?Ne.material:Q,Ke=Ne.group;ke.layers.test(J.layers)&&Zf(ke,H,J,ze,je,Ke)}}function Zf(R,H,J,Q,W,Se){R.onBeforeRender(_,H,J,Q,W,Se),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,H,J,Q,R,Se),W.transparent===!0&&W.side===Oi&&W.forceSinglePass===!1?(W.side=ai,W.needsUpdate=!0,_.renderBufferDirect(J,H,Q,W,R,Se),W.side=dn,W.needsUpdate=!0,_.renderBufferDirect(J,H,Q,W,R,Se),W.side=Oi):_.renderBufferDirect(J,H,Q,W,R,Se),R.onAfterRender(_,H,J,Q,W,Se)}function Io(R,H,J){H.isScene!==!0&&(H=q);let Q=Te.get(R),W=g.state.lights,Se=g.state.shadowsArray,Ne=W.state.version,ke=xe.getParameters(R,W.state,Se,H,J),ze=xe.getProgramCacheKey(ke),je=Q.programs;Q.environment=R.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(R.isMeshStandardMaterial?F:M).get(R.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",nt),je=new Map,Q.programs=je);let Ke=je.get(ze);if(Ke!==void 0){if(Q.currentProgram===Ke&&Q.lightsStateVersion===Ne)return Kf(R,ke),Ke}else ke.uniforms=xe.getUniforms(R),R.onBeforeCompile(ke,_),Ke=xe.acquireProgram(ke,ze),je.set(ze,Ke),Q.uniforms=ke.uniforms;let Ge=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=fe.uniform),Kf(R,ke),Q.needsLights=ey(R),Q.lightsStateVersion=Ne,Q.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Ke,Q.uniformsList=null,Ke}function $f(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ms.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Kf(R,H){let J=Te.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function J0(R,H,J,Q,W){H.isScene!==!0&&(H=q),E.resetTextureUnits();let Se=H.fog,Ne=Q.isMeshStandardMaterial?H.environment:null,ke=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bt,ze=(Q.isMeshStandardMaterial?F:M).get(Q.envMap||Ne),je=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ke=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!J.morphAttributes.position,dt=!!J.morphAttributes.normal,Mt=!!J.morphAttributes.color,Ut=er;Q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ut=_.toneMapping);let Si=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ct=Si!==void 0?Si.length:0,Xe=Te.get(Q),Kt=g.state.lights;if(k===!0&&(X===!0||R!==O)){let Ui=R===O&&Q.id===C;fe.setState(Q,R,Ui)}let ht=!1;Q.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Kt.state.version||Xe.outputColorSpace!==ke||W.isBatchedMesh&&Xe.batching===!1||!W.isBatchedMesh&&Xe.batching===!0||W.isBatchedMesh&&Xe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Xe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Xe.instancing===!1||!W.isInstancedMesh&&Xe.instancing===!0||W.isSkinnedMesh&&Xe.skinning===!1||!W.isSkinnedMesh&&Xe.skinning===!0||W.isInstancedMesh&&Xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Xe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Xe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Xe.instancingMorph===!1&&W.morphTexture!==null||Xe.envMap!==ze||Q.fog===!0&&Xe.fog!==Se||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==je||Xe.vertexTangents!==Ke||Xe.morphTargets!==Ge||Xe.morphNormals!==dt||Xe.morphColors!==Mt||Xe.toneMapping!==Ut||Xe.morphTargetsCount!==ct)&&(ht=!0):(ht=!0,Xe.__version=Q.version);let $i=Xe.currentProgram;ht===!0&&($i=Io(Q,H,W));let ts=!1,Ti=!1,Zc=!1,Ft=$i.getUniforms(),Wn=Xe.uniforms;if(ce.useProgram($i.program)&&(ts=!0,Ti=!0,Zc=!0),Q.id!==C&&(C=Q.id,Ti=!0),ts||O!==R){ue.reverseDepthBuffer?(te.copy(R.projectionMatrix),rx(te),sx(te),Ft.setValue(P,"projectionMatrix",te)):Ft.setValue(P,"projectionMatrix",R.projectionMatrix),Ft.setValue(P,"viewMatrix",R.matrixWorldInverse);let Ui=Ft.map.cameraPosition;Ui!==void 0&&Ui.setValue(P,ge.setFromMatrixPosition(R.matrixWorld)),ue.logarithmicDepthBuffer&&Ft.setValue(P,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ft.setValue(P,"isOrthographic",R.isOrthographicCamera===!0),O!==R&&(O=R,Ti=!0,Zc=!0)}if(W.isSkinnedMesh){Ft.setOptional(P,W,"bindMatrix"),Ft.setOptional(P,W,"bindMatrixInverse");let Ui=W.skeleton;Ui&&(Ui.boneTexture===null&&Ui.computeBoneTexture(),Ft.setValue(P,"boneTexture",Ui.boneTexture,E))}W.isBatchedMesh&&(Ft.setOptional(P,W,"batchingTexture"),Ft.setValue(P,"batchingTexture",W._matricesTexture,E),Ft.setOptional(P,W,"batchingIdTexture"),Ft.setValue(P,"batchingIdTexture",W._indirectTexture,E),Ft.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&Ft.setValue(P,"batchingColorTexture",W._colorsTexture,E));let $c=J.morphAttributes;if(($c.position!==void 0||$c.normal!==void 0||$c.color!==void 0)&&De.update(W,J,$i),(Ti||Xe.receiveShadow!==W.receiveShadow)&&(Xe.receiveShadow=W.receiveShadow,Ft.setValue(P,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Wn.envMap.value=ze,Wn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Wn.envMapIntensity.value=H.environmentIntensity),Ti&&(Ft.setValue(P,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&Q0(Wn,Zc),Se&&Q.fog===!0&&oe.refreshFogUniforms(Wn,Se),oe.refreshMaterialUniforms(Wn,Q,Y,L,g.state.transmissionRenderTarget[R.id]),Ms.upload(P,$f(Xe),Wn,E)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ms.upload(P,$f(Xe),Wn,E),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ft.setValue(P,"center",W.center),Ft.setValue(P,"modelViewMatrix",W.modelViewMatrix),Ft.setValue(P,"normalMatrix",W.normalMatrix),Ft.setValue(P,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Ui=Q.uniformsGroups;for(let Kc=0,ty=Ui.length;Kc<ty;Kc++){let Jf=Ui[Kc];z.update(Jf,$i),z.bind(Jf,$i)}}return $i}function Q0(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function ey(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,H,J){Te.get(R.texture).__webglTexture=H,Te.get(R.depthTexture).__webglTexture=J;let Q=Te.get(R);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let J=Te.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,J=0){A=R,S=H,T=J;let Q=!0,W=null,Se=!1,Ne=!1;if(R){let ze=Te.get(R);if(ze.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(ze.__webglFramebuffer===void 0)E.setupRenderTarget(R);else if(ze.__hasExternalTextures)E.rebindTextures(R,Te.get(R.texture).__webglTexture,Te.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ge=R.depthTexture;if(ze.__boundDepthTexture!==Ge){if(Ge!==null&&Te.has(Ge)&&(R.width!==Ge.image.width||R.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(R)}}let je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ne=!0);let Ke=Te.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[H])?W=Ke[H][J]:W=Ke[H],Se=!0):R.samples>0&&E.useMultisampledRTT(R)===!1?W=Te.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?W=Ke[J]:W=Ke,v.copy(R.viewport),w.copy(R.scissor),B=R.scissorTest}else v.copy($).multiplyScalar(Y).floor(),w.copy(ae).multiplyScalar(Y).floor(),B=re;if(ce.bindFramebuffer(P.FRAMEBUFFER,W)&&Q&&ce.drawBuffers(R,W),ce.viewport(v),ce.scissor(w),ce.setScissorTest(B),Se){let ze=Te.get(R.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,ze.__webglTexture,J)}else if(Ne){let ze=Te.get(R.texture),je=H||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,J||0,je)}C=-1},this.readRenderTargetPixels=function(R,H,J,Q,W,Se,Ne){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){ce.bindFramebuffer(P.FRAMEBUFFER,ke);try{let ze=R.texture,je=ze.format,Ke=ze.type;if(!ue.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Q&&J>=0&&J<=R.height-W&&P.readPixels(H,J,Q,W,Fe.convert(je),Fe.convert(Ke),Se)}finally{let ze=A!==null?Te.get(A).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,Q,W,Se,Ne){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Te.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(ke=ke[Ne]),ke){let ze=R.texture,je=ze.format,Ke=ze.type;if(!ue.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-Q&&J>=0&&J<=R.height-W){ce.bindFramebuffer(P.FRAMEBUFFER,ke);let Ge=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.bufferData(P.PIXEL_PACK_BUFFER,Se.byteLength,P.STREAM_READ),P.readPixels(H,J,Q,W,Fe.convert(je),Fe.convert(Ke),0);let dt=A!==null?Te.get(A).__webglFramebuffer:null;ce.bindFramebuffer(P.FRAMEBUFFER,dt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nx(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Se),P.deleteBuffer(Ge),P.deleteSync(Mt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,J=0){R.isTexture!==!0&&(hl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let Q=Math.pow(2,-J),W=Math.floor(R.image.width*Q),Se=Math.floor(R.image.height*Q),Ne=H!==null?H.x:0,ke=H!==null?H.y:0;E.setTexture2D(R,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Ne,ke,W,Se),ce.unbindTexture()},this.copyTextureToTexture=function(R,H,J=null,Q=null,W=0){R.isTexture!==!0&&(hl("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,R=arguments[1],H=arguments[2],W=arguments[3]||0,J=null);let Se,Ne,ke,ze,je,Ke;J!==null?(Se=J.max.x-J.min.x,Ne=J.max.y-J.min.y,ke=J.min.x,ze=J.min.y):(Se=R.image.width,Ne=R.image.height,ke=0,ze=0),Q!==null?(je=Q.x,Ke=Q.y):(je=0,Ke=0);let Ge=Fe.convert(H.format),dt=Fe.convert(H.type);E.setTexture2D(H,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let Mt=P.getParameter(P.UNPACK_ROW_LENGTH),Ut=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Si=P.getParameter(P.UNPACK_SKIP_PIXELS),ct=P.getParameter(P.UNPACK_SKIP_ROWS),Xe=P.getParameter(P.UNPACK_SKIP_IMAGES),Kt=R.isCompressedTexture?R.mipmaps[W]:R.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Kt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,ze),R.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,W,je,Ke,Se,Ne,Ge,dt,Kt.data):R.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,W,je,Ke,Kt.width,Kt.height,Ge,Kt.data):P.texSubImage2D(P.TEXTURE_2D,W,je,Ke,Se,Ne,Ge,dt,Kt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Si),P.pixelStorei(P.UNPACK_SKIP_ROWS,ct),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xe),W===0&&H.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(R,H,J=null,Q=null,W=0){R.isTexture!==!0&&(hl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,R=arguments[2],H=arguments[3],W=arguments[4]||0);let Se,Ne,ke,ze,je,Ke,Ge,dt,Mt,Ut=R.isCompressedTexture?R.mipmaps[W]:R.image;J!==null?(Se=J.max.x-J.min.x,Ne=J.max.y-J.min.y,ke=J.max.z-J.min.z,ze=J.min.x,je=J.min.y,Ke=J.min.z):(Se=Ut.width,Ne=Ut.height,ke=Ut.depth,ze=0,je=0,Ke=0),Q!==null?(Ge=Q.x,dt=Q.y,Mt=Q.z):(Ge=0,dt=0,Mt=0);let Si=Fe.convert(H.format),ct=Fe.convert(H.type),Xe;if(H.isData3DTexture)E.setTexture3D(H,0),Xe=P.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)E.setTexture2DArray(H,0),Xe=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let Kt=P.getParameter(P.UNPACK_ROW_LENGTH),ht=P.getParameter(P.UNPACK_IMAGE_HEIGHT),$i=P.getParameter(P.UNPACK_SKIP_PIXELS),ts=P.getParameter(P.UNPACK_SKIP_ROWS),Ti=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ke),R.isDataTexture||R.isData3DTexture?P.texSubImage3D(Xe,W,Ge,dt,Mt,Se,Ne,ke,Si,ct,Ut.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Xe,W,Ge,dt,Mt,Se,Ne,ke,Si,Ut.data):P.texSubImage3D(Xe,W,Ge,dt,Mt,Se,Ne,ke,Si,ct,Ut),P.pixelStorei(P.UNPACK_ROW_LENGTH,Kt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$i),P.pixelStorei(P.UNPACK_SKIP_ROWS,ts),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ti),W===0&&H.generateMipmaps&&P.generateMipmap(Xe),ce.unbindTexture()},this.initRenderTarget=function(R){Te.get(R).__webglFramebuffer===void 0&&E.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?E.setTextureCube(R,0):R.isData3DTexture?E.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?E.setTexture2DArray(R,0):E.setTexture2D(R,0),ce.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,ce.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ed?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===Vl?"display-p3":"srgb"}};var Sl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ci=new I,Na=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix4(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyNormalMatrix(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.transformDirection(e),this.setXYZ(t,ci.x,ci.y,ci.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Zp=new I,$p=new rt,Kp=new rt,nM=new I,Jp=new Ie,Jo=new I,Eh=new qt,Qp=new Ie,Ah=new zi,Tl=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=np,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Et),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jo),this.boundingBox.expandByPoint(Jo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jo),this.boundingSphere.expandByPoint(Jo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eh.copy(this.boundingSphere),Eh.applyMatrix4(r),e.ray.intersectsSphere(Eh)!==!1&&(Qp.copy(r).invert(),Ah.copy(e.ray).applyMatrix4(Qp),!(this.boundingBox!==null&&Ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ah)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===np?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ry?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;$p.fromBufferAttribute(r.attributes.skinIndex,e),Kp.fromBufferAttribute(r.attributes.skinWeight,e),Zp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Kp.getComponent(s);if(a!==0){let o=$p.getComponent(s);Jp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(nM.copy(Zp).applyMatrix4(Jp),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Oa=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},kr=class extends Nt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Qt,h=Qt,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},em=new Ie,rM=new Ie,wl=class i{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:rM;em.multiplyMatrices(o,t[s]),em.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new kr(t,e,e,ki,Fi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Oa),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},Br=class extends tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gs=new Ie,tm=new Ie,Qo=[],im=new Et,sM=new Ie,ba=new Tt,Ma=new qt,Us=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Et),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),im.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gs),Ma.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gs),tm.multiplyMatrices(n,gs),ba.matrixWorld=tm,ba.raycast(e,Qo);for(let a=0,o=Qo.length;a<o;a++){let l=Qo[a];l.instanceId=s,l.object=this,t.push(l)}Qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(r*this.count),r,this.count,Fl,Fi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ns=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},El=new I,Al=new I,nm=new Ie,Sa=new zi,el=new qt,Rh=new I,rm=new I,Os=class extends At{constructor(e=new Rt,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)El.fromBufferAttribute(t,r-1),Al.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=El.distanceTo(Al);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),el.radius+=s,e.ray.intersectsSphere(el)===!1)return;nm.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(nm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=h.getX(y),x=h.getX(y+1),_=tl(this,e,Sa,l,m,x);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(p-1),g=h.getX(f),m=tl(this,e,Sa,l,y,g);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=f,g=p-1;y<g;y+=c){let m=tl(this,e,Sa,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=tl(this,e,Sa,l,p-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function tl(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(El.fromBufferAttribute(a,r),Al.fromBufferAttribute(a,s),t.distanceSqToSegment(El,Al,Rh,rm)>n)return;Rh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Rh);if(!(l<e.near||l>e.far))return{distance:l,point:rm.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var sm=new I,am=new I,Fa=class extends Os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)sm.fromBufferAttribute(t,r),am.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+sm.distanceTo(am);e.setAttribute("lineDistance",new Xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Rl=class extends Os{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},nr=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new Ie,Iu=new zi,il=new qt,nl=new I,zr=class extends At{constructor(e=new Rt,t=new nr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),il.radius+=s,e.ray.intersectsSphere(il)===!1)return;om.copy(r).invert(),Iu.copy(e.ray).applyMatrix4(om);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);nl.fromBufferAttribute(u,g),lm(nl,g,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,y=f;p<y;p++)nl.fromBufferAttribute(u,p),lm(nl,p,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function lm(i,e,t,n,r,s,a){let o=Iu.distanceSqToPoint(i);if(o<t){let l=new I;Iu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ka=class extends Nt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class i extends Rt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let x=[],_=m/n,b=0;m===0&&a===0?b=.5/t:m===n&&l===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let T=S/t;u.x=-e*Math.cos(r+T*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+T*s)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(T+b,1-_),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let _=h[m][x+1],b=h[m][x],S=h[m+1][x],T=h[m+1][x+1];(m!==0||a>0)&&f.push(_,b,T),(m!==n-1||l<Math.PI)&&f.push(b,S,T)}this.setIndex(f),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(y,3)),this.setAttribute("uv",new Xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rr=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ai=class extends rr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ks=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function rl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function aM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oM(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function cm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function Fm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var sr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];i:{e:{let a;t:{n:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lu=class extends sr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rp,endingEnd:rp}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case sp:s=e,o=2*t-n;break;case ap:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sp:a=e,l=2*n-t;break;case ap:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*y+.5*p,b=f*g-f*y;for(let S=0;S!==o;++S)s[S]=m*a[h+S]+x*a[c+S]+_*a[l+S]+b*a[u+S];return s}},Du=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Uu=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&aM(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Jc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=t[u+p];if(y!==t[d+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Cs;var ar=class extends Hi{constructor(e,t,n){super(e,t,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Rs;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Hi{};Cl.prototype.ValueTypeName="color";var Ln=class extends Hi{};Ln.prototype.ValueTypeName="number";var Nu=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)yt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Dn=class extends Hi{InterpolantFactoryMethodLinear(e){return new Nu(this.times,this.values,this.getValueSize(),e)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Hi{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Rs;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Un=class extends Hi{};Un.prototype.ValueTypeName="vector";var Pl=class{constructor(e="",t=-1,n=[],r=Cy){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(cM(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Hi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=oM(l);l=cm(l,1,h),c=cm(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Ln(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,p,y){if(f.length!==0){let g=[],m=[];Fm(f,g,m,p),g.length!==0&&y.push(new u(d,g,m))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let y=0;y<d[p].morphTargets.length;y++)f[d[p].morphTargets[y]]=-1;for(let y in f){let g=[],m=[];for(let x=0;x!==d[p].morphTargets.length;++x){let _=d[p];g.push(_.time),m.push(_.morphTarget===y?1:0)}r.push(new Ln(".morphTargetInfluence["+y+"]",g,m))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Un,f+".position",d,"pos",r),n(Dn,f+".quaternion",d,"rot",r),n(Un,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function lM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ln;case"vector":case"vector2":case"vector3":case"vector4":return Un;case"color":return Cl;case"quaternion":return Dn;case"bool":case"boolean":return ar;case"string":return or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=lM(i.type);if(i.times===void 0){let t=[],n=[];Fm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ba=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},cr=new Ba,Ri=class{constructor(e){this.manager=e!==void 0?e:cr,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var En={},Ou=class extends Error{constructor(e,t){super(e),this.response=t}},fn=class extends Ri{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(En[e]!==void 0){En[e].push({onLoad:t,onProgress:n,onError:r});return}En[e]=[],En[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=En[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,y=0,g=new ReadableStream({start(m){x();function x(){u.read().then(({done:_,value:b})=>{if(_)m.close();else{y+=b.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:y,total:f});for(let T=0,A=h.length;T<A;T++){let C=h[T];C.onProgress&&C.onProgress(S)}m.enqueue(b),x()}},_=>{m.error(_)})}}});return new Response(g)}else throw new Ou(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Jn.add(e,c);let h=En[e];delete En[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=En[e];if(h===void 0)throw this.manager.itemError(e),c;delete En[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Fu=class extends Ri{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Ia("img");function l(){h(),Jn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Bs=class extends Ri{constructor(e){super(e)}load(e,t,n,r){let s=new Nt,a=new Fu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},zs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},lr=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ch=new Ie,hm=new I,um=new I,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(um),t.updateMatrixWorld(),Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ku=class extends za{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Il=class extends zs{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new ku}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dm=new Ie,Ta=new I,Ph=new I,Bu=class extends za{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ta.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ta),Ph.copy(n.position),Ph.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ph),n.updateMatrixWorld(),r.makeTranslation(-Ta.x,-Ta.y,-Ta.z),dm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dm)}},Ll=class extends zs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zu=class extends za{constructor(){super(new In(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var pn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vs=class extends Ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Jn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(e,l),s.manager.itemStart(e)}};var nd="\\[\\]\\.:\\/",hM=new RegExp("["+nd+"]","g"),rd="[^"+nd+"]",uM="[^"+nd.replace("\\.","")+"]",dM=/((?:WC+[\/:])*)/.source.replace("WC",rd),fM=/(WCOD+)?/.source.replace("WCOD",uM),pM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),mM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),gM=new RegExp("^"+dM+fM+pM+mM+"$"),yM=["material","materials","bones","map"],Vu=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hM,"")}static parseTrackName(e){let t=gM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);yM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Vu;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fw=new Float32Array(1);var fm=new Ie,Hs=class{constructor(e,t,n=0,r=1/0){this.ray=new zi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fm),this}intersectObject(e,t=!0,n=[]){return Hu(e,this,n,t),n.sort(pm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Hu(e[r],this,n,t);return n.sort(pm),n}};function pm(i,e){return i.distance-e.distance}function Hu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Hu(s[a],e,t,!0)}}var Dl=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class i{constructor(e,t,n,r){i.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}},mm=new He,Nl=class{constructor(e=new He(1/0,1/0),t=new He(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Hr={lat:46.8,lon:8.23},xM=6378137,km=.00669437999014;function Bm(i,e,t=0){let n=i*Math.PI/180,r=e*Math.PI/180,s=xM/Math.sqrt(1-km*Math.sin(n)**2);return[(s+t)*Math.cos(n)*Math.cos(r),(s+t)*Math.cos(n)*Math.sin(r),(s*(1-km)+t)*Math.sin(n)]}var _M=Bm(Hr.lat,Hr.lon),Ws=Hr.lat*Math.PI/180,Xs=Hr.lon*Math.PI/180,vM=[Math.sin(Xs),-Math.cos(Xs),0],bM=[Math.cos(Ws)*Math.cos(Xs),Math.cos(Ws)*Math.sin(Xs),Math.sin(Ws)],MM=[-Math.sin(Ws)*Math.cos(Xs),-Math.sin(Ws)*Math.sin(Xs),Math.cos(Ws)],sd=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function Gr(i,e,t=0){let n=Bm(i,e,t).map((r,s)=>r-_M[s]);return{x:sd(n,vM),y:sd(n,bM),z:sd(n,MM)}}var zt=(i,e,t,n,r,s,a,o)=>({id:i,name:e,lat:t,lon:n,elevation:r,runway:s,heading:a,length:o}),_i={geneva:zt("LSGG","Geneva Airport",46.2381,6.1089,430,"04/22",42,3900),lausanne:zt("LSGL","Lausanne\u2013La Bl\xE9cherette",46.5453,6.6167,622,"18/36",182,875),yverdon:zt("LSGY","Yverdon-les-Bains",46.7625,6.6139,433,"05/23",52,875),payerne:zt("LSMP","Payerne Air Base",46.8433,6.9151,447,"05/23",52,2800),bern:zt("LSZB","Bern Airport",46.9141,7.4972,510,"14/32",142,1730),grenchen:zt("LSZG","Grenchen Airport",47.1816,7.4172,430,"06/24",62,1e3),lesEplatures:zt("LSGC","Les \xC9platures",47.083,6.792,1026,"06/24",62,1200),ecuvillens:zt("LSGE","Ecuvillens",46.755,7.076,699,"10/28",102,800),zurich:zt("LSZH","Z\xFCrich Airport",47.4647,8.5492,432,"16/34",162,3700),emmen:zt("LSME","Emmen Air Base",47.0922,8.305,427,"04/22",42,2500),buochs:zt("LSZC","Buochs Airfield",46.9744,8.3969,450,"07/25",72,2e3),meiringen:zt("LSMM","Meiringen Air Base",46.7445,8.1097,578,"10/28",102,2e3),mollis:zt("LSMF","Mollis Airfield",47.078,9.064,448,"01/19",12,1900),altenrhein:zt("LSZR","St. Gallen\u2013Altenrhein",47.485,9.5619,398,"10/28",102,1500),sion:zt("LSGS","Sion Airport",46.2196,7.3268,482,"07/25",73,2e3),samedan:zt("LSZS","Samedan Airport",46.5339,9.8839,1707,"03/21",26,1840),lugano:zt("LSZA","Lugano Airport",46.0042,8.9103,279,"01/19",17,1415),locarno:zt("LSZL","Locarno Airport",46.1608,8.878,198,"08/26",82,980),stStephan:zt("LSTS","St. Stephan Airfield",46.497,7.413,1006,"14/32",142,1200),alpnach:zt("LSMA","Alpnach Air Base",46.943,8.284,439,"02/20",22,1500)},SM=[["jura-skyguard","Jura Skyguard","lesEplatures","air-defense",47.2,6.92,"Protect the Jura training corridor from the incoming formation."],["rhone-watch","Rh\xF4ne Valley Watch","sion","air-defense",46.3,7.48,"Keep hostile aircraft away from the Rh\xF4ne valley and return to Sion."],["oberland-intercept","Oberland Intercept","meiringen","air-defense",46.66,8.21,"Intercept the formation before it reaches the high alpine pass."],["engadin-escort","Engadin Escort","samedan","escort",46.58,9.72,"Escort a friendly flight through the Engadin basin under pressure."],["tessin-shield","Tessin Shield","lugano","air-defense",46.12,8.99,"Protect the southern lake corridor from incoming aircraft."],["lake-geneva-escort","L\xE9man Escort","lausanne","escort",46.36,6.58,"Cover a friendly transport along the north shore of Lake Geneva."],["zurich-intercept","Zurich Intercept","zurich","air-defense",47.57,8.7,"Intercept the contacts before they enter the Z\xFCrich airspace training box."],["rhine-sentinel","Rhine Sentinel","altenrhein","air-defense",47.55,9.43,"Guard the eastern approach over the Rhine valley."],["fribourg-cover","Fribourg Cover","ecuvillens","escort",46.82,7.2,"Keep the formation together above the Fribourg plateau."],["lake-lucerne-watch","Lake Lucerne Watch","alpnach","air-defense",47.02,8.35,"Defend the lake and mountain corridor from a coordinated raid."],["neuchatel-strike","Neuch\xE2tel Precision","yverdon","precision-strike",46.97,6.88,"Destroy the marked training target, then return to the runway."],["bernese-escort","Bernese Oberland Escort","bern","escort",46.72,7.61,"Escort a rescue flight through the mountain foothills."],["valais-stand-off","Valais Stand-off","sion","stand-off-strike",46.31,7.62,"Strike the marked range target from standoff distance and recover at Sion."],["locarno-patrol","Locarno Lowland Patrol","locarno","air-defense",46.25,8.76,"Clear the southern lowland corridor and protect the airfield."],["high-engadin-rescue","High Engadin Rescue","samedan","escort",46.47,10.02,"Cover a rescue flight crossing the high valley; density altitude is high."],["grenchen-jura-strike","Grenchen Jura Strike","grenchen","precision-strike",47.12,7.18,"Attack the marked target west of the Jura ridge and return to Grenchen."],["payerne-air-defense","Payerne Air Defense","payerne","air-defense",46.95,6.76,"Hold the western approach and stop the raid before it reaches Payerne."],["buochs-mountain-escort","Buochs Mountain Escort","buochs","escort",46.88,8.55,"Stay with the friendly flight through narrow central alpine terrain."],["mollis-alpine-strike","Mollis Alpine Strike","mollis","stand-off-strike",47.16,9.15,"Hit the marked training site in the Glarus approach and recover at Mollis."],["geneva-lakeside-shield","Geneva Lakeside Shield","geneva","air-defense",46.34,6.02,"Protect the western lake approach and return to Geneva."]],TM=["fa-18f","f-22","f-15","su-35","su-57","rafale-c"],wM=["fa-18f","f-15","su-35s","su-57","rafale-c","mirage-2000d"],EM=[{role:"air-to-air-medium",storeId:"aim-7",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],AM=[{role:"guided-bomb",storeId:"gbu-12",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],RM=[{role:"stand-off",storeId:"agm-65",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],zm=SM.map(([i,e,t,n,r,s,a],o)=>{let l=_i[t],c=n==="precision-strike"||n==="stand-off-strike",h=n==="stand-off-strike"?RM:c?AM:EM;return{id:i,title:e,brief:a,role:n,switzerland:!0,aircraft:c?wM:TM,launch:"runway",recovery:"runway",airfield:l,runway:l.runway,target:{lat:r,lon:s},objectiveName:c?"MARKED RANGE TARGET":n==="escort"?"FRIENDLY FLIGHT":l.name.toUpperCase(),protect:c?null:n==="escort"?"flight":"airfield",loadout:h.map(u=>({...u})),bogeys:c?[1,2,3]:[1,2,o%3===0?4:3],region:t}});function Vm(i){return i.y+(i.x*i.x+i.z*i.z)/(2*6371e3)-50}var Yt={"fa-18f":{name:"F/A-18F Super Hornet",asset:"boeing_fa-18f_super_hornet_-_free.glb",role:"multirole",carrier:!0,maxMach:1.8,visualType:1,flightModel:{thrust:1,turn:1,roll:1,drag:1.02,stall:51},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]},"f-22":{name:"F-22 Raptor",asset:"f-22_raptor_-_fighter_jet_-_free.glb",role:"air-superiority",carrier:!1,maxMach:2,visualType:0,flightModel:{thrust:1.22,turn:1.08,roll:1.05,drag:.96,stall:54},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","flares","cannon"]},"f-15":{name:"F-15 Eagle",asset:"mcdonnell_douglas_f-15_eagle_fighter_jet.glb",role:"air-superiority",carrier:!1,maxMach:2.5,visualType:0,flightModel:{thrust:1.18,turn:1.08,roll:1.02,drag:.98,stall:49},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]},"su-57":{name:"Sukhoi Su-57",asset:"sukhoi_su-57_felon_-_fighter_jet_-_free.glb",role:"multirole",carrier:!1,maxMach:2,visualType:0,flightModel:{thrust:1.14,turn:1.14,roll:1.08,drag:.97,stall:52},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"su-35":{name:"Sukhoi Su-35",asset:"sukhoi_su-35_-_fighter_jet_-_free.glb",role:"air-superiority",carrier:!1,maxMach:2.25,visualType:0,flightModel:{thrust:1.12,turn:1.2,roll:1.16,drag:1.01,stall:56},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"su-35s":{name:"Sukhoi Su-35S",asset:"su-35s_flanker-e_sead__russian_af_warno_mod.glb",role:"multirole-strike",carrier:!1,maxMach:2.25,visualType:0,flightModel:{thrust:1.1,turn:1.17,roll:1.14,drag:1.03,stall:57},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"rafale-c":{name:"Rafale C",asset:"rafale_c_air-to-air_2__french_af_warno_mod.glb",role:"multirole",carrier:!1,maxMach:1.8,visualType:1,flightModel:{thrust:1.06,turn:1.12,roll:1.1,drag:1,stall:49},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"mirage-2000d":{name:"Mirage 2000D",asset:"mirage_2000d_strike_3__french_af_warno_mod.glb",role:"strike",carrier:!1,maxMach:1.4,visualType:0,flightModel:{thrust:.91,turn:.96,roll:.96,drag:1.08,stall:53},weaponRoles:["air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]}},ad=[{id:"aim-7",name:"AIM-7 Sparrow",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AIM-7 Sparrow_8"},{id:"r-77",name:"R-77",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"R-77_9"},{id:"r-27",name:"R-27",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"R-27_11"},{id:"aim-9",name:"AIM-9 Sidewinder",role:"air-to-air-short",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AIM-9 Sidewinder_12"},{id:"gbu-12",name:"GBU-12 Paveway II",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"GBU-12 Paveway II_10"},{id:"jdam",name:"JDAM",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"JDAM_1"},{id:"kab-500l",name:"KAB-500L",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"KAB-500L_3"},{id:"agm-65",name:"AGM-65 Maverick",role:"stand-off",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AGM-65 Maverick_4"},{id:"kh-29",name:"Kh-29",role:"stand-off",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"Kh-29_2"}],CM=[{id:"deck-shield",title:"Deck Shield",brief:"Launch from the Enterprise, intercept the incoming formation before it reaches the carrier, then recover on deck.",role:"air-defense",aircraft:["fa-18f"],launch:"carrier",recovery:"carrier",loadout:[{role:"air-to-air-medium",storeId:"aim-7",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:"carrier"},{id:"runway-guard",title:"Runway Guard",brief:"Stop an inbound strike from reaching the island airfield, then return to the runway.",role:"air-defense",aircraft:["f-22","f-15","su-35","su-57"],launch:"runway",recovery:"runway",loadout:[{role:"air-to-air-medium",storeId:"r-77",count:4},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[1,2,4],protect:"airfield"},{id:"blue-water-escort",title:"Blue Water Escort",brief:"Protect the friendly flight through a layered intercept and return to the Enterprise.",role:"escort",aircraft:["fa-18f"],launch:"carrier",recovery:"carrier",loadout:[{role:"air-to-air-medium",storeId:"aim-7",count:4},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[2,3,4],protect:"flight"},{id:"precision-return",title:"Precision Return",brief:"Use a compatible guided-bomb fit on the marked target, defend the route home, and land at the airfield.",role:"precision-strike",aircraft:["mirage-2000d","f-15","su-35s"],launch:"runway",recovery:"runway",loadout:[{role:"guided-bomb",storeId:"gbu-12",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:4},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:null},{id:"deep-strike",title:"Deep Strike",brief:"Hit the marked hardened site with stand-off weapons, break contact, and recover on the runway.",role:"stand-off-strike",aircraft:["mirage-2000d","su-35s","su-57"],launch:"runway",recovery:"runway",loadout:[{role:"stand-off",storeId:"kh-29",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:4},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:null}],qs=[...CM,...zm];function fi(i){return qs.find(e=>e.id===i)||qs[0]}function Hm(i){return i.aircraft.map(e=>Yt[e]).filter(Boolean)}function Xl(i,e,t=ad){let n=fi(i),r=Yt[e];if(!r||!n.aircraft.includes(e))return{valid:!1,selected:[],missing:n.loadout.map(l=>l.role),aircraft:null};let s=[],a=[],o=new Set(["flares","cannon"]);for(let l of n.loadout){if(!r.weaponRoles.includes(l.role)){a.push(l.role);continue}if(o.has(l.role)){s.push({...l,installed:!0});continue}let c=t.find(h=>h.id===l.storeId&&h.role===l.role);c?s.push({...l,store:c}):a.push(l.role)}return{valid:a.length===0,selected:s,missing:a,aircraft:r}}function ql(i,e=1){let t=fi(i),n=Math.max(1,Math.min(3,Math.round(e)||1));return{level:n,bogeys:t.bogeys[n-1],accuracy:[.34,.48,.62][n-1],reactionDelay:[1.25,.92,.68][n-1],coordination:[.22,.48,.72][n-1]}}var vt=Math.PI,Ct=vt/180,Ze=(i,e=-1,t=1)=>Math.max(e,Math.min(t,i)),it=i=>Ze(i,0,1),hr=(i,e,t)=>i+(e-i)*t,Nn=(i,e,t,n)=>hr(i,e,1-Math.exp(-n*t)),Le=(i,e,t)=>new I(i,e,t),Pt=(i,e,t)=>new yt().setFromEuler(new ui(i,e,t,"YXZ")),_t=i=>Le(0,0,-1).applyQuaternion(i);function Wm(i){return(e,t)=>{let n=e/62.5+256,r=t/62.5+256,s=Math.floor(n),a=Math.floor(r);if(s<0||a<0||s>510||a>510)return 0;let o=s+512*a;return Math.max(0,hr(hr(i[o],i[o+1],n-s),hr(i[o+512],i[o+513],n-s),r-a)/8)}}function On(i=12){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function PM(){let i=On(127),e=[];for(let t=0;t<118;t++){let n=i()*34e3-17e3,r=i()*34e3-17e3,s=i()*1250+1550,a=500+i()*2250;Math.abs(n)<2e3&&Math.abs(r)<6200||e.push({pos:Le(n,s,r),w:a})}for(let[t,n,r,s]of[[2550,1960,2150,1690],[3750,2850,2510,980],[4200,1770,2210,780],[5150,-990,2640,1640],[6580,2480,2280,1320],[7510,1390,2480,980],[6460,320,2330,870],[7950,-700,2400,1730],[3880,-570,2190,1100],[2830,1030,2450,720],[6300,3280,2610,730],[3080,2850,2150,1530]])e.push({pos:Le(t,r,n),w:s});return e}var Fn=PM();function Gi(i,e,t,n,r,s=0){let a=Pt(0,r,s);return{type:i,p:Le(e,t,n),q:a,v:_t(a).multiplyScalar(227),speed:227,power:.79,rpm:.79,g:1,pr:0,rr:0,yr:0,th:0,rounds:650,msl:2,bombs:0,flares:6,gear:!1,gun:0,ready:0,cool:0,flareCool:0,damage:0,wing:0,engine:0,tail:0,dead:!1,lock:!1,los:!0,flash:0,sweep:.25,fuel:100}}function js(i,e){return e.clone().sub(i.p).applyQuaternion(i.q.clone().invert())}function Ys(i,e,t){let n=e.clone().sub(i),r=n.length();if(r>16e3)return!1;for(let s=70/r;s<1;s+=70/r)if(t(i.x+n.x*s,i.z+n.z*s)>i.y+n.y*s)return!1;if(Math.max(i.y,e.y)>1250&&Math.min(i.y,e.y)<3600)for(let s of Fn){let a=s.pos.clone().sub(i),o=it(a.dot(n)/(r*r||1));if(a.addScaledVector(n,-o),a.y*=2,a.length()<s.w*.225)return!1}return!0}function IM(i,e,t,n){let r=_t(i.q),s=Le(0,1,0).applyQuaternion(i.q),a=i.v.length(),o=i.type===1,l=i.performance||{},c=l.stall||(o?47:50);i.power=Ze(i.power+(e.throttle||0)*t*.55,0,1.15),i.rpm=Nn(i.rpm,i.power,2.4,t),i.fuel=Math.max(0,i.fuel-t*(.03+i.rpm*.07+Math.max(0,i.rpm-1)*1.3)),i.sweep=Nn(i.sweep,it((a-152)/183),.95,t);let h=it((a-c)/(i.gear?22:o?96:110)),u=(o?.55:.49)*h*Ze(222/a,.58,1.15)*(l.turn||1)*(1-.55*i.tail),d=Ze(e.pitch||0),f=Le(1,0,0).applyQuaternion(i.q).y,p=-(e.roll||0)*(o?2.45:2.16)*(l.roll||1)*(.26+.74*h)+i.wing*.32,y=d*u*(d<0?.65:1)-.38*(1-h)-.035*i.tail;n&&(y+=.042*(s.y-1),Math.abs(e.roll||0)<.01&&Math.abs(f)<.19&&s.y>.65&&(p-=f*1.65)),i.pr=Nn(i.pr,y,5,t),i.rr=Nn(i.rr,p,6,t),i.yr=Nn(i.yr,-(e.yaw||0)*.25*h+f*(n?.105:.042)+i.engine*.033,4,t),i.q.multiply(Pt(i.pr*t,i.yr*t,i.rr*t)).normalize();let g=i.v.angleTo(r),m=_t(i.q);i.g=Ze(s.y+i.pr*a/9.81,-5,10);let x=(i.fuel>0?i.rpm*24+Math.max(0,i.rpm-1)*91:0)*(l.thrust||1)*(1-Math.abs(i.engine)*.45),_=3.1+a*a*((o?304e-6:32e-5-38e-6*i.sweep)*(l.drag||1)+(i.loadoutDrag||0))+Math.abs(d)**2*(o?18:14)+g*37+i.damage*.04,b=340.3-Math.min(11e3,Math.max(0,i.p.y))*.003,S=(l.maxMach||2)*b;a=Ze(a+(x-_-9.81*r.y)*t,c,S),i.v.normalize().lerp(m,1-Math.exp(-t*(3.25+3.1*h))),i.v.y-=(1-h)*t*.22,i.v.setLength(a),i.speed=a,i.p.addScaledVector(i.v,t)}var Zs=20;function od(i,e){let t=i.type?0:i.sweep*.69,n=(i.type?6.6:9.55)-2.1,r=i.type?3.87:4.06,s=Math.cos(t),a=Math.sin(t),o=2.1+n*s-r*a,l=r*s+n*a,c=h=>Le(o*h,.27,l).applyQuaternion(i.q).add(i.p);return{t:e,left:c(-1),right:c(1),strength:it((Math.abs(i.g)-3.4)/3.3)*it((i.speed-85)/88)}}var mn=2,Wr=3,on=4,ei=5;function Yl(i){let e=Yt[i];return{...e?.flightModel||{},maxMach:e?.maxMach||2}}function Xm(i={}){let e=i.mode??Wr;return e===0&&!i.missionVersion&&(e=Wr),{...i,mode:e,missionVersion:2}}function Gm(i,e,t){let n=Le(1,0,0).applyQuaternion(i.q).y,r=Le(0,1,0).applyQuaternion(i.q).y,s=t;for(let l=1;l<=6;l++)s=Math.max(s,e(i.p.x+i.v.x*l,i.p.z+i.v.z*l)+200);let a=Math.atan2(n,r),o=Ze((s-i.p.y)*.0012,-.12,.52);return{roll:Ze(a*1.65),pitch:r>.25?Ze((o-_t(i.q).y)*3.9):0}}var jl=class{constructor(e={},t=()=>0){this.cfg=e,this.ground=t,this.time=0,this.effects=[],this.shots=[],this.events=[],this.seed=On(82+(e.round||0)*17),this.n=0,this.lost=0,this.near=!1,this.until=0,this.message="",this.outcome=null,this.hits=0,this.decoys=0,this.gunHits=0,this.fin=0,this.cause="",this.lastSeen=null,this.dry=0,this.continuous=e.mode===Wr||e.mode===mn||e.mode===ei,this.wins=0,this.losses=0,this.waveStart=0,this.life=0,this.waves=1,this.kill=!1,this.initialAssist=!!e.missionId||e.mode===mn&&!e.expert&&(e.entry===1||e.entry===2)||e.mode===ei;let n=e.entry===1,r=e.entry===2,s=e.entry===3,a=e.mode===mn||e.mode===ei,o=n?145:r?4160:s?1320:1680,l=n?-240:r?4890:560,c=n?1450:r?3490:3020;if(this.a=Gi(e.air||0,l,o,c,n?-.16:r?-.13:0,n?-1.05:r?-.43:0),this.b=Gi(e.air?0:1,l+(a?35:s?7:n?90:180),o+(a?6:s?2:68),c-(a?95:s?345:n?2200:4950),a||s?0:vt),n&&!a&&this.b.p.set(285,225,-1640),r&&(this.a.q=Pt(-.46,-.13,-.43),this.a.v=_t(this.a.q).multiplyScalar(this.a.speed),this.b.p.set(4900,4090,3398),this.b.q=Pt(-.4,.28,.8),this.b.v=_t(this.b.q).multiplyScalar(260)),e.switzerland&&e.mode===ei){let u=_i[e.fieldId]||_i.payerne,d=Gr(u.lat,u.lon,0),f=this.ground(d.x,d.z);this.a=Gi(e.air||0,d.x,f+2200,d.z,Math.PI-u.heading*Ct),this.a.speed=205,this.a.v=_t(this.a.q).multiplyScalar(this.a.speed),this.a.power=.84,this.a.rpm=.84,this.b=Gi(e.air?0:1,d.x+220,f+2325,d.z+480,Math.PI-u.heading*Ct+.06),this.b.speed=203,this.b.v=_t(this.b.q).multiplyScalar(this.b.speed),this.b.power=.83,this.b.rpm=.83}if(e.missionId){this.mission=fi(e.missionId),this.phase="combat",this.missionTotal=e.bogeys||1,this.missionRemaining=this.missionTotal,this.missionKills=0;let u=this.mission.launch==="carrier",d=this.mission.switzerland,f=d?this.mission.airfield:null,p=d?Gr(f.lat,f.lon,0):null,y=d?Le(p.x,this.ground(p.x,p.z)+14,p.z):u?Le(3500,10,5e3):Le(-602,this.ground(-602,2200)+12,2200),g=d?Math.PI-f.heading*Ct:0;this.a=Gi(e.air||0,y.x,y.y,y.z,g),this.a.speed=120,this.a.v=_t(this.a.q).multiplyScalar(this.a.speed),this.a.power=.82,this.a.rpm=.82,this.a.gear=!0,this.a.msl=0,this.a.bombs=0,this.a.flares=0;let m=d?Gr(this.mission.target.lat,this.mission.target.lon,0):null,x=d?Le(m.x,this.ground(m.x,m.z)+55,m.z):null,_=d?Le(m.x+5200,x.y+640,m.z-4800):null;this.b=d?Gi(e.air?0:1,_.x,_.y,_.z,g+vt):Gi(e.air?0:1,y.x,y.y+520,y.z-3200,vt),this.b.speed=208,this.b.v=_t(this.b.q).multiplyScalar(this.b.speed),this.b.lock=!0,this.bogeys=[this.b];let b=[[-760,-180,-680],[820,260,-1130],[1180,-110,-510]];for(let S=1;S<Math.min(this.missionTotal,4);S++){let[T,A,C]=b[S-1],O=d?_:y,v=Gi(e.air?0:1,O.x+T,O.y+(d?0:520)+A,O.z+(d?0:-3200)+C,g+vt+(S%2?.12:-.12));v.speed=202+S*4,v.v=_t(v.q).multiplyScalar(v.speed),v.lock=!0,v.modelId=S%2?"f-22":"su-35",this.bogeys.push(v)}for(let S of e.loadout||[])S.role==="air-to-air-medium"||S.role==="air-to-air-short"?this.a.msl+=S.count||0:["guided-bomb","unguided-bomb","stand-off"].includes(S.role)?this.a.bombs+=S.count||0:S.role==="flares"?this.a.flares=S.count||0:S.role==="cannon"&&(this.a.rounds=S.rounds||this.a.rounds);if(this.a.airWeaponId=(e.loadout||[]).find(S=>["air-to-air-medium","air-to-air-short"].includes(S.role)&&S.store)?.store.id||null,this.a.groundWeaponId=(e.loadout||[]).find(S=>["guided-bomb","unguided-bomb","stand-off"].includes(S.role)&&S.store)?.store.id||null,this.a.groundWeaponRole=(e.loadout||[]).find(S=>["guided-bomb","unguided-bomb","stand-off"].includes(S.role))?.role||null,this.objective=d?{name:this.mission.objectiveName||"SWISS RANGE",p:x,radius:220,defend:!["precision-strike","stand-off-strike"].includes(this.mission.role),destroyed:!1}:this.mission.role==="precision-strike"||this.mission.role==="stand-off-strike"?{name:"MARKED STRIKE SITE",p:Le(-35,105,1245),radius:180,defend:!1,destroyed:!1}:{name:this.mission.protect==="carrier"?"USS ENTERPRISE":this.mission.protect==="airfield"?"ISLAND AIRFIELD":"FRIENDLY FLIGHT",p:u?Le(3500,10,5e3):Le(-602,10,1040),radius:260,defend:!0,destroyed:!1},this.recovery=d?y:u?Le(3500,10,5e3):Le(-602,10,1040),this.runway=d?f:null,this.b.modelId=e.airframeId==="su-35"?"f-22":"su-35",this.a.modelId=e.airframeId,this.a.stores=Object.fromEntries((e.loadout||[]).filter(S=>S.store).map(S=>[S.store.id,S.count])),this.mission.role==="escort"){let S=d?x.clone():y.clone().add(Le(0,0,-2100));this.escort=Gi(1,S.x,Math.max(S.y+900,y.y+800),S.z,0),this.escort.center=S,this.escort.modelId="fa-18f",this.objective.p=this.escort.p}}this.bogeys||(this.bogeys=[this.b]),this.a.modelId=e.airframeId||this.a.modelId||(e.air===1?"fa-18f":"f-22"),this.a.performance=Yl(this.a.modelId);for(let u of this.bogeys)u.modelId=u.modelId||e.opponentModelId||"f-22",e.switzerland&&(u.p.y=Math.max(u.p.y,t(u.p.x,u.p.z)+650)),u.performance=Yl(u.modelId);let h=(e.loadout||[]).reduce((u,d)=>u+(d.count||0)*(d.role?.includes("bomb")||d.role==="stand-off"?1.6:1),0);if(this.a.loadoutDrag=h*8e-6,e.rules)for(let u of[this.a,this.b])u.flares=u.msl=0;this.armed=!!(e.missionId||r||s||a||e.open),this.dist=this.a.p.distanceTo(this.b.p),this.b.lock=!a,this.a.lock=!!e.auto,this.tip(e.missionId?`LAUNCH   /   ${this.mission.title.toUpperCase()}`:a?"FORMATION   /   FREE FLIGHT":s?"PURSUIT   /   WEAPONS LIVE":r?"DIVE   /   WEAPONS LIVE":n?"LOW PASS   /   WATCH ALTITUDE":"MERGE   /   LOCK TARGET",2.4)}tip(e,t=1.5){this.message=e,this.until=this.time+t}emit(e,t=0){this.events.push([e,t])}toggle(){this.a.lock?(this.a.lock=!1,this.tip("TARGET RELEASED",.7)):this.a.los&&!this.b.dead?(this.a.lock=!0,this.emit("lock"),this.tip("VISUAL LOCK",.7)):this.tip("NO VISUAL")}nextTarget(){let e=this.bogeys.filter(n=>!n.dead);if(e.length<2)return this.tip("NO OTHER CONTACT",.8),!1;let t=e.indexOf(this.b);return this.b=e[(t+1)%e.length],this.dist=this.a.p.distanceTo(this.b.p),this.a.los=Ys(this.a.p,this.b.p,this.ground),this.a.lock=this.a.los,this.a.ready=0,this.tip("TARGET "+(e.indexOf(this.b)+1)+" / "+e.length,.8),this.emit("lock"),!0}flare(e){if(!(e.dead||e.flareCool>0)){if(e.flares===0){e===this.a&&this.tip("NO FLARES");return}e.flares--,e.flareCool=.65,this.emit("flare",e===this.b);for(let t=-3;t<=3;t+=2){let n=Le(t*13,-12-this.seed()*20,38+25*this.seed()).applyQuaternion(e.q).addScaledVector(e.v,.55);this.fx("flare",e.p.clone().addScaledVector(_t(e.q),-6),n,2.4,1.2)}for(let t of this.shots)t.rocket&&!t.groundStrike&&t.a!==e&&(!t.targetPlane||t.targetPlane===e)&&!t.decoy&&t.p.distanceTo(e.p)<3e3&&this.seed()<.78&&(t.decoy=this.effects[this.effects.length-1],this.decoys++,e===this.a&&this.tip("MISSILE DIVERTED"))}}fx(e,t,n,r,s){let a={kind:e,p:t.clone(),v:n,life:r,max:r,size:s};return this.effects.push(a),a}dropBomb(e){if(e.dead||e.bombs<=0||this.phase==="recovery")return e===this.a&&this.tip(e.bombs<=0?"NO STRIKE STORES":"STRIKE COMPLETE"),!1;e.bombs--,e.stores?.[e.groundWeaponId]&&e.stores[e.groundWeaponId]--;let t=Le(0,-1.1,2.4).applyQuaternion(e.q).add(e.p),n=e.groundWeaponRole==="stand-off";return this.shots.push({a:e,p:t,v:e.v.clone(),life:n?24:45,bomb:!n,groundStrike:n,rocket:n,guided:!0,target:this.objective?.p?.clone(),storeId:e.groundWeaponId}),this.emit("launch",e===this.b),e===this.a&&this.tip((n?"STAND-OFF MISSILE AWAY":"BOMB AWAY")+"   /   "+e.bombs+" REMAINING"),!0}toggleGear(e=this.a){return e.gear=!e.gear,e===this.a&&this.tip(e.gear?"LANDING GEAR DOWN":"LANDING GEAR UP",.8),e.gear}launch(e){if(e.dead)return;if(e.ready<1||e.msl<1||e.cool>0||!this.armed||!e.lock){e===this.a&&this.tip(e.msl?this.armed?e.lock?e.cool>0?"CYCLING":"ACQUIRE IN FORWARD SIGHT":"LOCK A TARGET":"HOLD UNTIL MERGE":"MISSILES EMPTY");return}e.msl--,e.ready=0,e.cool=2;let t=e===this.a?this.b:this.a,n=e===this.a?this.cfg.loadout?.find(s=>s.role.startsWith("air-to-air")&&e.stores?.[s.store?.id]>0):null;n&&e.stores[n.store.id]--;let r=Le(e.msl?-3:3,-1,-2).applyQuaternion(e.q).add(e.p);this.shots.push({a:e,p:r,v:_t(e.q).multiplyScalar(e.speed+160),life:9,rocket:!0,targetPlane:t,storeId:n?.store?.id||e.airWeaponId||(e.modelId?.startsWith("su-")?"r-77":"aim-9")}),this.emit("launch",e===this.b),e===this.a&&this.tip("MISSILE AWAY")}fire(e,t){if(e.dead||e.gun>0||e.rounds<=0)return;e.rounds--,e.gun=.025,e.flash=.052;let n=_t(e.q),r=e.p.clone().addScaledVector(n,10);n.x+=(this.seed()-.5)*.009,n.y+=(this.seed()-.5)*.009,n.z+=(this.seed()-.5)*.009,this.shots.push({p:r,v:n.multiplyScalar(990).add(e.v),a:e,life:2.1,targetPlane:e===this.a?this.b:this.a,rocket:!1,tracer:e.rounds%3===0}),e.rounds%3===0&&this.emit("gun",e===this.b)}hurt(e,t,n){if(e.dead)return;let r=e===this.a;!r&&(n==="Cannon"||n==="Missile")&&(e.hitByPlayer=!0,this.hits++,n==="Cannon"&&this.gunHits++,this.tip("HIT   /   "+n.toUpperCase(),.45)),e.damage+=t;let s=this.seed();if(s<.32?e.tail=1:s<.64?e.wing=this.seed()<.5?-1:1:e.engine=this.seed()<.5?-1:1,r&&(this.emit("hit"),this.tip(e.engine?"ENGINE FIRE":e.wing?"WING DAMAGE":"STABILIZER HIT")),e.damage>=100){e.dead=!0,this.emit("boom",!r),this.cause=n,r||(this.kill=!!e.hitByPlayer&&["Cannon","Missile","Engine fire"].includes(n)),this.fx("boom",e.p,e.v.clone().multiplyScalar(.38),1.6,45);for(let a=0;a<18;a++)this.fx("spark",e.p,Le(this.seed()-.5,this.seed()-.5,this.seed()-.5).multiplyScalar(120).addScaledVector(e.v,.4),1.1+this.seed(),3)}}ai(e){let{a:t,b:n,time:r,dist:s,cfg:a}=this,o=a.level??1;if(a.mode===mn||a.mode===ei)return Gm(n,this.ground,Math.max(800,t.p.y+75));r-=this.waveStart;let l=this.objective?.defend&&this.phase==="combat"?this.objective.p.clone():t.p.clone().addScaledVector(t.v.clone().sub(n.v),Math.min(1,s/1060)),c=this.cfg.coordination||0;if(this.cfg.missionId&&this.b!==this.bogeys[0]&&c){let S=this.bogeys.indexOf(this.b)%2?1:-1;l.add(Le(S*c*250,c*70,S*c*90))}n.los||this.objective?.defend||this.cfg.missionId&&s>16e3?this.lastSeen=l.clone():l=this.lastSeen?.clone()||n.p.clone().add(n.v);let h=0;for(let S=1;S<=5;S++)h=Math.max(h,this.ground(n.p.x+n.v.x*S,n.p.z+n.v.z*S)+260-n.p.y-n.v.y*S*(n.v.y<0?1.04:.65));let u=this.shots.find(S=>S.rocket&&S.targetPlane===n&&!S.decoy);u&&u.life<8.5&&u.p.distanceTo(n.p)<1100&&this.n%23===0&&n.flareCool<=0&&this.seed()<[.07,.23,.47][o]&&this.flare(n);let d=js(n,l),f=Math.atan2(d.x,-d.z),p=Math.atan2(d.y,Math.hypot(d.x,d.z)),y=Le(1,0,0).applyQuaternion(n.q).y,g=Le(0,1,0).applyQuaternion(n.q).y,m=Ze(f*2.15+y*1.2),x=Ze(p*3.1+Math.abs(f)*.52);if(Math.abs(f)>1.3&&(m=Ze(Math.atan2(d.x,d.y)*1.65),x=.94),s<330&&-d.z>0&&Math.abs(f)<.35&&(m=.67,x=.47),(!this.armed&&s>700||a.entry===3&&r<2.8)&&(x=0,m=0),u&&u.p.distanceTo(n.p)<1600&&(m=Math.cos(r)*.55,x=.83),h>0){let S=Math.atan2(y,g),T=Math.hypot(y,g)<.22;return{roll:T?0:Ze(S*1.8),pitch:T||Math.abs(S)<1.17?Ze(.22+h/340):0,yaw:0,throttle:Ze((.9-n.power)*8)}}n.p.y>7200&&(x=g>0?-.3:.4);let _=this.cfg.accuracy??[.34,.48,.62][o],b=this.cfg.reactionDelay??[1.25,.92,.68][o];return n.los&&r>3&&s<1320&&d.z<0&&Math.hypot(d.x,d.y)<Math.max(14,s*.057)&&Math.sin(r*5)>.22-o*.28&&this.seed()<Math.min(.92,_*1.45)&&this.fire(n,e),n.ready>=1&&r>[16,12,8][o]-b&&s>500&&this.n%41===0&&this.seed()<.23+o*.24&&this.launch(n),{roll:m*(.68+o*.14),pitch:x*(.73+o*.13),yaw:Ze(f*1.7),throttle:Ze(((s>1600?1.08:.865)-n.power)*8)}}reinforce(){let e=this.cfg.mode===mn||this.cfg.mode===ei,t=this.a.dead,n=this.b.dead;if(this.shots=[],this.effects=[],this.lastSeen=null,this.lost=0,this.near=!1,this.fin=0,this.dry=0,this.waveStart=this.time,this.waves++,t){this.life++,this.losses++;let u=this.a.modelId;if(this.cfg.switzerland){let d=_i[this.cfg.fieldId]||_i.payerne,f=Gr(d.lat,d.lon,0);this.a=Gi(this.a.type,f.x,this.ground(f.x,f.z)+2200,f.z,Math.PI-d.heading*Ct)}else this.a=Gi(this.a.type,560,1680,3020,0);this.a.modelId=u,this.a.performance=Yl(u)}!e&&n&&this.kill&&this.wins++,this.kill=!1;let r=this.a,s=_t(r.q),a=Math.atan2(-s.x,-s.z),o=Le(e?110:260,0,e?-260:-2850).applyQuaternion(Pt(0,a,0)),l=r.p.x+o.x,c=r.p.z+o.z,h=Math.max(r.p.y+(e?35:100),this.ground(l,c)+420);if(this.b=Gi(this.b.type,l,h,c,e?a:a+vt),this.b.modelId=this.cfg.missionId?"su-35":this.cfg.opponentModelId||"f-22",this.b.performance=Yl(this.b.modelId),this.bogeys=[this.b],this.continuous&&!t&&!this.cfg.rules&&(r.msl=2,r.flares=6,r.cool=0,r.flareCool=0),this.b.lock=!e,this.dist=r.p.distanceTo(this.b.p),r.los=this.b.los=Ys(r.p,this.b.p,this.ground),r.lock=!!(this.cfg.auto&&r.los),r.ready=0,this.cfg.rules)for(let u of[r,this.b])u.flares=u.msl=0;this.armed=e||!!this.cfg.open,this.tip(e?t?"BACK IN FLIGHT":"FORMATION REJOINED":(t?"BACK IN FLIGHT":"NEW OPPONENT")+"   /   "+this.wins+" \u2013 "+this.losses,2.1),this.cause=""}canRecover(e=this.a){if(!this.cfg.missionId||this.phase!=="recovery"||!e.gear||e.dead||e.v.y<-14||e.v.y>4||Le(0,1,0).applyQuaternion(e.q).y<.85)return!1;let t=this.mission.recovery==="carrier",n=t?this.recovery.y:this.ground(this.recovery.x,this.recovery.z),r=e.p.x-this.recovery.x,s=e.p.z-this.recovery.z,a=e.p.y-n,o=_t(e.q);if(this.runway){let l=this.runway.heading*Ct,c=Le(-Math.sin(l),0,Math.cos(l)),h=r*c.z-s*c.x,u=r*c.x+s*c.z;return Math.abs(h)<Math.min(42,this.runway.width||42)&&Math.abs(u)<this.runway.length*.5+80&&a>=-1&&a<8&&e.speed>45&&e.speed<115&&Math.abs(o.dot(c))>.85}return r=Math.abs(r),s=Math.abs(s),r<(t?35:45)&&s<(t?145:1050)&&a>=-1&&a<(t?14:8)&&e.speed>45&&e.speed<(t?95:115)&&o.z<-.42&&Math.abs(o.x)<.42}step(e,t={}){if(this.outcome)return;this.time+=e,this.n++;let{a:n,b:r}=this;if(this.dist=n.p.distanceTo(r.p),this.escort){let l=this.escort,c=l.center,h=this.time*.075;l.p.x=c.x+1800*Math.sin(h),l.p.z=c.z+1800*(Math.cos(h)-1),l.p.y=Math.max(c.y+900,this.ground(l.p.x,l.p.z)+500),l.q=Pt(0,h-vt/2,-.28)}else if(this.cfg.switzerland&&this.objective){let l=this.objective.p;l.y=this.ground(l.x,l.z)+55}if(this.n%6===1){for(let l of this.bogeys)l.los=!n.dead&&!l.dead&&Ys(n.p,l.p,this.ground);n.los=!n.dead&&!r.dead&&Ys(n.p,r.p,this.ground)}n.los?this.lost=0:(this.lost+=e,this.lost>1&&n.lock&&(n.lock=!1,this.tip("VISUAL LOST"))),(r.dead||n.dead)&&(n.lock=!1),this.armed||(this.dist<500&&(this.near=!0),(this.time-this.waveStart>15||this.near&&js(n,r.p).z>0)&&(this.armed=!0,this.cfg.rules||this.tip("MISSILES LIVE")));for(let l of[n,...this.bogeys]){l.cool-=e,l.gun-=e,l.flash-=e,l.flareCool-=e;let c=l===n?r:n,h=l.p.distanceTo(c.p),u=_t(l.q).angleTo(c.p.clone().sub(l.p)),d=l.lock&&l.msl&&l.los&&this.armed&&l.cool<=0&&u<.34&&h<5300&&h>75&&!c.dead,f=l.ready;l.ready=d?it(l.ready+e*1.55):0,l===n&&l.ready===1&&f<1&&this.emit("ready")}this.initialAssist&&(t.roll||t.pitch||t.yaw||this.time>5||this.life?this.initialAssist=!1:t={...t,...Gm(n,this.ground,this.cfg.missionId?this.recovery.y+450:this.cfg.mode===ei?n.p.y:this.cfg.entry===2?3650:350)}),this.continuous&&n.rounds===0&&!n.dead&&(n.reload=(n.reload??2.5)-e,n.reload<=0&&(n.rounds=650,n.reload=void 0,this.tip("CANNON READY",.75))),t.fire&&this.fire(n,e),t.bomb&&this.dropBomb(n);let s=r.dead?{}:this.ai(e),a=new Map([[r,s]]);if(this.cfg.missionId&&this.bogeys.length>1){let l=this.b,c=this.dist,h=this.lastSeen;for(let u of this.bogeys)u!==l&&!u.dead&&(this.b=u,this.dist=n.p.distanceTo(u.p),this.lastSeen=u.lastSeen||null,a.set(u,this.ai(e)),u.lastSeen=this.lastSeen);this.b=l,this.dist=c,this.lastSeen=h}for(let l of[n,...this.bogeys]){if(l.dead){l.v.y-=e*23,l.p.addScaledVector(l.v,e),l.q.multiply(Pt(0,0,e));continue}if(IM(l,l===n?t:a.get(l)||s,e,l!==n||!this.cfg.expert),this.n%4===0&&(Math.abs(l.g)>3.4||l.wake)){let c=od(l,this.time);l.wake=[c,...(l.wake||[]).slice(0,Zs-1)],l.wake.some(h=>h.strength>0)||(l.wake=null)}l===n&&this.cfg.missionId&&this.canRecover(l)?(this.outcome="Mission complete",this.cause=this.mission.recovery==="carrier"?"Arrested carrier landing":"Runway landing secured",this.emit("land")):l.p.y<this.ground(l.p.x,l.p.z)+2?this.hurt(l,110,"Terrain"):!this.cfg.switzerland&&l.p.y<102&&Math.abs(l.p.x+35)<19&&Math.abs(l.p.z-1245)<39&&this.hurt(l,110,"Hotel impact"),l.engine&&this.n%5===0&&this.fx("smoke",l.p,Le(0,4,0),3,8),l.engine&&(l.damage+=e*.32),l.damage>=100&&this.hurt(l,1,"Engine fire")}for(let l of this.bogeys)n.p.distanceTo(l.p)<10&&!n.dead&&!l.dead&&(this.hurt(n,120,"Collision"),this.hurt(l,120,"Collision"));for(let l of this.shots){let c=l.bomb||l.groundStrike?null:l.targetPlane||(l.a===n?r:n);if(l.life-=e,l.rocket){l.groundStrike&&this.objective&&(l.target.copy(this.objective.p),l.target.y=this.ground(l.target.x,l.target.z));let p=l.decoy?.p||l.target||c?.p,y=p.clone().sub(l.p),g=l.v.length();if(l.life>0&&(l.decoy||l.groundStrike||c&&!c.dead&&(l.a===n?c.los:l.a.los))&&l.v.angleTo(y)<1.9){!l.decoy&&!l.groundStrike&&c&&y.addScaledVector(c.v,Math.min(1.15,y.length()/Math.max(g,300))*.86);let m=new yt().setFromUnitVectors(l.v.clone().normalize(),y.normalize()),x=new yt().rotateTowards(m,e*1.72);l.v.applyQuaternion(x)}l.v.setLength(Math.min(810,g+275*e)),this.n%3===0&&this.fx("trail",l.p,Le(0,1,0),1.55,3.8),l.decoy&&(l.decoy.life<0||y.length()<30)&&(l.life=0,this.fx("boom",l.p,Le(),.42,12))}else if(l.bomb){if(l.guided&&l.target){let p=Math.max(0,l.p.y-this.ground(l.target.x,l.target.z)),y=Math.max(.1,(l.v.y+Math.sqrt(l.v.y*l.v.y+19.62*p))/9.81),g=l.target.clone().sub(l.p).divideScalar(y).sub(l.v);g.y=0,l.v.add(g.clampLength(0,38*e))}l.v.y-=9.81*e}else l.v.y-=9.81*e;let h=l.v.clone().multiplyScalar(e),u=c?c.p.clone().sub(l.p):Le(),d=c?u.clone().addScaledVector(h,-it(u.dot(h)/(h.lengthSq()||1))).length():1/0;if(l.p.add(h),(l.bomb||l.groundStrike)&&(l.p.y<=this.ground(l.p.x,l.p.z)+1||l.groundStrike&&l.target.distanceTo(l.p)<12)){l.life=0,this.fx("boom",l.p,Le(0,20,0),1.3,42);let p=this.objective,y=p?Math.hypot(l.p.x-p.p.x,l.p.z-p.p.z):1/0;p&&!p.defend&&!p.destroyed&&y<=p.radius?(p.destroyed=!0,this.tip("STRIKE CONFIRMED   /   TARGET DESTROYED",2.2),this.emit("boom",!0)):l.a===this.a&&this.tip("STRIKE MISS   /   "+Math.round(y)+" M",1.2);continue}let f=l.rocket?d<17||d<27&&u.dot(h)<=h.lengthSq():d<10;c&&!c.dead&&!l.decoy&&f&&(l.life=0,this.hurt(c,l.rocket?d<17?108:72:18,l.rocket?"Missile":"Cannon"),this.fx("boom",l.p,c.v.clone(),.25,4)),l.p.y<this.ground(l.p.x,l.p.z)&&(l.life=0)}this.shots=this.shots.filter(l=>l.life>0);for(let l of this.effects)l.life-=e,l.p.addScaledVector(l.v,e),l.kind==="flare"&&(l.v.multiplyScalar(1-.8*e),l.v.y-=e*10);if(this.effects=this.effects.filter(l=>l.life>0),this.cfg.missionId){if(this.a.dead){this.fin+=e,this.fin>=2&&(this.outcome="Aircraft lost",this.cause=this.cause||"Aircraft lost");return}for(let h of this.bogeys)h.dead&&!h.missionCounted&&(h.missionCounted=!0,h.hitByPlayer&&(this.missionKills++,this.wins++));let l=this.bogeys.filter(h=>!h.dead);if(this.missionRemaining=l.length,this.b.dead&&l.length&&(this.b=l[0],this.dist=this.a.p.distanceTo(this.b.p),this.a.lock=!1,this.a.ready=0,this.tip("NEW CONTACT   /   "+this.missionRemaining+" REMAIN",1.8)),this.phase==="recovery")return;if(this.objective?.defend&&l.some(h=>h.p.distanceTo(this.objective.p)<this.objective.radius)){this.objective.failed=!0,this.outcome="Mission failed",this.cause=this.objective.name+" breached";return}(this.objective.defend?!l.length:this.objective.destroyed)?(this.phase="recovery",this.fin=0,this.a.lock=!1,this.tip("RTB   /   LOWER GEAR TO LAND",3.2)):!this.objective.defend&&!n.bombs&&!this.shots.some(h=>h.bomb||h.groundStrike)&&(this.outcome="Mission failed",this.cause="Strike stores exhausted \xB7 target intact");return}let o=r.dead&&!this.kill&&!n.dead;if(this.continuous||o){(n.dead||r.dead)&&(!this.fin&&o&&this.cfg.mode!==mn&&this.tip("OPPONENT CRASHED   /   NO KILL",1.8),!this.fin&&n.dead&&this.tip(this.cause.toUpperCase()+"   /   RESPAWNING",1.8),this.fin+=e,this.fin>=2&&this.reinforce());return}n.dead||r.dead?(this.fin+=e,this.fin>=2&&(this.outcome=n.dead&&r.dead?"Draw":n.dead?"Aircraft lost":this.kill?"Victory":"Draw")):this.cfg.mode!==2&&(n.rounds+r.rounds+n.msl+r.msl===0&&!this.shots.length&&(this.dry+=e),(this.time>=360||this.dry>=10)&&(this.outcome="Draw"))}};var ti=72,jt=36,Pi=72,ln=3,ld=.754/.592,cd=-.283/.592,hd=i=>i*i*(3-2*i);function Zl(){let i=On(719),e=Float32Array.from({length:32768},()=>i()-.5);function t(l,c,h){let u=Math.floor(l),d=Math.floor(c),f=Math.floor(h),p=hd(l-u),y=hd(c-d),g=hd(h-f),m=u&31,x=u+1&31,_=(d&31)*32,b=(d+1&31)*32,S=(f&31)*1024,T=(f+1&31)*1024;return((e[m+_+S]*(1-p)+e[x+_+S]*p)*(1-y)+(e[m+b+S]*(1-p)+e[x+b+S]*p)*y)*(1-g)+((e[m+_+T]*(1-p)+e[x+_+T]*p)*(1-y)+(e[m+b+T]*(1-p)+e[x+b+T]*p)*y)*g}let n=new Uint8Array(ti*jt*Pi*ln*2),r=[],s=ti*jt;for(let l=0;l<ln;l++){let c=l*s*Pi,h=[],u=[{spread:1,depth:.86,top:.5,base:.17},{spread:.92,depth:1,top:.63,base:.15},{spread:1.15,depth:1.06,top:.43,base:.22}][l];h.push([.47,u.top,.52,.136],[.53,.35,.45,.154]);for(let p=0;p<11;p++){let y=p*2.39996+l*.85,g=.19+.13*i();h.push([.5+Math.cos(y)*g*u.spread,.3+i()*.21,.5+Math.sin(y)*g*u.depth,.045+.036*i()])}for(let p=0;p<29;p++){let y=i()*6.283,g=.09+.31*i(),m=.5+g*Math.cos(y)*u.spread,x=.5+g*Math.sin(y)*u.depth,_=.25+i()*(u.top+.08-.81*g);h.push([m,_,x,.045+i()*(.156-.25*g)])}let d=new Float32Array(s*Pi),f=new Float32Array(12544);for(let p=1;p<Pi-1;p++)for(let y=2;y<jt-1;y++)for(let g=1;g<ti-1;g++){let m=g/ti,x=y/jt,_=p/Pi,b=-1;for(let L=0;L<h.length;L++){let Y=h[L],V=m-Y[0],Z=(x-Y[1])*.58,$=_-Y[2];b=Math.max(b,Y[3]-Math.sqrt(V*V+Z*Z+$*$))}if(b<-.1)continue;let S=g+ti*y+s*p,T=m*5+l*7,A=x*2.7,C=_*5,O=.42*t(T*.86+7,A*.91,C*.86-4),v=.155*t(T+O,A,C-O)+.105*t(2.23*T,2.38*A,2.23*C)+.073*t(T*5,A*5,C*5),w=.078*(Math.abs(t(T*8.2,A*8.2,C*8.2))+.48*Math.abs(t(T*14,A*14,C*14))),B=Math.min(b+v-w,(x-u.base)*.48+v*.36,(.88-x)*.51+v*.52),D=it((B+.022)*13)*it(Math.min(m,1-m,_,1-_,x,1-x)*7.5)**1.5;d[S]=D,n[(c+S)*2]=Math.round(255*D);let U=Math.round(g+20-(y-18)*ld),N=Math.round(p+20-(y-18)*cd);U>=0&&U<112&&N>=0&&N<112&&(f[U+N*112]+=D*.16)}for(let p=0;p<Pi;p++)for(let y=0;y<jt;y++)for(let g=0;g<ti;g++){let m=0;for(let x=1;y+x<jt;x+=1+(x>>3)){let _=Math.round(g+x*ld),b=Math.round(p+x*cd);if(_>=ti||b<0)break;m+=d[_+ti*(y+x)+s*b]*(1+(x>>3))}n[2*(c+g+y*ti+p*s)+1]=Math.round(255*Math.exp(-.331*m))}r.push(f)}let a=768,o=new Uint8Array(a*a);for(let l=0;l<Fn.length;l++){let{pos:c,w:h}=Fn[l],u=r[l%ln],d=a*(.5+(c.x-c.y*ld)/4e4),f=a*(.5+(c.z-c.y*cd)/4e4),p=a*h/(4e4*ti);for(let y=Math.max(0,Math.floor(f-55*p));y<Math.min(a,f+55*p);y++)for(let g=Math.max(0,Math.floor(d-55*p));g<Math.min(a,d+55*p);g++){let m=Ze(Math.round((g-d)/p)+56,1,110)+112*Ze(Math.round((y-f)/p)+56,1,110),x=1-Math.exp(-.2*(u[m]+u[m+1]+u[m-1]+u[m-112]+u[m+112])),_=g+a*y;o[_]+=Math.round((255-o[_])*x)}}return{pixels:n,shade:o,size:a}}var LM=`#version 300 es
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
}`,DM=`#version 300 es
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
}`;function qm(i,e,t){let n=e(LM,DM),r={};for(let o of["lens","rect","toWorld","cloud","style","volume"])r[o]=i.getUniformLocation(n,o);let s=i.TEXTURE_3D;i.activeTexture(i.TEXTURE6),i.bindTexture(s,i.createTexture());for(let o of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T,i.TEXTURE_WRAP_R])i.texParameteri(s,o,i.CLAMP_TO_EDGE);for(let o of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(s,o,i.LINEAR);i.texImage3D(s,0,i.RG8,ti,jt,Pi*ln,0,i.RG,i.UNSIGNED_BYTE,t.pixels),i.activeTexture(i.TEXTURE0);let a=new Float32Array(9);return(o,l,c,h)=>{let u=o.elements,d=[];a.set([u[0],u[1],u[2],u[4],u[5],u[6],u[8],u[9],u[10]]),i.useProgram(n),i.uniformMatrix3fv(r.toWorld,!1,a),i.uniform2f(r.lens,l,c),i.uniform1i(r.volume,6);for(let f=0;f<Fn.length;f++){let{pos:p,w:y}=Fn[f],g=p.x-u[12],m=p.y-u[13],x=p.z-u[14],_=Math.hypot(g,m,x);if(_>18500||-(g*u[8]+m*u[9]+x*u[10])<-.76*y)continue;let S=1,T=-1,A=1,C=-1;for(let O=0;O<8;O++){let v=g+((O&1)-.5)*y,w=m+((O&2)-1)*y*.25,B=x+((O&4)-2)*y*.25,D=Math.max(.1,-(v*u[8]+w*u[9]+B*u[10])),U=l*(v*u[0]+w*u[1]+B*u[2])/D,N=c*(v*u[4]+w*u[5]+B*u[6])/D;S=Math.min(S,U),T=Math.max(T,U),A=Math.min(A,N),C=Math.max(C,N)}S<T&&A<C&&d.push({i:f,d:_,x:g,y:m,z:x,w:y,l:S,r:T,b:A,t:C})}d.sort((f,p)=>p.d-f.d);for(let{i:f,d:p,x:y,y:g,z:m,w:x,l:_,r:b,b:S,t:T}of d)i.uniform4f(r.rect,Math.max(-1,_),Math.max(-1,S),Math.min(1,b),Math.min(1,T)),i.uniform4f(r.cloud,y/x,g/x,m/x,x),i.uniform3f(r.style,f%ln,it((18500-p)/4600),h*(p>6*x?22:36)),i.drawArrays(i.TRIANGLE_STRIP,0,4)}}var UM=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=p*.5+.5;
 gl_Position=vec4(p,0.,1.);
}`,NM=`#version 300 es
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
}`;function Ym(i,e){let t=e(UM,NM),n=i.getUniformLocation(t,"rain");return(r,s,a,o,l)=>{i.useProgram(t),i.uniform4f(n,r,s/Math.max(1,a),it((o-25)/260),it(l)),i.drawArrays(i.TRIANGLES,0,3)}}function jm(i,e,t,n,r,s=1){let a=it((r-25)/260),o=d=>{let f=Math.sin(d*127.1+311.7)*43758.5453;return f-Math.floor(f)};if(s<=0||!i||e<2||t<2)return;let l=(d,f,p,y)=>{if(d<0||d>=e||f<0||f>=t)return;let g=4*(d+f*e);for(let m=0;m<3;m++)i[g+m]=Math.round(i[g+m]*(1-p)+y[m]*p)},c=Math.round(Math.min(180,88*e/t)),h=[38,56,73],u=[219,239,249];for(let d=0;d<c;d++){let f=(n*(.13+.48*a)*(.75+.5*o(d+700))+o(d+300))%1,p=Math.round((1-f)*t),y=Math.round((o(d+9)+(.19+.08*o(d+200))*f)%1*e),g=Math.max(3,Math.round(t*(.017+.042*a)*(.45+o(d+1)))),m=Math.min(1,f*8,(1-f)*8)*s*(1-.31*a)*(.13+.17*o(d+51));for(let x=0;x<g;x++){let _=x/g,b=p+x,S=y-Math.round(x*(.14+.12*a)),T=m*(1-_);l(S-1,b,T*.52,h),l(S,b,T,u),x<2&&l(S+1,b,T*.48,u)}}}var OM=`#version 300 es
out vec2 uv;
void main(){
 vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=v*.5+.5;gl_Position=vec4(v,0.,1.);
}`,FM=`#version 300 es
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
}`,kM=`#version 300 es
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
}`;function Zm(i,e){let t=i.createProgram();for(let[n,r]of[[i.VERTEX_SHADER,OM],[i.FRAGMENT_SHADER,e]]){let s=i.createShader(n);if(i.shaderSource(s,r),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(s));i.attachShader(t,s)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t));return t}function $m(i){if(!i.getExtension("EXT_color_buffer_float"))return null;let e=4,t=10,n=Zm(i,FM),r=Zm(i,kM),s=i.createVertexArray(),a=(b,S)=>i.getUniformLocation(b,S),o={src:a(n,"src"),texel:a(n,"texel"),cut:a(n,"cut"),scene:a(r,"src"),glow:a(r,"glow"),strength:a(r,"strength")},l=Math.max(1,Math.min(4,i.getParameter(i.MAX_SAMPLES))),c=0,h=0,u,d,f,p,y=[];function g(b,S){let T=i.createTexture(),A=i.createFramebuffer();i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,T),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA16F,b,S);for(let[C,O]of[[i.TEXTURE_MIN_FILTER,i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]])i.texParameteri(i.TEXTURE_2D,C,O);return i.bindFramebuffer(i.FRAMEBUFFER,A),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0),{tex:T,fb:A,w:b,h:S}}function m(b){i.deleteTexture(b.tex),i.deleteFramebuffer(b.fb)}function x(b,S){if(!(b===c&&S===h)){if(u&&(i.deleteFramebuffer(u),i.deleteRenderbuffer(d),i.deleteRenderbuffer(f),m(p),y.forEach(m)),c=b,h=S,u=i.createFramebuffer(),d=i.createRenderbuffer(),f=i.createRenderbuffer(),i.bindFramebuffer(i.FRAMEBUFFER,u),i.bindRenderbuffer(i.RENDERBUFFER,d),i.renderbufferStorageMultisample(i.RENDERBUFFER,l,i.RGBA16F,b,S),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,d),i.bindRenderbuffer(i.RENDERBUFFER,f),i.renderbufferStorageMultisample(i.RENDERBUFFER,l,i.DEPTH_COMPONENT24,b,S),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,f),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("HDR scene target");p=g(b,S),y=Array.from({length:e},(T,A)=>g(Math.max(1,b>>A+1),Math.max(1,S>>A+1))),i.activeTexture(i.TEXTURE0)}}function _(b,S,T){i.bindFramebuffer(i.FRAMEBUFFER,S.fb),i.viewport(0,0,S.w,S.h),i.bindTexture(i.TEXTURE_2D,b.tex),i.uniform2f(o.texel,1/b.w,1/b.h),i.uniform1f(o.cut,T),i.drawArrays(i.TRIANGLES,0,3)}return{begin(b,S){x(b,S),i.bindFramebuffer(i.FRAMEBUFFER,u)},end(b){if(i.bindFramebuffer(i.READ_FRAMEBUFFER,u),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,p.fb),i.blitFramebuffer(0,0,c,h,0,0,c,h,i.COLOR_BUFFER_BIT,i.NEAREST),i.disable(i.DEPTH_TEST),i.disable(i.BLEND),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.bindVertexArray(s),i.activeTexture(i.TEXTURE0+t),b){i.useProgram(n),i.uniform1i(o.src,t),_(p,y[0],.92);for(let S=1;S<e;S++)_(y[S-1],y[S],0);i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE);for(let S=e-1;S>0;S--)_(y[S],y[S-1],0);i.disable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,c,h),i.useProgram(r),i.uniform1i(o.scene,t),i.uniform1i(o.glow,t+1),i.uniform1f(o.strength,b?.16:0),i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,p.tex),i.activeTexture(i.TEXTURE0+t+1),i.bindTexture(i.TEXTURE_2D,y[0].tex),i.drawArrays(i.TRIANGLES,0,3),i.activeTexture(i.TEXTURE0)}}}var BM=`#version 300 es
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
}`,zM=`#version 300 es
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
}`;function Km(i,e,t,n,r){function s(re,pe){let k=i.createProgram();for(let[X,te]of[[i.VERTEX_SHADER,re],[i.FRAGMENT_SHADER,pe]]){let ne=i.createShader(X);if(i.shaderSource(ne,te),i.compileShader(ne),!i.getShaderParameter(ne,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(ne));i.attachShader(k,ne)}if(i.linkProgram(k),!i.getProgramParameter(k,i.LINK_STATUS))throw Error(i.getProgramInfoLog(k));return k}let a=s(BM,zM),o=Zl(),l=qm(i,s,o),c=Ym(i,s),h=new Float32Array(9);i.useProgram(a);let u={};for(let re of"skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight skyShade skyTex toWorld eye cityDepth jetDepth lightProj".split(" "))u[re]=i.getUniformLocation(a,re);let d=i.TEXTURE_2D,f=re=>i.bindTexture(d,re),p=i.getExtension("EXT_texture_filter_anisotropic"),y=p?Math.min(8,i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1;function g(re,pe,k,X=!1,te=!0){let ne=i.createTexture();f(ne),i.texImage2D(d,0,i.RGBA,re,pe,0,i.RGBA,i.UNSIGNED_BYTE,k);for(let ge of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,ge,X?i.REPEAT:i.CLAMP_TO_EDGE);return i.texParameteri(d,i.TEXTURE_MIN_FILTER,te?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(d,i.TEXTURE_MAG_FILTER,i.LINEAR),te&&(i.generateMipmap(d),p&&i.texParameterf(d,p.TEXTURE_MAX_ANISOTROPY_EXT,y)),ne}let m=t.map(({w:re,h:pe,p:k},X)=>g(re,pe,new Uint8Array(e,k,re*pe*4),[4,5,6,13,14].includes(X)));i.activeTexture(i.TEXTURE5),f(i.createTexture()),i.texImage2D(d,0,i.R8,o.size,o.size,0,i.RED,i.UNSIGNED_BYTE,o.shade),i.generateMipmap(d),i.texParameteri(d,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR);for(let re of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,re,i.CLAMP_TO_EDGE);i.uniform1i(u.skyShade,5),i.activeTexture(i.TEXTURE7),f(m[0]),i.uniform1i(u.skyTex,7),i.activeTexture(i.TEXTURE0);let x=g(192,64,null,!1,!1),_=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,_),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,d,x,0);let b=i.createRenderbuffer();if(i.bindRenderbuffer(i.RENDERBUFFER,b),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT24,192,64),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("mirror buffer");i.bindFramebuffer(i.FRAMEBUFFER,null);let S=$m(i);["skin","grass","rock","noiseMap","mirrorView"].forEach((re,pe)=>{i.uniform1i(u[re],pe),i.activeTexture(i.TEXTURE0+pe),f([m[0],m[4],m[5],m[6],x][pe])}),i.activeTexture(i.TEXTURE0),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA);let T=new Map,A=i.createVertexArray();function C(re,pe){i.bindBuffer(re,i.createBuffer()),i.bufferData(re,pe,i.STATIC_DRAW)}function O(re,pe,k,X,te){let ne=i.createVertexArray(),ge=te===3||te===1||te===2;i.bindVertexArray(ne);let ve=new Uint32Array(e,k,X*4),q=new Float32Array(e,re,5*pe);if(ge){let ie=new Uint32Array(X*3);for(let P=0;P<X*3;P++)ie[P]=ve[P+Math.floor(P/3)];C(i.ARRAY_BUFFER,q),C(i.ELEMENT_ARRAY_BUFFER,ie)}else{let ie=new ArrayBuffer(X*72),P=new Float32Array(ie),qe=new Uint32Array(ie);for(let ye=0,ue=0;ye<ve.length;ye+=4)for(let ce=ye;ce<ye+3;ce++){let Oe=5*ve[ce];for(let Te=0;Te<5;Te++)P[ue++]=q[Oe+Te];qe[ue++]=ve[ye+3]}if(te===13){let ye=new Float32Array(3*pe);for(let ce=0;ce<ve.length;ce+=4){let Oe=ve[ce]*5,Te=ve[ce+1]*5,E=ve[ce+2]*5,M=q[Te]-q[Oe],F=q[Te+1]-q[Oe+1],G=q[Te+2]-q[Oe+2],K=q[E]-q[Oe],j=q[E+1]-q[Oe+1],xe=q[E+2]-q[Oe+2],oe=F*xe-G*j,be=G*K-M*xe,Je=M*j-F*K,fe=1/(Math.hypot(oe,be,Je)||1);for(let we=ce;we<ce+3;we++){let he=ve[we]*3;ye[he]+=oe*fe,ye[he+1]+=be*fe,ye[he+2]+=Je*fe}}let ue=new Float32Array(X*9);for(let ce=0,Oe=0;ce<ve.length;ce+=4)for(let Te=ce;Te<ce+3;Te++){let E=ve[Te]*3,M=1/(Math.hypot(ye[E],ye[E+1],ye[E+2])||1);ue[Oe++]=ye[E]*M,ue[Oe++]=ye[E+1]*M,ue[Oe++]=ye[E+2]*M}C(i.ARRAY_BUFFER,ue),i.enableVertexAttribArray(3),i.vertexAttribPointer(3,3,i.FLOAT,!1,12,0)}C(i.ARRAY_BUFFER,new Uint8Array(ie)),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20)}i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,ge?20:24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,ge?20:24,12);let de={vao:ne,idx:ge};return T.set(k,de),de}let v=s(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 void main(){
  vec2 p=position.xz-(position.y-9.)*vec2(1.27365,-.47804);
  gl_Position=vec4((p-vec2(-340.,1040.))/vec2(512.,1536.),1.-position.y/64.,1.);
 }`,`#version 300 es
 precision highp float;
 void main(){}`);i.useProgram(v);let w=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,w),i.activeTexture(i.TEXTURE8);let B=i.createTexture();f(B),i.texImage2D(d,0,i.DEPTH_COMPONENT16,1024,3072,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let re of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,re,i.CLAMP_TO_EDGE);for(let re of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(d,re,i.LINEAR);if(i.texParameteri(d,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(d,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,d,B,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Shadow atlas");i.enable(i.DEPTH_TEST),i.viewport(0,0,1024,3072),i.clear(i.DEPTH_BUFFER_BIT);for(let{a:re,count:pe,b:k,n:X,mode:te}of[r.city,r.palms,r.trees]){let ne=O(re,pe,k,X,te);i.bindVertexArray(ne.vao),i.drawArrays(i.TRIANGLES,0,X*3)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.deleteFramebuffer(w),i.deleteProgram(v),i.useProgram(a),i.uniform1i(u.cityDepth,8),i.activeTexture(i.TEXTURE0);let D=s(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 uniform mat4 xform;
 void main(){gl_Position=xform*vec4(position,1.);}`,`#version 300 es
 precision highp float;
 void main(){}`),U=i.getUniformLocation(D,"xform"),N=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,N),i.activeTexture(i.TEXTURE9);let L=i.createTexture();f(L),i.texImage2D(d,0,i.DEPTH_COMPONENT16,512,512,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let re of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,re,i.CLAMP_TO_EDGE);for(let re of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(d,re,i.LINEAR);if(i.texParameteri(d,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(d,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,d,L,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Airframe depth map");i.bindFramebuffer(i.FRAMEBUFFER,null),i.uniform1i(u.jetDepth,9),i.activeTexture(i.TEXTURE0);let Y=i.createVertexArray(),V=i.createBuffer();i.bindVertexArray(Y),i.bindBuffer(i.ARRAY_BUFFER,V),i.bufferData(i.ARRAY_BUFFER,4*Zs*72,i.DYNAMIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,24,12),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20);let Z=new Float32Array(4*Zs*18),$=new Uint32Array(Z.buffer),ae=!1;return{start(re,pe,k,X,te,ne=!1){i.activeTexture(i.TEXTURE4),f(ne?m[0]:x),i.activeTexture(i.TEXTURE0),ne||!S?i.bindFramebuffer(i.FRAMEBUFFER,ne?_:null):S.begin(re,pe),i.viewport(0,0,re,pe),i.useProgram(a),i.disable(i.BLEND),ae=!1,i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),h.set([n[0],n[1],n[2],n[4],n[5],n[6],n[8],n[9],n[10]]),i.uniformMatrix3fv(u.toWorld,!1,h),i.uniform3f(u.eye,n[12],n[13],n[14]),i.uniform2f(u.lens,2*k/re,2*k/pe),i.uniformMatrix4fv(u.matrix,!1,n),i.uniform1i(u.mode,-1),i.uniform1f(u.clock,X),i.uniform1f(u.height,te);let ge=ve=>n[ve]*.754+n[ve+1]*.592-n[ve+2]*.283;i.uniform3f(u.sunlight,ge(0),ge(4),ge(8)),f(m[0]),i.bindVertexArray(A),i.drawArrays(i.TRIANGLES,0,3),i.enable(i.DEPTH_TEST)},capture(){},jetShadow(re,pe){i.bindFramebuffer(i.FRAMEBUFFER,N),i.useProgram(D),i.viewport(0,0,512,512),i.enable(i.DEPTH_TEST),i.enable(i.POLYGON_OFFSET_FILL),i.polygonOffset(1.4,1),i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT);for(let[{a:k,count:X,b:te,n:ne,mode:ge},ve]of pe){let q=T.get(te)||O(k,X,te,ne,ge);i.bindVertexArray(q.vao),i.uniformMatrix4fv(U,!1,re.clone().multiply(ve).elements),i.drawArrays(i.TRIANGLES,0,ne*3)}i.disable(i.POLYGON_OFFSET_FILL),i.useProgram(a),i.uniformMatrix4fv(u.lightProj,!1,re.elements)},clouds(re,pe,k,X){i.enable(i.BLEND),i.depthMask(!1),ae=!0,i.bindVertexArray(A),l(re,pe,k,X),i.useProgram(a)},canopyRain(re,pe,k,X,te){te<=0||(i.enable(i.BLEND),i.depthMask(!1),ae=!0,i.disable(i.DEPTH_TEST),i.bindVertexArray(A),c(re,pe,k,X,te),i.enable(i.DEPTH_TEST),i.useProgram(a))},finish(re){S?.end(re)},draw(re,pe,k,X,te,ne,ge,ve=!1){let q;if(ve){let ie=new Uint32Array(e,k,4*X),P=new Float32Array(e,re,5*pe);for(let qe=0,ye=0;qe<X*4;qe+=4)for(let ue=qe;ue<qe+3;ue++){let ce=ie[ue]*5;Z[ye]=P[ce],Z[ye+1]=P[ce+1],Z[ye+2]=P[ce+2],Z[ye+3]=P[ce+3],Z[ye+4]=P[ce+4],$[ye+5]=ie[qe+3],ye+=6}i.bindBuffer(i.ARRAY_BUFFER,V),i.bufferSubData(i.ARRAY_BUFFER,0,new Uint8Array(Z.buffer,0,X*72)),q={vao:Y,idx:!1}}else q=T.get(k)||O(re,pe,k,X,te);let de=te>=7&&te<=9;de!==ae&&(ae=de,i.depthMask(!de),de?i.enable(i.BLEND):i.disable(i.BLEND)),te===1||te===2?i.enable(i.SAMPLE_ALPHA_TO_COVERAGE):i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.uniformMatrix4fv(u.matrix,!1,n),i.uniform1i(u.mode,te),i.uniform2f(u.lighting,ne,ge),f(m[te]||m[0]),i.bindVertexArray(q.vao),q.idx?i.drawElements(i.TRIANGLES,X*3,i.UNSIGNED_INT,0):i.drawArrays(i.TRIANGLES,0,X*3)}}}var Ot=(i,e,t,n=255)=>Math.floor(Ze(i,0,255))|Math.floor(Ze(e,0,255))<<8|Math.floor(Ze(t,0,255))<<16|n<<24,xt=(i,e)=>Ot((i&255)*e,(i>>8&255)*e,(i>>16&255)*e),Ae=i=>Ot(i>>16,i>>8&255,i&255),It=class{constructor(){this.v=[],this.t=[]}point(e,t,n,r=0,s=0){return this.v.push(e,t,n,r,s),this.v.length/5-1}tri(e,t,n,r){this.t.push(e,t,n,r)}quad(e,t,n,r,s){this.tri(e,t,n,s),this.tri(n,r,e,s)}grid(e,t,n,r=-1){let s=this.v.length/5;for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){let l=o/e,c=a/t,h=n(l,c,o,a),u=this.point(...h,...h.length===3?[l,c]:[]);a&&o&&this.quad(u-e-2,u-e-1,u,u-1,typeof r=="function"?r(l,c,o,a):r)}return this}face(e,t,n,r,s,a=1){this.quad(this.point(...e,0,0),this.point(...t,a,0),this.point(...n,a,a),this.point(...r,0,a),s)}box(e,t,n,r,s,a,o){let l=e-r/2,c=e+r/2,h=n-a/2,u=n+a/2,d=t-s/2,f=t+s/2;this.face([l,f,h],[c,f,h],[c,f,u],[l,f,u],o),this.face([l,d,h],[c,d,h],[c,d,u],[l,d,u],xt(o,.38)),this.face([l,f,h],[l,f,u],[l,d,u],[l,d,h],xt(o,.48)),this.face([c,f,h],[c,f,u],[c,d,u],[c,d,h],xt(o,.94)),this.face([l,f,u],[c,f,u],[c,d,u],[l,d,u],xt(o,.69)),this.face([l,f,h],[c,f,h],[c,d,h],[l,d,h],xt(o,.79))}bake(e,t=0){let n=e.reserve(this.v.length*4),r=e.reserve(this.t.length*4);if(!n||!r||this.v.length>16e5)throw Error("Scene buffer full");return new Float32Array(e.memory.buffer,n,this.v.length).set(this.v),new Uint32Array(e.memory.buffer,r,this.t.length).set(this.t),{a:n,b:r,count:this.v.length/5,n:this.t.length/4,mode:t}}};function $l(i,e,t=!1){for(let n=0;n<i.v.length;n+=5){let r=i.v[n],s=i.v[n+1],a=i.v[n+2];i.v[n+3]=(t?s:r+.19*s)*.118+.39,i.v[n+4]=a*.117+.45}return i.bake(e,13)}function Ii(i,e,t,n=24,r=0,s=0){i.grid(n,e.length-1,(a,o,l,c)=>{let[h,u,d,f,p=r]=e[c],y=2*vt*a;return[p+u*Math.sin(y),f+d*Math.cos(y),h]},(a,o,l,c)=>{let h=(l-.5)*vt*2/n,u=xt(t,(.77+.142*Math.cos(h)+.045*Math.sin(h)+.026*Math.cos(2*h)+c%2*.021)*(s&&l%2?.74:1));return t===Ae(4813190)?u&16777215|1711276032:u})}function Kl(i,e,t,n=.12){let r=e.map(([s,a,o])=>[s,a-n,o]);for(let s=1;s<e.length-1;s++)i.tri(...[e[0],e[s],e[s+1]].map(a=>i.point(...a)),t),i.tri(...[r[0],r[s],r[s+1]].map(a=>i.point(...a)),xt(t,.59));for(let s=0;s<e.length;s++){let a=(s+1)%e.length;i.face(e[s],e[a],r[a],r[s],xt(t,.72))}}function ud(i,e){let t=new It,n=new It,r=[],s=[],a=[],o=[],l=Ae(e?11976643:10267065),c=Ae(2372420),h=Ae(5920082),u=Ae(e?16760360:14357035),d=e?.915:1,f=e?6.6:9.55,p=e?.93:1.55;Ii(n,[[-10.6*d,.024,.024,-.1],[-9.5*d,.34,.32,-.05],[-8.3*d,.59,.56,0],[-7.6*d,.68,.67,0],[-6,.81,.82,.02],[-4,.91,.92,0],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32),Ii(n,[[-8.2,.06,.02,.57],[-7,.56,.14,.67],[-4,.78,.24,.87],[-2.2,.49,.2,.99],[-1.4,.15,.09,1]],c),Ii(n,[[-7.36,.1,.04,.79],[-6.85,.45,.48,.87],[-6.2,.61,.7,.87],[-5.65,.635,.77,.88],[-4.5,.65,.76,.9],[-3.65,.61,.66,.94],[-2.65,.44,.49,.97],[-1.85,.1,.1,1.08]],Ae(4813190),32);for(let[y,g,m]of[[-6.3,.61,.71],[-4.72,.66,.77],[-3.1,.56,.58]])Ii(n,[[y-.045,g,m,.91],[y+.045,g,m,.91]],c);n.box(0,1.68,-5.7,.07,.02,.91,Ae(15005439));for(let y of[-1,1]){let x=function(U,N,L=0){return[g+y*(.15+N*(e?.39:.18)+L),N,U]},g=y*p;Ii(n,[[-3.4,.69,.58,-.38,g*.95],[-2.95,.84,.76,-.38,g],[0,.96,.96,-.24,g],[3,.95,.94,-.15,g],[5.5,.86,.92,-.13,g],[6.4,.8,.82,-.1,g],[7,.76,.78,-.1,g]],l),n.box(g,-.37,-3.4,1.43,1.38,.71,l),n.box(g,-.37,-3.77,1.24,1.13,.05,Ae(1120034)),Ii(n,[[6.2,.82,.84,-.09],[6.5,.85,.85,-.09],[7.25,.78,.78,-.09],[7.55,.8,.8,-.09],[8.25,.635,.635,-.09],[8.26,.575,.575,-.09]],h,32,g,1),Ii(n,[[8.22,.58,.58,-.09],[8.26,.55,.55,-.09],[8.27,0,0,-.09]],Ae(2299925),32,g);let m=new It,_=[x(2.1,.5),x(5.77,4.32),x(7.7,4.37),x(6.76,.49)];m.face(..._,xt(l,.7));let b=[x(2.1,.5,-.106),x(5.77,4.32,-.081),x(7.7,4.37,-.081),x(6.76,.49,-.106)];m.face(...b,c);for(let U=0;U<4;U++)m.face(_[U],_[(U+1)%4],b[(U+1)%4],b[U],xt(l,.69));m.face(x(2.77,1.15,.01),x(5.8,4.22,.01),x(7.59,4.26,.01),x(6.84,1.3,.01),c);for(let U of[-.113,.018])m.face(x(5.42,3.8,U),x(5.77,4.33,U),x(7.73,4.38,U),x(7.6,3.85,U),u),m.face(x(3.83,2.1,U),x(4.05,2.34,U),x(7.41,3.63,U),x(7.39,3.44,U),u),m.face(x(3.68,1.91,U),x(3.79,2.01,U),x(7.4,3.35,U),x(7.38,3.24,U),Ae(16448250));for(let U of[-.118,.022]){let N=(L,Y)=>x(L,Y,U);m.face(N(5,2.38),N(5.48,3.56),N(5.83,3.58),N(5.33,2.4),Ae(16773598)),m.face(N(5.6,2.58),N(6,3.54),N(6.34,3.54),N(5.93,2.57),Ae(16773598))}o.push($l(m,i,!0)),Kl(n,[[(p+.72)*y,.15,4.1],[4.87*y,-.25,7.3],[4.91*y,-.24,8.5],[(p+.7)*y,.04,8.54],[(p+.57)*y,.02,7.4]],xt(l,.86)),Kl(n,[[.5*y,.42,e?-6.5:-5.2],[y*(e?2.45:3.88),.51,.3],[3.1*y,.35,4.4],[.5*y,.37,4]],xt(l,.94));let S=new It,T=f-2.1,A=e?2.36:2.55,C=A+1.51;Kl(S,[[0,.47,-.74],[y*T,.27,A],[y*T,.27,C],[y*T*.23,.42,3.73],[0,.45,4.26]],l,.15),S.face([0,.48,-.75],[y*T,.28,A],[y*T,.28,A+.14],[0,.48,-.45],xt(l,.76)),S.face([y*.3,.48,3.15],[y*(T-.12),.29,C-.48],[y*(T-.12),.29,C-.38],[y*.3,.48,3.24],xt(l,.51)),S.face([y*(T-.37),.31,A-.09],[y*T,.29,A],[y*T,.29,C],[y*(T-.37),.31,C-.02],u),S.box(y*T,.22,A+.48,.1,.08,.28,Ae(y>0?1179520:16720384));for(let U of[.42,.69,.88]){let N=Math.abs(U);S.face([y*T*N,.54-N*.2,-.68+N*3.29],[y*T*(N+.006),.54-N*.2,-.68+N*3.29],[y*T*(N+.006),.54-N*.2,3.32+N*.28],[y*T*N,.54-N*.2,3.32+N*.28],xt(l,.54))}let O=(U,N,L,Y,V,Z,$=.065)=>{let ae=re=>.475-.2*re/T+$;S.face([y*U,ae(U),N],[y*L,ae(L),Y],[y*L,ae(L),Y+V],[y*U,ae(U),N+V],Z)};for(let U=0;U<3;U++)O(.78+U*.23,.8+U*.11,.975+U*.23,.87+U*.11,.075,Ae(14994562));O(.48,2.77,T-.2,C-.67,.029,Ae(3622227)),O(.37,2.86,T-.2,C-.58,.024,Ae(12830403));for(let U=0;U<5;U++){let N=.14+U*.152;O(T*N,-.34+3.28*N,T*(N+.13),-.34+3.28*(N+.13),.04,Ae(3753561))}for(let U=0;U<3;U++)O(T-1.43+U*.16,A-.41,T-1.32+U*.16,A-.353,.058,Ae(3422779));let v=T*.6,w=e?2.36:2.39;O(v-.95,w-.13,v+.95,w-.13,.26,Ae(3621712),.076);for(let[U,N,L,Y]of[[.46,.46,.085,3490640],[.345,.135,.094,14409947]]){let V=S.point(y*v,.475-.2*v/T+L,w),Z=[];for(let $=0;$<10;$++){let ae=$*vt/5,re=$%2?N:U,pe=v+Math.sin(ae)*re;Z.push(S.point(y*pe,.475-.2*pe/T+L,w-Math.cos(ae)*re))}for(let $=0;$<10;$++)S.tri(V,Z[$],Z[($+1)%10],Ae(Y))}r.push($l(S,i));for(let[U,N]of[[6.56,.848],[7.34,.807],[7.62,.8],[8.18,.679]])Ii(n,[[U,N,N,-.09],[U+.062,N-.003,N-.003,-.09]],Ae(3157297),32,g);for(let U=0;U<24;U++){let N=(Y,V,Z)=>[g+Math.sin(Y)*V,-.09+Math.cos(Y)*V,Z],L=U*vt/12;n.face(N(L,.841,7.53),N(L+.232,.841,7.53),N(L+.224,.66,8.26),N(L+.018,.66,8.26),xt(h,.83+.27*Math.cos(L)))}let B=new It;Ii(B,[[8.26,.545,.545,-.09],[8.29,.438,.438,-.09]],Ae(14897172),30,g),Ii(B,[[8.29,.42,.42,-.09],[8.3,.22,.22,-.09],[8.31,0,0,-.09]],Ae(11808785),30,g);for(let U=0;U<22;U++){let N=(Y,V)=>[g+Math.sin(V)*Y,-.09+Math.cos(V)*Y,8.319],L=U*2*vt/22;B.face(N(.408,L),N(.408,L+.083),N(.09,L+.13),N(.09,L),Ae(15099166))}s.push(B.bake(i));let D=new It;Ii(D,[[-2,.01,.01,0],[-1.56,.127,.127,0],[1.54,.127,.127,0],[1.63,.085,.085,0]],Ae(16184811),10),D.box(0,0,1.19,.7,.03,.44,c),D.box(0,0,1.18,.03,.63,.4,c),a.push(D.bake(i))}Ii(t,[[-3.9,.75,.9,.03],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32);for(let y of[-1,1]){Ii(t,[[-2.8,.85,.77,-.32],[0,.96,.96,-.24],[3,.95,.94,-.15],[5.5,.86,.92,-.13],[6.4,.8,.82,-.1],[7.2,.74,.72,-.1]],l,24,p*y),Kl(t,[[.5*y,.42,-3.6],[y*(e?2.45:3.88),.51,.3],[3.1*y,.35,4.4],[.5*y,.37,4]],xt(l,.94));for(let g of[t,n]){g.face([.14*y,1.043,-1.7],[.55*y,.925,-1.55],[.6*y,.852,2],[.13*y,.86,2],xt(l,.85));for(let m=0;m<7;m++){let x=1.45+m*.155;g.face([1.13*y,.769,x],[1.77*y,.813,x],[1.77*y,.813,x+.073],[1.13*y,.769,x+.073],xt(l,.38))}g.box(.64*y,.875,-1.28,.074,.07,2.74,xt(l,.86)),g.box(.788*y,.724,3.54,.063,.071,3.23,xt(l,.62)),g.box(.16*y,.69,4.9,.055,.052,1.6,c)}}return{back:$l(t,i),body:$l(n,i),engines:s,w:r,tail:o,missiles:a,span:f,d:p}}function Jm(i,e,t){let n=[],r=On(322),s=Ae(15065814);for(let p=0;p<16;p++)for(let y=0;y<16;y++){let g=p*32-256,m=y*32-256,x=new It,_=0,b=0;for(let C=0;C<=32;C++)for(let O=0;O<=32;O++){let v=e[Math.min(511,g+O+256)*512+Math.min(511,m+C+256)]/8;_=Math.max(_,v),b=Math.min(b,v)}let S=_===0?2:32;x.grid(S,S,(C,O,v,w)=>{let B=v*(32/S)+m,D=w*(32/S)+g;return[B*62.5,Math.max(0,e[Math.min(511,D+256)*512+Math.min(511,B+256)]/8),D*62.5,(B+256)/512,(D+256)/512]});let T=x.bake(i,3),A=T;if(S>4){let C=new It,O=S+1;for(let v=0;v<S;v+=4)for(let w=0;w<S;w+=4){let B=v+O*w,D=B+2+2*O;for(let U=0;U<4;U++){let N=B+U;w||C.tri(N,N+1,D,-1),w+4===S&&C.tri(N+4*O+1,N+4*O,D,-1),v||C.tri(B+(U+1)*O,B+U*O,D,-1),v+4===S&&C.tri(B+U*O+4,B+(U+1)*O+4,D,-1)}w&&C.tri(B,B+4,D,-1),v&&C.tri(B+4*O,B,D,-1),w+4<S&&C.tri(B+4*O+4,B+4*O,D,-1),v+4<S&&C.tri(B+4,B+4*O+4,D,-1)}A={...T,b:i.reserve(C.t.length*4),n:C.t.length/4},new Uint32Array(i.memory.buffer,A.b,C.t.length).set(C.t)}n.push({p:Le(m*62.5+1e3,_*.5,g*62.5+1e3),radius:Math.hypot(1415,_*.5),m:T,lod:A})}let a=On(5335),o=new It,l=new It,c=new It,h=new It,u=new It;function d(p,y,g,m,x=5462883,_=9.6){h.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([b,S])=>h.point(p+b*g/2,_,y+S*m/2,(p+b*g/2)*.041,(y+S*m/2)*.041)),Ae(x))}function f(p,y,g,m,x,_=s){let b=t(p,y);o.box(p,b+m/2,y,g,m,x,_);let S=p-g/2,T=y+x/2,A=b+m,C=a();if(d(p,y,g-.44,x-.44,m>48?15328727:C<.18?10706497:C<.37?9016986:C<.62?13944223:13223355,A+.13),m<48&&C>.42)for(let O=0;O<3;O++){let v=p+g*.17+O*1.98;o.box(v,A+.34,y-x*.25,1.88,.28,4.35,Ae(13619923)),o.box(v,A+.51,y-x*.25,1.7,.15,4.18,Ae(2639194))}if(m>12){for(let O=0;O<4;O++)o.box(p-g*.33+O*2.15,A+.69,y+x*.33,1.62,1.13,1.29,Ae(12040632));o.box(p-g*.37,A+2.6,y,.143,5,.143,Ae(7829625))}for(let O of[-1,1])o.box(p+O*(g*.5-.25),A+.32,y,.44,.69,x,xt(_,1.07));o.box(p,A+.55,y+x*.19,g*.138,1.32,x*.23,xt(_,.85)),o.box(p,A+1.23,y+x*.19,g*.11,.092,x*.18,Ae(5464169)),o.box(p-g*.27,A+.44,y-x*.27,3,1.12,2.71,Ae(10921636)),l.face([S+.08,b+.54,T],[S+.08,b+.54,T-x],[S-m*.98,b+.54,T-x+m*.45],[S-m*.98,b+.54,T+m*.45],Ot(8,19,32,115));for(let O of[-1,1])o.box(p+O*(g*.5+.09),b+2.1,y,.23,1.94,x*.84,Ae(2506320)),o.box(p,b+2.1,y+O*(x*.5+.08),g*.88,1.96,.21,Ae(2702665));if(l.face([S,b+.6,T],[S+g,b+.6,T],[S+g-m*.98,b+.6,T+m*.45],[S-m*.98,b+.6,T+m*.45],Ot(8,19,32,115)),m>12){for(let O=4;O<m-1;O+=3.8)if(o.box(p,b+O,y,g+.26,m>48?2.24:1.75,x+.26,Ae(m>48?9280420:5665672)),m>48)for(let v of[-1,1])o.box(p+v*(g*.5+.08),b+O-1.42,y,.87,.49,x+.95,Ae(16777195)),o.box(p,b+O-1.42,y+v*(x*.5+.08),g+.75,.49,.87,Ae(16777195));o.box(p,b+m+.6,y,g*.23,1.3,x*.4,xt(_,.83));for(let O of[-1,1]){for(let v=-x/2+.5;v<=x/2;v+=4.2)o.box(p+O*(g/2+.17),b+m/2,y+v,.34,m,.59,_);for(let v=-g/2+.5;v<=g/2;v+=4.8)o.box(p+v,b+m/2,y+O*(x/2+.14),.74,m,.34,_);m>48&&(o.box(p+O*(g*.5-.05),b+m/2,y-.5*x+.7,1.4,m+1.8,2.3,Ae(16770979)),o.box(p,b+m-2.7,y+O*(x*.5+.47),g+1.4,4.65,.88,Ae(15525590)),o.box(p,b+m-2.1,y+O*(x*.5+1),6,1.72,.24,Ae(12606518)))}}}d(-602,1040,68,2820,8814192,9.3),d(-602,1040,62,2820,4277322),d(-507,1040,18,2730,6251106,9.4);for(let p of[-280,40,630,1040,1530,1970,2350])d(-546,p,79,18,6448488,9.46),d(-545,p,77,.43,16234569,9.68);d(-507,1040,.55,2722,16703327,9.75);for(let p of[-1,1]){d(-602+8*p,1080,4.5,2420,3751491,9.72);for(let y=0;y<3;y++)for(let g of[-1,1])d(-602+17*p,1040+g*(1090-y*156),y===0?6:3,y===0?51:26,15855851,9.92)}for(let p of[40,640,1530,2050]){d(-457,p,76,275,10329236,9.24);for(let y=-1;y<=1;y++){let g=p+78*y;o.box(-445,15,g,41,12,51,Ae(10923694)),o.box(-465.7,14,g,.8,10,46,Ae(3425878)),o.box(-445,21.13,g,42,.61,52,Ae(y===0?10332845:14275524));for(let m=0;m<4;m++)o.box(-445,21.52,g-19+m*12,32,.31,2,Ae(6321281));d(-479,g,22,.58,16765776,9.8)}}for(let p=-325;p<2390;p+=68)d(-602,p,2.6,33,16777215,9.83);for(let p=-1;p<=1;p+=2){d(-602+p*29,1040,.9,2800,16181665,10);for(let y=0;y<6;y++)d(-602+p*(3+4*y),2370,2,45,16777215,9.9)}for(let p=0;p<3;p++){let y=-391+128*p;d(y,1100,18,2540,11250082,9.3),d(y,1100,14,2540,6579818,9.7);for(let g=-145;g<2350;g+=17)d(y,g,.22,6,16772533,9.94);for(let g=0;g<15;g++){let m=-145+175*g;d(-240,m,500,12,7303283,9.81),d(y+36,m+87,46,149,10131856,9.22);for(let x=0;x<8;x++){let _=y+11,b=m+15+x*6;if(d(_,b,6,.26,16116682,9.8),(p+x)%3===1)continue;let S=Ae([15067099,11546400,1588824,1909028,2132864,11582660][(x+p)%6]);o.box(_,10.36,b+2.1,4.7,1.2,2.4,S),o.box(_,11.02,b+2.1,2.7,.5,2.22,Ae(2307136)),o.box(_,11.32,b+2.1,1.78,.11,2.2,S)}for(let x=0;x<4;x++){let _=m+24+x*39;f(y+59,_,25+r()*39,4+r()**3*29,21+r()*10,xt(s,.68+r()*.32)),o.box(y+3,10.66,_,2,1.4,4,Ae([16138786,2648459,15658734][x%3]))}}}f(-35,1245,32,91,73),f(-33,1170,33,32,55),f(-31,1309,28,21,32);for(let p of[82,426,778,1245,1623,1950,2185]){d(6,p,57,79,14339510,10.01),d(8,p,25,54,16775917,10.1),d(8,p,22,51,1755097,10.17);for(let y=-3;y<=3;y++)o.box(26,10.42,p+y*8,3.8,.72,1.22,Ae(16773080)),o.box(30,11.58,p+y*8,.15,3,.15,Ae(5591371)),o.box(30,13.07,p+y*8,3.2,.26,3.2,Ae(y%2?15947318:16775633))}d(43,1100,3.8,2430,14204048,8.5),d(-65,1250,112,212,12696754,9.34);for(let p=0;p<3300;p++){let y=r()*3400-3350,g=r()*7400-3200;p<300&&(y=11+r()*69,g=r()*2500-150),p>=300&&p<725&&(y=-(p%3)*128-391+(p%2?9:-9),g=r()*2460-117);let m=t(y,g);if(m<3||p>=725&&y>-730&&y<10&&g>-320&&g<2500)continue;let x=6+r()*12;if(p<725){let T=m+x,A=u.point(y,T,g);u.tri(A,u.point(y+.3,m,g+.23),u.point(y-.3,m,g-.23),Ae(5783851)),u.tri(A,u.point(y+.22,m,g-.29),u.point(y-.22,m,g+.29),Ae(7361835));for(let C=0;C<11;C++){let O=2.4*C+p,v=Math.cos(O)*x*(.29+.17*r()),w=Math.sin(O)*x*(.29+.17*r()),B=u.point(y+.54*v+.18*w,T+x*.052,g+.54*w-.18*v),D=u.point(y+.54*v-.18*w,T+x*.052,g+.54*w+.18*v),U=u.point(y+v*.56,T+x*.129,g+w*.56),N=u.point(y+v,T-x*r()*.32,g+w),L=Ae([7312425,3627290,5993756,8623406][C%4]);u.quad(A,B,U,D,L),u.quad(U,B,N,D,xt(L,.66));let Y=y-x*.75,V=g+.34*x;l.tri(l.point(Y,m+.78,V),l.point(Y+v*.54-w*.21,m+.79,V+w*.54+v*.21),l.point(Y+v,m+.78,V+w),Ot(7,22,18,127))}l.face([y-.38,m+.79,g-.2],[y+.38,m+.79,g+.2],[y-x*.75+.38,m+.79,g+x*.34],[y-x*.75-.38,m+.79,g+x*.34],Ot(7,21,14,103));continue}let _=c.point(y,m+x,g),b=c.point(y+.8,m,g),S=c.point(y-.8,m,g);c.tri(_,b,S,Ae(7361835));for(let T=0;T<6;T++){let A=T*vt/3,C=Math.cos(A)*x*.44,O=Math.sin(A)*x*.44;c.tri(_,c.point(y+C,m+x*.68,g+O),c.point(y+C*.57+O*.38,m+x*1.08,g+O*.57-C*.38),Ae(T%2?4742945:6849328))}l.face([y-2,m+.55,g-2],[y+2,m+.55,g+2],[y-x+3,m+.55,g+5],[y-x-5,m+.55,g+2],Ot(12,21,14,100))}for(let p=0;p<910;p++){let y=-391+128*(p%3)+96,g=a()*2560-175,m=y+a()*19,x=g,_=t(m,x);if((x+145)%175<11||(x+145)%175>167||_<5||m>-59&&Math.abs(x-1245)<140)continue;let b=5+a()*11,S=2+a()*4,T=Ae([6787118,5338914,3297056,4749357,7572006][p%5]),A=c.point(m,_+.57*b,x);c.tri(A,c.point(m-.27,_,x+.25),c.point(m+.27,_,x-.25),Ae(6115384)),c.tri(A,c.point(m+.27,_,x+.25),c.point(m-.27,_,x-.25),Ae(6115384));for(let C=0;C<4;C++){let O=1.98*C+p,v=C?m+S*.62*Math.cos(O):m,w=C?x+S*.6*Math.sin(O):x,B=_+b*(C?.68+.12*a():.83),D=S*(C?.5+a()*.36:.85),U=c.point(v,B+.71*D,w),N=c.point(v,B-1.11*D,w),L=[];for(let Y=0;Y<8;Y++){let V=Y*vt*.25+p*.12,Z=D*(.75+a()*.48);L.push(c.point(v+Z*Math.cos(V),B+D*(.47*a()-.37),w+Z*Math.sin(V)))}for(let Y=0;Y<8;Y++){let V=.98+.14*Math.cos(Y*vt*.25+p*.12)-C*.075;c.tri(U,L[Y],L[(Y+1)%8],xt(T,V)),c.tri(N,L[Y],L[(Y+1)%8],xt(T,.6*V))}}}return{chunks:n,palms:u.bake(i),street:h.bake(i,14),city:o.bake(i,4),trees:c.bake(i,15),shadows:l.bake(i,9)}}var VM=Le(1,1,1),HM=Le(),Wi=(i,e=new yt,t=VM)=>new Ie().compose(i,e,t),Qm=i=>i-Math.floor(i);function GM(i){let e=On(196),t=new Float32Array(65536).map(()=>e());function n(o,l){let c=Math.floor(o)&255,h=Math.floor(l)&255,u=Qm(o),d=Qm(l),f=c+1&255,p=h+1&255;return u=u*u*(3-2*u),d=d*d*(3-2*d),hr(hr(t[c+256*h],t[f+256*h],u),hr(t[c+256*p],t[f+256*p],u),d)}function r(o,l){let c=0;for(let h=1;h<=64;h*=2)c+=(n(o*h,l*h)-.5)/h;return c}function s(o,l,c,h){let u=new Uint32Array(i.memory.buffer,i.texture(o,l,c),l*c);for(let d=0;d<c;d++)for(let f=0;f<l;f++)u[d*l+f]=h(f/l,d/c,f,d)}let a=new Float32Array(512*512);for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=l/512,h=o/512;a[l+512*o]=n(c*256,h*256)+.82*n(h*256,c*256)+1.4*n(c*256+h*256,h*256)}s(6,512,512,(o,l,c,h)=>{let u=a[(c+1&511)+h*512]-a[(c+511&511)+512*h],d=a[c+(h+1&511)*512]-a[c+(h+511&511)*512];return Ot(255*it(.28+r(o*5,l*6)*it(Math.min(o,l,1-o,1-l)*8)),128+u*104,128+d*104)}),s(14,512,512,(o,l,c,h)=>{let u=202+e()*22+r(18*o,18*l)*29+r(3*o,3*l)*21;return(c%128===0||h%128===0)&&(u-=36),Ot(u,u,u)}),s(7,512,256,(o,l)=>{let c=r(o*5,l*4),h=r(100+o*10,44+l*8),u=(o-.5)*2,d=(l-.55)*2,f=.73-u*u-d*d+.4*c+.24*h-.31*Math.abs(Math.sin(o*11))*Math.abs(d),p=Ze(259-l*82+38*h+45*c+26*u+17*f,160,255);return Ot(p,p+8,Math.min(255,p+22),Math.floor(it(f*3.2)*it((.94-l)*11)*it((1-Math.abs(u))*11)*it(l*11)*245))}),s(8,128,128,(o,l)=>{let c=Math.hypot(o-.5,l-.5)*2,h=it(1-c);return Ot(255,98+157*h,16+218*h**3,Math.floor(h**2*255))}),s(13,1024,1024,(o,l,c,h)=>{let u=c%128,d=(h+Math.floor(c/128)%2*57)%202,f=183+25*n(o*7,l*9)+28*r(o*11,l*11)+e()*13;return(u<2||d<2)&&(f*=.68),(u===3||d===3)&&(f+=27),((u===5||u===122)&&d%8<2||d===5&&u%8<2)&&(f*=.56),u>41&&u<85&&d>20&&d<73&&(d<23||u<44||u>81||d>70)&&(f*=.69),u>52&&u<76&&d>32&&d<43&&d%4<2&&(f*=.48),Ot(f,f,f)}),s(12,512,512,(o,l,c,h)=>{let u=c%64,d=h%80,f=28+e()*12,p=(Math.floor(h/80)*7+Math.floor(c/64)*11)%8;(u<3||d<3)&&(f=13),(u===4||d===4)&&(f=53),d>9&&d<15&&u%5>1&&u>14&&u<51&&(f=195);let y=Math.hypot(u-32,d-42);if(y<21&&(f=12),y<18&&(f=78-d*.7),y<15&&(f=25+e()*13),y<12&&Math.abs((u-32)*Math.cos(p)+(d-42)*Math.sin(p))<1.6&&(f=226),y>11&&y<14&&Math.sin(12*Math.atan2(d-42,u-32))>.75&&(f=178),(p===4||p===6||p===2)&&(u>9&&u<56&&d>20&&d<58&&(f=17),u>14&&u<53&&d>26&&d<51)){if(p===6&&d%4<1&&u%8>1)return Ot(30,182,117);if(p===4&&d%9<3&&u%10<7)return Ot(208,164,92);if(p===2&&u%12<9)return Ot(73,83,86)}return d>68&&d<72&&u>16&&u<48&&u%3&&(f=155),c<64&&y<14?Ot(169,28,21):Ot(f,f+4,f+8)}),s(11,512,512,(o,l,c,h)=>{let u=51+r(o*5,l*8)*28+e()*12-23*(o%.25<.013||l<.01);return c%128===9&&h%10<6&&(u+=67),(c%4===0||h%4===0)&&(u-=9),Ot(u*.84,u*.91,u*.72)})}var Ga=class{constructor(){this.yaw=this.pitch=this.zy=this.zp=0,this.zoom=1,this.desired=1,this.track=!0,this.override=0,this.chase=!1,this.orbitX=this.orbitY=0,this.z2=1,this.heading=new yt}center(e=!1){this.zy=this.zp=this.orbitX=this.orbitY=0,this.track=!1,this.override=0,e&&(this.desired=1)}swap(){this.chase=!this.chase;let e=this.desired;this.desired=this.zoom=this.z2,this.z2=e}step(e,t,n,r){let s=t.lookX||0,a=t.lookY||0;this.desired=Ze(this.desired*Math.exp((t.zoom||0)*r*1.6),1,4),this.zoom=Nn(this.zoom,this.desired,14,r);let o=r*2.7*n.look/this.zoom,l=Math.abs(s)+Math.abs(a)>.015;if(l?(this.override||(this.zy=this.yaw,this.zp=this.pitch),this.override=.86,this.zy+=s*o,this.zp=Ze(this.zp-a*o,-1.54,1.54)):this.override=Math.max(0,this.override-r),this.chase&&(this.orbitX+=s*o,this.orbitY=Ze(this.orbitY+a*o,-1.43,1.43),!this.override&&n.returnOrbit&&(this.orbitX=Nn(this.orbitX,0,3.8,r),this.orbitY=Nn(this.orbitY,0,3.8,r))),!this.override&&e.a.lock&&this.track){if(e.a.los){let u=js(e.a,e.b.p),d=Math.atan2(u.x,-u.z),f=Math.atan2(u.y,Math.hypot(u.x,u.z)),p=it((u.angleTo(Le(0,0,-1))/Ct*this.zoom-4)/12);p=p*p*(3-2*p),this.zy=d*p,this.zp=f*p}}else!this.override&&this.track&&!e.a.lock&&this.wasLocked&&(this.zy=this.zp=0);this.wasLocked=e.a.lock;let c=this.zy-this.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let h=l?22:n.follow;this.yaw+=Ze(c*(1-Math.exp(-r*h)),-r*4.6,r*4.6),this.pitch+=Ze((this.zp-this.pitch)*(1-Math.exp(-r*h)),-r*4.6,r*4.6),this.heading=Pt(this.pitch,-this.yaw,0)}};async function eg(i){let{instance:{exports:e}}=await WebAssembly.instantiate(await(await fetch("render.wasm?v=4")).arrayBuffer()),t=document.createElement("canvas"),n,r=e.memory.buffer,s=e,a=[];e={...s,texture(q,de,ie){let P=s.texture(q,de,ie);return a[q]={w:de,h:ie,p:P},P}};let o=["sky.png","cat.png","hornet.png","albedo.webp","grass.jpg","rock.jpg"];await Promise.all(o.map(async(q,de)=>{let ie=new Image;ie.src=q,await ie.decode();let P=document.createElement("canvas");P.width=ie.width,P.height=ie.height;let qe=P.getContext("2d");qe.drawImage(ie,0,0);let ye=qe.getImageData(0,0,P.width,P.height);new Uint8Array(r,e.texture(de,P.width,P.height),ye.data.length).set(ye.data)})),GM(e),e.prepare();let l=new Int16Array(await(await fetch("height.bin")).arrayBuffer()),c=Wm(l),h=Jm(e,l,c),u=[ud(e,0),ud(e,1)],d=new It;d.grid(40,22,(q,de)=>{let ie=(q-.5)*2.12,P=(.443-de)*1.193,qe=.64-.24*ie*ie+.06*(de>.53?1:0);return[ie*qe,P*qe,-qe]});let f=[d.bake(e,1),d.bake(e,2)],p=new It,y=new It;p.box(0,-.935,0,1.3,.14,2.4,Ae(1646376)),p.box(0,-.86,-.76,1.3,.51,.22,Ae(1514274));let g=new It;p.box(0,-.69,.99,1.14,.91,.33,Ae(2106417)),p.box(0,-.44,.65,.59,.62,.22,Ae(1053721)),g.face([-.255,-.16,.52],[.255,-.16,.52],[.255,-.71,.5],[-.255,-.71,.5],-1);for(let q of[-1,1]){let de=q*.56;p.box(de,-.61,.39,.18,.61,1.68,Ae(2434865)),p.box(de,-.29,.39,.13,.04,1.68,Ae(5066835)),p.box(de,-.26,.39,.083,.05,1.68,Ae(1251359)),p.box(q*.31,-.7,.03,.24,.14,.77,Ae(4344377));for(let ie=0;ie<28;ie++)p.box(de,-.23,.055*ie-.39,.013,.012,.014,Ae(12369088));g.face([q*.105,-.18,.49],[q*.18,-.18,.49],[q*.226,-.59,.48],[q*.151,-.59,.48],Ot(200,191,146)),p.box(.17*q,-.27,.477,.086,.055,.021,Ae(10265767)),p.box(.17*q,-.27,.455,.06,.026,.021,Ae(2435380)),y.face([q*.23,-.52,-.59],[q*.5,-.405,-.59],[q*.5,-.405,.34],[q*.23,-.53,.34],-1),y.face([q*.52,-.411,-.739],[0,-.411,-.739],[0,-.83,-.53],[q*.51,-.83,-.53],-1);for(let ie=0;ie<6;ie++){let P=q*(.046+ie*.067);p.box(P,-.465,-.625,.058,.021,.036,Ae(1645857)),p.box(P,-.467,-.601,.045,.013,.012,Ae(ie===1?11807522:3159875)),p.box(P,-.466,-.593,.028,.0025,.005,Ae(ie===1?16760403:11450029)),p.box(P+.021,-.469,-.596,.003,.003,.004,Ae(8949137))}}p.box(0,-.65,-.25,.04,.45,.04,Ae(5199449)),p.box(0,-.41,-.25,.082,.14,.083,Ae(1119516)),p.box(.018,-.34,-.21,.032,.03,.03,Ae(16459553));let m=p.bake(e,10),x=y.bake(e,12),_=g.bake(e,11),b=[],S=[];for(let q=0;q<8;q++){let de=new It().grid(1,1,(ie,P)=>[ie-.5,.5-P,0],(q+1)*31);S.push(de.bake(e,7)),b.push(de.bake(e,8))}let T=new Float32Array(r,e.matrix(),16),A=new Ie,C,O,v,w,B,D,U,N,L=!1,Y;function V(){if(Y)return;let{pixels:q,shade:de,size:ie}=Zl(),P=[],qe=new Uint8Array(r,a[6].p,512*512*4);for(let ce=0;ce<512;ce++)for(let Oe=0;Oe<512;Oe++)qe[4*(Oe+ce*512)]=de[Math.round(Oe*1.5)+ie*Math.round(ce*1.5)];let ye=new Uint32Array(r,s.texture(7,512,512),512*512),ue=new Uint32Array(r,a[7].p,512*256);for(let ce=0;ce<128;ce++)for(let Oe=0;Oe<256;Oe++)ye[ce*512+Oe]=ue[ce*1024+Oe*2];for(let ce=0;ce<=ln*2;ce++){let Oe=ce%2*256,Te=(ce>>1)*128,E=[];for(let j=0;j<8;j++){let xe=new It().grid(1,1,(oe,be)=>[oe-.5,.5-be,0,(Oe+1+oe*253)/511,(Te+1+be*125)/511],(j+1)*31);E.push(xe.bake(s,7))}if(ce===0){S=E;continue}P.push(E);let M=ce>ln,F=(ce-1)%ln*ti*jt*Pi;for(let j=0;j<128;j++)for(let xe=0;xe<256;xe++){let oe=0,be=0,Je=0,fe=xe*(ti-1)/255,we=Math.floor(fe),he=fe-we,De=Math.min(we+1,ti-1),Me=j*((M?Pi:jt)-1)/127,Be=Math.floor(Me),Fe=Me-Be,at=Math.min(Be+1,(M?Pi:jt)-1);for(let mt=0;mt<(M?jt:Pi);mt++){let $t=M?Be:Pi-1-mt,ot=M?jt-1-mt:jt-1-Be,ii=M?at:$t,Zi=M?ot:jt-1-at,wr=2*(F+we+ti*(ot+jt*$t)),Er=2*(F+we+ti*(Zi+jt*ii)),Di=(De-we)*2,ma=(q[wr]*(1-he)+q[wr+Di]*he)*(1-Fe)+(q[Er]*(1-he)+q[Er+Di]*he)*Fe,Co=(q[wr+1]*(1-he)+q[wr+Di+1]*he)*(1-Fe)+(q[Er+1]*(1-he)+q[Er+Di+1]*he)*Fe,es=(1-oe)*ma*58e-5;oe+=es,be+=es*Co,Je+=es*ot/jt}let z=Math.max(.001,oe),Re=Je/z,ee=be/(255*z),le=255*(.36+.34*Re+.49*ee),Pe=255*(.45+.3*Re+.45*ee),Ue=255*(.57+.24*Re+.37*ee),nt=mt=>Math.min(255,mt/(1+Math.max(0,mt/255-.88)*.55));ye[Oe+xe+512*(Te+j)]=Ot(nt(le),nt(Pe),nt(Ue),Math.round(oe*252))}let G=new Uint8Array(ye.buffer,ye.byteOffset+4*(Oe+512*Te),4*(127*512+256)),K=G.slice();for(let j=2;j<126;j++)for(let xe=8;xe<1016;xe++){let oe=j*2048+xe;K[oe]=(G[oe-8]+4*G[oe-4]+6*G[oe]+4*G[oe+4]+G[oe+8])/16}for(let j=2;j<126;j++)for(let xe=8;xe<1016;xe++){let oe=j*2048+xe;G[oe]=(K[oe-4096]+4*K[oe-2048]+6*K[oe]+4*K[oe+2048]+K[oe+4096])/16}}Y=P}try{let q=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(q?.createShader){let de=Km(q,r,a,T,h);L=!0,e={...e,...de},t.addEventListener?.("webglcontextlost",()=>{if(!L)return;let ie=document.createElement("canvas");n=ie.getContext("2d",{alpha:!1,desynchronized:!0}),t.replaceWith(ie),t=ie,L=!1,e=s,C=O=0,ge=-10,V()},{once:!0})}}catch(q){console.warn("Graphics fallback",q),t=document.createElement("canvas")}L||(V(),n=t.getContext("2d",{alpha:!1,desynchronized:!0})),i.append(t);function Z(q,de=A,ie=1,P=0){T.set((de===A?D:new Ie().multiplyMatrices(D,de)).elements),e.draw(q.a,q.count,q.b,q.n,q.mode,ie,P)}function $(q){let de=q.clone().applyMatrix4(D),ie=-de.z||1e-5;return{x:.5+v*de.x/ie/C,y:.5-v*de.y/ie/O,d:ie,f:v/C}}function ae(q,de,ie,P=ie){Z(q,Wi(de,U,Le(ie,P,1)))}function re(q,de,ie){let P=u[q.type],qe=q.p,ye=Wi(qe,q.q),ue=q.type?0:q.sweep*.69,ce=Le(.754,.592,-.283).applyQuaternion(q.q.clone().invert()),Oe=.52+.43*it(ce.y)+.08*Math.abs(ce.x),Te=13*it(ce.y*2-.5);Z(ie?P.back:P.body,ye,Oe,Te);for(let E=0;E<2;E++){let M=E?1:-1;if(Z(P.w[E],ye.clone().multiply(Wi(Le(M*2.1,0,0),Pt(0,-M*ue,0))),Oe,Te),(!q.tail||E)&&Z(P.tail[E],ye,.63+.43*it(M*ce.x),1),q.msl>E&&Z(P.missiles[E],ye.clone().multiply(Wi(Le(M*3,-.13,1.47)))),!ie&&q.rpm>.62&&q.engine!==M){Z(P.engines[E],ye);let F=Le(M*P.d,-.09,8.47).applyMatrix4(ye),G=q.rpm>.99?3.5:1.85+.24*q.rpm;if(ae(b[q.rpm>.99?7:4],F,G),q.rpm>1)for(let K=1;K<=9;K++){let j=(q.rpm-1)*3.2+.22;ae(b[Math.max(0,7-K)],Le(M*P.d,-.09,8.36+K*j).applyMatrix4(ye),1.82-.057*K)}}if(Math.abs(q.g)>4)for(let F=0;F<5;F++){let G=Le(M*(2.5+F*.61),.65,.85+F*.64).applyMatrix4(ye);ae(S[0],G,3.9,1.1)}}}let pe=new It;for(let q=0;q<2*Zs;q++)pe.face([0,0,0],[0,0,0],[0,0,0],[0,0,0],0);let k=pe.bake(e,9),X=new Float32Array(r,k.a,k.count*5),te=new Uint32Array(r,k.b,k.n*4);function ne(q,de){if(!q.wake||q.dead||q.p.distanceTo(B)>2300)return;let ie=[od(q,de),...q.wake],P=0;for(let qe of["left","right"]){let ye=null;for(let ue=0;ue<ie.length;ue++){let ce=ie[ue][qe],Oe=it((de-ie[ue].t)*1.5),Te=ue?ce.clone().sub(ie[ue-1][qe]):q.v.clone().negate();Te.lengthSq()<.001&&(Te=q.v.clone().negate());let E=Te.cross(B.clone().sub(ce)).normalize().multiplyScalar(.074+Oe*.54),M=[ce.clone().add(E),ce.clone().sub(E)];if(ye){let F=ie[ue].strength*(1-Oe)**1.39,G=Ot(237,249,255,Math.round((L?76:31)*F));te[P*8+3]=te[P*8+7]=G;let K=20*P;for(let j of[ye[0],ye[1],M[1],M[0]])X[K]=j.x,X[K+1]=j.y,X[K+2]=j.z,K+=5;P++}ye=M}}T.set(D.elements),e.draw(k.a,k.count,k.b,P*2,9,1,-1,!0)}let ge=-10;function ve(q,de,ie,P,qe,ye){let ue=q.a,ce=q.b,Oe=P/qe,Te=Math.max(32,Math.round(P*ye)),E=Math.max(32,Math.round(qe*ye));Te*E>25e5&&(Te=Math.floor(Math.sqrt(247e4*Oe)),E=Math.floor(Te/Oe)),(C!==Te||O!==E)&&(C=t.width=Te,O=t.height=E,L||(w=new ImageData(new Uint8ClampedArray(r,e.pixels(),Te*E*4),Te,E)));let M=de.chase||ue.dead,F=Le(ie.x*.01,ie.y*.01,ie.z*.01),G=de.zoom,K=it((Math.abs(Math.sin(de.yaw))-.052)*5.8);F.x+=.104*K*Math.sign(Math.sin(de.yaw)),F.y+=.038*K+.032*it(-de.pitch*2);let j=ie.motion*(Math.max(0,Math.abs(ue.g)-4)*57e-5+(ue.flash>0?.002:0));if(!M)U=ue.q.clone().multiply(de.heading).multiply(Pt((ie.pitch||0)*Ct+Math.sin(q.time*43)*j,-ie.yaw*Ct,ie.tilt*Ct)),B=Le(0,1.37,-5.84).add(F).applyQuaternion(ue.q).add(ue.p),v=Math.max(O*1.02,Math.min(C,O*2.25))*.5/Math.tan(ie.fov*Ct*.5)*G;else{let he=ue.q.clone(),De=Le(1,0,0).applyQuaternion(he).y,Me=Le(0,1,0).applyQuaternion(he).y;he.multiply(Pt(0,0,-Math.atan2(De,Me)*(1-ie.roll)));let Be=ie.distance*Math.max(1,.82/Oe);U=he.multiply(Pt(-Math.atan2(ie.height,Be)-de.orbitY,-de.orbitX,0)),B=Le(ie.offset,0,Be).applyQuaternion(U).add(ue.p),B.y=Math.max(B.y,c(B.x,B.z)+2),U=U.clone().multiply(Pt(.135/G,0,0)),v=Math.max(O*1.05,Math.min(C,O*2.2))*.5/Math.tan(ie.lens*Ct*.5)*G}if(L){let he=Le(.754,.592,-.283).normalize(),De=new Ie().lookAt(he,HM,Le(0,1,0)).setPosition(ue.p).invert(),Me=new Ie().makeScale(1/12,1/12,-1/12).multiply(De),Be=Wi(ue.p,ue.q),Fe=u[ue.type],at=[[Fe.body,Be]];for(let z=0;z<2;z++){let Re=z?1:-1,ee=Be.clone().multiply(Wi(Le(Re*2.1,0,0),Pt(0,ue.type?0:-Re*ue.sweep*.69,0)));at.push([Fe.w[z],ee]),(!ue.tail||z)&&at.push([Fe.tail[z],Be])}e.jetShadow(Me,at)}if(!M&&ue.type===0&&(Math.abs(q.time-ge)>.14||q.time===0)){ge=q.time;let he=Wi(B,ue.q.clone().multiply(Pt(.018,vt,0)));T.set(he.elements),e.start(192,64,100,q.time,B.y,!0),D=he.clone().invert();for(let De of h.chunks)De.p.clone().applyMatrix4(D).z<1600&&Z(De.lod);Z(u[ce.type].body,Wi(ce.p,ce.q)),e.capture()}let xe=Wi(B,U);D=xe.clone().invert(),N=_t(U),T.set(xe.elements),e.start(C,O,v,q.time,B.y);let oe=(he,De)=>{let Me=he.clone().applyMatrix4(D);return Me.z<De&&Math.abs(Me.x)<-Me.z*C/(2*v)+De*1.7&&Math.abs(Me.y)<-Me.z*O/(2*v)+De*1.7};for(let he of h.chunks)oe(he.p,he.radius)&&Z(he.p.distanceToSquared(B)>41e6?he.lod:he.m);B.length()<13e3&&oe(Le(-250,0,1e3),1800)&&(Z(h.street),Z(h.city),B.length()<5900&&(Z(h.trees),Z(h.palms),L||Z(h.shadows)));for(let he of q.bogeys||[ce])ie.originalAirframes?.has(he.modelId)||re(he,de,!1);q.escort&&!ie.originalAirframes?.has(q.escort.modelId)&&re(q.escort,de,!1),M?ie.originalAirframes?.has(ue.modelId)||re(ue,de,!1):ie.originalCockpit||re(ue,de,!0),M&&ne(ue,q.time);for(let he of q.bogeys||[ce])he.los&&ne(he,q.time);let be=0;if(L)e.clouds(xe,2*v/C,2*v/O,ie.quality===1?.59:ye<.81?.78:1);else{let he=Le(0,1,0),De=new yt().setFromRotationMatrix(new Ie().lookAt(B,B.clone().add(N),he));for(let Me=0;Me<Fn.length;Me++){let Be=Fn[Me],Fe=Be.pos.distanceTo(B);if(Fe<Be.w*.37&&(be=Math.max(be,it((.37-Fe/Be.w)*3.1))),Fe>17900||!oe(Be.pos,Be.w*.69)||Fe<Be.w*.1)continue;let at=Math.abs(Be.pos.y-B.y)/Fe,z=it((18e3-Fe)/5e3)*it((Fe/Be.w-.1)*3),Re=it((at-.37)*3.9);for(let ee=0;ee<2;ee++){let le=z*(ee?Re:1-Re);if(le<.06)continue;let Pe=Y[Me%ln+ee*ln][Ze(Math.round(le*8)-1,0,7)];Z(Pe,Wi(Be.pos,De,Le(Be.w,Be.w*(.5+.47*at),1)))}}}for(let he of q.effects){let De=1-he.life/he.max;he.kind==="smoke"||he.kind==="trail"?ae(S[Math.floor((1-De)*4)],he.p,(3+he.size*De)*2):ae(b[Math.floor(7*(1-De))],he.p,he.size*(he.kind==="boom"?De*4+.6:5))}for(let he of q.shots)he.rocket&&!ie.originalStores?.has(he.storeId)&&ae(b[7],he.p,7);let Je=Wi(ue.p,ue.q),fe=Je.clone().multiply(Wi(Le(0,1.37,-5.84)));if(!M&&(ie.canopyRain&&(L?e.canopyRain(q.time,C,O,ue.speed,.95):jm(w.data,C,O,q.time,ue.speed,.95)),!ie.originalCockpit)){Z(m,fe),Z(x,fe),Z(_,fe);let he=Le(.754,.592,-.283).applyQuaternion(ue.q.clone().invert());Z(f[ue.type],fe,.91+.2*he.y,.42*he.x)}return e.finish?.(ie.quality!==1),L||n.putImageData(w,0,0),{project:$,cam:B,rot:U,external:M,cockpit:(he,De)=>{let Me=(he-.5)*2.12,Be=(.443-De)*1.193,Fe=.64-.24*Me*Me+(De>.53?.06:0);return $(Le(Me*Fe,Be*Fe,-Fe).applyMatrix4(fe))},haze:be,front:N,ground:c,renderer:L?"WebGL":"Software"}}return{render:ve,ground:c,get canvas(){return t},get gpu(){return L}}}var dd=new WeakMap,Jl=class extends Ri{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let s=new fn(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,pt,n).catch(n)}decodeDracoFile(e,t,n,r,s=Bt,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(dd.has(e)){let l=dd.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(r=l,new Promise((c,h)=>{r._callbacks[s]={resolve:c,reject:h},r.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{r&&s&&this._releaseTask(r,s)}),dd.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Rt;e.index&&t.setIndex(new tt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let r=e.attributes[n],s=r.name,a=r.array,o=r.itemSize,l=new tt(a,o);s==="color"&&(this._assignVertexColorSpace(l,r.vertexColorSpace),l.normalized=!(a instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==pt)return;let n=new Ve;for(let r=0,s=e.count;r<s;r++)n.fromBufferAttribute(e,r),lt.toWorkingColorSpace(n,pt),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new fn(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,s)=>{n.load(e,r,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let r=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let s=WM.toString(),a=["/* draco decoder */",r,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(s){let a=s.data;switch(a.type){case"decode":r._callbacks[a.id].resolve(a);break;case"error":r._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,s){return r._taskLoad>s._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function WM(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(l),c),p=f.attributes.map(y=>y.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,l,c){let h=c.attributeIDs,u=c.attributeTypes,d,f,p=o.GetEncodedGeometryType(l);if(p===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(p===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let g in h){let m=self[u[g]],x,_;if(c.useUniqueIDs)_=h[g],x=o.GetAttributeByUniqueId(d,_);else{if(_=o.GetAttributeId(d,a[h[g]]),_===-1)continue;x=o.GetAttribute(d,_)}let b=r(a,o,d,g,m,x);g==="color"&&(b.vertexColorSpace=c.vertexColorSpace),y.attributes.push(b)}return p===a.TRIANGULAR_MESH&&(y.index=n(a,o,d)),a.destroy(d),y}function n(a,o,l){let h=l.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(l,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function r(a,o,l,c,h,u){let d=u.num_components(),p=l.num_points()*d,y=p*h.BYTES_PER_ELEMENT,g=s(a,h),m=a._malloc(y);o.GetAttributeDataArrayForAllPoints(l,u,g,y,m);let x=new h(a.HEAPF32.buffer,m,p).slice();return a._free(m),{name:c,array:x,itemSize:d}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}function XM(i){try{let e=typeof location<"u"?location.href:void 0;return new URL(i,e).origin}catch{return null}}function tg(i){if(!i)return null;let e=i.length,t=i.indexOf("?"),n=i.indexOf("#");t!==-1&&(e=Math.min(e,t)),n!==-1&&(e=Math.min(e,n));let r=i.lastIndexOf(".",e),s=i.lastIndexOf("/",e),a=i.indexOf("://");return a!==-1&&a+2===s||r===-1||r<s?null:i.substring(r+1,e)||null}var ec=class{static pending=new Map;static session=null;static setXRSession(i){i!==this.session&&(this.flushPending(),this.session=i)}static requestAnimationFrame(i){let{session:e,pending:t}=this,n,r=()=>{t.delete(n),i()};return n=e?e.requestAnimationFrame(r):requestAnimationFrame(r),t.set(n,i),n}static cancelAnimationFrame(i){let{pending:e,session:t}=this;e.delete(i),t?t.cancelAnimationFrame(i):cancelAnimationFrame(i)}static flushPending(){this.pending.forEach((i,e)=>{i(),this.cancelAnimationFrame(e)})}},qM=class{constructor(){this._owners=new Map,this._references=new Map,this._totalBytes=0}track(i,e,t={}){let n=this._owners.get(i);if(n||(n=new Set,this._owners.set(i,n)),n.has(e))return;n.add(e);let r=this._references.get(e);if(!r){let{label:s=null,bytes:a=0,dispose:o=null}=t;r={count:0,label:s,bytes:Math.round(a),dispose:o},this._references.set(e,r),this._totalBytes+=r.bytes}r.count++}release(i,e){let t=this._owners.get(i);t&&t.has(e)&&(t.delete(e),t.size===0&&this._owners.delete(i),this._releaseReference(e))}releaseAll(i){let e=this._owners.get(i);e&&(this._owners.delete(i),e.forEach(t=>this._releaseReference(t)))}getBytes(i,e=null){let t=this._owners.get(i);if(!t)return 0;let n=0;return t.forEach(r=>{let s=this._references.get(r);(e===null||s.label===e)&&(n+=s.bytes)}),n}getTotalBytes(){return this._totalBytes}getBytesByLabel(i={}){return this._references.forEach(({label:e,bytes:t})=>{i[e]=(i[e]||0)+t}),i}_releaseReference(i){let e=this._references.get(i);e.count--,e.count===0&&(this._references.delete(i),this._totalBytes-=e.bytes,e.dispose&&e.dispose(i))}},ig=2**30,gd=class{get cachedBytes(){return this.resourceTracker.getTotalBytes()}get unloadPriorityCallback(){return this._unloadPriorityCallback}set unloadPriorityCallback(i){i.length===1?(console.warn('LRUCache: "unloadPriorityCallback" function has been changed to take two arguments.'),this._unloadPriorityCallback=(e,t)=>{let n=i(e),r=i(t);return n<r?-1:+(n>r)}):this._unloadPriorityCallback=i}constructor(){this.minSize=6e3,this.maxSize=8e3,this.minBytesSize=.3*ig,this.maxBytesSize=.4*ig,this.unloadPercent=.05,this.autoMarkUnused=!0,this.resourceTracker=new qM,this.itemSet=new Map,this.usedSet=new Set,this.callbacks=new Map,this.unloadingHandle=-1,this.loadedSet=new Set,this._unloadPriorityCallback=null,this._itemList=[];let i=this.itemSet;this.defaultPriorityCallback=e=>i.get(e)}isFull(){return this.itemSet.size>=this.maxSize||this.resourceTracker.getTotalBytes()>=this.maxBytesSize}getMemoryUsage(i){return console.warn('LRUCache: "getMemoryUsage" is deprecated. Use "resourceTracker.getBytes", instead.'),this.resourceTracker.getBytes(i)}setMemoryUsage(i,e){console.warn('LRUCache: "setMemoryUsage" is deprecated and does nothing. Track memory with "resourceTracker", instead.')}add(i,e){let t=this.itemSet;if(t.has(i)||this.isFull())return!1;let n=this.usedSet,r=this.callbacks;return n.add(i),t.set(i,Date.now()),r.set(i,e),!0}has(i){return this.itemSet.has(i)}remove(i){let e=this.usedSet,t=this.itemSet,n=this.callbacks,r=this.loadedSet;return t.has(i)?(n.get(i)(i),e.delete(i),t.delete(i),n.delete(i),r.delete(i),!0):!1}setLoaded(i,e){let{itemSet:t,loadedSet:n}=this;t.has(i)&&(e===!0?n.add(i):n.delete(i))}markUsed(i){let e=this.itemSet,t=this.usedSet;e.has(i)&&!t.has(i)&&(e.set(i,Date.now()),t.add(i))}markUnused(i){this.usedSet.delete(i)}markAllUnused(){this.usedSet.clear()}isUsed(i){return this.usedSet.has(i)}unloadUnusedContent(){let{unloadPercent:i,minSize:e,maxSize:t,itemSet:n,usedSet:r,loadedSet:s,minBytesSize:a,maxBytesSize:o,resourceTracker:l,_itemList:c}=this,h=n.size-r.size,u=n.size-s.size,d=l.getTotalBytes(),f=Math.max(Math.min(n.size-e,h),0),p=d-a,y=this.unloadPriorityCallback||this.defaultPriorityCallback,g=!1,m=f>0&&h>0||u&&n.size>t;if(h&&d>a||u&&d>o||m){c.length=n.size;let x=0;for(let v of n.keys())c[x]=v,x++;c.sort((v,w)=>{let B=r.has(v);if(B===r.has(w)){let D=s.has(v);return D===s.has(w)?-y(v,w):D?1:-1}return B?1:-1});let _=Math.max(e*i,f*i),b=Math.ceil(Math.min(_,h,f)),S=Math.max(i*p,i*a),T=Math.min(S,p),A=0,C=0;for(;A<c.length&&(l.getTotalBytes()>o||n.size>t);){let v=c[A];if(n.has(v)){if(r.has(v)&&s.has(v)||l.getTotalBytes()-l.getBytes(v)<o&&n.size<=t)break;this.remove(v),C++}A++}for(;A<c.length&&(d-l.getTotalBytes()<T||C<b);){let v=c[A];if(n.has(v)){if(r.has(v)||l.getTotalBytes()-l.getBytes(v)<a&&C>=b)break;this.remove(v),C++}A++}c.length=0;let O=d-l.getTotalBytes();g=C<f||O<p&&C<h,g&&=C>0}g&&(this.unloadingHandle=ec.requestAnimationFrame(()=>this.scheduleUnload()))}scheduleUnload(){ec.cancelAnimationFrame(this.unloadingHandle),this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,this.unloadUnusedContent()}))}},YM=class extends DOMException{constructor(){super("PriorityQueue: Item removed","AbortError")}},qr=class{get running(){return this.items.length!==0||this.currJobs!==0}constructor(){this.maxJobs=6,this.items=[],this.callbacks=new Map,this.currJobs=0,this.scheduled=!1,this.autoUpdate=!0,this.priorityCallback=null,this._schedulingCallback=i=>{ec.requestAnimationFrame(i)},this._runjobs=()=>{this.scheduled=!1,this.tryRunJobs()}}sort(){let i=this.priorityCallback,e=this.items;i!==null&&e.sort(i)}has(i){return this.callbacks.has(i)}add(i,e){let t={callback:e,reject:null,resolve:null,promise:null};return t.promise=new Promise((n,r)=>{let s=this.items,a=this.callbacks;t.resolve=n,t.reject=r,s.unshift(i),a.set(i,t),this.autoUpdate&&this.scheduleJobRun()}),t.promise}remove(i){let e=this.items,t=this.callbacks,n=e.indexOf(i);if(n!==-1){let r=t.get(i);r.promise.catch(s=>{if(s.name!=="AbortError")throw s}),r.reject(new YM),e.splice(n,1),t.delete(i)}}removeByFilter(i){let{items:e}=this;for(let t=0;t<e.length;t++){let n=e[t];i(n)&&(this.remove(n),t--)}}tryRunJobs(){this.sort();let i=this.items,e=this.callbacks,t=this.maxJobs,n=0,r=()=>{this.currJobs--,this.autoUpdate&&this.scheduleJobRun()};for(;t>this.currJobs&&i.length>0&&n<t;){this.currJobs++,n++;let s=i.pop(),{callback:a,resolve:o,reject:l}=e.get(s);e.delete(s);let c;try{c=a(s)}catch(h){l(h),r();continue}c instanceof Promise?c.then(o).catch(l).finally(r):(o(c),r())}}flush(i){let{items:e,callbacks:t}=this,n=e.indexOf(i);if(!t.has(i))return;let{callback:r,resolve:s,reject:a}=t.get(i);t.delete(i),e.splice(n,1);let o;try{o=r(i)}catch(l){a(l);return}return o instanceof Promise?o.then(s).catch(a):s(o),o}scheduleJobRun(){this.scheduled||=(this._schedulingCallback(this._runjobs),!0)}},jM=class{get running(){for(let i of this.originQueues.values())if(i.running)return!0;return!1}get maxJobsPerOrigin(){return this._maxJobsPerOrigin}set maxJobsPerOrigin(i){this._maxJobsPerOrigin=i,this.originQueues.forEach(e=>e.maxJobs=i)}get maxJobs(){return this.maxJobsPerOrigin}set maxJobs(i){console.warn('DownloadPriorityQueue: "maxJobs" is no longer valid and limits jobs per server origin. Use "maxJobsPerOrigin", instead.'),this.maxJobsPerOrigin=i}get priorityCallback(){return this._priorityCallback}set priorityCallback(i){this._priorityCallback=i,this.originQueues.forEach(e=>e.priorityCallback=i)}constructor(){this.originQueues=new Map,this._itemQueues=new WeakMap,this._maxJobsPerOrigin=6,this._priorityCallback=null}add(i,e,t,n=null){this.originQueues.forEach((l,c)=>{l.running||this.originQueues.delete(c)});let r=i===null?null:XM(i),s=this.originQueues.get(r);s||(s=new qr,s.maxJobs=this._maxJobsPerOrigin,s.priorityCallback=this._priorityCallback,this.originQueues.set(r,s));let a=this._itemQueues.get(e);if(a&&a!==s&&a.has(e))throw Error("DownloadPriorityQueue: Item is already queued with a different url origin.");this._itemQueues.set(e,s);let o=s.add(e,t);return n!==null&&(n.aborted?this.remove(e):n.addEventListener("abort",()=>this.remove(e),{once:!0})),o}remove(i){let e=this._itemQueues.get(i);e&&(e.remove(i),this._itemQueues.delete(i))}has(i){let e=this._itemQueues.get(i);return!!(e&&e.has(i))}};var Wa=6378137,Hw=1/298.257223563,ZM=6356752314245179e-9,sg=[Wa,Wa,ZM],Ql={inView:!1,error:1/0,distanceFromCamera:1/0};function ic(i){return i===4||i===-1}function kn(i,e){return nc(i)&&i.traversal.lastFrameVisited===e&&i.traversal.used}function nc(i){return!!i.traversal}function Ya(i){let{children:e}=i,t=e.length===0||nc(e[e.length-1]),n=!i.internal.hasUnrenderableContent||ic(i.internal.loadingState);return t&&n}function Xr(i){return i.traversal.unconditionallyRefine}function Xa(i,e,t=!0){if(nc(i)&&(e.ensureChildrenArePreprocessed(i),i.traversal.lastFrameVisited!==e.frameCount&&(i.traversal.wasInFrustum=i.traversal.inFrustum,i.traversal.wasSetActive=i.traversal.active,i.traversal.wasSetVisible=i.traversal.visible,i.traversal.usedLastFrame=i.traversal.used,i.traversal.lastFrameVisited=e.frameCount,i.traversal.used=!1,i.traversal.inFrustum=!1,i.traversal.isLeaf=!1,i.traversal.visible=!1,i.traversal.active=!1,i.traversal.error=1/0,i.traversal.distanceFromCamera=1/0,i.traversal.allChildrenReady=!1,i.traversal.allChildrenLoaded=!1,i.traversal.kicked=!1,i.traversal.allUsedChildrenProcessed=!1,t&&(e.calculateTileViewErrorWithPlugin(i,Ql),i.traversal.inFrustum=Ql.inView,i.traversal.error=Ql.error,i.traversal.distanceFromCamera=Ql.distanceFromCamera),i.traversal.unconditionallyRefine=i.internal.hasUnrenderableContent,!i.traversal.unconditionallyRefine))){let n=i.parent;for(;n&&n.traversal.unconditionallyRefine;)n=n.parent;n&&n.geometricError<=i.geometricError&&(i.traversal.unconditionallyRefine=!0)}}function fd(i,e,t=!1){if(Xa(i,e),t?e.markTileUsed(i):tc(i),Xr(i)&&Ya(i)){let n=i.children;for(let r=0,s=n.length;r<s;r++)fd(n[r],e,t)}}function ag(i,e){if(Xa(i,e),i.traversal.usedLastFrame&&(tc(i),i.traversal.wasSetActive&&(i.traversal.active=!0),(!i.traversal.active||Xr(i))&&Ya(i))){let t=i.children;for(let n=0,r=t.length;n<r;n++)ag(t[n],e)}}function tc(i){i.traversal.used=!0}function $M(i,e){return!(i.traversal.error<=e.errorTarget&&!Xr(i)||e.maxDepth>0&&i.internal.depth+1>=e.maxDepth||!Ya(i))}function og(i,e){let{frameCount:t}=e,{children:n}=i;for(let r=0,s=n.length;r<s;r++){let a=n[r];kn(a,t)&&(a.traversal.active&&(a.traversal.kicked=!0,a.traversal.active=!1),og(a,e))}}function ng(i){return!Xr(i)&&(!i.internal.hasContent||ic(i.internal.loadingState))}function lg(i,e){if(Xa(i,e),!i.traversal.inFrustum)return;let t=i.parent;if(t&&t.refine==="ADD"&&!t.internal.hasUnrenderableContent&&i.geometricError>0&&i.traversal.error*(t.geometricError/i.geometricError)<=e.errorTarget)return;if(!$M(i,e)){tc(i);return}let n=!1,r=!1,s=i.children;for(let a=0,o=s.length;a<o;a++){let l=s[a];lg(l,e),n||=kn(l,e.frameCount),r||=l.traversal.inFrustum}if(i.refine==="REPLACE"&&!r&&s.length!==0){i.traversal.inFrustum=!1,e.markTileUsed(i);for(let a=0,o=s.length;a<o;a++)fd(s[a],e,!0)}else if(tc(i),i.refine==="REPLACE"&&n&&(e.loadSiblings||e.loadAncestors))for(let a=0,o=s.length;a<o;a++)fd(s[a],e)}function cg(i,e){let t=e.frameCount;if(!kn(i,t))return;let n=i.children,r=!1;for(let a=0,o=n.length;a<o;a++){let l=n[a];r||=kn(l,t)}if(!r)i.traversal.isLeaf=!0;else{for(let o=0,l=n.length;o<l;o++)cg(n[o],e);let a=!0;for(let o=0,l=n.length;o<l;o++){let c=n[o];if(kn(c,t)){let h=!Xr(c),u=!c.internal.hasContent||ic(c.internal.loadingState);h&&u||c.traversal.allChildrenLoaded||(a=!1)}}i.traversal.allChildrenLoaded=a}let s=!0;for(let a=0,o=n.length;a<o;a++){let l=n[a];kn(l,e.frameCount)&&!l.traversal.allUsedChildrenProcessed&&(s=!1)}i.traversal.allUsedChildrenProcessed=s&&Ya(i)}function hg(i,e){if(!kn(i,e.frameCount))return;let t=i.children;if(i.refine==="REPLACE"&&e.loadAncestors&&!i.traversal.allChildrenLoaded&&!Xr(i)&&(i.traversal.isLeaf=!0),i.traversal.isLeaf){if(!Xr(i)&&(i.traversal.active=!0,Ya(i)&&i.internal.hasContent&&!ic(i.internal.loadingState)))for(let r=0,s=t.length;r<s;r++)ag(t[r],e);return}let n=t.length>0;for(let r=0,s=t.length;r<s;r++){let a=t[r];hg(a,e),kn(a,e.frameCount)&&!(a.traversal.active&&ng(a))&&!a.traversal.allChildrenReady&&(n=!1)}i.traversal.allChildrenReady=n,i.refine==="REPLACE"&&!n&&i.traversal.wasSetActive&&ng(i)&&(i.traversal.active=!0,og(i,e))}function ug(i,e){Xa(i,e,!1);let t=kn(i,e.frameCount);if(t&&(i.internal.hasUnrenderableContent&&(e.markTileUsed(i),e.queueTileForDownload(i)),i.refine==="ADD"&&(i.traversal.active=!0),(i.traversal.active||i.traversal.kicked)&&i.internal.hasContent&&(e.markTileUsed(i),i.traversal.allUsedChildrenProcessed&&e.queueTileForDownload(i),i.internal.loadingState!==4&&(i.traversal.active=!1)),e.loadAncestors&&i.internal.hasContent&&(e.markTileUsed(i),e.queueTileForDownload(i)),i.internal.virtualChildCount>0&&i.internal.hasContent&&e.markTileUsed(i),i.traversal.visible=i.internal.hasRenderableContent&&i.traversal.active&&i.traversal.inFrustum&&i.internal.loadingState===4,e.stats.used++,i.traversal.inFrustum&&e.stats.inFrustum++),t||nc(i)&&i.traversal.usedLastFrame){let n=!1,r=!1;t?(n=i.traversal.active,r=e.displayActiveTiles&&i.traversal.active||i.traversal.visible):Xa(i,e,!1),i.internal.hasRenderableContent&&i.internal.loadingState===4?(n&&e.stats.active++,r&&e.stats.visible++,i.traversal.wasSetActive!==n&&e.invokeOnePlugin(a=>a.setTileActive&&a.setTileActive(i,n)),i.traversal.wasSetVisible!==r&&e.invokeOnePlugin(a=>a.setTileVisible&&a.setTileVisible(i,r))):i.internal.hasRenderableContent||(r=i.traversal.active&&i.traversal.inFrustum,i.traversal.wasSetVisible!==r&&e.invokeOnePlugin(a=>a.setEmptyTileVisible&&a.setEmptyTileVisible(i,r))),i.traversal.visible=r,i.traversal.active=n;let s=i.children;for(let a=0,o=s.length;a<o;a++)ug(s[a],e)}}function KM(i,e){lg(i,e),cg(i,e),hg(i,e),ug(i,e)}function JM(i){let e=null;return()=>{e===null&&(e=ec.requestAnimationFrame(()=>{e=null,i()}))}}function dg(i,e=null,t=null){let n=[];for(n.push(i),n.push(null),n.push(0);n.length>0;){let r=n.pop(),s=n.pop(),a=n.pop();if(e&&e(a,s,r)){t&&t(a,s,r);return}let o=a.children;if(o)for(let l=o.length-1;l>=0;l--)n.push(o[l]),n.push(a),n.push(r+1);t&&t(a,s,r)}}var rg=Symbol("PLUGIN_REGISTERED"),ur={inView:!0,error:0,distance:1/0},QM=(i,e)=>{let t=i.priority||0,n=e.priority||0;return t===n?!i.traversal||!e.traversal?0:i.traversal.used===e.traversal.used?i.traversal.error===e.traversal.error?i.traversal.distanceFromCamera===e.traversal.distanceFromCamera?i.internal.depthFromRenderedParent===e.internal.depthFromRenderedParent?0:i.internal.depthFromRenderedParent>e.internal.depthFromRenderedParent?-1:1:i.traversal.distanceFromCamera>e.traversal.distanceFromCamera?-1:1:i.traversal.error>e.traversal.error?1:-1:i.traversal.used?1:-1:t>n?1:-1},eS=(i,e)=>i.traversal.used===e.traversal.used?i.traversal.inFrustum===e.traversal.inFrustum?i.internal.hasUnrenderableContent===e.internal.hasUnrenderableContent?i.traversal.distanceFromCamera===e.traversal.distanceFromCamera?i.internal.depthFromRenderedParent===e.internal.depthFromRenderedParent?0:i.internal.depthFromRenderedParent>e.internal.depthFromRenderedParent?-1:1:i.traversal.distanceFromCamera>e.traversal.distanceFromCamera?-1:1:i.internal.hasUnrenderableContent?1:-1:i.traversal.inFrustum?1:-1:i.traversal.used?1:-1,tS=(i,e)=>i.traversal.lastFrameVisited===e.traversal.lastFrameVisited?i.internal.depthFromRenderedParent===e.internal.depthFromRenderedParent?i.internal.loadingState===e.internal.loadingState?i.internal.hasUnrenderableContent===e.internal.hasUnrenderableContent?i.traversal.error===e.traversal.error?0:i.traversal.error>e.traversal.error?-1:1:i.internal.hasUnrenderableContent?-1:1:i.internal.loadingState>e.internal.loadingState?-1:1:i.internal.depthFromRenderedParent>e.internal.depthFromRenderedParent?1:-1:i.traversal.lastFrameVisited>e.traversal.lastFrameVisited?-1:1,ja=(i,e)=>{let t=i.priority??1/0,n=e.priority??1/0;if(t!==n)return t>n?1:-1;if(!i.internal||!e.internal)return 0;let r=i.internal.renderer,s=e.internal.renderer,a=!r.loadAncestors,o=!s.loadAncestors;return a&&o?eS(i,e):QM(i,e)},iS=["3DTILES_bounding_volume_S2","3DTILES_implicit_tiling","3DTILES_metadata","3DTILES_multiple_contents"],fg=new gd;fg.unloadPriorityCallback=tS;var qa=new jM;qa.maxJobsPerOrigin=25,qa.priorityCallback=ja;var pd=new qr;pd.maxJobs=5,pd.priorityCallback=ja;var md=new qr;md.maxJobs=25,md.priorityCallback=(i,e)=>{let t=i.parent,n=e.parent;return t===n?0:t?n?ja(t,n):-1:1};var pg=class{get root(){let i=this.rootTileset;return i?i.root:null}get loadProgress(){let{stats:i,isLoading:e}=this,t=i.queued+i.downloading+i.parsing,n=i.inCacheSinceLoad+ +!!e;return n===0?1:1-t/n}get resourceTracker(){return this.lruCache.resourceTracker}get downloadQueue(){return this._downloadQueue}set downloadQueue(i){i instanceof qr?console.warn('TilesRenderer: "downloadQueue" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.'):this._downloadQueue=i}constructor(i=null){this.rootLoadingState=0,this.rootTileset=null,this.rootURL=i,this.fetchOptions={},this.plugins=[],this.queuedTiles=[],this.queuedTileSet=new Set,this.cachedSinceLoadComplete=new Set,this.isLoading=!1,this.processedTiles=new WeakSet,this.visibleTiles=new Set,this.activeTiles=new Set,this.usedSet=new Set,this.loadingTiles=new Set,this.lruCache=fg,this.downloadQueue=qa,this.parseQueue=pd,this.processNodeQueue=md,this.stats={inCacheSinceLoad:0,inCache:0,queued:0,downloading:0,parsing:0,loaded:0,failed:0,inFrustum:0,used:0,active:0,visible:0,refused:0,tilesProcessed:0},this.frameCount=0,this._dispatchNeedsUpdateEvent=JM(()=>{this.dispatchEvent({type:"needs-update"})}),this.errorTarget=16,this.errorFalloff=0,this.errorFalloffDensity=2e-4,this.displayActiveTiles=!1,this.maxDepth=1/0,this.loadSiblings=!0,this.loadAncestors=!0,this.maxTilesProcessed=250}registerPlugin(i){if(i[rg]===!0)throw Error("TilesRendererBase: A plugin can only be registered to a single tileset");let e=this.plugins,t=i.priority||0,n=e.length;for(let r=0;r<e.length;r++)if((e[r].priority||0)>t){n=r;break}i.calculateBytesUsed&&console.warn('TilesRenderer: Plugin "calculateBytesUsed" is deprecated and no longer called. Track memory with "resourceTracker", instead.'),e.splice(n,0,i),i[rg]=!0,i.init&&i.init(this)}unregisterPlugin(i){let e=this.plugins;if(typeof i=="string"&&(i=this.getPluginByName(i)),e.includes(i)){let t=e.indexOf(i);return e.splice(t,1),i.dispose&&i.dispose(),!0}return!1}getPluginByName(i){return this.plugins.find(e=>e.name===i)||null}invokeOnePlugin(i){let e=[...this.plugins,this];for(let t=0;t<e.length;t++){let n=i(e[t]);if(n)return n}return null}invokeAllPlugins(i){let e=[...this.plugins,this],t=[];for(let n=0;n<e.length;n++){let r=i(e[n]);r&&t.push(r)}return t.length===0?null:Promise.all(t)}traverse(i,e,t=!0){this.root&&dg(this.root,(n,...r)=>(t&&this.ensureChildrenArePreprocessed(n,!0),i?i(n,...r):!1),e)}getAttributions(i=[]){return this.invokeAllPlugins(e=>e!==this&&e.getAttributions&&e.getAttributions(i)),i}update(){let{lruCache:i,usedSet:e,stats:t,root:n,downloadQueue:r,parseQueue:s,processNodeQueue:a,queuedTiles:o,queuedTileSet:l}=this;if(this.rootLoadingState===0&&(this.rootLoadingState=2,this.invokeOnePlugin(d=>d.loadRootTileset&&d.loadRootTileset()).then(d=>{let f=this.rootURL;f!==null&&this.invokeAllPlugins(p=>f=p.preprocessURL?p.preprocessURL(f,null):f),this.rootLoadingState=4,this.rootTileset=d,this.dispatchEvent({type:"needs-update"}),this.dispatchEvent({type:"load-tileset",tileset:d,url:f}),this.dispatchEvent({type:"load-root-tileset",tileset:d,url:f})}).catch(d=>{this.rootLoadingState=-1,console.error(d),this.rootTileset=null,this.dispatchEvent({type:"load-error",tile:null,error:d,url:this.rootURL})})),!n)return;let c=null;if(this.invokeAllPlugins(d=>{if(d.doTilesNeedUpdate){let f=d.doTilesNeedUpdate();c=c===null?f:!!(c||f)}}),c===!1){this.dispatchEvent({type:"update-before"}),this.dispatchEvent({type:"update-after"});return}this.dispatchEvent({type:"update-before"}),t.inFrustum=0,t.used=0,t.active=0,t.visible=0,t.refused=0,t.tilesProcessed=0,this.frameCount++,e.forEach(d=>i.markUnused(d)),e.clear(),this.prepareForTraversal(),KM(n,this),this.removeUnusedPendingTiles(),o.sort(i.unloadPriorityCallback);let h=0,u=o.length;for(;h<u&&!i.isFull();h++)this.requestTileContents(o[h]);t.refused+=o.length-h,o.length=0,l.clear(),i.scheduleUnload(),(r.running||s.running||a.running)===!1&&this.isLoading===!0&&(this.cachedSinceLoadComplete.clear(),t.inCacheSinceLoad=0,this.dispatchEvent({type:"tiles-load-end"}),this.isLoading=!1),this.dispatchEvent({type:"update-after"})}resetFailedTiles(){this.rootLoadingState===-1&&(this.rootLoadingState=0);let i=this.stats;i.failed!==0&&(this.traverse(e=>{e.internal.loadingState===-1&&(e.internal.loadingState=0)},null,!1),i.failed=0)}calculateTileViewErrorWithPlugin(i,e){this.calculateTileViewError(i,e);let{errorFalloff:t,errorFalloffDensity:n}=this;if(t>0&&Number.isFinite(e.distanceFromCamera)){let o=e.distanceFromCamera*n;e.error-=t*(1-Math.exp(-o*o))}let r=null,s=0,a=1/0;this.invokeAllPlugins(o=>{o!==this&&o.calculateTileViewError&&(ur.inView=!0,ur.error=0,ur.distance=1/0,o.calculateTileViewError(i,ur)&&(r===null&&(r=!0),r&&=ur.inView,ur.inView&&(a=Math.min(a,ur.distance),s=Math.max(s,ur.error))))}),e.inView&&r!==!1?(e.error=Math.max(e.error,s),e.distanceFromCamera=Math.min(e.distanceFromCamera,a)):r?(e.inView=!0,e.error=s,e.distanceFromCamera=a):e.inView=!1}dispose(){[...this.plugins].forEach(t=>{this.unregisterPlugin(t)});let i=this.lruCache,e=[];this.traverse(t=>(e.push(t),!1),null,!1);for(let t=0,n=e.length;t<n;t++)i.remove(e[t]);this.stats={queued:0,parsing:0,downloading:0,failed:0,inFrustum:0,traversed:0,used:0,active:0,visible:0},this.frameCount=0,this.loadingTiles.clear()}dispatchEvent(i){}addEventListener(i,e){}removeEventListener(i,e){}parseTile(i,e,t){return null}prepareForTraversal(){}disposeTile(i){i.traversal.visible&&(i.internal.hasRenderableContent?this.invokeOnePlugin(t=>t.setTileVisible&&t.setTileVisible(i,!1)):this.invokeOnePlugin(t=>t.setEmptyTileVisible&&t.setEmptyTileVisible(i,!1)),i.traversal.visible=!1),i.traversal.active&&i.internal.hasRenderableContent&&this.invokeOnePlugin(t=>t.setTileActive&&t.setTileActive(i,!1)),i.traversal.active=!1;let{scene:e}=i.engineData;e&&this.dispatchEvent({type:"dispose-model",scene:e,tile:i}),i.internal.loadingState===4&&(i.internal.bytesUsed=this.resourceTracker.getBytes(i)),this.resourceTracker.releaseAll(i)}preprocessNode(i,e,t=null){if(this.processedTiles.add(i),this.stats.tilesProcessed++,i.content&&(!("uri"in i.content)&&"url"in i.content&&(i.content.uri=i.content.url,delete i.content.url),i.content.boundingVolume&&!("box"in i.content.boundingVolume||"sphere"in i.content.boundingVolume||"region"in i.content.boundingVolume)&&delete i.content.boundingVolume),i.parent=t,i.children=i.children||[],i.internal={hasContent:!1,hasRenderableContent:!1,hasUnrenderableContent:!1,loadingState:0,basePath:e,depth:-1,depthFromRenderedParent:-1,isVirtual:!1,virtualChildCount:0,renderer:this,bytesUsed:0,tileset:null,...i.internal},i.content?.uri){let n=tg(i.content.uri),r=!!(n&&/json$/.test(n));i.internal.hasContent=!0,i.internal.hasUnrenderableContent=r,i.internal.hasRenderableContent=!r}else i.internal.hasContent=!1,i.internal.hasUnrenderableContent=!1,i.internal.hasRenderableContent=!1;t?(i.internal.depth=t.internal.depth+1,i.internal.depthFromRenderedParent=t.internal.depthFromRenderedParent+ +!!i.internal.hasRenderableContent):(i.internal.depth=0,i.internal.depthFromRenderedParent=+!!i.internal.hasRenderableContent),i.traversal={distanceFromCamera:1/0,error:1/0,inFrustum:!1,wasInFrustum:!1,isLeaf:!1,used:!1,usedLastFrame:!1,visible:!1,wasSetVisible:!1,active:!1,wasSetActive:!1,allChildrenReady:!1,allChildrenLoaded:!1,kicked:!1,allUsedChildrenProcessed:!1,lastFrameVisited:-1},i.refine=t===null?i.refine||"REPLACE":i.refine||t.refine,i.engineData={scene:null,metadata:null,boundingVolume:null},Object.defineProperty(i,"cached",{get(){return console.warn('TilesRenderer: "tile.cached" field has been renamed to "tile.engineData".'),this.engineData},enumerable:!1,configurable:!0}),this.invokeAllPlugins(n=>{n!==this&&n.preprocessNode&&n.preprocessNode(i,e,t)}),i.implicitTiling&&!this.getPluginByName("IMPLICIT_TILING_PLUGIN")&&console.warn("TilesRenderer: Implicit tiling requires the ImplicitTilingPlugin."),i.contents&&console.warn("TilesRenderer: Multiple tile contents are not supported.")}setTileActive(i,e){e?this.activeTiles.add(i):this.activeTiles.delete(i)}setTileVisible(i,e){e?this.visibleTiles.add(i):this.visibleTiles.delete(i),this.dispatchEvent({type:"tile-visibility-change",scene:i.engineData.scene,tile:i,visible:e})}calculateTileViewError(i,e){}removeUnusedPendingTiles(){let{lruCache:i,loadingTiles:e}=this,t=[];for(let n of e)!i.isUsed(n)&&n.internal.loadingState===1&&t.push(n);for(let n=0;n<t.length;n++)i.remove(t[n])}queueTileForDownload(i){let{queuedTileSet:e}=this;i.internal.loadingState!==0||e.has(i)||(e.add(i),this.lruCache.isFull()?this.stats.refused++:this.queuedTiles.push(i))}markTileUsed(i){this.usedSet.add(i),this.lruCache.markUsed(i)}fetchData(i,e){return fetch(i,e)}ensureChildrenArePreprocessed(i,e=this.stats.tilesProcessed<this.maxTilesProcessed){let t=i.children;if(t.length===0||t[t.length-1].traversal)return;let n=r=>{for(let s=0,a=r.length;s<a;s++){let o=r[s];o&&!o.traversal&&this.preprocessNode(o,i.internal.basePath,i)}};e?(this.processNodeQueue.remove(i),n(t)):this.processNodeQueue.has(i)||this.processNodeQueue.add(i,r=>{n(r.children),this._dispatchNeedsUpdateEvent()})}getBytesUsed(i){return console.warn('TilesRenderer: "getBytesUsed" is deprecated. Use "resourceTracker.getBytes", instead.'),this.resourceTracker.getBytes(i)}calculateBytesUsed(i){return console.warn('TilesRenderer: "calculateBytesUsed" is deprecated. Use "resourceTracker.getBytes", instead.'),this.resourceTracker.getBytes(i)}recalculateBytesUsed(i=null){console.warn('TilesRenderer: "recalculateBytesUsed" is deprecated and does nothing. Memory is read from "resourceTracker", instead.')}async preprocessTileset(i,e,t=null){let[n]=i.asset.version.split(".").map(a=>parseInt(a));console.assert(n<=1,"TilesRenderer: asset.version is expected to be a 1.x or a compatible version."),(i.schema||i.schemaUri||i.metadata||i.groups||i.statistics)&&!this.getPluginByName("TILESET_METADATA_PLUGIN")&&console.warn("TilesRenderer: Tileset metadata requires the TilesetMetadataPlugin.");let r=i.extensionsUsed||[];for(let a=0,o=r.length;a<o;a++)iS.includes(r[a])&&console.warn(`TilesRenderer: The "${r[a]}" extension is not supported.`);i.root.internal={...i.root.internal,tileset:i};let s=new URL(e,window.location.href).toString().replace(/\/[^/]*$/,"");this.preprocessNode(i.root,s,t),await this.invokeAllPlugins(a=>a!==this&&a.preprocessTileset&&a.preprocessTileset(i,e,t))}loadRootTileset(){let i=this.rootURL;return this.invokeAllPlugins(e=>i=e.preprocessURL?e.preprocessURL(i,null):i),this.invokeOnePlugin(e=>e.fetchData&&e.fetchData(i,this.fetchOptions)).then(e=>{if(!(e instanceof Response))return e;if(e.ok)return e.json();throw Error(`TilesRenderer: Failed to load tileset "${i}" with status ${e.status} : ${e.statusText}`)}).then(e=>this.preprocessTileset(e,i).then(()=>e))}requestTileContents(i){if(i.internal.loadingState!==0)return;let e=!1,t=null,n=new URL(i.content.uri,i.internal.basePath+"/").toString();this.invokeAllPlugins(y=>n=y.preprocessURL?y.preprocessURL(n,i):n);let r=this.stats,s=this.lruCache,a=this.downloadQueue,o=this.parseQueue,l=this.loadingTiles,c=tg(n),h=new AbortController,u=h.signal;if(!s.add(i,y=>{h.abort(),e?y.children.length=0:this.invokeAllPlugins(g=>{g.disposeTile&&g.disposeTile(y)}),r.inCache--,this.cachedSinceLoadComplete.has(i)&&(this.cachedSinceLoadComplete.delete(i),r.inCacheSinceLoad--),y.internal.loadingState===1?r.queued--:y.internal.loadingState===2?r.downloading--:y.internal.loadingState===3?r.parsing--:y.internal.loadingState===4&&r.loaded--,y.internal.loadingState=0,o.remove(y),a.remove(y),l.delete(y)}))return;this.isLoading||(this.isLoading=!0,this.dispatchEvent({type:"tiles-load-start"}));let{resourceTracker:d}=this,f={},p=i.internal.bytesUsed;return p>0&&d.track(i,f,{label:"reserved",bytes:p}),this.cachedSinceLoadComplete.add(i),r.inCacheSinceLoad++,r.inCache++,r.queued++,i.internal.loadingState=1,l.add(i),a.add(n,i,y=>{if(u.aborted)return Promise.resolve();i.internal.loadingState=2,r.downloading++,r.queued--;let g=this.invokeOnePlugin(m=>m.fetchData&&m.fetchData(n,{...this.fetchOptions,signal:u}));return this.dispatchEvent({type:"tile-download-start",tile:i,url:n,get uri(){return console.warn('tile-download-start event: "uri" has been renamed to "url".'),this.url}}),g}).then(y=>{if(!u.aborted){if(!(y instanceof Response))return y;if(y.ok)return c==="json"?y.json():y.arrayBuffer();throw Error(`Failed to load model with error code ${y.status}`)}}).then(y=>{if(!u.aborted)return r.downloading--,r.parsing++,i.internal.loadingState=3,o.add(i,g=>u.aborted?Promise.resolve():c==="json"&&y.root?this.preprocessTileset(y,n,i).then(()=>{u.aborted||(i.children.push(y.root),t=y,e=!0)}):this.invokeOnePlugin(m=>m.parseTile&&m.parseTile(y,g,c,n,u)))}).then(()=>{u.aborted||(r.parsing--,r.loaded++,i.internal.loadingState=4,l.delete(i),s.setLoaded(i,!0),d.release(i,f),p===0&&d.getBytes(i)>0&&s.isFull()?s.remove(i):(this.dispatchEvent({type:"needs-update"}),e&&this.dispatchEvent({type:"load-tileset",tileset:t,url:n}),i.engineData.scene&&this.dispatchEvent({type:"load-model",scene:i.engineData.scene,tile:i,url:n})))}).catch(y=>{u.aborted||(y.name==="AbortError"?s.remove(i):(o.remove(i),a.remove(i),i.internal.loadingState===1?r.queued--:i.internal.loadingState===2?r.downloading--:i.internal.loadingState===3?r.parsing--:i.internal.loadingState===4&&r.loaded--,r.failed++,console.error(`TilesRenderer : Failed to load tile at url "${i.content.uri}".`),console.error(y),i.internal.loadingState=-1,l.delete(i),s.setLoaded(i,!0),d.release(i,f),this.dispatchEvent({type:"load-error",tile:i,error:y,url:n})))})}};function dr(i){if(i===null||i.byteLength<4)return"";let e;if(e=i instanceof DataView?i:new DataView(i),String.fromCharCode(e.getUint8(0))==="{")return null;let t="";for(let n=0;n<4;n++)t+=String.fromCharCode(e.getUint8(n));return t}var nS=new TextDecoder;function yd(i){return nS.decode(i)}function rc(i){return i.replace(/[\\/][^\\/]+$/,"")+"/"}var Yr=class{constructor(){this.fetchOptions={},this.workingPath=""}loadAsync(i){return fetch(i,this.fetchOptions).then(e=>{if(!e.ok)throw Error(`Failed to load file "${i}" with status ${e.status} : ${e.statusText}`);return e.arrayBuffer()}).then(e=>(this.workingPath===""&&(this.workingPath=rc(i)),this.parse(e)))}resolveExternalURL(i){return new URL(i,this.workingPath).href}parse(i){throw Error("LoaderBase: Parse not implemented.")}};function mg(i,e,t,n,r,s){let a;switch(n){case"SCALAR":a=1;break;case"VEC2":a=2;break;case"VEC3":a=3;break;case"VEC4":a=4;break;default:throw Error(`FeatureTable : Feature type not provided for "${s}".`)}let o,l=t*a;switch(r){case"BYTE":o=new Int8Array(i,e,l);break;case"UNSIGNED_BYTE":o=new Uint8Array(i,e,l);break;case"SHORT":o=new Int16Array(i,e,l);break;case"UNSIGNED_SHORT":o=new Uint16Array(i,e,l);break;case"INT":o=new Int32Array(i,e,l);break;case"UNSIGNED_INT":o=new Uint32Array(i,e,l);break;case"FLOAT":o=new Float32Array(i,e,l);break;case"DOUBLE":o=new Float64Array(i,e,l);break;default:throw Error(`FeatureTable : Feature component type not provided for "${s}".`)}return o}var sc=class{constructor(i,e,t,n){this.buffer=i,this.binOffset=e+t,this.binLength=n;let r=null;if(t!==0){let s=new Uint8Array(i,e,t);r=JSON.parse(yd(s))}else r={};this.header=r}getKeys(){return Object.keys(this.header).filter(i=>i!=="extensions")}getData(i,e,t=null,n=null){let r=this.header;if(!(i in r))return null;let s=r[i];if(!(s instanceof Object)||Array.isArray(s))return s;{let{buffer:a,binOffset:o,binLength:l}=this,c=s.byteOffset||0,h=s.type||n,u=s.componentType||t;if("type"in s&&n&&s.type!==n)throw Error("FeatureTable: Specified type does not match expected type.");let d=o+c,f=mg(a,d,e,h,u,i);if(d+f.byteLength>o+l)throw Error("FeatureTable: Feature data read outside binary body length.");return f}}getBuffer(i,e){let{buffer:t,binOffset:n}=this;return t.slice(n+i,n+i+e)}},rS=class{constructor(i){this.batchTable=i;let e=i.header.extensions["3DTILES_batch_table_hierarchy"];this.classes=e.classes;for(let n of this.classes){let r=n.instances;for(let s in r)n.instances[s]=this._parseProperty(r[s],n.length,s)}if(this.instancesLength=e.instancesLength,this.classIds=this._parseProperty(e.classIds,this.instancesLength,"classIds"),this.parentCounts=e.parentCounts?this._parseProperty(e.parentCounts,this.instancesLength,"parentCounts"):Array(this.instancesLength).fill(1),e.parentIds){let n=this.parentCounts.reduce((r,s)=>r+s,0);this.parentIds=this._parseProperty(e.parentIds,n,"parentIds")}else this.parentIds=null;this.instancesIds=[];let t={};for(let n of this.classIds)t[n]=t[n]??0,this.instancesIds.push(t[n]),t[n]++}_parseProperty(i,e,t){if(Array.isArray(i))return i;{let{buffer:n,binOffset:r}=this.batchTable,s=i.byteOffset,a=i.componentType||"UNSIGNED_SHORT";return mg(n,r+s,e,"SCALAR",a,t)}}getDataFromId(i,e=Object.create(null)){let t=this.parentCounts[i];if(this.parentIds&&t>0){let o=0;for(let l=0;l<i;l++)o+=this.parentCounts[l];for(let l=0;l<t;l++){let c=this.parentIds[o+l];c!==i&&this.getDataFromId(c,e)}}let n=this.classIds[i],r=this.classes[n].instances,s=this.classes[n].name,a=this.instancesIds[i];for(let o in r)e[s]=e[s]||Object.create(null),e[s][o]=r[o][a];return e}},xd=class extends sc{constructor(i,e,t,n,r){super(i,t,n,r),this.count=e,this.extensions={};let s=this.header.extensions;s&&s["3DTILES_batch_table_hierarchy"]&&(this.extensions["3DTILES_batch_table_hierarchy"]=new rS(this))}getDataFromId(i,e=Object.create(null)){if(i<0||i>=this.count)throw Error(`BatchTable: id value "${i}" out of bounds for "${this.count}" features number.`);for(let t of this.getKeys()){let n=super.getData(t,this.count),r=ArrayBuffer.isView(n)?n.length/this.count:1;if(r===1)e[t]=n[i];else{let s=i*r;e[t]=Array.from(n.subarray(s,s+r))}}for(let t in this.extensions){let n=this.extensions[t];n.getDataFromId instanceof Function&&(e[t]=e[t]||Object.create(null),n.getDataFromId(i,e[t]))}return e}getPropertyArray(i){return super.getData(i,this.count)}},gg=class extends Yr{parse(i){let e=new DataView(i),t=dr(e);console.assert(t==="b3dm");let n=e.getUint32(4,!0);console.assert(n===1);let r=e.getUint32(8,!0);console.assert(r===i.byteLength);let s=e.getUint32(12,!0),a=e.getUint32(16,!0),o=e.getUint32(20,!0),l=e.getUint32(24,!0),c=new sc(i.slice(28,28+s+a),0,s,a),h=28+s+a,u=new xd(i.slice(h,h+o+l),c.getData("BATCH_LENGTH"),0,o,l),d=h+o+l;return{version:n,featureTable:c,batchTable:u,glbBytes:new Uint8Array(i,d,r-d)}}},yg=class extends Yr{parse(i){let e=new DataView(i),t=dr(e);console.assert(t==="i3dm");let n=e.getUint32(4,!0);console.assert(n===1);let r=e.getUint32(8,!0);console.assert(r===i.byteLength);let s=e.getUint32(12,!0),a=e.getUint32(16,!0),o=e.getUint32(20,!0),l=e.getUint32(24,!0),c=e.getUint32(28,!0),h=new sc(i.slice(32,32+s+a),0,s,a),u=32+s+a,d=new xd(i.slice(u,u+o+l),h.getData("INSTANCES_LENGTH"),0,o,l),f=u+o+l,p=new Uint8Array(i,f,r-f),y=null,g=null,m=null;if(c)y=p,g=Promise.resolve();else{let x=this.resolveExternalURL(yd(p));m=rc(x),g=fetch(x,this.fetchOptions).then(_=>{if(!_.ok)throw Error(`I3DMLoaderBase : Failed to load file "${x}" with status ${_.status} : ${_.statusText}`);return _.arrayBuffer()}).then(_=>{y=new Uint8Array(_)})}return g.then(()=>({version:n,featureTable:h,batchTable:d,glbBytes:y,gltfWorkingPath:m}))}},xg=class extends Yr{parse(i){let e=new DataView(i),t=dr(e);console.assert(t==="pnts");let n=e.getUint32(4,!0);console.assert(n===1);let r=e.getUint32(8,!0);console.assert(r===i.byteLength);let s=e.getUint32(12,!0),a=e.getUint32(16,!0),o=e.getUint32(20,!0),l=e.getUint32(24,!0),c=new sc(i.slice(28,28+s+a),0,s,a),h=28+s+a,u=new xd(i.slice(h,h+o+l),c.getData("BATCH_LENGTH")||c.getData("POINTS_LENGTH"),0,o,l);return Promise.resolve({version:n,featureTable:c,batchTable:u})}},_g=class extends Yr{parse(i){let e=new DataView(i),t=dr(e);console.assert(t==="cmpt",'CMPTLoader: The magic bytes equal "cmpt".');let n=e.getUint32(4,!0);console.assert(n===1,'CMPTLoader: The version listed in the header is "1".');let r=e.getUint32(8,!0);console.assert(r===i.byteLength,"CMPTLoader: The contents buffer length listed in the header matches the file.");let s=e.getUint32(12,!0),a=[],o=16;for(let l=0;l<s;l++){let c=new DataView(i,o,12),h=dr(c),u=c.getUint32(4,!0),d=c.getUint32(8,!0),f=new Uint8Array(i,o,d);a.push({type:h,buffer:f,version:u}),o+=d}return{version:n,tiles:a}}};var sS=Math.PI,Gw=sS/2;function vg(i){let e=0;for(let n in i.attributes){let r=i.getAttribute(n);e+=r.count*r.itemSize*r.array.BYTES_PER_ELEMENT}let t=i.getIndex();return e+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,e}function _d(i,e){if(e===Am)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ha||e===zl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Ha)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gn=class extends Ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=pn.extractUrlBase(e);a=pn.resolveURL(c,this.path)}else a=pn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new fn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wg){try{a[st.KHR_BINARY_GLTF]=new Vd(e)}catch(u){r&&r(u);return}s=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new jd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new Td;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new Hd(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new Gd;break;case st.KHR_MESH_QUANTIZATION:a[u]=new Wd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function aS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sd=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Bt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ci(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ll(h),c.distance=u;break;case"spot":c=new Il(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Bn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Td=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Vi}extendParams(e,t,n){let r=[];e.color=new Ve(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,pt))}return Promise.all(r)}},wd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ed=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(o,o)}return Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Bt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,pt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ve().setRGB(o[0],o[1],o[2],Bt),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ve().setRGB(o[0],o[1],o[2],Bt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,pt)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ai}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Fd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},kd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Bd=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,r.mode,r.filter),f})})}else return null}},zd=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Xi.TRIANGLES&&c.mode!==Xi.TRIANGLE_STRIP&&c.mode!==Xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let y=new Ie,g=new I,m=new yt,x=new I(1,1,1),_=new Us(p.geometry,p.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&x.fromBufferAttribute(l.SCALE,b),_.setMatrixAt(b,y.compose(g,m,x));for(let b in l)if(b==="_COLOR_0"){let S=l[b];_.instanceColor=new Br(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&p.geometry.setAttribute(b,l[b]);At.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},wg="glTF",Za=12,bg={JSON:1313821514,BIN:5130562},Vd=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Za,s=new DataView(e,Za),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===bg.JSON){let c=new Uint8Array(e,Za+a,o);this.content=n.decode(c)}else if(l===bg.BIN){let c=Za+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=qd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=qd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=$s[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(f){for(let p in f.attributes){let y=f.attributes[p],g=l[p];g!==void 0&&(y.normalized=g)}u(f)},o,c,Bt,d)})})}},Gd=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Wd=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},ac=class extends sr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,y=p-c,g=-2*f+3*d,m=f-d,x=1-g,_=m-d+u;for(let b=0;b!==o;b++){let S=a[y+b+o],T=a[y+b+l]*h,A=a[p+b+o],C=a[p+b]*h;s[b]=x*S+_*T+g*A+m*C}return s}},oS=new yt,Xd=class extends ac{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return oS.fromArray(s).normalize().toArray(s),s}},Xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},$s={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mg={9728:Qt,9729:si,9984:Yu,9985:Ea,9986:ys,9987:un},Sg={33071:Rn,33648:Or,10497:Pn},vd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lS={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},bd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:dn})),i.DefaultMaterial}function jr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hS(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function uS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dS(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Md(t.attributes):e=i.indices+":"+Md(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Md(i.targets[n]);return e}function Md(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var pS=new Ie,jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new aS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Bs(this.options.manager):this.textureLoader=new Vs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return jr(s,o,r),Bn(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(pn.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=vd[r.type],o=$s[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new tt(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=vd[r.type],c=$s[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0,y,g;if(f&&f!==u){let m=Math.floor(d/f),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count,_=t.cache.get(x);_||(y=new c(o,m*f,r.count*f/h),_=new Ua(y,f/h),t.cache.add(x,_)),g=new Na(_,l,d%f/h,p)}else o===null?y=new c(r.count*l):y=new c(o,d,r.count*l),g=new tt(y,l,p);if(r.sparse!==void 0){let m=vd.SCALAR,x=$s[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,S=new x(a[1],_,r.sparse.count*m),T=new c(a[2],b,r.sparse.count*l);o!==null&&(g=new tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=S.length;A<C;A++){let O=S[A];if(g.setX(O,T[A*l]),l>=2&&g.setY(O,T[A*l+1]),l>=3&&g.setZ(O,T[A*l+2]),l>=4&&g.setW(O,T[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Mg[d.magFilter]||si,h.minFilter=Mg[d.minFilter]||un,h.wrapS=Sg[d.wrapS]||Pn,h.wrapT=Sg[d.wrapT]||Pn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(y){let g=new Nt(y);g.needsUpdate=!0,d(g)}),t.load(pn.resolveURL(u,s.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Bn(u,a),u.userData.mimeType=a.mimeType||fS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new nr,xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ns,xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=r[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Ve(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Bt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Oi);let h=s.alphaMode||bd.OPAQUE;if(h===bd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===bd.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Vi&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new He(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Vi&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Vi){let u=s.emissiveFactor;o.emissive=new Ve().setRGB(u[0],u[1],u[2],Bt)}return s.emissiveTexture!==void 0&&a!==Vi&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,pt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),Bn(u,s),t.associations.set(u,{materials:e}),s.extensions&&jr(r,u,s),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Tg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=dS(c),u=r[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Tg(new Rt,c,t),r[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?cS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let y=h[f],g=a[f],m,x=c[f];if(g.mode===Xi.TRIANGLES||g.mode===Xi.TRIANGLE_STRIP||g.mode===Xi.TRIANGLE_FAN||g.mode===void 0)m=s.isSkinnedMesh===!0?new Tl(y,x):new Tt(y,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===Xi.TRIANGLE_STRIP?m.geometry=_d(m.geometry,zl):g.mode===Xi.TRIANGLE_FAN&&(m.geometry=_d(m.geometry,Ha));else if(g.mode===Xi.LINES)m=new Fa(y,x);else if(g.mode===Xi.LINE_STRIP)m=new Os(y,x);else if(g.mode===Xi.LINE_LOOP)m=new Rl(y,x);else if(g.mode===Xi.POINTS)m=new zr(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&uS(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),Bn(m,s),g.extensions&&jr(r,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&jr(r,u[0],s),u[0];let d=new bt;s.extensions&&jr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(We.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new In(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Ie;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new wl(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let f=r.channels[u],p=r.samplers[f.sampler],y=f.target,g=y.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,x=r.parameters!==void 0?r.parameters[p.output]:p.output;y.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],y=u[3],g=u[4],m=[];for(let x=0,_=d.length;x<_;x++){let b=d[x],S=f[x],T=p[x],A=y[x],C=g[x];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let O=n._createAnimationTracks(b,S,T,A,C);if(O)for(let v=0;v<O.length;v++)m.push(O[v])}return new Pl(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Oa:c.length>1?h=new bt:c.length===1?h=c[0]:h=new At,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),Bn(h,s),s.extensions&&jr(n,h,s),s.matrix!==void 0){let u=new Ie;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new bt;n.name&&(s.name=r.createUniqueName(n.name)),Bn(s,n),n.extensions&&jr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of r.associations)(d instanceof xi||d instanceof Nt)&&u.set(d,f);return h.traverse(d=>{let f=r.associations.get(d);f!=null&&u.set(d,f)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];fr[s.path]===fr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(fr[s.path]){case fr.weights:c=Ln;break;case fr.rotation:c=Dn;break;case fr.position:case fr.scale:c=Un;break;default:n.itemSize===1?c=Ln:c=Un;break}let h=r.interpolation!==void 0?lS[r.interpolation]:Cs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+fr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yd(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Dn?Xd:ac;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mS(i,e,t){let n=e.attributes,r=new Et;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=Yd($s[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let y=Yd($s[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new qt;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Tg(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=qd[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return lt.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Bn(i,e),mS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?hS(i,e.targets,t):i})}var rf=class extends gg{constructor(i=cr){super(),this.manager=i,this.adjustmentTransform=new Ie}parse(i){let e=super.parse(i),t=e.glbBytes.slice().buffer;return new Promise((n,r)=>{let s=this.manager,a=this.fetchOptions,o=s.getHandler("path.gltf")||new gn(s);a.credentials==="include"&&a.mode==="cors"&&o.setCrossOrigin("use-credentials"),"credentials"in a&&o.setWithCredentials(a.credentials==="include"),a.headers&&o.setRequestHeader(a.headers);let l=this.workingPath;!/[\\/]$/.test(l)&&l.length&&(l+="/");let c=this.adjustmentTransform;o.parse(t,l,h=>{let{batchTable:u,featureTable:d}=e,{scene:f}=h,p=d.getData("RTC_CENTER",1,"FLOAT","VEC3");p&&(f.position.x+=p[0],f.position.y+=p[1],f.position.z+=p[2]),h.scene.updateMatrix(),h.scene.matrix.multiply(c),h.scene.matrix.decompose(h.scene.position,h.scene.quaternion,h.scene.scale),h.batchTable=u,h.featureTable=d,f.batchTable=u,f.featureTable=d,n(h)},r)})}};function gS(i){let e=i>>11,t=i>>5&63,n=i&31;return[Math.round(e/31*255),Math.round(t/63*255),Math.round(n/31*255)]}var $a=new He;function yS(i,e,t=new I){$a.set(i,e).divideScalar(255).multiplyScalar(2).subScalar(1),t.set($a.x,$a.y,1-Math.abs($a.x)-Math.abs($a.y));let n=We.clamp(-t.z,0,1);return t.x>=0?t.setX(t.x-n):t.setX(t.x+n),t.y>=0?t.setY(t.y-n):t.setY(t.y+n),t.normalize(),t}var Eg={RGB:"color",POSITION:"position"},sf=class extends xg{constructor(i=cr){super(),this.manager=i}parse(i){return super.parse(i).then(async e=>{let{featureTable:t,batchTable:n}=e,r=new nr,s=t.header.extensions,a=new I,o;if(s&&s["3DTILES_draco_point_compression"]){let{byteOffset:h,byteLength:u,properties:d}=s["3DTILES_draco_point_compression"],f=this.manager.getHandler("draco.drc");if(f==null)throw Error("PNTSLoader: dracoLoader not available.");let p={};for(let m in d)if(m in Eg&&m in d){let x=Eg[m];p[x]=d[m]}let y={attributeIDs:p,attributeTypes:{position:"Float32Array",color:"Uint8Array"},useUniqueIDs:!0},g=t.getBuffer(h,u);o=await f.decodeGeometry(g,y),o.attributes.color&&(r.vertexColors=!0)}else{let h=t.getData("POINTS_LENGTH"),u=t.getData("POSITION",h,"FLOAT","VEC3"),d=t.getData("NORMAL",h,"FLOAT","VEC3"),f=t.getData("NORMAL_OCT16P",h,"UNSIGNED_BYTE","VEC2"),p=t.getData("RGB",h,"UNSIGNED_BYTE","VEC3"),y=t.getData("RGBA",h,"UNSIGNED_BYTE","VEC4"),g=t.getData("RGB565",h,"UNSIGNED_SHORT","SCALAR"),m=t.getData("CONSTANT_RGBA",h,"UNSIGNED_BYTE","VEC4"),x=t.getData("POSITION_QUANTIZED",h,"UNSIGNED_SHORT","VEC3"),_=t.getData("QUANTIZED_VOLUME_SCALE",h,"FLOAT","VEC3"),b=t.getData("QUANTIZED_VOLUME_OFFSET",h,"FLOAT","VEC3");if(o=new Rt,x){let S=new Float32Array(h*3);for(let T=0;T<h;T++)for(let A=0;A<3;A++){let C=3*T+A;S[C]=x[C]/65535*_[A]}a.x=b[0],a.y=b[1],a.z=b[2],o.setAttribute("position",new tt(S,3,!1))}else o.setAttribute("position",new tt(u,3,!1));if(d!==null)o.setAttribute("normal",new tt(d,3,!1));else if(f!==null){let S=new Float32Array(h*3),T=new I;for(let A=0;A<h;A++){let C=yS(f[A*2],f[A*2+1],T);S[A*3]=C.x,S[A*3+1]=C.y,S[A*3+2]=C.z}o.setAttribute("normal",new tt(S,3,!1))}if(y!==null)o.setAttribute("color",new tt(y,4,!0)),r.vertexColors=!0,r.transparent=!0,r.depthWrite=!1;else if(p!==null)o.setAttribute("color",new tt(p,3,!0)),r.vertexColors=!0;else if(g!==null){let S=new Uint8Array(h*3);for(let T=0;T<h;T++){let A=gS(g[T]);for(let C=0;C<3;C++){let O=3*T+C;S[O]=A[C]}}o.setAttribute("color",new tt(S,3,!0)),r.vertexColors=!0}else if(m!==null){r.color=new Ve(m[0],m[1],m[2]);let S=m[3]/255;S<1&&(r.opacity=S,r.transparent=!0,r.depthWrite=!1)}}let l=new zr(o,r);l.position.copy(a),e.scene=l,e.scene.featureTable=t,e.scene.batchTable=n;let c=t.getData("RTC_CENTER",1,"FLOAT","VEC3");return c&&(e.scene.position.x+=c[0],e.scene.position.y+=c[1],e.scene.position.z+=c[2]),e})}};function xS(i){let{x:e,y:t,z:n}=i;i.x=n,i.y=e,i.z=t}function _S(i){return-i+Math.PI/2}var Ag=new Dl,pr=new I,pi=new I,Zd=new I,qi=new Ie,yn=new Ie,$d=new qt,vi=new ui,Rg=new I,Cg=new I,Pg=new I,Ka=new I,oc=new zi,vS=1e-12,bS=.1;var ea=class{constructor(i=1,e=1,t=1){this.isEllipsoid=!0,this.name="",this.radius=new I(i,e,t)}intersectRay(i,e){return qi.makeScale(...this.radius).invert(),$d.center.set(0,0,0),$d.radius=1,oc.copy(i).applyMatrix4(qi),oc.intersectSphere($d,e)?(qi.makeScale(...this.radius),e.applyMatrix4(qi),e):null}getEastNorthUpFrame(i,e,t,n){return t.isMatrix4&&(n=t,t=0,console.warn('Ellipsoid: The signature for "getEastNorthUpFrame" has changed.')),this.getEastNorthUpAxes(i,e,Rg,Cg,Pg),this.getCartographicToPosition(i,e,t,Ka),n.makeBasis(Rg,Cg,Pg).setPosition(Ka)}getOrientedEastNorthUpFrame(i,e,t,n,r,s,a){return this.getObjectFrame(i,e,t,n,r,s,a,0)}getObjectFrame(i,e,t,n,r,s,a,o=2){return this.getEastNorthUpFrame(i,e,t,qi),vi.set(r,s,-n,"ZXY"),a.makeRotationFromEuler(vi).premultiply(qi),o===1?(vi.set(Math.PI/2,0,0,"XYZ"),yn.makeRotationFromEuler(vi),a.multiply(yn)):o===2&&(vi.set(-Math.PI/2,0,Math.PI,"XYZ"),yn.makeRotationFromEuler(vi),a.multiply(yn)),a}getCartographicFromObjectFrame(i,e,t=2){return t===1?(vi.set(-Math.PI/2,0,0,"XYZ"),yn.makeRotationFromEuler(vi).premultiply(i)):t===2?(vi.set(-Math.PI/2,0,Math.PI,"XYZ"),yn.makeRotationFromEuler(vi).premultiply(i)):yn.copy(i),Ka.setFromMatrixPosition(yn),this.getPositionToCartographic(Ka,e),this.getEastNorthUpFrame(e.lat,e.lon,0,qi).invert(),yn.premultiply(qi),vi.setFromRotationMatrix(yn,"ZXY"),e.azimuth=-vi.z,e.elevation=vi.x,e.roll=vi.y,e}getEastNorthUpAxes(i,e,t,n,r,s=Ka){this.getCartographicToPosition(i,e,0,s),this.getCartographicToNormal(i,e,r),t.set(-s.y,s.x,0).normalize(),n.crossVectors(r,t).normalize()}getCartographicToPosition(i,e,t,n){this.getCartographicToNormal(i,e,pr);let r=this.radius;pi.copy(pr),pi.x*=r.x**2,pi.y*=r.y**2,pi.z*=r.z**2;let s=Math.sqrt(pr.dot(pi));return pi.divideScalar(s),n.copy(pi).addScaledVector(pr,t)}getPositionToCartographic(i,e){this.getPositionToSurfacePoint(i,pi),this.getPositionToNormal(pi,pr);let t=Zd.subVectors(i,pi);return e.lon=Math.atan2(pr.y,pr.x),e.lat=Math.asin(pr.z),e.height=Math.sign(t.dot(i))*t.length(),e}getCartographicToNormal(i,e,t){return Ag.set(1,_S(i),e),t.setFromSpherical(Ag).normalize(),xS(t),t}getPositionToNormal(i,e){let t=this.radius;return e.copy(i),e.x/=t.x**2,e.y/=t.y**2,e.z/=t.z**2,e.normalize(),e}getPositionToSurfacePoint(i,e){let t=this.radius,n=1/t.x**2,r=1/t.y**2,s=1/t.z**2,a=i.x*i.x*n,o=i.y*i.y*r,l=i.z*i.z*s,c=a+o+l,h=Math.sqrt(1/c),u=pi.copy(i).multiplyScalar(h);if(c<bS)return isFinite(h)?e.copy(u):null;let d=Zd.set(u.x*n*2,u.y*r*2,u.z*s*2),f=(1-h)*i.length()/(.5*d.length()),p=0,y,g,m,x,_,b,S,T,A,C,O;do{f-=p,m=1/(1+f*n),x=1/(1+f*r),_=1/(1+f*s),b=m*m,S=x*x,T=_*_,A=b*m,C=S*x,O=T*_,y=a*b+o*S+l*T-1,g=a*A*n+o*C*r+l*O*s;let v=-2*g;p=y/v}while(Math.abs(y)>vS);return e.set(i.x*m,i.y*x,i.z*_)}calculateHorizonDistance(i,e){let t=this.calculateEffectiveRadius(i);return Math.sqrt(2*t*e+e**2)}calculateEffectiveRadius(i){let e=this.radius.x,t=1-this.radius.z**2/e**2,n=i*We.DEG2RAD,r=Math.sin(n)**2;return e/Math.sqrt(1-t*r)}getPositionElevation(i){this.getPositionToSurfacePoint(i,pi);let e=Zd.subVectors(i,pi);return Math.sign(e.dot(i))*e.length()}closestPointToRayEstimate(i,e){return this.intersectRay(i,e)?e:(qi.makeScale(...this.radius).invert(),oc.copy(i).applyMatrix4(qi),pi.set(0,0,0),oc.closestPointToPoint(pi,e).normalize(),qi.makeScale(...this.radius),e.applyMatrix4(qi))}copy(i){return this.radius.copy(i.radius),this}clone(){return new this.constructor().copy(this)}},ta=new ea(...sg);ta.name="WGS84 Earth";var lc=new I,Ks=new I,Js=new I,Kd=new I,cc=new yt,hc=new I,Qs=new Ie,Ig=new Ie,Lg=new I,Dg=new Ie,Jd=new yt,Qd={};function Ug(i,e,t,n){if(i=i/t*2-1,e=e/t*2-1,n.x=i,n.y=e,n.z=1-Math.abs(i)-Math.abs(e),n.z<0){let r=n.x;n.x=(1-Math.abs(n.y))*(r>=0?1:-1),n.y=(1-Math.abs(r))*(n.y>=0?1:-1)}return n.normalize(),n}var af=class extends yg{constructor(i=cr){super(),this.manager=i,this.adjustmentTransform=new Ie,this.ellipsoid=ta.clone()}resolveExternalURL(i){return this.manager.resolveURL(super.resolveExternalURL(i))}parse(i){return super.parse(i).then(e=>{let{featureTable:t,batchTable:n}=e,r=e.glbBytes.slice().buffer;return new Promise((s,a)=>{let o=this.fetchOptions,l=this.manager,c=l.getHandler("path.gltf")||new gn(l);o.credentials==="include"&&o.mode==="cors"&&c.setCrossOrigin("use-credentials"),"credentials"in o&&c.setWithCredentials(o.credentials==="include"),o.headers&&c.setRequestHeader(o.headers);let h=e.gltfWorkingPath??this.workingPath;/[\\/]$/.test(h)||(h+="/");let u=this.adjustmentTransform;c.parse(r,h,d=>{let f=t.getData("INSTANCES_LENGTH"),p=t.getData("POSITION",f,"FLOAT","VEC3"),y=t.getData("POSITION_QUANTIZED",f,"UNSIGNED_SHORT","VEC3"),g=t.getData("QUANTIZED_VOLUME_OFFSET",1,"FLOAT","VEC3"),m=t.getData("QUANTIZED_VOLUME_SCALE",1,"FLOAT","VEC3"),x=t.getData("NORMAL_UP",f,"FLOAT","VEC3"),_=t.getData("NORMAL_RIGHT",f,"FLOAT","VEC3"),b=t.getData("NORMAL_UP_OCT32P",f,"UNSIGNED_SHORT","VEC2"),S=t.getData("NORMAL_RIGHT_OCT32P",f,"UNSIGNED_SHORT","VEC2"),T=t.getData("SCALE_NON_UNIFORM",f,"FLOAT","VEC3"),A=t.getData("SCALE",f,"FLOAT","SCALAR"),C=t.getData("RTC_CENTER",1,"FLOAT","VEC3"),O=t.getData("EAST_NORTH_UP");if(!p&&y){p=new Float32Array(f*3);for(let D=0;D<f;D++)p[D*3+0]=g[0]+y[D*3+0]/65535*m[0],p[D*3+1]=g[1]+y[D*3+1]/65535*m[1],p[D*3+2]=g[2]+y[D*3+2]/65535*m[2]}let v=new I;for(let D=0;D<f;D++)v.x+=p[D*3+0]/f,v.y+=p[D*3+1]/f,v.z+=p[D*3+2]/f;let w=[],B=[];d.scene.updateMatrixWorld(),d.scene.traverse(D=>{if(D.isMesh){B.push(D);let{geometry:U,material:N}=D,L=new Us(U,N,f);L.position.copy(v),C&&(L.position.x+=C[0],L.position.y+=C[1],L.position.z+=C[2]),w.push(L)}});for(let D=0;D<f;D++){Kd.set(p[D*3+0]-v.x,p[D*3+1]-v.y,p[D*3+2]-v.z),cc.identity(),x&&_?(Ks.set(x[D*3+0],x[D*3+1],x[D*3+2]),Js.set(_[D*3+0],_[D*3+1],_[D*3+2]),lc.crossVectors(Js,Ks).normalize(),Qs.makeBasis(Js,Ks,lc),cc.setFromRotationMatrix(Qs)):b&&S&&(Ug(b[D*2+0],b[D*2+1],65535,Ks),Ug(S[D*2+0],S[D*2+1],65535,Js),lc.crossVectors(Js,Ks).normalize(),Qs.makeBasis(Js,Ks,lc),cc.setFromRotationMatrix(Qs)),hc.set(1,1,1),T&&hc.set(T[D*3+0],T[D*3+1],T[D*3+2]),A&&hc.multiplyScalar(A[D]);for(let U=0,N=w.length;U<N;U++){let L=w[U];Jd.copy(cc),O&&(L.updateMatrixWorld(),Lg.copy(Kd).applyMatrix4(L.matrixWorld),this.ellipsoid.getPositionToCartographic(Lg,Qd),this.ellipsoid.getEastNorthUpFrame(Qd.lat,Qd.lon,Dg),Jd.setFromRotationMatrix(Dg)),Qs.compose(Kd,Jd,hc).multiply(u);let Y=B[U];Ig.multiplyMatrices(Qs,Y.matrixWorld),L.setMatrixAt(D,Ig)}}d.scene.clear(),d.scene.add(...w),d.batchTable=n,d.featureTable=t,d.scene.batchTable=n,d.scene.featureTable=t,s(d)},a)})})}},Hg=class extends _g{constructor(i=cr){super(),this.manager=i,this.adjustmentTransform=new Ie,this.ellipsoid=ta.clone()}parse(i){let e=super.parse(i),{manager:t,ellipsoid:n,adjustmentTransform:r}=this,s=[];for(let a in e.tiles){let{type:o,buffer:l}=e.tiles[a];switch(o){case"b3dm":{let c=l.slice(),h=new rf(t);h.workingPath=this.workingPath,h.fetchOptions=this.fetchOptions,h.adjustmentTransform.copy(r);let u=h.parse(c.buffer);s.push(u);break}case"pnts":{let c=l.slice(),h=new sf(t);h.workingPath=this.workingPath,h.fetchOptions=this.fetchOptions;let u=h.parse(c.buffer);s.push(u);break}case"i3dm":{let c=l.slice(),h=new af(t);h.workingPath=this.workingPath,h.fetchOptions=this.fetchOptions,h.ellipsoid.copy(n),h.adjustmentTransform.copy(r);let u=h.parse(c.buffer);s.push(u);break}}}return Promise.all(s).then(a=>{let o=new bt;return a.forEach(l=>{o.add(l.scene)}),{tiles:a,scene:o}})}},Ja=new Ie,MS=class extends bt{constructor(i){super(),this.isTilesGroup=!0,this.name="TilesRenderer.TilesGroup",this.tilesRenderer=i,this.matrixWorldInverse=new Ie}raycast(i,e){return this.tilesRenderer.raycast(i,e),!1}updateMatrixWorld(i){if(this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldNeedsUpdate||i){this.parent===null?Ja.copy(this.matrix):Ja.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1;let e=Ja.elements,t=this.matrixWorld.elements,n=!1;for(let r=0;r<16;r++){let s=e[r],a=t[r];if(Math.abs(s-a)>2**-52){n=!0;break}}if(n){this.matrixWorld.copy(Ja),this.matrixWorldInverse.copy(Ja).invert();let r=this.children;for(let l=0,c=r.length;l<c;l++)r[l].updateMatrixWorld(!0);let{tilesRenderer:s}=this,{activeTiles:a,visibleTiles:o}=s;a.forEach(l=>{o.has(l)||l.engineData.scene.updateMatrixWorld(!0)})}}}updateWorldMatrix(i,e){this.parent&&i&&this.parent.updateWorldMatrix(i,!1),this.updateMatrixWorld(!0)}},SS=new zi;function TS(i,e,t,n){let{scene:r}=i.engineData;t.invokeOnePlugin(s=>s.raycastTile&&s.raycastTile(i,r,e,n))||e.intersectObject(r,!0,n)}function wS(i){return"traversal"in i}function Gg(i,e,t,n,r=null){if(!wS(e))return;let{group:s,activeTiles:a}=i,{boundingVolume:o}=e.engineData;if(r===null&&(r=SS,r.copy(t.ray).applyMatrix4(s.matrixWorldInverse)),!e.traversal.used||!o.intersectsRay(r))return;a.has(e)&&TS(e,t,i,n);let l=e.children;for(let c=0,h=l.length;c<h;c++)Gg(i,l[c],t,n,r)}var uc=new I,dc=new I,bi=new I,fc=new zi,mc=class{constructor(i=new Et,e=new Ie){this.box=i.clone(),this.transform=e.clone(),this.inverseTransform=new Ie,this.points=Array(8).fill().map(()=>new I),this.planes=[,,,,,,].fill().map(()=>new en)}copy(i){return this.box.copy(i.box),this.transform.copy(i.transform),this.update(),this}clone(){return new this.constructor().copy(this)}clampPoint(i,e){return e.copy(i).applyMatrix4(this.inverseTransform).clamp(this.box.min,this.box.max).applyMatrix4(this.transform)}distanceToPoint(i){return this.clampPoint(i,bi).distanceTo(i)}containsPoint(i){return bi.copy(i).applyMatrix4(this.inverseTransform),this.box.containsPoint(bi)}intersectsRay(i){return fc.copy(i).applyMatrix4(this.inverseTransform),fc.intersectsBox(this.box)}intersectRay(i,e){return fc.copy(i).applyMatrix4(this.inverseTransform),fc.intersectBox(this.box,e)?(e.applyMatrix4(this.transform),e):null}update(){let{points:i,inverseTransform:e,transform:t,box:n}=this;e.copy(t).invert();let{min:r,max:s}=n,a=0;for(let o=-1;o<=1;o+=2)for(let l=-1;l<=1;l+=2)for(let c=-1;c<=1;c+=2)i[a].set(o<0?r.x:s.x,l<0?r.y:s.y,c<0?r.z:s.z).applyMatrix4(t),a++;this.updatePlanes()}updatePlanes(){uc.copy(this.box.min).applyMatrix4(this.transform),dc.copy(this.box.max).applyMatrix4(this.transform),bi.set(0,0,1).transformDirection(this.transform),this.planes[0].setFromNormalAndCoplanarPoint(bi,uc),this.planes[1].setFromNormalAndCoplanarPoint(bi,dc).negate(),bi.set(0,1,0).transformDirection(this.transform),this.planes[2].setFromNormalAndCoplanarPoint(bi,uc),this.planes[3].setFromNormalAndCoplanarPoint(bi,dc).negate(),bi.set(1,0,0).transformDirection(this.transform),this.planes[4].setFromNormalAndCoplanarPoint(bi,uc),this.planes[5].setFromNormalAndCoplanarPoint(bi,dc).negate()}intersectsSphere(i){return this.clampPoint(i.center,bi),bi.distanceToSquared(i.center)<=i.radius*i.radius}intersectsFrustum(i){return this._intersectsPlaneShape(i.planes,i.points)}intersectsOBB(i){return this._intersectsPlaneShape(i.planes,i.points)}_intersectsPlaneShape(i,e){let t=this.points,n=this.planes;for(let r=0;r<6;r++){let s=i[r],a=-1/0;for(let o=0;o<8;o++){let l=t[o],c=s.distanceToPoint(l);a=a<c?c:a}if(a<0)return!1}for(let r=0;r<6;r++){let s=n[r],a=-1/0;for(let o=0;o<8;o++){let l=e[o],c=s.distanceToPoint(l);a=a<c?c:a}if(a<0)return!1}return!0}},to=Math.PI,ef=to/2,Qa=new I,Zr=new I,cn=new I,$e=new I,mi=new Ie,ES=new Et,Ng=new Ie;function mr(i,e){e.radius=Math.max(e.radius,i.distanceToSquared(e.center))}function Og(i){return i.x!==i.y}var of=class extends ea{constructor(i=1,e=1,t=1,n=-ef,r=ef,s=0,a=2*to,o=0,l=0){super(i,e,t),this.latStart=n,this.latEnd=r,this.lonStart=s,this.lonEnd=a,this.heightStart=o,this.heightEnd=l}getBoundingBox(i,e){Og(this.radius)&&console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported.");let{latStart:t,latEnd:n,lonStart:r,lonEnd:s,heightStart:a,heightEnd:o}=this,l=(t+n)*.5,c=(r+s)*.5,h=t>0,u=n<0,d;d=h?t:u?n:0;let{min:f,max:p}=i;f.setScalar(1/0),p.setScalar(-1/0),s-r<=to?(this.getCartographicToNormal(l,c,cn),Zr.set(0,0,1),Qa.crossVectors(Zr,cn).normalize(),Zr.crossVectors(cn,Qa).normalize(),e.makeBasis(Qa,Zr,cn),mi.copy(e).invert(),this.getCartographicToPosition(d,r,o,$e).applyMatrix4(mi),p.x=Math.abs($e.x),f.x=-p.x,this.getCartographicToPosition(n,r,o,$e).applyMatrix4(mi),p.y=$e.y,this.getCartographicToPosition(n,c,o,$e).applyMatrix4(mi),p.y=Math.max($e.y,p.y),this.getCartographicToPosition(t,r,o,$e).applyMatrix4(mi),f.y=$e.y,this.getCartographicToPosition(t,c,o,$e).applyMatrix4(mi),f.y=Math.min($e.y,f.y),this.getCartographicToPosition(l,c,o,$e).applyMatrix4(mi),p.z=$e.z,this.getCartographicToPosition(t,r,a,$e).applyMatrix4(mi),f.z=$e.z,this.getCartographicToPosition(n,r,a,$e).applyMatrix4(mi),f.z=Math.min($e.z,f.z)):(this.getCartographicToPosition(d,c,o,cn),cn.z=0,cn.length()<1e-10?cn.set(1,0,0):cn.normalize(),Zr.set(0,0,1),Qa.crossVectors(cn,Zr).normalize(),e.makeBasis(Qa,Zr,cn),mi.copy(e).invert(),this.getCartographicToPosition(d,c+ef,o,$e).applyMatrix4(mi),p.x=Math.abs($e.x),f.x=-p.x,this.getCartographicToPosition(n,0,u?a:o,$e).applyMatrix4(mi),p.y=$e.y,this.getCartographicToPosition(t,0,h?a:o,$e).applyMatrix4(mi),f.y=$e.y,this.getCartographicToPosition(d,c,o,$e).applyMatrix4(mi),p.z=$e.z,this.getCartographicToPosition(d,s,o,$e).applyMatrix4(mi),f.z=$e.z),i.getCenter($e),i.min.sub($e).multiplyScalar(1.0000000000001),i.max.sub($e).multiplyScalar(1.0000000000001),$e.applyMatrix4(e),e.setPosition($e)}getBoundingSphere(i){Og(this.radius)&&console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported."),this.getBoundingBox(ES,Ng),i.center.setFromMatrixPosition(Ng),i.radius=0;let{latStart:e,latEnd:t,lonStart:n,lonEnd:r,heightStart:s,heightEnd:a}=this,o=(e+t)*.5,l=(n+r)*.5,c=e>0,h=t<0,u;u=c?e:h?t:0,this.getCartographicToPosition(u,n,a,$e),mr($e,i),this.getCartographicToPosition(t,n,a,$e),mr($e,i),this.getCartographicToPosition(t,l,a,$e),mr($e,i),this.getCartographicToPosition(e,n,a,$e),mr($e,i),this.getCartographicToPosition(e,l,a,$e),mr($e,i),this.getCartographicToPosition(o,l,a,$e),mr($e,i),this.getCartographicToPosition(e,n,s,$e),mr($e,i),r-n>to&&(this.getCartographicToPosition(u,l+to,a,$e),mr($e,i)),i.radius=Math.sqrt(i.radius)*1.0000000000001}},zn=new I,Vn=new I,Hn=new I,Fg=new I,kg=new I,AS=class{constructor(){this.sphere=null,this.obb=null,this.region=null,this.regionObb=null}intersectsRay(i){let e=this.sphere,t=this.obb||this.regionObb;return!(e&&!i.intersectsSphere(e)||t&&!t.intersectsRay(i))}intersectRay(i,e=null){let t=this.sphere,n=this.obb||this.regionObb,r=-1/0,s=-1/0;t&&i.intersectSphere(t,Fg)&&(r=t.containsPoint(i.origin)?0:i.origin.distanceToSquared(Fg)),n&&n.intersectRay(i,kg)&&(s=n.containsPoint(i.origin)?0:i.origin.distanceToSquared(kg));let a=Math.max(r,s);return a===-1/0?null:(i.at(Math.sqrt(a),e),e)}distanceToPoint(i){let e=this.sphere,t=this.obb||this.regionObb,n=-1/0,r=-1/0;return e&&(n=Math.max(e.distanceToPoint(i),0)),t&&(r=t.distanceToPoint(i)),n>r?n:r}intersectsFrustum(i){let e=this.obb||this.regionObb,t=this.sphere;return t&&!i.intersectsSphere(t)||e&&!e.intersectsFrustum(i)?!1:!!(t||e)}intersectsSphere(i){let e=this.obb||this.regionObb,t=this.sphere;return t&&!t.intersectsSphere(i)||e&&!e.intersectsSphere(i)?!1:!!(t||e)}intersectsOBB(i){let e=this.obb||this.regionObb,t=this.sphere;return t&&!i.intersectsSphere(t)||e&&!e.intersectsOBB(i)?!1:!!(t||e)}getOBB(i,e){let t=this.obb||this.regionObb;t?(i.copy(t.box),e.copy(t.transform)):(this.getAABB(i),e.identity())}getAABB(i){if(this.sphere)this.sphere.getBoundingBox(i);else{let e=this.obb||this.regionObb;i.copy(e.box).applyMatrix4(e.transform)}}getSphere(i){if(this.sphere)i.copy(this.sphere);else if(this.region)this.region.getBoundingSphere(i);else{let e=this.obb||this.regionObb;e.box.getBoundingSphere(i),i.applyMatrix4(e.transform)}}setObbData(i,e){let t=new mc;zn.set(i[3],i[4],i[5]),Vn.set(i[6],i[7],i[8]),Hn.set(i[9],i[10],i[11]);let n=zn.length(),r=Vn.length(),s=Hn.length();zn.normalize(),Vn.normalize(),Hn.normalize(),n===0&&zn.crossVectors(Vn,Hn),r===0&&Vn.crossVectors(zn,Hn),s===0&&Hn.crossVectors(zn,Vn),t.transform.set(zn.x,Vn.x,Hn.x,i[0],zn.y,Vn.y,Hn.y,i[1],zn.z,Vn.z,Hn.z,i[2],0,0,0,1).premultiply(e),t.box.min.set(-n,-r,-s),t.box.max.set(n,r,s),t.update(),this.obb=t}setSphereData(i,e,t,n,r){let s=new qt;s.center.set(i,e,t),s.radius=n,s.applyMatrix4(r),this.sphere=s}setRegionData(i,e,t,n,r,s,a){let o=new of(...i.radius,t,r,e,n,s,a),l=new mc;o.getBoundingBox(l.box,l.transform),l.update(),this.region=o,this.regionObb=l}},RS=new Qe;function CS(i,e,t,n){let r=RS.set(i.normal.x,i.normal.y,i.normal.z,e.normal.x,e.normal.y,e.normal.z,t.normal.x,t.normal.y,t.normal.z);return n.set(-i.constant,-e.constant,-t.constant),n.applyMatrix3(r.invert()),n}var PS=class extends tr{constructor(){super(),this.points=Array(8).fill().map(()=>new I)}setFromProjectionMatrix(...i){return super.setFromProjectionMatrix(...i),this.calculateFrustumPoints(),this}calculateFrustumPoints(){let{planes:i,points:e}=this;[[i[0],i[3],i[4]],[i[1],i[3],i[4]],[i[0],i[2],i[4]],[i[1],i[2],i[4]],[i[0],i[3],i[5]],[i[1],i[3],i[5]],[i[0],i[2],i[5]],[i[1],i[2],i[5]]].forEach((t,n)=>{CS(t[0],t[1],t[2],e[n])})}};var nf=0;function Bg(i,e,t,n){try{return Gl.getByteLength(i,e,t,n)}catch{return nf}}function lf(i){if(!i)return 0;if(i.isExternalTexture)return i.userData?.byteLength??nf;let{format:e,type:t,image:n,mipmaps:r}=i;if(i.isCompressedTexture&&Array.isArray(r)&&r.length>0){let a=0;for(let o of r)o?.data?.byteLength?a+=o.data.byteLength:a+=Bg(o.width,o.height,e,t);return a}if(!n)return nf;let s=Bg(n.width,n.height,e,t);return s*=i.generateMipmaps?4/3:1,s}var IS=/^(?!data:|blob:).*\.(png|jpe?g|webp|avif|gif|bmp)([?#].*)?$/i;function LS(i){try{let e=typeof location<"u"?location.href:void 0;return new URL(i,e).href}catch{return i}}function DS(){if(typeof createImageBitmap>"u")return!1;if(typeof navigator<"u"){let{userAgent:i}=navigator,e=i.match(/Version\/(\d+)/);if(/^((?!chrome|android).)*safari/i.test(i)&&e&&parseInt(e[1],10)<17)return!1;let t=i.match(/Firefox\/([0-9]+)\./);if(t&&parseInt(t[1],10)<98)return!1}return!0}var US=class extends Ri{constructor(i,e){super(i),this.cache=e,this.imageLoader=DS()?new Vs(i):new Bs(i)}load(i,e,t,n){let{imageLoader:r}=this;r.setRequestHeader(this.requestHeader),r.setCrossOrigin(this.crossOrigin),this.cache.load(i,r,e,n)}},NS=class{constructor(){this.cache=new Map,this.sources=new WeakMap,this.activeParses=0,this.unused=new Set}beginParse(){this.activeParses++}endParse(){this.activeParses--,this.disposeUnused()}load(i,e,t,n){i=LS(i);let r=this.cache.get(i);r||(r={url:i,locked:new Set,promise:null},r.promise=e.loadAsync(i).then(s=>{let a=s.isTexture?s:new Nt(s);return this.sources.set(a.source,r),a}),this.cache.set(i,r),this.unused.add(r)),r.promise.then(s=>t(s.clone())).catch(s=>{this.cache.get(i)===r&&(this.cache.delete(i),this.unused.delete(r)),n(s)})}lockTexture(i){let e=this.sources.get(i.source);e&&(e.locked.add(i),this.unused.delete(e))}releaseTexture(i){let e=this.sources.get(i.source);return!e||(e.locked.delete(i),e.locked.size===0&&(this.unused.add(e),this.disposeUnused()),!1)}disposeUnused(){this.activeParses===0&&(this.unused.forEach(i=>{this.cache.get(i.url)===i&&this.cache.delete(i.url),i.promise.then(e=>{e.image instanceof ImageBitmap&&e.image.close(),e.dispose()}).catch(()=>{})}),this.unused.clear())}},Wg=Symbol("INITIAL_FRUSTUM_CULLED"),pc=new Ie,eo=new I,tf=new He,OS=new I(1,0,0),FS=new I(0,1,0),kS=()=>null,io=new NS,zg=i=>{i.dispose()},BS=i=>{io.releaseTexture(i)&&i.image instanceof ImageBitmap&&i.image.close(),i.dispose()};function Vg(i,e){i.traverse(t=>{t.frustumCulled=t[Wg]&&e})}var gc=class extends pg{get autoDisableRendererCulling(){return this._autoDisableRendererCulling}set autoDisableRendererCulling(i){this._autoDisableRendererCulling!==i&&(super._autoDisableRendererCulling=i,this.forEachLoadedModel(e=>{Vg(e,!i)}))}constructor(...i){super(...i),this.accelerateRaycast=!0,this.group=new MS(this),this.ellipsoid=ta.clone(),this.surface=this.ellipsoid,this.cameras=[],this.cameraMap=new Map,this.cameraInfo=[],this._upRotationMatrix=new Ie,this._autoDisableRendererCulling=!0,this.manager=new Ba,this._sharedImageLoader=new US(this.manager,io),this.manager.addHandler(IS,this._sharedImageLoader),this._listeners={}}addEventListener(i,e){yi.prototype.addEventListener.call(this,i,e)}hasEventListener(i,e){return yi.prototype.hasEventListener.call(this,i,e)}removeEventListener(i,e){yi.prototype.removeEventListener.call(this,i,e)}dispatchEvent(i){yi.prototype.dispatchEvent.call(this,i)}getBoundingBox(i){if(!this.root)return!1;let e=this.root.engineData.boundingVolume;return e?(e.getAABB(i),!0):!1}getOrientedBoundingBox(i,e){if(!this.root)return!1;let t=this.root.engineData.boundingVolume;return t?(t.getOBB(i,e),!0):!1}getBoundingSphere(i){if(!this.root)return!1;let e=this.root.engineData.boundingVolume;return e?(e.getSphere(i),!0):!1}forEachLoadedModel(i){this.traverse(e=>{let t=e.engineData&&e.engineData.scene;t&&i(t,e)},null,!1)}raycast(i,e){if(this.root){if(this.accelerateRaycast)Gg(this,this.root,i,e);else{let t=i.firstHitOnly?[]:e;for(let n of this.activeTiles){let{scene:r}=n.engineData;this.invokeOnePlugin(s=>s.raycastTile&&s.raycastTile(n,r,i,t))||i.intersectObject(r,!0,t)}i.firstHitOnly&&t.length>0&&(t.sort((n,r)=>n.distance-r.distance),e.push(t[0]))}this.invokeAllPlugins(t=>t!==this&&t.raycast&&t.raycast(i,e))}}hasCamera(i){return this.cameraMap.has(i)}setCamera(i){let e=this.cameras,t=this.cameraMap;return!t.has(i)&&(t.set(i,new He),e.push(i),this.dispatchEvent({type:"add-camera",camera:i}),!0)}setResolution(i,e,t){let n=this.cameraMap;if(!n.has(i))return!1;let r=e.isVector2?e.x:e,s=e.isVector2?e.y:t,a=n.get(i);return(a.width!==r||a.height!==s)&&(a.set(r,s),this.dispatchEvent({type:"camera-resolution-change"})),!0}getResolution(i,e){let t=this.cameraMap.get(i);return t?e.copy(t):null}setResolutionFromRenderer(i,e){return e.getSize(tf),this.setResolution(i,tf.x,tf.y)}deleteCamera(i){let e=this.cameras,t=this.cameraMap;if(t.has(i)){let n=e.indexOf(i);return e.splice(n,1),t.delete(i),this.dispatchEvent({type:"delete-camera",camera:i}),!0}return!1}loadRootTileset(...i){return super.loadRootTileset(...i).then(e=>{let{asset:t,extensions:n={}}=e;switch((t&&t.gltfUpAxis||"y").toLowerCase()){case"x":this._upRotationMatrix.makeRotationAxis(FS,-Math.PI/2);break;case"y":this._upRotationMatrix.makeRotationAxis(OS,Math.PI/2)}if("3DTILES_ellipsoid"in n){let r=n["3DTILES_ellipsoid"],{ellipsoid:s}=this;s.name=r.body,r.radii?s.radius.set(...r.radii):s.radius.set(1,1,1)}return e})}prepareForTraversal(){let i=this.group,e=this.cameras,t=this.cameraMap,n=this.cameraInfo;for(;n.length>e.length;)n.pop();for(;n.length<e.length;)n.push({frustum:new PS,isOrthographic:!1,sseDenominator:-1,position:new I,invScale:-1,pixelSize:0});eo.setFromMatrixScale(i.matrixWorldInverse),Math.abs(Math.max(eo.x-eo.y,eo.x-eo.z))>1e-6&&console.warn("ThreeTilesRenderer : Non uniform scale used for tile which may cause issues when calculating screen space error.");for(let r=0,s=n.length;r<s;r++){let a=e[r],o=n[r],l=o.frustum,c=o.position,h=t.get(a);(h.width===0||h.height===0)&&console.warn("TilesRenderer: resolution for camera error calculation is not set.");let u=a.projectionMatrix.elements;if(o.isOrthographic=u[15]===1,o.isOrthographic){let d=2/u[0],f=2/u[5];o.pixelSize=Math.max(f/h.height,d/h.width)}else o.sseDenominator=2/u[5]/h.height;pc.copy(i.matrixWorld),pc.premultiply(a.matrixWorldInverse),pc.premultiply(a.projectionMatrix),l.setFromProjectionMatrix(pc,a.coordinateSystem,a.reversedDepth),c.set(0,0,0),c.applyMatrix4(a.matrixWorld),c.applyMatrix4(i.matrixWorldInverse)}}update(){if(super.update(),this.cameras.length===0&&this.root){let i=!1;this.invokeAllPlugins(e=>i||=!!(e!==this&&e.calculateTileViewError)),i===!1&&console.warn("TilesRenderer: no cameras defined. Cannot update 3d tiles.")}}preprocessNode(i,e,t=null){super.preprocessNode(i,e,t);let n=new Ie;if(i.transform){let a=i.transform;for(let o=0;o<16;o++)n.elements[o]=a[o]}t&&n.premultiply(t.engineData.transform);let r=new Ie().copy(n).invert(),s=new AS;"sphere"in i.boundingVolume&&s.setSphereData(...i.boundingVolume.sphere,n),"box"in i.boundingVolume&&s.setObbData(i.boundingVolume.box,n),"region"in i.boundingVolume&&s.setRegionData(this.ellipsoid,...i.boundingVolume.region),i.engineData.transform=n,i.engineData.transformInverse=r,i.engineData.boundingVolume=s,i.toJSON=kS}async parseTile(i,e,t,n,r){io.beginParse();try{await this._parseTile(i,e,t,n,r)}finally{io.endParse()}}async _parseTile(i,e,t,n,r){let s=e.engineData,a=rc(n),o=this.fetchOptions,l=o.credentials==="include"&&o.mode==="cors"?"use-credentials":"anonymous",c=this._sharedImageLoader;c.setRequestHeader(o.headers||{}),c.setCrossOrigin(l);let h=this.manager,u=null,d=s.transform,f=this._upRotationMatrix,p=(dr(i)||t).toLowerCase();switch(p){case"b3dm":{let S=new rf(h);S.workingPath=a,S.fetchOptions=o,S.adjustmentTransform.copy(f),u=S.parse(i);break}case"pnts":{let S=new sf(h);S.workingPath=a,S.fetchOptions=o,u=S.parse(i);break}case"i3dm":{let S=new af(h);S.workingPath=a,S.fetchOptions=o,S.adjustmentTransform.copy(f),S.ellipsoid.copy(this.ellipsoid),u=S.parse(i);break}case"cmpt":{let S=new Hg(h);S.workingPath=a,S.fetchOptions=o,S.adjustmentTransform.copy(f),S.ellipsoid.copy(this.ellipsoid),u=S.parse(i).then(T=>T.scene);break}case"gltf":case"glb":{let S=h.getHandler("path.gltf")||h.getHandler("path.glb")||new gn(h);S.setWithCredentials(o.credentials==="include"),S.setRequestHeader(o.headers||{}),S.setCrossOrigin(l);let T=S.resourcePath||S.path||a;!/[\\/]$/.test(T)&&T.length&&(T+="/"),u=S.parseAsync(i,T).then(A=>{A.scene=A.scene||new bt;let{scene:C}=A;return C.updateMatrix(),C.matrix.multiply(f).decompose(C.position,C.quaternion,C.scale),C.matrixAutoUpdate=!1,A});break}default:u=this.invokeOnePlugin(S=>S.parseToMesh&&S.parseToMesh(i,e,t,n,r))}let y=await u;if(y===null)throw Error(`TilesRenderer: Content type "${p}" not supported.`);let g,m;y.isObject3D?(g=y,m=null):(g=y.scene,m=y),g.matrixAutoUpdate&&g.updateMatrix(),g.matrix.premultiply(d),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixAutoUpdate=!1,g.matrixWorldNeedsUpdate=!0,await this.invokeAllPlugins(S=>S.processTileModel&&S.processTileModel(g,e)),g.traverse(S=>{S[Wg]=S.frustumCulled,S.userData.tile=e}),Vg(g,!this.autoDisableRendererCulling);let{resourceTracker:x}=this,_=r.aborted?{}:e,b=[];g.traverse(S=>{if(S.geometry&&x.track(_,S.geometry,{label:"geometry",bytes:vg(S.geometry),dispose:zg}),S.material){let C=S.material;x.track(_,C,{label:"material",dispose:zg});for(let O in C){let v=C[O];v&&v.isTexture&&b.push(v)}}let{meshFeatures:T,structuralMetadata:A}=S.userData;T&&b.push(...T.textures.filter(C=>C)),A&&b.push(...A.textures.filter(C=>C))});for(let S=0,T=b.length;S<T;S++){let A=b[S];io.lockTexture(A),x.track(_,A,{label:"texture",dispose:BS}),x.track(_,A.source,{label:"texture",bytes:lf(A)})}r.aborted?x.releaseAll(_):(s.scene=g,s.metadata=m)}disposeTile(i){super.disposeTile(i);let e=i.engineData;if(e.scene){let t=e.scene.parent;t&&t.remove(e.scene),e.scene=null,e.metadata=null}}setTileActive(i,e){super.setTileActive(i,e);let t=i.engineData.scene;t&&(e?(t.parent=this.group,t.updateMatrixWorld(!0)):this.visibleTiles.has(i)||(t.parent=null))}setTileVisible(i,e){let t=i.engineData.scene,{activeTiles:n,group:r}=this;t&&(e?r.add(t):(r.remove(t),n.has(i)&&(t.parent=r))),super.setTileVisible(i,e)}calculateTileViewError(i,e){let t=i.engineData,n=this.cameras,r=this.cameraInfo,s=t.boundingVolume,a=!1,o=0,l=1/0,c=0,h=1/0;for(let u=0,d=n.length;u<d;u++){let f=r[u],p,y;if(f.isOrthographic){let m=f.pixelSize;p=i.geometricError/m,y=1/0}else{let m=f.sseDenominator;y=s.distanceToPoint(f.position),p=y===0?1/0:i.geometricError/(y*m)}let g=r[u].frustum;s.intersectsFrustum(g)&&(a=!0,o=Math.max(o,p),l=Math.min(l,y)),c=Math.max(c,p),h=Math.min(h,y)}a?(e.inView=!0,e.error=o,e.distanceFromCamera=l):(e.inView=!1,e.error=c,e.distanceFromCamera=h)}dispose(){super.dispose(),this.group.removeFromParent()}};function cf(i){return i>>1^-(i&1)}var yc=class hf extends Yr{static getAcceptHeader(e=[]){return`application/vnd.quantized-mesh${e.length>0?`;extensions=${e.join("-")}`:""},application/octet-stream;q=0.9`}constructor(...e){super(...e),this.fetchOptions.headers={Accept:hf.getAcceptHeader()}}loadAsync(...e){let{fetchOptions:t}=this;return t.headers=t.headers||{},t.headers.Accept=hf.getAcceptHeader(["octvertexnormals","watermask","metadata"]),super.loadAsync(...e)}parse(e){let t=0,n=new DataView(e),r=()=>{let $=n.getFloat64(t,!0);return t+=8,$},s=()=>{let $=n.getFloat32(t,!0);return t+=4,$},a=()=>{let $=n.getUint32(t,!0);return t+=4,$},o=()=>{let $=n.getUint8(t);return t+=1,$},l=($,ae)=>{let re=new ae(e,t,$);return t+=$*ae.BYTES_PER_ELEMENT,re},c={center:[r(),r(),r()],minHeight:s(),maxHeight:s(),sphereCenter:[r(),r(),r()],sphereRadius:r(),horizonOcclusionPoint:[r(),r(),r()]},h=a(),u=l(h,Uint16Array),d=l(h,Uint16Array),f=l(h,Uint16Array),p=new Float32Array(h),y=new Float32Array(h),g=new Float32Array(h),m=0,x=0,_=0,b=32767;for(let $=0;$<h;++$)m+=cf(u[$]),x+=cf(d[$]),_+=cf(f[$]),p[$]=m/b,y[$]=x/b,g[$]=_/b;let S=h>65536,T=S?Uint32Array:Uint16Array;t=S?Math.ceil(t/4)*4:Math.ceil(t/2)*2;let A=l(a()*3,T),C=0;for(var O=0;O<A.length;++O){let $=A[O];A[O]=C-$,$===0&&++C}let v=($,ae)=>y[ae]-y[$],w=($,ae)=>-v($,ae),B=($,ae)=>p[$]-p[ae],D=($,ae)=>-B($,ae),U=l(a(),T);U.sort(v);let N=l(a(),T);N.sort(B);let L=l(a(),T);L.sort(w);let Y=l(a(),T);Y.sort(D);let V={westIndices:U,southIndices:N,eastIndices:L,northIndices:Y},Z={};for(;t<n.byteLength;){let $=o(),ae=a();if($===1){let re=l(h*2,Uint8Array),pe=new Float32Array(h*3);for(let k=0;k<h;k++){let X=re[2*k+0]/255*2-1,te=re[2*k+1]/255*2-1,ne=1-(Math.abs(X)+Math.abs(te));if(ne<0){let ve=X;X=(1-Math.abs(te))*Xg(ve),te=(1-Math.abs(ve))*Xg(te)}let ge=Math.sqrt(X*X+te*te+ne*ne);pe[3*k+0]=X/ge,pe[3*k+1]=te/ge,pe[3*k+2]=ne/ge}Z.octvertexnormals={extensionId:$,normals:pe}}else if($===2){let re=ae===1?1:256;Z.watermask={extensionId:$,mask:l(re*re,Uint8Array),size:re}}else if($===4){let re=l(a(),Uint8Array),pe=new TextDecoder().decode(re);Z.metadata={extensionId:$,json:JSON.parse(pe)}}}return{header:c,indices:A,vertexData:{u:p,v:y,height:g},edgeIndices:V,extensions:Z}}};function Xg(i){return i<0?-1:1}var zS=new In(-1,1,1,-1,0,1),uf=class extends Rt{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},VS=new uf,no=class{constructor(e){this._mesh=new Tt(VS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xc=1e-5,po=1.340264,mo=-.081106,go=893e-6,yo=.003796,Ec=Math.sqrt(3)/2,HS=1e-12,GS=12;function wf(i,e,t){let n=Math.asin(Ec*Math.sin(e)),r=n*n,s=r*r*r;return t[0]=i*Math.cos(n)/(Ec*(po+3*mo*r+s*(7*go+9*yo*r))),t[1]=n*(po+mo*r+s*(go+yo*r)),t}function WS(i,e,t){let n=e,r=n*n,s=r*r*r;for(let a=0;a<GS;a++){let o=(n*(po+mo*r+s*(go+yo*r))-e)/(po+3*mo*r+s*(7*go+9*yo*r));if(n-=o,r=n*n,s=r*r*r,Math.abs(o)<HS)break}return t[0]=Ec*i*(po+3*mo*r+s*(7*go+9*yo*r))/Math.cos(n),t[1]=Math.asin(Math.sin(n)/Ec),t}var ro=wf(Math.PI,0,[0,0])[0],so=wf(0,Math.PI/2,[0,0])[1],_c=[0,0],vc=[0,0],Ef=class{get isMercator(){return this.scheme==="EPSG:3857"}get isCartographic(){return this.scheme!=="none"}constructor(i="EPSG:4326"){this.scheme=i,this.tileCountX=1,this.tileCountY=1,this.setScheme(i)}setScheme(i){switch(this.scheme=i,i){case"CRS:84":case"EPSG:4326":this.tileCountX=2,this.tileCountY=1;break;case"EPSG:3857":case"EPSG:8857":case"none":this.tileCountX=1,this.tileCountY=1;break;default:throw Error(`ProjectionScheme: Unknown projection scheme "${i}"`)}}getDerivativeAtNormalizedPoint(i,e,t=[0,0]){let n=Math.max(i-xc,0),r=Math.min(i+xc,1),s=Math.max(e-xc,0),a=Math.min(e+xc,1),o=this.fromNormalizedToCartographic(n,e,vc)[0],l=this.fromNormalizedToCartographic(r,e,vc)[0];t[0]=Math.abs(l-o)/(r-n);let c=this.fromNormalizedToCartographic(i,s,vc)[1],h=this.fromNormalizedToCartographic(i,a,vc)[1];return t[1]=Math.abs(h-c)/(a-s),t}getBounds(){return this.scheme==="none"?[0,0,1,1]:[this.fromNormalizedToCartographic(0,.5,_c)[0],this.fromNormalizedToCartographic(.5,0,_c)[1],this.fromNormalizedToCartographic(1,.5,_c)[0],this.fromNormalizedToCartographic(.5,1,_c)[1]]}fromCartographicToNormalized(i,e,t=[0,0]){switch(this.scheme){case"none":t[0]=i,t[1]=e;break;case"EPSG:3857":{let n=Math.log(Math.tan(Math.PI/4+e/2));t[0]=(i+Math.PI)/(2*Math.PI),t[1]=.5+1*n/(2*Math.PI);break}case"EPSG:8857":wf(i,e,t),t[0]=We.mapLinear(t[0],-ro,ro,0,1),t[1]=We.mapLinear(t[1],-so,so,0,1);break;default:t[0]=(i+Math.PI)/(2*Math.PI),t[1]=We.mapLinear(e,-Math.PI/2,Math.PI/2,0,1)}return t}fromCartographicToNormalizedRange(i){return[...this.fromCartographicToNormalized(i[0],i[1]),...this.fromCartographicToNormalized(i[2],i[3])]}fromNormalizedToCartographic(i,e,t=[0,0]){switch(this.scheme){case"none":t[0]=i,t[1]=e;break;case"EPSG:3857":{let n=We.mapLinear(e,0,1,-1,1);t[0]=We.mapLinear(i,0,1,-Math.PI,Math.PI),t[1]=2*Math.atan(Math.exp(n*Math.PI))-Math.PI/2;break}case"EPSG:8857":WS(We.mapLinear(i,0,1,-ro,ro),We.mapLinear(e,0,1,-so,so),t);break;default:t[0]=We.mapLinear(i,0,1,-Math.PI,Math.PI),t[1]=We.mapLinear(e,0,1,-Math.PI/2,Math.PI/2)}return t}fromNormalizedToCartographicRange(i){return[...this.fromNormalizedToCartographic(i[0],i[1]),...this.fromNormalizedToCartographic(i[2],i[3])]}getProjectedExtents(){switch(this.scheme){case"EPSG:3857":return[2*Math.PI,2*Math.PI];case"EPSG:8857":return[2*ro,2*so];case"none":return[1,1];default:return[2*Math.PI,Math.PI]}}clampToBounds(i,e=!1){let t=[...i],n;n=e?[0,0,1,1]:this.getBounds();let[r,s,a,o]=n;return t[0]=We.clamp(t[0],r,a),t[2]=We.clamp(t[2],r,a),t[1]=We.clamp(t[1],s,o),t[3]=We.clamp(t[3],s,o),t}},XS=[0,0];function df(i,e){let[t,n,r,s]=i,[a,o,l,c]=e;return!(t>=l||r<=a||n>=c||s<=o)}var b0=class{get levelCount(){return this._levels.length}get maxLevel(){return this.levelCount-1}get minLevel(){let i=this._levels;for(let e=0;e<i.length;e++)if(i[e]!==null)return e;return-1}get contentBounds(){return this._contentBounds??this.projection.getBounds()}get aspectRatio(){let{pixelWidth:i,pixelHeight:e}=this.getLevel(this.maxLevel);return i/e}constructor(){this.flipY=!1,this.pixelOverlap=0,this._contentBounds=null,this.projection=new Ef("none"),this._levels=[]}setLevel(i,e={}){let t=this._levels;for(;t.length<i;)t.push(null);let{tileSplitX:n=2,tileSplitY:r=2}=e,{tilePixelWidth:s=256,tilePixelHeight:a=256,tileCountX:o=n**i,tileCountY:l=r**i,tileBounds:c=null}=e,{pixelWidth:h=s*o,pixelHeight:u=a*l}=e;t[i]={tilePixelWidth:s,tilePixelHeight:a,pixelWidth:h,pixelHeight:u,tileCountX:o,tileCountY:l,tileSplitX:n,tileSplitY:r,tileBounds:c}}generateLevels(i,e,t,n={}){let{minLevel:r=0,tilePixelWidth:s=256,tilePixelHeight:a=256}=n,o=i-1,{pixelWidth:l=s*e*2**o,pixelHeight:c=a*t*2**o}=n;for(let h=r;h<i;h++){let u=i-h-1,d=Math.ceil(l*2**-u),f=Math.ceil(c*2**-u),p=Math.ceil(d/s),y=Math.ceil(f/a);this.setLevel(h,{tilePixelWidth:s,tilePixelHeight:a,pixelWidth:d,pixelHeight:f,tileCountX:p,tileCountY:y})}}getLevel(i){return this._levels[i]}setContentBounds(i,e,t,n){this._contentBounds=[i,e,t,n]}setProjection(i){this.projection=i}getTileAtPoint(i,e,t,n=!1){let{flipY:r}=this,{tileCountY:s,tileBounds:a,pixelHeight:o,pixelWidth:l,tilePixelHeight:c,tilePixelWidth:h}=this.getLevel(t),u=h/l,d=c/o;if(n||([i,e]=this.fromCartographicToNormalized(i,e,XS)),a){let y=this.fromCartographicToNormalizedRange(a);i=We.mapLinear(i,y[0],y[2],0,1),e=We.mapLinear(e,y[1],y[3],0,1)}let f=Math.floor(i/u),p=Math.floor(e/d);return r&&(p=s-1-p),[f,p]}getTilesInRange(i,e,t,n,r,s=!1){let a=[i,e,t,n],o=this.getContentBounds(s),l=this.getLevel(r).tileBounds;if(!df(a,o)||l&&(s&&(l=this.fromCartographicToNormalizedRange(l)),!df(a,l)))return[0,0,-1,-1];let[c,h,u,d]=this.clampToContentBounds(a,s),f=this.getTileAtPoint(c,h,r,s),p=this.getTileAtPoint(u,d,r,s);this.flipY&&([f[1],p[1]]=[p[1],f[1]]);let{tileCountX:y,tileCountY:g}=this.getLevel(r),[m,x]=f,[_,b]=p;return _<0||b<0||m>=y||x>=g?[0,0,-1,-1]:[We.clamp(m,0,y-1),We.clamp(x,0,g-1),We.clamp(_,0,y-1),We.clamp(b,0,g-1)]}getTileExists(i,e,t){let n=this.getTileBounds(i,e,t),[r,s,a,o]=n;return!(r>=a||s>=o)&&df(n,this.contentBounds)}getContentBounds(i=!1){return i?this.fromCartographicToNormalizedRange(this.contentBounds):[...this.contentBounds]}getTileContentUVBounds(i,e,t){let[n,r,s,a]=this.getTileBounds(i,e,t,!0,!0),[o,l,c,h]=this.getTileBounds(i,e,t,!0,!1);return[We.mapLinear(n,o,c,0,1),We.mapLinear(r,l,h,0,1),We.mapLinear(s,o,c,0,1),We.mapLinear(a,l,h,0,1)]}getTileBounds(i,e,t,n=!1,r=!0){let{flipY:s,pixelOverlap:a}=this,{tilePixelWidth:o,tilePixelHeight:l,pixelWidth:c,pixelHeight:h,tileBounds:u}=this.getLevel(t),d=o*i-a,f=l*e-a,p=d+o+a*2,y=f+l+a*2;if(d=Math.max(d,0),f=Math.max(f,0),p=Math.min(p,c),y=Math.min(y,h),d/=c,p/=c,f/=h,y/=h,s){let m=(y-f)/2,x=1-(f+y)/2;f=x-m,y=x+m}let g=[d,f,p,y];if(u){let m=this.fromCartographicToNormalizedRange(u);g[0]=We.mapLinear(g[0],0,1,m[0],m[2]),g[2]=We.mapLinear(g[2],0,1,m[0],m[2]),g[1]=We.mapLinear(g[1],0,1,m[1],m[3]),g[3]=We.mapLinear(g[3],0,1,m[1],m[3])}return r&&(g=this.clampToBounds(g,!0)),n||(g=this.fromNormalizedToCartographicRange(g)),g}fromCartographicToNormalized(i,e,t){return this.projection.fromCartographicToNormalized(i,e,t)}fromCartographicToNormalizedRange(i){return this.projection.fromCartographicToNormalizedRange(i)}fromNormalizedToCartographic(i,e,t){return this.projection.fromNormalizedToCartographic(i,e,t)}fromNormalizedToCartographicRange(i){return this.projection.fromNormalizedToCartographicRange(i)}clampToContentBounds(i,e=!1){let t=[...i],[n,r,s,a]=this.getContentBounds(e);return t[0]=We.clamp(t[0],n,s),t[1]=We.clamp(t[1],r,a),t[2]=We.clamp(t[2],n,s),t[3]=We.clamp(t[3],r,a),t}clampToBounds(i,e=!1){return this.projection.clampToBounds(i,e)}};var qg=class extends DOMException{constructor(){super("DataCache: Item removed","AbortError")}};function ao(...i){return i.join("_")}var M0=class{constructor(){this.cache={},this.count=0,this.cachedBytes=0,this.active=0}fetchItem(i,e){}disposeItem(i,e){}getMemoryUsage(i){return 0}setData(...i){let{cache:e}=this,t=i.pop(),n=ao(...i);if(n in e)throw Error(`DataCache: "${n}" is already present.`);return this.cache[n]={abortController:new AbortController,result:t,count:1,bytes:this.getMemoryUsage(t)},this.count++,this.cachedBytes+=this.cache[n].bytes,t}lock(...i){let{cache:e}=this,t=ao(...i);if(t in e)e[t].count++;else{let n=new AbortController,r={abortController:n,result:null,count:1,bytes:0,args:i};this.active++,r.result=this.fetchItem(i,n.signal),r.result instanceof Promise?r.result=r.result.then(s=>(n.signal.throwIfAborted(),r.result=s,r.bytes=this.getMemoryUsage(s),this.cachedBytes+=r.bytes,s)).finally(()=>{this.active--}):(this.active--,r.bytes=this.getMemoryUsage(r.result),this.cachedBytes+=r.bytes),this.cache[t]=r,this.count++}return e[t].result}release(...i){let e=ao(...i);this.releaseViaFullKey(e)}get(...i){let{cache:e}=this,t=ao(...i);return t in e&&e[t].count>0?e[t].result:null}has(...i){let{cache:e}=this;return ao(...i)in e}forEachItem(i){let{cache:e}=this;for(let t in e){let n=e[t];n.result instanceof Promise||i(n.result,n.args)}}dispose(){let{cache:i}=this;for(let e in i){let{abortController:t}=i[e];t.abort(new qg),this.releaseViaFullKey(e,!0)}this.cache={}}releaseViaFullKey(i,e=!1){let{cache:t}=this;if(i in t&&t[i].count>0){let n=t[i];if(n.count--,n.count===0||e){let r=()=>{if(t[i]!==n)return;let{result:s,abortController:a}=n;a.abort(new qg),s instanceof Promise?s.then(o=>{this.disposeItem(o,n.args)}).catch(()=>{this.disposeItem(null,n.args)}).finally(()=>{this.count--,this.cachedBytes-=n.bytes}):(this.disposeItem(s,n.args),this.count--,this.cachedBytes-=n.bytes),delete t[i]};e?r():queueMicrotask(()=>{n.count===0&&r()})}return!0}throw Error("DataCache: Attempting to release key that does not exist")}},qS=class extends M0{constructor(i={}){super();let{fetchOptions:e={}}=i;this.tiling=new b0,this.fetchOptions=e,this.fetchData=(...t)=>fetch(...t)}init(){}async processBufferToTexture(i){let e=new Blob([i]),t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"flipY"}),n=new Nt(t);return n.generateMipmaps=!1,n.colorSpace=pt,n.needsUpdate=!0,n}getMemoryUsage(i){let{format:e,type:t,image:n,generateMipmaps:r}=i,{width:s,height:a}=n,o=Gl.getByteLength(s,a,e,t);return r?o*4/3:o}fetchItem(i,e){let t={...this.fetchOptions,signal:e},n=this.getUrl(...i);return this.fetchData(n,t).then(r=>r.arrayBuffer()).then(r=>this.processBufferToTexture(r))}disposeItem(i){i&&(i.dispose(),i.image instanceof ImageBitmap&&i.image.close())}getUrl(...i){}},YS=class extends qS{constructor(i={}){let{levels:e=20,tileDimension:t=256,projection:n="EPSG:3857",url:r=null,...s}=i;super(s),this.tileDimension=t,this.levels=e,this.projection=n,this.url=r}getUrl(i,e,t){return this.url.replace(/{\s*z\s*}/gi,t).replace(/{\s*x\s*}/gi,i).replace(/{\s*(y|reverseY|-\s*y)\s*}/gi,e)}init(){let{tiling:i,tileDimension:e,levels:t,url:n,projection:r}=this;return i.flipY=!/{\s*reverseY|-\s*y\s*}/g.test(n),i.setProjection(new Ef(r)),i.setContentBounds(...i.projection.getBounds()),Array.isArray(t)?t.forEach((s,a)=>{s!==null&&i.setLevel(a,{tilePixelWidth:e,tilePixelHeight:e,...s})}):i.generateLevels(t,i.projection.tileCountX,i.projection.tileCountY,{tilePixelWidth:e,tilePixelHeight:e}),this.url=n,Promise.resolve()}};function bc(i,e,t,n){let[r,s,a,o]=i,l=(a-r)*1e-4,c=(o-s)*1e-4;s+=c,r+=l,o-=c,a-=l;let h=Math.max(Math.min(e,t.maxLevel),t.minLevel),[u,d,f,p]=t.getTilesInRange(r,s,a,o,h,!0);for(let y=u;y<=f;y++)for(let g=d;g<=p;g++)n(y,g,h)}function jS(i,e,t){let n=new I,r={},s=[],a=i.getAttribute("position");i.computeBoundingBox(),i.boundingBox.getCenter(n).applyMatrix4(e),t.getPositionToCartographic(n,r);let o=r.lat||0,l=r.lon||0,c=1/0,h=1/0,u=1/0,d=-1/0,f=-1/0,p=-1/0;for(let g=0;g<a.count;g++)n.fromBufferAttribute(a,g).applyMatrix4(e),t.getPositionToCartographic(n,r),Math.abs(Math.abs(r.lat)-Math.PI/2)<1e-5&&(r.lon=l),Math.abs(l-r.lon)>Math.PI&&(r.lon+=Math.sign(l-r.lon)*Math.PI*2),Math.abs(o-r.lat)>Math.PI&&(r.lat+=Math.sign(o-r.lat)*Math.PI*2),s.push(r.lon,r.lat,r.height),c=Math.min(c,r.lat),d=Math.max(d,r.lat),h=Math.min(h,r.lon),f=Math.max(f,r.lon),u=Math.min(u,r.height),p=Math.max(p,r.height);let y=[h,c,f,d];return{uv:s,range:y,region:[...y,u,p]}}function Yg(i,e,t=null,n=null,r=null){let s=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0,u=[],d=new Ie;if(i.forEach(f=>{d.copy(f.matrixWorld),t&&d.premultiply(t);let{uv:p,region:y}=jS(f.geometry,d,e);u.push(p),s=Math.min(s,y[1]),l=Math.max(l,y[3]),a=Math.min(a,y[0]),c=Math.max(c,y[2]),o=Math.min(o,y[4]),h=Math.max(h,y[5])}),n!==null){r===null&&(r=n.clampToBounds([a,s,c,l]),r=n.fromCartographicToNormalizedRange(r));let[f,p,y,g]=r,m=h-o;u.forEach(x=>{for(let _=0,b=x.length;_<b;_+=3){let S=x[_+0],T=x[_+1],A=x[_+2],[C,O]=n.fromCartographicToNormalized(S,T);C=We.clamp(C,0,1),O=We.clamp(O,0,1),x[_+0]=We.mapLinear(C,f,y,0,1),x[_+1]=We.mapLinear(O,p,g,0,1),x[_+2]=m===0?.5:We.mapLinear(A,o,h,0,1)}})}return{uvs:u,range:r,region:[a,s,c,l,o,h]}}function ZS(i,e){let t=new I,n=[],r=i.getAttribute("position"),s=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=0;u<r.count;u++)t.fromBufferAttribute(r,u).applyMatrix4(e),n.push(t.x,t.y,t.z),s=Math.min(s,t.x),l=Math.max(l,t.x),a=Math.min(a,t.y),c=Math.max(c,t.y),o=Math.min(o,t.z),h=Math.max(h,t.z);return{uv:n,range:[s,a,l,c],heightRange:[o,h]}}function $S(i,e){let t=1/0,n=1/0,r=1/0,s=-1/0,a=-1/0,o=-1/0,l=[],c=new Ie;return i.forEach(h=>{c.copy(h.matrixWorld),e&&c.premultiply(e);let{uv:u,range:d,heightRange:f}=ZS(h.geometry,c);l.push(u),t=Math.min(t,d[0]),s=Math.max(s,d[2]),n=Math.min(n,d[1]),a=Math.max(a,d[3]),r=Math.min(r,f[0]),o=Math.max(o,f[1])}),l.forEach(h=>{for(let u=0,d=h.length;u<d;u+=3){let f=h[u+0],p=h[u+1];h[u+0]=We.mapLinear(f,t,s,0,1),h[u+1]=We.mapLinear(p,n,a,0,1)}}),{uvs:l,range:[t,n,s,a],heightRange:[r,o]}}var ff=Symbol("OVERLAY_PARAMS");function KS(i,e){if(i[ff])return i[ff];let t={layerMaps:{value:[]},layerInfo:{value:[]}};return i[ff]=t,i.defines={...i.defines||{},LAYER_COUNT:0},i.onBeforeCompile=n=>{e&&e(n),n.uniforms={...n.uniforms,...t},n.vertexShader=n.vertexShader.replace(/void main\(\s*\)\s*{/,r=>`

				#pragma unroll_loop_start
					for ( int i = 0; i < 10; i ++ ) {

						#if UNROLLED_LOOP_INDEX < LAYER_COUNT

							attribute vec3 layer_uv_UNROLLED_LOOP_INDEX;
							varying vec3 v_layer_uv_UNROLLED_LOOP_INDEX;

						#endif


					}
				#pragma unroll_loop_end

				${r}

				#pragma unroll_loop_start
					for ( int i = 0; i < 10; i ++ ) {

						#if UNROLLED_LOOP_INDEX < LAYER_COUNT

							v_layer_uv_UNROLLED_LOOP_INDEX = layer_uv_UNROLLED_LOOP_INDEX;

						#endif

					}
				#pragma unroll_loop_end

			`),n.fragmentShader=n.fragmentShader.replace(/void main\(/,r=>`

				#if LAYER_COUNT != 0
					struct LayerInfo {
						vec3 color;
						float opacity;

						int alphaMask;
						int alphaInvert;
					};

					uniform sampler2D layerMaps[ LAYER_COUNT ];
					uniform LayerInfo layerInfo[ LAYER_COUNT ];
				#endif

				#pragma unroll_loop_start
					for ( int i = 0; i < 10; i ++ ) {

						#if UNROLLED_LOOP_INDEX < LAYER_COUNT

							varying vec3 v_layer_uv_UNROLLED_LOOP_INDEX;

						#endif

					}
				#pragma unroll_loop_end

				${r}

			`).replace(/#include <color_fragment>/,r=>`

				${r}

				#if LAYER_COUNT != 0
				{
					vec4 tint;
					vec3 layerUV;
					float layerOpacity;
					float wOpacity;
					float wDelta;
					#pragma unroll_loop_start
						for ( int i = 0; i < 10; i ++ ) {

							#if UNROLLED_LOOP_INDEX < LAYER_COUNT

								layerUV = v_layer_uv_UNROLLED_LOOP_INDEX;
								tint = texture( layerMaps[ i ], layerUV.xy );

								// discard texture outside 0, 1 on w - offset the stepped value by an epsilon to avoid cases
								// where wDelta is near 0 (eg a flat surface) at the w boundary, resulting in artifacts on some
								// hardware.
								wDelta = max( fwidth( layerUV.z ), 1e-7 );
								wOpacity =
									smoothstep( - wDelta, 0.0, layerUV.z ) *
									smoothstep( 1.0 + wDelta, 1.0, layerUV.z );

								// apply tint & opacity
								tint.rgb *= layerInfo[ i ].color;
								tint.rgba *= layerInfo[ i ].opacity * wOpacity;

								// invert the alpha
								if ( layerInfo[ i ].alphaInvert > 0 ) {

									tint.a = 1.0 - tint.a;

								}

								// apply the alpha across all existing layers if alpha mask is true
								if ( layerInfo[ i ].alphaMask > 0 ) {

									diffuseColor.a *= tint.a;

								} else {

									tint.rgb *= tint.a;
									diffuseColor = tint + diffuseColor * ( 1.0 - tint.a );

								}

							#endif

						}
					#pragma unroll_loop_end
				}
				#endif
			`)},t}var Gt=0,_r=["a","b","c"],ut=new rt,jg=new rt,Zg=new rt,$g=new rt,S0=class{constructor(){this.attributeList=null,this.splitOperations=[],this.trianglePool=new JS}forEachSplitPermutation(i){let{splitOperations:e}=this,t=(n=0)=>{n>=e.length?i():(e[n].keepPositive=!0,t(n+1),e[n].keepPositive=!1,t(n+1))};t()}addSplitOperation(i,e=!0){this.splitOperations.push({callback:i,keepPositive:e})}clearSplitOperations(){this.splitOperations.length=0}clipObject(i){let e=i.clone(),t=[];return e.traverse(n=>{n.isMesh&&(n.geometry=this.clip(n).geometry,(n.geometry.index?n.geometry.index.count/3:n.attributes.position.count/3)==0&&t.push(n))}),t.forEach(n=>{n.removeFromParent()}),e}clip(i,e=null){let t=this.getClippedData(i,e);return this.constructMesh(t.attributes,t.index,i)}getClippedData(i,e=null,t={}){let{trianglePool:n,splitOperations:r,attributeList:s}=this,a=i.geometry,o=a.attributes.position,l=a.index,c=0,h={};t.index=t.index||[],t.vertexIsClipped=t.vertexIsClipped||[],t.attributes=t.attributes||{};for(let p in a.attributes)s!==null&&(s instanceof Function&&!s(p)||Array.isArray(s)&&!s.includes(p))||(t.attributes[p]=[]);let u=0,d=l?l.count:o.count;e!==null&&(u=e.start,d=e.count);for(let p=u,y=u+d;p<y;p+=3){let g=p+0,m=p+1,x=p+2;l&&(g=l.getX(g),m=l.getX(m),x=l.getX(x));let _=n.get();_.initFromIndices(g,m,x);let b=[_];for(let S=0;S<r.length;S++){let{keepPositive:T,callback:A}=r[S],C=[];for(let O=0;O<b.length;O++){let v=b[O],{indices:w,barycoord:B}=v;v.clipValues.a=A(a,w.a,w.b,w.c,B.a,i.matrixWorld),v.clipValues.b=A(a,w.a,w.b,w.c,B.b,i.matrixWorld),v.clipValues.c=A(a,w.a,w.b,w.c,B.c,i.matrixWorld),this.splitTriangle(v,!T,C)}b=C}for(let S=0,T=b.length;S<T;S++)f(b[S],a);n.reset()}return t;function f(p,y){for(let g=0;g<3;g++){let m=p.getVertexHash(g,y);m in h||(h[m]=c,c++,p.getVertexData(g,y,t.attributes),t.vertexIsClipped.push(p.clipValues[_r[g]]===Gt));let x=h[m];t.index.push(x)}}}constructMesh(i,e,t){let n=t.geometry,r=new Rt,s=i.position.length/3>65535?new Uint32Array(e):new Uint16Array(e);r.setIndex(new tt(s,1,!1));for(let o in i){let l=n.getAttribute(o),c=new l.array.constructor(i[o]),h=new tt(c,l.itemSize,l.normalized);h.gpuType=l.gpuType,r.setAttribute(o,h)}let a=new Tt(r,t.material.clone());return a.position.copy(t.position),a.quaternion.copy(t.quaternion),a.scale.copy(t.scale),a}splitTriangle(i,e,t){let{trianglePool:n}=this,r=[],s=[],a=[];for(let o=0;o<3;o++){let l=_r[o],c=_r[(o+1)%3],h=i.clipValues[l],u=i.clipValues[c];(h<Gt!=u<Gt||h===Gt)&&(r.push(o),s.push([l,c]),h===u?a.push(0):a.push(We.mapLinear(Gt,h,u,0,1)))}if(r.length!==2)Math.min(i.clipValues.a,i.clipValues.b,i.clipValues.c)<Gt===e&&t.push(i);else if(r.length===2){let o=n.get().initFromTriangle(i),l=n.get().initFromTriangle(i),c=n.get().initFromTriangle(i);(r[0]+1)%3===r[1]?(o.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),o.copyVertex(i,s[0][1],"b"),o.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"c"),o.clipValues.a=Gt,o.clipValues.c=Gt,l.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),l.copyVertex(i,s[1][1],"b"),l.copyVertex(i,s[0][0],"c"),l.clipValues.a=Gt,c.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),c.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"b"),c.copyVertex(i,s[1][1],"c"),c.clipValues.a=Gt,c.clipValues.b=Gt):(o.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),o.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"b"),o.copyVertex(i,s[0][0],"c"),o.clipValues.a=Gt,o.clipValues.b=Gt,l.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),l.copyVertex(i,s[0][1],"b"),l.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"c"),l.clipValues.a=Gt,l.clipValues.c=Gt,c.copyVertex(i,s[0][1],"a"),c.copyVertex(i,s[1][0],"b"),c.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"c"),c.clipValues.c=Gt);let h,u;h=Math.min(o.clipValues.a,o.clipValues.b,o.clipValues.c),u=h<Gt,u===e&&t.push(o),h=Math.min(l.clipValues.a,l.clipValues.b,l.clipValues.c),u=h<Gt,u===e&&t.push(l),h=Math.min(c.clipValues.a,c.clipValues.b,c.clipValues.c),u=h<Gt,u===e&&t.push(c)}}},JS=class{constructor(){this.pool=[],this.index=0}get(){if(this.index>=this.pool.length){let e=new QS;this.pool.push(e)}let i=this.pool[this.index];return this.index++,i}reset(){this.index=0}},QS=class{constructor(){this.indices={a:-1,b:-1,c:-1},this.clipValues={a:-1,b:-1,c:-1},this.barycoord=new nn}getVertexHash(i,e){let{barycoord:t,indices:n}=this,r=t[_r[i]];if(r.x===1)return n[_r[0]];if(r.y===1)return n[_r[1]];if(r.z===1)return n[_r[2]];{let{attributes:s}=e,a="";for(let o in s){let l=s[o];switch(Kg(l,n.a,n.b,n.c,r,ut),(o==="normal"||o==="tangent"||o==="bitangent")&&ut.normalize(),l.itemSize){case 4:a+=uo(ut.x,ut.y,ut.z,ut.w);break;case 3:a+=uo(ut.x,ut.y,ut.z);break;case 2:a+=uo(ut.x,ut.y);break;case 1:a+=uo(ut.x)}a+="|"}return a}}getVertexData(i,e,t){let{barycoord:n,indices:r}=this,s=n[_r[i]],{attributes:a}=e;for(let o in a){if(!t[o])continue;let l=a[o],c=t[o];switch(Kg(l,r.a,r.b,r.c,s,ut),(o==="normal"||o==="tangent"||o==="bitangent")&&ut.normalize(),l.itemSize){case 4:c.push(ut.x,ut.y,ut.z,ut.w);break;case 3:c.push(ut.x,ut.y,ut.z);break;case 2:c.push(ut.x,ut.y);break;case 1:c.push(ut.x)}}}initFromTriangle(i){return this.initFromIndices(i.indices.a,i.indices.b,i.indices.c)}initFromIndices(i,e,t){return this.indices.a=i,this.indices.b=e,this.indices.c=t,this.clipValues.a=-1,this.clipValues.b=-1,this.clipValues.c=-1,this.barycoord.a.set(1,0,0),this.barycoord.b.set(0,1,0),this.barycoord.c.set(0,0,1),this}lerpVertexFromEdge(i,e,t,n,r){this.clipValues[r]=We.lerp(i.clipValues[e],i.clipValues[t],n),this.barycoord[r].lerpVectors(i.barycoord[e],i.barycoord[t],n)}copyVertex(i,e,t){this.clipValues[t]=i.clipValues[e],this.barycoord[t].copy(i.barycoord[e])}};function Kg(i,e,t,n,r,s){switch(jg.fromBufferAttribute(i,e),Zg.fromBufferAttribute(i,t),$g.fromBufferAttribute(i,n),s.set(0,0,0,0).addScaledVector(jg,r.x).addScaledVector(Zg,r.y).addScaledVector($g,r.z),i.itemSize){case 3:ut.w=0;break;case 2:ut.w=0,ut.z=0;break;case 1:ut.w=0,ut.z=0,ut.y=0}return s}function uo(...i){let e="";for(let t=0,n=i.length;t<n;t++)e+=~~(i[t]*1e5+.5),t!==n-1&&(e+="_");return e}var T0=class{constructor(){this.canvas=null,this.context=null,this.range=[0,0,1,1]}setTarget(i,e){this.canvas=i.image,this.context=i.image.getContext("2d"),this.range=[...e]}draw(i,e){let{canvas:t,range:n,context:r}=this,{width:s,height:a}=t,{image:o}=i,l=Math.round(We.mapLinear(e[0],n[0],n[2],0,s)),c=Math.round(We.mapLinear(e[1],n[1],n[3],0,a)),h=Math.round(We.mapLinear(e[2],n[0],n[2],0,s)),u=Math.round(We.mapLinear(e[3],n[1],n[3],0,a)),d=h-l,f=u-c;o instanceof ImageBitmap?(r.save(),r.translate(l,a-c),r.scale(1,-1),r.drawImage(o,0,0,d,f),r.restore()):r.drawImage(o,l,a-c,d,-f)}clear(){let{context:i,canvas:e}=this;i.clearRect(0,0,e.width,e.height)}},eT=1e-10;function tT(i,e,t=0){if(i.length!==e.length)return!1;for(let n=0,r=i.length;n<r;n++)if(Math.abs(i[n]-e[n])>t)return!1;return!0}var iT=class extends M0{hasContent(...i){return!0}},nT=class extends iT{constructor(i){super(),this.tiledImageSource=i,this.tileComposer=new T0,this.resolution=256}hasContent(i,e,t,n,r){let s=this.tiledImageSource.tiling,a=0;return bc([i,e,t,n],r,s,()=>{a++}),a!==0}async fetchItem([i,e,t,n,r],s){let{tiledImageSource:a,tileComposer:o}=this,l=[i,e,t,n],c=a.tiling;await this._markImages(l,r,!1),s?.throwIfAborted();let h=null;if(bc(l,r,c,(f,p,y)=>{tT(c.getTileBounds(f,p,y,!0,!1),l,eT)&&(h=[f,p,y])}),h!==null){let[f,p,y]=h;return a.get(f,p,y).clone()}let u=document.createElement("canvas");u.width=this.resolution,u.height=this.resolution;let d=new ka(u);return d.colorSpace=pt,d.generateMipmaps=!1,o.setTarget(d,l),o.clear(16777215,0),bc(l,r,c,(f,p,y)=>{let g=c.getTileBounds(f,p,y,!0,!1),m=a.get(f,p,y);o.draw(m,g)}),d}disposeItem(i,[e,t,n,r,s]){i&&i.dispose(),this._markImages([e,t,n,r],s,!0)}dispose(){super.dispose(),this.tiledImageSource.dispose()}_markImages(i,e,t=!1){let n=this.tiledImageSource,r=n.tiling,s=[];bc(i,e,r,(o,l,c)=>{t?n.release(o,l,c):s.push(n.lock(o,l,c))});let a=s.filter(o=>o instanceof Promise);return a.length===0?null:Promise.all(a)}},uA=Object.freeze({fill:"#cccccc",stroke:"transparent",strokeWidth:1,radius:2,order:0,visible:!0});var ia=new Ie,oo=new I,pf=new I,mf=new I,xn=new I,Jg=new Et,Qg=Symbol("SPLIT_TILE_DATA"),Mc=Symbol("SPLIT_HASH"),Sc=Symbol("ORIGINAL_REFINE"),lo=Symbol("ORIGINAL_GEOMETRIC_ERROR"),bf=new qr;bf.maxJobs=10,bf.priorityCallback=(i,e)=>{let t=i.tile,n=e.tile,r=t.internal.renderer,s=n.internal.renderer,a=r.visibleTiles.has(t);return a===s.visibleTiles.has(n)?ja(t,n):a?1:-1};var Af=class{get enableTileSplitting(){return this._enableTileSplitting}set enableTileSplitting(i){this._enableTileSplitting!==i&&(this._enableTileSplitting=i,this._markNeedsUpdate())}constructor(i={}){let{overlays:e=[],resolution:t=256,enableTileSplitting:n=!0}=i;this.name="IMAGE_OVERLAY_PLUGIN",this.priority=-15,this.resolution=t,this._enableTileSplitting=n,this.overlays=[],this.needsUpdate=!1,this.tiles=null,this.tileComposer=null,this.tileControllers=new Map,this.overlayInfo=new Map,this.meshParams=new WeakMap,this.tileScenes=new Map,this.processedTiles=new Set,this.processQueue=null,this._onUpdateAfter=null,this._onTileDownloadStart=null,this._onTileVisibilityChange=null,this._virtualChildResetId=0,e.forEach(r=>{this.addOverlay(r)})}init(i){let e=new T0;this.tiles=i,this.tileComposer=e,this.processQueue=bf,i.forEachLoadedModel((t,n)=>{this._processTileModel(t,n)}),this._onUpdateAfter=async()=>{let t=!1;if(this.overlayInfo.forEach((n,r)=>{if(!!r.frame!=!!n.frame||r.frame&&n.frame&&!n.frame.equals(r.frame)){let s=n.order;this.deleteOverlay(r),this.addOverlay(r,s),t=!0}}),t){let{processQueue:n}=this,r=n.maxJobs,s=0;n.items.forEach(a=>{i.visibleTiles.has(a.tile)&&s++}),n.maxJobs=s+n.currJobs,n.tryRunJobs(),n.maxJobs=r,this.needsUpdate=!0}if(this.needsUpdate){this.needsUpdate=!1;let{overlays:n,overlayInfo:r}=this;n.sort((s,a)=>r.get(s).order-r.get(a).order),this.processedTiles.forEach(s=>{this._updateLayers(s)}),this.resetVirtualChildren(!this.enableTileSplitting),i.dispatchEvent({type:"needs-render"})}},this._onTileDownloadStart=({tile:t,url:n})=>{!/\.json$/i.test(n)&&!/\.subtree/i.test(n)&&(this.processedTiles.add(t),this._initTileOverlayInfo(t))},this._onTileVisibilityChange=({tile:t,visible:n})=>{this.overlayInfo.forEach(({tileInfo:r},s)=>{let a=r.get(t);a&&a.range!==null&&s.setRegionVisible(a.range,n,t)})},i.addEventListener("update-after",this._onUpdateAfter),i.addEventListener("tile-download-start",this._onTileDownloadStart),i.addEventListener("tile-visibility-change",this._onTileVisibilityChange),this.overlays.forEach(t=>{this._initOverlay(t)})}_removeVirtualChildren(i){if(!(Sc in i))return;let{tiles:e}=this,{virtualChildCount:t}=i.internal,n=i.children.length,r=n-t;for(let s=r;s<n;s++){let a=i.children[s];e.processNodeQueue.remove(a),e.lruCache.remove(a),a.parent=null}i.children.length-=t,i.internal.virtualChildCount=0,i.refine=i[Sc],delete i[Sc],delete i[Mc],lo in i&&(i.geometricError=i[lo],delete i[lo])}disposeTile(i){let{overlayInfo:e,tileControllers:t,processQueue:n,tileScenes:r,processedTiles:s}=this;s.delete(i),r.delete(i),this._removeVirtualChildren(i),t.has(i)&&(t.get(i).abort(),t.delete(i)),e.forEach((({tileInfo:a},o)=>{if(a.has(i)){let{meshInfo:l,range:c}=a.get(i);c!==null&&o.releaseTexture(c),a.delete(i),l.clear()}})),n.removeByFilter(a=>a.tile===i)}processTileModel(i,e){return this._processTileModel(i,e)}async _processTileModel(i,e){let{tileControllers:t,processedTiles:n,tileScenes:r}=this;t.set(e,new AbortController),r.set(e,i),n.add(e),this._wrapMaterials(i),this._initTileOverlayInfo(e),await this._initTileSceneOverlayInfo(i,e),this.expandVirtualChildren(i,e),this._updateLayers(e)}dispose(){let{tiles:i}=this;[...this.overlays].forEach(e=>{this.deleteOverlay(e)}),this.processedTiles.forEach(e=>{this._updateLayers(e),this.disposeTile(e)}),i.removeEventListener("update-after",this._onUpdateAfter),i.removeEventListener("tile-download-start",this._onTileDownloadStart),i.removeEventListener("tile-visibility-change",this._onTileVisibilityChange),this.resetVirtualChildren(!0)}getAttributions(i){this.overlays.forEach(e=>{e.opacity>0&&e.getAttributions(i)})}parseToMesh(i,e,t,n){if(t==="image_overlay_tile_split")return e[Qg]}async resetVirtualChildren(i=!1){this._virtualChildResetId++;let e=this._virtualChildResetId;if(await Promise.all(this.overlays.map(r=>r.whenReady())),e!==this._virtualChildResetId)return;let{tiles:t}=this,n=[];this.processedTiles.forEach(r=>{Mc in r&&n.push(r)}),n.sort((r,s)=>s.internal.depth-r.internal.depth),n.forEach(r=>{let s=this.tileScenes.get(r).clone();s.updateMatrixWorld(!0),(i||r[Mc]!==this._getSplitVectors(s,r).hash)&&this._removeVirtualChildren(r)}),i||t.forEachLoadedModel((r,s)=>{this.expandVirtualChildren(r,s)})}_getSplitVectors(i,e,t=pf){let{tiles:n,overlayInfo:r}=this,s=new Et;s.setFromObject(i),s.getCenter(t);let a=[],o=[];r.forEach(({tileInfo:c},h)=>{let u=c.get(e);if(u&&u.target&&h.shouldSplit(u.range)){h.frame?xn.set(0,0,1).transformDirection(h.frame):(n.surface.getPositionToNormal(t,xn),xn.length()<1e-6&&xn.set(1,0,0));let d=`${xn.x.toFixed(3)},${xn.y.toFixed(3)},${xn.z.toFixed(3)}_`;o.includes(d)||o.push(d);let f=oo.set(0,0,1);Math.abs(xn.dot(f))>.9999&&f.set(1,0,0);let p=new I().crossVectors(xn,f).normalize(),y=new I().crossVectors(xn,p).normalize();a.push(p,y)}});let l=[];for(;a.length!==0;){let c=a.pop().clone(),h=c.clone();for(let u=0;u<a.length;u++){let d=a[u],f=c.dot(d);Math.abs(f)>Math.cos(Math.PI/8)&&(h.addScaledVector(d,Math.sign(f)),c.copy(h).normalize(),a.splice(u,1),u--)}l.push(h.normalize())}return{directions:l,hash:o.join("")}}async expandVirtualChildren(i,e){let{refine:t}=e,n=t==="REPLACE"&&e.children.length===0||t==="ADD",r=e.internal.virtualChildCount!==0;if(this.enableTileSplitting===!1||!n||r)return;let s=i.clone();s.updateMatrixWorld(!0);let{directions:a,hash:o}=this._getSplitVectors(s,e,pf);if(a.length===0)return;e[Mc]=o;let l=new S0;if(l.attributeList=h=>!/^layer_uv_\d+/.test(h),a.map(h=>{l.addSplitOperation((u,d,f,p,y,g)=>(nn.getInterpolatedAttribute(u.attributes.position,d,f,p,y,oo),oo.applyMatrix4(g).sub(pf).dot(h)))}),e.refine!=="ADD"&&!(lo in e)){let h=Jg.setFromObject(s).getSize(oo).length()/this.resolution;e[lo]=e.geometricError,e.geometricError=Math.max(e.geometricError,h)}let c=[];l.forEachSplitPermutation(()=>{let h=l.clipObject(s);h.matrix.premultiply(e.engineData.transformInverse).decompose(h.position,h.quaternion,h.scale);let u=[];if(h.traverse(f=>{if(f.isMesh){let p=f.material.clone();f.material=p;for(let y in p){let g=p[y];if(g&&g.isTexture&&g.source.data instanceof ImageBitmap){let m=document.createElement("canvas");m.width=g.image.width,m.height=g.image.height;let x=m.getContext("2d");x.scale(1,-1),x.drawImage(g.source.data,0,0,m.width,-m.height);let _=new ka(m);_.mapping=g.mapping,_.wrapS=g.wrapS,_.wrapT=g.wrapT,_.minFilter=g.minFilter,_.magFilter=g.magFilter,_.format=g.format,_.type=g.type,_.anisotropy=g.anisotropy,_.colorSpace=g.colorSpace,_.generateMipmaps=g.generateMipmaps,p[y]=_}}u.push(f)}}),u.length===0)return;let d={};if(e.boundingVolume.region&&(d.region=Yg(u,this.tiles.surface).region),e.boundingVolume.box||e.boundingVolume.sphere){Jg.setFromObject(h,!0).getCenter(mf);let f=0;h.traverse(p=>{let y=p.geometry;if(y){let g=y.attributes.position;for(let m=0,x=g.count;m<x;m++){let _=oo.fromBufferAttribute(g,m).applyMatrix4(p.matrixWorld).distanceToSquared(mf);f=Math.max(f,_)}}}),d.sphere=[...mf,Math.sqrt(f)]}c.push({internal:{isVirtual:!0},refine:"REPLACE",geometricError:e.geometricError*.5,boundingVolume:d,content:{uri:"./child.image_overlay_tile_split"},children:[],[Qg]:h})}),e[Sc]=e.refine,e.refine="REPLACE",e.children.push(...c),e.internal.virtualChildCount+=c.length}fetchData(i,e){if(/image_overlay_tile_split/.test(i))return new ArrayBuffer}addOverlay(i,e=null){let{tiles:t,overlays:n,overlayInfo:r}=this;e===null&&(e=n.reduce((a,o)=>Math.max(a,r.get(o).order+1),0));let s=new AbortController;n.push(i),r.set(i,{order:e,uniforms:{},tileInfo:new Map,controller:s,frame:i.frame?i.frame.clone():null}),t!==null&&this._initOverlay(i)}setOverlayOrder(i,e){this.overlays.indexOf(i)!==-1&&(this.overlayInfo.get(i).order=e,this._markNeedsUpdate())}deleteOverlay(i){let{overlays:e,overlayInfo:t,processQueue:n,processedTiles:r,tiles:s}=this,a=e.indexOf(i);if(a!==-1){let{tileInfo:o,controller:l}=t.get(i);r.forEach(c=>{if(!o.has(c))return;let{meshInfo:h,range:u,target:d}=o.get(c);u!==null&&(s.visibleTiles.has(c)&&i.setRegionVisible(u,!1),i.releaseTexture(u)),d&&s.resourceTracker.release(c,d),o.delete(c),h.clear()}),o.clear(),t.delete(i),l.abort(),n.removeByFilter(c=>c.overlay===i&&r.has(c.tile)),e.splice(a,1),r.forEach(c=>{this._updateLayers(c)}),this._markNeedsUpdate()}}_initOverlay(i){let{processedTiles:e,tileScenes:t}=this;i.init().then(()=>{i.setResolution(this.resolution)});let n=[];e.forEach(async r=>{let s=t.get(r);if(this._initTileOverlayInfo(r,i),!s)return;let a=this._initTileSceneOverlayInfo(s,r,i);n.push(a),await a,this._updateLayers(r)}),Promise.all(n).then(()=>{this._markNeedsUpdate()})}_wrapMaterials(i){i.traverse(e=>{if(e.material){let t=KS(e.material,e.material.onBeforeCompile);this.meshParams.set(e,t)}})}_initTileOverlayInfo(i,e=this.overlays){if(Array.isArray(e)){e.forEach(r=>this._initTileOverlayInfo(i,r));return}let{overlayInfo:t}=this;if(t.get(e).tileInfo.has(i))return;let n={range:null,target:null,meshInfo:new Map,failed:!1};if(t.get(e).tileInfo.set(i,n),e.isReady&&!e.isPlanarProjection){let r=i.boundingVolume.region??i.boundingVolume.cartographicRange;if(r){let[s,a,o,l]=r,c=[s,a,o,l];c=e.projection.clampToBounds(c),c=e.projection.fromCartographicToNormalizedRange(c),n.range=c,e.lockTextureSafe(c)}}}async _initTileSceneOverlayInfo(i,e,t=this.overlays){if(Array.isArray(t))return Promise.all(t.map(m=>this._initTileSceneOverlayInfo(i,e,m)));let{tiles:n,overlayInfo:r,tileControllers:s}=this,{surface:a}=n,{controller:o,tileInfo:l}=r.get(t),c=s.get(e);if(t.isReady||await t.whenReady(),o.signal.aborted||c.signal.aborted)return;let h=[];i.updateMatrixWorld(!0),i.traverse(m=>{m.isMesh&&h.push(m)});let{aspectRatio:u,projection:d}=t,f=l.get(e),p,y,g;if(t.isPlanarProjection){ia.makeScale(1/u,1,1).multiply(t.frame),i.parent!==null&&ia.multiply(n.group.matrixWorldInverse);let m;({range:p,uvs:y,heightRange:m}=$S(h,ia)),g=!(m[0]>1||m[1]<0)}else ia.identity(),i.parent!==null&&ia.copy(n.group.matrixWorldInverse),{range:p,uvs:y}=Yg(h,a,ia,d,f.range),g=!0;f.range===null&&(f.range=p,t.lockTextureSafe(p)),n.visibleTiles.has(e)&&t.setRegionVisible(f.range,!0),g&&t.hasContent(p)&&await this._fetchTileOverlayTexture(e,t,f),h.forEach((m,x)=>{let _=new Float32Array(y[x]),b=new tt(_,3);f.meshInfo.set(m,{attribute:b})})}async _fetchTileOverlayTexture(i,e,t){let{tiles:n,overlayInfo:r,tileControllers:s,processQueue:a}=this,{controller:o}=r.get(e),l=s.get(i),{range:c}=t;t.target=await a.add({tile:i,overlay:e},async()=>{if(o.signal.aborted||l.signal.aborted)return null;let h=await e.getTexture(c);return o.signal.aborted||l.signal.aborted?null:h}).catch(h=>(h.name==="AbortError"||(t.failed=!0,n.dispatchEvent({type:"load-error",tile:i,overlay:e,error:h,url:null})),null)),t.target&&!o.signal.aborted&&!l.signal.aborted&&n.resourceTracker.track(i,t.target,{label:"ImageOverlayPlugin",bytes:lf(t.target)})}resetFailedOverlays(){let{processedTiles:i,overlayInfo:e,overlays:t}=this,n=[];i.forEach(r=>{t.forEach(s=>{let{tileInfo:a}=e.get(s),o=a.get(r);o.failed&&(o.failed=!1,s.releaseTexture(o.range),n.push({tile:r,overlay:s,info:o}))})}),requestAnimationFrame(()=>{n.forEach(({tile:r,overlay:s,info:a})=>{s.lockTextureSafe(a.range),this._fetchTileOverlayTexture(r,s,a).then(()=>{this._updateLayers(r)}).catch(o=>{if(o.name!=="AbortError")throw o})})})}_updateLayers(i){let{overlayInfo:e,overlays:t,tileControllers:n,tileScenes:r,meshParams:s}=this,a=n.get(i);a&&!a.signal.aborted&&r.get(i).traverse(o=>{if(!o.isMesh||!s.has(o))return;let{geometry:l,material:c}=o,{layerMaps:h,layerInfo:u}=s.get(o);h.value.length=t.length,u.value.length=t.length,t.forEach((d,f)=>{let{meshInfo:p,target:y}=e.get(d).tileInfo.get(i),g=p.get(o),m=`layer_uv_${f}`;g&&l.getAttribute(m)!==g.attribute&&(l.setAttribute(m,g.attribute),l.dispose()),h.value[f]=g?y:null,u.value[f]=d,c.defines[`LAYER_${f}_EXISTS`]=+(!!g&&y!==null),c.defines[`LAYER_${f}_ALPHA_INVERT`]=Number(d.alphaInvert),c.defines[`LAYER_${f}_ALPHA_MASK`]=Number(d.alphaMask)}),c.defines.LAYER_COUNT=t.length,c.needsUpdate=!0})}_markNeedsUpdate(){this.needsUpdate===!1&&(this.needsUpdate=!0,this.tiles!==null&&this.tiles.dispatchEvent({type:"needs-update"}))}},w0=class{get isPlanarProjection(){return!!this.frame}get downloadQueue(){return this._downloadQueue}set downloadQueue(i){i instanceof qr?console.warn('ImageOverlay: "downloadQueue" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.'):this._downloadQueue=i}constructor(i={}){let{opacity:e=1,color:t=16777215,frame:n=null,preprocessURL:r=null,alphaMask:s=!1,alphaInvert:a=!1}=i;this.preprocessURL=r,this.opacity=e,this.color=new Ve(t),this.frame=n===null?null:n.clone(),this.alphaMask=s,this.alphaInvert=a,this.downloadQueue=qa,this._whenReady=null,this.isReady=!1,this.isInitialized=!1,this._visibleRegionCounts=new Map}init(){return this.isInitialized||(this.isInitialized=!0,this._whenReady=this._init().then(()=>this.isReady=!0)),this._whenReady}whenReady(){return this._whenReady}_init(){return Promise.resolve()}fetch(i,e={}){this.preprocessURL&&(i=this.preprocessURL(i));let t={priority:-performance.now()};return this.downloadQueue.add(i,t,()=>fetch(i,e),e.signal)}getAttributions(i){}hasContent(i,e=null){return!1}async getTexture(i,e=null){return null}async lockTexture(i,e=null){return null}lockTextureSafe(i){let e=this.lockTexture(i);return e instanceof Promise&&e.catch(t=>{if(t.name!=="AbortError")throw t}),e}releaseTexture(i,e=null){}shouldSplit(i,e=null){return!1}setResolution(i){}setRegionVisible(i,e){let{_visibleRegionCounts:t}=this,n=i.join("_"),r=t.get(n);if(r||(r={range:[...i],count:0},t.set(n,r)),r.count+=e?1:-1,r.count<0)throw Error();r.count===0&&t.delete(n)}},E0=class extends w0{get tiling(){return this.imageSource.tiling}get projection(){return this.tiling.projection}get aspectRatio(){return this.tiling&&this.isReady?this.tiling.aspectRatio:1}get fetchOptions(){return this.imageSource.fetchOptions}set fetchOptions(i){this.imageSource.fetchOptions=i}constructor(i={}){let{imageSource:e=null,...t}=i;super(t),this.imageSource=e,this.regionImageSource=null}_init(){return this._initImageSource().then(()=>{this.imageSource.fetchData=(...i)=>this.fetch(...i),this.regionImageSource=new nT(this.imageSource)})}_initImageSource(){return this.imageSource.init()}calculateLevel(i,e=null){let[t,n,r,s]=i,a=r-t,o=s-n;e===null&&(e=this.regionImageSource.resolution);let l=0,c=this.tiling.maxLevel;for(;l<c;l++){let h=e/a,u=e/o,d=this.tiling.getLevel(l);if(d==null)continue;let{pixelWidth:f,pixelHeight:p}=d;if(f>=h||p>=u)break}return l}hasContent(i,e=this.calculateLevel(i)){return this.regionImageSource.hasContent(...i,e)}getTexture(i,e=this.calculateLevel(i)){return this.regionImageSource.get(...i,e)}lockTexture(i,e=this.calculateLevel(i)){return this.regionImageSource.lock(...i,e)}releaseTexture(i,e=this.calculateLevel(i)){this.regionImageSource.release(...i,e)}shouldSplit(i,e=this.calculateLevel(i)){return this.tiling.maxLevel>e}setResolution(i){this.regionImageSource.resolution=i}},Rf=class extends E0{constructor(i={}){super(i),this.imageSource=new YS(i)}};var e0=new I,Tc=new nn,Lt=new I,gr=new I,rT=class extends yc{constructor(i=cr){super(),this.manager=i,this.ellipsoid=new ea,this.skirtLength=1e3,this.smoothSkirtNormals=!0,this.generateNormals=!0,this.solid=!1,this.minLat=-Math.PI/2,this.maxLat=Math.PI/2,this.minLon=-Math.PI,this.maxLon=Math.PI}parse(i){let{ellipsoid:e,solid:t,skirtLength:n,smoothSkirtNormals:r,generateNormals:s,minLat:a,maxLat:o,minLon:l,maxLon:c}=this,{header:h,indices:u,vertexData:d,edgeIndices:f,extensions:p}=super.parse(i),y=new Rt,g=new rr,m=new Tt(y,g);m.position.set(...h.center);let x="octvertexnormals"in p,_=x||s,b=d.u.length,S=[],T=[],A=[],C=[],O=0,v=0;for(let N=0;N<b;N++)B(N,Lt),D(Lt.x,Lt.y,Lt.z,gr),T.push(Lt.x,Lt.y),S.push(...gr);for(let N=0,L=u.length;N<L;N++)A.push(u[N]);if(_)if(x){let N=p.octvertexnormals.normals;for(let L=0,Y=N.length;L<Y;L++)C.push(N[L])}else{let N=new Rt,L=u.length>21845?new Uint32Array(u):new Uint16Array(u);N.setIndex(new tt(L,1,!1)),N.setAttribute("position",new tt(new Float32Array(S),3,!1)),N.computeVertexNormals();let Y=N.getAttribute("normal").array;p.octvertexnormals={normals:Y};for(let V=0,Z=Y.length;V<Z;V++)C.push(Y[V])}if(y.addGroup(O,u.length,v),O+=u.length,v++,t){let N=S.length/3;for(let L=0;L<b;L++)B(L,Lt),D(Lt.x,Lt.y,Lt.z,gr,-n),T.push(Lt.x,Lt.y),S.push(...gr);for(let L=u.length-1;L>=0;L--)A.push(u[L]+N);if(_){let L=p.octvertexnormals.normals;for(let Y=0,V=L.length;Y<V;Y++)C.push(-L[Y])}y.addGroup(O,u.length,v),O+=u.length,v++}if(n>0){let{westIndices:N,eastIndices:L,southIndices:Y,northIndices:V}=f,Z,$=U(N);Z=S.length/3,T.push(...$.uv),S.push(...$.positions);for(let k=0,X=$.indices.length;k<X;k++)A.push($.indices[k]+Z);let ae=U(L);Z=S.length/3,T.push(...ae.uv),S.push(...ae.positions);for(let k=0,X=ae.indices.length;k<X;k++)A.push(ae.indices[k]+Z);let re=U(Y);Z=S.length/3,T.push(...re.uv),S.push(...re.positions);for(let k=0,X=re.indices.length;k<X;k++)A.push(re.indices[k]+Z);let pe=U(V);Z=S.length/3,T.push(...pe.uv),S.push(...pe.positions);for(let k=0,X=pe.indices.length;k<X;k++)A.push(pe.indices[k]+Z);_&&(C.push(...$.normals),C.push(...ae.normals),C.push(...re.normals),C.push(...pe.normals)),y.addGroup(O,u.length,v),O+=u.length,v++}for(let N=0,L=S.length;N<L;N+=3)S[N+0]-=h.center[0],S[N+1]-=h.center[1],S[N+2]-=h.center[2];let w=S.length/3>65535?new Uint32Array(A):new Uint16Array(A);if(y.setIndex(new tt(w,1,!1)),y.setAttribute("position",new tt(new Float32Array(S),3,!1)),y.setAttribute("uv",new tt(new Float32Array(T),2,!1)),_&&y.setAttribute("normal",new tt(new Float32Array(C),3,!1)),"watermask"in p){let{mask:N,size:L}=p.watermask,Y=new Uint8Array(2*L*L);for(let Z=0,$=N.length;Z<$;Z++){let ae=N[Z]===255?0:255;Y[2*Z+0]=ae,Y[2*Z+1]=ae}let V=new kr(Y,L,L,kl,sn);V.flipY=!0,V.minFilter=xm,V.magFilter=si,V.needsUpdate=!0,g.roughnessMap=V}return m.userData.minHeight=h.minHeight,m.userData.maxHeight=h.maxHeight,"metadata"in p&&(m.userData.metadata=p.metadata.json),m;function B(N,L){return L.x=d.u[N],L.y=d.v[N],L.z=d.height[N],L}function D(N,L,Y,V,Z=0){let $=We.lerp(h.minHeight,h.maxHeight,Y),ae=We.lerp(l,c,N),re=We.lerp(a,o,L);return e.getCartographicToPosition(re,ae,$+Z,V),V}function U(N){let L=[],Y=[],V=[],Z=[],$=[];for(let pe=0,k=N.length;pe<k;pe++)B(N[pe],Lt),L.push(Lt.x,Lt.y),V.push(Lt.x,Lt.y),D(Lt.x,Lt.y,Lt.z,gr),Y.push(...gr),D(Lt.x,Lt.y,Lt.z,gr,-n),Z.push(...gr);let ae=N.length-1;for(let pe=0;pe<ae;pe++){let k=pe,X=pe+1,te=pe+N.length,ne=pe+N.length+1;$.push(k,te,X),$.push(X,te,ne)}let re=null;if(_){let pe=(Y.length+Z.length)/3;if(r){re=Array(pe*3);let k=p.octvertexnormals.normals,X=re.length/2;for(let te=0,ne=pe/2;te<ne;te++){let ge=N[te],ve=3*te,q=k[3*ge+0],de=k[3*ge+1],ie=k[3*ge+2];re[ve+0]=q,re[ve+1]=de,re[ve+2]=ie,re[X+ve+0]=q,re[X+ve+1]=de,re[X+ve+2]=ie}}else{re=[],Tc.a.fromArray(Y,0),Tc.b.fromArray(Z,0),Tc.c.fromArray(Y,3),Tc.getNormal(e0);for(let k=0;k<pe;k++)re.push(...e0)}}return{uv:[...L,...V],positions:[...Y,...Z],indices:$,normals:re}}}},t0={},sT=new I,gf=new I,yf=new I,aT=new I,oT=new I,gi=new I,na=new I,oi=new He,xr=new He,i0=new He,lT=class extends S0{constructor(){super(),this.ellipsoid=new ea,this.skirtLength=1e3,this.smoothSkirtNormals=!0,this.solid=!1,this.minLat=-Math.PI/2,this.maxLat=Math.PI/2,this.minLon=-Math.PI,this.maxLon=Math.PI,this.attributeList=["position","normal","uv"]}clipToQuadrant(i,e,t){let{solid:n,skirtLength:r,ellipsoid:s,smoothSkirtNormals:a}=this;this.clearSplitOperations(),this.addSplitOperation(n0("x"),!e),this.addSplitOperation(n0("y"),!t);let o,l,c=i.geometry.groups[0],h=this.getClippedData(i,c);if(this.adjustVertices(h,i.position,0),n){o={index:h.index.slice().reverse(),attributes:{}};for(let b in h.attributes)o.attributes[b]=h.attributes[b].slice();let _=o.attributes.normal;if(_)for(let b=0;b<_.length;b+=3)_[b+0]*=-1,_[b+1]*=-1,_[b+2]*=-1;this.adjustVertices(o,i.position,-r)}if(r>0){l={index:[],attributes:{position:[],normal:[],uv:[]}};let _=0,b={},S=(w,B,D)=>{let U=uo(...w,...D,...B);U in b||(b[U]=_,_++,l.attributes.position.push(...w),l.attributes.normal.push(...D),l.attributes.uv.push(...B)),l.index.push(b[U])},T=h.index,A=h.attributes.uv,C=h.attributes.position,O=h.attributes.normal,v=h.index.length/3;for(let w=0;w<v;w++){let B=3*w;for(let D=0;D<3;D++){let U=(D+1)%3,N=T[B+D],L=T[B+U];if(oi.fromArray(A,N*2),xr.fromArray(A,L*2),oi.x===xr.x&&(oi.x===0||oi.x===.5||oi.x===1)||oi.y===xr.y&&(oi.y===0||oi.y===.5||oi.y===1)){gf.fromArray(C,N*3),yf.fromArray(C,L*3);let Y=gf,V=yf,Z=aT.copy(gf),$=oT.copy(yf);gi.copy(Z).add(i.position),s.getPositionToNormal(gi,gi),Z.addScaledVector(gi,-r),gi.copy($).add(i.position),s.getPositionToNormal(gi,gi),$.addScaledVector(gi,-r),a&&O?(gi.fromArray(O,N*3),na.fromArray(O,L*3)):(gi.subVectors(Y,V),na.subVectors(Y,Z).cross(gi).normalize(),gi.copy(na)),S(V,xr,na),S(Y,oi,gi),S(Z,oi,gi),S(V,xr,na),S(Z,oi,gi),S($,xr,na)}}}}let u=h.index.length,d=h;if(o){let{index:_,attributes:b}=o,S=d.attributes.position.length/3;for(let T=0,A=_.length;T<A;T++)d.index.push(_[T]+S);for(let T in h.attributes)d.attributes[T].push(...b[T])}if(l){let{index:_,attributes:b}=l,S=d.attributes.position.length/3;for(let T=0,A=_.length;T<A;T++)d.index.push(_[T]+S);for(let T in h.attributes)d.attributes[T].push(...b[T])}let f=e?0:-.5,p=t?0:-.5,y=d.attributes.uv;for(let _=0,b=y.length;_<b;_+=2)y[_]=(y[_]+f)*2,y[_+1]=(y[_+1]+p)*2;let g=this.constructMesh(d.attributes,d.index,i);g.userData.minHeight=i.userData.minHeight,g.userData.maxHeight=i.userData.maxHeight;let m=0,x=0;return g.geometry.addGroup(x,u,m),x+=u,m++,o&&(g.geometry.addGroup(x,o.index.length,m),x+=o.index.length,m++),l&&(g.geometry.addGroup(x,l.index.length,m),x+=l.index.length,m++),g}adjustVertices(i,e,t){let{ellipsoid:n,minLat:r,maxLat:s,minLon:a,maxLon:o}=this,{attributes:l,vertexIsClipped:c}=i,h=l.position,u=l.uv,d=h.length/3;for(let f=0;f<d;f++){let p=oi.fromArray(u,f*2);c&&c[f]&&(Math.abs(p.x-.5)<1e-10&&(p.x=.5),Math.abs(p.y-.5)<1e-10&&(p.y=.5),oi.toArray(u,f*2));let y=We.lerp(r,s,p.y),g=We.lerp(a,o,p.x),m=sT.fromArray(h,f*3).add(e);n.getPositionToCartographic(m,t0),n.getCartographicToPosition(y,g,t0.height+t,m),m.sub(e),m.toArray(h,f*3)}}};function n0(i){return(e,t,n,r,s)=>{let a=e.attributes.uv;return oi.fromBufferAttribute(a,t),xr.fromBufferAttribute(a,n),i0.fromBufferAttribute(a,r),oi[i]*s.x+xr[i]*s.y+i0[i]*s.z-.5}}var r0=Symbol("TILE_X"),s0=Symbol("TILE_Y"),fo=Symbol("TILE_LEVEL"),$r=Symbol("TILE_AVAILABLE"),xf=Symbol("TILE_SPLIT_SOURCE_SCENE"),a0=1e4,o0=new I;function cT(i,e,t,n){if(i&&e<i.length){let r=i[e];for(let s=0,a=r.length;s<a;s++){let{startX:o,startY:l,endX:c,endY:h}=r[s];if(t>=o&&t<=c&&n>=l&&n<=h)return!0}}return!1}function A0(i){let{available:e=null,maxzoom:t=null}=i;return t===null?e.length-1:t}function hT(i){let{metadataAvailability:e=-1}=i;return e}function _f(i,e){let t=i[fo],n=hT(e);return t<A0(e)&&n!==-1&&t%n===0}function uT(i,e,t,n,r){return r.tiles[0].replace(/{\s*z\s*}/g,t).replace(/{\s*x\s*}/g,i).replace(/{\s*y\s*}/g,e).replace(/{\s*version\s*}/g,n)}var Cf=class{constructor(i={}){let{useRecommendedSettings:e=!0,skirtLength:t=null,smoothSkirtNormals:n=!0,generateNormals:r=!0,solid:s=!1}=i;this.name="QUANTIZED_MESH_PLUGIN",this.priority=-1e3,this.tiles=null,this.layer=null,this.useRecommendedSettings=e,this.skirtLength=t,this.smoothSkirtNormals=n,this.solid=s,this.generateNormals=r,this.attribution=null,this.tiling=new b0,this.projection=new Ef}init(i){i.fetchOptions.headers=i.fetchOptions.headers||{},i.fetchOptions.headers.Accept=yc.getAcceptHeader(),this.useRecommendedSettings&&(i.errorTarget=2),this.tiles=i}loadRootTileset(){let{tiles:i}=this,e=new URL("layer.json",new URL(i.rootURL,location.href));return i.invokeAllPlugins(t=>e=t.preprocessURL?t.preprocessURL(e,null):e),i.invokeOnePlugin(t=>t.fetchData&&t.fetchData(e,this.tiles.fetchOptions)).then(t=>t.json()).then(t=>{this.layer=t;let{projection:n="EPSG:4326",extensions:r=[],attribution:s="",available:a=null}=t,{tiling:o,tiles:l,projection:c}=this;s&&(this.attribution={value:s,type:"string",collapsible:!0}),l.fetchOptions.headers.Accept=yc.getAcceptHeader(r),c.setScheme(n);let{tileCountX:h,tileCountY:u}=c;o.setProjection(c),o.generateLevels(A0(t)+1,h,u);let d=[];for(let y=0;y<h;y++){let g=this.createChild(0,y,0,a);g&&d.push(g)}let f={asset:{version:"1.1"},geometricError:1/0,root:{refine:"REPLACE",geometricError:1/0,boundingVolume:{region:[...this.tiling.getContentBounds(),-1e4,a0]},children:d,[$r]:a,[fo]:-1}},p=l.rootURL;return l.invokeAllPlugins(y=>p=y.preprocessURL?y.preprocessURL(p,null):p),l.preprocessTileset(f,p).then(()=>f)})}parseToMesh(i,e,t,n){let{skirtLength:r,solid:s,smoothSkirtNormals:a,generateNormals:o,tiles:l}=this,c=l.ellipsoid,h;if(t==="quantized_tile_split"){let p=new URL(n).searchParams,y=p.get("left")==="true",g=p.get("bottom")==="true",m=new lT;m.ellipsoid.copy(c),m.solid=s,m.smoothSkirtNormals=a,m.skirtLength=r===null?e.geometricError:r;let[x,_,b,S]=e.parent.boundingVolume.region;m.minLat=_,m.maxLat=S,m.minLon=x,m.maxLon=b;let T=e.parent.engineData.scene||e.parent[xf];h=m.clipToQuadrant(T,y,g)}else if(t==="terrain"){let p=new rT(l.manager);p.ellipsoid.copy(c),p.solid=s,p.smoothSkirtNormals=a,p.generateNormals=o,p.skirtLength=r===null?e.geometricError:r;let[y,g,m,x]=e.boundingVolume.region;p.minLat=g,p.maxLat=x,p.minLon=y,p.maxLon=m,h=p.parse(i)}else return;let{minHeight:u,maxHeight:d,metadata:f}=h.userData;return e.boundingVolume.region[4]=u,e.boundingVolume.region[5]=d,e.engineData.boundingVolume.setRegionData(c,...e.boundingVolume.region),f&&("geometricerror"in f&&(e.geometricError=f.geometricerror),_f(e,this.layer)&&"available"in f&&e.children.length===0&&(e[$r]=[...Array(e[fo]+1).fill(null),...f.available])),e[xf]=h,this.expandChildren(e),h}getAttributions(i){this.attribution&&i.push(this.attribution)}createChild(i,e,t,n){let{tiles:r,layer:s,tiling:a,projection:o}=this,l=r.ellipsoid,c=n===null&&i===0||cT(n,i,e,t),h=uT(e,t,i,1,s),u=[...a.getTileBounds(e,t,i),-1e4,a0],[,d,,f,,p]=u,y=d>0==f>0?Math.min(Math.abs(d),Math.abs(f)):0;l.getCartographicToPosition(y,0,p,o0),o0.z=0;let g=o.tileCountX,m=Math.max(...l.radius)*2*Math.PI*.25/(65*g)/2**i,x={[$r]:null,[fo]:i,[r0]:e,[s0]:t,refine:"REPLACE",geometricError:m,boundingVolume:{region:u},content:c?{uri:h}:null,children:[]};return _f(x,s)||(x[$r]=n),x}expandChildren(i){let e=i[fo],t=i[r0],n=i[s0],r=i[$r];if(e>=this.tiling.maxLevel)return;let s=!1;for(let a=0;a<2;a++)for(let o=0;o<2;o++){let l=this.createChild(e+1,2*t+a,2*n+o,r);l.content===null?(l.content={uri:`tile.quantized_tile_split?bottom=${o===0}&left=${a===0}`},l.internal={isVirtual:!0},i.internal.virtualChildCount++,i.children.push(l)):(i.children.push(l),s=!0)}s||(i.children.length-=i.internal.virtualChildCount,i.internal.virtualChildCount=0)}fetchData(i,e){if(/quantized_tile_split/.test(i))return new ArrayBuffer}disposeTile(i){let{tiles:e,layer:t}=this;if(delete i[xf],_f(i,t)&&(i[$r]=null),$r in i){let{virtualChildCount:n}=i.internal,r=i.children.length,s=r-n;for(let a=s;a<r;a++)e.processNodeQueue.remove(i.children[a]);i.children.length=0,i.internal.virtualChildCount=0}}};function Zt(i,e,t){return i&&e in i?i[e]:t}function ra(i,e){return Array.isArray(i)?i[e]:i}function R0(i){return i!=="BOOLEAN"&&i!=="STRING"&&i!=="ENUM"}function dT(i){return/^FLOAT/.test(i)}function _o(i){return/^VEC/.test(i)}function vo(i){return/^MAT/.test(i)}function C0(i,e,t,n=null){return vo(t)||_o(t)?n.fromArray(i,e):i[e]}function Mf(i){let{type:e,componentType:t}=i;switch(e){case"SCALAR":return t==="INT64"?0n:0;case"VEC2":return new He;case"VEC3":return new I;case"VEC4":return new rt;case"MAT2":return new Ul;case"MAT3":return new Qe;case"MAT4":return new Ie;case"BOOLEAN":return!1;case"STRING":return"";case"ENUM":return 0}}function l0(i,e){if(e==null)return!1;switch(i){case"SCALAR":return typeof e=="number"||typeof e=="bigint";case"VEC2":return e.isVector2;case"VEC3":return e.isVector3;case"VEC4":return e.isVector4;case"MAT2":return e.isMatrix2;case"MAT3":return e.isMatrix3;case"MAT4":return e.isMatrix4;case"BOOLEAN":return typeof e=="boolean";case"STRING":return typeof e=="string";case"ENUM":return typeof e=="number"||typeof e=="bigint"}throw Error("ClassProperty: invalid type.")}function xo(i,e=null){switch(i){case"INT8":return Int8Array;case"INT16":return Int16Array;case"INT32":return Int32Array;case"INT64":return BigInt64Array;case"UINT8":return Uint8Array;case"UINT16":return Uint16Array;case"UINT32":return Uint32Array;case"UINT64":return BigUint64Array;case"FLOAT32":return Float32Array;case"FLOAT64":return Float64Array}switch(e){case"BOOLEAN":case"STRING":return Uint8Array}throw Error("ClassProperty: invalid type.")}function fT(i,e=null){if(i.array){let t=i.default;e=e&&Array.isArray(e)?e:[],e.length=t===null?i.count:t.length;for(let n=0,r=e.length;n<r;n++)e[n]=Sf(i,e[n],t===null?null:t[n])}else e=Sf(i,e);return e}function Sf(i,e=null,t=i.default){let n=i.type;if(e||=Mf(i),t===null){switch(n){case"SCALAR":return 0;case"VEC2":return e.set(0,0);case"VEC3":return e.set(0,0,0);case"VEC4":return e.set(0,0,0,0);case"MAT2":case"MAT3":case"MAT4":return e.identity();case"BOOLEAN":return!1;case"STRING":case"ENUM":return""}throw Error("ClassProperty: invalid type.")}return vo(n)||_o(n)?e.fromArray(t):t}function pT(i,e){let{noData:t,type:n}=i;if(t===null)return!1;if(i.array){if(e.length!==t.length)return!1;for(let s=0,a=e.length;s<a;s++)if(!r(e[s],t[s]))return!1;return!0}return r(e,t);function r(s,a){if(vo(n)){let o=s.elements;for(let l=0,c=a.length;l<c;l++)if(a[l]!==o[l])return!1;return!0}if(_o(n)){for(let o=0,l=a.length;o<l;o++)if(a[o]!==s.getComponent(o))return!1;return!0}return a===s}}function mT(i,e){switch(i){case"INT8":return Math.max(e/127,-1);case"INT16":return Math.max(e/32767,-1);case"INT32":return Math.max(e/2147483647,-1);case"INT64":return Math.max(Number(e)/9223372036854776e3,-1);case"UINT8":return e/255;case"UINT16":return e/65535;case"UINT32":return e/4294967295;case"UINT64":return Number(e)/18446744073709552e3}}function gT(i,e){let{type:t,componentType:n,scale:r,offset:s,normalized:a}=i;if(Array.isArray(e))for(let u=0,d=e.length;u<d;u++)e[u]=o(e[u],ra(s,u),ra(r,u));else e=o(e,s,r);return e;function o(u,d,f){return u=vo(t)?c(u,d,f):_o(t)?l(u,d,f):h(u,d,f),u}function l(u,d,f){for(let p=0,y=Cc(t);p<y;p++)u.setComponent(p,h(u.getComponent(p),ra(d,p),ra(f,p)));return u}function c(u,d,f){let p=u.elements;for(let y=0,g=p.length;y<g;y++)p[y]=h(p[y],ra(d,y),ra(f,y));return u}function h(u,d,f){return a&&(u=mT(n,u)),(a||dT(n))&&(u=u*f+d),u}}function Pf(i,e,t=null){if(i.array){Array.isArray(e)||(e=Array(i.count||0)),e.length=t===null?i.count:t;for(let n=0,r=e.length;n<r;n++)l0(i.type,e[n])||(e[n]=Mf(i))}else l0(i.type,e)||(e=Mf(i));return e}function Ac(i,e){for(let t in e)t in i||delete e[t];for(let t in i)e[t]=Pf(i[t],e[t])}function Cc(i){switch(i){case"ENUM":case"SCALAR":return 1;case"VEC2":return 2;case"VEC3":return 3;case"VEC4":case"MAT2":return 4;case"MAT3":return 9;case"MAT4":return 16;default:return-1}}var Pc=class{constructor(i,e,t=null){this.name=e.name||null,this.description=e.description||null,this.type=e.type,this.componentType=e.componentType||null,this.enumType=e.enumType||null,this.array=e.array||!1,this.count=e.count||0,this.normalized=e.normalized||!1,this.offset=e.offset||0,this.scale=Zt(e,"scale",1),this.max=Zt(e,"max",1/0),this.min=Zt(e,"min",-1/0),this.required=e.required||!1,this.noData=Zt(e,"noData",null),this.default=Zt(e,"default",null),this.semantic=Zt(e,"semantic",null),this.enumSet=null,this.accessorProperty=t,t&&(this.offset=Zt(t,"offset",this.offset),this.scale=Zt(t,"scale",this.scale),this.max=Zt(t,"max",this.max),this.min=Zt(t,"min",this.min)),e.type==="ENUM"&&(this.enumSet=i[this.enumType],this.componentType===null&&(this.componentType=Zt(this.enumSet,"valueType","UINT16")))}shapeToProperty(i,e=null){return Pf(this,i,e)}resolveDefaultElement(i){return Sf(this,i)}resolveDefault(i){return fT(this,i)}isNoData(i){return pT(this,i)}resolveEnumsToStrings(i){let e=this.enumSet;if(this.type==="ENUM")if(Array.isArray(i))for(let n=0,r=i.length;n<r;n++)i[n]=t(i[n]);else i=t(i);return i;function t(n){let r=e.values.find(s=>s.value===n);return r?r.name:""}}adjustValueScaleOffset(i){return R0(this.type)?gT(this,i):i}},If=class{constructor(i,e={},t={},n=null){this.definition=i,this.class=e[i.class],this.className=i.class,this.enums=t,this.data=n,this.name="name"in i?i.name:null,this.properties=null}getPropertyNames(){return Object.keys(this.class.properties)}includesData(i){return i in this.definition.properties}dispose(){}_initProperties(i=Pc){let e={};for(let t in this.class.properties)e[t]=new i(this.enums,this.class.properties[t],this.definition.properties[t]);this.properties=e}};function vf(i,e,t){if(i.isInterleavedBufferAttribute){let{data:n,offset:r}=i;return n.array[e*n.stride+r+t]}return i.array[e*i.itemSize+t]}var yT=class extends Pc{constructor(i,e,t=null){super(i,e,t),this.attribute=t?.attribute??null}},xT=class extends If{constructor(...i){super(...i),this.isPropertyAttributeAccessor=!0,this._initProperties(yT)}getData(i,e,t={}){let n=this.properties;Ac(n,t);for(let r in n)t[r]=this.getPropertyValue(r,i,e,t[r]);return t}getPropertyValue(i,e,t,n=null){let r=this.properties[i];if(!r)throw Error("PropertyAttributeAccessor: Requested class property does not exist.");if(!this.definition.properties[i])return r.resolveDefault(n);let s=r.type,a=t.getAttribute(r.attribute.toLowerCase());if(e>=a.count)throw Error("PropertyAttributeAccessor: Requested index is outside the range of the buffer.");if(n=r.shapeToProperty(n),vo(s)){let o=n.elements;for(let l=0,c=o.length;l<c;l++)o[l]=vf(a,e,l)}else if(_o(s))for(let o=0,l=Cc(s);o<l;o++)n.setComponent(o,vf(a,e,o));else if(s==="SCALAR"||s==="ENUM")n=vf(a,e,0);else throw Error("StructuredMetadata.PropertyAttributeAccessor: BOOLEAN and STRING types are not supported by property attributes.");return n=r.resolveEnumsToStrings(n),n=r.isNoData(n)?r.resolveDefault(n):r.adjustValueScaleOffset(n),n}},_T=class extends Pc{constructor(i,e,t=null){super(i,e,t),this.values=t?.values??null,this.valueLength=Cc(this.type),this.arrayOffsets=Zt(t,"arrayOffsets",null),this.stringOffsets=Zt(t,"stringOffsets",null),this.arrayOffsetType=Zt(t,"arrayOffsetType","UINT32"),this.stringOffsetType=Zt(t,"stringOffsetType","UINT32")}getArrayLengthFromId(i,e){let t=this.count;if(this.arrayOffsets!==null){let{arrayOffsets:n,arrayOffsetType:r}=this,s=new(xo(r))(i[n]);t=s[e+1]-s[e]}return t}getIndexOffsetFromId(i,e){let t=e;if(this.arrayOffsets){let{arrayOffsets:n,arrayOffsetType:r}=this;t=new(xo(r))(i[n])[t]}else this.array&&(t*=this.count);return t}},vT=class extends If{constructor(...i){super(...i),this.isPropertyTableAccessor=!0,this.count=this.definition.count,this._initProperties(_T)}getData(i,e={}){let t=this.properties;Ac(t,e);for(let n in t)e[n]=this.getPropertyValue(n,i,e[n]);return e}_readValueAtIndex(i,e,t,n=null){let r=this.properties[i],{componentType:s,type:a}=r,o=this.data,l=o[r.values],c=new(xo(s,a))(l),h=r.getIndexOffsetFromId(o,e);if(R0(a)||a==="ENUM")return C0(c,(h+t)*r.valueLength,a,n);if(a==="STRING"){let u=h+t,d=0;if(r.stringOffsets!==null){let{stringOffsets:p,stringOffsetType:y}=r,g=new(xo(y))(o[p]);d=g[u+1]-g[u],u=g[u]}let f=new Uint8Array(c.buffer,u,d);n=new TextDecoder().decode(f)}else if(a==="BOOLEAN"){let u=h+t,d=Math.floor(u/8),f=u%8;n=(c[d]>>f&1)==1}return n}getPropertyValue(i,e,t=null){if(e>=this.count)throw Error("PropertyTableAccessor: Requested index is outside the range of the table.");let n=this.properties[i];if(!n)throw Error("PropertyTableAccessor: Requested property does not exist.");if(!this.definition.properties[i])return n.resolveDefault(t);let r=n.array,s=this.data,a=n.getArrayLengthFromId(s,e);if(t=n.shapeToProperty(t,a),r)for(let o=0,l=t.length;o<l;o++)t[o]=this._readValueAtIndex(i,e,o,t[o]);else t=this._readValueAtIndex(i,e,0,t);return t=n.resolveEnumsToStrings(t),t=n.isNoData(t)?n.resolveDefault(t):n.adjustValueScaleOffset(t),t}},co=new Nl,c0=class{constructor(){this._renderer=new an,this._target=new Bi(1,1),this._texTarget=new Bi,this._quad=new no(new di({blending:Gu,blendDst:Wu,blendSrc:Xu,uniforms:{map:{value:null},pixel:{value:new He}},vertexShader:`
				void main() {

					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform ivec2 pixel;

				void main() {

					gl_FragColor = texelFetch( map, pixel, 0 );

				}
			`}))}increaseSizeTo(i){this._target.setSize(Math.max(this._target.width,i),1)}readDataAsync(i){let{_renderer:e,_target:t}=this;return e.readRenderTargetPixelsAsync(t,0,0,i.length/4,1,i)}readData(i){let{_renderer:e,_target:t}=this;e.readRenderTargetPixels(t,0,0,i.length/4,1,i)}renderPixelToTarget(i,e,t){let{_renderer:n,_target:r}=this;co.min.copy(e),co.max.copy(e),co.max.x+=1,co.max.y+=1,n.initRenderTarget(r),n.copyTextureToTexture(i,r.texture,co,t,0)}},vr=new class{constructor(){let i=null;Object.getOwnPropertyNames(c0.prototype).forEach(e=>{e!=="constructor"&&(this[e]=(...t)=>(i||=new c0,i[e](...t)))})}},h0=new He,u0=new He,d0=new He;function bT(i,e){return e===0?i.getAttribute("uv"):i.getAttribute(`uv${e}`)}function P0(i,e,t=[,,,]){let n=3*e,r=3*e+1,s=3*e+2;return i.index&&(n=i.index.getX(n),r=i.index.getX(r),s=i.index.getX(s)),t[0]=n,t[1]=r,t[2]=s,t}function I0(i,e,t,n,r){let[s,a,o]=n,l=bT(i,e);h0.fromBufferAttribute(l,s),u0.fromBufferAttribute(l,a),d0.fromBufferAttribute(l,o),r.set(0,0,0).addScaledVector(h0,t.x).addScaledVector(u0,t.y).addScaledVector(d0,t.z)}function f0(i,e){if(e===Pn)return i-Math.floor(i);if(e===Or){let t=i-2*Math.floor(i/2);return t>1?2-t:t}return We.clamp(i,0,1)}function L0(i,e,t){let{width:n,height:r}=e.image,s=Math.min(Math.floor(f0(i.x,e.wrapS)*n),n-1),a=Math.min(Math.floor(f0(i.y,e.wrapT)*r),r-1);return t.set(s,a),t}var p0=new He,m0=new He,g0=new He,MT=class extends Pc{constructor(i,e,t=null){super(i,e,t),this.channels=Zt(t,"channels",[0]),this.index=Zt(t,"index",null),this.texCoord=Zt(t,"texCoord",0),this.valueLength=Math.max(Cc(this.type),1)}readDataFromBuffer(i,e,t=null){let n=this.type;if(n==="BOOLEAN"||n==="STRING")throw Error("PropertyTextureAccessor: BOOLEAN and STRING types not supported.");return C0(i,e*this.valueLength,n,t)}},ST=class extends If{constructor(...i){super(...i),this.isPropertyTextureAccessor=!0,this._asyncRead=!1,this._initProperties(MT)}getData(i,e,t,n={}){let r=this.properties;Ac(r,n);let s=Object.keys(r),a=s.map(o=>n[o]);return this.getPropertyValuesAtTexel(s,i,e,t,a),s.forEach((o,l)=>n[o]=a[l]),n}async getDataAsync(i,e,t,n={}){let r=this.properties;Ac(r,n);let s=Object.keys(r),a=s.map(o=>n[o]);return await this.getPropertyValuesAtTexelAsync(s,i,e,t,a),s.forEach((o,l)=>n[o]=a[l]),n}getPropertyValuesAtTexelAsync(...i){this._asyncRead=!0;let e=this.getPropertyValuesAtTexel(...i);return this._asyncRead=!1,e}getPropertyValuesAtTexel(i,e,t,n,r=[]){for(;r.length<i.length;)r.push(null);r.length=i.length,vr.increaseSizeTo(r.length);let s=this.data,a=this.definition.properties,o=this.properties,l=P0(n,e);for(let u=0,d=i.length;u<d;u++){let f=i[u];if(!a[f])continue;let p=o[f],y=s[p.index];I0(n,p.texCoord,t,l,p0),L0(p0,y,m0),g0.set(u,0),vr.renderPixelToTarget(y,m0,g0)}let c=new Uint8Array(i.length*4);return this._asyncRead?vr.readDataAsync(c).then(()=>(h.call(this),r)):(vr.readData(c),h.call(this),r);function h(){for(let u=0,d=i.length;u<d;u++){let f=i[u],p=o[f];if(!p)throw Error("PropertyTextureAccessor: Requested property does not exist.");if(!a[f]){r[u]=p.resolveDefault(r[u]);continue}let y=p.type;r[u]=Pf(p,r[u]);let g=p.valueLength*(p.count||1),m=p.channels.map(_=>c[4*u+_]),x=new(xo(p.componentType,y))(g);if(new Uint8Array(x.buffer).set(m),p.array){let _=r[u];for(let b=0,S=_.length;b<S;b++)_[b]=p.readDataFromBuffer(x,b,_[b])}else r[u]=p.readDataFromBuffer(x,0,r[u]);r[u]=p.resolveEnumsToStrings(r[u]),p.isNoData(r[u])?r[u]=p.resolveDefault(r[u]):r[u]=p.adjustValueScaleOffset(r[u])}}}dispose(){this.data.forEach(i=>{i&&(i.dispose(),i.image instanceof ImageBitmap&&i.image.close())})}},Tf=class{constructor(i,e,t,n=null,r=null){let{schema:s,propertyTables:a=[],propertyTextures:o=[],propertyAttributes:l=[]}=i,{enums:c,classes:h}=s,u=a.map(p=>new vT(p,h,c,t)),d=[],f=[];n&&(n.propertyTextures&&(d=n.propertyTextures.map(p=>new ST(o[p],h,c,e))),n.propertyAttributes&&(f=n.propertyAttributes.map(p=>new xT(l[p],h,c)))),this.schema=s,this.tableAccessors=u,this.textureAccessors=d,this.attributeAccessors=f,this.object=r,this.textures=e,this.nodeMetadata=n}getPropertyTableData(i,e,t=null){if(Array.isArray(i)!==Array.isArray(e)||t!==null&&Array.isArray(i)!==Array.isArray(t))throw Error("StructuralMetadata: Scalar and array inputs cannot be mixed.");if(!Array.isArray(i))t||={},t=this.tableAccessors[i].getData(e,t);else{t||=[];let n=Math.min(i.length,e.length);t.length=n;for(let r=0;r<n;r++){let s=this.tableAccessors[i[r]];t[r]=s.getData(e[r],t[r])}}return t}getPropertyTableInfo(i=null){if(i===null&&(i=this.tableAccessors.map((e,t)=>t)),Array.isArray(i))return i.map(e=>{let t=this.tableAccessors[e];return{name:t.name,className:t.definition.class}});{let e=this.tableAccessors[i];return{name:e.name,className:e.definition.class}}}getPropertyTextureData(i,e,t=[]){let n=this.textureAccessors;t.length=n.length;for(let r=0;r<n.length;r++){let s=n[r];t[r]=s.getData(i,e,this.object.geometry,t[r])}return t}async getPropertyTextureDataAsync(i,e,t=[]){let n=this.textureAccessors;t.length=n.length;let r=[];for(let s=0;s<n.length;s++){let a=n[s].getDataAsync(i,e,this.object.geometry,t[s]).then(o=>{t[s]=o});r.push(a)}return await Promise.all(r),t}getPropertyTextureInfo(){return this.textureAccessors}getPropertyAttributeData(i,e=[]){let t=this.attributeAccessors;e.length=t.length;for(let n=0;n<t.length;n++){let r=t[n];e[n]=r.getData(i,this.object.geometry,e[n])}return e}getPropertyAttributeInfo(){return this.attributeAccessors.map(i=>({name:i.name,className:i.definition.class}))}dispose(){this.textureAccessors.forEach(i=>i.dispose()),this.tableAccessors.forEach(i=>i.dispose()),this.attributeAccessors.forEach(i=>i.dispose())}},ho="EXT_structural_metadata";function TT(i,e=[]){let t=i.json.textures?.length||0,n=Array(t).fill(null);return e.forEach(({properties:r})=>{for(let s in r){let{index:a}=r[s];n[a]===null&&(n[a]=i.loadTexture(a))}}),Promise.all(n)}function wT(i,e=[]){let t=i.json.bufferViews?.length||0,n=Array(t).fill(null);return e.forEach(({properties:r})=>{for(let s in r){let{values:a,arrayOffsets:o,stringOffsets:l}=r[s];n[a]===null&&(n[a]=i.getDependency("bufferView",a)),n[o]===null&&(n[o]=i.getDependency("bufferView",o)),n[l]===null&&(n[l]=i.getDependency("bufferView",l))}}),Promise.all(n)}var D0=class{constructor(i){this.parser=i,this.name=ho}async afterRoot({scene:i,parser:e}){let t=e.json.extensionsUsed;if(!t||!t.includes(ho))return;let n=null,r=e.json.extensions[ho];if(r.schemaUri){let{manager:l,path:c,requestHeader:h,crossOrigin:u}=e.options,d=pn.resolveURL(r.schemaUri,c),f=new fn(l);f.setCrossOrigin(u),f.setWithCredentials(u==="use-credentials"),f.setResponseType("json"),f.setRequestHeader(h),n=f.loadAsync(d).then(p=>{r={...r,schema:p}})}let[s,a]=await Promise.all([TT(e,r.propertyTextures),wT(e,r.propertyTables),n]),o=new Tf(r,s,a);i.userData.structuralMetadata=o,i.traverse(l=>{if(e.associations.has(l)){let{meshes:c,primitives:h}=e.associations.get(l),u=e.json.meshes[c]?.primitives[h];if(u&&u.extensions&&u.extensions[ho]){let d=u.extensions[ho];l.userData.structuralMetadata=new Tf(r,s,a,d,l)}else l.userData.structuralMetadata=o}})}},y0=new He,x0=new He,_0=new He;function ET(i){return i.x>i.y&&i.x>i.z?0:i.y>i.z?1:2}var U0=class{constructor(i,e,t){this.geometry=i,this.textures=e,this.data=t,this._asyncRead=!1,this.featureIds=t.featureIds.map(n=>{let{texture:r,...s}=n,a={label:null,propertyTable:null,nullFeatureId:null,...s};return r&&(a.texture={texCoord:0,channels:[0],...r}),a})}getTextures(){return this.textures}getFeatureInfo(){return this.featureIds}getFeaturesAsync(...i){this._asyncRead=!0;let e=this.getFeatures(...i);return this._asyncRead=!1,e}getFeatures(i,e){let{geometry:t,textures:n,featureIds:r}=this,s=Array(r.length).fill(null),a=r.length;vr.increaseSizeTo(a);let o=P0(t,i),l=o[ET(e)];for(let u=0,d=r.length;u<d;u++){let f=r[u],p="nullFeatureId"in f?f.nullFeatureId:null;if("texture"in f){let y=n[f.texture.index];I0(t,f.texture.texCoord,e,o,y0),L0(y0,y,x0),_0.set(u,0),vr.renderPixelToTarget(n[f.texture.index],x0,_0)}else if("attribute"in f){let y=t.getAttribute(`_feature_id_${f.attribute}`).getX(l);y!==p&&(s[u]=y)}else{let y=l;y!==p&&(s[u]=y)}}let c=new Uint8Array(a*4);return this._asyncRead?vr.readDataAsync(c).then(()=>(h(),s)):(vr.readData(c),h(),s);function h(){let u=new Uint32Array(1);for(let d=0,f=r.length;d<f;d++){let p=r[d],y="nullFeatureId"in p?p.nullFeatureId:null;if("texture"in p){let{channels:g}=p.texture,m=g.map(_=>c[4*d+_]);u[0]=0,new Uint8Array(u.buffer).set(m);let x=u[0];x!==y&&(s[d]=x)}}}}dispose(){this.textures.forEach(i=>{i&&(i.dispose(),i.image instanceof ImageBitmap&&i.image.close())})}},Rc="EXT_mesh_features";function v0(i,e,t){i.traverse(n=>{if(e.associations.has(n)){let{meshes:r,primitives:s}=e.associations.get(n),a=e.json.meshes[r]?.primitives[s];a&&a.extensions&&a.extensions[Rc]&&t(n,a.extensions[Rc])}})}var N0=class{constructor(i){this.parser=i,this.name=Rc}async afterRoot({scene:i,parser:e}){let t=e.json.extensionsUsed;if(!t||!t.includes(Rc))return;let n=e.json.textures?.length||0,r=Array(n).fill(null);v0(i,e,(a,{featureIds:o})=>{o.forEach(l=>{if(l.texture&&r[l.texture.index]===null){let c=l.texture.index;r[c]=e.loadTexture(c)}})});let s=await Promise.all(r);v0(i,e,(a,o)=>{a.userData.meshFeatures=new U0(a.geometry,s,o)})}},O0=class{constructor(){this.name="CESIUM_RTC"}afterRoot(i){if(i.parser.json.extensions&&i.parser.json.extensions.CESIUM_RTC){let{center:e}=i.parser.json.extensions.CESIUM_RTC;e&&(i.scene.position.x+=e[0],i.scene.position.y+=e[1],i.scene.position.z+=e[2])}}},Lf=class{constructor(i){i={metadata:!0,rtc:!0,plugins:[],dracoLoader:null,ktxLoader:null,meshoptDecoder:null,autoDispose:!0,...i},this.tiles=null,this.metadata=i.metadata,this.rtc=i.rtc,this.plugins=i.plugins,this.dracoLoader=i.dracoLoader,this.ktxLoader=i.ktxLoader,this.meshoptDecoder=i.meshoptDecoder,this._gltfRegex=/\.(gltf|glb)$/g,this._dracoRegex=/\.drc$/g,this._loader=null}init(i){let e=new gn(i.manager);this.dracoLoader&&(e.setDRACOLoader(this.dracoLoader),i.manager.addHandler(this._dracoRegex,this.dracoLoader)),this.ktxLoader&&e.setKTX2Loader(this.ktxLoader),this.meshoptDecoder&&e.setMeshoptDecoder(this.meshoptDecoder),this.rtc&&e.register(()=>new O0),this.metadata&&(e.register(()=>new D0),e.register(()=>new N0)),this.plugins.forEach(t=>e.register(t)),i.manager.addHandler(this._gltfRegex,e),this.tiles=i,this._loader=e}dispose(){this.tiles.manager.removeHandler(this._gltfRegex),this.tiles.manager.removeHandler(this._dracoRegex),this.autoDispose&&(this.ktxLoader.dispose(),this.dracoLoader.dispose())}},wc=new qt,Df=class{constructor(i){i={up:"+z",recenter:!0,lat:null,lon:null,height:0,azimuth:0,elevation:0,roll:0,...i},this.tiles=null,this.up=i.up.toLowerCase().replace(/\s+/,""),this.lat=i.lat,this.lon=i.lon,this.height=i.height,this.azimuth=i.azimuth,this.elevation=i.elevation,this.roll=i.roll,this.recenter=i.recenter,this._callback=null}init(i){this.tiles=i,this._callback=()=>{let{up:e,lat:t,lon:n,height:r,azimuth:s,elevation:a,roll:o,recenter:l}=this;if(t!==null&&n!==null)this.transformLatLonHeightToOrigin(t,n,r,s,a,o);else{let{ellipsoid:c}=i,h=Math.min(...c.radius);if(i.getBoundingSphere(wc),wc.center.length()>h*.5){let u={};c.getPositionToCartographic(wc.center,u),this.transformLatLonHeightToOrigin(u.lat,u.lon,u.height)}else{let u=i.group;switch(u.rotation.set(0,0,0),e){case"x":case"+x":u.rotation.z=Math.PI/2;break;case"-x":u.rotation.z=-Math.PI/2;break;case"y":case"+y":break;case"-y":u.rotation.z=Math.PI;break;case"z":case"+z":u.rotation.x=-Math.PI/2;break;case"-z":u.rotation.x=Math.PI/2}i.group.position.copy(wc.center).applyEuler(u.rotation).multiplyScalar(-1)}}l||i.group.position.setScalar(0),i.removeEventListener("load-root-tileset",this._callback)},i.addEventListener("load-root-tileset",this._callback),i.root&&this._callback()}transformLatLonHeightToOrigin(i,e,t=0,n=0,r=0,s=0){let{group:a,ellipsoid:o}=this.tiles;o.getObjectFrame(i,e,t,n,r,s,a.matrix,2),a.matrix.invert().decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld()}dispose(){let{group:i}=this.tiles;i.position.setScalar(0),i.quaternion.identity(),i.scale.set(1,1,1),this.tiles.removeEventListener("load-root-tileset",this._callback)}},Uf=class{set delay(i){this.deferCallbacks.delay=i}get delay(){return this.deferCallbacks.delay}set bytesTarget(i){this.lruCache.minBytesSize=i}get bytesTarget(){return this.lruCache.minBytesSize}get estimatedGpuBytes(){return this.lruCache.cachedBytes}constructor(i={}){let{delay:e=0,bytesTarget:t=0}=i;this.name="UNLOAD_TILES_PLUGIN",this.tiles=null,this.lruCache=new gd,this.deferCallbacks=new AT,this.delay=e,this.bytesTarget=t}init(i){this.tiles=i;let{lruCache:e,deferCallbacks:t}=this,n=r=>{e.resourceTracker.releaseAll(r);let s=r.engineData.scene;i.visibleTiles.has(r)||i.invokeOnePlugin(a=>a.unloadTileFromGPU&&a.unloadTileFromGPU(s,r))};this._onUpdateBefore=()=>{e.unloadPriorityCallback=i.lruCache.unloadPriorityCallback,e.minSize=1/0,e.maxSize=1/0,e.maxBytesSize=1/0,e.unloadPercent=1,e.autoMarkUnused=!1},this._onVisibilityChangeCallback=({tile:r,visible:s})=>{if(s){let a=i.resourceTracker.getBytes(r,"geometry")+i.resourceTracker.getBytes(r,"texture");e.add(r,n),e.resourceTracker.track(r,r,{label:"gpu",bytes:a||1}),e.markUsed(r),i.markTileUsed(r),t.cancel(r)}else t.run(r)},this._onDisposeModel=({tile:r})=>{e.remove(r),t.cancel(r)},t.callback=r=>{e.markUnused(r),e.scheduleUnload()},i.forEachLoadedModel((r,s)=>{let a=i.visibleTiles.has(s);this._onVisibilityChangeCallback({tile:s,visible:a})}),i.addEventListener("tile-visibility-change",this._onVisibilityChangeCallback),i.addEventListener("update-before",this._onUpdateBefore),i.addEventListener("dispose-model",this._onDisposeModel)}unloadTileFromGPU(i,e){i&&i.traverse(t=>{if(t.material){let n=t.material;n.dispose();for(let r in n){let s=n[r];s&&s.isTexture&&s.dispose()}}t.geometry&&t.geometry.dispose()})}dispose(){let{lruCache:i,tiles:e,deferCallbacks:t}=this;e.removeEventListener("tile-visibility-change",this._onVisibilityChangeCallback),e.removeEventListener("update-before",this._onUpdateBefore),e.removeEventListener("dispose-model",this._onDisposeModel),t.cancelAll(),i.minBytesSize=0,i.minSize=0,i.maxSize=0,i.markAllUnused(),i.scheduleUnload()}},AT=class{constructor(i=()=>{}){this.map=new Map,this.callback=i,this.delay=0}run(i){let{map:e,delay:t}=this;if(e.has(i))throw Error("DeferCallbackManager: Callback already initialized.");t===0?this.callback(i):e.set(i,setTimeout(()=>{this.callback(i),e.delete(i)},t))}cancel(i){let{map:e}=this;e.has(i)&&(clearTimeout(e.get(i)),e.delete(i))}cancelAll(){this.map.forEach((i,e)=>{this.cancel(e)})}};var dA=new no(new Vi),RT=new kr(new Uint8Array([255,255,255,255]),1,1);RT.needsUpdate=!0;var CT=0,PT=1,IT=2,LT=3,DT=4,UT=5,NT=6,OT=7,FT=8,kT=9,BT=10,zT=11,fA=Object.freeze({NONE:CT,SCREEN_ERROR:PT,GEOMETRIC_ERROR:IT,DISTANCE:LT,DEPTH:DT,RELATIVE_DEPTH:UT,IS_LEAF:NT,RANDOM_COLOR:OT,RANDOM_NODE_COLOR:FT,CUSTOM_COLOR:kT,LOAD_ORDER:BT,INDEXED_COLOR:zT});var pA=Object.freeze({height:10,minHeight:0,fill:"#ffffff",baseFill:"#ffffff"});var mA=Math.PI/4;var yr={NONE:0,NOT_READY:1,NO_FIT:2,DEPTH:3,OCCUPANCY:4,SPACING:5,ANGLE:6,FACING:7};var gA=new class{constructor(){this._cache={}}getColor(...i){let e=i.pop(),t=i.join("_"),{_cache:n}=this;return t in n||(e.setHSL(Math.random(),1,.5),n[t]=e.getHex()),e.set(n[t])}};var yA={[yr.NONE]:16777215,[yr.NOT_READY]:7829367,[yr.NO_FIT]:2250239,[yr.DEPTH]:4473924,[yr.OCCUPANCY]:65535,[yr.SPACING]:16776960,[yr.ANGLE]:16711680,[yr.FACING]:16711935};var VT=64,HT=2,xA=VT/HT;var _A=Math.PI/180;var vA=Wa*Math.PI*2;var bA=Wa*Math.PI*2;var GT="https://3d.geo.admin.ch/ch.swisstopo.terrain.3d/v1/",WT="https://3d.geo.admin.ch/ch.swisstopo.swissbuildings3d.3d/v1/tileset.json",XT="https://3d.geo.admin.ch/ch.swisstopo.vegetation.3d/v1/tileset.json",qT="https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg",Nf=class extends Cf{fetchData(e,t){return new URL(e,location.href).pathname.endsWith("/layer.json")?this.loadLayer(e,t):super.fetchData(e,t)}async loadLayer(e,t){let n=await fetch(e,t);if(!n.ok)return n;let r=await n.clone().json();if(!Array.isArray(r.available)){let s=Number.isInteger(r.maxzoom)?r.maxzoom:15,a=5.7,o=10.7,l=45.7,c=47.9;return r.maxzoom=s,r.available=Array.from({length:s+1},(h,u)=>{let d=2**(u+1),f=2**u,p=g=>Math.max(0,Math.min(d-1,Math.floor((g+180)/360*d))),y=g=>Math.max(0,Math.min(f-1,Math.floor((g+90)/180*f)));return[{startX:p(a),endX:p(o),startY:y(l),endY:y(c)}]}),new Response(JSON.stringify(r),{status:n.status,statusText:n.statusText,headers:n.headers})}return n}},Of=class extends Rf{async fetch(e,t={}){let[n,r,s]=e.split("/").slice(-3).map(l=>parseInt(l,10)),a=2**n,o=l=>a*(1-Math.asinh(Math.tan(l*Ct))/Math.PI)/2;if(r+1>=a*185.9/360&&r<=a*190.5/360&&s+1>=o(47.82)&&s<=o(45.8))try{let l=await super.fetch(e,t);if(l.ok&&l.headers.get("content-type")?.startsWith("image/"))return l}catch(l){if(t.signal?.aborted)throw l}if(!this.neutralTile){let l=document.createElement("canvas");l.width=l.height=8;let c=l.getContext("2d");c.fillStyle="#64806a",c.fillRect(0,0,8,8),this.neutralTile=new Promise(h=>l.toBlob(h))}return new Response(await this.neutralTile)}};function YT(){let i=new di({side:ai,depthWrite:!1,fog:!1,uniforms:{sun:{value:new I(-.48,.57,.66).normalize()}},vertexShader:"varying vec3 vRay; void main(){ vRay=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
      varying vec3 vRay; uniform vec3 sun;
      void main(){
        vec3 d=normalize(vRay); float h=clamp(d.y*.5+.5,0.0,1.0);
        vec3 horizon=vec3(.70,.86,.98), zenith=vec3(.045,.27,.68);
        vec3 color=mix(horizon,zenith,smoothstep(.40,.92,h));
        float sunDot=max(dot(d,normalize(sun)),0.0);
        color+=vec3(1.0,.73,.39)*pow(sunDot,210.0)*1.5;
        color+=vec3(.42,.68,1.0)*pow(sunDot,12.0)*.14;
        float horizonGlow=exp(-abs(d.y)*14.0);
        color=mix(color,vec3(.50,.73,.89),horizonGlow*.22);
        gl_FragColor=vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new Tt(new Fs(12e4,40,24),i);return e.frustumCulled=!1,e.renderOrder=-100,e}function jT(i){let e=new bt,t=new ks({color:15989503,transparent:!0,opacity:.38,depthWrite:!1}),n=new ks({color:9154251,transparent:!0,opacity:.12,depthWrite:!1}),r=new Fs(1,24,16),s=[];for(let a=0;a<12;a++){let o=new bt,l=a*17.17,c=520+a%4*125;for(let h=0;h<7;h++){let u=new Tt(r,h%3===0?n:t),d=l+h*2.37,f=h%3*c*.24;u.position.set(Math.cos(d)*f,h%3*32,Math.sin(d)*f*.62);let p=.72+(a+h*3)%5*.12;u.scale.set(c*p,175+h%4*32,c*.44*p),o.add(u)}e.add(o),s.push({group:o,angle:l,radius:1900+a%3*950,height:2750+a%3*260})}return i.add(e),(a,o)=>{for(let l of s){let c=l.angle+o*.0018;l.group.position.set(a.x+Math.cos(c)*l.radius,l.height,a.z+Math.sin(c)*l.radius*.65)}}}function F0(i){Object.assign(i.lruCache,{minSize:100,maxSize:500,minBytesSize:48*2**20,maxBytesSize:120*2**20}),i.registerPlugin(new Df({lat:Hr.lat*Math.PI/180,lon:Hr.lon*Math.PI/180,recenter:!0})),i.registerPlugin(new Uf)}function k0(i,e=null,t=null){let n=e?.renderer||null;if(!n&&!t?.gpu)throw new Error("WebGL 2 is unavailable");let r=!n&&!!t?.gpu,s=n||(r?new an({canvas:t.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!0}):null),a=s?.domElement||document.createElement("canvas"),o=n?a.parentElement:null,l=a.parentElement,c="";a.className="switzerland-world-layer";let h=s||new an({canvas:a,antialias:!0,alpha:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!0});h.outputColorSpace=pt,h.toneMapping=Vr,h.toneMappingExposure=1.16,h.setClearColor(3311823,1),h.setPixelRatio(Math.min(devicePixelRatio||1,1.5));let u=document.createElement("div"),d=()=>{u.hidden=!1,a.parentElement!==i&&i.append(a),a.className="switzerland-world-layer",h.toneMappingExposure=1.16,a.hidden=!1},f=()=>{u.hidden=!0,o&&a.parentElement!==o?o.append(a):r&&a.parentElement!==l&&l?.append(a),a.className=c,n&&h.setPixelRatio(1),a.hidden=!o&&!r,n&&(h.setClearColor(0,0),h.toneMappingExposure=1.22)};d();let p=new ir;p.background=new Ve(3311823),p.fog=new Sl(10471912,42e3,22e4);let y=YT();p.add(y),p.add(new lr(13560575,3755354,1.28));let g=new Ci(16773071,3);g.position.set(-42e3,54e3,32e3),p.add(g);let m=new Ci(6074111,.7);m.position.set(37e3,1e4,-28e3),p.add(m);let x=jT(p),_=new wt(82,1,1,25e4);_.position.set(0,1500,0);let b=new Hs;b.firstHitOnly=!0;let S=new I(0,-1,0),T=new I,A=new Map,C=0,O=!1,v=new gc(GT);v.errorTarget=4,v.maxDepth=17,v.fetchOptions={...v.fetchOptions,mode:"cors",cache:"force-cache"},v.registerPlugin(new Nf({useRecommendedSettings:!1,generateNormals:!0,smoothSkirtNormals:!0})),F0(v);let w=new Of({url:qT,projection:"EPSG:3857",levels:19,tileDimension:256,attribution:"\xA9 swisstopo"});v.registerPlugin(new Af({renderer:h,overlays:[w],resolution:256})),p.add(v.group),v.addEventListener("load-model",()=>{C++,O=!1,A.clear()}),v.addEventListener("dispose-model",()=>A.clear()),v.addEventListener("load-error",()=>{O=!0});let B=matchMedia("(max-width: 700px), (pointer: coarse)").matches?"mobile":"desktop",D=null,U=null,N=(k,X,te)=>{let ne=new gc(k);ne.errorTarget=X,ne.maxDepth=te,ne.fetchOptions={...ne.fetchOptions,mode:"cors",cache:"force-cache"};let ge=new Jl;return ge.setDecoderPath("draco/"),ge.setDecoderConfig({type:"wasm"}),ge.preload(),ne.registerPlugin(new Lf({dracoLoader:ge})),F0(ne),p.add(ne.group),ne};D=N(WT,B==="mobile"?16:8,B==="mobile"?12:16),B==="desktop"&&(U=N(XT,12,14));let L=Object.values(_i).map(k=>({...k,local:Gr(k.lat,k.lon,k.elevation+50)})),Y=(k,X)=>{let te=L[0],ne=1/0;for(let ge of L){let ve=(ge.local.x-k)**2+(ge.local.z-X)**2;ve<ne&&(te=ge,ne=ve)}return te.local.y},V=(k,X)=>{let te=Math.round(k/90),ne=Math.round(X/90),ge=`${te}:${ne}`;if(A.has(ge))return A.get(ge);T.set(te*90,4e4,ne*90),b.set(T,S);let ve=b.intersectObject(v.group,!0)[0],q=Y(k,X),de=L.find(P=>{let qe=k-P.local.x,ye=X-P.local.z,ue=P.heading*Ct;return Math.abs(qe*Math.cos(ue)+ye*Math.sin(ue))<135&&Math.abs(-qe*Math.sin(ue)+ye*Math.cos(ue))<P.length*.5+170}),ie=de?de.local.y:ve?.point?.y??q;return A.size>12e3&&A.clear(),A.set(ge,ie),ie},Z=k=>{let X=k.clone().sub(_.position).applyQuaternion(_.quaternion.clone().invert()),te=_.aspect,ne=Math.tan(_.fov*Ct*.5),ge=-X.z||1e-4,ve=1/(2*ne*te);return{x:.5+X.x/(2*ge*ne*te),y:.5-X.y/(2*ge*ne),d:ge,f:ve}},$=k=>{k&&(k.setCamera(_),k.setResolutionFromRenderer(_,h),k.update())},ae=(k,X,te,ne,ge,ve=1)=>{let q=Math.min((devicePixelRatio||1)*ve,B==="mobile"?1.1:1.65);h.getPixelRatio()!==q&&h.setPixelRatio(q),(a.width!==Math.floor(ne*q)||a.height!==Math.floor(ge*q))&&h.setSize(ne,ge,!1),_.aspect=ne/Math.max(1,ge);let de=k.a,ie=X.chase||de.dead,P,qe;if(!ie)P=de.q.clone().multiply(X.heading).multiply(Pt((te.pitch||0)*Ct,-(te.yaw||0)*Ct,(te.tilt||0)*Ct)),qe=Le(0,1.37,-5.84).add(Le((te.x||0)*.01,(te.y||0)*.01,(te.z||0)*.01)).applyQuaternion(de.q).add(de.p),_.fov=te.fov||90;else{let ue=de.q.clone(),ce=Le(1,0,0).applyQuaternion(ue).y,Oe=Le(0,1,0).applyQuaternion(ue).y;ue.multiply(Pt(0,0,-Math.atan2(ce,Oe)*(1-te.roll)));let Te=(te.distance||36)*Math.max(1,.82/(ne/Math.max(1,ge)));P=ue.multiply(Pt(-Math.atan2(te.height??7,Te)-X.orbitY,-X.orbitX,0)),qe=Le(te.offset||0,0,Te).applyQuaternion(P).add(de.p),qe.y=Math.max(qe.y,V(qe.x,qe.z)+2),P.multiply(Pt(.135/X.zoom,0,0)),_.fov=te.lens||68}if(_.fov=2*Math.atan(Math.tan(_.fov*Ct/2)/X.zoom)/Ct,_.position.copy(qe),_.quaternion.copy(P),_.updateProjectionMatrix(),_.updateMatrixWorld(!0),v.setCamera(_),v.setResolutionFromRenderer(_,h),v.update(),$(D),$(U),k.time===0&&k.runway){T.set(de.p.x,4e4,de.p.z),b.set(T,S);let ue=b.intersectObject(v.group,!0)[0];ue&&Math.abs(ue.point.y-k.recovery.y+14)<32&&(de.p.y=Math.max(de.p.y,ue.point.y+14),k.runwayReady=!0)}return y.position.copy(qe),x(de.p,k.time||0),{project:Z,cam:qe,rot:P,external:ie,cockpit:(ue,ce)=>({x:ue,y:ce,d:18}),haze:it((qe.y-9e3)/5e4),front:_t(P),ground:V,renderer:"swisstopo",scene:p,camera:_,sharedRenderer:h}},re=(k,X)=>{_.aspect=k/Math.max(1,X),_.updateProjectionMatrix()};u.className="switzerland-credit",u.textContent="\xA9 swisstopo \xB7 SWITZERLAND",i.append(u);let pe=()=>{u.textContent=O?"\xA9 swisstopo \xB7 terrain connection unavailable":C?"\xA9 swisstopo":"\xA9 swisstopo \xB7 streaming terrain"};return v.addEventListener("load-model",pe),v.addEventListener("load-error",pe),{render:ae,ground:V,resize:re,scene:p,camera:_,renderer:h,activate:d,deactivate:f,get canvas(){return a},get gpu(){return!0},get terrainReady(){return C>0},get terrainFailed(){return O},dispose(){v.dispose(),D?.dispose(),U?.dispose(),s||h.dispose(),u.remove(),o||r?f():a.remove()}}}function ZT(i,e=.12){return Math.sign(i)*Math.pow(Math.max(0,(Math.abs(i)-e)/(1-e)),1.28)}var Ic=class{constructor(){this.before=[],this.held=!1,this.pressAt=0,this.lastTap=-1e3,this.block=!1}poll(e,t,n=!1){let r={events:[]};if(!e)return this.before=[],this.held=this.block=!1,this.dir="",r;let s=e.buttons.map(d=>d.pressed),a=d=>s[d]&&!this.before[d],o=(d,f)=>{a(d)&&r.events.push(f)},[l,c,h,u]=e.axes.map(d=>ZT(d));if(n){this.held=!1,this.block=!1,o(0,"enter"),o(1,"back"),o(9,"continue"),o(12,"prev"),o(13,"next"),o(14,"minus"),o(15,"plus");let d=Math.abs(c)>.45?c>0?"next":"prev":Math.abs(l)>.45?l>0?"plus":"minus":"";d&&d!==this.dir&&r.events.push(d),this.dir=d}else{if(r.fire=!!s[0],r.throttle=(e.buttons[7]?.value||0)-(e.buttons[6]?.value||0),r.pitch=c,r.roll=l,r.yaw=+!!s[15]-+!!s[14],o(1,"missile"),o(2,"lock"),o(3,"cam"),o(4,"flare"),o(5,"eye"),o(8,"view"),o(9,"pause"),o(12,"bomb"),o(13,"gear"),o(10,"nextTarget"),a(11)&&(this.held=!0,this.pressAt=t,this.used=!1),this.held&&s[11]&&(r.zoom=-u,Math.abs(u)>.015&&(this.used=!0)),this.held&&!s[11]){if(!this.used&&t-this.pressAt<330){let d=t-this.lastTap<360;r.events.push(d?"reset":"center"),this.lastTap=d?-1e5:t}this.held=!1,this.block=!0}!h&&!u&&(this.block=!1),!this.held&&!this.block&&(r.lookX=h,r.lookY=u)}return this.before=s,r}};var Lc=class{start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}let e=this.ctx=new AudioContext,t=this.out=e.createGain();t.gain.value=0,t.connect(e.destination);let n=this.buf=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;this.nodes=[];for(let s=0;s<5;s++){let a=e.createGain(),o=e.createBiquadFilter(),l=s>1?e.createOscillator():e.createBufferSource();a.gain.value=0,o.type="lowpass",o.frequency.value=180,s<2?(l.buffer=n,l.loop=!0):l.type=s===2?"triangle":"sine",l.connect(o),o.connect(a),a.connect(t),l.start(),this.nodes.push({f:o,g:a,o:l})}}event(e,t){if(!this.ctx)return;let n=this.ctx,r=n.currentTime,s=n.createGain(),a={lock:[780,.09,.13],ready:[1210,.22,.11],warn:[945,.14,.23],hit:[110,.45,.8],gun:[350,.09,1.3],boom:[210,1.8,1.6],launch:[730,.87,.79],flare:[1800,.25,.44]}[e];if(!a)return;let[o,l,c]=a,h;if(["ready","lock","warn"].includes(e))h=n.createOscillator(),h.frequency.value=o,h.connect(s);else{h=n.createBufferSource(),h.buffer=this.buf;let u=n.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(o,r),u.frequency.exponentialRampToValueAtTime(70,r+l),h.connect(u),u.connect(s)}s.gain.setValueAtTime(1e-4,r),s.gain.linearRampToValueAtTime(c*(t?.35:1),r+.009),s.gain.exponentialRampToValueAtTime(1e-4,r+l),s.connect(this.out),h.start(r),h.stop(r+l+.02)}run(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime;if(this.out.gain.setTargetAtTime(n?.54:0,r,.045),!n)return;let s=e.a.rpm,a=e.a.speed/265;this.nodes.forEach(({f:o,g:l,o:c},h)=>{o.frequency.setTargetAtTime([100+s*(t?475:216),450+1650*a,230,2200,2400][h],r,.22),l.gain.setTargetAtTime([.49+s*.41,a*.096,.049+s*.038,.017,.01][h],r,.15),h>=2&&c.frequency.setTargetAtTime([0,0,45+49*s,361+446*s,378+450*s][h],r,.18)}),e.shots.some(o=>o.a!==e.a&&o.rocket&&!o.groundStrike&&!o.decoy)&&(!this.warn||r>this.warn)&&(this.event("warn"),this.warn=r+.46)}};var Dt="#83ffab",Ff="#ffd45c",kf="#75f7ff",B0="#ff4b3b";function z0(i){let e=i.getContext("2d");function t(o,l,c,h,u,d=1.5){e.beginPath(),e.moveTo(o,l),e.lineTo(c,h),e.strokeStyle=u,e.lineWidth=d,e.stroke()}function n(o,l,c,h,u=1.5){e.beginPath(),e.arc(o,l,c,0,2*vt),u?(e.lineWidth=u,e.strokeStyle=h,e.stroke()):(e.fillStyle=h,e.fill())}function r(o,l,c,h="#fff",u=16,d="center",f="Fly"){e.font=u+"px "+f,e.fillStyle=h,e.textAlign=d,e.textBaseline="middle",e.fillText(o,l,c)}function s(o,l,c,h){e.fillStyle="#021729b8",e.beginPath(),e.roundRect(o,l,c,h,4),e.fill()}function a(o,l,c){let h=e.createRadialGradient(o,l,0,o,l,c);h.addColorStop(0,"#ffffe9"),h.addColorStop(.24,"#ffb32ead"),h.addColorStop(1,"#ff520000"),e.fillStyle=h,e.fillRect(o-c,l-c,c*2,c*2)}return(o,l,c,h,u,d,f)=>{let p=innerWidth,y=innerHeight,g=Math.min(1.7,devicePixelRatio||1);(i.width!==Math.round(p*g)||i.height!==Math.round(y*g))&&(i.width=Math.round(p*g),i.height=Math.round(y*g)),e.setTransform(g,0,0,g,0,0),e.clearRect(0,0,p,y);let m=o.a,x=o.b,_=p<650,b=p/2,S=_?14:16,{project:T,cockpit:A,external:C,haze:O,cam:v,rot:w}=h;function B(E){return{x:E.x*p,y:E.y*y,d:E.d}}let D=E=>B(T(E)),U=(E,M)=>B(A(E,M)),N=D(x.p),L=D(m.p.clone().addScaledVector(_t(m.q),Math.max(300,o.dist))),Y=L.y,V=L.x,Z=E=>E.d>0&&E.x>=0&&E.x<p&&E.y>=0&&E.y<y,$=Math.round(m.speed*1.944),ae=Math.round((o.cfg.switzerland?Vm(m.p):m.p.y)*3.28084),re=_t(m.q),pe=(Math.atan2(re.x,-re.z)/Ct+(o.cfg.switzerland?540:360))%360,k=Math.atan2(Le(1,0,0).applyQuaternion(m.q).y,Le(0,1,0).applyQuaternion(m.q).y);O>.01&&(e.fillStyle="rgba(232,244,249,"+O*.91+")",e.fillRect(0,0,p,y));let X=D(v.clone().addScaledVector(Le(.754,.592,-.283),1e4));X.d>0&&Math.abs(X.x-b)<p&&(e.save(),e.globalAlpha=.22,a(X.x,X.y,p*.45),e.restore());for(let E of o.shots)if(E.rocket||E.tracer){let M=D(E.p),F=D(E.p.clone().addScaledVector(E.v,E.rocket?-.028:-.012));if(Z(M)&&F.d>0){if(!C&&E.a===m&&M.d<28)continue;t(M.x,M.y,F.x,F.y,E.rocket?"#fff9eeaa":"#fe6604aa",E.rocket?3:2.6),t(M.x,M.y,F.x,F.y,"#fffed8",1.25),E.rocket&&a(M.x,M.y,5)}}for(let E of o.effects)if(E.kind==="flare"){let M=D(E.p);Z(M)&&a(M.x,M.y,Ze(3800/M.d,2,14)*it(E.life*1.7))}if(!C){let E=function(F,G,K,j){let xe=U(F,G),oe=U(F+K,G),be=U(F,G+K*1.777);!Z(xe)||oe.d<=0||be.d<=0||(e.save(),e.transform((oe.x-xe.x)/100,(oe.y-xe.y)/100,(be.x-xe.x)/100,(be.y-xe.y)/100,xe.x,xe.y),e.beginPath(),e.rect(-48,-48,96,96),e.clip(),e.shadowColor="#69ff93",e.shadowBlur=2,j(),e.restore())},M=function(){n(0,0,41,Dt,1),n(0,0,21,Dt,.6);for(let G=0;G<8;G++)e.rotate(vt/4),t(0,37,0,42,Dt,1);let F=38/Math.max(1500,o.dist);for(let G of o.bogeys||[x])if(!G.dead){let K=js(m,G.p),j=38/Math.max(1500,m.p.distanceTo(G.p));G===x?n(K.x*j,K.z*j,3,Dt,0):n(K.x*j,K.z*j,2,"#ffd45c",0)}e.rotate(o.time*1.8),t(0,0,0,40,Dt,1)};if(!m.type){let F=U(.5,.419),G=U(.428,.419),K=U(.5,.282),j=U(.5,.574);if(Z(F)&&G.d>0&&K.d>0&&j.d>0){e.save(),e.transform(F.x-G.x,F.y-G.y,(j.x-K.x)*.5,(j.y-K.y)*.5,F.x,F.y);let xe=e.createLinearGradient(0,-1,0,1);xe.addColorStop(0,"#1cd68e0b"),xe.addColorStop(.9,"#16e75a37"),e.fillStyle=xe,e.beginPath(),e.ellipse(0,0,.98,1.01,0,0,2*vt),e.fill(),e.restore()}}if(E(m.type?.328:.499,m.type?.81:.846,m.type?.099:.09,()=>{e.save(),e.rotate(-k);for(let F=-5;F<=5;F++){let G=F*13+re.y*65;t(-29,G,29,G,Dt,F===0?2:.65)}e.restore(),t(-16,0,-4,0,Dt),t(4,0,16,0,Dt),n(0,0,2,Dt),r($,-27,-34,Dt,12),r(ae,24,-34,Dt,12),r(Math.round(pe)+"\xB0",0,36,Dt,12)}),E(m.type?.669:.681,m.type?.81:.881,m.type?.098:.048,M),!m.type)for(let[F,G,K]of[[.301,.884,$*.012],[.368,.878,ae*48e-5],[.371,.765,m.g*.51],[.617,.878,m.rpm*4.8]])E(F,G,.049,()=>{let j=K-2.2;t(0,0,Math.sin(j)*31,-Math.cos(j)*31,"#f3ebc8",2)})}if(c.clean)return;e.save(),e.shadowColor="#00151eee",e.shadowBlur=3;let te=N.d<0,ne=o.dist>999?(o.dist/1e3).toFixed(1)+" KM":Math.round(o.dist)+" M";if(!x.dead&&m.los&&c.mark&&!d){let E=m.lock?m.ready>=1?Dt:Ff:"#fff";if(Z(N)&&N.y>26&&N.y<y-24&&N.x>17&&N.x<p-17){let M=N.x,F=N.y,G=Ze(8.5*p/o.dist,_?9:10,43);if(m.lock)e.save(),e.translate(M,F),e.rotate(vt/4),e.lineWidth=1.5,e.strokeStyle=E,e.strokeRect(-G*.74,-G*.74,1.48*G,1.48*G),e.restore(),m.ready&&(e.strokeStyle=Dt,e.lineWidth=2,e.beginPath(),e.arc(M,F,G+4,-vt/2,-vt/2+m.ready*vt*2),e.stroke());else for(let K of[-1,1])t(M+K*G,F-5,M+K*G,F+5,E),t(M+K*G,F-5,M+K*(G-4),F-5,E),t(M+K*G,F+5,M+K*(G-4),F+5,E);r(ne,M,F-G-13,E,13)}else{let M=te?-1:1,F=Math.atan2((N.y-y/2)*M,(N.x-b)*M),G=Math.min((y*.4-18)/Math.abs(Math.sin(F)),(p*.46-18)/Math.abs(Math.cos(F))),K=b+Math.cos(F)*G,j=y*.5+Math.sin(F)*G;e.save(),e.translate(K,j),e.rotate(F),t(-8,-7,4,0,E,3),t(4,0,-8,7,E,3),e.restore(),r(ne,Ze(K,35,p-35),j+16,E,14)}}if(Z(L)&&!m.dead){e.save(),e.translate(V,Y);let E=Ze(Math.min(p,y)*.019,8,21);e.shadowColor="#143410",e.shadowBlur=1.6,n(0,0,E,Dt,1.3),n(0,0,1.6,Dt,0);for(let M=0;M<4;M++)e.rotate(vt*.5),t(E-2,0,E+6,0,Dt,1);if(!C&&Math.abs(l.yaw)<.6){let M=Math.min(y*.074,p*.054)*l.zoom;e.globalAlpha=.86,r($,-M,0,Dt,12),r(ae,M,0,Dt,12),e.rotate(-k);for(let F of[-1,1])t(16*F,0,M*.7*F,0,Dt,.9)}if(e.restore(),m.lock&&m.los&&o.dist<1200&&c.lead&&N.d>0){let M=x.p.clone().addScaledVector(x.v.clone().sub(m.v),o.dist/990);M.y+=4.905*(o.dist/990)**2;let F=D(M);Z(F)&&(t(N.x,N.y,F.x,F.y,"#92ffcf69",1),n(F.x,F.y,5,Dt,1.4))}}if(o.cfg.missionId&&o.objective){let E=o.phase==="recovery"?o.recovery:o.objective.p,M=D(E),F=Z(M);if(e.save(),e.strokeStyle=o.phase==="recovery"?"#70eaff":"#ffb84b",e.fillStyle=e.strokeStyle,e.lineWidth=2,F)e.beginPath(),e.moveTo(M.x,M.y-9),e.lineTo(M.x+8,M.y),e.lineTo(M.x,M.y+9),e.lineTo(M.x-8,M.y),e.closePath(),e.stroke(),t(M.x-13,M.y,M.x-7,M.y,e.strokeStyle,2),t(M.x+7,M.y,M.x+13,M.y,e.strokeStyle,2),r(o.phase==="recovery"?"RTB":"OBJ",M.x,M.y-20,e.strokeStyle,13);else{let be=M.d<0?-1:1,Je=(M.x-b)*be,fe=(M.y-y/2)*be,we=Math.atan2(fe,Je),he=Math.min(p,y)*.34,De=b+Math.cos(we)*he,Me=y/2+Math.sin(we)*he;e.translate(De,Me),e.rotate(we),t(-8,-6,4,0,e.strokeStyle,3),t(4,0,-8,6,e.strokeStyle,3)}e.restore();let G=o.phase==="recovery",K=m.p.distanceTo(E),j=G?o.runway?"RWY "+o.runway.runway:o.mission.recovery.toUpperCase():o.escort?"ESCORT":o.objective.defend?"DEFEND":"STRIKE",xe=G?m.gear?"GEAR DOWN":"LOWER GEAR":o.missionRemaining+" HOSTILE"+(o.missionRemaining===1?"":"S"),oe=_?108:f?99:74;if(r(j+"  "+(K/1e3).toFixed(1)+" KM   /   "+xe,b,oe,"#a8eeff",14),!G&&!o.objective.defend&&m.bombs){let be=m.groundWeaponRole==="stand-off",Je=be?12e3:Math.max(200,m.speed*Math.sqrt(2*Math.max(0,m.p.y-o.ground(E.x,E.z))/9.81)),we=_t(m.q).angleTo(E.clone().sub(m.p))<1.2&&K<Je*1.1&&(be||K>Je*.6);r(we?"RELEASE   /   G":(be?"STAND-OFF":"GUIDED BOMB")+"   \xD7 "+m.bombs,b,oe+17,we?Dt:Ff,13)}G&&r("APPROACH   "+(o.mission.recovery==="carrier"?"140\u2013180":"145\u2013215")+" KT",b,oe+17,"#a8eeff",13)}m.flash>0&&Z(L)&&(e.save(),e.globalAlpha=.47,a(V-y*.049,Y+y*.065,y*.095),e.restore());let ge=o.mission?Math.floor(o.time):Math.max(0,360-Math.floor(o.time)),ve=o.cfg.mode===mn?"FREE":o.cfg.mode===ei?"SWISS FREE":o.cfg.mode===Wr?o.wins+" \u2013 "+o.losses:Math.floor(ge/60)+":"+String(ge%60).padStart(2,"0"),q=_?27:30;s(p-92,q-16,80,32),r(ve,p-52,q,"white",18),c.fps&&r(u+" FPS \xB7 "+h.renderer,p-90,q+28,kf,14);let de=o.cfg.rules?"GUNS":m.msl?o.armed?m.ready>=1?"READY":m.ready?"ACQ":"SEARCH":"HOLD":"EMPTY",ie=_?b-152:b-200,P=f?_?68:34:y-27,qe=[$+" KT",ae+" FT",Math.round(m.power*100)+"%","G "+m.rounds,...o.cfg.rules?[]:["M "+m.msl,"F "+m.flares,de],...m.bombs?["B "+m.bombs]:[]],ye=_?Math.min(p-18,345):f?367:446;f&&!_&&p<1090&&(P=69),ie=b-ye/2,s(ie,P-14,ye,28);let ue=o.cfg.rules?[1,1.1,1,1]:[1.07,1.26,.91,.94,.66,.66,1.08,...m.bombs?[.62]:[]],ce=ue.reduce((E,M)=>E+M);qe.forEach((E,M)=>{let F=ye*ue[M]/ce;r(E,ie+F/2,P,E==="READY"?Dt:M>3?kf:"white",S),ie+=F}),!f&&!_&&r(m.g.toFixed(1)+" G    /    "+String(Math.round(pe)%360).padStart(3,"0")+"\xB0",17,y-24,"white",16,"left"),l.zoom>1.02&&r(l.zoom.toFixed(1)+"\xD7",p-17,_?102:y-24,kf,16,"right");let Oe=o.shots.find(E=>E.rocket&&E.a!==m&&!E.groundStrike&&!E.decoy),Te=m.dead&&o.continuous?"RESPAWNING":Oe?"\u26A0  MISSILE   /   FLARE":m.p.y-o.ground(m.p.x,m.p.z)<96&&!(m.gear&&o.mission&&(o.time<6||o.phase==="recovery"&&m.p.distanceTo(o.recovery)<1600))?"PULL UP":m.speed<(m.performance?.stall||50)*1.15?"STALL":m.reload?"RELOADING   /   "+m.reload.toFixed(1)+" S":o.time<o.until?o.message:"";if(d&&(Te="REPLAY    /    "+d),Te){let E=Math.max(o.mission?_?152:f?141:118:98,y*.177);s(b-110,E-14,220,28),r(Te,b,E,Oe?B0:Ff,16)}m.damage&&!m.dead&&r(m.engine?"ENGINE FIRE":m.wing?"WING DAMAGE":"TAIL DAMAGE",b,y*.76,B0,17),e.restore()}}var zf=typeof document>"u"?null:new URL("models/",document.baseURI),Bf,Dc=new Map,sa=new Map,$T=3,KT=i=>[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,"0")).join("");async function JT(){return Bf||(Bf=fetch(new URL("manifest.json",zf)).then(i=>{if(!i.ok)throw new Error(`Aircraft manifest request failed (${i.status})`);return i.json()})),Bf}async function aa(i){if(!zf)throw new Error("Original model loading requires a browser page");if(sa.has(i)){let t=sa.get(i);return t.used=performance.now(),t.gltf}if(Dc.has(i))return Dc.get(i);let e=(async()=>{let n=(await JT()).assets.find(c=>c.fileName===i);if(!n)throw new Error(`No supplied GLB is registered for ${i}`);let r=await Promise.all(n.parts.map(async c=>{let h=await fetch(new URL(`chunks/${c}`,zf));if(!h.ok)throw new Error(`Model chunk ${c} failed (${h.status})`);return new Uint8Array(await h.arrayBuffer())})),s=r.reduce((c,h)=>c+h.byteLength,0);if(s!==n.bytes)throw new Error(`Model byte count mismatch for ${i}`);let a=new Uint8Array(s),o=0;for(let c of r)a.set(c,o),o+=c.byteLength;if(globalThis.crypto?.subtle&&KT(await globalThis.crypto.subtle.digest("SHA-256",a))!==n.sha256)throw new Error(`Model integrity check failed for ${i}`);let l=await new gn().parseAsync(a.buffer,"");for(sa.set(i,{gltf:l,used:performance.now()});sa.size>$T;){let[c,h]=[...sa.entries()].sort((u,d)=>u[1].used-d[1].used)[0];if(c===i)break;sa.delete(c)}return l})().finally(()=>Dc.delete(i));return Dc.set(i,e),e}var QT=/cockpit|hud|instrument|instrglass|seat|panel|interior/i;function ew(i){return i.includes("f-15_eagle")?new yt:i.includes("missile__bomb_collection")?i.includes("missile__bomb_collection")?new yt().setFromAxisAngle(new I(1,0,0),Math.PI/2):new yt:new yt().setFromAxisAngle(new I(0,1,0),Math.PI/2)}function oa(i,e,t=22,n=!1){let r=i.scene.clone(!0);r.updateMatrixWorld(!0);let s=new Et().setFromObject(r),a=s.getSize(new I),o=s.getCenter(new I),l=t/Math.max(a.x,a.y,a.z);if(n){let h=!1,u=(d,f)=>{let p=f||QT.test(d.name||""),y=p&&!!d.isMesh;y&&(h=!0);for(let g of d.children)u(g,p)&&(y=!0);return d.visible=y,y};if(u(r,!1),!h)return null}r.scale.setScalar(l),r.position.set(-o.x*l,-o.y*l,-o.z*l);let c=new bt;return c.quaternion.copy(ew(e)),c.add(r),{group:c,source:r,size:a,scale:l}}var Uc=class{constructor(e){this.canvas=e,this.renderer=null;try{this.renderer=new an({canvas:e,alpha:!0,antialias:!0,powerPreference:"low-power"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Vr,this.renderer.toneMappingExposure=1.22}catch(r){this.unavailable=!0,e.classList.remove("ready"),console.warn("3D hangar preview is unavailable; retaining the original hero image.",r)}this.scene=new ir,this.camera=new wt(38,1,.05,3e3),this.camera.position.set(22,10,25),this.camera.lookAt(0,0,0),this.scene.add(new lr(12314111,1648701,2.1));let t=new Ci(16773333,3.2);t.position.set(-8,18,15),this.scene.add(t);let n=new Ci(5094143,1.8);n.position.set(18,4,-12),this.scene.add(n),this.model=null,this.modelName="",this.requestedName="",this.generation=0,this.visible=!1,this.onStatus=()=>{},this.render=this.render.bind(this),requestAnimationFrame(this.render)}async show(e){if(this.unavailable)return;if(this.modelName===e&&this.model){this.visible=!0,this.canvas.classList.add("ready");return}if(this.requestedName===e){this.visible=!0;return}this.requestedName=e;let t=++this.generation;this.onStatus("Loading original aircraft model\u2026"),this.canvas.classList.remove("ready");try{let n=await aa(e);if(t!==this.generation)return;this.clear();let r=new bt;r.add(oa(n,e).group),this.scene.add(r),this.model=r,this.modelName=e,this.visible=!0,this.canvas.classList.add("ready"),this.onStatus("ORIGINAL MODEL LOADED")}catch(n){t===this.generation&&(this.requestedName="",this.onStatus(`MODEL LOAD ERROR \xB7 ${n.message}`))}}hide(){this.requestedName&&(this.generation++,this.requestedName=""),this.visible=!1,this.canvas.classList.remove("ready")}clear(){this.model&&this.scene.remove(this.model),this.model=null,this.modelName="",this.requestedName=""}render(){if(requestAnimationFrame(this.render),!this.renderer||!this.visible||!this.model||this.canvas.hidden||!this.canvas.isConnected)return;let e=Math.max(1,Math.round(this.canvas.clientWidth*Math.min(devicePixelRatio||1,1.5))),t=Math.max(1,Math.round(this.canvas.clientHeight*Math.min(devicePixelRatio||1,1.5)));(this.canvas.width!==e||this.canvas.height!==t)&&this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.model.rotation.y+=.0024,this.model.rotation.x=-.04,this.renderer.render(this.scene,this.camera)}};function V0(i,e=1){let{mode:t,airframeId:n,entry:r,rules:s,level:a,auto:o,open:l,expert:c}=i,h=t===on?fi(i.missionId):null,u=t===ei||!!h?.switzerland,d={mode:t,round:e,airframeId:n,air:Yt[n].visualType,switzerland:u,entry:h||u?0:t===1?(r+e-1)%4:r,rules:s,level:a,auto:o,open:l,expert:c,opponentModelId:n==="f-22"?"su-35":"f-22"};if(t===ei&&(d.fieldId=Object.hasOwn(_i,i.fieldId)?i.fieldId:"payerne"),!h)return d;let f=Xl(h.id,n);if(!f.valid)throw new Error("Incompatible mission loadout");let p=ql(h.id,i.missionDifficulty);return{...d,...p,missionId:h.id,rules:0,level:p.level-1,missionLevel:p.level,loadout:f.selected}}var H0=22;function tw(i,e,t){i.position.copy(t.p),i.quaternion.copy(t.q).multiply(e.quaternion),i.visible=!0}function iw(i,e){i.traverse(t=>{/landing.*off/i.test(t.name)?t.visible=!e:/landing.*on/i.test(t.name)&&(t.visible=e)})}var Nc=class{constructor(e){this.parent=e,this.renderer=null,this.scene=new ir,this.camera=new wt(70,1,.08,5e4),this.scene.add(new lr(12314111,3358794,2.3));let t=new Ci(16773337,3.5);t.position.set(-8e3,12e3,-5e3),this.scene.add(t);let n=new Ci(6146047,1.35);n.position.set(7e3,2e3,7e3),this.scene.add(n),this.airframes=new Map,this.stores=new Map,this.pending=new Set,this.instances=new Map,this.errors=new Map,this.pixelRatio=0,this.visible=!1,this.unavailable=!1}ensureRenderer(){if(this.unavailable)return!1;if(this.renderer)return!0;try{let e=document.createElement("canvas");return e.className="flight-model-layer",this.renderer=new an({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Vr,this.renderer.toneMappingExposure=1.13,this.parent.append(e),e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.unavailable=!0,this.renderer=null,this.airframes.clear(),this.stores.clear(),this.instances.clear(),e.hidden=!0},{once:!0}),!0}catch(e){return this.unavailable=!0,console.warn("Supplied 3D models are unavailable in this browser; using the built-in flight renderer.",e),!1}}ensureAirframe(e){let t=Yt[e];!t||this.airframes.has(e)||this.pending.has(e)||this.errors.has(e)||(this.pending.add(e),aa(t.asset).then(n=>{let r=oa(n,t.asset,H0),s=oa(n,t.asset,H0,!0);this.airframes.set(e,{template:r.group,cockpit:s?.group||null})}).catch(n=>{this.errors.set(e,n),console.error(`Could not load supplied aircraft model ${e}`,n)}).finally(()=>this.pending.delete(e)))}hasAirframe(e){return this.airframes.has(e)}hasCockpit(e){return!!this.airframes.get(e)?.cockpit}hasStore(e){return this.stores.has(e)}ensureStore(e){let t=ad.find(r=>r.id===e);if(!t||this.stores.has(e)||this.pending.has(`store:${e}`)||this.errors.has(`store:${e}`))return;let n=`store:${e}`;this.pending.add(n),aa(t.model).then(r=>{r.scene.updateMatrixWorld(!0);let s=r.scene.getObjectByName(gt.sanitizeNodeName(t.node));if(!s)throw new Error(`Supplied weapon node ${t.node} is missing`);let a=s.clone(!0);s.matrixWorld.decompose(a.position,a.quaternion,a.scale);let o=new bt;o.add(a),o.updateMatrixWorld(!0);let l=new Et().setFromObject(o),c=l.getSize(new I),h=c.x>=c.y&&c.x>=c.z?new I(1,0,0):c.y>=c.z?new I(0,1,0):new I(0,0,1),u=new bt;u.quaternion.setFromUnitVectors(h,new I(0,0,-1)),u.add(o),u.updateMatrixWorld(!0);let d=new Et().setFromObject(u),f=d.getCenter(new I),p=d.getSize(new I),y=3.35/Math.max(p.x,p.y,p.z);u.scale.setScalar(y),u.position.copy(f).multiplyScalar(-y);let g=new bt;g.add(u),this.stores.set(e,g)}).catch(r=>{this.errors.set(n,r),console.error(`Could not load supplied weapon model ${e}`,r)}).finally(()=>this.pending.delete(n))}instance(e,t){let n=this.instances.get(e);if(n?.template===t)return n.object;n&&this.scene.remove(n.object);let r=t.clone(!0);return r.visible=!1,this.scene.add(r),this.instances.set(e,{template:t,object:r}),r}setActor(e,t,n,r=!1){let s=this.airframes.get(t.modelId),a=r?s?.cockpit:s?.template;if(!a)return!1;let o=this.instance(e,a);return tw(o,a,t),r||iw(o,!!t.gear),o.visible=n,!0}renderStores(e,t,n,r){let s=e.cfg.loadout||[];for(let l of s)l.store?.id&&this.ensureStore(l.store.id);let a=[[-2.8,-.16,.35],[2.8,-.16,.35],[-3.45,-.16,1.45],[3.45,-.16,1.45],[-2.35,-.16,2.45],[2.35,-.16,2.45],[-4.1,-.16,.68],[4.1,-.16,.68]],o=e.a;if(n&&!o.dead){let l=0;for(let c of s){if(!c.store?.id)continue;let h=o.stores?.[c.store.id]??c.count;for(let u=0;u<h&&l<a.length;u++,l++){let d=this.stores.get(c.store.id);if(!d)continue;let f=`pylon:${l}`,p=this.instance(f,d),[y,g,m]=a[l],x=new I(y,g,m).applyQuaternion(o.q);p.position.copy(o.p).add(x),p.quaternion.copy(o.q).multiply(d.quaternion),p.visible=!0,r.add(f)}}}for(let l=0;l<e.shots.length;l++){let c=e.shots[l];if(!c.storeId||!(c.rocket||c.bomb||c.groundStrike))continue;this.ensureStore(c.storeId);let h=this.stores.get(c.storeId);if(!h)continue;let u=`shot:${l}`,d=this.instance(u,h);d.position.copy(c.p);let f=c.v.clone().normalize();d.quaternion.setFromUnitVectors(new I(0,0,-1),f).multiply(h.quaternion),d.visible=!0,r.add(u)}}removeUnused(e){for(let[t,n]of this.instances)e.has(t)||(n.object.visible=!1,this.scene.remove(n.object),this.instances.delete(t))}render(e,t,n,r,s){if(!e?.a?.modelId||!n){this.renderer&&(this.renderer.domElement.hidden=!0),this.visible=!1;return}let a=!!n.sharedRenderer;if(!a&&!this.ensureRenderer())return;a?(this.renderer&&(this.renderer.domElement.hidden=!0),this.scene.parent!==n.scene&&n.scene.add(this.scene),this.sharedScene=n.scene):(this.sharedScene&&this.scene.parent===this.sharedScene&&this.sharedScene.remove(this.scene),this.sharedScene=null);let o=a?n.sharedRenderer:this.renderer,l=a?n.camera:this.camera,c=[e.a,...e.bogeys||[e.b]];e.escort&&c.push(e.escort);for(let g of c)this.ensureAirframe(g.modelId);for(let g of this.airframes.keys()){if(this.airframes.size<=4)break;c.some(m=>m.modelId===g)||this.airframes.delete(g)}let h=Math.min(devicePixelRatio||1,1.5),u=o.domElement;u.hidden=!1,!a&&(u.width!==Math.round(r*h)||u.height!==Math.round(s*h))&&(o.setPixelRatio(h),o.setSize(r,s,!1),this.pixelRatio=h),l.aspect=r/Math.max(1,s);let d=n.project(n.cam.clone().add(_t(n.rot)));Number.isFinite(d.f)&&d.f>0&&(l.fov=2*Math.atan(1/(2*d.f*l.aspect))*180/Math.PI),l.position.copy(n.cam),l.quaternion.copy(n.rot),l.updateProjectionMatrix();let f=new Set,p=(g,m)=>Ys(g,m,(x,_)=>n.ground?n.ground(x,_):0),y=t.chase||e.a.dead;for(let g=0;g<c.length;g++){let m=c[g],x=`airframe:${g}`;if(!this.airframes.has(m.modelId))continue;if(m===e.a?y:!m.dead){f.add(x);let S=p(n.cam,m.p);this.setActor(x,m,S)}}if(this.renderStores(e,c,y,f),!y&&!e.a.dead&&this.hasCockpit(e.a.modelId)&&(f.add("cockpit:player"),this.setActor("cockpit:player",e.a,!0,!0)),e.mission?.recovery==="carrier"){let g="uss_enterprise_cvn-65_aircraft_carrier.glb",m="carrier";if(!this.carrierTemplate&&!this.errors.has("carrier"))this.carrierPending||(this.carrierPending=!0,aa(g).then(x=>{this.carrierTemplate=oa(x,g,365).group}).catch(x=>{this.errors.set("carrier",x),console.error("Could not load supplied carrier model",x)}).finally(()=>{this.carrierPending=!1}));else if(this.carrierTemplate){let x=this.instance(m,this.carrierTemplate);x.position.copy(e.recovery),x.position.y+=13,x.quaternion.copy(this.carrierTemplate.quaternion);let _=n.cam.distanceTo(e.recovery)<18e3&&p(n.cam,e.recovery);x.visible=_,f.add(m)}}this.removeUnused(f),o.render(a?n.scene:this.scene,l),this.visible=!0}};var Ee=i=>document.getElementById(i),nw=z0(Ee("hud")),rw=new Ic,Bc=new Lc,sw={air:1,fieldId:"payerne",airframeId:"fa-18f",missionId:"deck-shield",missionDifficulty:1,mode:Wr,entry:0,rules:0,level:1,auto:!1,open:!1,expert:!1,sound:!0,chase:!1,clean:!1,touch:"Auto",look:1,follow:10,mark:!0,lead:!0,invert:!1,returnOrbit:!0,fps:!1,motion:.65,quality:0,canopyRain:!1,profiles:{}},Mo={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1},q0={};try{q0=JSON.parse(localStorage.topGunfight||"{}")}catch{}var me={...sw,...Xm(q0)},So=()=>{let i=se?.cfg.entry===2,e=me.airframeId+"_"+(innerWidth<innerHeight?"v":"h")+(i?"_high":""),t=me.air+e.slice(me.airframeId.length);return me.profiles[e]??(me.profiles[e]={...Mo,...i?{height:42,distance:82,roll:.1,lens:76}:{},...me.profiles[t]})};function Yf(){try{localStorage.topGunfight=JSON.stringify(me)}catch{}}var Ye="menu",vn="",se,_e,Tr,Sr,Oc,zc,jf=!1,Vf=!1,bo=60,Hf=1,Fc=0,Li=[],la=0,ua=1,Gf=[0,0],Wf=0,Xf=0,Wc="";var Jr=!1,ha=!1,da={},To={},Qr={},Kr=null,Vc=!1,li=null,_n=()=>performance.now();function Y0(){document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}var Xc=Object.keys(Yt),br={air:Xc.map(i=>Yt[i].name),mode:["Quick duel","Three rounds","Free flight","Continuous","Missions","Swiss Free Flight"],rules:["Guns + missiles","Guns only"],entry:["Coastal merge","Hotel pass","Above clouds","Pursuit"]},qf=new Uc(Ee("modelPreview")),ca=new Nc(Ee("world"));function aw(){return Hm(fi(me.missionId))}function wo(){Xc.includes(me.airframeId)||(me.airframeId="fa-18f"),Object.hasOwn(_i,me.fieldId)||(me.fieldId="payerne"),me.missionId=fi(me.missionId).id,me.mode===on&&!fi(me.missionId).aircraft.includes(me.airframeId)&&(me.airframeId=fi(me.missionId).aircraft[0]),me.air=Yt[me.airframeId].visualType}function ow(){me.mode===on&&Ye==="menu"?(wo(),qf.show(Yt[me.airframeId].asset)):qf.hide()}function Mi(){wo(),Ee("air").querySelector("span").textContent=Yt[me.airframeId]?.name||br.air[me.air],Ee("mode").querySelector("span").textContent=br.mode[me.mode]||br.mode[3];let i=me.mode===on;Ee("rules").querySelector("small").textContent=i?"THREAT LEVEL":"LOADOUT",Ee("rules").querySelector("span").textContent=i?j0[me.missionDifficulty-1]:br.rules[me.rules],Ee("entry").querySelector("small").textContent="START",me.mode===on?(Ee("entry").querySelector("small").textContent="SORTIE",Ee("entry").querySelector("span").textContent=fi(me.missionId).title):me.mode===ei?(Ee("entry").querySelector("small").textContent="START ABOVE",Ee("entry").querySelector("span").textContent=_i[me.fieldId].name):(Ee("entry").querySelector("small").textContent="START",Ee("entry").querySelector("span").textContent=br.entry[me.entry]),Ee("sound").textContent="Sound "+(me.sound?"on":"off"),Ee("load").textContent=Jr?"Loading\u2026":jf?"READY":"Preparing flight\u2026",Vf=me.touch==="On"||me.touch==="Auto"&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0),Ee("touch").hidden=!Vf||Ye!=="fly"||me.clean,Ee("bar").hidden=(Ye!=="fly"||me.clean)&&Ye!=="replay",Ee("bar").classList.toggle("replaying",Ye==="replay"),Ee("flare").hidden=Ee("missile").hidden=!!(se?.cfg.rules??me.rules),Ee("bomb").hidden=Ye!=="fly"||!se?.cfg.missionId||!se.a.bombs,Ee("gear").hidden=Ye!=="fly"||!se?.cfg.missionId,Ee("gear").classList.toggle("on",!!se?.a.gear),Ee("nextTarget").hidden=Ye!=="fly"||!se?.cfg.missionId||(se?.missionTotal||0)<2,Ee("menu").inert=Ye!=="menu",Ee("menu").hidden=Ye!=="menu"&&!(Ye==="modal"&&Wc==="menu"),Ee("modal").hidden=!["modal","end"].includes(Ye),Ee("world").hidden=Ee("hud").hidden=!Ee("menu").hidden;let e=!!se?.cfg?.switzerland&&Ye!=="menu"&&Ye!=="end";Tr?.canvas&&(Tr.canvas.hidden=e),Sr&&(e?Sr.activate():Sr.deactivate()),ca.renderer?.domElement&&(ca.renderer.domElement.hidden=e||!se),_e&&(Ee("cam").textContent=_e.chase?"PILOT":"CHASE"),ow(),Yf()}var j0=["Rookie","Veteran","Ace"],fa=null;function lw(i){let e=me.mode===on,t=me.mode===ei,n=i==="air"?"airframeId":i==="entry"?e?"missionId":t?"fieldId":"entry":i==="rules"&&e?"missionDifficulty":i,r;n==="airframeId"?r=(e?fi(me.missionId).aircraft:Xc).map(s=>[s,Yt[s].name]):n==="missionId"?r=qs.map(s=>[s.id,s.title,s.switzerland?"Switzerland":"Island and carrier"]):n==="fieldId"?r=Object.entries(_i).map(([s,a])=>[s,a.name+" \xB7 "+a.id]).sort((s,a)=>s[1].localeCompare(a[1])):n==="missionDifficulty"?r=j0.map((s,a)=>[a+1,s]):r=br[n].map((s,a)=>[a,s]),fa={key:i,field:n,rows:r},ji("choose"),li=Ee("card").querySelector('[aria-pressed="true"]'),li?.focus({preventScroll:!0}),li?.scrollIntoView({block:"nearest"})}for(let i of Object.keys(br))Ee(i).setAttribute("aria-haspopup","dialog"),Ee(i).onclick=()=>lw(i);Ee("sound").onclick=()=>{me.sound=!me.sound,Mi()};function pa(){da={},To={},Qr={},Kr=null,Vc=!1;for(let i of["left","right"])Ee(i).querySelector("i").style.transform="";Ee("gun").classList.remove("down")}function Mr(i=!0){if(me.mode===on&&!ha){Ye==="end"&&Yc(),ji("mission");return}if(Y0(),me.sound)try{Bc.start()}catch{}if(!jf){Jr=!0,Mi();return}let e=me.mode===on?fi(me.missionId):null,t=me.mode===ei||!!e?.switzerland;if(t&&!Sr){Jr=!0,Mi(),Oc||(Oc=Promise.resolve().then(()=>k0(Ee("world"),qf,Tr)).then(r=>{Sr=r,Oc=null,Jr=!1,Mr(i)}).catch(r=>{Oc=null,Jr=!1,ha=!1,Ee("load").textContent=r?.message==="WebGL 2 is unavailable"?"Swiss flight needs WebGL 2":"Swiss terrain unavailable",console.error("Could not initialize Swiss terrain",r)}));return}Jr=!1,i&&(Gf=[0,0],ua=1),Li=[],Xf=-1,Fc=0,_e=new Ga,_e.chase=me.chase;let n=V0(me,ua);se=new jl(n,(t?Sr:Tr).ground),ha=!1,se.runway&&(se.waitUntil=_n()+1e4),se.cfg.entry===2&&(_e.chase=!0),se.cfg.entry===1&&!me.auto&&!_e.chase&&(_e.yaw=.41,_e.pitch=.48,_e.heading=Pt(_e.pitch,-_e.yaw,0),_e.override=.35,_e.zy=_e.yaw,_e.zp=_e.pitch,_e.entryLook=!0),Ye="fly",vn="",li=null,pa(),Mi(),zc=_n(),document.activeElement?.blur(),Gn()}Ee("fly").onclick=()=>Mr();function qc(i){if(Ye==="replay"){i==="pause"?(se=Ro,_e=Ao,Gn(),Gc(!1)):i==="cam"&&(_e.swap(),Ee("cam").textContent=_e.chase?"PILOT":"CHASE");return}if(Ye==="fly"){if(i==="pause"){ji("pause");return}if(i==="view"){ji("view");return}(i==="lock"||i==="center"||i==="reset"||i==="eye")&&(_e.entryLook=!1),i==="lock"&&(se.toggle(),_e.track=!0,_e.override=0,se.a.lock||_e.center()),i==="missile"&&se.launch(se.a),i==="bomb"&&se.mission&&se.dropBomb(se.a),i==="gear"&&se.mission&&se.toggleGear(se.a),i==="nextTarget"&&se.mission&&(se.nextTarget(),_e.track=!0,_e.override=0,_e.entryLook=!1),i==="flare"&&se.flare(se.a),i==="eye"&&(se.a.lock?_e.track?_e.center():(_e.track=!0,_e.override=0):(se.toggle(),_e.track=!0)),(i==="center"||i==="reset")&&_e.center(i==="reset"),i==="cam"&&(_e.swap(),me.chase=_e.chase,Mi()),i==="clean"&&(me.clean=!me.clean,Mi())}}for(let i of["lock","cam","eye","pause","missile","flare","bomb","gear","nextTarget"])Ee(i).onclick=()=>qc(i);Ee("fs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():Y0()};Ee("manual").onclick=()=>ji("help");Ee("prefs").onclick=()=>ji("prefs");function kc(i,e,t=!1){return'<button data-do="'+e+'" class="'+(t?"hot":"")+'">'+i+"</button>"}function cw(i,e,t){let n=me[e];return"<label>"+i+(t?'<select data-key="'+e+'">'+t.map((r,s)=>"<option "+(s===n||r===n?"selected":"")+">"+r+"</option>").join("")+"</select>":'<input type="checkbox" data-key="'+e+'" '+(n?"checked":"")+">")+"</label>"}function hw(i,e,t,n,r=1){let s=e in Mo?So()[e]:me[e];return"<label>"+i+" <output>"+s+'</output><input type="range" min="'+t+'" max="'+n+'" step="'+r+'" value="'+s+'" data-key="'+e+'"></label>'}function Hc(){if(Ye==="end"){Yc();return}Ye=Wc||"menu",vn="",li=null,pa(),Mi(),zc=_n(),document.activeElement?.blur()}function Yc(){Ye="menu",vn="",ha=!1,li=null,se=null,_e=null,Li=[],Ao=Ro=null,me.clean=!1,pa(),Mi()}function Gc(i=!0){i&&me.mode===1&&se.outcome!=="Draw"&&Gf[se.outcome==="Victory"?0:1]++,Ye="end",vn="end",pa(),Ee("modal").classList.remove("view");let e=me.mode===1;Ee("card").innerHTML="<h1>"+se.outcome+"</h1><p>"+(se.cause||"Time limit")+" \xB7 "+Math.floor(se.time)+" seconds \xB7 "+se.hits+" hits"+(e?"<br>Round "+ua+" of 3 &nbsp; "+Gf.join(" \u2013 "):"")+"</p>"+kc(e&&ua<3?"Next round":"Fly again","again",1)+(Li.length?kc("Replay last "+Math.min(20,Math.ceil(se.time))+" seconds","replay"):"")+kc("Flight setup","home"),Mi(),li=null}function ji(i){Ye!=="modal"&&(Wc=Ye),Ye="modal",vn=i,pa(),li=null;let e=cw,t=hw,n=kc,r="";if(i==="choose"){let{key:s,rows:a,field:o}=fa;r="<h1>Choose "+Ee(s).querySelector("small").textContent.toLowerCase()+"</h1>",a.forEach(([l,c,h],u)=>{h&&a[u-1]?.[2]!==h&&(r+="<h2>"+h+"</h2>"),r+='<button data-choice="'+u+'" aria-pressed="'+(me[o]===l)+'">'+c+"</button>"}),r+=n("Cancel","back")}if(i==="pause"&&(r="<h1>Paused</h1><p>"+Yt[se.a.modelId].name+" \xB7 "+br.mode[me.mode]+"</p>"+n("Resume","resume",1)+n("Adjust view","view")+n("Controls","help")+n("Settings","prefs")+n("Restart flight","restart")+(se.continuous?n("End flight","endflight"):"")+n("Flight setup","home")),i==="help"&&(r="<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>"+[["Pitch / roll","Left stick","W S / A D"],["Throttle + / \u2013","RT / LT","R / F"],["Rudder","D-pad L / R","Q / E"],["Cannon","A","Space"],["Air-to-air missile","B","M"],["Ground store","D-pad up","G"],["Landing gear","D-pad down","L"],["Next bogey","L3","N"],["Flares","LB","X"],["Lock target","X","T"],["Follow / hold view","RB","H"],["Camera","Y","C"],["Look","Right stick","Drag"],["Zoom","Hold R3 + \u2191 \u2193","Wheel"],["Recenter","Tap R3","V"],["Reset zoom","Double R3","Z"],["View setup","View","Tab"],["Pause","Menu","P / Esc"]].map(s=>"<tr>"+s.map(a=>"<td>"+a+"</td>").join("")+"</tr>").join("")+"</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>"+n("Done","back",1)),i==="prefs"&&(r="<h1>Settings</h1>"+e("Sound","sound")+e("Touch controls","touch",["Auto","On","Off"])+e("Opponent","level",["Rookie","Veteran","Ace"])+e("Start locked","auto")+e("Missiles before merge","open")+e("Expert flight","expert")+e("Invert pitch","invert")+e("Target marker","mark")+e("Cannon lead cue","lead")+e("Show FPS","fps")+e("Rendering","quality",["Adaptive","Performance","High detail"])+e("Canopy rain (visual)","canopyRain")+t("Look sensitivity","look",.4,2.4,.1)+t("Tracking speed","follow",4,18)+t("Head motion","motion",0,1,.05)+n("Done","back",1)),i==="mission"){let s=fi(me.missionId),a=aw(),o=Xl(s.id,me.airframeId),l=ql(s.id,me.missionDifficulty),c=qs.filter(d=>!d.switzerland),h=qs.filter(d=>d.switzerland),u=s.switzerland?s.airfield.name+" \xB7 RWY "+s.runway:null;r="<h1>"+s.title+"</h1><p>"+s.brief+'</p><label>Mission <select data-mission="mission"><optgroup label="Top Gunfight sorties">'+c.map(d=>'<option value="'+d.id+'" '+(d.id===s.id?"selected":"")+">"+d.title+"</option>").join("")+'</optgroup><optgroup label="Switzerland operations">'+h.map(d=>'<option value="'+d.id+'" '+(d.id===s.id?"selected":"")+">"+d.title+"</option>").join("")+'</optgroup></select></label><label>Aircraft <select data-mission="aircraft">'+a.map(d=>'<option value="'+Xc.find(f=>Yt[f]===d)+'" '+(d===Yt[me.airframeId]?"selected":"")+">"+d.name+"</option>").join("")+'</select></label><label>Threat level <select data-mission="difficulty">'+["Rookie","Veteran","Ace"].map((d,f)=>"<option "+(me.missionDifficulty===f+1?"selected":"")+">"+d+"</option>").join("")+"</select></label><p><strong>"+l.bogeys+" bogeys</strong> \xB7 launch: "+(u||s.launch)+" \xB7 recovery: "+(u||s.recovery)+"</p><p><strong>Automatic loadout</strong><br>"+o.selected.map(d=>(d.store?.name||d.role)+" \xD7 "+(d.count||d.rounds||1)).join("<br>")+"</p>"+n("Launch sortie","launchMission",1)+n("Back to hangar","back")}i==="view"&&(r="<h1>"+(_e.chase?"Chase view":"Pilot view")+"</h1>"+n(_e.chase?"Switch to cockpit":"Switch to chase","swap")+(_e.chase?t("Distance","distance",18,90)+t("Height","height",0,50)+t("Offset","offset",-9,9)+t("Field of view","lens",40,100)+t("Roll follow","roll",0,1,.05)+e("Return orbit","returnOrbit"):t("Field of view","fov",55,115)+t("Seat height","y",-10,11)+t("Fore / aft","z",-13,13)+t("Lean","x",-11,11)+t("Pitch","pitch",-24,24)+t("Yaw","yaw",-45,45)+t("Head tilt","tilt",-25,25))+n("Save preset","save")+n("Recall preset","recall")+n("Reset view","reset")+n("Resume","resume",1)),Ee("card").innerHTML=r,Ee("card").scrollTop=0,Mi(),Ee("modal").classList.toggle("view",i==="view"),se&&i==="view"&&Gn()}Ee("card").oninput=i=>{let e=i.target,t=e.dataset.key;if(e.dataset.mission){let r=e.dataset.mission;r==="mission"?(me.missionId=e.value,wo()):r==="aircraft"?(me.airframeId=e.value,wo()):r==="difficulty"&&(me.missionDifficulty=e.selectedIndex+1),ji("mission"),li=Ee("card").querySelector("[data-mission="+r+"]"),li?.focus();return}if(!t)return;let n=e.type==="checkbox"?e.checked:e.type==="select-one"?t==="touch"?e.value:e.selectedIndex:+e.value;if(t in Mo?So()[t]=n:me[t]=n,e.type==="range"&&(e.previousElementSibling.textContent=n),t==="sound"&&me.sound)try{Bc.start()}catch{}se&&(se.mission||(se.cfg.level=me.level),se.cfg.expert=me.expert,Gn()),Yf()};function Eo(){if(vn==="choose"){let i=fa.key;fa=null,Hc(),li=Ee(i),li.focus();return}Ye==="end"?Yc():Wc==="fly"&&vn!=="pause"?ji("pause"):Hc()}Ee("card").onclick=i=>{if(vn==="choose"&&i.target.hasAttribute("data-choice")){me[fa.field]=fa.rows[Number(i.target.dataset.choice)][0],wo(),Eo();return}let e=i.target.dataset.do;if(e)if(e==="back")Eo();else if(e==="launchMission")ha=!0,Ye="menu",Mr();else if(e==="resume")Hc();else if(e==="home")Yc();else if(e==="restart")ha=me.mode===on,Mr();else if(e==="endflight")se.outcome="Flight complete",se.cause=me.mode===mn?"Free flight":me.mode===ei?"Switzerland free flight":se.wins+" kills \xB7 "+se.losses+" losses",Ro=se,Ao=_e,Gc(!1);else if(e==="again")me.mode===1&&ua<3?(ua++,Mr(!1)):Mr();else if(e==="swap")_e.swap(),me.chase=_e.chase,ji("view");else if(["reset","save","recall"].includes(e)){let t="saved"+me.airframeId+_e.chase+(innerWidth<innerHeight?"v":"h");e==="save"?(me[t]={...So()},i.target.textContent="Preset saved",Yf()):(Object.assign(So(),e==="reset"?Mo:me[t]||me["saved"+me.air+_e.chase+(innerWidth<innerHeight?"v":"h")]||Mo),_e.center(!0),ji("view"))}else e==="replay"?(Ye="replay",Wf=0,la=0,Mi(),Ee("bar").hidden=!1,Ee("bar").classList.add("replaying")):ji(e)};function Z0(i){let e=Array.from(document.querySelectorAll((Ye==="menu"?"#hangar":"#card")+" :is(button,input,select)")).filter(n=>!n.disabled);if(i==="back"){Ye!=="menu"&&Eo();return}if(i==="continue"){if(vn==="choose"){Eo();return}Ye==="menu"?Mr():Ye==="modal"&&Hc();return}let t=e.indexOf(li);if(t===-1&&(t=Ye==="menu"?e.indexOf(Ee("fly")):0),i==="enter"){e[t]?.click();return}if(["plus","minus"].includes(i)&&["range","select-one"].includes(e[t]?.type)){let n=e[t];n.type==="range"?i==="plus"?n.stepUp():n.stepDown():n.selectedIndex=Ze(n.selectedIndex+(i==="plus"?1:-1),0,n.length-1),n.dispatchEvent(new Event("input",{bubbles:!0}));return}["prev","next","minus","plus"].includes(i)&&(li=e[(t+(["next","plus"].includes(i)?1:-1)+e.length)%e.length],li.focus())}var G0={KeyC:"cam",KeyT:"lock",KeyH:"eye",KeyM:"missile",KeyG:"bomb",KeyL:"gear",KeyN:"nextTarget",KeyX:"flare",KeyV:"center",KeyZ:"reset",KeyP:"pause",Escape:"pause",Tab:"view",KeyU:"clean"};addEventListener("keydown",i=>{if(Ye==="menu"||Ye==="modal"||Ye==="end"){if(vn==="choose"&&["ArrowUp","ArrowDown"].includes(i.code)){i.preventDefault(),li=document.activeElement,Z0(i.code==="ArrowUp"?"prev":"next");return}i.code==="Escape"&&Ye!=="menu"&&Eo();return}i.preventDefault(),da[i.code]=!0,!i.repeat&&G0[i.code]&&qc(G0[i.code])});addEventListener("keyup",i=>da[i.code]=!1);function jc(i,e,t,n){let r=null;i.onpointerdown=s=>{r===null&&(r=s.pointerId,i.setPointerCapture(r),e(s))},i.onpointermove=s=>{s.pointerId===r&&t(s)},i.onlostpointercapture=i.onpointercancel=i.onpointerup=s=>{r===s.pointerId&&(r=null,n(s))}}for(let i of["left","right"]){let a=function(o){let l=2*(o.clientX-r.left)/r.width-1,c=2*(o.clientY-r.top)/r.height-1,h=Math.max(1,Math.hypot(l,c));l/=h,c/=h,!n&&(Math.abs(l)+Math.abs(c)>.14||_n()-t>250)&&(n=_n()-t>250?"zoom":"look"),i==="left"?To={x:l,y:c}:Qr=n==="zoom"?{z:-c}:n?{x:l,y:c}:{},e.querySelector("i").style.transform="translate("+l*87+"%,"+c*87+"%)"},e=Ee(i),t,n,r,s=-1e4;jc(e,o=>{r=e.getBoundingClientRect(),t=_n(),n=null,a(o)},a,()=>{e.querySelector("i").style.transform="",i==="left"?To={}:(!n&&_n()-t<250&&(qc(_n()-s<380?"reset":"center"),s=_n()),Qr={},e.querySelector("span").textContent="LOOK")}),i==="right"&&setInterval(()=>{Qr.z!=null&&(e.querySelector("span").textContent="ZOOM")},100)}jc(Ee("gun"),()=>{Vc=!0,Ee("gun").classList.add("down")},()=>{},()=>{Vc=!1,Ee("gun").classList.remove("down")});function W0(i){let e=Ee("power").getBoundingClientRect();se.a.power=it(1-(i.clientY-e.top)/e.height)*1.15}jc(Ee("power"),W0,W0,()=>{});jc(Ee("world"),i=>Kr=[i.clientX,i.clientY],i=>{if(!Kr||!_e||Ye!=="fly")return;_e.entryLook=!1;let e=(i.clientX-Kr[0])*.004*me.look/_e.zoom,t=(i.clientY-Kr[1])*.004*me.look/_e.zoom;_e.chase?(_e.orbitX+=e,_e.orbitY=Ze(_e.orbitY+t,-1.4,1.4)):(_e.override||(_e.zy=_e.yaw,_e.zp=_e.pitch),_e.zy+=e,_e.zp=Ze(_e.zp-t,-1.55,1.55)),_e.override=1,Kr=[i.clientX,i.clientY]},()=>Kr=null);addEventListener("wheel",i=>{_e&&Ye==="fly"&&(_e.desired=Ze(_e.desired*Math.exp(-i.deltaY*.0019),1,4))},{passive:!0});function $0(){pa(),Ye==="fly"&&ji("pause")}addEventListener("blur",$0);document.addEventListener("visibilitychange",()=>{document.hidden&&$0()});addEventListener("resize",()=>{Mi(),se&&Gn()});function Gn(){if(!Tr||!se)return;let i=se.cfg?.switzerland?Sr:Tr;if(!i)return;let e=me.quality===1?.59:me.quality===2?1.27:Hf;!i.gpu&&!me.quality&&(e=Math.min(e,Math.sqrt(525e3/(innerWidth*innerHeight))));let t=[se.a,...se.bogeys||[se.b],...se.escort?[se.escort]:[]],n=new Set(t.filter(a=>ca.hasAirframe(a.modelId)).map(a=>a.modelId)),r=new Set((se.cfg.loadout||[]).filter(a=>a.store&&ca.hasStore(a.store.id)).map(a=>a.store.id)),s=i.render(se,_e,{...me,...So(),originalAirframes:n,originalStores:r,originalCockpit:ca.hasCockpit(se.a.modelId)},innerWidth,innerHeight,e);ca.render(se,_e,s,innerWidth,innerHeight),nw(se,_e,me,s,Math.round(bo),Ye==="replay"?Math.max(1,Math.round(Li.at(-1)[0].time-se.time))+" S":null,Vf),Ee("lock").classList.toggle("on",se.a.lock),Ee("lock").textContent=se.a.lock?"UNLOCK":"LOCK",Ee("eye").classList.toggle("on",se.a.lock&&_e.track),Ee("missile").classList.toggle("ready",se.a.ready>=1),Ee("power").querySelector("i").style.height=100*se.a.power/1.15+"%",Ee("bomb").hidden=Ye!=="fly"||!se.cfg.missionId||!se.a.bombs||se.phase==="recovery",Ee("bomb").textContent=se.a.groundWeaponRole==="stand-off"?"AGM":"BOMB",Ee("gear").hidden=Ye!=="fly"||!se.cfg.missionId,Ee("gear").classList.toggle("on",!!se.a.gear),Ee("gear").textContent=se.a.gear?"GEAR DOWN":"GEAR",Ee("nextTarget").hidden=Ye!=="fly"||!se.cfg.missionId||se.missionRemaining<2}function X0(i){return{...i,stores:{...i.stores},p:i.p.clone(),q:i.q.clone(),v:i.v.clone()}}function uw(){if(se.time-Xf<1/24-1e-6)return;Xf=se.time;let i=[se.a,...se.bogeys||[se.b]],e=i.map(X0),t=new Map(i.map((l,c)=>[l,e[c]])),n=t.get(se.a),r=t.get(se.b),s=(se.bogeys||[se.b]).map(l=>t.get(l)),a=se.shots.filter(l=>l.rocket||l.tracer||l.bomb||l.groundStrike).map(l=>({rocket:l.rocket,tracer:l.tracer,bomb:l.bomb,groundStrike:l.groundStrike,storeId:l.storeId,p:l.p.clone(),v:l.v.clone(),a:t.get(l.a)||r,decoy:!!l.decoy})),o=se.effects.map(({kind:l,life:c,max:h,size:u,p:d})=>({kind:l,life:c,max:h,size:u,p:d.clone()}));for(Li.push([{...se,a:n,b:r,bogeys:s,shots:a,effects:o,escort:se.escort?X0(se.escort):null,objective:se.objective?{...se.objective,p:se.objective.p.clone()}:null},{..._e,heading:_e.heading.clone()}]);Li.length>480||Li[0][0].time<se.time-20;)Li.shift()}var Ao,Ro,dw=0,Yi=i=>da[i]?1:0;function K0(i){requestAnimationFrame(K0);let e=(i-zc)*.001||.016,t=Ze(e,0,.17);zc=i;let n;try{n=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}let r=Ye==="fly"||Ye==="replay",s=rw.poll(n,i,!r);Ye==="menu"&&(Ee("padState").textContent=n?"CONTROLLER CONNECTED":"SOLO");for(let a of s.events)r?qc(a):Z0(a);if(Ye==="fly"){if(se.runway&&!se.runwayReady&&i<se.waitUntil){se.tip("LOADING   /   "+se.runway.id,.25),Gn(),(se.runwayReady||_n()>=se.waitUntil)&&se.tip("LAUNCH   /   "+se.mission.title.toUpperCase(),2.4);return}let a={roll:Ze((To.x||0)+(s.roll||0)+Yi("KeyD")-Yi("KeyA")+Yi("ArrowRight")-Yi("ArrowLeft")),pitch:Ze((To.y||0)+(s.pitch||0)+Yi("KeyS")-Yi("KeyW")+Yi("ArrowDown")-Yi("ArrowUp"))*(me.invert?-1:1),yaw:Ze((s.yaw||0)+Yi("KeyE")-Yi("KeyQ")),throttle:(s.throttle||0)+Yi("KeyR")-Yi("KeyF"),fire:Vc||r&&s.fire||da.Space,lookX:(s.lookX||0)+(Qr.x||0),lookY:(s.lookY||0)+(Qr.y||0),zoom:(s.zoom||0)+(Qr.z||0)};da.ShiftLeft&&(se.a.power=1.15);let o=se.life;for(Fc+=t;Fc>=1/120;)se.step(1/120,a),Fc-=1/120;if(se.life!==o&&(_e.center(!0),_e.yaw=_e.pitch=0,_e.track=!0,_e.entryLook=!1,_e.wasLocked=!1),_e.entryLook){if(se.a.lock||_e.chase||a.lookX||a.lookY||a.zoom||a.roll||a.pitch||a.fire)_e.entryLook=!1,!se.a.lock&&!a.lookX&&!a.lookY&&_e.center();else if(se.time>.37){let l=it(1-(se.time-.37)/1.16);l=l*l*(3-2*l),_e.zy=.41*l,_e.zp=.48*l,l||(_e.entryLook=!1)}}_e.step(se,a,me,t);for(let[l,c]of se.events)me.sound&&Bc.event(l,c);if(se.events.length=0,uw(),Gn(),bo=bo*.94+.06/Math.max(.004,e),++dw%16===0){let c=!!(se.cfg?.switzerland?Sr:Tr)?.gpu;Hf=Ze(Hf+(bo<44?-.085:bo>56?.04:0),c?.68:.49,Math.min(c?2:1.36,devicePixelRatio))}se.outcome&&(Ro=se,Ao=_e,Gc())}else if(Ye==="replay"){for(Wf+=t;la<Li.length&&Li[la][0].time-Li[0][0].time<Wf-.03;)la++;if(la>=Li.length)se=Ro,_e=Ao,Gn(),Gc(!1);else{let a=Li[la];se=a[0];let o=_e.chase;_e=Object.assign(new Ga,a[1]),_e.chase=o,Gn()}}Bc.run(se,_e?.chase,Ye==="fly"&&me.sound)}Mi();requestAnimationFrame(K0);eg(Ee("world")).then(i=>{Tr=i,jf=!0,Mi(),Jr&&Mr()}).catch(i=>{throw Ee("load").textContent="Flight unavailable \xB7 reload",i});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
