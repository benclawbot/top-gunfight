(()=>{var vy=0,cp=1,by=2;var wm=1,My=2,Cn=3,pn=0,oi=1,ki=2,Qn=0,er=1,hp=2,up=3,dp=4,ed=5,Fr=100,Sy=101,Ty=102,wy=103,Ey=104,td=200,id=201,Ay=202,Ry=203,Gh=204,Wh=205,Cy=206,Py=207,Iy=208,Ly=209,Dy=210,Uy=211,Ny=212,Fy=213,Oy=214,Xh=0,qh=1,Yh=2,ws=3,jh=4,Zh=5,vl=6,$h=7,Em=0,ky=1,By=2,tr=0,zy=1,Vy=2,Hy=3,Hr=4,Gy=5,Wy=6,Xy=7,fp="attached",qy="detached",Am=300,Es=301,As=302,Kh=303,Jh=304,Yl=306,In=1e3,an=1001,kr=1002,ii=1003,nd=1004;var vs=1005;var Vt=1006,Ra=1007;var fn=1008,Rm=1008,Ri=1009,Cm=1010,Pm=1011,La=1012,rd=1013,Br=1014,Bi=1015,Xa=1016,sd=1017,ad=1018,Rs=1020,Im=35902,Lm=1021,Dm=1022,zi=1023,Um=1024,Nm=1025,Ms=1026,Cs=1027,Hs=1028,od=1029,Gs=1030,ld=1031;var jl=1033,pl=33776,ml=33777,gl=33778,yl=33779,Qh=35840,eu=35841,tu=35842,iu=35843,nu=36196,ru=37492,su=37496,au=37808,ou=37809,lu=37810,cu=37811,hu=37812,uu=37813,du=37814,fu=37815,pu=37816,mu=37817,gu=37818,yu=37819,xu=37820,_u=37821,xl=36492,vu=36494,bu=36495,Fm=36283,Mu=36284,Su=36285,Tu=36286;var Ps=2300,Is=2301,hh=2302,pp=2400,mp=2401,gp=2402,Yy=2500;var Om=0,Zl=1,qa=2,jy=3200,Zy=3201;var km=0,$y=1,dn="",pt="srgb",Gt="srgb-linear",cd="display-p3",$l="display-p3-linear",bl="linear",Mt="srgb",Ml="rec709",Sl="p3";var ss=7680;var yp=519,Ky=512,Jy=513,Qy=514,Bm=515,ex=516,tx=517,ix=518,nx=519,wu=35044;var Tl="300 es",Pn=2e3,wl=2001,xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xp=1234567,Ca=Math.PI/180,Ls=180/Math.PI;function on(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function ti(i,e,t){return Math.max(e,Math.min(t,i))}function hd(i,e){return(i%e+e)%e}function rx(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sx(i,e,t){return i!==e?(t-i)/(e-i):0}function Pa(i,e,t){return(1-t)*i+t*e}function ax(i,e,t,n){return Pa(i,e,1-Math.exp(-t*n))}function ox(i,e=1){return e-Math.abs(hd(i,e*2)-e)}function lx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ux(i,e){return i+Math.random()*(e-i)}function dx(i){return i*(.5-Math.random())}function fx(i){i!==void 0&&(xp=i);let e=xp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function px(i){return i*Ca}function mx(i){return i*Ls}function gx(i){return(i&i-1)===0&&i!==0}function yx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _x(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),m=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xe={DEG2RAD:Ca,RAD2DEG:Ls,generateUUID:on,clamp:ti,euclideanModulo:hd,mapLinear:rx,inverseLerp:sx,lerp:Pa,damp:ax,pingpong:ox,smoothstep:lx,smootherstep:cx,randInt:hx,randFloat:ux,randFloatSpread:dx,seededRandom:fx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:yx,floorPowerOfTwo:xx,setQuaternionFromProperEuler:_x,normalize:ft,denormalize:rn},He=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ti(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],y=r[0],p=r[3],g=r[6],x=r[1],_=r[4],M=r[7],b=r[2],S=r[5],E=r[8];return s[0]=a*y+o*x+l*b,s[3]=a*p+o*_+l*S,s[6]=a*g+o*M+l*E,s[1]=c*y+h*x+u*b,s[4]=c*p+h*_+u*S,s[7]=c*g+h*M+u*E,s[2]=d*y+f*x+m*b,s[5]=d*p+f*_+m*S,s[8]=d*g+f*M+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,m=t*u+n*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=u*y,e[1]=(r*c-h*n)*y,e[2]=(o*n-r*a)*y,e[3]=d*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uh.makeScale(e,t)),this}rotate(e){return this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uh=new Ke;function zm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vx(){let i=Da("canvas");return i.style.display="block",i}var _p={};function _l(i){i in _p||(_p[i]=!0,console.warn(i))}function bx(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Mx(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sx(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var vp=new Ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bp=new Ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xa={[Gt]:{transfer:bl,primaries:Ml,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[pt]:{transfer:Mt,primaries:Ml,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[$l]:{transfer:bl,primaries:Sl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(bp),fromReference:i=>i.applyMatrix3(vp)},[cd]:{transfer:Mt,primaries:Sl,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(bp),fromReference:i=>i.applyMatrix3(vp).convertLinearToSRGB()}},Tx=new Set([Gt,$l]),lt={enabled:!0,_workingColorSpace:Gt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Tx.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=xa[e].toReference,r=xa[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return xa[i].primaries},getTransfer:function(i){return i===dn?bl:xa[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(xa[e].luminanceCoefficients)}};function Ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dh(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,Eu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{as===void 0&&(as=Da("canvas")),as.width=e.width,as.height=e.height;let n=as.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=as}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ss(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ss(t[n]/255)*255):t[n]=Ss(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wx=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(fh(r[a].image)):s.push(fh(r[a]))}else s=fh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function fh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ex=0,Ut=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,r=an,s=Vt,a=fn,o=zi,l=Ri,c=i.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=on(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Am)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Am;Ut.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(f+1)/2,b=(g+1)/2,S=(h+d)/4,E=(u+y)/4,R=(m+p)/4;return _>M&&_>b?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=S/n,s=E/n):M>b?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=S/r,s=R/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=E/s,r=R/s),this.set(n,r,s,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Au=class extends xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ut(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends Au{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},El=class extends Ut{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends Ut{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],f=s[a+1],m=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(u!==y||l!==d||c!==f||h!==m){let p=1-o,g=l*d+c*f+h*m+u*y,x=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,g*x);p=Math.sin(p*S)/b,o=Math.sin(o*S)/b}let M=o*x;if(l=l*p+d*M,c=c*p+f*M,h=h*p+m*M,u=u*p+y*M,p===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ti(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ph.copy(this).projectOnVector(e),this.sub(ph)}reflect(e){return this.sub(ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ti(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ph=new D,Mp=new yt,At=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qi):Qi.fromBufferAttribute(s,a),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Ho.subVectors(this.max,_a),os.subVectors(e.a,_a),ls.subVectors(e.b,_a),cs.subVectors(e.c,_a),qn.subVectors(ls,os),Yn.subVectors(cs,ls),Cr.subVectors(os,cs);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-Cr.z,Cr.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,Cr.z,0,-Cr.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-Cr.y,Cr.x,0];return!mh(t,os,ls,cs,Ho)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,os,ls,cs,Ho))?!1:(Go.crossVectors(qn,Yn),t=[Go.x,Go.y,Go.z],mh(t,os,ls,cs,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Sn=[new D,new D,new D,new D,new D,new D,new D,new D],Qi=new D,Vo=new At,os=new D,ls=new D,cs=new D,qn=new D,Yn=new D,Cr=new D,_a=new D,Ho=new D,Go=new D,Pr=new D;function mh(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Pr.fromArray(i,s);let o=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),h=n.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ax=new At,va=new D,gh=new D,Zt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ax.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(va,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(gh)),this.expandByPoint(va.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Tn=new D,yh=new D,Wo=new D,jn=new D,xh=new D,Xo=new D,_h=new D,Hi=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Tn.copy(this.origin).addScaledVector(this.direction,t),Tn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yh.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(yh);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=jn.dot(this.direction),l=-jn.dot(Wo),c=jn.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yh).addScaledVector(Wo,d),f}intersectSphere(e,t){Tn.subVectors(e.center,this.origin);let n=Tn.dot(this.direction),r=Tn.dot(Tn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Tn)!==null}intersectTriangle(e,t,n,r,s){xh.subVectors(t,e),Xo.subVectors(n,e),_h.crossVectors(xh,Xo);let a=this.direction.dot(_h),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,e);let l=o*this.direction.dot(Xo.crossVectors(jn,Xo));if(l<0)return null;let c=o*this.direction.dot(xh.cross(jn));if(c<0||l+c>a)return null;let h=-o*jn.dot(_h);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,f,m,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,f,m,y,p)}set(e,t,n,r,s,a,o,l,c,h,u,d,f,m,y,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=y,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rx,e,Cx)}lookAt(e,t,n){let r=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Zn.crossVectors(n,Ei),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Zn.crossVectors(n,Ei)),Zn.normalize(),qo.crossVectors(Ei,Zn),r[0]=Zn.x,r[4]=qo.x,r[8]=Ei.x,r[1]=Zn.y,r[5]=qo.y,r[9]=Ei.y,r[2]=Zn.z,r[6]=qo.z,r[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],y=n[6],p=n[10],g=n[14],x=n[3],_=n[7],M=n[11],b=n[15],S=r[0],E=r[4],R=r[8],L=r[12],v=r[1],w=r[5],O=r[9],P=r[13],U=r[2],F=r[6],N=r[10],q=r[14],z=r[3],Z=r[7],j=r[11],he=r[15];return s[0]=a*S+o*v+l*U+c*z,s[4]=a*E+o*w+l*F+c*Z,s[8]=a*R+o*O+l*N+c*j,s[12]=a*L+o*P+l*q+c*he,s[1]=h*S+u*v+d*U+f*z,s[5]=h*E+u*w+d*F+f*Z,s[9]=h*R+u*O+d*N+f*j,s[13]=h*L+u*P+d*q+f*he,s[2]=m*S+y*v+p*U+g*z,s[6]=m*E+y*w+p*F+g*Z,s[10]=m*R+y*O+p*N+g*j,s[14]=m*L+y*P+p*q+g*he,s[3]=x*S+_*v+M*U+b*z,s[7]=x*E+_*w+M*F+b*Z,s[11]=x*R+_*O+M*N+b*j,s[15]=x*L+_*P+M*q+b*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],p=e[11],g=e[15];return m*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*f-n*l*f)+y*(+t*l*f-t*c*d+s*a*d-r*a*f+r*c*h-s*l*h)+p*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+g*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],p=e[14],g=e[15],x=u*p*c-y*d*c+y*l*f-o*p*f-u*l*g+o*d*g,_=m*d*c-h*p*c-m*l*f+a*p*f+h*l*g-a*d*g,M=h*y*c-m*u*c+m*o*f-a*y*f-h*o*g+a*u*g,b=m*u*l-h*y*l-m*o*d+a*y*d+h*o*p-a*u*p,S=t*x+n*_+r*M+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=x*E,e[1]=(y*d*s-u*p*s-y*r*f+n*p*f+u*r*g-n*d*g)*E,e[2]=(o*p*s-y*l*s+y*r*c-n*p*c-o*r*g+n*l*g)*E,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*f-n*l*f)*E,e[4]=_*E,e[5]=(h*p*s-m*d*s+m*r*f-t*p*f-h*r*g+t*d*g)*E,e[6]=(m*l*s-a*p*s-m*r*c+t*p*c+a*r*g-t*l*g)*E,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*f+t*l*f)*E,e[8]=M*E,e[9]=(m*u*s-h*y*s-m*n*f+t*y*f+h*n*g-t*u*g)*E,e[10]=(a*y*s-m*o*s+m*n*c-t*y*c-a*n*g+t*o*g)*E,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*E,e[12]=b*E,e[13]=(h*y*r-m*u*r+m*n*d-t*y*d-h*n*p+t*u*p)*E,e[14]=(m*o*r-a*y*r-m*n*l+t*y*l+a*n*p-t*o*p)*E,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,m=s*u,y=a*h,p=a*u,g=o*u,x=l*c,_=l*h,M=l*u,b=n.x,S=n.y,E=n.z;return r[0]=(1-(y+g))*b,r[1]=(f+M)*b,r[2]=(m-_)*b,r[3]=0,r[4]=(f-M)*S,r[5]=(1-(d+g))*S,r[6]=(p+x)*S,r[7]=0,r[8]=(m+_)*E,r[9]=(p-x)*E,r[10]=(1-(d+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=hs.set(r[0],r[1],r[2]).length(),a=hs.set(r[4],r[5],r[6]).length(),o=hs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],en.copy(this);let c=1/s,h=1/a,u=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Pn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,m;if(o===Pn)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===wl)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Pn){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,f=(n+r)*h,m,y;if(o===Pn)m=(a+s)*u,y=-2*u;else if(o===wl)m=s*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new D,en=new De,Rx=new D(0,0,0),Cx=new D(1,1,1),Zn=new D,qo=new D,Ei=new D,Sp=new De,Tp=new yt,_i=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ti(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ti(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ti(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ti(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ti(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ti(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Px=0,wp=new D,us=new yt,wn=new De,Yo=new D,ba=new D,Ix=new D,Lx=new yt,Ep=new D(1,0,0),Ap=new D(0,1,0),Rp=new D(0,0,1),Cp={type:"added"},Dx={type:"removed"},ds={type:"childadded",child:null},vh={type:"childremoved",child:null},Rt=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=on(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new _i,n=new yt,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Ke}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Ep,e)}rotateY(e){return this.rotateOnAxis(Ap,e)}rotateZ(e){return this.rotateOnAxis(Rp,e)}translateOnAxis(e,t){return wp.copy(e).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ep,e)}translateY(e){return this.translateOnAxis(Ap,e)}translateZ(e){return this.translateOnAxis(Rp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yo.copy(e):Yo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(ba,Yo,this.up):wn.lookAt(Yo,ba,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),us.setFromRotationMatrix(wn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cp),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dx),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cp),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,Ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,Lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new D,En=new D,bh=new D,An=new D,fs=new D,ps=new D,Pp=new D,Mh=new D,Sh=new D,Th=new D,wh=new Qe,Eh=new Qe,Ah=new Qe,sn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tn.subVectors(e,t),r.cross(tn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){tn.subVectors(r,t),En.subVectors(n,t),bh.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(En),l=tn.dot(bh),c=En.dot(En),h=En.dot(bh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return wh.setScalar(0),Eh.setScalar(0),Ah.setScalar(0),wh.fromBufferAttribute(e,t),Eh.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wh,s.x),a.addScaledVector(Eh,s.y),a.addScaledVector(Ah,s.z),a}static isFrontFacing(e,t,n,r){return tn.subVectors(n,t),En.subVectors(e,t),tn.cross(En).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),tn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;fs.subVectors(r,n),ps.subVectors(s,n),Mh.subVectors(e,n);let l=fs.dot(Mh),c=ps.dot(Mh);if(l<=0&&c<=0)return t.copy(n);Sh.subVectors(e,r);let h=fs.dot(Sh),u=ps.dot(Sh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(fs,a);Th.subVectors(e,s);let f=fs.dot(Th),m=ps.dot(Th);if(m>=0&&f<=m)return t.copy(s);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(ps,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Pp.subVectors(s,r),o=(u-h)/(u-h+(f-m)),t.copy(r).addScaledVector(Pp,o);let g=1/(p+y+d);return a=y*g,o=d*g,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=hd(e,1),t=ti(t,0,1),n=ti(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Rh(a,s,e+1/3),this.g=Rh(a,s,e),this.b=Rh(a,s,e-1/3)}return lt.toWorkingColorSpace(this,r),this}setStyle(e,t=pt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=Vm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}copyLinearToSRGB(e){return this.r=dh(e.r),this.g=dh(e.g),this.b=dh(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return lt.fromWorkingColorSpace(ai.copy(this),e),Math.round(ti(ai.r*255,0,255))*65536+Math.round(ti(ai.g*255,0,255))*256+Math.round(ti(ai.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(ai.copy(this),t);let n=ai.r,r=ai.g,s=ai.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=pt){lt.fromWorkingColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,r=ai.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(jo);let n=Pa($n.h,jo.h,t),r=Pa($n.s,jo.s,t),s=Pa($n.l,jo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new We;We.NAMES=Vm;var Ux=0,Ci=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ux++}),this.uuid=on(),this.name="",this.type="Material",this.blending=er,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Wh,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Gh&&(n.blendSrc=this.blendSrc),this.blendDst!==Wh&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gi=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new D,Zo=new He,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wu,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zo.fromBufferAttribute(this,t),Zo.applyMatrix3(e),this.setXY(t,Zo.x,Zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==wu&&(e.usage=this.usage),e}};var Al=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rl=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ht=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nx=0,Oi=new De,Ch=new Rt,ms=new D,Ai=new At,Ma=new At,jt=new D,Tt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=on(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?Rl:Al)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,n){return Oi.makeTranslation(e,t,n),this.applyMatrix4(Oi),this}scale(e,t,n){return Oi.makeScale(e,t,n),this.applyMatrix4(Oi),this}lookAt(e){return Ch.lookAt(e),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Ht(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ma.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Ai.min,Ma.min),Ai.expandByPoint(jt),jt.addVectors(Ai.max,Ma.max),Ai.expandByPoint(jt)):(Ai.expandByPoint(Ma.min),Ai.expandByPoint(Ma.max))}Ai.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)jt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(jt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(ms.fromBufferAttribute(e,c),jt.add(ms)),r=Math.max(r,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let c=new D,h=new D,u=new D,d=new He,f=new He,m=new He,y=new D,p=new D;function g(R,L,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,L),m.fromBufferAttribute(s,v),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let w=1/(f.x*m.y-m.x*f.y);isFinite(w)&&(y.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(w),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(w),o[R].add(y),o[L].add(y),o[v].add(y),l[R].add(p),l[L].add(p),l[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,L=x.length;R<L;++R){let v=x[R],w=v.start,O=v.count;for(let P=w,U=w+O;P<U;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new D,M=new D,b=new D,S=new D;function E(R){b.fromBufferAttribute(r,R),S.copy(b);let L=o[R];_.copy(L),_.sub(b.multiplyScalar(b.dot(L))).normalize(),M.crossVectors(S,L);let w=M.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,w)}for(let R=0,L=x.length;R<L;++R){let v=x[R],w=v.start,O=v.count;for(let P=w,U=w+O;P<U;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),y=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new it(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ip=new De,Ir=new Hi,$o=new Zt,Lp=new D,Ko=new D,Jo=new D,Qo=new D,Ph=new D,el=new D,Dp=new D,tl=new D,St=class extends Rt{constructor(e=new Tt,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){el.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Ph.fromBufferAttribute(u,e),a?el.addScaledVector(Ph,h):el.addScaledVector(Ph.sub(t),h))}t.add(el)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!($o.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere($o,Lp)===null||Ir.origin.distanceToSquared(Lp)>(e.far-e.near)**2))&&(Ip.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Ip),!(n.boundingBox!==null&&Ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,b=_;M<b;M+=3){let S=o.getX(M),E=o.getX(M+1),R=o.getX(M+2);r=il(this,g,e,n,c,h,u,S,E,R),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let x=o.getX(p),_=o.getX(p+1),M=o.getX(p+2);r=il(this,a,e,n,c,h,u,x,_,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=x,b=_;M<b;M+=3){let S=M,E=M+1,R=M+2;r=il(this,g,e,n,c,h,u,S,E,R),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let p=m,g=y;p<g;p+=3){let x=p,_=p+1,M=p+2;r=il(this,a,e,n,c,h,u,x,_,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Fx(i,e,t,n,r,s,a,o){let l;if(e.side===oi?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===pn,o),l===null)return null;tl.copy(o),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function il(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ko),i.getVertexPosition(l,Jo),i.getVertexPosition(c,Qo);let h=Fx(i,e,t,n,Ko,Jo,Qo,Dp);if(h){let u=new D;sn.getBarycoord(Dp,Ko,Jo,Qo,u),r&&(h.uv=sn.getInterpolatedAttribute(r,o,l,c,u,new He)),s&&(h.uv1=sn.getInterpolatedAttribute(s,o,l,c,u,new He)),a&&(h.normal=sn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};sn.getNormal(Ko,Jo,Qo,d.normal),h.face=d,h.barycoord=u}return h}var Ds=class i extends Tt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function m(y,p,g,x,_,M,b,S,E,R,L){let v=M/E,w=b/R,O=M/2,P=b/2,U=S/2,F=E+1,N=R+1,q=0,z=0,Z=new D;for(let j=0;j<N;j++){let he=j*w-P;for(let ae=0;ae<F;ae++){let se=ae*v-O;Z[y]=se*x,Z[p]=he*_,Z[g]=U,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[p]=0,Z[g]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ae/E),u.push(1-j/R),q+=1}}for(let j=0;j<R;j++)for(let he=0;he<E;he++){let ae=d+he+F*j,se=d+he+F*(j+1),k=d+(he+1)+F*(j+1),X=d+(he+1)+F*j;l.push(ae,se,X),l.push(se,k,X),z+=6}o.addGroup(f,z,L),f+=z,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function fi(i){let e={};for(let t=0;t<i.length;t++){let n=Us(i[t]);for(let r in n)e[r]=n[r]}return e}function Ox(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var kx={clone:Us,merge:fi},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Cl=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Kn=new D,Up=new He,Np=new He,wt=class extends Cl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-e/Kn.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Np),t.subVectors(Np,Up)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=-90,ys=1,Ru=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wt(gs,ys,e,t);r.layers=this.layers,this.add(r);let s=new wt(gs,ys,e,t);s.layers=this.layers,this.add(s);let a=new wt(gs,ys,e,t);a.layers=this.layers,this.add(a);let o=new wt(gs,ys,e,t);o.layers=this.layers,this.add(o);let l=new wt(gs,ys,e,t);l.layers=this.layers,this.add(l);let c=new wt(gs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Pl=class extends Ut{constructor(e,t,n,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Es,super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cu=class extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Pl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ds(5,5,5),s=new li({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:oi,blending:Qn});s.uniforms.tEquirect.value=t;let a=new St(r,s),o=t.minFilter;return t.minFilter===fn&&(t.minFilter=Vt),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ih=new D,Vx=new D,Hx=new Ke,nn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ih.subVectors(n,t).cross(Vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ih),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hx.getNormalMatrix(e),r=this.coplanarPoint(Ih).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Lr=new Zt,nl=new D,ir=class{constructor(e=new nn,t=new nn,n=new nn,r=new nn,s=new nn,a=new nn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],m=r[9],y=r[10],p=r[11],g=r[12],x=r[13],_=r[14],M=r[15];if(n[0].setComponents(l-s,d-c,p-f,M-g).normalize(),n[1].setComponents(l+s,d+c,p+f,M+g).normalize(),n[2].setComponents(l+a,d+h,p+m,M+x).normalize(),n[3].setComponents(l-a,d-h,p-m,M-x).normalize(),n[4].setComponents(l-o,d-u,p-y,M-_).normalize(),t===Pn)n[5].setComponents(l+o,d+u,p+y,M+_).normalize();else if(t===wl)n[5].setComponents(o,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gm(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Gx(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let y=u[f];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ns=class i extends Tt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],y=[],p=[];for(let g=0;g<h;g++){let x=g*d-a;for(let _=0;_<c;_++){let M=_*u-s;m.push(M,-x,0),y.push(0,0,1),p.push(_/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+c*g,M=x+c*(g+1),b=x+1+c*(g+1),S=x+1+c*g;f.push(_,M,S),f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xx=`#ifdef USE_ALPHAHASH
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
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$x=`#ifdef USE_AOMAP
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
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,Qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,p_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`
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
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N_=`uniform bool receiveShadow;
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
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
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
#endif`,H_=`struct PhysicalMaterial {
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
}`,G_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`#ifdef USE_MORPHTARGETS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dv=`#ifdef USE_NORMALMAP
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
#endif`,fv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rv=`float getShadowMask() {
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
}`,Cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pv=`#ifdef USE_SKINNING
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
#endif`,Iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,kv=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wv=`uniform sampler2D t2D;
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`#include <common>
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
}`,$v=`#if DEPTH_PACKING == 3200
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
}`,Kv=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define MATCAP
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
}`,l1=`#define MATCAP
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
}`,c1=`#define NORMAL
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
}`,h1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,p1=`#define STANDARD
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
}`,m1=`#define TOON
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
}`,g1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,x1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,v1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,M1=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Wx,alphahash_pars_fragment:Xx,alphamap_fragment:qx,alphamap_pars_fragment:Yx,alphatest_fragment:jx,alphatest_pars_fragment:Zx,aomap_fragment:$x,aomap_pars_fragment:Kx,batching_pars_vertex:Jx,batching_vertex:Qx,begin_vertex:e_,beginnormal_vertex:t_,bsdfs:i_,iridescence_fragment:n_,bumpmap_pars_fragment:r_,clipping_planes_fragment:s_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:h_,color_pars_vertex:u_,color_vertex:d_,common:f_,cube_uv_reflection_fragment:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:y_,emissivemap_fragment:x_,emissivemap_pars_fragment:__,colorspace_fragment:v_,colorspace_pars_fragment:b_,envmap_fragment:M_,envmap_common_pars_fragment:S_,envmap_pars_fragment:T_,envmap_pars_vertex:w_,envmap_physical_pars_fragment:F_,envmap_vertex:E_,fog_vertex:A_,fog_pars_vertex:R_,fog_fragment:C_,fog_pars_fragment:P_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:N_,lights_toon_fragment:O_,lights_toon_pars_fragment:k_,lights_phong_fragment:B_,lights_phong_pars_fragment:z_,lights_physical_fragment:V_,lights_physical_pars_fragment:H_,lights_fragment_begin:G_,lights_fragment_maps:W_,lights_fragment_end:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:Z_,map_fragment:$_,map_pars_fragment:K_,map_particle_fragment:J_,map_particle_pars_fragment:Q_,metalnessmap_fragment:ev,metalnessmap_pars_fragment:tv,morphinstance_vertex:iv,morphcolor_vertex:nv,morphnormal_vertex:rv,morphtarget_pars_vertex:sv,morphtarget_vertex:av,normal_fragment_begin:ov,normal_fragment_maps:lv,normal_pars_fragment:cv,normal_pars_vertex:hv,normal_vertex:uv,normalmap_pars_fragment:dv,clearcoat_normal_fragment_begin:fv,clearcoat_normal_fragment_maps:pv,clearcoat_pars_fragment:mv,iridescence_pars_fragment:gv,opaque_fragment:yv,packing:xv,premultiplied_alpha_fragment:_v,project_vertex:vv,dithering_fragment:bv,dithering_pars_fragment:Mv,roughnessmap_fragment:Sv,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:wv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Av,shadowmask_pars_fragment:Rv,skinbase_vertex:Cv,skinning_pars_vertex:Pv,skinning_vertex:Iv,skinnormal_vertex:Lv,specularmap_fragment:Dv,specularmap_pars_fragment:Uv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Fv,transmission_fragment:Ov,transmission_pars_fragment:kv,uv_pars_fragment:Bv,uv_pars_vertex:zv,uv_vertex:Vv,worldpos_vertex:Hv,background_vert:Gv,background_frag:Wv,backgroundCube_vert:Xv,backgroundCube_frag:qv,cube_vert:Yv,cube_frag:jv,depth_vert:Zv,depth_frag:$v,distanceRGBA_vert:Kv,distanceRGBA_frag:Jv,equirect_vert:Qv,equirect_frag:e1,linedashed_vert:t1,linedashed_frag:i1,meshbasic_vert:n1,meshbasic_frag:r1,meshlambert_vert:s1,meshlambert_frag:a1,meshmatcap_vert:o1,meshmatcap_frag:l1,meshnormal_vert:c1,meshnormal_frag:h1,meshphong_vert:u1,meshphong_frag:d1,meshphysical_vert:f1,meshphysical_frag:p1,meshtoon_vert:m1,meshtoon_frag:g1,points_vert:y1,points_frag:x1,shadow_vert:_1,shadow_frag:v1,sprite_vert:b1,sprite_frag:M1},Pe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},un={basic:{uniforms:fi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:fi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:fi([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:fi([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:fi([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new We(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:fi([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:fi([Pe.points,Pe.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:fi([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:fi([Pe.common,Pe.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:fi([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:fi([Pe.sprite,Pe.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:fi([Pe.common,Pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:fi([Pe.lights,Pe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};un.physical={uniforms:fi([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var rl={r:0,b:0,g:0},Dr=new _i,S1=new De;function T1(i,e,t,n,r,s,a){let o=new We(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?t:e).get(_)),_}function y(x){let _=!1,M=m(x);M===null?g(o,l):M&&M.isColor&&(g(M,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,_){let M=m(_);M&&(M.isCubeTexture||M.mapping===Yl)?(h===void 0&&(h=new St(new Ds(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Us(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Dr.copy(_.backgroundRotation),Dr.x*=-1,Dr.y*=-1,Dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Dr.y*=-1,Dr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(Dr)),h.material.toneMapped=lt.getTransfer(M.colorSpace)!==Mt,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new St(new Ns(2,2),new li({name:"BackgroundMaterial",uniforms:Us(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=lt.getTransfer(M.colorSpace)!==Mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,_){x.getRGB(rl,Hm(i)),n.buffers.color.setClear(rl.r,rl.g,rl.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(o,l)},render:y,addToRenderList:p}}function w1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(v,w,O,P,U){let F=!1,N=u(P,O,w);s!==N&&(s=N,c(s.object)),F=f(v,P,O,U),F&&m(v,P,O,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(v,w,O,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,w,O){let P=O.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let F=U[w.id];F===void 0&&(F={},U[w.id]=F);let N=F[P];return N===void 0&&(N=d(l()),F[P]=N),N}function d(v){let w=[],O=[],P=[];for(let U=0;U<t;U++)w[U]=0,O[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:O,attributeDivisors:P,object:v,attributes:{},index:null}}function f(v,w,O,P){let U=s.attributes,F=w.attributes,N=0,q=O.getAttributes();for(let z in q)if(q[z].location>=0){let j=U[z],he=F[z];if(he===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function m(v,w,O,P){let U={},F=w.attributes,N=0,q=O.getAttributes();for(let z in q)if(q[z].location>=0){let j=F[z];j===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(j=v.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),U[z]=he,N++}s.attributes=U,s.attributesNum=N,s.index=P}function y(){let v=s.newAttributes;for(let w=0,O=v.length;w<O;w++)v[w]=0}function p(v){g(v,0)}function g(v,w){let O=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;O[v]=1,P[v]===0&&(i.enableVertexAttribArray(v),P[v]=1),U[v]!==w&&(i.vertexAttribDivisor(v,w),U[v]=w)}function x(){let v=s.newAttributes,w=s.enabledAttributes;for(let O=0,P=w.length;O<P;O++)w[O]!==v[O]&&(i.disableVertexAttribArray(O),w[O]=0)}function _(v,w,O,P,U,F,N){N===!0?i.vertexAttribIPointer(v,w,O,U,F):i.vertexAttribPointer(v,w,O,P,U,F)}function M(v,w,O,P){y();let U=P.attributes,F=O.getAttributes(),N=w.defaultAttributeValues;for(let q in F){let z=F[q];if(z.location>=0){let Z=U[q];if(Z===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor)),Z!==void 0){let j=Z.normalized,he=Z.itemSize,ae=e.get(Z);if(ae===void 0)continue;let se=ae.buffer,k=ae.type,X=ae.bytesPerElement,ie=k===i.INT||k===i.UNSIGNED_INT||Z.gpuType===rd;if(Z.isInterleavedBufferAttribute){let le=Z.data,we=le.stride,be=Z.offset;if(le.isInstancedInterleavedBuffer){for(let G=0;G<z.locationSize;G++)g(z.location+G,le.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let G=0;G<z.locationSize;G++)p(z.location+G);i.bindBuffer(i.ARRAY_BUFFER,se);for(let G=0;G<z.locationSize;G++)_(z.location+G,he/z.locationSize,k,j,we*X,(be+he/z.locationSize*G)*X,ie)}else{if(Z.isInstancedBufferAttribute){for(let le=0;le<z.locationSize;le++)g(z.location+le,Z.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let le=0;le<z.locationSize;le++)p(z.location+le);i.bindBuffer(i.ARRAY_BUFFER,se);for(let le=0;le<z.locationSize;le++)_(z.location+le,he/z.locationSize,k,j,he*X,he/z.locationSize*le*X,ie)}}else if(N!==void 0){let j=N[q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(z.location,j);break;case 3:i.vertexAttrib3fv(z.location,j);break;case 4:i.vertexAttrib4fv(z.location,j);break;default:i.vertexAttrib1fv(z.location,j)}}}}x()}function b(){R();for(let v in n){let w=n[v];for(let O in w){let P=w[O];for(let U in P)h(P[U].object),delete P[U];delete w[O]}delete n[v]}}function S(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let O in w){let P=w[O];for(let U in P)h(P[U].object),delete P[U];delete w[O]}delete n[v.id]}function E(v){for(let w in n){let O=n[w];if(O[v.id]===void 0)continue;let P=O[v.id];for(let U in P)h(P[U].object),delete P[U];delete O[v.id]}}function R(){L(),a=!0,s!==r&&(s=r,c(s.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:L,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function E1(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let y=0;y<u;y++)m+=h[y];for(let y=0;y<d.length;y++)t.update(m,n,d[y])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function A1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==zi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===Xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ri&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Bi&&!R)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:b,maxSamples:S}}function R1(i){let e=this,t=null,n=0,r=!1,s=!1,a=new nn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!r||m===null||m.length===0||s&&!p)s?h(null):c();else{let x=s?0:n,_=x*4,M=g.clippingState||null;l.value=M,M=h(m,d,_,f);for(let b=0;b!==_;++b)M[b]=t[b];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,m!==!0||p===null){let g=f+y*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,M=f;_!==y;++_,M+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function C1(i){let e=new WeakMap;function t(a,o){return o===Kh?a.mapping=Es:o===Jh&&(a.mapping=As),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Kh||o===Jh)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Cu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Ln=class extends Cl{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bs=4,Fp=[.125,.215,.35,.446,.526,.582],Or=20,Lh=new Ln,Op=new We,Dh=null,Uh=0,Nh=0,Fh=!1,Nr=(1+Math.sqrt(5))/2,xs=1/Nr,kp=[new D(-Nr,xs,0),new D(Nr,xs,0),new D(-xs,0,Nr),new D(xs,0,Nr),new D(0,Nr,-xs),new D(0,Nr,xs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Dh,Uh,Nh),this._renderer.xr.enabled=Fh,e.scissorTest=!1,sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Es||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Dh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Xa,format:zi,colorSpace:Gt,depthBuffer:!1},r=Bp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(s)),this._blurMaterial=I1(s,e,t)}return r}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Lh)}_sceneToCubeUV(e,t,n,r){let o=new wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Op),h.toneMapping=tr,h.autoClear=!1;let f=new Gi({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1}),m=new St(new Ds,f),y=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,y=!0):(f.color.copy(Op),y=!0);for(let g=0;g<6;g++){let x=g%3;x===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):x===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let _=this._cubeSize;sl(r,x*_,g>2?_:0,_,_),h.setRenderTarget(r),y&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Es||e.mapping===As;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new St(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;sl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kp[(r-s-1)%kp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Or-1),y=s/m,p=isFinite(s)?1+Math.floor(h*y):Or;p>Or&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Or}`);let g=[],x=0;for(let E=0;E<Or;++E){let R=E/y,L=Math.exp(-R*R/2);g.push(L),E===0?x+=L:E<p&&(x+=2*L)}for(let E=0;E<g.length;E++)g[E]=g[E]/x;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;let M=this._sizeLods[r],b=3*M*(r>_-bs?r-_+bs:0),S=4*(this._cubeSize-M);sl(t,b,S,3*M,2*M),l.setRenderTarget(t),l.render(u,Lh)}};function P1(i){let e=[],t=[],n=[],r=i,s=i-bs+1+Fp.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-bs?l=Fp[a-i+bs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,y=3,p=2,g=1,x=new Float32Array(y*m*f),_=new Float32Array(p*m*f),M=new Float32Array(g*m*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,R=S>2?0:-1,L=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(L,y*m*S),_.set(d,p*m*S);let v=[S,S,S,S,S,S];M.set(v,g*m*S)}let b=new Tt;b.setAttribute("position",new it(x,y)),b.setAttribute("uv",new it(_,p)),b.setAttribute("faceIndex",new it(M,g)),e.push(b),r>bs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bp(i,e,t){let n=new Vi(i,e,t);return n.texture.mapping=Yl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function I1(i,e,t){let n=new Float32Array(Or),r=new D(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:Or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function zp(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Vp(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function L1(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Kh||l===Jh,h=l===Es||l===As;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Il(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Il(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function D1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_l("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function U1(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);for(let m in d.morphAttributes){let y=d.morphAttributes[m];for(let p=0,g=y.length;p<g;p++)e.remove(y[p])}d.removeEventListener("dispose",a),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let y=f[m];for(let p=0,g=y.length;p<g;p++)e.update(y[p],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,y=0;if(f!==null){let x=f.array;y=f.version;for(let _=0,M=x.length;_<M;_+=3){let b=x[_+0],S=x[_+1],E=x[_+2];d.push(b,S,S,E,E,b)}}else if(m!==void 0){let x=m.array;y=m.version;for(let _=0,M=x.length/3-1;_<M;_+=3){let b=_+0,S=_+1,E=_+2;d.push(b,S,S,E,E,b)}}else return;let p=new(zm(d)?Rl:Al)(d,1);p.version=y;let g=s.get(u);g&&e.remove(g),s.set(u,p)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function N1(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,s,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];t.update(p,n,1)}function u(d,f,m,y){if(m===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/a,f[g],y[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,y,0,m);let g=0;for(let x=0;x<m;x++)g+=f[x];for(let x=0;x<y.length;x++)t.update(g,n,y[x])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function O1(i,e,t){let n=new WeakMap,r=new Qe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*b*4*u),E=new El(S,M,b,u);E.type=Bi,E.needsUpdate=!0;let R=_*4;for(let v=0;v<u;v++){let w=p[v],O=g[v],P=x[v],U=M*b*4*v;for(let F=0;F<w.count;F++){let N=F*R;f===!0&&(r.fromBufferAttribute(w,F),S[U+N+0]=r.x,S[U+N+1]=r.y,S[U+N+2]=r.z,S[U+N+3]=0),m===!0&&(r.fromBufferAttribute(O,F),S[U+N+4]=r.x,S[U+N+5]=r.y,S[U+N+6]=r.z,S[U+N+7]=0),y===!0&&(r.fromBufferAttribute(P,F),S[U+N+8]=r.x,S[U+N+9]=r.y,S[U+N+10]=r.z,S[U+N+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:E,size:new He(M,b)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function k1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Ll=class extends Ut{constructor(e,t,n,r,s,a,o,l,c,h=Ms){if(h!==Ms&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Br),n===void 0&&h===Cs&&(n=Rs),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wm=new Ut,Hp=new Ll(1,1),Xm=new El,qm=new Na,Ym=new Pl,Gp=[],Wp=[],Xp=new Float32Array(16),qp=new Float32Array(9),Yp=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Gp[r];if(s===void 0&&(s=new Float32Array(r),Gp[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kl(i,e){let t=Wp[e];t===void 0&&(t=new Int32Array(e),Wp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function B1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function G1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Yp.set(n),i.uniformMatrix2fv(this.addr,!1,Yp),qt(t,n)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;qp.set(n),i.uniformMatrix3fv(this.addr,!1,qp),qt(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Xp.set(n),i.uniformMatrix4fv(this.addr,!1,Xp),qt(t,n)}}function q1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function eb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Hp.compareFunction=Bm,s=Hp):s=Wm,t.setTexture2D(e||s,r)}function tb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||qm,r)}function ib(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ym,r)}function nb(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Xm,r)}function rb(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return V1;case 35666:return H1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return j1;case 35669:case 35673:return Z1;case 5125:return $1;case 36294:return K1;case 36295:return J1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return tb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return nb}}function sb(i,e){i.uniform1fv(this.addr,e)}function ab(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function ob(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function lb(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function cb(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hb(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ub(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function db(i,e){i.uniform1iv(this.addr,e)}function fb(i,e){i.uniform2iv(this.addr,e)}function pb(i,e){i.uniform3iv(this.addr,e)}function mb(i,e){i.uniform4iv(this.addr,e)}function gb(i,e){i.uniform1uiv(this.addr,e)}function yb(i,e){i.uniform2uiv(this.addr,e)}function xb(i,e){i.uniform3uiv(this.addr,e)}function _b(i,e){i.uniform4uiv(this.addr,e)}function vb(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Wm,s[a])}function bb(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||qm,s[a])}function Mb(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ym,s[a])}function Sb(i,e,t){let n=this.cache,r=e.length,s=Kl(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Xm,s[a])}function Tb(i){switch(i){case 5126:return sb;case 35664:return ab;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return db;case 35667:case 35671:return fb;case 35668:case 35672:return pb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return yb;case 36295:return xb;case 36296:return _b;case 35678:case 36198:case 36298:case 36306:case 35682:return vb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}},Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function jp(i,e){i.seq.push(e),i.map[e.id]=e}function wb(i,e,t){let n=i.name,r=n.length;for(Oh.lastIndex=0;;){let s=Oh.exec(n),a=Oh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){jp(t,c===void 0?new Pu(o,i,e):new Iu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Lu(o),jp(t,u)),t=u}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);wb(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Eb=37297,Ab=0;function Rb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function Cb(i){let e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(i),n;switch(e===t?n="":e===Sl&&t===Ml?n="LinearDisplayP3ToLinearSRGB":e===Ml&&t===Sl&&(n="LinearSRGBToLinearDisplayP3"),i){case Gt:case $l:return[n,"LinearTransferOETF"];case pt:case cd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function $p(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Rb(i.getShaderSource(e),a)}else return r}function Pb(i,e){let t=Cb(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Ib(i,e){let t;switch(e){case zy:t="Linear";break;case Vy:t="Reinhard";break;case Hy:t="Cineon";break;case Hr:t="ACESFilmic";break;case Wy:t="AgX";break;case Xy:t="Neutral";break;case Gy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new D;function Lb(){lt.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Db(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Ub(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Nb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Aa(i){return i!==""}function Kp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(Fb,kb)}var Ob=new Map;function kb(i,e){let t=tt[e];if(t===void 0){let n=Ob.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}var Bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(i){return i.replace(Bb,zb)}function zb(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function em(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Vb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===My?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(e="SHADOWMAP_TYPE_VSM"),e}function Hb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case As:e="ENVMAP_TYPE_CUBE";break;case Yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(e="ENVMAP_MODE_REFRACTION"),e}function Wb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Em:e="ENVMAP_BLENDING_MULTIPLY";break;case ky:e="ENVMAP_BLENDING_MIX";break;case By:e="ENVMAP_BLENDING_ADD";break}return e}function Xb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function qb(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Vb(t),c=Hb(t),h=Gb(t),u=Wb(t),d=Xb(t),f=Db(t),m=Ub(s),y=r.createProgram(),p,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Aa).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(p=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?tt.tonemapping_pars_fragment:"",t.toneMapping!==tr?Ib("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),Lb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Du(a),a=Kp(a,t),a=Jp(a,t),o=Du(o),o=Kp(o,t),o=Jp(o,t),a=Qp(a),o=Qp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+p+a,M=x+g+o,b=Zp(r,r.VERTEX_SHADER,_),S=Zp(r,r.FRAGMENT_SHADER,M);r.attachShader(y,b),r.attachShader(y,S),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(w){if(i.debug.checkShaderErrors){let O=r.getProgramInfoLog(y).trim(),P=r.getShaderInfoLog(b).trim(),U=r.getShaderInfoLog(S).trim(),F=!0,N=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,b,S);else{let q=$p(r,b,"vertex"),z=$p(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+q+`
`+z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||U==="")&&(N=!1);N&&(w.diagnostics={runnable:F,programLog:O,vertexShader:{log:P,prefix:p},fragmentShader:{log:U,prefix:g}})}r.deleteShader(b),r.deleteShader(S),R=new Ts(r,y),L=Nb(r,y)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let L;this.getAttributes=function(){return L===void 0&&E(this),L};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(y,Eb)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ab++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=S,this}var Yb=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nu(e),t.set(e,n)),n}},Nu=class{constructor(e){this.id=Yb++,this.code=e,this.usedTimes=0}};function jb(i,e,t,n,r,s,a){let o=new Fa,l=new Uu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,f=r.vertexTextures,m=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,w,O,P,U){let F=P.fog,N=U.geometry,q=v.isMeshStandardMaterial?P.environment:null,z=(v.isMeshStandardMaterial?t:e).get(v.envMap||q),Z=z&&z.mapping===Yl?z.image.height:null,j=y[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let he=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ae=he!==void 0?he.length:0,se=0;N.morphAttributes.position!==void 0&&(se=1),N.morphAttributes.normal!==void 0&&(se=2),N.morphAttributes.color!==void 0&&(se=3);let k,X,ie,le;if(j){let ri=un[j];k=ri.vertexShader,X=ri.fragmentShader}else k=v.vertexShader,X=v.fragmentShader,l.update(v),ie=l.getVertexShaderID(v),le=l.getFragmentShaderID(v);let we=i.getRenderTarget(),be=U.isInstancedMesh===!0,G=U.isBatchedMesh===!0,xe=!!v.map,re=!!v.matcap,I=!!z,pe=!!v.aoMap,Y=!!v.lightMap,ee=!!v.bumpMap,$=!!v.normalMap,_e=!!v.displacementMap,ye=!!v.emissiveMap,C=!!v.metalnessMap,T=!!v.roughnessMap,V=v.anisotropy>0,ne=v.clearcoat>0,ce=v.dispersion>0,K=v.iridescence>0,Ee=v.sheen>0,de=v.transmission>0,Ae=V&&!!v.anisotropyMap,et=ne&&!!v.clearcoatMap,me=ne&&!!v.clearcoatNormalMap,Ie=ne&&!!v.clearcoatRoughnessMap,fe=K&&!!v.iridescenceMap,Oe=K&&!!v.iridescenceThicknessMap,Me=Ee&&!!v.sheenColorMap,ze=Ee&&!!v.sheenRoughnessMap,ke=!!v.specularMap,at=!!v.specularColorMap,B=!!v.specularIntensityMap,Ce=de&&!!v.transmissionMap,te=de&&!!v.thicknessMap,ue=!!v.gradientMap,Le=!!v.alphaMap,Ne=v.alphaTest>0,rt=!!v.alphaHash,mt=!!v.extensions,Qt=tr;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Qt=i.toneMapping);let ot={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:k,fragmentShader:X,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:G,batchingColor:G&&U._colorsTexture!==null,instancing:be,instancingColor:be&&U.instanceColor!==null,instancingMorph:be&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Gt,alphaToCoverage:!!v.alphaToCoverage,map:xe,matcap:re,envMap:I,envMapMode:I&&z.mapping,envMapCubeUVHeight:Z,aoMap:pe,lightMap:Y,bumpMap:ee,normalMap:$,displacementMap:f&&_e,emissiveMap:ye,normalMapObjectSpace:$&&v.normalMapType===$y,normalMapTangentSpace:$&&v.normalMapType===km,metalnessMap:C,roughnessMap:T,anisotropy:V,anisotropyMap:Ae,clearcoat:ne,clearcoatMap:et,clearcoatNormalMap:me,clearcoatRoughnessMap:Ie,dispersion:ce,iridescence:K,iridescenceMap:fe,iridescenceThicknessMap:Oe,sheen:Ee,sheenColorMap:Me,sheenRoughnessMap:ze,specularMap:ke,specularColorMap:at,specularIntensityMap:B,transmission:de,transmissionMap:Ce,thicknessMap:te,gradientMap:ue,opaque:v.transparent===!1&&v.blending===er&&v.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ne,alphaHash:rt,combine:v.combine,mapUv:xe&&p(v.map.channel),aoMapUv:pe&&p(v.aoMap.channel),lightMapUv:Y&&p(v.lightMap.channel),bumpMapUv:ee&&p(v.bumpMap.channel),normalMapUv:$&&p(v.normalMap.channel),displacementMapUv:_e&&p(v.displacementMap.channel),emissiveMapUv:ye&&p(v.emissiveMap.channel),metalnessMapUv:C&&p(v.metalnessMap.channel),roughnessMapUv:T&&p(v.roughnessMap.channel),anisotropyMapUv:Ae&&p(v.anisotropyMap.channel),clearcoatMapUv:et&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&p(v.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ze&&p(v.sheenRoughnessMap.channel),specularMapUv:ke&&p(v.specularMap.channel),specularColorMapUv:at&&p(v.specularColorMap.channel),specularIntensityMapUv:B&&p(v.specularIntensityMap.channel),transmissionMapUv:Ce&&p(v.transmissionMap.channel),thicknessMapUv:te&&p(v.thicknessMap.channel),alphaMapUv:Le&&p(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&($||V),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(xe||Le),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:xe&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===Mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ki,flipSided:v.side===oi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:mt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&v.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function x(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)w.push(O),w.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(_(w,v),M(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function M(v,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),v.push(o.mask)}function b(v){let w=y[v.type],O;if(w){let P=un[w];O=kx.clone(P.uniforms)}else O=v.uniforms;return O}function S(v,w){let O;for(let P=0,U=h.length;P<U;P++){let F=h[P];if(F.cacheKey===w){O=F,++O.usedTimes;break}}return O===void 0&&(O=new qb(i,w,v,s),h.push(O)),O}function E(v){if(--v.usedTimes===0){let w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:b,acquireProgram:S,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:L}}function Zb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function $b(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function tm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function im(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,f,m,y,p){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:y,group:p},i[e]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=y,g.group=p),e++,g}function o(u,d,f,m,y,p){let g=a(u,d,f,m,y,p);f.transmission>0?n.push(g):f.transparent===!0?r.push(g):t.push(g)}function l(u,d,f,m,y,p){let g=a(u,d,f,m,y,p);f.transmission>0?n.unshift(g):f.transparent===!0?r.unshift(g):t.unshift(g)}function c(u,d){t.length>1&&t.sort(u||$b),n.length>1&&n.sort(d||tm),r.length>1&&r.sort(d||tm)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Kb(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new im,i.set(n,[a])):r>=s.length?(a=new im,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new We};break;case"SpotLight":t={position:new D,direction:new D,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Qb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var eM=0;function tM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function iM(i){let e=new Jb,t=Qb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let r=new D,s=new De,a=new De;function o(c){let h=0,u=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,m=0,y=0,p=0,g=0,x=0,_=0,M=0,b=0,S=0,E=0;c.sort(tM);for(let L=0,v=c.length;L<v;L++){let w=c[L],O=w.color,P=w.intensity,U=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=O.r*P,u+=O.g*P,d+=O.b*P;else if(w.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(w.sh.coefficients[N],P);E++}else if(w.isDirectionalLight){let N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,z=t.get(w);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=w.shadow.matrix,x++}n.directional[f]=N,f++}else if(w.isSpotLight){let N=e.get(w);N.position.setFromMatrixPosition(w.matrixWorld),N.color.copy(O).multiplyScalar(P),N.distance=U,N.coneCos=Math.cos(w.angle),N.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),N.decay=w.decay,n.spot[y]=N;let q=w.shadow;if(w.map&&(n.spotLightMap[b]=w.map,b++,q.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[y]=q.matrix,w.castShadow){let z=t.get(w);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=F,M++}y++}else if(w.isRectAreaLight){let N=e.get(w);N.color.copy(O).multiplyScalar(P),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=N,p++}else if(w.isPointLight){let N=e.get(w);if(N.color.copy(w.color).multiplyScalar(w.intensity),N.distance=w.distance,N.decay=w.decay,w.castShadow){let q=w.shadow,z=t.get(w);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=w.shadow.matrix,_++}n.point[m]=N,m++}else if(w.isHemisphereLight){let N=e.get(w);N.skyColor.copy(w.color).multiplyScalar(P),N.groundColor.copy(w.groundColor).multiplyScalar(P),n.hemi[g]=N,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==p||R.hemiLength!==g||R.numDirectionalShadows!==x||R.numPointShadows!==_||R.numSpotShadows!==M||R.numSpotMaps!==b||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=y,R.rectAreaLength=p,R.hemiLength=g,R.numDirectionalShadows=x,R.numPointShadows=_,R.numSpotShadows=M,R.numSpotMaps=b,R.numLightProbes=E,n.version=eM++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,p=h.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){let _=c[g];if(_.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),u++}else if(_.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),f++}else if(_.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(_.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),y++}}}return{setup:o,setupView:l,state:n}}function nm(i){let e=new iM(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function nM(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new nm(i),e.set(r,[o])):s>=a.length?(o=new nm(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fu=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ou=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sM=`uniform sampler2D shadow_pass;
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
}`;function aM(i,e,t){let n=new ir,r=new He,s=new He,a=new Qe,o=new Fu({depthPacking:Zy}),l=new Ou,c={},h=t.maxTextureSize,u={[pn]:oi,[oi]:pn,[ki]:ki},d=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:rM,fragmentShader:sM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new St(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wm;let g=this.type;this.render=function(S,E,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let L=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Qn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==Cn&&this.type===Cn,U=g===Cn&&this.type!==Cn;for(let F=0,N=S.length;F<N;F++){let q=S[F],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Z=z.getFrameExtents();if(r.multiply(Z),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Z.x),r.x=s.x*Z.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Z.y),r.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||P===!0||U===!0){let he=this.type!==Cn?{minFilter:ii,magFilter:ii}:{};z.map!==null&&z.map.dispose(),z.map=new Vi(r.x,r.y,he),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let j=z.getViewportCount();for(let he=0;he<j;he++){let ae=z.getViewport(he);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),O.viewport(a),z.updateMatrices(q,he),n=z.getFrustum(),M(E,R,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===Cn&&x(z,R),z.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(L,v,w)};function x(S,E){let R=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vi(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,R,f,y,null)}function _(S,E,R,L){let v=null,w=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)v=w;else if(v=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let O=v.uuid,P=E.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let F=U[P];F===void 0&&(F=v.clone(),U[P]=F,E.addEventListener("dispose",b)),v=F}if(v.visible=E.visible,v.wireframe=E.wireframe,L===Cn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let O=i.properties.get(v);O.light=R}return v}function M(S,E,R,L,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Cn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let P=e.update(S),U=S.material;if(Array.isArray(U)){let F=P.groups;for(let N=0,q=F.length;N<q;N++){let z=F[N],Z=U[z.materialIndex];if(Z&&Z.visible){let j=_(S,Z,L,v);S.onBeforeShadow(i,S,E,R,P,j,z),i.renderBufferDirect(R,null,P,j,S,z),S.onAfterShadow(i,S,E,R,P,j,z)}}}else if(U.visible){let F=_(S,U,L,v);S.onBeforeShadow(i,S,E,R,P,F,null),i.renderBufferDirect(R,null,P,F,S,null),S.onAfterShadow(i,S,E,R,P,F,null)}}let O=S.children;for(let P=0,U=O.length;P<U;P++)M(O[P],E,R,L,v)}function b(S){S.target.removeEventListener("dispose",b);for(let R in c){let L=c[R],v=S.target.uuid;v in L&&(L[v].dispose(),delete L[v])}}}var oM={[Xh]:qh,[Yh]:vl,[jh]:$h,[ws]:Zh,[qh]:Xh,[vl]:Yh,[$h]:jh,[Zh]:ws};function lM(i){function e(){let B=!1,Ce=new Qe,te=null,ue=new Qe(0,0,0,0);return{setMask:function(Le){te!==Le&&!B&&(i.colorMask(Le,Le,Le,Le),te=Le)},setLocked:function(Le){B=Le},setClear:function(Le,Ne,rt,mt,Qt){Qt===!0&&(Le*=mt,Ne*=mt,rt*=mt),Ce.set(Le,Ne,rt,mt),ue.equals(Ce)===!1&&(i.clearColor(Le,Ne,rt,mt),ue.copy(Ce))},reset:function(){B=!1,te=null,ue.set(-1,0,0,0)}}}function t(){let B=!1,Ce=!1,te=null,ue=null,Le=null;return{setReversed:function(Ne){Ce=Ne},setTest:function(Ne){Ne?ie(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Ne){te!==Ne&&!B&&(i.depthMask(Ne),te=Ne)},setFunc:function(Ne){if(Ce&&(Ne=oM[Ne]),ue!==Ne){switch(Ne){case Xh:i.depthFunc(i.NEVER);break;case qh:i.depthFunc(i.ALWAYS);break;case Yh:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case jh:i.depthFunc(i.EQUAL);break;case Zh:i.depthFunc(i.GEQUAL);break;case vl:i.depthFunc(i.GREATER);break;case $h:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ne}},setLocked:function(Ne){B=Ne},setClear:function(Ne){Le!==Ne&&(i.clearDepth(Ne),Le=Ne)},reset:function(){B=!1,te=null,ue=null,Le=null}}}function n(){let B=!1,Ce=null,te=null,ue=null,Le=null,Ne=null,rt=null,mt=null,Qt=null;return{setTest:function(ot){B||(ot?ie(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ot){Ce!==ot&&!B&&(i.stencilMask(ot),Ce=ot)},setFunc:function(ot,ri,Ki){(te!==ot||ue!==ri||Le!==Ki)&&(i.stencilFunc(ot,ri,Ki),te=ot,ue=ri,Le=Ki)},setOp:function(ot,ri,Ki){(Ne!==ot||rt!==ri||mt!==Ki)&&(i.stencilOp(ot,ri,Ki),Ne=ot,rt=ri,mt=Ki)},setLocked:function(ot){B=ot},setClear:function(ot){Qt!==ot&&(i.clearStencil(ot),Qt=ot)},reset:function(){B=!1,Ce=null,te=null,ue=null,Le=null,Ne=null,rt=null,mt=null,Qt=null}}}let r=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],f=null,m=!1,y=null,p=null,g=null,x=null,_=null,M=null,b=null,S=new We(0,0,0),E=0,R=!1,L=null,v=null,w=null,O=null,P=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,N=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(q)[1]),F=N>=1):q.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),F=N>=2);let z=null,Z={},j=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),ae=new Qe().fromArray(j),se=new Qe().fromArray(he);function k(B,Ce,te,ue){let Le=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(B,Ne),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<te;rt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(Ce+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ne}let X={};X[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),s.setFunc(ws),Y(!1),ee(cp),ie(i.CULL_FACE),I(Qn);function ie(B){c[B]!==!0&&(i.enable(B),c[B]=!0)}function le(B){c[B]!==!1&&(i.disable(B),c[B]=!1)}function we(B,Ce){return h[B]!==Ce?(i.bindFramebuffer(B,Ce),h[B]=Ce,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ce),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function be(B,Ce){let te=d,ue=!1;if(B){te=u.get(Ce),te===void 0&&(te=[],u.set(Ce,te));let Le=B.textures;if(te.length!==Le.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,rt=Le.length;Ne<rt;Ne++)te[Ne]=i.COLOR_ATTACHMENT0+Ne;te.length=Le.length,ue=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,ue=!0);ue&&i.drawBuffers(te)}function G(B){return f!==B?(i.useProgram(B),f=B,!0):!1}let xe={[Fr]:i.FUNC_ADD,[Sy]:i.FUNC_SUBTRACT,[Ty]:i.FUNC_REVERSE_SUBTRACT};xe[wy]=i.MIN,xe[Ey]=i.MAX;let re={[td]:i.ZERO,[id]:i.ONE,[Ay]:i.SRC_COLOR,[Gh]:i.SRC_ALPHA,[Dy]:i.SRC_ALPHA_SATURATE,[Iy]:i.DST_COLOR,[Cy]:i.DST_ALPHA,[Ry]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[Ly]:i.ONE_MINUS_DST_COLOR,[Py]:i.ONE_MINUS_DST_ALPHA,[Uy]:i.CONSTANT_COLOR,[Ny]:i.ONE_MINUS_CONSTANT_COLOR,[Fy]:i.CONSTANT_ALPHA,[Oy]:i.ONE_MINUS_CONSTANT_ALPHA};function I(B,Ce,te,ue,Le,Ne,rt,mt,Qt,ot){if(B===Qn){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),B!==ed){if(B!==y||ot!==R){if((p!==Fr||_!==Fr)&&(i.blendEquation(i.FUNC_ADD),p=Fr,_=Fr),ot)switch(B){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hp:i.blendFunc(i.ONE,i.ONE);break;case up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hp:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}g=null,x=null,M=null,b=null,S.set(0,0,0),E=0,y=B,R=ot}return}Le=Le||Ce,Ne=Ne||te,rt=rt||ue,(Ce!==p||Le!==_)&&(i.blendEquationSeparate(xe[Ce],xe[Le]),p=Ce,_=Le),(te!==g||ue!==x||Ne!==M||rt!==b)&&(i.blendFuncSeparate(re[te],re[ue],re[Ne],re[rt]),g=te,x=ue,M=Ne,b=rt),(mt.equals(S)===!1||Qt!==E)&&(i.blendColor(mt.r,mt.g,mt.b,Qt),S.copy(mt),E=Qt),y=B,R=!1}function pe(B,Ce){B.side===ki?le(i.CULL_FACE):ie(i.CULL_FACE);let te=B.side===oi;Ce&&(te=!te),Y(te),B.blending===er&&B.transparent===!1?I(Qn):I(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),r.setMask(B.colorWrite);let ue=B.stencilWrite;a.setTest(ue),ue&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),_e(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function ee(B){B!==vy?(ie(i.CULL_FACE),B!==v&&(B===cp?i.cullFace(i.BACK):B===by?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),v=B}function $(B){B!==w&&(F&&i.lineWidth(B),w=B)}function _e(B,Ce,te){B?(ie(i.POLYGON_OFFSET_FILL),(O!==Ce||P!==te)&&(i.polygonOffset(Ce,te),O=Ce,P=te)):le(i.POLYGON_OFFSET_FILL)}function ye(B){B?ie(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function C(B){B===void 0&&(B=i.TEXTURE0+U-1),z!==B&&(i.activeTexture(B),z=B)}function T(B,Ce,te){te===void 0&&(z===null?te=i.TEXTURE0+U-1:te=z);let ue=Z[te];ue===void 0&&(ue={type:void 0,texture:void 0},Z[te]=ue),(ue.type!==B||ue.texture!==Ce)&&(z!==te&&(i.activeTexture(te),z=te),i.bindTexture(B,Ce||X[B]),ue.type=B,ue.texture=Ce)}function V(){let B=Z[z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(B){ae.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ae.copy(B))}function Me(B){se.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),se.copy(B))}function ze(B,Ce){let te=l.get(Ce);te===void 0&&(te=new WeakMap,l.set(Ce,te));let ue=te.get(B);ue===void 0&&(ue=i.getUniformBlockIndex(Ce,B.name),te.set(B,ue))}function ke(B,Ce){let ue=l.get(Ce).get(B);o.get(Ce)!==ue&&(i.uniformBlockBinding(Ce,ue,B.__bindingPointIndex),o.set(Ce,ue))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},z=null,Z={},h={},u=new WeakMap,d=[],f=null,m=!1,y=null,p=null,g=null,x=null,_=null,M=null,b=null,S=new We(0,0,0),E=0,R=!1,L=null,v=null,w=null,O=null,P=null,ae.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ie,disable:le,bindFramebuffer:we,drawBuffers:be,useProgram:G,setBlending:I,setMaterial:pe,setFlipSided:Y,setCullFace:ee,setLineWidth:$,setPolygonOffset:_e,setScissorTest:ye,activeTexture:C,bindTexture:T,unbindTexture:V,compressedTexImage2D:ne,compressedTexImage3D:ce,texImage2D:Ie,texImage3D:fe,updateUBOMapping:ze,uniformBlockBinding:ke,texStorage2D:et,texStorage3D:me,texSubImage2D:K,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:Ae,scissor:Oe,viewport:Me,reset:at}}function cM(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function hM(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function uM(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function ku(i,e,t,n){let r=dM(n);switch(t){case Lm:return i*e;case Um:return i*e;case Nm:return i*e*2;case Hs:return i*e/r.components*r.byteLength;case od:return i*e/r.components*r.byteLength;case Gs:return i*e*2/r.components*r.byteLength;case ld:return i*e*2/r.components*r.byteLength;case Dm:return i*e*3/r.components*r.byteLength;case zi:return i*e*4/r.components*r.byteLength;case jl:return i*e*4/r.components*r.byteLength;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eu:case iu:return Math.max(i,16)*Math.max(e,8)/4;case Qh:case tu:return Math.max(i,8)*Math.max(e,8)/2;case nu:case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case vu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fm:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Su:case Tu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dM(i){switch(i){case Ri:case Cm:return{byteLength:1,components:1};case La:case Pm:case Xa:return{byteLength:2,components:1};case sd:case ad:return{byteLength:2,components:4};case Br:case rd:case Bi:return{byteLength:4,components:1};case Im:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Jl={contain:cM,cover:hM,fill:uM,getByteLength:ku};function fM(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return f?new OffscreenCanvas(C,T):Da("canvas")}function y(C,T,V){let ne=1,ce=ye(C);if((ce.width>V||ce.height>V)&&(ne=V/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let K=Math.floor(ne*ce.width),Ee=Math.floor(ne*ce.height);u===void 0&&(u=m(K,Ee));let de=T?m(K,Ee):u;return de.width=K,de.height=Ee,de.getContext("2d").drawImage(C,0,0,K,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+K+"x"+Ee+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==ii&&C.minFilter!==Vt}function g(C){i.generateMipmap(C)}function x(C,T,V,ne,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let K=T;if(T===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),T===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),T===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.RGBA){let Ee=ce?bl:lt.getTransfer(ne);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=Ee===Mt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(C,T){let V;return C?T===null||T===Br||T===Rs?V=i.DEPTH24_STENCIL8:T===Bi?V=i.DEPTH32F_STENCIL8:T===La&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Br||T===Rs?V=i.DEPTH_COMPONENT24:T===Bi?V=i.DEPTH_COMPONENT32F:T===La&&(V=i.DEPTH_COMPONENT16),V}function M(C,T){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==ii&&C.minFilter!==Vt?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function b(C){let T=C.target;T.removeEventListener("dispose",b),E(T),T.isVideoTexture&&h.delete(T)}function S(C){let T=C.target;T.removeEventListener("dispose",S),L(T)}function E(C){let T=n.get(C);if(T.__webglInit===void 0)return;let V=C.source,ne=d.get(V);if(ne){let ce=ne[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&R(C),Object.keys(ne).length===0&&d.delete(V)}n.remove(C)}function R(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let V=C.source,ne=d.get(V);delete ne[T.__cacheKey],a.memory.textures--}function L(C){let T=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let ce=0;ce<T.__webglFramebuffer[ne].length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ne][ce]);else i.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[ne]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let V=C.textures;for(let ne=0,ce=V.length;ne<ce;ne++){let K=n.get(V[ne]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[ne])}n.remove(C)}let v=0;function w(){v=0}function O(){let C=v;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),v+=1,C}function P(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function U(C,T){let V=n.get(C);if(C.isVideoTexture&&$(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let ne=C.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(V,C,T);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function F(C,T){let V=n.get(C);if(C.version>0&&V.__version!==C.version){se(V,C,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function N(C,T){let V=n.get(C);if(C.version>0&&V.__version!==C.version){se(V,C,T);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function q(C,T){let V=n.get(C);if(C.version>0&&V.__version!==C.version){k(V,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let z={[In]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},Z={[ii]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[vs]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},j={[Ky]:i.NEVER,[nx]:i.ALWAYS,[Jy]:i.LESS,[Bm]:i.LEQUAL,[Qy]:i.EQUAL,[ix]:i.GEQUAL,[ex]:i.GREATER,[tx]:i.NOTEQUAL};function he(C,T){if(T.type===Bi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vt||T.magFilter===Ra||T.magFilter===vs||T.magFilter===fn||T.minFilter===Vt||T.minFilter===Ra||T.minFilter===vs||T.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,z[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,z[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,z[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ii||T.minFilter!==vs&&T.minFilter!==fn||T.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ae(C,T){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",b));let ne=T.source,ce=d.get(ne);ce===void 0&&(ce={},d.set(ne,ce));let K=P(T);if(K!==C.__cacheKey){ce[K]===void 0&&(ce[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ce[K].usedTimes++;let Ee=ce[C.__cacheKey];Ee!==void 0&&(ce[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&R(T)),C.__cacheKey=K,C.__webglTexture=ce[K].texture}return V}function se(C,T,V){let ne=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ne=i.TEXTURE_3D);let ce=ae(C,T),K=T.source;t.bindTexture(ne,C.__webglTexture,i.TEXTURE0+V);let Ee=n.get(K);if(K.version!==Ee.__version||ce===!0){t.activeTexture(i.TEXTURE0+V);let de=lt.getPrimaries(lt.workingColorSpace),Ae=T.colorSpace===dn?null:lt.getPrimaries(T.colorSpace),et=T.colorSpace===dn||de===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let me=y(T.image,!1,r.maxTextureSize);me=_e(T,me);let Ie=s.convert(T.format,T.colorSpace),fe=s.convert(T.type),Oe=x(T.internalFormat,Ie,fe,T.colorSpace,T.isVideoTexture);he(ne,T);let Me,ze=T.mipmaps,ke=T.isVideoTexture!==!0,at=Ee.__version===void 0||ce===!0,B=K.dataReady,Ce=M(T,me);if(T.isDepthTexture)Oe=_(T.format===Cs,T.type),at&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Oe,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Oe,me.width,me.height,0,Ie,fe,null));else if(T.isDataTexture)if(ze.length>0){ke&&at&&t.texStorage2D(i.TEXTURE_2D,Ce,Oe,ze[0].width,ze[0].height);for(let te=0,ue=ze.length;te<ue;te++)Me=ze[te],ke?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Me.width,Me.height,Ie,fe,Me.data):t.texImage2D(i.TEXTURE_2D,te,Oe,Me.width,Me.height,0,Ie,fe,Me.data);T.generateMipmaps=!1}else ke?(at&&t.texStorage2D(i.TEXTURE_2D,Ce,Oe,me.width,me.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Ie,fe,me.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,me.width,me.height,0,Ie,fe,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ke&&at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Oe,ze[0].width,ze[0].height,me.depth);for(let te=0,ue=ze.length;te<ue;te++)if(Me=ze[te],T.format!==zi)if(Ie!==null)if(ke){if(B)if(T.layerUpdates.size>0){let Le=ku(Me.width,Me.height,T.format,T.type);for(let Ne of T.layerUpdates){let rt=Me.data.subarray(Ne*Le/Me.data.BYTES_PER_ELEMENT,(Ne+1)*Le/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Ne,Me.width,Me.height,1,Ie,rt,0,0)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Me.width,Me.height,me.depth,Ie,Me.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,Oe,Me.width,Me.height,me.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,Me.width,Me.height,me.depth,Ie,fe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,Oe,Me.width,Me.height,me.depth,0,Ie,fe,Me.data)}else{ke&&at&&t.texStorage2D(i.TEXTURE_2D,Ce,Oe,ze[0].width,ze[0].height);for(let te=0,ue=ze.length;te<ue;te++)Me=ze[te],T.format!==zi?Ie!==null?ke?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,Me.width,Me.height,Ie,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,te,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Me.width,Me.height,Ie,fe,Me.data):t.texImage2D(i.TEXTURE_2D,te,Oe,Me.width,Me.height,0,Ie,fe,Me.data)}else if(T.isDataArrayTexture)if(ke){if(at&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Oe,me.width,me.height,me.depth),B)if(T.layerUpdates.size>0){let te=ku(me.width,me.height,T.format,T.type);for(let ue of T.layerUpdates){let Le=me.data.subarray(ue*te/me.data.BYTES_PER_ELEMENT,(ue+1)*te/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,Ie,fe,Le)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ie,fe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,me.width,me.height,me.depth,0,Ie,fe,me.data);else if(T.isData3DTexture)ke?(at&&t.texStorage3D(i.TEXTURE_3D,Ce,Oe,me.width,me.height,me.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ie,fe,me.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,me.width,me.height,me.depth,0,Ie,fe,me.data);else if(T.isFramebufferTexture){if(at)if(ke)t.texStorage2D(i.TEXTURE_2D,Ce,Oe,me.width,me.height);else{let te=me.width,ue=me.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(i.TEXTURE_2D,Le,Oe,te,ue,0,Ie,fe,null),te>>=1,ue>>=1}}else if(ze.length>0){if(ke&&at){let te=ye(ze[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Oe,te.width,te.height)}for(let te=0,ue=ze.length;te<ue;te++)Me=ze[te],ke?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ie,fe,Me):t.texImage2D(i.TEXTURE_2D,te,Oe,Ie,fe,Me);T.generateMipmaps=!1}else if(ke){if(at){let te=ye(me);t.texStorage2D(i.TEXTURE_2D,Ce,Oe,te.width,te.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,fe,me)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Ie,fe,me);p(T)&&g(ne),Ee.__version=K.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function k(C,T,V){if(T.image.length!==6)return;let ne=ae(C,T),ce=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let K=n.get(ce);if(ce.version!==K.__version||ne===!0){t.activeTexture(i.TEXTURE0+V);let Ee=lt.getPrimaries(lt.workingColorSpace),de=T.colorSpace===dn?null:lt.getPrimaries(T.colorSpace),Ae=T.colorSpace===dn||Ee===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let et=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,Ie=[];for(let ue=0;ue<6;ue++)!et&&!me?Ie[ue]=y(T.image[ue],!0,r.maxCubemapSize):Ie[ue]=me?T.image[ue].image:T.image[ue],Ie[ue]=_e(T,Ie[ue]);let fe=Ie[0],Oe=s.convert(T.format,T.colorSpace),Me=s.convert(T.type),ze=x(T.internalFormat,Oe,Me,T.colorSpace),ke=T.isVideoTexture!==!0,at=K.__version===void 0||ne===!0,B=ce.dataReady,Ce=M(T,fe);he(i.TEXTURE_CUBE_MAP,T);let te;if(et){ke&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ze,fe.width,fe.height);for(let ue=0;ue<6;ue++){te=Ie[ue].mipmaps;for(let Le=0;Le<te.length;Le++){let Ne=te[Le];T.format!==zi?Oe!==null?ke?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,0,0,Ne.width,Ne.height,Oe,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,0,0,Ne.width,Ne.height,Oe,Me,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le,ze,Ne.width,Ne.height,0,Oe,Me,Ne.data)}}}else{if(te=T.mipmaps,ke&&at){te.length>0&&Ce++;let ue=ye(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ze,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ie[ue].width,Ie[ue].height,Oe,Me,Ie[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ze,Ie[ue].width,Ie[ue].height,0,Oe,Me,Ie[ue].data);for(let Le=0;Le<te.length;Le++){let rt=te[Le].image[ue].image;ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,0,0,rt.width,rt.height,Oe,Me,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,ze,rt.width,rt.height,0,Oe,Me,rt.data)}}else{ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Oe,Me,Ie[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ze,Oe,Me,Ie[ue]);for(let Le=0;Le<te.length;Le++){let Ne=te[Le];ke?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,0,0,Oe,Me,Ne.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Le+1,ze,Oe,Me,Ne.image[ue])}}}p(T)&&g(i.TEXTURE_CUBE_MAP),K.__version=ce.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function X(C,T,V,ne,ce,K){let Ee=s.convert(V.format,V.colorSpace),de=s.convert(V.type),Ae=x(V.internalFormat,Ee,de,V.colorSpace);if(!n.get(T).__hasExternalTextures){let me=Math.max(1,T.width>>K),Ie=Math.max(1,T.height>>K);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,K,Ae,me,Ie,T.depth,0,Ee,de,null):t.texImage2D(ce,K,Ae,me,Ie,0,Ee,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ce,n.get(V).__webglTexture,0,Y(T)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ce,n.get(V).__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let ne=T.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,K=_(T.stencilBuffer,ce),Ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Y(T);ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,K,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let ne=T.textures;for(let ce=0;ce<ne.length;ce++){let K=ne[ce],Ee=s.convert(K.format,K.colorSpace),de=s.convert(K.type),Ae=x(K.internalFormat,Ee,de,K.colorSpace),et=Y(T);V&&ee(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,Ae,T.width,T.height):ee(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,Ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let ne=n.get(T.depthTexture).__webglTexture,ce=Y(T);if(T.depthTexture.format===Ms)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(T.depthTexture.format===Cs)ee(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function we(C){let T=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ne=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ne){let ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=ne}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");le(T.__webglFramebuffer,C)}else if(V){T.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ne]),T.__webglDepthbuffer[ne]===void 0)T.__webglDepthbuffer[ne]=i.createRenderbuffer(),ie(T.__webglDepthbuffer[ne],C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ie(T.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,T,V){let ne=n.get(C);T!==void 0&&X(ne.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&we(C)}function G(C){let T=C.texture,V=n.get(C),ne=n.get(T);C.addEventListener("dispose",S);let ce=C.textures,K=C.isWebGLCubeRenderTarget===!0,Ee=ce.length>1;if(Ee||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=T.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)V.__webglFramebuffer[de][Ae]=i.createFramebuffer()}else V.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)V.__webglFramebuffer[de]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let de=0,Ae=ce.length;de<Ae;de++){let et=n.get(ce[de]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ee(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<ce.length;de++){let Ae=ce[de];V.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[de]);let et=s.convert(Ae.format,Ae.colorSpace),me=s.convert(Ae.type),Ie=x(Ae.internalFormat,et,me,Ae.colorSpace,C.isXRRenderTarget===!0),fe=Y(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Ie,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,V.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),he(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)X(V.__webglFramebuffer[de][Ae],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ae);else X(V.__webglFramebuffer[de],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);p(T)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,Ae=ce.length;de<Ae;de++){let et=ce[de],me=n.get(et);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),he(i.TEXTURE_2D,et),X(V.__webglFramebuffer,C,et,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),p(et)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),he(de,T),T.mipmaps&&T.mipmaps.length>0)for(let Ae=0;Ae<T.mipmaps.length;Ae++)X(V.__webglFramebuffer[Ae],C,T,i.COLOR_ATTACHMENT0,de,Ae);else X(V.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,de,0);p(T)&&g(de),t.unbindTexture()}C.depthBuffer&&we(C)}function xe(C){let T=C.textures;for(let V=0,ne=T.length;V<ne;V++){let ce=T[V];if(p(ce)){let K=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ee=n.get(ce).__webglTexture;t.bindTexture(K,Ee),g(K),t.unbindTexture()}}}let re=[],I=[];function pe(C){if(C.samples>0){if(ee(C)===!1){let T=C.textures,V=C.width,ne=C.height,ce=i.COLOR_BUFFER_BIT,K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),de=T.length>1;if(de)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let et=n.get(T[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,V,ne,0,0,V,ne,ce,i.NEAREST),l===!0&&(re.length=0,I.length=0,re.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(re.push(K),I.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ae]);let et=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Y(C){return Math.min(r.maxSamples,C.samples)}function ee(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function $(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function _e(C,T){let V=C.colorSpace,ne=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Gt&&V!==dn&&(lt.getTransfer(V)===Mt?(ne!==zi||ce!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=w,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=q,this.rebindTextures=be,this.setupRenderTarget=G,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ee}function pM(i,e){function t(n,r=dn){let s,a=lt.getTransfer(r);if(n===Ri)return i.UNSIGNED_BYTE;if(n===sd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ad)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Im)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cm)return i.BYTE;if(n===Pm)return i.SHORT;if(n===La)return i.UNSIGNED_SHORT;if(n===rd)return i.INT;if(n===Br)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===Xa)return i.HALF_FLOAT;if(n===Lm)return i.ALPHA;if(n===Dm)return i.RGB;if(n===zi)return i.RGBA;if(n===Um)return i.LUMINANCE;if(n===Nm)return i.LUMINANCE_ALPHA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Hs)return i.RED;if(n===od)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===ld)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===pl||n===ml||n===gl||n===yl)if(a===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qh||n===eu||n===tu||n===iu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===iu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nu||n===ru||n===su)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nu||n===ru)return a===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===su)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===au||n===ou||n===lu||n===cu||n===hu||n===uu||n===du||n===fu||n===pu||n===mu||n===gu||n===yu||n===xu||n===_u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===au)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ou)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xu)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return a===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===vu||n===bu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xl)return a===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fm||n===Mu||n===Su||n===Tu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bu=class extends wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mM={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),g=this._getHandJoint(c,y);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yM=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ut,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new li({vertexShader:gM,fragmentShader:yM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends xi{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,y=new zu,p=t.getContextAttributes(),g=null,x=null,_=[],M=[],b=new He,S=null,E=new wt;E.layers.enable(1),E.viewport=new Qe;let R=new wt;R.layers.enable(2),R.viewport=new Qe;let L=[E,R],v=new Bu;v.layers.enable(1),v.layers.enable(2);let w=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let X=_[k];return X===void 0&&(X=new Ia,_[k]=X),X.getTargetRaySpace()},this.getControllerGrip=function(k){let X=_[k];return X===void 0&&(X=new Ia,_[k]=X),X.getGripSpace()},this.getHand=function(k){let X=_[k];return X===void 0&&(X=new Ia,_[k]=X),X.getHandSpace()};function P(k){let X=M.indexOf(k.inputSource);if(X===-1)return;let ie=_[X];ie!==void 0&&(ie.update(k.inputSource,k.frame,c||a),ie.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",F);for(let k=0;k<_.length;k++){let X=M[k];X!==null&&(M[k]=null,_[k].disconnect(X))}w=null,O=null,y.reset(),e.setRenderTarget(g),f=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",U),r.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),r.renderState.layers===void 0){let X={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,X),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vi(f.framebufferWidth,f.framebufferHeight,{format:zi,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let X=null,ie=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=p.stencil?Cs:Ms,ie=p.stencil?Rs:Br);let we={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(we),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Vi(d.textureWidth,d.textureHeight,{format:zi,type:Ri,depthTexture:new Ll(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function F(k){for(let X=0;X<k.removed.length;X++){let ie=k.removed[X],le=M.indexOf(ie);le>=0&&(M[le]=null,_[le].disconnect(ie))}for(let X=0;X<k.added.length;X++){let ie=k.added[X],le=M.indexOf(ie);if(le===-1){for(let be=0;be<_.length;be++)if(be>=M.length){M.push(ie),le=be;break}else if(M[be]===null){M[be]=ie,le=be;break}if(le===-1)break}let we=_[le];we&&we.connect(ie)}}let N=new D,q=new D;function z(k,X,ie){N.setFromMatrixPosition(X.matrixWorld),q.setFromMatrixPosition(ie.matrixWorld);let le=N.distanceTo(q),we=X.projectionMatrix.elements,be=ie.projectionMatrix.elements,G=we[14]/(we[10]-1),xe=we[14]/(we[10]+1),re=(we[9]+1)/we[5],I=(we[9]-1)/we[5],pe=(we[8]-1)/we[0],Y=(be[8]+1)/be[0],ee=G*pe,$=G*Y,_e=le/(-pe+Y),ye=_e*-pe;if(X.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ye),k.translateZ(_e),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),we[10]===-1)k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let C=G+_e,T=xe+_e,V=ee-ye,ne=$+(le-ye),ce=re*xe/T*C,K=I*xe/T*C;k.projectionMatrix.makePerspective(V,ne,ce,K,C,T),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Z(k,X){X===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(X.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let X=k.near,ie=k.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(ie=y.depthFar)),v.near=R.near=E.near=X,v.far=R.far=E.far=ie,(w!==v.near||O!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,O=v.far);let le=k.parent,we=v.cameras;Z(v,le);for(let be=0;be<we.length;be++)Z(we[be],le);we.length===2?z(v,E,R):v.projectionMatrix.copy(E.projectionMatrix),j(k,v,le)};function j(k,X,ie){ie===null?k.matrix.copy(X.matrixWorld):(k.matrix.copy(ie.matrixWorld),k.matrix.invert(),k.matrix.multiply(X.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(X.projectionMatrix),k.projectionMatrixInverse.copy(X.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ls*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let he=null;function ae(k,X){if(h=X.getViewerPose(c||a),m=X,h!==null){let ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let le=!1;ie.length!==v.cameras.length&&(v.cameras.length=0,le=!0);for(let be=0;be<ie.length;be++){let G=ie[be],xe=null;if(f!==null)xe=f.getViewport(G);else{let I=u.getViewSubImage(d,G);xe=I.viewport,be===0&&(e.setRenderTargetTextures(x,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(x))}let re=L[be];re===void 0&&(re=new wt,re.layers.enable(be),re.viewport=new Qe,L[be]=re),re.matrix.fromArray(G.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(G.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(xe.x,xe.y,xe.width,xe.height),be===0&&(v.matrix.copy(re.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),le===!0&&v.cameras.push(re)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){let be=u.getDepthInformation(ie[0]);be&&be.isValid&&be.texture&&y.init(e,be,r.renderState)}}for(let ie=0;ie<_.length;ie++){let le=M[ie],we=_[ie];le!==null&&we!==void 0&&we.update(le,X,c||a)}he&&he(k,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),m=null}let se=new Gm;se.setAnimationLoop(ae),this.setAnimationLoop=function(k){he=k},this.dispose=function(){}}},Ur=new _i,xM=new De;function _M(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Hm(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,x,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),y(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===oi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===oi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),_=x.envMap,M=x.envMapRotation;_&&(p.envMap.value=_,Ur.copy(M),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),p.envMapRotation.value.setFromMatrix4(xM.makeRotationFromEuler(Ur)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===oi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function y(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vM(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let M=_.program;n.uniformBlockBinding(x,M)}function c(x,_){let M=r[x.id];M===void 0&&(m(x),M=h(x),r[x.id]=M,x.addEventListener("dispose",p));let b=_.program;n.updateUBOMapping(x,b);let S=e.render.frame;s[x.id]!==S&&(d(x),s[x.id]=S)}function h(x){let _=u();x.__bindingPointIndex=_;let M=i.createBuffer(),b=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,M),M}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=r[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=M.length;S<E;S++){let R=Array.isArray(M[S])?M[S]:[M[S]];for(let L=0,v=R.length;L<v;L++){let w=R[L];if(f(w,S,L,b)===!0){let O=w.__offset,P=Array.isArray(w.value)?w.value:[w.value],U=0;for(let F=0;F<P.length;F++){let N=P[F],q=y(N);typeof N=="number"||typeof N=="boolean"?(w.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,O+U,w.__data)):N.isMatrix3?(w.__data[0]=N.elements[0],w.__data[1]=N.elements[1],w.__data[2]=N.elements[2],w.__data[3]=0,w.__data[4]=N.elements[3],w.__data[5]=N.elements[4],w.__data[6]=N.elements[5],w.__data[7]=0,w.__data[8]=N.elements[6],w.__data[9]=N.elements[7],w.__data[10]=N.elements[8],w.__data[11]=0):(N.toArray(w.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,M,b){let S=x.value,E=_+"_"+M;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let R=b[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return b[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function m(x){let _=x.uniforms,M=0,b=16;for(let E=0,R=_.length;E<R;E++){let L=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,w=L.length;v<w;v++){let O=L[v],P=Array.isArray(O.value)?O.value:[O.value];for(let U=0,F=P.length;U<F;U++){let N=P[U],q=y(N),z=M%b,Z=z%q.boundary,j=z+Z;M+=Z,j!==0&&b-j<q.storage&&(M+=b-j),O.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=q.storage}}}let S=M%b;return S>0&&(M+=b-S),x.__size=M,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function p(x){let _=x.target;_.removeEventListener("dispose",p);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function g(){for(let x in r)i.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:l,update:c,dispose:g}}var ln=class{constructor(e={}){let{canvas:t=vx(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let f=new Uint32Array(4),m=new Int32Array(4),y=null,p=null,g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=tr,this.toneMappingExposure=1;let _=this,M=!1,b=0,S=0,E=null,R=-1,L=null,v=new Qe,w=new Qe,O=null,P=new We(0),U=0,F=t.width,N=t.height,q=1,z=null,Z=null,j=new Qe(0,0,F,N),he=new Qe(0,0,F,N),ae=!1,se=new ir,k=!1,X=!1,ie=new De,le=new De,we=new D,be=new Qe,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function re(){return E===null?q:1}let I=n;function pe(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),I===null){let H="webgl2";if(I=pe(H,A),I===null)throw pe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Y,ee,$,_e,ye,C,T,V,ne,ce,K,Ee,de,Ae,et,me,Ie,fe,Oe,Me,ze,ke,at,B;function Ce(){Y=new D1(I),Y.init(),ke=new pM(I,Y),ee=new A1(I,Y,e,ke),$=new lM(I),ee.reverseDepthBuffer&&$.buffers.depth.setReversed(!0),_e=new F1(I),ye=new Zb,C=new fM(I,Y,$,ye,ee,ke,_e),T=new C1(_),V=new L1(_),ne=new Gx(I),at=new w1(I,ne),ce=new U1(I,ne,_e,at),K=new k1(I,ce,ne,_e),Oe=new O1(I,ee,C),me=new R1(ye),Ee=new jb(_,T,V,Y,ee,at,me),de=new _M(_,ye),Ae=new Kb,et=new nM(Y),fe=new T1(_,T,V,$,K,d,l),Ie=new aM(_,K,ee),B=new vM(I,_e,ee,$),Me=new E1(I,Y,_e),ze=new N1(I,Y,_e),_e.programs=Ee.programs,_.capabilities=ee,_.extensions=Y,_.properties=ye,_.renderLists=Ae,_.shadowMap=Ie,_.state=$,_.info=_e}Ce();let te=new Vu(_,I);this.xr=te,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=Y.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Y.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(F,N,!1))},this.getSize=function(A){return A.set(F,N)},this.setSize=function(A,H,J=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,N=H,t.width=Math.floor(A*q),t.height=Math.floor(H*q),J===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(F*q,N*q).floor()},this.setDrawingBufferSize=function(A,H,J){F=A,N=H,q=J,t.width=Math.floor(A*J),t.height=Math.floor(H*J),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(v)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,H,J,Q){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,H,J,Q),$.viewport(v.copy(j).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,H,J,Q){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,H,J,Q),$.scissor(w.copy(he).multiplyScalar(q).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(A){$.setScissorTest(ae=A)},this.setOpaqueSort=function(A){z=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor.apply(fe,arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha.apply(fe,arguments)},this.clear=function(A=!0,H=!0,J=!0){let Q=0;if(A){let W=!1;if(E!==null){let Se=E.texture.format;W=Se===jl||Se===ld||Se===od}if(W){let Se=E.texture.type,Fe=Se===Ri||Se===Br||Se===La||Se===Rs||Se===sd||Se===ad,Be=fe.getClearColor(),Ve=fe.getClearAlpha(),je=Be.r,$e=Be.g,Ge=Be.b;Fe?(f[0]=je,f[1]=$e,f[2]=Ge,f[3]=Ve,I.clearBufferuiv(I.COLOR,0,f)):(m[0]=je,m[1]=$e,m[2]=Ge,m[3]=Ve,I.clearBufferiv(I.COLOR,0,m))}else Q|=I.COLOR_BUFFER_BIT}H&&(Q|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),J&&(Q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Ae.dispose(),et.dispose(),ye.dispose(),T.dispose(),V.dispose(),K.dispose(),at.dispose(),B.dispose(),Ee.dispose(),te.dispose(),te.removeEventListener("sessionstart",Ar),te.removeEventListener("sessionend",Rr),Ni.stop()};function ue(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=_e.autoReset,H=Ie.enabled,J=Ie.autoUpdate,Q=Ie.needsUpdate,W=Ie.type;Ce(),_e.autoReset=A,Ie.enabled=H,Ie.autoUpdate=J,Ie.needsUpdate=Q,Ie.type=W}function Ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){let H=A.target;H.removeEventListener("dispose",rt),mt(H)}function mt(A){Qt(A),ye.remove(A)}function Qt(A){let H=ye.get(A).programs;H!==void 0&&(H.forEach(function(J){Ee.releaseProgram(J)}),A.isShaderMaterial&&Ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,J,Q,W,Se){H===null&&(H=G);let Fe=W.isMesh&&W.matrixWorld.determinant()<0,Be=gy(A,H,J,Q,W);$.setMaterial(Q,Fe);let Ve=J.index,je=1;if(Q.wireframe===!0){if(Ve=ce.getWireframeAttribute(J),Ve===void 0)return;je=2}let $e=J.drawRange,Ge=J.attributes.position,dt=$e.start*je,bt=($e.start+$e.count)*je;Se!==null&&(dt=Math.max(dt,Se.start*je),bt=Math.min(bt,(Se.start+Se.count)*je)),Ve!==null?(dt=Math.max(dt,0),bt=Math.min(bt,Ve.count)):Ge!=null&&(dt=Math.max(dt,0),bt=Math.min(bt,Ge.count));let Dt=bt-dt;if(Dt<0||Dt===1/0)return;at.setup(W,Q,Be,J,Ve);let Ti,ct=Me;if(Ve!==null&&(Ti=ne.get(Ve),ct=ze,ct.setIndex(Ti)),W.isMesh)Q.wireframe===!0?($.setLineWidth(Q.wireframeLinewidth*re()),ct.setMode(I.LINES)):ct.setMode(I.TRIANGLES);else if(W.isLine){let qe=Q.linewidth;qe===void 0&&(qe=1),$.setLineWidth(qe*re()),W.isLineSegments?ct.setMode(I.LINES):W.isLineLoop?ct.setMode(I.LINE_LOOP):ct.setMode(I.LINE_STRIP)}else W.isPoints?ct.setMode(I.POINTS):W.isSprite&&ct.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ct.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,ei=W._multiDrawCounts,ht=W._multiDrawCount,Ji=Ve?ne.get(Ve).bytesPerElement:1,rs=ye.get(Q).currentProgram.getUniforms();for(let wi=0;wi<ht;wi++)rs.setValue(I,"_gl_DrawID",wi),ct.render(qe[wi]/Ji,ei[wi])}else if(W.isInstancedMesh)ct.renderInstances(dt,Dt,W.count);else if(J.isInstancedBufferGeometry){let qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ei=Math.min(J.instanceCount,qe);ct.renderInstances(dt,Dt,ei)}else ct.render(dt,Dt)};function ot(A,H,J){A.transparent===!0&&A.side===ki&&A.forceSinglePass===!1?(A.side=oi,A.needsUpdate=!0,zo(A,H,J),A.side=pn,A.needsUpdate=!0,zo(A,H,J),A.side=ki):zo(A,H,J)}this.compile=function(A,H,J=null){J===null&&(J=A),p=et.get(J),p.init(H),x.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),A!==J&&A.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let Q=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Se=W.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){let Be=Se[Fe];ot(Be,J,W),Q.add(Be)}else ot(Se,J,W),Q.add(Se)}),x.pop(),p=null,Q},this.compileAsync=function(A,H,J=null){let Q=this.compile(A,H,J);return new Promise(W=>{function Se(){if(Q.forEach(function(Fe){ye.get(Fe).currentProgram.isReady()&&Q.delete(Fe)}),Q.size===0){W(A);return}setTimeout(Se,10)}Y.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ri=null;function Ki(A){ri&&ri(A)}function Ar(){Ni.stop()}function Rr(){Ni.start()}let Ni=new Gm;Ni.setAnimationLoop(Ki),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){ri=A,te.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},te.addEventListener("sessionstart",Ar),te.addEventListener("sessionend",Rr),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(H),H=te.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,H,E),p=et.get(A,x.length),p.init(H),x.push(p),le.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),se.setFromProjectionMatrix(le),X=this.localClippingEnabled,k=me.init(this.clippingPlanes,X),y=Ae.get(A,g.length),y.init(),g.push(y),te.enabled===!0&&te.isPresenting===!0){let Se=_.xr.getDepthSensingMesh();Se!==null&&ya(Se,H,-1/0,_.sortObjects)}ya(A,H,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(z,Z),xe=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,xe&&fe.addToRenderList(y,A),this.info.render.frame++,k===!0&&me.beginShadows();let J=p.state.shadowsArray;Ie.render(J,A,H),k===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=y.opaque,W=y.transmissive;if(p.setupLights(),H.isArrayCamera){let Se=H.cameras;if(W.length>0)for(let Fe=0,Be=Se.length;Fe<Be;Fe++){let Ve=Se[Fe];ns(Q,W,A,Ve)}xe&&fe.render(A);for(let Fe=0,Be=Se.length;Fe<Be;Fe++){let Ve=Se[Fe];ko(y,A,Ve,Ve.viewport)}}else W.length>0&&ns(Q,W,A,H),xe&&fe.render(A),ko(y,A,H);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),A.isScene===!0&&A.onAfterRender(_,A,H),at.resetDefaultState(),R=-1,L=null,x.pop(),x.length>0?(p=x[x.length-1],k===!0&&me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?y=g[g.length-1]:y=null};function ya(A,H,J,Q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){Q&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);let Fe=K.update(A),Be=A.material;Be.visible&&y.push(A,Fe,Be,J,be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){let Fe=K.update(A),Be=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),be.copy(Fe.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(Be)){let Ve=Fe.groups;for(let je=0,$e=Ve.length;je<$e;je++){let Ge=Ve[je],dt=Be[Ge.materialIndex];dt&&dt.visible&&y.push(A,Fe,dt,J,be.z,Ge)}}else Be.visible&&y.push(A,Fe,Be,J,be.z,null)}}let Se=A.children;for(let Fe=0,Be=Se.length;Fe<Be;Fe++)ya(Se[Fe],H,J,Q)}function ko(A,H,J,Q){let W=A.opaque,Se=A.transmissive,Fe=A.transparent;p.setupLightsView(J),k===!0&&me.setGlobalState(_.clippingPlanes,J),Q&&$.viewport(v.copy(Q)),W.length>0&&Bo(W,H,J),Se.length>0&&Bo(Se,H,J),Fe.length>0&&Bo(Fe,H,J),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ns(A,H,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Vi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?Xa:Ri,minFilter:fn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Se=p.state.transmissionRenderTarget[Q.id],Fe=Q.viewport||v;Se.setSize(Fe.z,Fe.w);let Be=_.getRenderTarget();_.setRenderTarget(Se),_.getClearColor(P),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),xe&&fe.render(J);let Ve=_.toneMapping;_.toneMapping=tr;let je=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),k===!0&&me.setGlobalState(_.clippingPlanes,Q),Bo(A,J,Q),C.updateMultisampleRenderTarget(Se),C.updateRenderTargetMipmap(Se),Y.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ge=0,dt=H.length;Ge<dt;Ge++){let bt=H[Ge],Dt=bt.object,Ti=bt.geometry,ct=bt.material,qe=bt.group;if(ct.side===ki&&Dt.layers.test(Q.layers)){let ei=ct.side;ct.side=oi,ct.needsUpdate=!0,sp(Dt,J,Q,Ti,ct,qe),ct.side=ei,ct.needsUpdate=!0,$e=!0}}$e===!0&&(C.updateMultisampleRenderTarget(Se),C.updateRenderTargetMipmap(Se))}_.setRenderTarget(Be),_.setClearColor(P,U),je!==void 0&&(Q.viewport=je),_.toneMapping=Ve}function Bo(A,H,J){let Q=H.isScene===!0?H.overrideMaterial:null;for(let W=0,Se=A.length;W<Se;W++){let Fe=A[W],Be=Fe.object,Ve=Fe.geometry,je=Q===null?Fe.material:Q,$e=Fe.group;Be.layers.test(J.layers)&&sp(Be,H,J,Ve,je,$e)}}function sp(A,H,J,Q,W,Se){A.onBeforeRender(_,H,J,Q,W,Se),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(_,H,J,Q,A,Se),W.transparent===!0&&W.side===ki&&W.forceSinglePass===!1?(W.side=oi,W.needsUpdate=!0,_.renderBufferDirect(J,H,Q,W,A,Se),W.side=pn,W.needsUpdate=!0,_.renderBufferDirect(J,H,Q,W,A,Se),W.side=ki):_.renderBufferDirect(J,H,Q,W,A,Se),A.onAfterRender(_,H,J,Q,W,Se)}function zo(A,H,J){H.isScene!==!0&&(H=G);let Q=ye.get(A),W=p.state.lights,Se=p.state.shadowsArray,Fe=W.state.version,Be=Ee.getParameters(A,W.state,Se,H,J),Ve=Ee.getProgramCacheKey(Be),je=Q.programs;Q.environment=A.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(A.isMeshStandardMaterial?V:T).get(A.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,je===void 0&&(A.addEventListener("dispose",rt),je=new Map,Q.programs=je);let $e=je.get(Ve);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===Fe)return op(A,Be),$e}else Be.uniforms=Ee.getUniforms(A),A.onBeforeCompile(Be,_),$e=Ee.acquireProgram(Be,Ve),je.set(Ve,$e),Q.uniforms=Be.uniforms;let Ge=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=me.uniform),op(A,Be),Q.needsLights=xy(A),Q.lightsStateVersion=Fe,Q.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=$e,Q.uniformsList=null,$e}function ap(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Ts.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function op(A,H){let J=ye.get(A);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function gy(A,H,J,Q,W){H.isScene!==!0&&(H=G),C.resetTextureUnits();let Se=H.fog,Fe=Q.isMeshStandardMaterial?H.environment:null,Be=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Gt,Ve=(Q.isMeshStandardMaterial?V:T).get(Q.envMap||Fe),je=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ge=!!J.morphAttributes.position,dt=!!J.morphAttributes.normal,bt=!!J.morphAttributes.color,Dt=tr;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Dt=_.toneMapping);let Ti=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ct=Ti!==void 0?Ti.length:0,qe=ye.get(Q),ei=p.state.lights;if(k===!0&&(X===!0||A!==L)){let Fi=A===L&&Q.id===R;me.setState(Q,A,Fi)}let ht=!1;Q.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==ei.state.version||qe.outputColorSpace!==Be||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==Ve||Q.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==me.numPlanes||qe.numIntersection!==me.numIntersection)||qe.vertexAlphas!==je||qe.vertexTangents!==$e||qe.morphTargets!==Ge||qe.morphNormals!==dt||qe.morphColors!==bt||qe.toneMapping!==Dt||qe.morphTargetsCount!==ct)&&(ht=!0):(ht=!0,qe.__version=Q.version);let Ji=qe.currentProgram;ht===!0&&(Ji=zo(Q,H,W));let rs=!1,wi=!1,oh=!1,Bt=Ji.getUniforms(),Xn=qe.uniforms;if($.useProgram(Ji.program)&&(rs=!0,wi=!0,oh=!0),Q.id!==R&&(R=Q.id,wi=!0),rs||L!==A){ee.reverseDepthBuffer?(ie.copy(A.projectionMatrix),Mx(ie),Sx(ie),Bt.setValue(I,"projectionMatrix",ie)):Bt.setValue(I,"projectionMatrix",A.projectionMatrix),Bt.setValue(I,"viewMatrix",A.matrixWorldInverse);let Fi=Bt.map.cameraPosition;Fi!==void 0&&Fi.setValue(I,we.setFromMatrixPosition(A.matrixWorld)),ee.logarithmicDepthBuffer&&Bt.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Bt.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),L!==A&&(L=A,wi=!0,oh=!0)}if(W.isSkinnedMesh){Bt.setOptional(I,W,"bindMatrix"),Bt.setOptional(I,W,"bindMatrixInverse");let Fi=W.skeleton;Fi&&(Fi.boneTexture===null&&Fi.computeBoneTexture(),Bt.setValue(I,"boneTexture",Fi.boneTexture,C))}W.isBatchedMesh&&(Bt.setOptional(I,W,"batchingTexture"),Bt.setValue(I,"batchingTexture",W._matricesTexture,C),Bt.setOptional(I,W,"batchingIdTexture"),Bt.setValue(I,"batchingIdTexture",W._indirectTexture,C),Bt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Bt.setValue(I,"batchingColorTexture",W._colorsTexture,C));let lh=J.morphAttributes;if((lh.position!==void 0||lh.normal!==void 0||lh.color!==void 0)&&Oe.update(W,J,Ji),(wi||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,Bt.setValue(I,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Xn.envMap.value=Ve,Xn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Xn.envMapIntensity.value=H.environmentIntensity),wi&&(Bt.setValue(I,"toneMappingExposure",_.toneMappingExposure),qe.needsLights&&yy(Xn,oh),Se&&Q.fog===!0&&de.refreshFogUniforms(Xn,Se),de.refreshMaterialUniforms(Xn,Q,q,N,p.state.transmissionRenderTarget[A.id]),Ts.upload(I,ap(qe),Xn,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ts.upload(I,ap(qe),Xn,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Bt.setValue(I,"center",W.center),Bt.setValue(I,"modelViewMatrix",W.modelViewMatrix),Bt.setValue(I,"normalMatrix",W.normalMatrix),Bt.setValue(I,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Fi=Q.uniformsGroups;for(let ch=0,_y=Fi.length;ch<_y;ch++){let lp=Fi[ch];B.update(lp,Ji),B.bind(lp,Ji)}}return Ji}function yy(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function xy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(A,H,J){ye.get(A.texture).__webglTexture=H,ye.get(A.depthTexture).__webglTexture=J;let Q=ye.get(A);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let J=ye.get(A);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,J=0){E=A,b=H,S=J;let Q=!0,W=null,Se=!1,Fe=!1;if(A){let Ve=ye.get(A);if(Ve.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(I.FRAMEBUFFER,null),Q=!1;else if(Ve.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Ve.__hasExternalTextures)C.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(Ve.__boundDepthTexture!==Ge){if(Ge!==null&&ye.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}let je=A.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Fe=!0);let $e=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[H])?W=$e[H][J]:W=$e[H],Se=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?W=ye.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[J]:W=$e,v.copy(A.viewport),w.copy(A.scissor),O=A.scissorTest}else v.copy(j).multiplyScalar(q).floor(),w.copy(he).multiplyScalar(q).floor(),O=ae;if($.bindFramebuffer(I.FRAMEBUFFER,W)&&Q&&$.drawBuffers(A,W),$.viewport(v),$.scissor(w),$.setScissorTest(O),Se){let Ve=ye.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ve.__webglTexture,J)}else if(Fe){let Ve=ye.get(A.texture),je=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,J||0,je)}R=-1},this.readRenderTargetPixels=function(A,H,J,Q,W,Se,Fe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be){$.bindFramebuffer(I.FRAMEBUFFER,Be);try{let Ve=A.texture,je=Ve.format,$e=Ve.type;if(!ee.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Q&&J>=0&&J<=A.height-W&&I.readPixels(H,J,Q,W,ke.convert(je),ke.convert($e),Se)}finally{let Ve=E!==null?ye.get(E).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,H,J,Q,W,Se,Fe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Be=Be[Fe]),Be){let Ve=A.texture,je=Ve.format,$e=Ve.type;if(!ee.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-Q&&J>=0&&J<=A.height-W){$.bindFramebuffer(I.FRAMEBUFFER,Be);let Ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.bufferData(I.PIXEL_PACK_BUFFER,Se.byteLength,I.STREAM_READ),I.readPixels(H,J,Q,W,ke.convert(je),ke.convert($e),0);let dt=E!==null?ye.get(E).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,dt);let bt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await bx(I,bt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Se),I.deleteBuffer(Ge),I.deleteSync(bt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,J=0){A.isTexture!==!0&&(_l("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);let Q=Math.pow(2,-J),W=Math.floor(A.image.width*Q),Se=Math.floor(A.image.height*Q),Fe=H!==null?H.x:0,Be=H!==null?H.y:0;C.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,Fe,Be,W,Se),$.unbindTexture()},this.copyTextureToTexture=function(A,H,J=null,Q=null,W=0){A.isTexture!==!0&&(_l("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,A=arguments[1],H=arguments[2],W=arguments[3]||0,J=null);let Se,Fe,Be,Ve,je,$e;J!==null?(Se=J.max.x-J.min.x,Fe=J.max.y-J.min.y,Be=J.min.x,Ve=J.min.y):(Se=A.image.width,Fe=A.image.height,Be=0,Ve=0),Q!==null?(je=Q.x,$e=Q.y):(je=0,$e=0);let Ge=ke.convert(H.format),dt=ke.convert(H.type);C.setTexture2D(H,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let bt=I.getParameter(I.UNPACK_ROW_LENGTH),Dt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ti=I.getParameter(I.UNPACK_SKIP_PIXELS),ct=I.getParameter(I.UNPACK_SKIP_ROWS),qe=I.getParameter(I.UNPACK_SKIP_IMAGES),ei=A.isCompressedTexture?A.mipmaps[W]:A.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,ei.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ei.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Be),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,W,je,$e,Se,Fe,Ge,dt,ei.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,W,je,$e,ei.width,ei.height,Ge,ei.data):I.texSubImage2D(I.TEXTURE_2D,W,je,$e,Se,Fe,Ge,dt,ei),I.pixelStorei(I.UNPACK_ROW_LENGTH,bt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ti),I.pixelStorei(I.UNPACK_SKIP_ROWS,ct),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe),W===0&&H.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(A,H,J=null,Q=null,W=0){A.isTexture!==!0&&(_l("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,Q=arguments[1]||null,A=arguments[2],H=arguments[3],W=arguments[4]||0);let Se,Fe,Be,Ve,je,$e,Ge,dt,bt,Dt=A.isCompressedTexture?A.mipmaps[W]:A.image;J!==null?(Se=J.max.x-J.min.x,Fe=J.max.y-J.min.y,Be=J.max.z-J.min.z,Ve=J.min.x,je=J.min.y,$e=J.min.z):(Se=Dt.width,Fe=Dt.height,Be=Dt.depth,Ve=0,je=0,$e=0),Q!==null?(Ge=Q.x,dt=Q.y,bt=Q.z):(Ge=0,dt=0,bt=0);let Ti=ke.convert(H.format),ct=ke.convert(H.type),qe;if(H.isData3DTexture)C.setTexture3D(H,0),qe=I.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)C.setTexture2DArray(H,0),qe=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let ei=I.getParameter(I.UNPACK_ROW_LENGTH),ht=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ji=I.getParameter(I.UNPACK_SKIP_PIXELS),rs=I.getParameter(I.UNPACK_SKIP_ROWS),wi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$e),A.isDataTexture||A.isData3DTexture?I.texSubImage3D(qe,W,Ge,dt,bt,Se,Fe,Be,Ti,ct,Dt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(qe,W,Ge,dt,bt,Se,Fe,Be,Ti,Dt.data):I.texSubImage3D(qe,W,Ge,dt,bt,Se,Fe,Be,Ti,ct,Dt),I.pixelStorei(I.UNPACK_ROW_LENGTH,ei),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ji),I.pixelStorei(I.UNPACK_SKIP_ROWS,rs),I.pixelStorei(I.UNPACK_SKIP_IMAGES,wi),W===0&&H.generateMipmaps&&I.generateMipmap(qe),$.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){b=0,S=0,E=null,$.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cd?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===$l?"display-p3":"srgb"}};var Dl=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wu,this.updateRanges=[],this.version=0,this.uuid=on()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=on()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},di=new D,ka=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=rn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=rn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=rn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=rn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=rn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var rm=new D,sm=new Qe,am=new Qe,bM=new D,om=new De,ol=new D,kh=new Zt,lm=new De,Bh=new Hi,Ul=class extends St{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fp,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new At),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingBox.expandByPoint(ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ol),this.boundingSphere.expandByPoint(ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kh.copy(this.boundingSphere),kh.applyMatrix4(r),e.ray.intersectsSphere(kh)!==!1&&(lm.copy(r).invert(),Bh.copy(e.ray).applyMatrix4(lm),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qy?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;sm.fromBufferAttribute(r.attributes.skinIndex,e),am.fromBufferAttribute(r.attributes.skinWeight,e),rm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=am.getComponent(s);if(a!==0){let o=sm.getComponent(s);om.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(bM.copy(rm).applyMatrix4(om),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ba=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dn=class extends Ut{constructor(e=null,t=1,n=1,r,s,a,o,l,c=ii,h=ii,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cm=new De,MM=new De,Nl=class i{constructor(e=[],t=[]){this.uuid=on(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:MM;cm.multiplyMatrices(o,t[s]),cm.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Dn(t,e,e,zi,Bi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new Ba),this.bones.push(a),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}},zr=class extends it{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new De,hm=new De,ll=[],um=new At,SM=new De,Sa=new St,Ta=new Zt,Fs=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,SM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new At),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),um.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(um)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Ta.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),e.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),hm.multiplyMatrices(n,_s),Sa.matrixWorld=hm,Sa.raycast(e,ll);for(let a=0,o=ll.length;a<o;a++){let l=ll[a];l.instanceId=s,l.object=this,t.push(l)}ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(r*this.count),r,this.count,Hs,Bi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Os=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fl=new D,Ol=new D,dm=new De,wa=new Hi,cl=new Zt,zh=new D,fm=new D,ks=class extends Rt{constructor(e=new Tt,t=new Os){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Fl.fromBufferAttribute(t,r-1),Ol.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Fl.distanceTo(Ol);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=s,e.ray.intersectsSphere(cl)===!1)return;dm.copy(r).invert(),wa.copy(e.ray).applyMatrix4(dm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let y=f,p=m-1;y<p;y+=c){let g=h.getX(y),x=h.getX(y+1),_=hl(this,e,wa,l,g,x);_&&t.push(_)}if(this.isLineLoop){let y=h.getX(m-1),p=h.getX(f),g=hl(this,e,wa,l,y,p);g&&t.push(g)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let y=f,p=m-1;y<p;y+=c){let g=hl(this,e,wa,l,y,y+1);g&&t.push(g)}if(this.isLineLoop){let y=hl(this,e,wa,l,m-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function hl(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Fl.fromBufferAttribute(a,r),Ol.fromBufferAttribute(a,s),t.distanceSqToSegment(Fl,Ol,zh,fm)>n)return;zh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(zh);if(!(l<e.near||l>e.far))return{distance:l,point:fm.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var pm=new D,mm=new D,za=class extends ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)pm.fromBufferAttribute(t,r),mm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+pm.distanceTo(mm);e.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},kl=class extends ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rr=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gm=new De,Hu=new Hi,ul=new Zt,dl=new D,Vr=class extends Rt{constructor(e=new Tt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;gm.copy(r).invert(),Hu.copy(e.ray).applyMatrix4(gm);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,y=f;m<y;m++){let p=c.getX(m);dl.fromBufferAttribute(u,p),ym(dl,p,l,r,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,y=f;m<y;m++)dl.fromBufferAttribute(u,m),ym(dl,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ym(i,e,t,n,r,s,a){let o=Hu.distanceSqToPoint(i);if(o<t){let l=new D;Hu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends Ut{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ha=class i extends Tt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],m=[],y=[],p=[];for(let g=0;g<=n;g++){let x=[],_=g/n,M=0;g===0&&a===0?M=.5/t:g===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(r+S*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+S*s)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),p.push(S+M,1-_),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=h[g][x+1],M=h[g][x],b=h[g+1][x],S=h[g+1][x+1];(g!==0||a>0)&&f.push(_,M,S),(g!==n-1||l<Math.PI)&&f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(y,3)),this.setAttribute("uv",new Ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bl=class extends li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sr=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=km,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pi=class extends sr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ti(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function fl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function TM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wM(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function xm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function jm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];i:{e:{let a;t:{n:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break i}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pp,endingEnd:pp}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mp:s=e,o=2*t-n;break;case gp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mp:a=e,l=2*n-t;break;case gp:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(r-t),y=m*m,p=y*m,g=-d*p+2*d*y-d*m,x=(1+d)*p+(-1.5-2*d)*y+(-.5+d)*m+1,_=(-1-f)*p+(1.5+f)*y+.5*m,M=f*p-f*y;for(let b=0;b!==o;++b)s[b]=g*a[h+b]+x*a[c+b]+_*a[l+b]+M*a[u+b];return s}},Wu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Xu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Wi=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fl(t,this.TimeBufferType),this.values=fl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fl(e.times,Array),values:fl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Is:t=this.InterpolantFactoryMethodLinear;break;case hh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Is;case this.InterpolantFactoryMethodSmooth:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&TM(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===hh,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let y=t[u+m];if(y!==t[d+m]||y!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=Is;var or=class extends Wi{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Ps;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends Wi{};zl.prototype.ValueTypeName="color";var Un=class extends Wi{};Un.prototype.ValueTypeName="number";var qu=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)yt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Nn=class extends Wi{InterpolantFactoryMethodLinear(e){return new qu(this.times,this.values,this.getValueSize(),e)}};Nn.prototype.ValueTypeName="quaternion";Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Wi{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Ps;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends Wi{};Fn.prototype.ValueTypeName="vector";var Vl=class{constructor(e="",t=-1,n=[],r=Yy){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=on(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(AM(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(Wi.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=wM(l);l=xm(l,1,h),c=xm(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Un(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,y){if(f.length!==0){let p=[],g=[];jm(f,p,g,m),p.length!==0&&y.push(new u(d,p,g))}},r=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let y=0;y<d[m].morphTargets.length;y++)f[d[m].morphTargets[y]]=-1;for(let y in f){let p=[],g=[];for(let x=0;x!==d[m].morphTargets.length;++x){let _=d[m];p.push(_.time),g.push(_.morphTarget===y?1:0)}r.push(new Un(".morphTargetInfluence["+y+"]",p,g))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(Fn,f+".position",d,"pos",r),n(Nn,f+".quaternion",d,"rot",r),n(Fn,f+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function EM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Un;case"vector":case"vector2":case"vector3":case"vector4":return Fn;case"color":return zl;case"quaternion":return Nn;case"bool":case"boolean":return or;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function AM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=EM(i.type);if(i.times===void 0){let t=[],n=[];jm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Jn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ga=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},ur=new Ga,Ii=class{constructor(e){this.manager=e!==void 0?e:ur,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rn={},Yu=class extends Error{constructor(e,t){super(e),this.response=t}},mn=class extends Ii{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Jn.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Rn[e]!==void 0){Rn[e].push({onLoad:t,onProgress:n,onError:r});return}Rn[e]=[],Rn[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Rn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,y=0,p=new ReadableStream({start(g){x();function x(){u.read().then(({done:_,value:M})=>{if(_)g.close();else{y+=M.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let S=0,E=h.length;S<E;S++){let R=h[S];R.onProgress&&R.onProgress(b)}g.enqueue(M),x()}},_=>{g.error(_)})}}});return new Response(p)}else throw new Yu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Jn.add(e,c);let h=Rn[e];delete Rn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Rn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Rn[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ju=class extends Ii{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Da("img");function l(){h(),Jn.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var cr=class extends Ii{constructor(e){super(e)}load(e,t,n,r){let s=new Ut,a=new ju(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Bs=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hr=class extends Bs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vh=new De,_m=new D,vm=new D,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_m.setFromMatrixPosition(e.matrixWorld),t.position.copy(_m),vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vm),t.updateMatrixWorld(),Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zu=class extends Wa{constructor(){super(new wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Ls*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hl=class extends Bs{constructor(e,t,n=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Zu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},bm=new De,Ea=new D,Hh=new D,$u=class extends Wa{constructor(){super(new wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ea),Hh.copy(n.position),Hh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hh),n.updateMatrixWorld(),r.makeTranslation(-Ea.x,-Ea.y,-Ea.z),bm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bm)}},Gl=class extends Bs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ku=class extends Wa{constructor(){super(new Ln(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Li=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var zs=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Jn.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Jn.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Jn.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Jn.add(e,l),s.manager.itemStart(e)}};var dd="\\[\\]\\.:\\/",RM=new RegExp("["+dd+"]","g"),fd="[^"+dd+"]",CM="[^"+dd.replace("\\.","")+"]",PM=/((?:WC+[\/:])*)/.source.replace("WC",fd),IM=/(WCOD+)?/.source.replace("WCOD",CM),LM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),DM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),UM=new RegExp("^"+PM+IM+LM+DM+"$"),NM=["material","materials","bones","map"],Ju=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(RM,"")}static parseTrackName(e){let t=UM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);NM.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Ju;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aw=new Float32Array(1);var Mm=new De,Vs=class{constructor(e,t,n=0,r=1/0){this.ray=new Hi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mm),this}intersectObject(e,t=!0,n=[]){return Qu(e,this,n,t),n.sort(Sm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Qu(e[r],this,n,t);return n.sort(Sm),n}};function Sm(i,e){return i.distance-e.distance}function Qu(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Qu(s[a],e,t,!0)}}var Wl=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ti(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Xl=class i{constructor(e,t,n,r){i.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}},Tm=new He,ql=class{constructor(e=new He(1/0,1/0),t=new He(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Gr={lat:46.8,lon:8.23},FM=6378137,Zm=.00669437999014;function $m(i,e,t=0){let n=i*Math.PI/180,r=e*Math.PI/180,s=FM/Math.sqrt(1-Zm*Math.sin(n)**2);return[(s+t)*Math.cos(n)*Math.cos(r),(s+t)*Math.cos(n)*Math.sin(r),(s*(1-Zm)+t)*Math.sin(n)]}var OM=$m(Gr.lat,Gr.lon),Xs=Gr.lat*Math.PI/180,qs=Gr.lon*Math.PI/180,kM=[Math.sin(qs),-Math.cos(qs),0],BM=[Math.cos(Xs)*Math.cos(qs),Math.cos(Xs)*Math.sin(qs),Math.sin(Xs)],zM=[-Math.sin(Xs)*Math.cos(qs),-Math.sin(Xs)*Math.sin(qs),Math.cos(Xs)],pd=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function Wr(i,e,t=0){let n=$m(i,e,t).map((r,s)=>r-OM[s]);return{x:pd(n,kM),y:pd(n,BM),z:pd(n,zM)}}var Wt=(i,e,t,n,r,s,a,o)=>({id:i,name:e,lat:t,lon:n,elevation:r,runway:s,heading:a,length:o}),vi={geneva:Wt("LSGG","Geneva Airport",46.2381,6.1089,430,"04/22",42,3900),lausanne:Wt("LSGL","Lausanne\u2013La Bl\xE9cherette",46.5453,6.6167,622,"18/36",182,875),yverdon:Wt("LSGY","Yverdon-les-Bains",46.7625,6.6139,433,"05/23",52,875),payerne:Wt("LSMP","Payerne Air Base",46.8433,6.9151,447,"05/23",52,2800),bern:Wt("LSZB","Bern Airport",46.9141,7.4972,510,"14/32",142,1730),grenchen:Wt("LSZG","Grenchen Airport",47.1816,7.4172,430,"06/24",62,1e3),lesEplatures:Wt("LSGC","Les \xC9platures",47.083,6.792,1026,"06/24",62,1200),ecuvillens:Wt("LSGE","Ecuvillens",46.755,7.076,699,"10/28",102,800),zurich:Wt("LSZH","Z\xFCrich Airport",47.4647,8.5492,432,"16/34",162,3700),emmen:Wt("LSME","Emmen Air Base",47.0922,8.305,427,"04/22",42,2500),buochs:Wt("LSZC","Buochs Airfield",46.9744,8.3969,450,"07/25",72,2e3),meiringen:Wt("LSMM","Meiringen Air Base",46.7445,8.1097,578,"10/28",102,2e3),mollis:Wt("LSMF","Mollis Airfield",47.078,9.064,448,"01/19",12,1900),altenrhein:Wt("LSZR","St. Gallen\u2013Altenrhein",47.485,9.5619,398,"10/28",102,1500),sion:Wt("LSGS","Sion Airport",46.2196,7.3268,482,"07/25",73,2e3),samedan:Wt("LSZS","Samedan Airport",46.5339,9.8839,1707,"03/21",26,1840),lugano:Wt("LSZA","Lugano Airport",46.0042,8.9103,279,"01/19",17,1415),locarno:Wt("LSZL","Locarno Airport",46.1608,8.878,198,"08/26",82,980),stStephan:Wt("LSTS","St. Stephan Airfield",46.497,7.413,1006,"14/32",142,1200),alpnach:Wt("LSMA","Alpnach Air Base",46.943,8.284,439,"02/20",22,1500)},VM=[["jura-skyguard","Jura Skyguard","lesEplatures","air-defense",47.2,6.92,"Protect the Jura training corridor from the incoming formation."],["rhone-watch","Rh\xF4ne Valley Watch","sion","air-defense",46.3,7.48,"Keep hostile aircraft away from the Rh\xF4ne valley and return to Sion."],["oberland-intercept","Oberland Intercept","meiringen","air-defense",46.66,8.21,"Intercept the formation before it reaches the high alpine pass."],["engadin-escort","Engadin Escort","samedan","escort",46.58,9.72,"Escort a friendly flight through the Engadin basin under pressure."],["tessin-shield","Tessin Shield","lugano","air-defense",46.12,8.99,"Protect the southern lake corridor from incoming aircraft."],["lake-geneva-escort","L\xE9man Escort","lausanne","escort",46.36,6.58,"Cover a friendly transport along the north shore of Lake Geneva."],["zurich-intercept","Zurich Intercept","zurich","air-defense",47.57,8.7,"Intercept the contacts before they enter the Z\xFCrich airspace training box."],["rhine-sentinel","Rhine Sentinel","altenrhein","air-defense",47.55,9.43,"Guard the eastern approach over the Rhine valley."],["fribourg-cover","Fribourg Cover","ecuvillens","escort",46.82,7.2,"Keep the formation together above the Fribourg plateau."],["lake-lucerne-watch","Lake Lucerne Watch","alpnach","air-defense",47.02,8.35,"Defend the lake and mountain corridor from a coordinated raid."],["neuchatel-strike","Neuch\xE2tel Precision","yverdon","precision-strike",46.97,6.88,"Destroy the marked training target, then return to the runway."],["bernese-escort","Bernese Oberland Escort","bern","escort",46.72,7.61,"Escort a rescue flight through the mountain foothills."],["valais-stand-off","Valais Stand-off","sion","stand-off-strike",46.31,7.62,"Strike the marked range target from standoff distance and recover at Sion."],["locarno-patrol","Locarno Lowland Patrol","locarno","air-defense",46.25,8.76,"Clear the southern lowland corridor and protect the airfield."],["high-engadin-rescue","High Engadin Rescue","samedan","escort",46.47,10.02,"Cover a rescue flight crossing the high valley; density altitude is high."],["grenchen-jura-strike","Grenchen Jura Strike","grenchen","precision-strike",47.12,7.18,"Attack the marked target west of the Jura ridge and return to Grenchen."],["payerne-air-defense","Payerne Air Defense","payerne","air-defense",46.95,6.76,"Hold the western approach and stop the raid before it reaches Payerne."],["buochs-mountain-escort","Buochs Mountain Escort","buochs","escort",46.88,8.55,"Stay with the friendly flight through narrow central alpine terrain."],["mollis-alpine-strike","Mollis Alpine Strike","mollis","stand-off-strike",47.16,9.15,"Hit the marked training site in the Glarus approach and recover at Mollis."],["geneva-lakeside-shield","Geneva Lakeside Shield","geneva","air-defense",46.34,6.02,"Protect the western lake approach and return to Geneva."]],HM=["fa-18f","f-22","f-15","su-35","su-57","rafale-c"],GM=["fa-18f","f-15","su-35s","su-57","rafale-c","mirage-2000d"],WM=[{role:"air-to-air-medium",storeId:"aim-7",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],XM=[{role:"guided-bomb",storeId:"gbu-12",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],qM=[{role:"stand-off",storeId:"agm-65",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],Km=VM.map(([i,e,t,n,r,s,a],o)=>{let l=vi[t],c=n==="precision-strike"||n==="stand-off-strike",h=n==="stand-off-strike"?qM:c?XM:WM;return{id:i,title:e,brief:a,role:n,switzerland:!0,aircraft:c?GM:HM,launch:"runway",recovery:"runway",airfield:l,runway:l.runway,target:{lat:r,lon:s},objectiveName:c?"MARKED RANGE TARGET":n==="escort"?"FRIENDLY FLIGHT":l.name.toUpperCase(),protect:c?null:n==="escort"?"flight":"airfield",loadout:h.map(u=>({...u})),bogeys:c?[1,2,3]:[1,2,o%3===0?4:3],region:t}});function Jm(i){return i.y+(i.x*i.x+i.z*i.z)/(2*6371e3)-50}var $t={"fa-18f":{name:"F/A-18F Super Hornet",asset:"boeing_fa-18f_super_hornet_-_free.glb",role:"multirole",carrier:!0,maxMach:1.8,visualType:1,flightModel:{thrust:1,turn:1,roll:1,drag:1.02,stall:51},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]},"f-22":{name:"F-22 Raptor",asset:"f-22_raptor_-_fighter_jet_-_free.glb",role:"air-superiority",carrier:!1,maxMach:2,visualType:0,flightModel:{thrust:1.22,turn:1.08,roll:1.05,drag:.96,stall:54},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","flares","cannon"]},"f-15":{name:"F-15 Eagle",asset:"mcdonnell_douglas_f-15_eagle_fighter_jet.glb",role:"air-superiority",carrier:!1,maxMach:2.5,visualType:0,flightModel:{thrust:1.18,turn:1.08,roll:1.02,drag:.98,stall:49},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]},"su-57":{name:"Sukhoi Su-57",asset:"sukhoi_su-57_felon_-_fighter_jet_-_free.glb",role:"multirole",carrier:!1,maxMach:2,visualType:0,flightModel:{thrust:1.14,turn:1.14,roll:1.08,drag:.97,stall:52},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"su-35":{name:"Sukhoi Su-35",asset:"sukhoi_su-35_-_fighter_jet_-_free.glb",role:"air-superiority",carrier:!1,maxMach:2.25,visualType:0,flightModel:{thrust:1.12,turn:1.2,roll:1.16,drag:1.01,stall:56},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"su-35s":{name:"Sukhoi Su-35S",asset:"su-35s_flanker-e_sead__russian_af_warno_mod.glb",role:"multirole-strike",carrier:!1,maxMach:2.25,visualType:0,flightModel:{thrust:1.1,turn:1.17,roll:1.14,drag:1.03,stall:57},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"rafale-c":{name:"Rafale C",asset:"rafale_c_air-to-air_2__french_af_warno_mod.glb",role:"multirole",carrier:!1,maxMach:1.8,visualType:1,flightModel:{thrust:1.06,turn:1.12,roll:1.1,drag:1,stall:49},weaponRoles:["air-to-air-medium","air-to-air-short","guided-bomb","stand-off","flares","cannon"]},"mirage-2000d":{name:"Mirage 2000D",asset:"mirage_2000d_strike_3__french_af_warno_mod.glb",role:"strike",carrier:!1,maxMach:1.4,visualType:0,flightModel:{thrust:.91,turn:.96,roll:.96,drag:1.08,stall:53},weaponRoles:["air-to-air-short","guided-bomb","unguided-bomb","stand-off","flares","cannon"]}},md=[{id:"aim-7",name:"AIM-7 Sparrow",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AIM-7 Sparrow_8"},{id:"r-77",name:"R-77",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"R-77_9"},{id:"r-27",name:"R-27",role:"air-to-air-medium",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"R-27_11"},{id:"aim-9",name:"AIM-9 Sidewinder",role:"air-to-air-short",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AIM-9 Sidewinder_12"},{id:"gbu-12",name:"GBU-12 Paveway II",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"GBU-12 Paveway II_10"},{id:"jdam",name:"JDAM",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"JDAM_1"},{id:"kab-500l",name:"KAB-500L",role:"guided-bomb",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"KAB-500L_3"},{id:"agm-65",name:"AGM-65 Maverick",role:"stand-off",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"AGM-65 Maverick_4"},{id:"kh-29",name:"Kh-29",role:"stand-off",model:"missile__bomb_collection_-_fighter_jets_-_free.glb",node:"Kh-29_2"}],YM=[{id:"deck-shield",title:"Deck Shield",brief:"Launch from the Enterprise, intercept the incoming formation before it reaches the carrier, then recover on deck.",role:"air-defense",aircraft:["fa-18f"],launch:"carrier",recovery:"carrier",loadout:[{role:"air-to-air-medium",storeId:"aim-7",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:"carrier"},{id:"runway-guard",title:"Runway Guard",brief:"Stop an inbound strike from reaching the island airfield, then return to the runway.",role:"air-defense",aircraft:["f-22","f-15","su-35","su-57"],launch:"runway",recovery:"runway",loadout:[{role:"air-to-air-medium",storeId:"r-77",count:4},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[1,2,4],protect:"airfield"},{id:"blue-water-escort",title:"Blue Water Escort",brief:"Protect the friendly flight through a layered intercept and return to the Enterprise.",role:"escort",aircraft:["fa-18f"],launch:"carrier",recovery:"carrier",loadout:[{role:"air-to-air-medium",storeId:"aim-7",count:4},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:6},{role:"cannon",rounds:480}],bogeys:[2,3,4],protect:"flight"},{id:"precision-return",title:"Precision Return",brief:"Use a compatible guided-bomb fit on the marked target, defend the route home, and land at the airfield.",role:"precision-strike",aircraft:["mirage-2000d","f-15","su-35s"],launch:"runway",recovery:"runway",loadout:[{role:"guided-bomb",storeId:"gbu-12",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:4},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:null},{id:"deep-strike",title:"Deep Strike",brief:"Hit the marked hardened site with stand-off weapons, break contact, and recover on the runway.",role:"stand-off-strike",aircraft:["mirage-2000d","su-35s","su-57"],launch:"runway",recovery:"runway",loadout:[{role:"stand-off",storeId:"kh-29",count:2},{role:"air-to-air-short",storeId:"aim-9",count:2},{role:"flares",count:4},{role:"cannon",rounds:480}],bogeys:[1,2,3],protect:null}],Ys=[...YM,...Km];function pi(i){return Ys.find(e=>e.id===i)||Ys[0]}function Qm(i){return i.aircraft.map(e=>$t[e]).filter(Boolean)}function Ql(i,e,t=md){let n=pi(i),r=$t[e];if(!r||!n.aircraft.includes(e))return{valid:!1,selected:[],missing:n.loadout.map(l=>l.role),aircraft:null};let s=[],a=[],o=new Set(["flares","cannon"]);for(let l of n.loadout){if(!r.weaponRoles.includes(l.role)){a.push(l.role);continue}if(o.has(l.role)){s.push({...l,installed:!0});continue}let c=t.find(h=>h.id===l.storeId&&h.role===l.role);c?s.push({...l,store:c}):a.push(l.role)}return{valid:a.length===0,selected:s,missing:a,aircraft:r}}function ec(i,e=1){let t=pi(i),n=Math.max(1,Math.min(3,Math.round(e)||1));return{level:n,bogeys:t.bogeys[n-1],accuracy:[.34,.48,.62][n-1],reactionDelay:[1.25,.92,.68][n-1],coordination:[.22,.48,.72][n-1]}}var vt=Math.PI,Ct=vt/180,Je=(i,e=-1,t=1)=>Math.max(e,Math.min(t,i)),nt=i=>Je(i,0,1),dr=(i,e,t)=>i+(e-i)*t,On=(i,e,t,n)=>dr(i,e,1-Math.exp(-n*t)),Ue=(i,e,t)=>new D(i,e,t),Pt=(i,e,t)=>new yt().setFromEuler(new _i(i,e,t,"YXZ")),_t=i=>Ue(0,0,-1).applyQuaternion(i);function tg(i){return(e,t)=>{let n=e/62.5+256,r=t/62.5+256,s=Math.floor(n),a=Math.floor(r);if(s<0||a<0||s>510||a>510)return 0;let o=s+512*a;return Math.max(0,dr(dr(i[o],i[o+1],n-s),dr(i[o+512],i[o+513],n-s),r-a)/8)}}function qr(i=12){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}function jM(){let i=qr(127),e=[];for(let t=0;t<118;t++){let n=i()*34e3-17e3,r=i()*34e3-17e3,s=i()*1250+1550,a=500+i()*2250;Math.abs(n)<2e3&&Math.abs(r)<6200||e.push({pos:Ue(n,s,r),w:a})}for(let[t,n,r,s]of[[2550,1960,2150,1690],[3750,2850,2510,980],[4200,1770,2210,780],[5150,-990,2640,1640],[6580,2480,2280,1320],[7510,1390,2480,980],[6460,320,2330,870],[7950,-700,2400,1730],[3880,-570,2190,1100],[2830,1030,2450,720],[6300,3280,2610,730],[3080,2850,2150,1530]])e.push({pos:Ue(t,r,n),w:s});return e}var kn=jM();function Xi(i,e,t,n,r,s=0){let a=Pt(0,r,s);return{type:i,p:Ue(e,t,n),q:a,v:_t(a).multiplyScalar(227),speed:227,power:.79,rpm:.79,g:1,pr:0,rr:0,yr:0,th:0,rounds:650,msl:2,bombs:0,flares:6,gear:!1,gun:0,ready:0,cool:0,flareCool:0,damage:0,wing:0,engine:0,tail:0,dead:!1,lock:!1,los:!0,flash:0,sweep:.25,fuel:100}}function Zs(i,e){return e.clone().sub(i.p).applyQuaternion(i.q.clone().invert())}function js(i,e,t){let n=e.clone().sub(i),r=n.length();if(r>16e3)return!1;for(let s=70/r;s<1;s+=70/r)if(t(i.x+n.x*s,i.z+n.z*s)>i.y+n.y*s)return!1;if(Math.max(i.y,e.y)>1250&&Math.min(i.y,e.y)<3600)for(let s of kn){let a=s.pos.clone().sub(i),o=nt(a.dot(n)/(r*r||1));if(a.addScaledVector(n,-o),a.y*=2,a.length()<s.w*.225)return!1}return!0}function ZM(i,e,t,n){let r=_t(i.q),s=Ue(0,1,0).applyQuaternion(i.q),a=i.v.length(),o=i.type===1,l=i.performance||{},c=l.stall||(o?47:50);i.power=Je(i.power+(e.throttle||0)*t*.55,0,1.15),i.rpm=On(i.rpm,i.power,2.4,t),i.fuel=Math.max(0,i.fuel-t*(.03+i.rpm*.07+Math.max(0,i.rpm-1)*1.3)),i.sweep=On(i.sweep,nt((a-152)/183),.95,t);let h=nt((a-c)/(i.gear?22:o?96:110)),u=(o?.55:.49)*h*Je(222/a,.58,1.15)*(l.turn||1)*(1-.55*i.tail),d=Je(e.pitch||0),f=Ue(1,0,0).applyQuaternion(i.q).y,m=-(e.roll||0)*(o?2.45:2.16)*(l.roll||1)*(.26+.74*h)+i.wing*.32,y=d*u*(d<0?.65:1)-.38*(1-h)-.035*i.tail;n&&(y+=.042*(s.y-1),Math.abs(e.roll||0)<.01&&Math.abs(f)<.19&&s.y>.65&&(m-=f*1.65)),i.pr=On(i.pr,y,5,t),i.rr=On(i.rr,m,6,t),i.yr=On(i.yr,-(e.yaw||0)*.25*h+f*(n?.105:.042)+i.engine*.033,4,t),i.q.multiply(Pt(i.pr*t,i.yr*t,i.rr*t)).normalize();let p=i.v.angleTo(r),g=_t(i.q);i.g=Je(s.y+i.pr*a/9.81,-5,10);let x=(i.fuel>0?i.rpm*24+Math.max(0,i.rpm-1)*91:0)*(l.thrust||1)*(1-Math.abs(i.engine)*.45),_=3.1+a*a*((o?304e-6:32e-5-38e-6*i.sweep)*(l.drag||1)+(i.loadoutDrag||0))+Math.abs(d)**2*(o?18:14)+p*37+i.damage*.04,M=340.3-Math.min(11e3,Math.max(0,i.p.y))*.003,b=(l.maxMach||2)*M;a=Je(a+(x-_-9.81*r.y)*t,c,b),i.v.normalize().lerp(g,1-Math.exp(-t*(3.25+3.1*h))),i.v.y-=(1-h)*t*.22,i.v.setLength(a),i.speed=a,i.p.addScaledVector(i.v,t)}var $s=20;function gd(i,e){let t=i.type?0:i.sweep*.69,n=(i.type?6.6:9.55)-2.1,r=i.type?3.87:4.06,s=Math.cos(t),a=Math.sin(t),o=2.1+n*s-r*a,l=r*s+n*a,c=h=>Ue(o*h,.27,l).applyQuaternion(i.q).add(i.p);return{t:e,left:c(-1),right:c(1),strength:nt((Math.abs(i.g)-3.4)/3.3)*nt((i.speed-85)/88)}}var yn=2,Xr=3,cn=4,ni=5;function tc(i){let e=$t[i];return{...e?.flightModel||{},maxMach:e?.maxMach||2}}function ig(i={}){let e=i.mode??Xr;return e===0&&!i.missionVersion&&(e=Xr),{...i,mode:e,missionVersion:2}}function eg(i,e,t){let n=Ue(1,0,0).applyQuaternion(i.q).y,r=Ue(0,1,0).applyQuaternion(i.q).y,s=t;for(let l=1;l<=6;l++)s=Math.max(s,e(i.p.x+i.v.x*l,i.p.z+i.v.z*l)+200);let a=Math.atan2(n,r),o=Je((s-i.p.y)*.0012,-.12,.52);return{roll:Je(a*1.65),pitch:r>.25?Je((o-_t(i.q).y)*3.9):0}}var ic=class{constructor(e={},t=()=>0){this.cfg=e,this.ground=t,this.time=0,this.effects=[],this.shots=[],this.events=[],this.seed=qr(82+(e.round||0)*17),this.n=0,this.lost=0,this.near=!1,this.until=0,this.message="",this.outcome=null,this.hits=0,this.decoys=0,this.gunHits=0,this.fin=0,this.cause="",this.lastSeen=null,this.dry=0,this.continuous=e.mode===Xr||e.mode===yn||e.mode===ni,this.wins=0,this.losses=0,this.waveStart=0,this.life=0,this.waves=1,this.kill=!1,this.initialAssist=!!e.missionId||e.mode===yn&&!e.expert&&(e.entry===1||e.entry===2)||e.mode===ni;let n=e.entry===1,r=e.entry===2,s=e.entry===3,a=e.mode===yn||e.mode===ni,o=n?145:r?4160:s?1320:1680,l=n?-240:r?4890:560,c=n?1450:r?3490:3020;if(this.a=Xi(e.air||0,l,o,c,n?-.16:r?-.13:0,n?-1.05:r?-.43:0),this.b=Xi(e.air?0:1,l+(a?35:s?7:n?90:180),o+(a?6:s?2:68),c-(a?95:s?345:n?2200:4950),a||s?0:vt),n&&!a&&this.b.p.set(285,225,-1640),r&&(this.a.q=Pt(-.46,-.13,-.43),this.a.v=_t(this.a.q).multiplyScalar(this.a.speed),this.b.p.set(4900,4090,3398),this.b.q=Pt(-.4,.28,.8),this.b.v=_t(this.b.q).multiplyScalar(260)),e.switzerland&&e.mode===ni){let u=vi[e.fieldId]||vi.payerne,d=Wr(u.lat,u.lon,0),f=this.ground(d.x,d.z);this.a=Xi(e.air||0,d.x,f+2200,d.z,Math.PI-u.heading*Ct),this.a.speed=205,this.a.v=_t(this.a.q).multiplyScalar(this.a.speed),this.a.power=.84,this.a.rpm=.84,this.b=Xi(e.air?0:1,d.x+220,f+2325,d.z+480,Math.PI-u.heading*Ct+.06),this.b.speed=203,this.b.v=_t(this.b.q).multiplyScalar(this.b.speed),this.b.power=.83,this.b.rpm=.83}if(e.missionId){this.mission=pi(e.missionId),this.phase="combat",this.missionTotal=e.bogeys||1,this.missionRemaining=this.missionTotal,this.missionKills=0;let u=this.mission.launch==="carrier",d=this.mission.switzerland,f=d?this.mission.airfield:null,m=d?Wr(f.lat,f.lon,0):null,y=d?Ue(m.x,this.ground(m.x,m.z)+14,m.z):u?Ue(3500,10,5e3):Ue(-602,this.ground(-602,2200)+12,2200),p=d?Math.PI-f.heading*Ct:0;this.a=Xi(e.air||0,y.x,y.y,y.z,p),this.a.speed=120,this.a.v=_t(this.a.q).multiplyScalar(this.a.speed),this.a.power=.82,this.a.rpm=.82,this.a.gear=!0,this.a.msl=0,this.a.bombs=0,this.a.flares=0;let g=d?Wr(this.mission.target.lat,this.mission.target.lon,0):null,x=d?Ue(g.x,this.ground(g.x,g.z)+55,g.z):null,_=d?Ue(g.x+5200,x.y+640,g.z-4800):null;this.b=d?Xi(e.air?0:1,_.x,_.y,_.z,p+vt):Xi(e.air?0:1,y.x,y.y+520,y.z-3200,vt),this.b.speed=208,this.b.v=_t(this.b.q).multiplyScalar(this.b.speed),this.b.lock=!0,this.bogeys=[this.b];let M=[[-760,-180,-680],[820,260,-1130],[1180,-110,-510]];for(let b=1;b<Math.min(this.missionTotal,4);b++){let[S,E,R]=M[b-1],L=d?_:y,v=Xi(e.air?0:1,L.x+S,L.y+(d?0:520)+E,L.z+(d?0:-3200)+R,p+vt+(b%2?.12:-.12));v.speed=202+b*4,v.v=_t(v.q).multiplyScalar(v.speed),v.lock=!0,v.modelId=b%2?"f-22":"su-35",this.bogeys.push(v)}for(let b of e.loadout||[])b.role==="air-to-air-medium"||b.role==="air-to-air-short"?this.a.msl+=b.count||0:["guided-bomb","unguided-bomb","stand-off"].includes(b.role)?this.a.bombs+=b.count||0:b.role==="flares"?this.a.flares=b.count||0:b.role==="cannon"&&(this.a.rounds=b.rounds||this.a.rounds);if(this.a.airWeaponId=(e.loadout||[]).find(b=>["air-to-air-medium","air-to-air-short"].includes(b.role)&&b.store)?.store.id||null,this.a.groundWeaponId=(e.loadout||[]).find(b=>["guided-bomb","unguided-bomb","stand-off"].includes(b.role)&&b.store)?.store.id||null,this.a.groundWeaponRole=(e.loadout||[]).find(b=>["guided-bomb","unguided-bomb","stand-off"].includes(b.role))?.role||null,this.objective=d?{name:this.mission.objectiveName||"SWISS RANGE",p:x,radius:220,defend:!["precision-strike","stand-off-strike"].includes(this.mission.role),destroyed:!1}:this.mission.role==="precision-strike"||this.mission.role==="stand-off-strike"?{name:"MARKED STRIKE SITE",p:Ue(-35,105,1245),radius:180,defend:!1,destroyed:!1}:{name:this.mission.protect==="carrier"?"USS ENTERPRISE":this.mission.protect==="airfield"?"ISLAND AIRFIELD":"FRIENDLY FLIGHT",p:u?Ue(3500,10,5e3):Ue(-602,10,1040),radius:260,defend:!0,destroyed:!1},this.recovery=d?y:u?Ue(3500,10,5e3):Ue(-602,10,1040),this.runway=d?f:null,this.b.modelId=e.airframeId==="su-35"?"f-22":"su-35",this.a.modelId=e.airframeId,this.a.stores=Object.fromEntries((e.loadout||[]).filter(b=>b.store).map(b=>[b.store.id,b.count])),this.mission.role==="escort"){let b=d?x.clone():y.clone().add(Ue(0,0,-2100));this.escort=Xi(1,b.x,Math.max(b.y+900,y.y+800),b.z,0),this.escort.center=b,this.escort.modelId="fa-18f",this.objective.p=this.escort.p}}this.bogeys||(this.bogeys=[this.b]),this.a.modelId=e.airframeId||this.a.modelId||(e.air===1?"fa-18f":"f-22"),this.a.performance=tc(this.a.modelId);for(let u of this.bogeys)u.modelId=u.modelId||e.opponentModelId||"f-22",e.switzerland&&(u.p.y=Math.max(u.p.y,t(u.p.x,u.p.z)+650)),u.performance=tc(u.modelId);let h=(e.loadout||[]).reduce((u,d)=>u+(d.count||0)*(d.role?.includes("bomb")||d.role==="stand-off"?1.6:1),0);if(this.a.loadoutDrag=h*8e-6,e.rules)for(let u of[this.a,this.b])u.flares=u.msl=0;this.armed=!!(e.missionId||r||s||a||e.open),this.dist=this.a.p.distanceTo(this.b.p),this.b.lock=!a,this.a.lock=!!e.auto,this.tip(e.missionId?`LAUNCH   /   ${this.mission.title.toUpperCase()}`:a?"FORMATION   /   FREE FLIGHT":s?"PURSUIT   /   WEAPONS LIVE":r?"DIVE   /   WEAPONS LIVE":n?"LOW PASS   /   WATCH ALTITUDE":"MERGE   /   LOCK TARGET",2.4)}tip(e,t=1.5){this.message=e,this.until=this.time+t}emit(e,t=0){this.events.push([e,t])}toggle(){this.a.lock?(this.a.lock=!1,this.tip("TARGET RELEASED",.7)):this.a.los&&!this.b.dead?(this.a.lock=!0,this.emit("lock"),this.tip("VISUAL LOCK",.7)):this.tip("NO VISUAL")}nextTarget(){let e=this.bogeys.filter(n=>!n.dead);if(e.length<2)return this.tip("NO OTHER CONTACT",.8),!1;let t=e.indexOf(this.b);return this.b=e[(t+1)%e.length],this.dist=this.a.p.distanceTo(this.b.p),this.a.los=js(this.a.p,this.b.p,this.ground),this.a.lock=this.a.los,this.a.ready=0,this.tip("TARGET "+(e.indexOf(this.b)+1)+" / "+e.length,.8),this.emit("lock"),!0}flare(e){if(!(e.dead||e.flareCool>0)){if(e.flares===0){e===this.a&&this.tip("NO FLARES");return}e.flares--,e.flareCool=.65,this.emit("flare",e===this.b);for(let t=-3;t<=3;t+=2){let n=Ue(t*13,-12-this.seed()*20,38+25*this.seed()).applyQuaternion(e.q).addScaledVector(e.v,.55);this.fx("flare",e.p.clone().addScaledVector(_t(e.q),-6),n,2.4,1.2)}for(let t of this.shots)t.rocket&&!t.groundStrike&&t.a!==e&&(!t.targetPlane||t.targetPlane===e)&&!t.decoy&&t.p.distanceTo(e.p)<3e3&&this.seed()<.78&&(t.decoy=this.effects[this.effects.length-1],this.decoys++,e===this.a&&this.tip("MISSILE DIVERTED"))}}fx(e,t,n,r,s){let a={kind:e,p:t.clone(),v:n,life:r,max:r,size:s};return this.effects.push(a),a}dropBomb(e){if(e.dead||e.bombs<=0||this.phase==="recovery")return e===this.a&&this.tip(e.bombs<=0?"NO STRIKE STORES":"STRIKE COMPLETE"),!1;e.bombs--,e.stores?.[e.groundWeaponId]&&e.stores[e.groundWeaponId]--;let t=Ue(0,-1.1,2.4).applyQuaternion(e.q).add(e.p),n=e.groundWeaponRole==="stand-off";return this.shots.push({a:e,p:t,v:e.v.clone(),life:n?24:45,bomb:!n,groundStrike:n,rocket:n,guided:!0,target:this.objective?.p?.clone(),storeId:e.groundWeaponId}),this.emit("launch",e===this.b),e===this.a&&this.tip((n?"STAND-OFF MISSILE AWAY":"BOMB AWAY")+"   /   "+e.bombs+" REMAINING"),!0}toggleGear(e=this.a){return e.gear=!e.gear,e===this.a&&this.tip(e.gear?"LANDING GEAR DOWN":"LANDING GEAR UP",.8),e.gear}launch(e){if(e.dead)return;if(e.ready<1||e.msl<1||e.cool>0||!this.armed||!e.lock){e===this.a&&this.tip(e.msl?this.armed?e.lock?e.cool>0?"CYCLING":"ACQUIRE IN FORWARD SIGHT":"LOCK A TARGET":"HOLD UNTIL MERGE":"MISSILES EMPTY");return}e.msl--,e.ready=0,e.cool=2;let t=e===this.a?this.b:this.a,n=e===this.a?this.cfg.loadout?.find(s=>s.role.startsWith("air-to-air")&&e.stores?.[s.store?.id]>0):null;n&&e.stores[n.store.id]--;let r=Ue(e.msl?-3:3,-1,-2).applyQuaternion(e.q).add(e.p);this.shots.push({a:e,p:r,v:_t(e.q).multiplyScalar(e.speed+160),life:9,rocket:!0,targetPlane:t,storeId:n?.store?.id||e.airWeaponId||(e.modelId?.startsWith("su-")?"r-77":"aim-9")}),this.emit("launch",e===this.b),e===this.a&&this.tip("MISSILE AWAY")}fire(e,t){if(e.dead||e.gun>0||e.rounds<=0)return;e.rounds--,e.gun=.025,e.flash=.052;let n=_t(e.q),r=e.p.clone().addScaledVector(n,10);n.x+=(this.seed()-.5)*.009,n.y+=(this.seed()-.5)*.009,n.z+=(this.seed()-.5)*.009,this.shots.push({p:r,v:n.multiplyScalar(990).add(e.v),a:e,life:2.1,targetPlane:e===this.a?this.b:this.a,rocket:!1,tracer:e.rounds%3===0}),e.rounds%3===0&&this.emit("gun",e===this.b)}hurt(e,t,n){if(e.dead)return;let r=e===this.a;!r&&(n==="Cannon"||n==="Missile")&&(e.hitByPlayer=!0,this.hits++,n==="Cannon"&&this.gunHits++,this.tip("HIT   /   "+n.toUpperCase(),.45)),e.damage+=t;let s=this.seed();if(s<.32?e.tail=1:s<.64?e.wing=this.seed()<.5?-1:1:e.engine=this.seed()<.5?-1:1,r&&(this.emit("hit"),this.tip(e.engine?"ENGINE FIRE":e.wing?"WING DAMAGE":"STABILIZER HIT")),e.damage>=100){e.dead=!0,this.emit("boom",!r),this.cause=n,r||(this.kill=!!e.hitByPlayer&&["Cannon","Missile","Engine fire"].includes(n)),this.fx("boom",e.p,e.v.clone().multiplyScalar(.38),1.6,45);for(let a=0;a<18;a++)this.fx("spark",e.p,Ue(this.seed()-.5,this.seed()-.5,this.seed()-.5).multiplyScalar(120).addScaledVector(e.v,.4),1.1+this.seed(),3)}}ai(e){let{a:t,b:n,time:r,dist:s,cfg:a}=this,o=a.level??1;if(a.mode===yn||a.mode===ni)return eg(n,this.ground,Math.max(800,t.p.y+75));r-=this.waveStart;let l=this.objective?.defend&&this.phase==="combat"?this.objective.p.clone():t.p.clone().addScaledVector(t.v.clone().sub(n.v),Math.min(1,s/1060)),c=this.cfg.coordination||0;if(this.cfg.missionId&&this.b!==this.bogeys[0]&&c){let b=this.bogeys.indexOf(this.b)%2?1:-1;l.add(Ue(b*c*250,c*70,b*c*90))}n.los||this.objective?.defend||this.cfg.missionId&&s>16e3?this.lastSeen=l.clone():l=this.lastSeen?.clone()||n.p.clone().add(n.v);let h=0;for(let b=1;b<=5;b++)h=Math.max(h,this.ground(n.p.x+n.v.x*b,n.p.z+n.v.z*b)+260-n.p.y-n.v.y*b*(n.v.y<0?1.04:.65));let u=this.shots.find(b=>b.rocket&&b.targetPlane===n&&!b.decoy);u&&u.life<8.5&&u.p.distanceTo(n.p)<1100&&this.n%23===0&&n.flareCool<=0&&this.seed()<[.07,.23,.47][o]&&this.flare(n);let d=Zs(n,l),f=Math.atan2(d.x,-d.z),m=Math.atan2(d.y,Math.hypot(d.x,d.z)),y=Ue(1,0,0).applyQuaternion(n.q).y,p=Ue(0,1,0).applyQuaternion(n.q).y,g=Je(f*2.15+y*1.2),x=Je(m*3.1+Math.abs(f)*.52);if(Math.abs(f)>1.3&&(g=Je(Math.atan2(d.x,d.y)*1.65),x=.94),s<330&&-d.z>0&&Math.abs(f)<.35&&(g=.67,x=.47),(!this.armed&&s>700||a.entry===3&&r<2.8)&&(x=0,g=0),u&&u.p.distanceTo(n.p)<1600&&(g=Math.cos(r)*.55,x=.83),h>0){let b=Math.atan2(y,p),S=Math.hypot(y,p)<.22;return{roll:S?0:Je(b*1.8),pitch:S||Math.abs(b)<1.17?Je(.22+h/340):0,yaw:0,throttle:Je((.9-n.power)*8)}}n.p.y>7200&&(x=p>0?-.3:.4);let _=this.cfg.accuracy??[.34,.48,.62][o],M=this.cfg.reactionDelay??[1.25,.92,.68][o];return n.los&&r>3&&s<1320&&d.z<0&&Math.hypot(d.x,d.y)<Math.max(14,s*.057)&&Math.sin(r*5)>.22-o*.28&&this.seed()<Math.min(.92,_*1.45)&&this.fire(n,e),n.ready>=1&&r>[16,12,8][o]-M&&s>500&&this.n%41===0&&this.seed()<.23+o*.24&&this.launch(n),{roll:g*(.68+o*.14),pitch:x*(.73+o*.13),yaw:Je(f*1.7),throttle:Je(((s>1600?1.08:.865)-n.power)*8)}}reinforce(){let e=this.cfg.mode===yn||this.cfg.mode===ni,t=this.a.dead,n=this.b.dead;if(this.shots=[],this.effects=[],this.lastSeen=null,this.lost=0,this.near=!1,this.fin=0,this.dry=0,this.waveStart=this.time,this.waves++,t){this.life++,this.losses++;let u=this.a.modelId;if(this.cfg.switzerland){let d=vi[this.cfg.fieldId]||vi.payerne,f=Wr(d.lat,d.lon,0);this.a=Xi(this.a.type,f.x,this.ground(f.x,f.z)+2200,f.z,Math.PI-d.heading*Ct)}else this.a=Xi(this.a.type,560,1680,3020,0);this.a.modelId=u,this.a.performance=tc(u)}!e&&n&&this.kill&&this.wins++,this.kill=!1;let r=this.a,s=_t(r.q),a=Math.atan2(-s.x,-s.z),o=Ue(e?110:260,0,e?-260:-2850).applyQuaternion(Pt(0,a,0)),l=r.p.x+o.x,c=r.p.z+o.z,h=Math.max(r.p.y+(e?35:100),this.ground(l,c)+420);if(this.b=Xi(this.b.type,l,h,c,e?a:a+vt),this.b.modelId=this.cfg.missionId?"su-35":this.cfg.opponentModelId||"f-22",this.b.performance=tc(this.b.modelId),this.bogeys=[this.b],this.continuous&&!t&&!this.cfg.rules&&(r.msl=2,r.flares=6,r.cool=0,r.flareCool=0),this.b.lock=!e,this.dist=r.p.distanceTo(this.b.p),r.los=this.b.los=js(r.p,this.b.p,this.ground),r.lock=!!(this.cfg.auto&&r.los),r.ready=0,this.cfg.rules)for(let u of[r,this.b])u.flares=u.msl=0;this.armed=e||!!this.cfg.open,this.tip(e?t?"BACK IN FLIGHT":"FORMATION REJOINED":(t?"BACK IN FLIGHT":"NEW OPPONENT")+"   /   "+this.wins+" \u2013 "+this.losses,2.1),this.cause=""}canRecover(e=this.a){if(!this.cfg.missionId||this.phase!=="recovery"||!e.gear||e.dead||e.v.y<-14||e.v.y>4||Ue(0,1,0).applyQuaternion(e.q).y<.85)return!1;let t=this.mission.recovery==="carrier",n=t?this.recovery.y:this.ground(this.recovery.x,this.recovery.z),r=e.p.x-this.recovery.x,s=e.p.z-this.recovery.z,a=e.p.y-n,o=_t(e.q);if(this.runway){let l=this.runway.heading*Ct,c=Ue(-Math.sin(l),0,Math.cos(l)),h=r*c.z-s*c.x,u=r*c.x+s*c.z;return Math.abs(h)<Math.min(42,this.runway.width||42)&&Math.abs(u)<this.runway.length*.5+80&&a>=-1&&a<8&&e.speed>45&&e.speed<115&&Math.abs(o.dot(c))>.85}return r=Math.abs(r),s=Math.abs(s),r<(t?35:45)&&s<(t?145:1050)&&a>=-1&&a<(t?14:8)&&e.speed>45&&e.speed<(t?95:115)&&o.z<-.42&&Math.abs(o.x)<.42}step(e,t={}){if(this.outcome)return;this.time+=e,this.n++;let{a:n,b:r}=this;if(this.dist=n.p.distanceTo(r.p),this.escort){let l=this.escort,c=l.center,h=this.time*.075;l.p.x=c.x+1800*Math.sin(h),l.p.z=c.z+1800*(Math.cos(h)-1),l.p.y=Math.max(c.y+900,this.ground(l.p.x,l.p.z)+500),l.q=Pt(0,h-vt/2,-.28)}else if(this.cfg.switzerland&&this.objective){let l=this.objective.p;l.y=this.ground(l.x,l.z)+55}if(this.n%6===1){for(let l of this.bogeys)l.los=!n.dead&&!l.dead&&js(n.p,l.p,this.ground);n.los=!n.dead&&!r.dead&&js(n.p,r.p,this.ground)}n.los?this.lost=0:(this.lost+=e,this.lost>1&&n.lock&&(n.lock=!1,this.tip("VISUAL LOST"))),(r.dead||n.dead)&&(n.lock=!1),this.armed||(this.dist<500&&(this.near=!0),(this.time-this.waveStart>15||this.near&&Zs(n,r.p).z>0)&&(this.armed=!0,this.cfg.rules||this.tip("MISSILES LIVE")));for(let l of[n,...this.bogeys]){l.cool-=e,l.gun-=e,l.flash-=e,l.flareCool-=e;let c=l===n?r:n,h=l.p.distanceTo(c.p),u=_t(l.q).angleTo(c.p.clone().sub(l.p)),d=l.lock&&l.msl&&l.los&&this.armed&&l.cool<=0&&u<.34&&h<5300&&h>75&&!c.dead,f=l.ready;l.ready=d?nt(l.ready+e*1.55):0,l===n&&l.ready===1&&f<1&&this.emit("ready")}this.initialAssist&&(t.roll||t.pitch||t.yaw||this.time>5||this.life?this.initialAssist=!1:t={...t,...eg(n,this.ground,this.cfg.missionId?this.recovery.y+450:this.cfg.mode===ni?n.p.y:this.cfg.entry===2?3650:350)}),this.continuous&&n.rounds===0&&!n.dead&&(n.reload=(n.reload??2.5)-e,n.reload<=0&&(n.rounds=650,n.reload=void 0,this.tip("CANNON READY",.75))),t.fire&&this.fire(n,e),t.bomb&&this.dropBomb(n);let s=r.dead?{}:this.ai(e),a=new Map([[r,s]]);if(this.cfg.missionId&&this.bogeys.length>1){let l=this.b,c=this.dist,h=this.lastSeen;for(let u of this.bogeys)u!==l&&!u.dead&&(this.b=u,this.dist=n.p.distanceTo(u.p),this.lastSeen=u.lastSeen||null,a.set(u,this.ai(e)),u.lastSeen=this.lastSeen);this.b=l,this.dist=c,this.lastSeen=h}for(let l of[n,...this.bogeys]){if(l.dead){l.v.y-=e*23,l.p.addScaledVector(l.v,e),l.q.multiply(Pt(0,0,e));continue}if(ZM(l,l===n?t:a.get(l)||s,e,l!==n||!this.cfg.expert),this.n%4===0&&(Math.abs(l.g)>3.4||l.wake)){let c=gd(l,this.time);l.wake=[c,...(l.wake||[]).slice(0,$s-1)],l.wake.some(h=>h.strength>0)||(l.wake=null)}l===n&&this.cfg.missionId&&this.canRecover(l)?(this.outcome="Mission complete",this.cause=this.mission.recovery==="carrier"?"Arrested carrier landing":"Runway landing secured",this.emit("land")):l.p.y<this.ground(l.p.x,l.p.z)+2?this.hurt(l,110,"Terrain"):!this.cfg.switzerland&&l.p.y<102&&Math.abs(l.p.x+35)<19&&Math.abs(l.p.z-1245)<39&&this.hurt(l,110,"Hotel impact"),l.engine&&this.n%5===0&&this.fx("smoke",l.p,Ue(0,4,0),3,8),l.engine&&(l.damage+=e*.32),l.damage>=100&&this.hurt(l,1,"Engine fire")}for(let l of this.bogeys)n.p.distanceTo(l.p)<10&&!n.dead&&!l.dead&&(this.hurt(n,120,"Collision"),this.hurt(l,120,"Collision"));for(let l of this.shots){let c=l.bomb||l.groundStrike?null:l.targetPlane||(l.a===n?r:n);if(l.life-=e,l.rocket){l.groundStrike&&this.objective&&(l.target.copy(this.objective.p),l.target.y=this.ground(l.target.x,l.target.z));let m=l.decoy?.p||l.target||c?.p,y=m.clone().sub(l.p),p=l.v.length();if(l.life>0&&(l.decoy||l.groundStrike||c&&!c.dead&&(l.a===n?c.los:l.a.los))&&l.v.angleTo(y)<1.9){!l.decoy&&!l.groundStrike&&c&&y.addScaledVector(c.v,Math.min(1.15,y.length()/Math.max(p,300))*.86);let g=new yt().setFromUnitVectors(l.v.clone().normalize(),y.normalize()),x=new yt().rotateTowards(g,e*1.72);l.v.applyQuaternion(x)}l.v.setLength(Math.min(810,p+275*e)),this.n%3===0&&this.fx("trail",l.p,Ue(0,1,0),1.55,3.8),l.decoy&&(l.decoy.life<0||y.length()<30)&&(l.life=0,this.fx("boom",l.p,Ue(),.42,12))}else if(l.bomb){if(l.guided&&l.target){let m=Math.max(0,l.p.y-this.ground(l.target.x,l.target.z)),y=Math.max(.1,(l.v.y+Math.sqrt(l.v.y*l.v.y+19.62*m))/9.81),p=l.target.clone().sub(l.p).divideScalar(y).sub(l.v);p.y=0,l.v.add(p.clampLength(0,38*e))}l.v.y-=9.81*e}else l.v.y-=9.81*e;let h=l.v.clone().multiplyScalar(e),u=c?c.p.clone().sub(l.p):Ue(),d=c?u.clone().addScaledVector(h,-nt(u.dot(h)/(h.lengthSq()||1))).length():1/0;if(l.p.add(h),(l.bomb||l.groundStrike)&&(l.p.y<=this.ground(l.p.x,l.p.z)+1||l.groundStrike&&l.target.distanceTo(l.p)<12)){l.life=0,this.fx("boom",l.p,Ue(0,20,0),1.3,42);let m=this.objective,y=m?Math.hypot(l.p.x-m.p.x,l.p.z-m.p.z):1/0;m&&!m.defend&&!m.destroyed&&y<=m.radius?(m.destroyed=!0,this.tip("STRIKE CONFIRMED   /   TARGET DESTROYED",2.2),this.emit("boom",!0)):l.a===this.a&&this.tip("STRIKE MISS   /   "+Math.round(y)+" M",1.2);continue}let f=l.rocket?d<17||d<27&&u.dot(h)<=h.lengthSq():d<10;c&&!c.dead&&!l.decoy&&f&&(l.life=0,this.hurt(c,l.rocket?d<17?108:72:18,l.rocket?"Missile":"Cannon"),this.fx("boom",l.p,c.v.clone(),.25,4)),l.p.y<this.ground(l.p.x,l.p.z)&&(l.life=0)}this.shots=this.shots.filter(l=>l.life>0);for(let l of this.effects)l.life-=e,l.p.addScaledVector(l.v,e),l.kind==="flare"&&(l.v.multiplyScalar(1-.8*e),l.v.y-=e*10);if(this.effects=this.effects.filter(l=>l.life>0),this.cfg.missionId){if(this.a.dead){this.fin+=e,this.fin>=2&&(this.outcome="Aircraft lost",this.cause=this.cause||"Aircraft lost");return}for(let h of this.bogeys)h.dead&&!h.missionCounted&&(h.missionCounted=!0,h.hitByPlayer&&(this.missionKills++,this.wins++));let l=this.bogeys.filter(h=>!h.dead);if(this.missionRemaining=l.length,this.b.dead&&l.length&&(this.b=l[0],this.dist=this.a.p.distanceTo(this.b.p),this.a.lock=!1,this.a.ready=0,this.tip("NEW CONTACT   /   "+this.missionRemaining+" REMAIN",1.8)),this.phase==="recovery")return;if(this.objective?.defend&&l.some(h=>h.p.distanceTo(this.objective.p)<this.objective.radius)){this.objective.failed=!0,this.outcome="Mission failed",this.cause=this.objective.name+" breached";return}(this.objective.defend?!l.length:this.objective.destroyed)?(this.phase="recovery",this.fin=0,this.a.lock=!1,this.tip("RTB   /   LOWER GEAR TO LAND",3.2)):!this.objective.defend&&!n.bombs&&!this.shots.some(h=>h.bomb||h.groundStrike)&&(this.outcome="Mission failed",this.cause="Strike stores exhausted \xB7 target intact");return}let o=r.dead&&!this.kill&&!n.dead;if(this.continuous||o){(n.dead||r.dead)&&(!this.fin&&o&&this.cfg.mode!==yn&&this.tip("OPPONENT CRASHED   /   NO KILL",1.8),!this.fin&&n.dead&&this.tip(this.cause.toUpperCase()+"   /   RESPAWNING",1.8),this.fin+=e,this.fin>=2&&this.reinforce());return}n.dead||r.dead?(this.fin+=e,this.fin>=2&&(this.outcome=n.dead&&r.dead?"Draw":n.dead?"Aircraft lost":this.kill?"Victory":"Draw")):this.cfg.mode!==2&&(n.rounds+r.rounds+n.msl+r.msl===0&&!this.shots.length&&(this.dry+=e),(this.time>=360||this.dry>=10)&&(this.outcome="Draw"))}};var ng=`
uniform sampler2D weatherShadowMap;uniform vec3 weatherPage;
vec3 weatherGroundShade(vec3 ws){
 vec2 uv=(ws.xz-ws.y*vec2(1.27365,-.47804)-weatherPage.xy)/max(1.,weatherPage.z);
 float edge=1.-smoothstep(.39,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
 float cn=texture(weatherShadowMap,uv).r*edge*(1.-smoothstep(2400.,4250.,ws.y));
 return 1.-cn*vec3(.43,.35,.25);
}`,rg=Object.freeze([.754,.592,-.283]),nc=`
const vec3 visualSun=vec3(.754,.592,-.283);
vec3 visualHorizon(vec3 n){
 float f=max(0.,dot(n,visualSun));
 return mix(vec3(.684,.812,.927),vec3(.99,.934,.836),.80*pow(f,4.));
}
vec3 visualSkyBase(vec3 n, sampler2D skyMap, float altitude){
 float y=clamp(n.y,0.,1.),a=smoothstep(1600.,10900.,altitude);
 vec3 zenith=mix(vec3(.128,.398,.703),vec3(.060,.228,.495),a);
 vec3 h=visualHorizon(n);
 vec3 c=mix(h,zenith,1.-exp(-2.48*y));
 float u=.5+atan(n.x,-n.z)*.15915494;
 vec2 st=vec2(.015+u*.97,.026+(1.-y)*.176);
 float g=textureLod(skyMap,st,0.).r;
 if(u<.045||u>.955)g=mix(g,textureLod(skyMap,vec2(1.-st.x,st.y),0.).r,.5*(1.-smoothstep(0.,.045,min(u,1.-u))));
 float w=smoothstep(.098,.57,g)*.35*smoothstep(.03,.22,y)*(1.-smoothstep(.85,1.,y))*(1.-.75*a);
 return mix(c,vec3(.84,.893,.952),w);
}
vec3 visualSky(vec3 n,sampler2D skyMap,float altitude){
 vec3 c=visualSkyBase(n,skyMap,altitude);
 float l=max(0.,dot(n,visualSun));
 return c+vec3(1.,.89,.72)*(.13*pow(l,15.)+.23*pow(l,211.)+1.12*pow(l,4620.));
}
`,Nt=72,Ft=36,Kt=72,ci=3,_d=.754/.592,vd=-.283/.592,yd=i=>i*i*(3-2*i),xd;function $a(){if(xd)return xd;let i=l=>Math.min(1,Math.max(0,l)),e=719,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=Float32Array.from({length:32768},()=>t()-.5);function r(l,c,h){let u=Math.floor(l),d=Math.floor(c),f=Math.floor(h),m=yd(l-u),y=yd(c-d),p=yd(h-f),g=u&31,x=u+1&31,_=(d&31)*32,M=(d+1&31)*32,b=(f&31)*1024,S=(f+1&31)*1024;return((n[g+_+b]*(1-m)+n[x+_+b]*m)*(1-y)+(n[g+M+b]*(1-m)+n[x+M+b]*m)*y)*(1-p)+((n[g+_+S]*(1-m)+n[x+_+S]*m)*(1-y)+(n[g+M+S]*(1-m)+n[x+M+S]*m)*y)*p}let s=new Uint8Array(Nt*Ft*Kt*ci*2),a=[],o=Nt*Ft;for(let l=0;l<ci;l++){let c=l*o*Kt,h=[],u=[{spread:1,depth:.86,top:.5,base:.17},{spread:.92,depth:1,top:.63,base:.15},{spread:1.15,depth:1.06,top:.43,base:.22}][l];h.push([.47,u.top,.52,.136],[.53,.35,.45,.154]);for(let m=0;m<11;m++){let y=m*2.39996+l*.85,p=.19+.13*t();h.push([.5+Math.cos(y)*p*u.spread,.3+t()*.21,.5+Math.sin(y)*p*u.depth,.045+.036*t()])}for(let m=0;m<29;m++){let y=t()*6.283,p=.09+.31*t(),g=.5+p*Math.cos(y)*u.spread,x=.5+p*Math.sin(y)*u.depth,_=.25+t()*(u.top+.08-.81*p);h.push([g,_,x,.045+t()*(.156-.25*p)])}let d=new Float32Array(o*Kt),f=new Float32Array(12544);for(let m=1;m<Kt-1;m++)for(let y=2;y<Ft-1;y++)for(let p=1;p<Nt-1;p++){let g=p/Nt,x=y/Ft,_=m/Kt,M=-1;for(let N=0;N<h.length;N++){let q=h[N],z=g-q[0],Z=(x-q[1])*.58,j=_-q[2];M=Math.max(M,q[3]-Math.sqrt(z*z+Z*Z+j*j))}if(M<-.1)continue;let b=p+Nt*y+o*m,S=g*5+l*7,E=x*2.7,R=_*5,L=.42*r(S*.86+7,E*.91,R*.86-4),v=.155*r(S+L,E,R-L)+.105*r(2.23*S,2.38*E,2.23*R)+.073*r(S*5,E*5,R*5),w=.078*(Math.abs(r(S*8.2,E*8.2,R*8.2))+.48*Math.abs(r(S*14,E*14,R*14))),O=Math.min(M+v-w,(x-u.base)*.48+v*.36,(.88-x)*.51+v*.52),P=i((O+.022)*13)*i(Math.min(g,1-g,_,1-_,x,1-x)*7.5)**1.5;d[b]=P,s[(c+b)*2]=Math.round(255*P);let U=Math.round(p+20-(y-18)*_d),F=Math.round(m+20-(y-18)*vd);U>=0&&U<112&&F>=0&&F<112&&(f[U+F*112]+=P*.16)}for(let m=0;m<Kt;m++)for(let y=0;y<Ft;y++)for(let p=0;p<Nt;p++){let g=0;for(let x=1;y+x<Ft;x+=1+(x>>3)){let _=Math.round(p+x*_d),M=Math.round(m+x*vd);if(_<0||_>=Nt||M<0||M>=Kt)break;g+=d[_+Nt*(y+x)+o*M]*(1+(x>>3))}s[2*(c+p+y*Nt+m*o)+1]=Math.round(255*Math.exp(-.331*g))}a.push(f)}return xd={pixels:s,maps:a}}var rc=`precision highp float;
uniform vec4 rect;
uniform mat3 toWorld;
uniform vec2 lens;
out vec3 direction;
void main(){
 vec2 uv=vec2(gl_VertexID%2,gl_VertexID/2);
 vec2 p=mix(rect.xy,rect.zw,uv);
 direction=toWorld*vec3(p/lens,-1.);
 gl_Position=vec4(p,0.,1.);
}`,sc=`precision highp float;
precision highp sampler3D;
in vec3 direction;
uniform sampler3D volume;
uniform vec4 cloud;
uniform vec4 style; // variant, visibility, sampling budget, perpendicular shape factor
uniform vec3 depthCodec; // near, far, encoding: 0=island, 1=perspective, 2=logarithmic

out vec4 result;
void main(){
 vec3 n=normalize(direction);
 const vec2 side=vec2(.351394,.936228);float aShape=1./style.w-1.;
 vec2 hd=.5*(abs(vec2(1.)+aShape*side*side)+abs(aShape*side.x*side.y));
 vec3 h=vec3(hd.x,.25,hd.y),inv=1./(n+vec3(1e-7));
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
  // Compress/mirror only PERPENDICULAR to sunlight: outgoing sun rays still see the baked light direction.
  vec2 xz=p.xz+side*dot(p.xz,side)*(style.w-1.);
  vec2 uv=xz+.5;
  if(any(lessThanEqual(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.)))){p+=dt*n;continue;}
  // The variants touch in a single 3D atlas; stay within the padded voxel centers of this one.
  vec3 tc=vec3(uv.x,p.y*2.+.5,(clamp(uv.y,.5/72.,1.-.5/72.)+style.x)/3.);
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
 float f=depthCodec.y,q=depthCodec.x;
 if(depthCodec.z<.5)gl_FragDepth=.9999995-.8/z;
 else if(depthCodec.z>1.5)gl_FragDepth=log2(1.+z)/log2(1.+f);
 else gl_FragDepth=f/(f-q)-f*q/((f-q)*z);
 // Warm direct sunlight and a cooler sky-filled underside. The powder term
 // approximates multiple scattering, avoiding both black cores and clipped white blobs.
 float up=ambient/alpha,lit=sun/alpha,dense=powder/alpha;
 vec3 c=mix(vec3(.341,.402,.491),vec3(.619,.696,.782),up);
 c+=vec3(.127,.141,.157)*dense;
 c+=vec3(.545,.516,.455)*lit*(.91+.37*forwardScatter+.09*backScatter);
 c+=vec3(.10,.075,.04)*forwardScatter*(1.-dense);
 vec3 horizon=mix(vec3(.684,.812,.927),vec3(.99,.934,.836),.80*pow(max(0.,mu),4.));
 c=mix(c,horizon,1.-exp(-.000030*z));
 // Roll off highlights softly; preserve texture in the sunlit tops.
 c=c/(1.+max(vec3(0.),c-.88)*.55);
 result=vec4(clamp(c,0.,1.),smoothstep(.0,.99,alpha)*style.y);
}`;function ac(i,e,t,n,r,s=18500,a=4600,o=1){let l=i.x-t[12],c=i.y-t[13],h=i.z-t[14],u=Math.hypot(l,c,h);if(u>=s)return null;let d=-(l*t[8]+c*t[9]+h*t[10]),f=1/o-1,m=Math.abs(f*ja*Za),y=Math.abs(1+f*ja*ja)+m,p=Math.abs(1+f*Za*Za)+m;if(d<-e*Math.sqrt(.25*(y*y+p*p)+.0625))return null;let g=1,x=-1,_=1,M=-1;for(let b=0;b<8;b++){let S=l+((b&1)-.5)*e*y,E=c+((b&2)-1)*e*.25,R=h+((b&4)-2)*e*.25*p,L=Math.max(.1,-(S*t[8]+E*t[9]+R*t[10])),v=n*(S*t[0]+E*t[1]+R*t[2])/L,w=r*(S*t[4]+E*t[5]+R*t[6])/L;g=Math.min(g,v),x=Math.max(x,v),_=Math.min(_,w),M=Math.max(M,w)}return g<x&&_<M&&x>-1&&g<1&&M>-1&&_<1?{d:u,x:l,y:c,z:h,w:e,l:Math.max(-1,g),b:Math.max(-1,_),r:Math.min(1,x),t:Math.min(1,M),opacity:Math.min(1,(s-u)/a)}:null}var Ks=Object.freeze({cell:5200,far:22500,fade:5500,windX:2.6,windZ:1.1});function Yr(i,e,t){let n=Math.imul(i|0,374761393)^Math.imul(e|0,668265263)^Math.imul(t,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var Ka=i=>(i%2?-1:1)*(1+i*29%13*.029);function sg(i,e){let{cell:t}=Ks;if(Yr(i,e,1)<.23)return null;let n=(i+.18+.64*Yr(i,e,2))*t,r=(e+.18+.64*Yr(i,e,3))*t,s=3100+Yr(i,e,4)*1400,a=2850+Yr(i,e,5)*3e3;return{x:n,z:r,pos:{x:n,y:s,z:r},w:a,kind:Math.floor(Yr(i,e,6)*ci),shape:Ka(Math.floor(Yr(i,e,7)*8192)),id:i+":"+e}}var ja=.351394,Za=.936228;function bd(i,e,t,n){let r=(e*ja+t*Za)*(n-1),s=Math.round(e+ja*r)+56,a=Math.round(t+Za*r)+56;if(s<1||s>110||a<1||a>110)return 0;let o=s+a*112;return 1-Math.exp(-.2*(i[o]+i[o+1]+i[o-1]+i[o-112]+i[o+112]))}function ag(){let{maps:i}=$a(),{cell:e,windX:t,windZ:n}=Ks,r=512,s=100,a=r*s,o=a/2,l=a/4,c=new Uint8Array(r*r),h={data:c,size:r,span:a,x:0,z:0,revision:0},u=NaN,d=NaN;return(f,m=0)=>{let y=m*t,p=m*n,g=Math.round((f.x-y)/l)*l,x=Math.round((f.z-p)/l)*l;if(h.x=g-o+y,h.z=x-o+p,u===g&&d===x)return h;u=g,d=x,c.fill(0);let _=g-o,M=x-o,b=14e3;for(let S=Math.floor((M-b)/e);S<=Math.floor((M+a+b)/e);S++)for(let E=Math.floor((_-b)/e);E<=Math.floor((_+a+b)/e);E++){let R=sg(E,S);if(!R)continue;let L=R.x-R.pos.y*_d,v=R.z-R.pos.y*vd,w=R.w/Nt,O=68*w;for(let P=Math.max(0,Math.floor((v-O-M)/s));P<Math.min(r,Math.ceil((v+O-M)/s));P++)for(let U=Math.max(0,Math.floor((L-O-_)/s));U<Math.min(r,Math.ceil((L+O-_)/s));U++){let F=bd(i[R.kind],(_+(U+.5)*s-L)/w,(M+(P+.5)*s-v)/w,R.shape),N=U+P*r;c[N]+=Math.round((255-c[N])*F)}}return h.revision++,h}}function og(){let{cell:i,far:e,windX:t,windZ:n}=Ks,r=Math.ceil(e/i)+1,s=NaN,a=NaN,o=[];return(l,c=0)=>{let h=c*t,u=c*n,d=Math.floor((l.x-h)/i),f=Math.floor((l.z-u)/i);if(s!==d||a!==f){s=d,a=f,o.length=0;for(let m=-r;m<=r;m++)for(let y=-r;y<=r;y++){let p=d+y,g=f+m,x=sg(p,g);x&&o.push(x)}}for(let m of o)m.pos.x=m.x+h,m.pos.z=m.z+u;return o}}function oc(){let{pixels:i,maps:e}=$a(),t=.754/.592,n=-.283/.592,r=768,s=new Uint8Array(r*r);for(let a=0;a<kn.length;a++){let{pos:o,w:l}=kn[a],c=e[a%ci],h=r*(.5+(o.x-o.y*t)/4e4),u=r*(.5+(o.z-o.y*n)/4e4),d=r*l/(4e4*Nt);for(let f=Math.max(0,Math.floor(u-55*d));f<Math.min(r,u+55*d);f++)for(let m=Math.max(0,Math.floor(h-55*d));m<Math.min(r,h+55*d);m++){let y=bd(c,(m-h)/d,(f-u)/d,Ka(a)),p=m+r*f;s[p]+=Math.round((255-s[p])*y)}}return{pixels:i,shade:s,size:r}}function lg(i,e,t){let n=e(`#version 300 es
`+rc,`#version 300 es
`+sc),r={};for(let o of["lens","rect","toWorld","cloud","style","volume","depthCodec"])r[o]=i.getUniformLocation(n,o);let s=i.TEXTURE_3D;i.activeTexture(i.TEXTURE6),i.bindTexture(s,i.createTexture());for(let o of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T,i.TEXTURE_WRAP_R])i.texParameteri(s,o,i.CLAMP_TO_EDGE);for(let o of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(s,o,i.LINEAR);i.texImage3D(s,0,i.RG8,Nt,Ft,Kt*ci,0,i.RG,i.UNSIGNED_BYTE,t.pixels),i.activeTexture(i.TEXTURE0);let a=new Float32Array(9);return(o,l,c,h)=>{let u=o.elements,d=[];a.set([u[0],u[1],u[2],u[4],u[5],u[6],u[8],u[9],u[10]]),i.useProgram(n),i.uniformMatrix3fv(r.toWorld,!1,a),i.uniform2f(r.lens,l,c),i.uniform1i(r.volume,6),i.uniform3f(r.depthCodec,.8,1e6,0);for(let f=0;f<kn.length;f++){let{pos:m,w:y}=kn[f],p=ac(m,y,u,l,c,18500,4600,Ka(f));p&&d.push({...p,i:f})}d.sort((f,m)=>m.d-f.d);for(let{i:f,d:m,x:y,y:p,z:g,w:x,l:_,r:M,b,t:S}of d)i.uniform4f(r.rect,Math.max(-1,_),Math.max(-1,b),Math.min(1,M),Math.min(1,S)),i.uniform4f(r.cloud,y/x,p/x,g/x,x),i.uniform4f(r.style,f%ci,nt((18500-m)/4600),h*(m>6*x?22:36),Ka(f)),i.drawArrays(i.TRIANGLE_STRIP,0,4)}}var $M=`#version 300 es
precision highp float;
out vec2 uv;
void main(){
 vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=p*.5+.5;
 gl_Position=vec4(p,0.,1.);
}`,KM=`#version 300 es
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
}`;function cg(i,e){let t=e($M,KM),n=i.getUniformLocation(t,"rain");return(r,s,a,o,l)=>{i.useProgram(t),i.uniform4f(n,r,s/Math.max(1,a),nt((o-25)/260),nt(l)),i.drawArrays(i.TRIANGLES,0,3)}}function hg(i,e,t,n,r,s=1){let a=nt((r-25)/260),o=d=>{let f=Math.sin(d*127.1+311.7)*43758.5453;return f-Math.floor(f)};if(s<=0||!i||e<2||t<2)return;let l=(d,f,m,y)=>{if(d<0||d>=e||f<0||f>=t)return;let p=4*(d+f*e);for(let g=0;g<3;g++)i[p+g]=Math.round(i[p+g]*(1-m)+y[g]*m)},c=Math.round(Math.min(180,88*e/t)),h=[38,56,73],u=[219,239,249];for(let d=0;d<c;d++){let f=(n*(.13+.48*a)*(.75+.5*o(d+700))+o(d+300))%1,m=Math.round((1-f)*t),y=Math.round((o(d+9)+(.19+.08*o(d+200))*f)%1*e),p=Math.max(3,Math.round(t*(.017+.042*a)*(.45+o(d+1)))),g=Math.min(1,f*8,(1-f)*8)*s*(1-.31*a)*(.13+.17*o(d+51));for(let x=0;x<p;x++){let _=x/p,M=m+x,b=y-Math.round(x*(.14+.12*a)),S=g*(1-_);l(b-1,M,S*.52,h),l(b,M,S,u),x<2&&l(b+1,M,S*.48,u)}}}var JM=`#version 300 es
out vec2 uv;
void main(){
 vec2 v=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 uv=v*.5+.5;gl_Position=vec4(v,0.,1.);
}`,QM=`#version 300 es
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
}`,eS=`#version 300 es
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
}`;function ug(i,e){let t=i.createProgram();for(let[n,r]of[[i.VERTEX_SHADER,JM],[i.FRAGMENT_SHADER,e]]){let s=i.createShader(n);if(i.shaderSource(s,r),i.compileShader(s),!i.getShaderParameter(s,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(s));i.attachShader(t,s)}if(i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t));return t}function dg(i){if(!i.getExtension("EXT_color_buffer_float"))return null;let e=4,t=10,n=ug(i,QM),r=ug(i,eS),s=i.createVertexArray(),a=(M,b)=>i.getUniformLocation(M,b),o={src:a(n,"src"),texel:a(n,"texel"),cut:a(n,"cut"),scene:a(r,"src"),glow:a(r,"glow"),strength:a(r,"strength")},l=Math.max(1,Math.min(4,i.getParameter(i.MAX_SAMPLES))),c=0,h=0,u,d,f,m,y=[];function p(M,b){let S=i.createTexture(),E=i.createFramebuffer();i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,S),i.texStorage2D(i.TEXTURE_2D,1,i.RGBA16F,M,b);for(let[R,L]of[[i.TEXTURE_MIN_FILTER,i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]])i.texParameteri(i.TEXTURE_2D,R,L);return i.bindFramebuffer(i.FRAMEBUFFER,E),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0),{tex:S,fb:E,w:M,h:b}}function g(M){i.deleteTexture(M.tex),i.deleteFramebuffer(M.fb)}function x(M,b){if(!(M===c&&b===h)){if(u&&(i.deleteFramebuffer(u),i.deleteRenderbuffer(d),i.deleteRenderbuffer(f),g(m),y.forEach(g)),c=M,h=b,u=i.createFramebuffer(),d=i.createRenderbuffer(),f=i.createRenderbuffer(),i.bindFramebuffer(i.FRAMEBUFFER,u),i.bindRenderbuffer(i.RENDERBUFFER,d),i.renderbufferStorageMultisample(i.RENDERBUFFER,l,i.RGBA16F,M,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,d),i.bindRenderbuffer(i.RENDERBUFFER,f),i.renderbufferStorageMultisample(i.RENDERBUFFER,l,i.DEPTH_COMPONENT24,M,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,f),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("HDR scene target");m=p(M,b),y=Array.from({length:e},(S,E)=>p(Math.max(1,M>>E+1),Math.max(1,b>>E+1))),i.activeTexture(i.TEXTURE0)}}function _(M,b,S){i.bindFramebuffer(i.FRAMEBUFFER,b.fb),i.viewport(0,0,b.w,b.h),i.bindTexture(i.TEXTURE_2D,M.tex),i.uniform2f(o.texel,1/M.w,1/M.h),i.uniform1f(o.cut,S),i.drawArrays(i.TRIANGLES,0,3)}return{begin(M,b){x(M,b),i.bindFramebuffer(i.FRAMEBUFFER,u)},end(M){if(i.bindFramebuffer(i.READ_FRAMEBUFFER,u),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,m.fb),i.blitFramebuffer(0,0,c,h,0,0,c,h,i.COLOR_BUFFER_BIT,i.NEAREST),i.disable(i.DEPTH_TEST),i.disable(i.BLEND),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.bindVertexArray(s),i.activeTexture(i.TEXTURE0+t),M){i.useProgram(n),i.uniform1i(o.src,t),_(m,y[0],.92);for(let b=1;b<e;b++)_(y[b-1],y[b],0);i.enable(i.BLEND),i.blendFunc(i.ONE,i.ONE);for(let b=e-1;b>0;b--)_(y[b],y[b-1],0);i.disable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,c,h),i.useProgram(r),i.uniform1i(o.scene,t),i.uniform1i(o.glow,t+1),i.uniform1f(o.strength,M?.16:0),i.activeTexture(i.TEXTURE0+t),i.bindTexture(i.TEXTURE_2D,m.tex),i.activeTexture(i.TEXTURE0+t+1),i.bindTexture(i.TEXTURE_2D,y[0].tex),i.drawArrays(i.TRIANGLES,0,3),i.activeTexture(i.TEXTURE0)}}}var tS=`#version 300 es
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
}`,iS=`#version 300 es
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
${nc}
vec3 skyColor(vec3 n){return visualSkyBase(n,skyTex,height);}
vec3 horizon(vec3 n){return visualHorizon(n);}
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
   c=visualSky(n,skyTex,height);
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
}`;function fg(i,e,t,n,r){function s(ae,se){let k=i.createProgram();for(let[X,ie]of[[i.VERTEX_SHADER,ae],[i.FRAGMENT_SHADER,se]]){let le=i.createShader(X);if(i.shaderSource(le,ie),i.compileShader(le),!i.getShaderParameter(le,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(le));i.attachShader(k,le)}if(i.linkProgram(k),!i.getProgramParameter(k,i.LINK_STATUS))throw Error(i.getProgramInfoLog(k));return k}let a=s(tS,iS),o=oc(),l=lg(i,s,o),c=cg(i,s),h=new Float32Array(9);i.useProgram(a);let u={};for(let ae of"skin grass rock noiseMap mirrorView matrix lens mode lighting clock height sunlight skyShade skyTex toWorld eye cityDepth jetDepth lightProj".split(" "))u[ae]=i.getUniformLocation(a,ae);let d=i.TEXTURE_2D,f=ae=>i.bindTexture(d,ae),m=i.getExtension("EXT_texture_filter_anisotropic"),y=m?Math.min(8,i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1;function p(ae,se,k,X=!1,ie=!0){let le=i.createTexture();f(le),i.texImage2D(d,0,i.RGBA,ae,se,0,i.RGBA,i.UNSIGNED_BYTE,k);for(let we of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,we,X?i.REPEAT:i.CLAMP_TO_EDGE);return i.texParameteri(d,i.TEXTURE_MIN_FILTER,ie?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(d,i.TEXTURE_MAG_FILTER,i.LINEAR),ie&&(i.generateMipmap(d),m&&i.texParameterf(d,m.TEXTURE_MAX_ANISOTROPY_EXT,y)),le}let g=t.map(({w:ae,h:se,p:k},X)=>p(ae,se,new Uint8Array(e,k,ae*se*4),[4,5,6,13,14].includes(X)));i.activeTexture(i.TEXTURE5),f(i.createTexture()),i.texImage2D(d,0,i.R8,o.size,o.size,0,i.RED,i.UNSIGNED_BYTE,o.shade),i.generateMipmap(d),i.texParameteri(d,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR);for(let ae of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,ae,i.CLAMP_TO_EDGE);i.uniform1i(u.skyShade,5),i.activeTexture(i.TEXTURE7),f(g[0]),i.uniform1i(u.skyTex,7),i.activeTexture(i.TEXTURE0);let x=p(192,64,null,!1,!1),_=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,_),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,d,x,0);let M=i.createRenderbuffer();if(i.bindRenderbuffer(i.RENDERBUFFER,M),i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_COMPONENT24,192,64),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,M),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("mirror buffer");i.bindFramebuffer(i.FRAMEBUFFER,null);let b=dg(i);["skin","grass","rock","noiseMap","mirrorView"].forEach((ae,se)=>{i.uniform1i(u[ae],se),i.activeTexture(i.TEXTURE0+se),f([g[0],g[4],g[5],g[6],x][se])}),i.activeTexture(i.TEXTURE0),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA);let S=new Map,E=i.createVertexArray();function R(ae,se){i.bindBuffer(ae,i.createBuffer()),i.bufferData(ae,se,i.STATIC_DRAW)}function L(ae,se,k,X,ie){let le=i.createVertexArray(),we=ie===3||ie===1||ie===2;i.bindVertexArray(le);let be=new Uint32Array(e,k,X*4),G=new Float32Array(e,ae,5*se);if(we){let re=new Uint32Array(X*3);for(let I=0;I<X*3;I++)re[I]=be[I+Math.floor(I/3)];R(i.ARRAY_BUFFER,G),R(i.ELEMENT_ARRAY_BUFFER,re)}else{let re=new ArrayBuffer(X*72),I=new Float32Array(re),pe=new Uint32Array(re);for(let Y=0,ee=0;Y<be.length;Y+=4)for(let $=Y;$<Y+3;$++){let _e=5*be[$];for(let ye=0;ye<5;ye++)I[ee++]=G[_e+ye];pe[ee++]=be[Y+3]}if(ie===13){let Y=new Float32Array(3*se);for(let $=0;$<be.length;$+=4){let _e=be[$]*5,ye=be[$+1]*5,C=be[$+2]*5,T=G[ye]-G[_e],V=G[ye+1]-G[_e+1],ne=G[ye+2]-G[_e+2],ce=G[C]-G[_e],K=G[C+1]-G[_e+1],Ee=G[C+2]-G[_e+2],de=V*Ee-ne*K,Ae=ne*ce-T*Ee,et=T*K-V*ce,me=1/(Math.hypot(de,Ae,et)||1);for(let Ie=$;Ie<$+3;Ie++){let fe=be[Ie]*3;Y[fe]+=de*me,Y[fe+1]+=Ae*me,Y[fe+2]+=et*me}}let ee=new Float32Array(X*9);for(let $=0,_e=0;$<be.length;$+=4)for(let ye=$;ye<$+3;ye++){let C=be[ye]*3,T=1/(Math.hypot(Y[C],Y[C+1],Y[C+2])||1);ee[_e++]=Y[C]*T,ee[_e++]=Y[C+1]*T,ee[_e++]=Y[C+2]*T}R(i.ARRAY_BUFFER,ee),i.enableVertexAttribArray(3),i.vertexAttribPointer(3,3,i.FLOAT,!1,12,0)}R(i.ARRAY_BUFFER,new Uint8Array(re)),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20)}i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,we?20:24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,we?20:24,12);let xe={vao:le,idx:we};return S.set(k,xe),xe}let v=s(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 void main(){
  vec2 p=position.xz-(position.y-9.)*vec2(1.27365,-.47804);
  gl_Position=vec4((p-vec2(-340.,1040.))/vec2(512.,1536.),1.-position.y/64.,1.);
 }`,`#version 300 es
 precision highp float;
 void main(){}`);i.useProgram(v);let w=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,w),i.activeTexture(i.TEXTURE8);let O=i.createTexture();f(O),i.texImage2D(d,0,i.DEPTH_COMPONENT16,1024,3072,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let ae of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,ae,i.CLAMP_TO_EDGE);for(let ae of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(d,ae,i.LINEAR);if(i.texParameteri(d,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(d,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,d,O,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Shadow atlas");i.enable(i.DEPTH_TEST),i.viewport(0,0,1024,3072),i.clear(i.DEPTH_BUFFER_BIT);for(let{a:ae,count:se,b:k,n:X,mode:ie}of[r.city,r.palms,r.trees]){let le=L(ae,se,k,X,ie);i.bindVertexArray(le.vao),i.drawArrays(i.TRIANGLES,0,X*3)}i.bindFramebuffer(i.FRAMEBUFFER,null),i.deleteFramebuffer(w),i.deleteProgram(v),i.useProgram(a),i.uniform1i(u.cityDepth,8),i.activeTexture(i.TEXTURE0);let P=s(`#version 300 es
 precision highp float;
 layout(location=0) in vec3 position;
 uniform mat4 xform;
 void main(){gl_Position=xform*vec4(position,1.);}`,`#version 300 es
 precision highp float;
 void main(){}`),U=i.getUniformLocation(P,"xform"),F=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,F),i.activeTexture(i.TEXTURE9);let N=i.createTexture();f(N),i.texImage2D(d,0,i.DEPTH_COMPONENT16,512,512,0,i.DEPTH_COMPONENT,i.UNSIGNED_SHORT,null);for(let ae of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T])i.texParameteri(d,ae,i.CLAMP_TO_EDGE);for(let ae of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(d,ae,i.LINEAR);if(i.texParameteri(d,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(d,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,d,N,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("Airframe depth map");i.bindFramebuffer(i.FRAMEBUFFER,null),i.uniform1i(u.jetDepth,9),i.activeTexture(i.TEXTURE0);let q=i.createVertexArray(),z=i.createBuffer();i.bindVertexArray(q),i.bindBuffer(i.ARRAY_BUFFER,z),i.bufferData(i.ARRAY_BUFFER,4*$s*72,i.DYNAMIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,3,i.FLOAT,!1,24,0),i.enableVertexAttribArray(1),i.vertexAttribPointer(1,2,i.FLOAT,!1,24,12),i.enableVertexAttribArray(2),i.vertexAttribPointer(2,4,i.UNSIGNED_BYTE,!0,24,20);let Z=new Float32Array(4*$s*18),j=new Uint32Array(Z.buffer),he=!1;return{start(ae,se,k,X,ie,le=!1){i.activeTexture(i.TEXTURE4),f(le?g[0]:x),i.activeTexture(i.TEXTURE0),le||!b?i.bindFramebuffer(i.FRAMEBUFFER,le?_:null):b.begin(ae,se),i.viewport(0,0,ae,se),i.useProgram(a),i.disable(i.BLEND),he=!1,i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT),i.disable(i.DEPTH_TEST),h.set([n[0],n[1],n[2],n[4],n[5],n[6],n[8],n[9],n[10]]),i.uniformMatrix3fv(u.toWorld,!1,h),i.uniform3f(u.eye,n[12],n[13],n[14]),i.uniform2f(u.lens,2*k/ae,2*k/se),i.uniformMatrix4fv(u.matrix,!1,n),i.uniform1i(u.mode,-1),i.uniform1f(u.clock,X),i.uniform1f(u.height,ie);let we=be=>n[be]*.754+n[be+1]*.592-n[be+2]*.283;i.uniform3f(u.sunlight,we(0),we(4),we(8)),f(g[0]),i.bindVertexArray(E),i.drawArrays(i.TRIANGLES,0,3),i.enable(i.DEPTH_TEST)},capture(){},jetShadow(ae,se){i.bindFramebuffer(i.FRAMEBUFFER,F),i.useProgram(P),i.viewport(0,0,512,512),i.enable(i.DEPTH_TEST),i.enable(i.POLYGON_OFFSET_FILL),i.polygonOffset(1.4,1),i.depthMask(!0),i.clear(i.DEPTH_BUFFER_BIT);for(let[{a:k,count:X,b:ie,n:le,mode:we},be]of se){let G=S.get(ie)||L(k,X,ie,le,we);i.bindVertexArray(G.vao),i.uniformMatrix4fv(U,!1,ae.clone().multiply(be).elements),i.drawArrays(i.TRIANGLES,0,le*3)}i.disable(i.POLYGON_OFFSET_FILL),i.useProgram(a),i.uniformMatrix4fv(u.lightProj,!1,ae.elements)},clouds(ae,se,k,X){i.enable(i.BLEND),i.depthMask(!1),he=!0,i.bindVertexArray(E),l(ae,se,k,X),i.useProgram(a)},canopyRain(ae,se,k,X,ie){ie<=0||(i.enable(i.BLEND),i.depthMask(!1),he=!0,i.disable(i.DEPTH_TEST),i.bindVertexArray(E),c(ae,se,k,X,ie),i.enable(i.DEPTH_TEST),i.useProgram(a))},finish(ae){b?.end(ae)},draw(ae,se,k,X,ie,le,we,be=!1){let G;if(be){let re=new Uint32Array(e,k,4*X),I=new Float32Array(e,ae,5*se);for(let pe=0,Y=0;pe<X*4;pe+=4)for(let ee=pe;ee<pe+3;ee++){let $=re[ee]*5;Z[Y]=I[$],Z[Y+1]=I[$+1],Z[Y+2]=I[$+2],Z[Y+3]=I[$+3],Z[Y+4]=I[$+4],j[Y+5]=re[pe+3],Y+=6}i.bindBuffer(i.ARRAY_BUFFER,z),i.bufferSubData(i.ARRAY_BUFFER,0,new Uint8Array(Z.buffer,0,X*72)),G={vao:q,idx:!1}}else G=S.get(k)||L(ae,se,k,X,ie);let xe=ie>=7&&ie<=9;xe!==he&&(he=xe,i.depthMask(!xe),xe?i.enable(i.BLEND):i.disable(i.BLEND)),ie===1||ie===2?i.enable(i.SAMPLE_ALPHA_TO_COVERAGE):i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.uniformMatrix4fv(u.matrix,!1,n),i.uniform1i(u.mode,ie),i.uniform2f(u.lighting,le,we),f(g[ie]||g[0]),i.bindVertexArray(G.vao),G.idx?i.drawElements(i.TRIANGLES,X*3,i.UNSIGNED_INT,0):i.drawArrays(i.TRIANGLES,0,X*3)}}}var Ot=(i,e,t,n=255)=>Math.floor(Je(i,0,255))|Math.floor(Je(e,0,255))<<8|Math.floor(Je(t,0,255))<<16|n<<24,xt=(i,e)=>Ot((i&255)*e,(i>>8&255)*e,(i>>16&255)*e),Re=i=>Ot(i>>16,i>>8&255,i&255),It=class{constructor(){this.v=[],this.t=[]}point(e,t,n,r=0,s=0){return this.v.push(e,t,n,r,s),this.v.length/5-1}tri(e,t,n,r){this.t.push(e,t,n,r)}quad(e,t,n,r,s){this.tri(e,t,n,s),this.tri(n,r,e,s)}grid(e,t,n,r=-1){let s=this.v.length/5;for(let a=0;a<=t;a++)for(let o=0;o<=e;o++){let l=o/e,c=a/t,h=n(l,c,o,a),u=this.point(...h,...h.length===3?[l,c]:[]);a&&o&&this.quad(u-e-2,u-e-1,u,u-1,typeof r=="function"?r(l,c,o,a):r)}return this}face(e,t,n,r,s,a=1){this.quad(this.point(...e,0,0),this.point(...t,a,0),this.point(...n,a,a),this.point(...r,0,a),s)}box(e,t,n,r,s,a,o){let l=e-r/2,c=e+r/2,h=n-a/2,u=n+a/2,d=t-s/2,f=t+s/2;this.face([l,f,h],[c,f,h],[c,f,u],[l,f,u],o),this.face([l,d,h],[c,d,h],[c,d,u],[l,d,u],xt(o,.38)),this.face([l,f,h],[l,f,u],[l,d,u],[l,d,h],xt(o,.48)),this.face([c,f,h],[c,f,u],[c,d,u],[c,d,h],xt(o,.94)),this.face([l,f,u],[c,f,u],[c,d,u],[l,d,u],xt(o,.69)),this.face([l,f,h],[c,f,h],[c,d,h],[l,d,h],xt(o,.79))}bake(e,t=0){let n=e.reserve(this.v.length*4),r=e.reserve(this.t.length*4);if(!n||!r||this.v.length>16e5)throw Error("Scene buffer full");return new Float32Array(e.memory.buffer,n,this.v.length).set(this.v),new Uint32Array(e.memory.buffer,r,this.t.length).set(this.t),{a:n,b:r,count:this.v.length/5,n:this.t.length/4,mode:t}}};function lc(i,e,t=!1){for(let n=0;n<i.v.length;n+=5){let r=i.v[n],s=i.v[n+1],a=i.v[n+2];i.v[n+3]=(t?s:r+.19*s)*.118+.39,i.v[n+4]=a*.117+.45}return i.bake(e,13)}function Di(i,e,t,n=24,r=0,s=0){i.grid(n,e.length-1,(a,o,l,c)=>{let[h,u,d,f,m=r]=e[c],y=2*vt*a;return[m+u*Math.sin(y),f+d*Math.cos(y),h]},(a,o,l,c)=>{let h=(l-.5)*vt*2/n,u=xt(t,(.77+.142*Math.cos(h)+.045*Math.sin(h)+.026*Math.cos(2*h)+c%2*.021)*(s&&l%2?.74:1));return t===Re(4813190)?u&16777215|1711276032:u})}function cc(i,e,t,n=.12){let r=e.map(([s,a,o])=>[s,a-n,o]);for(let s=1;s<e.length-1;s++)i.tri(...[e[0],e[s],e[s+1]].map(a=>i.point(...a)),t),i.tri(...[r[0],r[s],r[s+1]].map(a=>i.point(...a)),xt(t,.59));for(let s=0;s<e.length;s++){let a=(s+1)%e.length;i.face(e[s],e[a],r[a],r[s],xt(t,.72))}}function Md(i,e){let t=new It,n=new It,r=[],s=[],a=[],o=[],l=Re(e?11976643:10267065),c=Re(2372420),h=Re(5920082),u=Re(e?16760360:14357035),d=e?.915:1,f=e?6.6:9.55,m=e?.93:1.55;Di(n,[[-10.6*d,.024,.024,-.1],[-9.5*d,.34,.32,-.05],[-8.3*d,.59,.56,0],[-7.6*d,.68,.67,0],[-6,.81,.82,.02],[-4,.91,.92,0],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32),Di(n,[[-8.2,.06,.02,.57],[-7,.56,.14,.67],[-4,.78,.24,.87],[-2.2,.49,.2,.99],[-1.4,.15,.09,1]],c),Di(n,[[-7.36,.1,.04,.79],[-6.85,.45,.48,.87],[-6.2,.61,.7,.87],[-5.65,.635,.77,.88],[-4.5,.65,.76,.9],[-3.65,.61,.66,.94],[-2.65,.44,.49,.97],[-1.85,.1,.1,1.08]],Re(4813190),32);for(let[y,p,g]of[[-6.3,.61,.71],[-4.72,.66,.77],[-3.1,.56,.58]])Di(n,[[y-.045,p,g,.91],[y+.045,p,g,.91]],c);n.box(0,1.68,-5.7,.07,.02,.91,Re(15005439));for(let y of[-1,1]){let x=function(U,F,N=0){return[p+y*(.15+F*(e?.39:.18)+N),F,U]},p=y*m;Di(n,[[-3.4,.69,.58,-.38,p*.95],[-2.95,.84,.76,-.38,p],[0,.96,.96,-.24,p],[3,.95,.94,-.15,p],[5.5,.86,.92,-.13,p],[6.4,.8,.82,-.1,p],[7,.76,.78,-.1,p]],l),n.box(p,-.37,-3.4,1.43,1.38,.71,l),n.box(p,-.37,-3.77,1.24,1.13,.05,Re(1120034)),Di(n,[[6.2,.82,.84,-.09],[6.5,.85,.85,-.09],[7.25,.78,.78,-.09],[7.55,.8,.8,-.09],[8.25,.635,.635,-.09],[8.26,.575,.575,-.09]],h,32,p,1),Di(n,[[8.22,.58,.58,-.09],[8.26,.55,.55,-.09],[8.27,0,0,-.09]],Re(2299925),32,p);let g=new It,_=[x(2.1,.5),x(5.77,4.32),x(7.7,4.37),x(6.76,.49)];g.face(..._,xt(l,.7));let M=[x(2.1,.5,-.106),x(5.77,4.32,-.081),x(7.7,4.37,-.081),x(6.76,.49,-.106)];g.face(...M,c);for(let U=0;U<4;U++)g.face(_[U],_[(U+1)%4],M[(U+1)%4],M[U],xt(l,.69));g.face(x(2.77,1.15,.01),x(5.8,4.22,.01),x(7.59,4.26,.01),x(6.84,1.3,.01),c);for(let U of[-.113,.018])g.face(x(5.42,3.8,U),x(5.77,4.33,U),x(7.73,4.38,U),x(7.6,3.85,U),u),g.face(x(3.83,2.1,U),x(4.05,2.34,U),x(7.41,3.63,U),x(7.39,3.44,U),u),g.face(x(3.68,1.91,U),x(3.79,2.01,U),x(7.4,3.35,U),x(7.38,3.24,U),Re(16448250));for(let U of[-.118,.022]){let F=(N,q)=>x(N,q,U);g.face(F(5,2.38),F(5.48,3.56),F(5.83,3.58),F(5.33,2.4),Re(16773598)),g.face(F(5.6,2.58),F(6,3.54),F(6.34,3.54),F(5.93,2.57),Re(16773598))}o.push(lc(g,i,!0)),cc(n,[[(m+.72)*y,.15,4.1],[4.87*y,-.25,7.3],[4.91*y,-.24,8.5],[(m+.7)*y,.04,8.54],[(m+.57)*y,.02,7.4]],xt(l,.86)),cc(n,[[.5*y,.42,e?-6.5:-5.2],[y*(e?2.45:3.88),.51,.3],[3.1*y,.35,4.4],[.5*y,.37,4]],xt(l,.94));let b=new It,S=f-2.1,E=e?2.36:2.55,R=E+1.51;cc(b,[[0,.47,-.74],[y*S,.27,E],[y*S,.27,R],[y*S*.23,.42,3.73],[0,.45,4.26]],l,.15),b.face([0,.48,-.75],[y*S,.28,E],[y*S,.28,E+.14],[0,.48,-.45],xt(l,.76)),b.face([y*.3,.48,3.15],[y*(S-.12),.29,R-.48],[y*(S-.12),.29,R-.38],[y*.3,.48,3.24],xt(l,.51)),b.face([y*(S-.37),.31,E-.09],[y*S,.29,E],[y*S,.29,R],[y*(S-.37),.31,R-.02],u),b.box(y*S,.22,E+.48,.1,.08,.28,Re(y>0?1179520:16720384));for(let U of[.42,.69,.88]){let F=Math.abs(U);b.face([y*S*F,.54-F*.2,-.68+F*3.29],[y*S*(F+.006),.54-F*.2,-.68+F*3.29],[y*S*(F+.006),.54-F*.2,3.32+F*.28],[y*S*F,.54-F*.2,3.32+F*.28],xt(l,.54))}let L=(U,F,N,q,z,Z,j=.065)=>{let he=ae=>.475-.2*ae/S+j;b.face([y*U,he(U),F],[y*N,he(N),q],[y*N,he(N),q+z],[y*U,he(U),F+z],Z)};for(let U=0;U<3;U++)L(.78+U*.23,.8+U*.11,.975+U*.23,.87+U*.11,.075,Re(14994562));L(.48,2.77,S-.2,R-.67,.029,Re(3622227)),L(.37,2.86,S-.2,R-.58,.024,Re(12830403));for(let U=0;U<5;U++){let F=.14+U*.152;L(S*F,-.34+3.28*F,S*(F+.13),-.34+3.28*(F+.13),.04,Re(3753561))}for(let U=0;U<3;U++)L(S-1.43+U*.16,E-.41,S-1.32+U*.16,E-.353,.058,Re(3422779));let v=S*.6,w=e?2.36:2.39;L(v-.95,w-.13,v+.95,w-.13,.26,Re(3621712),.076);for(let[U,F,N,q]of[[.46,.46,.085,3490640],[.345,.135,.094,14409947]]){let z=b.point(y*v,.475-.2*v/S+N,w),Z=[];for(let j=0;j<10;j++){let he=j*vt/5,ae=j%2?F:U,se=v+Math.sin(he)*ae;Z.push(b.point(y*se,.475-.2*se/S+N,w-Math.cos(he)*ae))}for(let j=0;j<10;j++)b.tri(z,Z[j],Z[(j+1)%10],Re(q))}r.push(lc(b,i));for(let[U,F]of[[6.56,.848],[7.34,.807],[7.62,.8],[8.18,.679]])Di(n,[[U,F,F,-.09],[U+.062,F-.003,F-.003,-.09]],Re(3157297),32,p);for(let U=0;U<24;U++){let F=(q,z,Z)=>[p+Math.sin(q)*z,-.09+Math.cos(q)*z,Z],N=U*vt/12;n.face(F(N,.841,7.53),F(N+.232,.841,7.53),F(N+.224,.66,8.26),F(N+.018,.66,8.26),xt(h,.83+.27*Math.cos(N)))}let O=new It;Di(O,[[8.26,.545,.545,-.09],[8.29,.438,.438,-.09]],Re(14897172),30,p),Di(O,[[8.29,.42,.42,-.09],[8.3,.22,.22,-.09],[8.31,0,0,-.09]],Re(11808785),30,p);for(let U=0;U<22;U++){let F=(q,z)=>[p+Math.sin(z)*q,-.09+Math.cos(z)*q,8.319],N=U*2*vt/22;O.face(F(.408,N),F(.408,N+.083),F(.09,N+.13),F(.09,N),Re(15099166))}s.push(O.bake(i));let P=new It;Di(P,[[-2,.01,.01,0],[-1.56,.127,.127,0],[1.54,.127,.127,0],[1.63,.085,.085,0]],Re(16184811),10),P.box(0,0,1.19,.7,.03,.44,c),P.box(0,0,1.18,.03,.63,.4,c),a.push(P.bake(i))}Di(t,[[-3.9,.75,.9,.03],[-2,1.3,1,.04],[0,2,.81,0],[3,2.1,.71,.12],[5.3,1.74,.56,.14],[6.9,1.44,.32,.11],[8,.58,.21,.08],[8.65,.36,.15,.06]],l,32);for(let y of[-1,1]){Di(t,[[-2.8,.85,.77,-.32],[0,.96,.96,-.24],[3,.95,.94,-.15],[5.5,.86,.92,-.13],[6.4,.8,.82,-.1],[7.2,.74,.72,-.1]],l,24,m*y),cc(t,[[.5*y,.42,-3.6],[y*(e?2.45:3.88),.51,.3],[3.1*y,.35,4.4],[.5*y,.37,4]],xt(l,.94));for(let p of[t,n]){p.face([.14*y,1.043,-1.7],[.55*y,.925,-1.55],[.6*y,.852,2],[.13*y,.86,2],xt(l,.85));for(let g=0;g<7;g++){let x=1.45+g*.155;p.face([1.13*y,.769,x],[1.77*y,.813,x],[1.77*y,.813,x+.073],[1.13*y,.769,x+.073],xt(l,.38))}p.box(.64*y,.875,-1.28,.074,.07,2.74,xt(l,.86)),p.box(.788*y,.724,3.54,.063,.071,3.23,xt(l,.62)),p.box(.16*y,.69,4.9,.055,.052,1.6,c)}}return{back:lc(t,i),body:lc(n,i),engines:s,w:r,tail:o,missiles:a,span:f,d:m}}function pg(i,e,t){let n=[],r=qr(322),s=Re(15065814);for(let m=0;m<16;m++)for(let y=0;y<16;y++){let p=m*32-256,g=y*32-256,x=new It,_=0,M=0;for(let R=0;R<=32;R++)for(let L=0;L<=32;L++){let v=e[Math.min(511,p+L+256)*512+Math.min(511,g+R+256)]/8;_=Math.max(_,v),M=Math.min(M,v)}let b=_===0?2:32;x.grid(b,b,(R,L,v,w)=>{let O=v*(32/b)+g,P=w*(32/b)+p;return[O*62.5,Math.max(0,e[Math.min(511,P+256)*512+Math.min(511,O+256)]/8),P*62.5,(O+256)/512,(P+256)/512]});let S=x.bake(i,3),E=S;if(b>4){let R=new It,L=b+1;for(let v=0;v<b;v+=4)for(let w=0;w<b;w+=4){let O=v+L*w,P=O+2+2*L;for(let U=0;U<4;U++){let F=O+U;w||R.tri(F,F+1,P,-1),w+4===b&&R.tri(F+4*L+1,F+4*L,P,-1),v||R.tri(O+(U+1)*L,O+U*L,P,-1),v+4===b&&R.tri(O+U*L+4,O+(U+1)*L+4,P,-1)}w&&R.tri(O,O+4,P,-1),v&&R.tri(O+4*L,O,P,-1),w+4<b&&R.tri(O+4*L+4,O+4*L,P,-1),v+4<b&&R.tri(O+4,O+4*L+4,P,-1)}E={...S,b:i.reserve(R.t.length*4),n:R.t.length/4},new Uint32Array(i.memory.buffer,E.b,R.t.length).set(R.t)}n.push({p:Ue(g*62.5+1e3,_*.5,p*62.5+1e3),radius:Math.hypot(1415,_*.5),m:S,lod:E})}let a=qr(5335),o=new It,l=new It,c=new It,h=new It,u=new It;function d(m,y,p,g,x=5462883,_=9.6){h.quad(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([M,b])=>h.point(m+M*p/2,_,y+b*g/2,(m+M*p/2)*.041,(y+b*g/2)*.041)),Re(x))}function f(m,y,p,g,x,_=s){let M=t(m,y);o.box(m,M+g/2,y,p,g,x,_);let b=m-p/2,S=y+x/2,E=M+g,R=a();if(d(m,y,p-.44,x-.44,g>48?15328727:R<.18?10706497:R<.37?9016986:R<.62?13944223:13223355,E+.13),g<48&&R>.42)for(let L=0;L<3;L++){let v=m+p*.17+L*1.98;o.box(v,E+.34,y-x*.25,1.88,.28,4.35,Re(13619923)),o.box(v,E+.51,y-x*.25,1.7,.15,4.18,Re(2639194))}if(g>12){for(let L=0;L<4;L++)o.box(m-p*.33+L*2.15,E+.69,y+x*.33,1.62,1.13,1.29,Re(12040632));o.box(m-p*.37,E+2.6,y,.143,5,.143,Re(7829625))}for(let L of[-1,1])o.box(m+L*(p*.5-.25),E+.32,y,.44,.69,x,xt(_,1.07));o.box(m,E+.55,y+x*.19,p*.138,1.32,x*.23,xt(_,.85)),o.box(m,E+1.23,y+x*.19,p*.11,.092,x*.18,Re(5464169)),o.box(m-p*.27,E+.44,y-x*.27,3,1.12,2.71,Re(10921636)),l.face([b+.08,M+.54,S],[b+.08,M+.54,S-x],[b-g*.98,M+.54,S-x+g*.45],[b-g*.98,M+.54,S+g*.45],Ot(8,19,32,115));for(let L of[-1,1])o.box(m+L*(p*.5+.09),M+2.1,y,.23,1.94,x*.84,Re(2506320)),o.box(m,M+2.1,y+L*(x*.5+.08),p*.88,1.96,.21,Re(2702665));if(l.face([b,M+.6,S],[b+p,M+.6,S],[b+p-g*.98,M+.6,S+g*.45],[b-g*.98,M+.6,S+g*.45],Ot(8,19,32,115)),g>12){for(let L=4;L<g-1;L+=3.8)if(o.box(m,M+L,y,p+.26,g>48?2.24:1.75,x+.26,Re(g>48?9280420:5665672)),g>48)for(let v of[-1,1])o.box(m+v*(p*.5+.08),M+L-1.42,y,.87,.49,x+.95,Re(16777195)),o.box(m,M+L-1.42,y+v*(x*.5+.08),p+.75,.49,.87,Re(16777195));o.box(m,M+g+.6,y,p*.23,1.3,x*.4,xt(_,.83));for(let L of[-1,1]){for(let v=-x/2+.5;v<=x/2;v+=4.2)o.box(m+L*(p/2+.17),M+g/2,y+v,.34,g,.59,_);for(let v=-p/2+.5;v<=p/2;v+=4.8)o.box(m+v,M+g/2,y+L*(x/2+.14),.74,g,.34,_);g>48&&(o.box(m+L*(p*.5-.05),M+g/2,y-.5*x+.7,1.4,g+1.8,2.3,Re(16770979)),o.box(m,M+g-2.7,y+L*(x*.5+.47),p+1.4,4.65,.88,Re(15525590)),o.box(m,M+g-2.1,y+L*(x*.5+1),6,1.72,.24,Re(12606518)))}}}d(-602,1040,68,2820,8814192,9.3),d(-602,1040,62,2820,4277322),d(-507,1040,18,2730,6251106,9.4);for(let m of[-280,40,630,1040,1530,1970,2350])d(-546,m,79,18,6448488,9.46),d(-545,m,77,.43,16234569,9.68);d(-507,1040,.55,2722,16703327,9.75);for(let m of[-1,1]){d(-602+8*m,1080,4.5,2420,3751491,9.72);for(let y=0;y<3;y++)for(let p of[-1,1])d(-602+17*m,1040+p*(1090-y*156),y===0?6:3,y===0?51:26,15855851,9.92)}for(let m of[40,640,1530,2050]){d(-457,m,76,275,10329236,9.24);for(let y=-1;y<=1;y++){let p=m+78*y;o.box(-445,15,p,41,12,51,Re(10923694)),o.box(-465.7,14,p,.8,10,46,Re(3425878)),o.box(-445,21.13,p,42,.61,52,Re(y===0?10332845:14275524));for(let g=0;g<4;g++)o.box(-445,21.52,p-19+g*12,32,.31,2,Re(6321281));d(-479,p,22,.58,16765776,9.8)}}for(let m=-325;m<2390;m+=68)d(-602,m,2.6,33,16777215,9.83);for(let m=-1;m<=1;m+=2){d(-602+m*29,1040,.9,2800,16181665,10);for(let y=0;y<6;y++)d(-602+m*(3+4*y),2370,2,45,16777215,9.9)}for(let m=0;m<3;m++){let y=-391+128*m;d(y,1100,18,2540,11250082,9.3),d(y,1100,14,2540,6579818,9.7);for(let p=-145;p<2350;p+=17)d(y,p,.22,6,16772533,9.94);for(let p=0;p<15;p++){let g=-145+175*p;d(-240,g,500,12,7303283,9.81),d(y+36,g+87,46,149,10131856,9.22);for(let x=0;x<8;x++){let _=y+11,M=g+15+x*6;if(d(_,M,6,.26,16116682,9.8),(m+x)%3===1)continue;let b=Re([15067099,11546400,1588824,1909028,2132864,11582660][(x+m)%6]);o.box(_,10.36,M+2.1,4.7,1.2,2.4,b),o.box(_,11.02,M+2.1,2.7,.5,2.22,Re(2307136)),o.box(_,11.32,M+2.1,1.78,.11,2.2,b)}for(let x=0;x<4;x++){let _=g+24+x*39;f(y+59,_,25+r()*39,4+r()**3*29,21+r()*10,xt(s,.68+r()*.32)),o.box(y+3,10.66,_,2,1.4,4,Re([16138786,2648459,15658734][x%3]))}}}f(-35,1245,32,91,73),f(-33,1170,33,32,55),f(-31,1309,28,21,32);for(let m of[82,426,778,1245,1623,1950,2185]){d(6,m,57,79,14339510,10.01),d(8,m,25,54,16775917,10.1),d(8,m,22,51,1755097,10.17);for(let y=-3;y<=3;y++)o.box(26,10.42,m+y*8,3.8,.72,1.22,Re(16773080)),o.box(30,11.58,m+y*8,.15,3,.15,Re(5591371)),o.box(30,13.07,m+y*8,3.2,.26,3.2,Re(y%2?15947318:16775633))}d(43,1100,3.8,2430,14204048,8.5),d(-65,1250,112,212,12696754,9.34);for(let m=0;m<3300;m++){let y=r()*3400-3350,p=r()*7400-3200;m<300&&(y=11+r()*69,p=r()*2500-150),m>=300&&m<725&&(y=-(m%3)*128-391+(m%2?9:-9),p=r()*2460-117);let g=t(y,p);if(g<3||m>=725&&y>-730&&y<10&&p>-320&&p<2500)continue;let x=6+r()*12;if(m<725){let S=g+x,E=u.point(y,S,p);u.tri(E,u.point(y+.3,g,p+.23),u.point(y-.3,g,p-.23),Re(5783851)),u.tri(E,u.point(y+.22,g,p-.29),u.point(y-.22,g,p+.29),Re(7361835));for(let R=0;R<11;R++){let L=2.4*R+m,v=Math.cos(L)*x*(.29+.17*r()),w=Math.sin(L)*x*(.29+.17*r()),O=u.point(y+.54*v+.18*w,S+x*.052,p+.54*w-.18*v),P=u.point(y+.54*v-.18*w,S+x*.052,p+.54*w+.18*v),U=u.point(y+v*.56,S+x*.129,p+w*.56),F=u.point(y+v,S-x*r()*.32,p+w),N=Re([7312425,3627290,5993756,8623406][R%4]);u.quad(E,O,U,P,N),u.quad(U,O,F,P,xt(N,.66));let q=y-x*.75,z=p+.34*x;l.tri(l.point(q,g+.78,z),l.point(q+v*.54-w*.21,g+.79,z+w*.54+v*.21),l.point(q+v,g+.78,z+w),Ot(7,22,18,127))}l.face([y-.38,g+.79,p-.2],[y+.38,g+.79,p+.2],[y-x*.75+.38,g+.79,p+x*.34],[y-x*.75-.38,g+.79,p+x*.34],Ot(7,21,14,103));continue}let _=c.point(y,g+x,p),M=c.point(y+.8,g,p),b=c.point(y-.8,g,p);c.tri(_,M,b,Re(7361835));for(let S=0;S<6;S++){let E=S*vt/3,R=Math.cos(E)*x*.44,L=Math.sin(E)*x*.44;c.tri(_,c.point(y+R,g+x*.68,p+L),c.point(y+R*.57+L*.38,g+x*1.08,p+L*.57-R*.38),Re(S%2?4742945:6849328))}l.face([y-2,g+.55,p-2],[y+2,g+.55,p+2],[y-x+3,g+.55,p+5],[y-x-5,g+.55,p+2],Ot(12,21,14,100))}for(let m=0;m<910;m++){let y=-391+128*(m%3)+96,p=a()*2560-175,g=y+a()*19,x=p,_=t(g,x);if((x+145)%175<11||(x+145)%175>167||_<5||g>-59&&Math.abs(x-1245)<140)continue;let M=5+a()*11,b=2+a()*4,S=Re([6787118,5338914,3297056,4749357,7572006][m%5]),E=c.point(g,_+.57*M,x);c.tri(E,c.point(g-.27,_,x+.25),c.point(g+.27,_,x-.25),Re(6115384)),c.tri(E,c.point(g+.27,_,x+.25),c.point(g-.27,_,x-.25),Re(6115384));for(let R=0;R<4;R++){let L=1.98*R+m,v=R?g+b*.62*Math.cos(L):g,w=R?x+b*.6*Math.sin(L):x,O=_+M*(R?.68+.12*a():.83),P=b*(R?.5+a()*.36:.85),U=c.point(v,O+.71*P,w),F=c.point(v,O-1.11*P,w),N=[];for(let q=0;q<8;q++){let z=q*vt*.25+m*.12,Z=P*(.75+a()*.48);N.push(c.point(v+Z*Math.cos(z),O+P*(.47*a()-.37),w+Z*Math.sin(z)))}for(let q=0;q<8;q++){let z=.98+.14*Math.cos(q*vt*.25+m*.12)-R*.075;c.tri(U,N[q],N[(q+1)%8],xt(S,z)),c.tri(F,N[q],N[(q+1)%8],xt(S,.6*z))}}}return{chunks:n,palms:u.bake(i),street:h.bake(i,14),city:o.bake(i,4),trees:c.bake(i,15),shadows:l.bake(i,9)}}var nS=Ue(1,1,1),rS=Ue(),qi=(i,e=new yt,t=nS)=>new De().compose(i,e,t),mg=i=>i-Math.floor(i);function sS(i){let e=qr(196),t=new Float32Array(65536).map(()=>e());function n(o,l){let c=Math.floor(o)&255,h=Math.floor(l)&255,u=mg(o),d=mg(l),f=c+1&255,m=h+1&255;return u=u*u*(3-2*u),d=d*d*(3-2*d),dr(dr(t[c+256*h],t[f+256*h],u),dr(t[c+256*m],t[f+256*m],u),d)}function r(o,l){let c=0;for(let h=1;h<=64;h*=2)c+=(n(o*h,l*h)-.5)/h;return c}function s(o,l,c,h){let u=new Uint32Array(i.memory.buffer,i.texture(o,l,c),l*c);for(let d=0;d<c;d++)for(let f=0;f<l;f++)u[d*l+f]=h(f/l,d/c,f,d)}let a=new Float32Array(512*512);for(let o=0;o<512;o++)for(let l=0;l<512;l++){let c=l/512,h=o/512;a[l+512*o]=n(c*256,h*256)+.82*n(h*256,c*256)+1.4*n(c*256+h*256,h*256)}s(6,512,512,(o,l,c,h)=>{let u=a[(c+1&511)+h*512]-a[(c+511&511)+512*h],d=a[c+(h+1&511)*512]-a[c+(h+511&511)*512];return Ot(255*nt(.28+r(o*5,l*6)*nt(Math.min(o,l,1-o,1-l)*8)),128+u*104,128+d*104)}),s(14,512,512,(o,l,c,h)=>{let u=202+e()*22+r(18*o,18*l)*29+r(3*o,3*l)*21;return(c%128===0||h%128===0)&&(u-=36),Ot(u,u,u)}),s(7,512,256,(o,l)=>{let c=r(o*5,l*4),h=r(100+o*10,44+l*8),u=(o-.5)*2,d=(l-.55)*2,f=.73-u*u-d*d+.4*c+.24*h-.31*Math.abs(Math.sin(o*11))*Math.abs(d),m=Je(259-l*82+38*h+45*c+26*u+17*f,160,255);return Ot(m,m+8,Math.min(255,m+22),Math.floor(nt(f*3.2)*nt((.94-l)*11)*nt((1-Math.abs(u))*11)*nt(l*11)*245))}),s(8,128,128,(o,l)=>{let c=Math.hypot(o-.5,l-.5)*2,h=nt(1-c);return Ot(255,98+157*h,16+218*h**3,Math.floor(h**2*255))}),s(13,1024,1024,(o,l,c,h)=>{let u=c%128,d=(h+Math.floor(c/128)%2*57)%202,f=183+25*n(o*7,l*9)+28*r(o*11,l*11)+e()*13;return(u<2||d<2)&&(f*=.68),(u===3||d===3)&&(f+=27),((u===5||u===122)&&d%8<2||d===5&&u%8<2)&&(f*=.56),u>41&&u<85&&d>20&&d<73&&(d<23||u<44||u>81||d>70)&&(f*=.69),u>52&&u<76&&d>32&&d<43&&d%4<2&&(f*=.48),Ot(f,f,f)}),s(12,512,512,(o,l,c,h)=>{let u=c%64,d=h%80,f=28+e()*12,m=(Math.floor(h/80)*7+Math.floor(c/64)*11)%8;(u<3||d<3)&&(f=13),(u===4||d===4)&&(f=53),d>9&&d<15&&u%5>1&&u>14&&u<51&&(f=195);let y=Math.hypot(u-32,d-42);if(y<21&&(f=12),y<18&&(f=78-d*.7),y<15&&(f=25+e()*13),y<12&&Math.abs((u-32)*Math.cos(m)+(d-42)*Math.sin(m))<1.6&&(f=226),y>11&&y<14&&Math.sin(12*Math.atan2(d-42,u-32))>.75&&(f=178),(m===4||m===6||m===2)&&(u>9&&u<56&&d>20&&d<58&&(f=17),u>14&&u<53&&d>26&&d<51)){if(m===6&&d%4<1&&u%8>1)return Ot(30,182,117);if(m===4&&d%9<3&&u%10<7)return Ot(208,164,92);if(m===2&&u%12<9)return Ot(73,83,86)}return d>68&&d<72&&u>16&&u<48&&u%3&&(f=155),c<64&&y<14?Ot(169,28,21):Ot(f,f+4,f+8)}),s(11,512,512,(o,l,c,h)=>{let u=51+r(o*5,l*8)*28+e()*12-23*(o%.25<.013||l<.01);return c%128===9&&h%10<6&&(u+=67),(c%4===0||h%4===0)&&(u-=9),Ot(u*.84,u*.91,u*.72)})}var Ja=class{constructor(){this.yaw=this.pitch=this.zy=this.zp=0,this.zoom=1,this.desired=1,this.track=!0,this.override=0,this.chase=!1,this.orbitX=this.orbitY=0,this.z2=1,this.heading=new yt}center(e=!1){this.zy=this.zp=this.orbitX=this.orbitY=0,this.track=!1,this.override=0,e&&(this.desired=1)}swap(){this.chase=!this.chase;let e=this.desired;this.desired=this.zoom=this.z2,this.z2=e}step(e,t,n,r){let s=t.lookX||0,a=t.lookY||0;this.desired=Je(this.desired*Math.exp((t.zoom||0)*r*1.6),1,4),this.zoom=On(this.zoom,this.desired,14,r);let o=r*2.7*n.look/this.zoom,l=Math.abs(s)+Math.abs(a)>.015;if(l?(this.override||(this.zy=this.yaw,this.zp=this.pitch),this.override=.86,this.zy+=s*o,this.zp=Je(this.zp-a*o,-1.54,1.54)):this.override=Math.max(0,this.override-r),this.chase&&(this.orbitX+=s*o,this.orbitY=Je(this.orbitY+a*o,-1.43,1.43),!this.override&&n.returnOrbit&&(this.orbitX=On(this.orbitX,0,3.8,r),this.orbitY=On(this.orbitY,0,3.8,r))),!this.override&&e.a.lock&&this.track){if(e.a.los){let u=Zs(e.a,e.b.p),d=Math.atan2(u.x,-u.z),f=Math.atan2(u.y,Math.hypot(u.x,u.z)),m=nt((u.angleTo(Ue(0,0,-1))/Ct*this.zoom-4)/12);m=m*m*(3-2*m),this.zy=d*m,this.zp=f*m}}else!this.override&&this.track&&!e.a.lock&&this.wasLocked&&(this.zy=this.zp=0);this.wasLocked=e.a.lock;let c=this.zy-this.yaw;c=Math.atan2(Math.sin(c),Math.cos(c));let h=l?22:n.follow;this.yaw+=Je(c*(1-Math.exp(-r*h)),-r*4.6,r*4.6),this.pitch+=Je((this.zp-this.pitch)*(1-Math.exp(-r*h)),-r*4.6,r*4.6),this.heading=Pt(this.pitch,-this.yaw,0)}};async function gg(i){let{instance:{exports:e}}=await WebAssembly.instantiate(await(await fetch("render.wasm?v=4")).arrayBuffer()),t=document.createElement("canvas"),n,r=e.memory.buffer,s=e,a=[];e={...s,texture(G,xe,re){let I=s.texture(G,xe,re);return a[G]={w:xe,h:re,p:I},I}};let o=["sky.png","cat.png","hornet.png","albedo.webp","grass.jpg","rock.jpg"];await Promise.all(o.map(async(G,xe)=>{let re=new Image;re.src=G,await re.decode();let I=document.createElement("canvas");I.width=re.width,I.height=re.height;let pe=I.getContext("2d");pe.drawImage(re,0,0);let Y=pe.getImageData(0,0,I.width,I.height);new Uint8Array(r,e.texture(xe,I.width,I.height),Y.data.length).set(Y.data)})),sS(e),e.prepare();let l=new Int16Array(await(await fetch("height.bin")).arrayBuffer()),c=tg(l),h=pg(e,l,c),u=[Md(e,0),Md(e,1)],d=new It;d.grid(40,22,(G,xe)=>{let re=(G-.5)*2.12,I=(.443-xe)*1.193,pe=.64-.24*re*re+.06*(xe>.53?1:0);return[re*pe,I*pe,-pe]});let f=[d.bake(e,1),d.bake(e,2)],m=new It,y=new It;m.box(0,-.935,0,1.3,.14,2.4,Re(1646376)),m.box(0,-.86,-.76,1.3,.51,.22,Re(1514274));let p=new It;m.box(0,-.69,.99,1.14,.91,.33,Re(2106417)),m.box(0,-.44,.65,.59,.62,.22,Re(1053721)),p.face([-.255,-.16,.52],[.255,-.16,.52],[.255,-.71,.5],[-.255,-.71,.5],-1);for(let G of[-1,1]){let xe=G*.56;m.box(xe,-.61,.39,.18,.61,1.68,Re(2434865)),m.box(xe,-.29,.39,.13,.04,1.68,Re(5066835)),m.box(xe,-.26,.39,.083,.05,1.68,Re(1251359)),m.box(G*.31,-.7,.03,.24,.14,.77,Re(4344377));for(let re=0;re<28;re++)m.box(xe,-.23,.055*re-.39,.013,.012,.014,Re(12369088));p.face([G*.105,-.18,.49],[G*.18,-.18,.49],[G*.226,-.59,.48],[G*.151,-.59,.48],Ot(200,191,146)),m.box(.17*G,-.27,.477,.086,.055,.021,Re(10265767)),m.box(.17*G,-.27,.455,.06,.026,.021,Re(2435380)),y.face([G*.23,-.52,-.59],[G*.5,-.405,-.59],[G*.5,-.405,.34],[G*.23,-.53,.34],-1),y.face([G*.52,-.411,-.739],[0,-.411,-.739],[0,-.83,-.53],[G*.51,-.83,-.53],-1);for(let re=0;re<6;re++){let I=G*(.046+re*.067);m.box(I,-.465,-.625,.058,.021,.036,Re(1645857)),m.box(I,-.467,-.601,.045,.013,.012,Re(re===1?11807522:3159875)),m.box(I,-.466,-.593,.028,.0025,.005,Re(re===1?16760403:11450029)),m.box(I+.021,-.469,-.596,.003,.003,.004,Re(8949137))}}m.box(0,-.65,-.25,.04,.45,.04,Re(5199449)),m.box(0,-.41,-.25,.082,.14,.083,Re(1119516)),m.box(.018,-.34,-.21,.032,.03,.03,Re(16459553));let g=m.bake(e,10),x=y.bake(e,12),_=p.bake(e,11),M=[],b=[];for(let G=0;G<8;G++){let xe=new It().grid(1,1,(re,I)=>[re-.5,.5-I,0],(G+1)*31);b.push(xe.bake(e,7)),M.push(xe.bake(e,8))}let S=new Float32Array(r,e.matrix(),16),E=new De,R,L,v,w,O,P,U,F,N=!1,q;function z(){if(q)return;let{pixels:G,shade:xe,size:re}=oc(),I=[],pe=new Uint8Array(r,a[6].p,512*512*4);for(let $=0;$<512;$++)for(let _e=0;_e<512;_e++)pe[4*(_e+$*512)]=xe[Math.round(_e*1.5)+re*Math.round($*1.5)];let Y=new Uint32Array(r,s.texture(7,512,512),512*512),ee=new Uint32Array(r,a[7].p,512*256);for(let $=0;$<128;$++)for(let _e=0;_e<256;_e++)Y[$*512+_e]=ee[$*1024+_e*2];for(let $=0;$<=ci*2;$++){let _e=$%2*256,ye=($>>1)*128,C=[];for(let K=0;K<8;K++){let Ee=new It().grid(1,1,(de,Ae)=>[de-.5,.5-Ae,0,(_e+1+de*253)/511,(ye+1+Ae*125)/511],(K+1)*31);C.push(Ee.bake(s,7))}if($===0){b=C;continue}I.push(C);let T=$>ci,V=($-1)%ci*Nt*Ft*Kt;for(let K=0;K<128;K++)for(let Ee=0;Ee<256;Ee++){let de=0,Ae=0,et=0,me=Ee*(Nt-1)/255,Ie=Math.floor(me),fe=me-Ie,Oe=Math.min(Ie+1,Nt-1),Me=K*((T?Kt:Ft)-1)/127,ze=Math.floor(Me),ke=Me-ze,at=Math.min(ze+1,(T?Kt:Ft)-1);for(let mt=0;mt<(T?Ft:Kt);mt++){let Qt=T?ze:Kt-1-mt,ot=T?Ft-1-mt:Ft-1-ze,ri=T?at:Qt,Ki=T?ot:Ft-1-at,Ar=2*(V+Ie+Nt*(ot+Ft*Qt)),Rr=2*(V+Ie+Nt*(Ki+Ft*ri)),Ni=(Oe-Ie)*2,ya=(G[Ar]*(1-fe)+G[Ar+Ni]*fe)*(1-ke)+(G[Rr]*(1-fe)+G[Rr+Ni]*fe)*ke,ko=(G[Ar+1]*(1-fe)+G[Ar+Ni+1]*fe)*(1-ke)+(G[Rr+1]*(1-fe)+G[Rr+Ni+1]*fe)*ke,ns=(1-de)*ya*58e-5;de+=ns,Ae+=ns*ko,et+=ns*ot/Ft}let B=Math.max(.001,de),Ce=et/B,te=Ae/(255*B),ue=255*(.36+.34*Ce+.49*te),Le=255*(.45+.3*Ce+.45*te),Ne=255*(.57+.24*Ce+.37*te),rt=mt=>Math.min(255,mt/(1+Math.max(0,mt/255-.88)*.55));Y[_e+Ee+512*(ye+K)]=Ot(rt(ue),rt(Le),rt(Ne),Math.round(de*252))}let ne=new Uint8Array(Y.buffer,Y.byteOffset+4*(_e+512*ye),4*(127*512+256)),ce=ne.slice();for(let K=2;K<126;K++)for(let Ee=8;Ee<1016;Ee++){let de=K*2048+Ee;ce[de]=(ne[de-8]+4*ne[de-4]+6*ne[de]+4*ne[de+4]+ne[de+8])/16}for(let K=2;K<126;K++)for(let Ee=8;Ee<1016;Ee++){let de=K*2048+Ee;ne[de]=(ce[de-4096]+4*ce[de-2048]+6*ce[de]+4*ce[de+2048]+ce[de+4096])/16}}q=I}try{let G=t.getContext("webgl2",{alpha:!1,antialias:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(G?.createShader){let xe=fg(G,r,a,S,h);N=!0,e={...e,...xe},t.addEventListener?.("webglcontextlost",()=>{if(!N)return;let re=document.createElement("canvas");n=re.getContext("2d",{alpha:!1,desynchronized:!0}),t.replaceWith(re),t=re,N=!1,e=s,R=L=0,we=-10,z()},{once:!0})}}catch(G){console.warn("Graphics fallback",G),t=document.createElement("canvas")}N||(z(),n=t.getContext("2d",{alpha:!1,desynchronized:!0})),i.append(t);function Z(G,xe=E,re=1,I=0){S.set((xe===E?P:new De().multiplyMatrices(P,xe)).elements),e.draw(G.a,G.count,G.b,G.n,G.mode,re,I)}function j(G){let xe=G.clone().applyMatrix4(P),re=-xe.z||1e-5;return{x:.5+v*xe.x/re/R,y:.5-v*xe.y/re/L,d:re,f:v/R}}function he(G,xe,re,I=re){Z(G,qi(xe,U,Ue(re,I,1)))}function ae(G,xe,re){let I=u[G.type],pe=G.p,Y=qi(pe,G.q),ee=G.type?0:G.sweep*.69,$=Ue(.754,.592,-.283).applyQuaternion(G.q.clone().invert()),_e=.52+.43*nt($.y)+.08*Math.abs($.x),ye=13*nt($.y*2-.5);Z(re?I.back:I.body,Y,_e,ye);for(let C=0;C<2;C++){let T=C?1:-1;if(Z(I.w[C],Y.clone().multiply(qi(Ue(T*2.1,0,0),Pt(0,-T*ee,0))),_e,ye),(!G.tail||C)&&Z(I.tail[C],Y,.63+.43*nt(T*$.x),1),G.msl>C&&Z(I.missiles[C],Y.clone().multiply(qi(Ue(T*3,-.13,1.47)))),!re&&G.rpm>.62&&G.engine!==T){Z(I.engines[C],Y);let V=Ue(T*I.d,-.09,8.47).applyMatrix4(Y),ne=G.rpm>.99?3.5:1.85+.24*G.rpm;if(he(M[G.rpm>.99?7:4],V,ne),G.rpm>1)for(let ce=1;ce<=9;ce++){let K=(G.rpm-1)*3.2+.22;he(M[Math.max(0,7-ce)],Ue(T*I.d,-.09,8.36+ce*K).applyMatrix4(Y),1.82-.057*ce)}}if(Math.abs(G.g)>4)for(let V=0;V<5;V++){let ne=Ue(T*(2.5+V*.61),.65,.85+V*.64).applyMatrix4(Y);he(b[0],ne,3.9,1.1)}}}let se=new It;for(let G=0;G<2*$s;G++)se.face([0,0,0],[0,0,0],[0,0,0],[0,0,0],0);let k=se.bake(e,9),X=new Float32Array(r,k.a,k.count*5),ie=new Uint32Array(r,k.b,k.n*4);function le(G,xe){if(!G.wake||G.dead||G.p.distanceTo(O)>2300)return;let re=[gd(G,xe),...G.wake],I=0;for(let pe of["left","right"]){let Y=null;for(let ee=0;ee<re.length;ee++){let $=re[ee][pe],_e=nt((xe-re[ee].t)*1.5),ye=ee?$.clone().sub(re[ee-1][pe]):G.v.clone().negate();ye.lengthSq()<.001&&(ye=G.v.clone().negate());let C=ye.cross(O.clone().sub($)).normalize().multiplyScalar(.074+_e*.54),T=[$.clone().add(C),$.clone().sub(C)];if(Y){let V=re[ee].strength*(1-_e)**1.39,ne=Ot(237,249,255,Math.round((N?76:31)*V));ie[I*8+3]=ie[I*8+7]=ne;let ce=20*I;for(let K of[Y[0],Y[1],T[1],T[0]])X[ce]=K.x,X[ce+1]=K.y,X[ce+2]=K.z,ce+=5;I++}Y=T}}S.set(P.elements),e.draw(k.a,k.count,k.b,I*2,9,1,-1,!0)}let we=-10;function be(G,xe,re,I,pe,Y){let ee=G.a,$=G.b,_e=I/pe,ye=Math.max(32,Math.round(I*Y)),C=Math.max(32,Math.round(pe*Y));ye*C>25e5&&(ye=Math.floor(Math.sqrt(247e4*_e)),C=Math.floor(ye/_e)),(R!==ye||L!==C)&&(R=t.width=ye,L=t.height=C,N||(w=new ImageData(new Uint8ClampedArray(r,e.pixels(),ye*C*4),ye,C)));let T=xe.chase||ee.dead,V=Ue(re.x*.01,re.y*.01,re.z*.01),ne=xe.zoom,ce=nt((Math.abs(Math.sin(xe.yaw))-.052)*5.8);V.x+=.104*ce*Math.sign(Math.sin(xe.yaw)),V.y+=.038*ce+.032*nt(-xe.pitch*2);let K=re.motion*(Math.max(0,Math.abs(ee.g)-4)*57e-5+(ee.flash>0?.002:0));if(!T)U=ee.q.clone().multiply(xe.heading).multiply(Pt((re.pitch||0)*Ct+Math.sin(G.time*43)*K,-re.yaw*Ct,re.tilt*Ct)),O=Ue(0,1.37,-5.84).add(V).applyQuaternion(ee.q).add(ee.p),v=Math.max(L*1.02,Math.min(R,L*2.25))*.5/Math.tan(re.fov*Ct*.5)*ne;else{let fe=ee.q.clone(),Oe=Ue(1,0,0).applyQuaternion(fe).y,Me=Ue(0,1,0).applyQuaternion(fe).y;fe.multiply(Pt(0,0,-Math.atan2(Oe,Me)*(1-re.roll)));let ze=re.distance*Math.max(1,.82/_e);U=fe.multiply(Pt(-Math.atan2(re.height,ze)-xe.orbitY,-xe.orbitX,0)),O=Ue(re.offset,0,ze).applyQuaternion(U).add(ee.p),O.y=Math.max(O.y,c(O.x,O.z)+2),U=U.clone().multiply(Pt(.135/ne,0,0)),v=Math.max(L*1.05,Math.min(R,L*2.2))*.5/Math.tan(re.lens*Ct*.5)*ne}if(N){let fe=Ue(.754,.592,-.283).normalize(),Oe=new De().lookAt(fe,rS,Ue(0,1,0)).setPosition(ee.p).invert(),Me=new De().makeScale(1/12,1/12,-1/12).multiply(Oe),ze=qi(ee.p,ee.q),ke=u[ee.type],at=[[ke.body,ze]];for(let B=0;B<2;B++){let Ce=B?1:-1,te=ze.clone().multiply(qi(Ue(Ce*2.1,0,0),Pt(0,ee.type?0:-Ce*ee.sweep*.69,0)));at.push([ke.w[B],te]),(!ee.tail||B)&&at.push([ke.tail[B],ze])}e.jetShadow(Me,at)}if(!T&&ee.type===0&&(Math.abs(G.time-we)>.14||G.time===0)){we=G.time;let fe=qi(O,ee.q.clone().multiply(Pt(.018,vt,0)));S.set(fe.elements),e.start(192,64,100,G.time,O.y,!0),P=fe.clone().invert();for(let Oe of h.chunks)Oe.p.clone().applyMatrix4(P).z<1600&&Z(Oe.lod);Z(u[$.type].body,qi($.p,$.q)),e.capture()}let Ee=qi(O,U);P=Ee.clone().invert(),F=_t(U),S.set(Ee.elements),e.start(R,L,v,G.time,O.y);let de=(fe,Oe)=>{let Me=fe.clone().applyMatrix4(P);return Me.z<Oe&&Math.abs(Me.x)<-Me.z*R/(2*v)+Oe*1.7&&Math.abs(Me.y)<-Me.z*L/(2*v)+Oe*1.7};for(let fe of h.chunks)de(fe.p,fe.radius)&&Z(fe.p.distanceToSquared(O)>41e6?fe.lod:fe.m);O.length()<13e3&&de(Ue(-250,0,1e3),1800)&&(Z(h.street),Z(h.city),O.length()<5900&&(Z(h.trees),Z(h.palms),N||Z(h.shadows)));for(let fe of G.bogeys||[$])re.originalAirframes?.has(fe.modelId)||ae(fe,xe,!1);G.escort&&!re.originalAirframes?.has(G.escort.modelId)&&ae(G.escort,xe,!1),T?re.originalAirframes?.has(ee.modelId)||ae(ee,xe,!1):re.originalCockpit||ae(ee,xe,!0),T&&le(ee,G.time);for(let fe of G.bogeys||[$])fe.los&&le(fe,G.time);let Ae=0;if(N)e.clouds(Ee,2*v/R,2*v/L,re.quality===1?.59:Y<.81?.78:1);else{let fe=Ue(0,1,0),Oe=new yt().setFromRotationMatrix(new De().lookAt(O,O.clone().add(F),fe));for(let Me=0;Me<kn.length;Me++){let ze=kn[Me],ke=ze.pos.distanceTo(O);if(ke<ze.w*.37&&(Ae=Math.max(Ae,nt((.37-ke/ze.w)*3.1))),ke>17900||!de(ze.pos,ze.w*.69)||ke<ze.w*.1)continue;let at=Math.abs(ze.pos.y-O.y)/ke,B=nt((18e3-ke)/5e3)*nt((ke/ze.w-.1)*3),Ce=nt((at-.37)*3.9);for(let te=0;te<2;te++){let ue=B*(te?Ce:1-Ce);if(ue<.06)continue;let Le=q[Me%ci+te*ci][Je(Math.round(ue*8)-1,0,7)];Z(Le,qi(ze.pos,Oe,Ue(ze.w,ze.w*(.5+.47*at),1)))}}}for(let fe of G.effects){let Oe=1-fe.life/fe.max;fe.kind==="smoke"||fe.kind==="trail"?he(b[Math.floor((1-Oe)*4)],fe.p,(3+fe.size*Oe)*2):he(M[Math.floor(7*(1-Oe))],fe.p,fe.size*(fe.kind==="boom"?Oe*4+.6:5))}for(let fe of G.shots)fe.rocket&&!re.originalStores?.has(fe.storeId)&&he(M[7],fe.p,7);let et=qi(ee.p,ee.q),me=et.clone().multiply(qi(Ue(0,1.37,-5.84)));if(!T&&(re.canopyRain&&(N?e.canopyRain(G.time,R,L,ee.speed,.95):hg(w.data,R,L,G.time,ee.speed,.95)),!re.originalCockpit)){Z(g,me),Z(x,me),Z(_,me);let fe=Ue(.754,.592,-.283).applyQuaternion(ee.q.clone().invert());Z(f[ee.type],me,.91+.2*fe.y,.42*fe.x)}return e.finish?.(re.quality!==1),N||n.putImageData(w,0,0),{project:j,cam:O,rot:U,external:T,cockpit:(fe,Oe)=>{let Me=(fe-.5)*2.12,ze=(.443-Oe)*1.193,ke=.64-.24*Me*Me+(Oe>.53?.06:0);return j(Ue(Me*ke,ze*ke,-ke).applyMatrix4(me))},usesPanelAtlas:!T&&!re.originalCockpit,haze:Ae,front:F,ground:c,renderer:N?"WebGL":"Software"}}return{render:be,ground:c,get canvas(){return t},get gpu(){return N}}}function yg(i,e,t="sky.png"){let n=new cr().load(t);n.flipY=!1,n.colorSpace=dn,n.generateMipmaps=!1,n.minFilter=Vt;let r=new li({side:oi,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1,uniforms:{skyMap:{value:n},eyeHeight:{value:0}},vertexShader:"varying vec3 skyRay;void main(){skyRay=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 skyRay;uniform sampler2D skyMap;uniform float eyeHeight;
      ${nc}
      void main(){gl_FragColor=vec4(visualSky(normalize(skyRay),skyMap,eyeHeight),1.);}`}),s=new St(new Ha(12e4,32,20),r);s.name="daylight-atmosphere",s.frustumCulled=!1,s.renderOrder=-1e3,i.add(s);let a=new Na($a().pixels,Nt,Ft,Kt*ci);a.format=Gs,a.type=Ri,a.wrapS=a.wrapT=a.wrapR=an,a.minFilter=a.magFilter=Vt,a.unpackAlignment=1,a.generateMipmaps=!1,a.needsUpdate=!0;let o=new Tt;o.setAttribute("position",new Ht([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,2,1,3]);let l=new Ke,c=new He,h=new D,u=[],d=[],f=og(),m=ag(),y=0,p=null,g={value:new D},x={value:null},_=new WeakSet;function M(S){S?.traverse?.(E=>{let R=Array.isArray(E.material)?E.material:[E.material];for(let L of R){if(!L||_.has(L)||L.isShaderMaterial||L.isRawShaderMaterial)continue;_.add(L);let v=L.onBeforeCompile,w=L.customProgramCacheKey,O=w.call(L);L.onBeforeCompile=function(P,U){v.call(this,P,U),!(!P.vertexShader.includes("#include <project_vertex>")||!P.fragmentShader.includes("#include <opaque_fragment>"))&&(P.uniforms.weatherShadowMap=x,P.uniforms.weatherPage=g,P.vertexShader=`varying vec3 cloudGroundWS;
`+P.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 cloudGroundWS=(modelMatrix*vec4(transformed,1.)).xyz;`),P.fragmentShader=`varying vec3 cloudGroundWS;
`+ng+`
`+P.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight*=weatherGroundShade(cloudGroundWS);
#include <opaque_fragment>`))},L.customProgramCacheKey=()=>O+"|visualCloudFootprintV21",L.needsUpdate=!0}})}function b(){let S=new Bl({glslVersion:Tl,vertexShader:rc,fragmentShader:sc,uniforms:{rect:{value:new Qe},toWorld:{value:l},lens:{value:c},cloud:{value:new Qe},style:{value:new Qe},volume:{value:a},depthCodec:{value:h}},transparent:!0,depthWrite:!1,depthTest:!0,toneMapped:!1,blending:er}),E=new St(o,S);return E.name="bounded-cloud-volume",E.frustumCulled=!1,E.matrixAutoUpdate=!1,i.add(E),u.push(E),E}return{shadeModel:M,sunDirection:new D(...rg).normalize(),update(S,E=0,R=1){let L=S.matrixWorld.elements,v=S.projectionMatrix.elements,w=0;d.length=0;let O=m(S.position,E);p||(p=new Dn(O.data,O.size,O.size,Hs),p.minFilter=p.magFilter=Vt,p.generateMipmaps=!1,x.value=p),y!==O.revision&&(p.needsUpdate=!0,y=O.revision),g.value.set(O.x,O.z,O.span),s.position.copy(S.position),r.uniforms.eyeHeight.value=S.position.y,c.set(v[0],v[5]),l.setFromMatrix4(S.matrixWorld),h.set(S.near,S.far,e.capabilities.logarithmicDepthBuffer?2:1);for(let P of f(S.position,E)){let U=ac(P.pos,P.w,L,v[0],v[5],Ks.far,Ks.fade,P.shape);U&&(U.kind=P.kind,U.shape=P.shape,d.push(U))}d.sort((P,U)=>U.d-P.d);for(let P of d){let U=u[w]||b(),F=U.material.uniforms;U.visible=!0,U.renderOrder=10+w++,F.rect.value.set(P.l,P.b,P.r,P.t),F.cloud.value.set(P.x/P.w,P.y/P.w,P.z/P.w,P.w),F.style.value.set(P.kind,P.opacity,Math.min(1.15,Math.max(.55,R))*(P.d>6*P.w?22:36),P.shape)}for(let P=w;P<u.length;P++)u[P].visible=!1},dispose(){i.remove(s),s.geometry.dispose(),r.dispose(),n.dispose(),p?.dispose(),o.dispose(),a.dispose();for(let S of u)i.remove(S),S.material.dispose();u.length=0}}}var Sd=new WeakMap,hc=class extends Ii{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let s=new mn(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,a=>{this.parse(a,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,pt,n).catch(n)}decodeDracoFile(e,t,n,r,s=Gt,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:s};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Sd.has(e)){let l=Sd.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let r,s=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(s,a).then(l=>(r=l,new Promise((c,h)=>{r._callbacks[s]={resolve:c,reject:h},r.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{r&&s&&this._releaseTask(r,s)}),Sd.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new Tt;e.index&&t.setIndex(new it(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let r=e.attributes[n],s=r.name,a=r.array,o=r.itemSize,l=new it(a,o);s==="color"&&(this._assignVertexColorSpace(l,r.vertexColorSpace),l.normalized=!(a instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==pt)return;let n=new We;for(let r=0,s=e.count;r<s;r++)n.fromBufferAttribute(e,r),lt.toWorkingColorSpace(n,pt),e.setXYZ(r,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new mn(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((r,s)=>{n.load(e,r,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let r=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let s=aS.toString(),a=["/* draco decoder */",r,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([a]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(s){let a=s.data;switch(a.type){case"decode":r._callbacks[a.id].resolve(a);break;case"error":r._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(r,s){return r._taskLoad>s._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function aS(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(l),c),m=f.attributes.map(y=>y.array.buffer);f.index&&m.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},m)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,l,c){let h=c.attributeIDs,u=c.attributeTypes,d,f,m=o.GetEncodedGeometryType(l);if(m===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(m===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let p in h){let g=self[u[p]],x,_;if(c.useUniqueIDs)_=h[p],x=o.GetAttributeByUniqueId(d,_);else{if(_=o.GetAttributeId(d,a[h[p]]),_===-1)continue;x=o.GetAttribute(d,_)}let M=r(a,o,d,p,g,x);p==="color"&&(M.vertexColorSpace=c.vertexColorSpace),y.attributes.push(M)}return m===a.TRIANGULAR_MESH&&(y.index=n(a,o,d)),a.destroy(d),y}function n(a,o,l){let h=l.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(l,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function r(a,o,l,c,h,u){let d=u.num_components(),m=l.num_points()*d,y=m*h.BYTES_PER_ELEMENT,p=s(a,h),g=a._malloc(y);o.GetAttributeDataArrayForAllPoints(l,u,p,y,g);let x=new h(a.HEAPF32.buffer,g,m).slice();return a._free(g),{name:c,array:x,itemSize:d}}function s(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}function oS(i){try{let e=typeof location<"u"?location.href:void 0;return new URL(i,e).origin}catch{return null}}function xg(i){if(!i)return null;let e=i.length,t=i.indexOf("?"),n=i.indexOf("#");t!==-1&&(e=Math.min(e,t)),n!==-1&&(e=Math.min(e,n));let r=i.lastIndexOf(".",e),s=i.lastIndexOf("/",e),a=i.indexOf("://");return a!==-1&&a+2===s||r===-1||r<s?null:i.substring(r+1,e)||null}var dc=class{static pending=new Map;static session=null;static setXRSession(i){i!==this.session&&(this.flushPending(),this.session=i)}static requestAnimationFrame(i){let{session:e,pending:t}=this,n,r=()=>{t.delete(n),i()};return n=e?e.requestAnimationFrame(r):requestAnimationFrame(r),t.set(n,i),n}static cancelAnimationFrame(i){let{pending:e,session:t}=this;e.delete(i),t?t.cancelAnimationFrame(i):cancelAnimationFrame(i)}static flushPending(){this.pending.forEach((i,e)=>{i(),this.cancelAnimationFrame(e)})}},lS=class{constructor(){this._owners=new Map,this._references=new Map,this._totalBytes=0}track(i,e,t={}){let n=this._owners.get(i);if(n||(n=new Set,this._owners.set(i,n)),n.has(e))return;n.add(e);let r=this._references.get(e);if(!r){let{label:s=null,bytes:a=0,dispose:o=null}=t;r={count:0,label:s,bytes:Math.round(a),dispose:o},this._references.set(e,r),this._totalBytes+=r.bytes}r.count++}release(i,e){let t=this._owners.get(i);t&&t.has(e)&&(t.delete(e),t.size===0&&this._owners.delete(i),this._releaseReference(e))}releaseAll(i){let e=this._owners.get(i);e&&(this._owners.delete(i),e.forEach(t=>this._releaseReference(t)))}getBytes(i,e=null){let t=this._owners.get(i);if(!t)return 0;let n=0;return t.forEach(r=>{let s=this._references.get(r);(e===null||s.label===e)&&(n+=s.bytes)}),n}getTotalBytes(){return this._totalBytes}getBytesByLabel(i={}){return this._references.forEach(({label:e,bytes:t})=>{i[e]=(i[e]||0)+t}),i}_releaseReference(i){let e=this._references.get(i);e.count--,e.count===0&&(this._references.delete(i),this._totalBytes-=e.bytes,e.dispose&&e.dispose(i))}},_g=2**30,Ad=class{get cachedBytes(){return this.resourceTracker.getTotalBytes()}get unloadPriorityCallback(){return this._unloadPriorityCallback}set unloadPriorityCallback(i){i.length===1?(console.warn('LRUCache: "unloadPriorityCallback" function has been changed to take two arguments.'),this._unloadPriorityCallback=(e,t)=>{let n=i(e),r=i(t);return n<r?-1:+(n>r)}):this._unloadPriorityCallback=i}constructor(){this.minSize=6e3,this.maxSize=8e3,this.minBytesSize=.3*_g,this.maxBytesSize=.4*_g,this.unloadPercent=.05,this.autoMarkUnused=!0,this.resourceTracker=new lS,this.itemSet=new Map,this.usedSet=new Set,this.callbacks=new Map,this.unloadingHandle=-1,this.loadedSet=new Set,this._unloadPriorityCallback=null,this._itemList=[];let i=this.itemSet;this.defaultPriorityCallback=e=>i.get(e)}isFull(){return this.itemSet.size>=this.maxSize||this.resourceTracker.getTotalBytes()>=this.maxBytesSize}getMemoryUsage(i){return console.warn('LRUCache: "getMemoryUsage" is deprecated. Use "resourceTracker.getBytes", instead.'),this.resourceTracker.getBytes(i)}setMemoryUsage(i,e){console.warn('LRUCache: "setMemoryUsage" is deprecated and does nothing. Track memory with "resourceTracker", instead.')}add(i,e){let t=this.itemSet;if(t.has(i)||this.isFull())return!1;let n=this.usedSet,r=this.callbacks;return n.add(i),t.set(i,Date.now()),r.set(i,e),!0}has(i){return this.itemSet.has(i)}remove(i){let e=this.usedSet,t=this.itemSet,n=this.callbacks,r=this.loadedSet;return t.has(i)?(n.get(i)(i),e.delete(i),t.delete(i),n.delete(i),r.delete(i),!0):!1}setLoaded(i,e){let{itemSet:t,loadedSet:n}=this;t.has(i)&&(e===!0?n.add(i):n.delete(i))}markUsed(i){let e=this.itemSet,t=this.usedSet;e.has(i)&&!t.has(i)&&(e.set(i,Date.now()),t.add(i))}markUnused(i){this.usedSet.delete(i)}markAllUnused(){this.usedSet.clear()}isUsed(i){return this.usedSet.has(i)}unloadUnusedContent(){let{unloadPercent:i,minSize:e,maxSize:t,itemSet:n,usedSet:r,loadedSet:s,minBytesSize:a,maxBytesSize:o,resourceTracker:l,_itemList:c}=this,h=n.size-r.size,u=n.size-s.size,d=l.getTotalBytes(),f=Math.max(Math.min(n.size-e,h),0),m=d-a,y=this.unloadPriorityCallback||this.defaultPriorityCallback,p=!1,g=f>0&&h>0||u&&n.size>t;if(h&&d>a||u&&d>o||g){c.length=n.size;let x=0;for(let v of n.keys())c[x]=v,x++;c.sort((v,w)=>{let O=r.has(v);if(O===r.has(w)){let P=s.has(v);return P===s.has(w)?-y(v,w):P?1:-1}return O?1:-1});let _=Math.max(e*i,f*i),M=Math.ceil(Math.min(_,h,f)),b=Math.max(i*m,i*a),S=Math.min(b,m),E=0,R=0;for(;E<c.length&&(l.getTotalBytes()>o||n.size>t);){let v=c[E];if(n.has(v)){if(r.has(v)&&s.has(v)||l.getTotalBytes()-l.getBytes(v)<o&&n.size<=t)break;this.remove(v),R++}E++}for(;E<c.length&&(d-l.getTotalBytes()<S||R<M);){let v=c[E];if(n.has(v)){if(r.has(v)||l.getTotalBytes()-l.getBytes(v)<a&&R>=M)break;this.remove(v),R++}E++}c.length=0;let L=d-l.getTotalBytes();p=R<f||L<m&&R<h,p&&=R>0}p&&(this.unloadingHandle=dc.requestAnimationFrame(()=>this.scheduleUnload()))}scheduleUnload(){dc.cancelAnimationFrame(this.unloadingHandle),this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,this.unloadUnusedContent()}))}},cS=class extends DOMException{constructor(){super("PriorityQueue: Item removed","AbortError")}},Zr=class{get running(){return this.items.length!==0||this.currJobs!==0}constructor(){this.maxJobs=6,this.items=[],this.callbacks=new Map,this.currJobs=0,this.scheduled=!1,this.autoUpdate=!0,this.priorityCallback=null,this._schedulingCallback=i=>{dc.requestAnimationFrame(i)},this._runjobs=()=>{this.scheduled=!1,this.tryRunJobs()}}sort(){let i=this.priorityCallback,e=this.items;i!==null&&e.sort(i)}has(i){return this.callbacks.has(i)}add(i,e){let t={callback:e,reject:null,resolve:null,promise:null};return t.promise=new Promise((n,r)=>{let s=this.items,a=this.callbacks;t.resolve=n,t.reject=r,s.unshift(i),a.set(i,t),this.autoUpdate&&this.scheduleJobRun()}),t.promise}remove(i){let e=this.items,t=this.callbacks,n=e.indexOf(i);if(n!==-1){let r=t.get(i);r.promise.catch(s=>{if(s.name!=="AbortError")throw s}),r.reject(new cS),e.splice(n,1),t.delete(i)}}removeByFilter(i){let{items:e}=this;for(let t=0;t<e.length;t++){let n=e[t];i(n)&&(this.remove(n),t--)}}tryRunJobs(){this.sort();let i=this.items,e=this.callbacks,t=this.maxJobs,n=0,r=()=>{this.currJobs--,this.autoUpdate&&this.scheduleJobRun()};for(;t>this.currJobs&&i.length>0&&n<t;){this.currJobs++,n++;let s=i.pop(),{callback:a,resolve:o,reject:l}=e.get(s);e.delete(s);let c;try{c=a(s)}catch(h){l(h),r();continue}c instanceof Promise?c.then(o).catch(l).finally(r):(o(c),r())}}flush(i){let{items:e,callbacks:t}=this,n=e.indexOf(i);if(!t.has(i))return;let{callback:r,resolve:s,reject:a}=t.get(i);t.delete(i),e.splice(n,1);let o;try{o=r(i)}catch(l){a(l);return}return o instanceof Promise?o.then(s).catch(a):s(o),o}scheduleJobRun(){this.scheduled||=(this._schedulingCallback(this._runjobs),!0)}},hS=class{get running(){for(let i of this.originQueues.values())if(i.running)return!0;return!1}get maxJobsPerOrigin(){return this._maxJobsPerOrigin}set maxJobsPerOrigin(i){this._maxJobsPerOrigin=i,this.originQueues.forEach(e=>e.maxJobs=i)}get maxJobs(){return this.maxJobsPerOrigin}set maxJobs(i){console.warn('DownloadPriorityQueue: "maxJobs" is no longer valid and limits jobs per server origin. Use "maxJobsPerOrigin", instead.'),this.maxJobsPerOrigin=i}get priorityCallback(){return this._priorityCallback}set priorityCallback(i){this._priorityCallback=i,this.originQueues.forEach(e=>e.priorityCallback=i)}constructor(){this.originQueues=new Map,this._itemQueues=new WeakMap,this._maxJobsPerOrigin=6,this._priorityCallback=null}add(i,e,t,n=null){this.originQueues.forEach((l,c)=>{l.running||this.originQueues.delete(c)});let r=i===null?null:oS(i),s=this.originQueues.get(r);s||(s=new Zr,s.maxJobs=this._maxJobsPerOrigin,s.priorityCallback=this._priorityCallback,this.originQueues.set(r,s));let a=this._itemQueues.get(e);if(a&&a!==s&&a.has(e))throw Error("DownloadPriorityQueue: Item is already queued with a different url origin.");this._itemQueues.set(e,s);let o=s.add(e,t);return n!==null&&(n.aborted?this.remove(e):n.addEventListener("abort",()=>this.remove(e),{once:!0})),o}remove(i){let e=this._itemQueues.get(i);e&&(e.remove(i),this._itemQueues.delete(i))}has(i){let e=this._itemQueues.get(i);return!!(e&&e.has(i))}};var Qa=6378137,cE=1/298.257223563,uS=6356752314245179e-9,Mg=[Qa,Qa,uS],uc={inView:!1,error:1/0,distanceFromCamera:1/0};function pc(i){return i===4||i===-1}function Bn(i,e){return mc(i)&&i.traversal.lastFrameVisited===e&&i.traversal.used}function mc(i){return!!i.traversal}function io(i){let{children:e}=i,t=e.length===0||mc(e[e.length-1]),n=!i.internal.hasUnrenderableContent||pc(i.internal.loadingState);return t&&n}function jr(i){return i.traversal.unconditionallyRefine}function eo(i,e,t=!0){if(mc(i)&&(e.ensureChildrenArePreprocessed(i),i.traversal.lastFrameVisited!==e.frameCount&&(i.traversal.wasInFrustum=i.traversal.inFrustum,i.traversal.wasSetActive=i.traversal.active,i.traversal.wasSetVisible=i.traversal.visible,i.traversal.usedLastFrame=i.traversal.used,i.traversal.lastFrameVisited=e.frameCount,i.traversal.used=!1,i.traversal.inFrustum=!1,i.traversal.isLeaf=!1,i.traversal.visible=!1,i.traversal.active=!1,i.traversal.error=1/0,i.traversal.distanceFromCamera=1/0,i.traversal.allChildrenReady=!1,i.traversal.allChildrenLoaded=!1,i.traversal.kicked=!1,i.traversal.allUsedChildrenProcessed=!1,t&&(e.calculateTileViewErrorWithPlugin(i,uc),i.traversal.inFrustum=uc.inView,i.traversal.error=uc.error,i.traversal.distanceFromCamera=uc.distanceFromCamera),i.traversal.unconditionallyRefine=i.internal.hasUnrenderableContent,!i.traversal.unconditionallyRefine))){let n=i.parent;for(;n&&n.traversal.unconditionallyRefine;)n=n.parent;n&&n.geometricError<=i.geometricError&&(i.traversal.unconditionallyRefine=!0)}}function Td(i,e,t=!1){if(eo(i,e),t?e.markTileUsed(i):fc(i),jr(i)&&io(i)){let n=i.children;for(let r=0,s=n.length;r<s;r++)Td(n[r],e,t)}}function Sg(i,e){if(eo(i,e),i.traversal.usedLastFrame&&(fc(i),i.traversal.wasSetActive&&(i.traversal.active=!0),(!i.traversal.active||jr(i))&&io(i))){let t=i.children;for(let n=0,r=t.length;n<r;n++)Sg(t[n],e)}}function fc(i){i.traversal.used=!0}function dS(i,e){return!(i.traversal.error<=e.errorTarget&&!jr(i)||e.maxDepth>0&&i.internal.depth+1>=e.maxDepth||!io(i))}function Tg(i,e){let{frameCount:t}=e,{children:n}=i;for(let r=0,s=n.length;r<s;r++){let a=n[r];Bn(a,t)&&(a.traversal.active&&(a.traversal.kicked=!0,a.traversal.active=!1),Tg(a,e))}}function vg(i){return!jr(i)&&(!i.internal.hasContent||pc(i.internal.loadingState))}function wg(i,e){if(eo(i,e),!i.traversal.inFrustum)return;let t=i.parent;if(t&&t.refine==="ADD"&&!t.internal.hasUnrenderableContent&&i.geometricError>0&&i.traversal.error*(t.geometricError/i.geometricError)<=e.errorTarget)return;if(!dS(i,e)){fc(i);return}let n=!1,r=!1,s=i.children;for(let a=0,o=s.length;a<o;a++){let l=s[a];wg(l,e),n||=Bn(l,e.frameCount),r||=l.traversal.inFrustum}if(i.refine==="REPLACE"&&!r&&s.length!==0){i.traversal.inFrustum=!1,e.markTileUsed(i);for(let a=0,o=s.length;a<o;a++)Td(s[a],e,!0)}else if(fc(i),i.refine==="REPLACE"&&n&&(e.loadSiblings||e.loadAncestors))for(let a=0,o=s.length;a<o;a++)Td(s[a],e)}function Eg(i,e){let t=e.frameCount;if(!Bn(i,t))return;let n=i.children,r=!1;for(let a=0,o=n.length;a<o;a++){let l=n[a];r||=Bn(l,t)}if(!r)i.traversal.isLeaf=!0;else{for(let o=0,l=n.length;o<l;o++)Eg(n[o],e);let a=!0;for(let o=0,l=n.length;o<l;o++){let c=n[o];if(Bn(c,t)){let h=!jr(c),u=!c.internal.hasContent||pc(c.internal.loadingState);h&&u||c.traversal.allChildrenLoaded||(a=!1)}}i.traversal.allChildrenLoaded=a}let s=!0;for(let a=0,o=n.length;a<o;a++){let l=n[a];Bn(l,e.frameCount)&&!l.traversal.allUsedChildrenProcessed&&(s=!1)}i.traversal.allUsedChildrenProcessed=s&&io(i)}function Ag(i,e){if(!Bn(i,e.frameCount))return;let t=i.children;if(i.refine==="REPLACE"&&e.loadAncestors&&!i.traversal.allChildrenLoaded&&!jr(i)&&(i.traversal.isLeaf=!0),i.traversal.isLeaf){if(!jr(i)&&(i.traversal.active=!0,io(i)&&i.internal.hasContent&&!pc(i.internal.loadingState)))for(let r=0,s=t.length;r<s;r++)Sg(t[r],e);return}let n=t.length>0;for(let r=0,s=t.length;r<s;r++){let a=t[r];Ag(a,e),Bn(a,e.frameCount)&&!(a.traversal.active&&vg(a))&&!a.traversal.allChildrenReady&&(n=!1)}i.traversal.allChildrenReady=n,i.refine==="REPLACE"&&!n&&i.traversal.wasSetActive&&vg(i)&&(i.traversal.active=!0,Tg(i,e))}function Rg(i,e){eo(i,e,!1);let t=Bn(i,e.frameCount);if(t&&(i.internal.hasUnrenderableContent&&(e.markTileUsed(i),e.queueTileForDownload(i)),i.refine==="ADD"&&(i.traversal.active=!0),(i.traversal.active||i.traversal.kicked)&&i.internal.hasContent&&(e.markTileUsed(i),i.traversal.allUsedChildrenProcessed&&e.queueTileForDownload(i),i.internal.loadingState!==4&&(i.traversal.active=!1)),e.loadAncestors&&i.internal.hasContent&&(e.markTileUsed(i),e.queueTileForDownload(i)),i.internal.virtualChildCount>0&&i.internal.hasContent&&e.markTileUsed(i),i.traversal.visible=i.internal.hasRenderableContent&&i.traversal.active&&i.traversal.inFrustum&&i.internal.loadingState===4,e.stats.used++,i.traversal.inFrustum&&e.stats.inFrustum++),t||mc(i)&&i.traversal.usedLastFrame){let n=!1,r=!1;t?(n=i.traversal.active,r=e.displayActiveTiles&&i.traversal.active||i.traversal.visible):eo(i,e,!1),i.internal.hasRenderableContent&&i.internal.loadingState===4?(n&&e.stats.active++,r&&e.stats.visible++,i.traversal.wasSetActive!==n&&e.invokeOnePlugin(a=>a.setTileActive&&a.setTileActive(i,n)),i.traversal.wasSetVisible!==r&&e.invokeOnePlugin(a=>a.setTileVisible&&a.setTileVisible(i,r))):i.internal.hasRenderableContent||(r=i.traversal.active&&i.traversal.inFrustum,i.traversal.wasSetVisible!==r&&e.invokeOnePlugin(a=>a.setEmptyTileVisible&&a.setEmptyTileVisible(i,r))),i.traversal.visible=r,i.traversal.active=n;let s=i.children;for(let a=0,o=s.length;a<o;a++)Rg(s[a],e)}}function fS(i,e){wg(i,e),Eg(i,e),Ag(i,e),Rg(i,e)}function pS(i){let e=null;return()=>{e===null&&(e=dc.requestAnimationFrame(()=>{e=null,i()}))}}function Cg(i,e=null,t=null){let n=[];for(n.push(i),n.push(null),n.push(0);n.length>0;){let r=n.pop(),s=n.pop(),a=n.pop();if(e&&e(a,s,r)){t&&t(a,s,r);return}let o=a.children;if(o)for(let l=o.length-1;l>=0;l--)n.push(o[l]),n.push(a),n.push(r+1);t&&t(a,s,r)}}var bg=Symbol("PLUGIN_REGISTERED"),fr={inView:!0,error:0,distance:1/0},mS=(i,e)=>{let t=i.priority||0,n=e.priority||0;return t===n?!i.traversal||!e.traversal?0:i.traversal.used===e.traversal.used?i.traversal.error===e.traversal.error?i.traversal.distanceFromCamera===e.traversal.distanceFromCamera?i.internal.depthFromRenderedParent===e.internal.depthFromRenderedParent?0:i.internal.depthFromRenderedParent>e.internal.depthFromRenderedParent?-1:1:i.traversal.distanceFromCamera>e.traversal.distanceFromCamera?-1:1:i.traversal.error>e.traversal.error?1:-1:i.traversal.used?1:-1:t>n?1:-1},gS=(i,e)=>i.traversal.used===e.traversal.used?i.traversal.inFrustum===e.traversal.inFrustum?i.internal.hasUnrenderableContent===e.internal.hasUnrenderableContent?i.traversal.distanceFromCamera===e.traversal.distanceFromCamera?i.internal.depthFromRenderedParent===e.internal.depthFromRenderedParent?0:i.internal.depthFromRenderedParent>e.internal.depthFromRenderedParent?-1:1:i.traversal.distanceFromCamera>e.traversal.distanceFromCamera?-1:1:i.internal.hasUnrenderableContent?1:-1:i.traversal.inFrustum?1:-1:i.traversal.used?1:-1,yS=(i,e)=>i.traversal.lastFrameVisited===e.traversal.lastFrameVisited?i.internal.depthFromRenderedParent===e.internal.depthFromRenderedParent?i.internal.loadingState===e.internal.loadingState?i.internal.hasUnrenderableContent===e.internal.hasUnrenderableContent?i.traversal.error===e.traversal.error?0:i.traversal.error>e.traversal.error?-1:1:i.internal.hasUnrenderableContent?-1:1:i.internal.loadingState>e.internal.loadingState?-1:1:i.internal.depthFromRenderedParent>e.internal.depthFromRenderedParent?1:-1:i.traversal.lastFrameVisited>e.traversal.lastFrameVisited?-1:1,no=(i,e)=>{let t=i.priority??1/0,n=e.priority??1/0;if(t!==n)return t>n?1:-1;if(!i.internal||!e.internal)return 0;let r=i.internal.renderer,s=e.internal.renderer,a=!r.loadAncestors,o=!s.loadAncestors;return a&&o?gS(i,e):mS(i,e)},xS=["3DTILES_bounding_volume_S2","3DTILES_implicit_tiling","3DTILES_metadata","3DTILES_multiple_contents"],Pg=new Ad;Pg.unloadPriorityCallback=yS;var to=new hS;to.maxJobsPerOrigin=25,to.priorityCallback=no;var wd=new Zr;wd.maxJobs=5,wd.priorityCallback=no;var Ed=new Zr;Ed.maxJobs=25,Ed.priorityCallback=(i,e)=>{let t=i.parent,n=e.parent;return t===n?0:t?n?no(t,n):-1:1};var Ig=class{get root(){let i=this.rootTileset;return i?i.root:null}get loadProgress(){let{stats:i,isLoading:e}=this,t=i.queued+i.downloading+i.parsing,n=i.inCacheSinceLoad+ +!!e;return n===0?1:1-t/n}get resourceTracker(){return this.lruCache.resourceTracker}get downloadQueue(){return this._downloadQueue}set downloadQueue(i){i instanceof Zr?console.warn('TilesRenderer: "downloadQueue" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.'):this._downloadQueue=i}constructor(i=null){this.rootLoadingState=0,this.rootTileset=null,this.rootURL=i,this.fetchOptions={},this.plugins=[],this.queuedTiles=[],this.queuedTileSet=new Set,this.cachedSinceLoadComplete=new Set,this.isLoading=!1,this.processedTiles=new WeakSet,this.visibleTiles=new Set,this.activeTiles=new Set,this.usedSet=new Set,this.loadingTiles=new Set,this.lruCache=Pg,this.downloadQueue=to,this.parseQueue=wd,this.processNodeQueue=Ed,this.stats={inCacheSinceLoad:0,inCache:0,queued:0,downloading:0,parsing:0,loaded:0,failed:0,inFrustum:0,used:0,active:0,visible:0,refused:0,tilesProcessed:0},this.frameCount=0,this._dispatchNeedsUpdateEvent=pS(()=>{this.dispatchEvent({type:"needs-update"})}),this.errorTarget=16,this.errorFalloff=0,this.errorFalloffDensity=2e-4,this.displayActiveTiles=!1,this.maxDepth=1/0,this.loadSiblings=!0,this.loadAncestors=!0,this.maxTilesProcessed=250}registerPlugin(i){if(i[bg]===!0)throw Error("TilesRendererBase: A plugin can only be registered to a single tileset");let e=this.plugins,t=i.priority||0,n=e.length;for(let r=0;r<e.length;r++)if((e[r].priority||0)>t){n=r;break}i.calculateBytesUsed&&console.warn('TilesRenderer: Plugin "calculateBytesUsed" is deprecated and no longer called. Track memory with "resourceTracker", instead.'),e.splice(n,0,i),i[bg]=!0,i.init&&i.init(this)}unregisterPlugin(i){let e=this.plugins;if(typeof i=="string"&&(i=this.getPluginByName(i)),e.includes(i)){let t=e.indexOf(i);return e.splice(t,1),i.dispose&&i.dispose(),!0}return!1}getPluginByName(i){return this.plugins.find(e=>e.name===i)||null}invokeOnePlugin(i){let e=[...this.plugins,this];for(let t=0;t<e.length;t++){let n=i(e[t]);if(n)return n}return null}invokeAllPlugins(i){let e=[...this.plugins,this],t=[];for(let n=0;n<e.length;n++){let r=i(e[n]);r&&t.push(r)}return t.length===0?null:Promise.all(t)}traverse(i,e,t=!0){this.root&&Cg(this.root,(n,...r)=>(t&&this.ensureChildrenArePreprocessed(n,!0),i?i(n,...r):!1),e)}getAttributions(i=[]){return this.invokeAllPlugins(e=>e!==this&&e.getAttributions&&e.getAttributions(i)),i}update(){let{lruCache:i,usedSet:e,stats:t,root:n,downloadQueue:r,parseQueue:s,processNodeQueue:a,queuedTiles:o,queuedTileSet:l}=this;if(this.rootLoadingState===0&&(this.rootLoadingState=2,this.invokeOnePlugin(d=>d.loadRootTileset&&d.loadRootTileset()).then(d=>{let f=this.rootURL;f!==null&&this.invokeAllPlugins(m=>f=m.preprocessURL?m.preprocessURL(f,null):f),this.rootLoadingState=4,this.rootTileset=d,this.dispatchEvent({type:"needs-update"}),this.dispatchEvent({type:"load-tileset",tileset:d,url:f}),this.dispatchEvent({type:"load-root-tileset",tileset:d,url:f})}).catch(d=>{this.rootLoadingState=-1,console.error(d),this.rootTileset=null,this.dispatchEvent({type:"load-error",tile:null,error:d,url:this.rootURL})})),!n)return;let c=null;if(this.invokeAllPlugins(d=>{if(d.doTilesNeedUpdate){let f=d.doTilesNeedUpdate();c=c===null?f:!!(c||f)}}),c===!1){this.dispatchEvent({type:"update-before"}),this.dispatchEvent({type:"update-after"});return}this.dispatchEvent({type:"update-before"}),t.inFrustum=0,t.used=0,t.active=0,t.visible=0,t.refused=0,t.tilesProcessed=0,this.frameCount++,e.forEach(d=>i.markUnused(d)),e.clear(),this.prepareForTraversal(),fS(n,this),this.removeUnusedPendingTiles(),o.sort(i.unloadPriorityCallback);let h=0,u=o.length;for(;h<u&&!i.isFull();h++)this.requestTileContents(o[h]);t.refused+=o.length-h,o.length=0,l.clear(),i.scheduleUnload(),(r.running||s.running||a.running)===!1&&this.isLoading===!0&&(this.cachedSinceLoadComplete.clear(),t.inCacheSinceLoad=0,this.dispatchEvent({type:"tiles-load-end"}),this.isLoading=!1),this.dispatchEvent({type:"update-after"})}resetFailedTiles(){this.rootLoadingState===-1&&(this.rootLoadingState=0);let i=this.stats;i.failed!==0&&(this.traverse(e=>{e.internal.loadingState===-1&&(e.internal.loadingState=0)},null,!1),i.failed=0)}calculateTileViewErrorWithPlugin(i,e){this.calculateTileViewError(i,e);let{errorFalloff:t,errorFalloffDensity:n}=this;if(t>0&&Number.isFinite(e.distanceFromCamera)){let o=e.distanceFromCamera*n;e.error-=t*(1-Math.exp(-o*o))}let r=null,s=0,a=1/0;this.invokeAllPlugins(o=>{o!==this&&o.calculateTileViewError&&(fr.inView=!0,fr.error=0,fr.distance=1/0,o.calculateTileViewError(i,fr)&&(r===null&&(r=!0),r&&=fr.inView,fr.inView&&(a=Math.min(a,fr.distance),s=Math.max(s,fr.error))))}),e.inView&&r!==!1?(e.error=Math.max(e.error,s),e.distanceFromCamera=Math.min(e.distanceFromCamera,a)):r?(e.inView=!0,e.error=s,e.distanceFromCamera=a):e.inView=!1}dispose(){[...this.plugins].forEach(t=>{this.unregisterPlugin(t)});let i=this.lruCache,e=[];this.traverse(t=>(e.push(t),!1),null,!1);for(let t=0,n=e.length;t<n;t++)i.remove(e[t]);this.stats={queued:0,parsing:0,downloading:0,failed:0,inFrustum:0,traversed:0,used:0,active:0,visible:0},this.frameCount=0,this.loadingTiles.clear()}dispatchEvent(i){}addEventListener(i,e){}removeEventListener(i,e){}parseTile(i,e,t){return null}prepareForTraversal(){}disposeTile(i){i.traversal.visible&&(i.internal.hasRenderableContent?this.invokeOnePlugin(t=>t.setTileVisible&&t.setTileVisible(i,!1)):this.invokeOnePlugin(t=>t.setEmptyTileVisible&&t.setEmptyTileVisible(i,!1)),i.traversal.visible=!1),i.traversal.active&&i.internal.hasRenderableContent&&this.invokeOnePlugin(t=>t.setTileActive&&t.setTileActive(i,!1)),i.traversal.active=!1;let{scene:e}=i.engineData;e&&this.dispatchEvent({type:"dispose-model",scene:e,tile:i}),i.internal.loadingState===4&&(i.internal.bytesUsed=this.resourceTracker.getBytes(i)),this.resourceTracker.releaseAll(i)}preprocessNode(i,e,t=null){if(this.processedTiles.add(i),this.stats.tilesProcessed++,i.content&&(!("uri"in i.content)&&"url"in i.content&&(i.content.uri=i.content.url,delete i.content.url),i.content.boundingVolume&&!("box"in i.content.boundingVolume||"sphere"in i.content.boundingVolume||"region"in i.content.boundingVolume)&&delete i.content.boundingVolume),i.parent=t,i.children=i.children||[],i.internal={hasContent:!1,hasRenderableContent:!1,hasUnrenderableContent:!1,loadingState:0,basePath:e,depth:-1,depthFromRenderedParent:-1,isVirtual:!1,virtualChildCount:0,renderer:this,bytesUsed:0,tileset:null,...i.internal},i.content?.uri){let n=xg(i.content.uri),r=!!(n&&/json$/.test(n));i.internal.hasContent=!0,i.internal.hasUnrenderableContent=r,i.internal.hasRenderableContent=!r}else i.internal.hasContent=!1,i.internal.hasUnrenderableContent=!1,i.internal.hasRenderableContent=!1;t?(i.internal.depth=t.internal.depth+1,i.internal.depthFromRenderedParent=t.internal.depthFromRenderedParent+ +!!i.internal.hasRenderableContent):(i.internal.depth=0,i.internal.depthFromRenderedParent=+!!i.internal.hasRenderableContent),i.traversal={distanceFromCamera:1/0,error:1/0,inFrustum:!1,wasInFrustum:!1,isLeaf:!1,used:!1,usedLastFrame:!1,visible:!1,wasSetVisible:!1,active:!1,wasSetActive:!1,allChildrenReady:!1,allChildrenLoaded:!1,kicked:!1,allUsedChildrenProcessed:!1,lastFrameVisited:-1},i.refine=t===null?i.refine||"REPLACE":i.refine||t.refine,i.engineData={scene:null,metadata:null,boundingVolume:null},Object.defineProperty(i,"cached",{get(){return console.warn('TilesRenderer: "tile.cached" field has been renamed to "tile.engineData".'),this.engineData},enumerable:!1,configurable:!0}),this.invokeAllPlugins(n=>{n!==this&&n.preprocessNode&&n.preprocessNode(i,e,t)}),i.implicitTiling&&!this.getPluginByName("IMPLICIT_TILING_PLUGIN")&&console.warn("TilesRenderer: Implicit tiling requires the ImplicitTilingPlugin."),i.contents&&console.warn("TilesRenderer: Multiple tile contents are not supported.")}setTileActive(i,e){e?this.activeTiles.add(i):this.activeTiles.delete(i)}setTileVisible(i,e){e?this.visibleTiles.add(i):this.visibleTiles.delete(i),this.dispatchEvent({type:"tile-visibility-change",scene:i.engineData.scene,tile:i,visible:e})}calculateTileViewError(i,e){}removeUnusedPendingTiles(){let{lruCache:i,loadingTiles:e}=this,t=[];for(let n of e)!i.isUsed(n)&&n.internal.loadingState===1&&t.push(n);for(let n=0;n<t.length;n++)i.remove(t[n])}queueTileForDownload(i){let{queuedTileSet:e}=this;i.internal.loadingState!==0||e.has(i)||(e.add(i),this.lruCache.isFull()?this.stats.refused++:this.queuedTiles.push(i))}markTileUsed(i){this.usedSet.add(i),this.lruCache.markUsed(i)}fetchData(i,e){return fetch(i,e)}ensureChildrenArePreprocessed(i,e=this.stats.tilesProcessed<this.maxTilesProcessed){let t=i.children;if(t.length===0||t[t.length-1].traversal)return;let n=r=>{for(let s=0,a=r.length;s<a;s++){let o=r[s];o&&!o.traversal&&this.preprocessNode(o,i.internal.basePath,i)}};e?(this.processNodeQueue.remove(i),n(t)):this.processNodeQueue.has(i)||this.processNodeQueue.add(i,r=>{n(r.children),this._dispatchNeedsUpdateEvent()})}getBytesUsed(i){return console.warn('TilesRenderer: "getBytesUsed" is deprecated. Use "resourceTracker.getBytes", instead.'),this.resourceTracker.getBytes(i)}calculateBytesUsed(i){return console.warn('TilesRenderer: "calculateBytesUsed" is deprecated. Use "resourceTracker.getBytes", instead.'),this.resourceTracker.getBytes(i)}recalculateBytesUsed(i=null){console.warn('TilesRenderer: "recalculateBytesUsed" is deprecated and does nothing. Memory is read from "resourceTracker", instead.')}async preprocessTileset(i,e,t=null){let[n]=i.asset.version.split(".").map(a=>parseInt(a));console.assert(n<=1,"TilesRenderer: asset.version is expected to be a 1.x or a compatible version."),(i.schema||i.schemaUri||i.metadata||i.groups||i.statistics)&&!this.getPluginByName("TILESET_METADATA_PLUGIN")&&console.warn("TilesRenderer: Tileset metadata requires the TilesetMetadataPlugin.");let r=i.extensionsUsed||[];for(let a=0,o=r.length;a<o;a++)xS.includes(r[a])&&console.warn(`TilesRenderer: The "${r[a]}" extension is not supported.`);i.root.internal={...i.root.internal,tileset:i};let s=new URL(e,window.location.href).toString().replace(/\/[^/]*$/,"");this.preprocessNode(i.root,s,t),await this.invokeAllPlugins(a=>a!==this&&a.preprocessTileset&&a.preprocessTileset(i,e,t))}loadRootTileset(){let i=this.rootURL;return this.invokeAllPlugins(e=>i=e.preprocessURL?e.preprocessURL(i,null):i),this.invokeOnePlugin(e=>e.fetchData&&e.fetchData(i,this.fetchOptions)).then(e=>{if(!(e instanceof Response))return e;if(e.ok)return e.json();throw Error(`TilesRenderer: Failed to load tileset "${i}" with status ${e.status} : ${e.statusText}`)}).then(e=>this.preprocessTileset(e,i).then(()=>e))}requestTileContents(i){if(i.internal.loadingState!==0)return;let e=!1,t=null,n=new URL(i.content.uri,i.internal.basePath+"/").toString();this.invokeAllPlugins(y=>n=y.preprocessURL?y.preprocessURL(n,i):n);let r=this.stats,s=this.lruCache,a=this.downloadQueue,o=this.parseQueue,l=this.loadingTiles,c=xg(n),h=new AbortController,u=h.signal;if(!s.add(i,y=>{h.abort(),e?y.children.length=0:this.invokeAllPlugins(p=>{p.disposeTile&&p.disposeTile(y)}),r.inCache--,this.cachedSinceLoadComplete.has(i)&&(this.cachedSinceLoadComplete.delete(i),r.inCacheSinceLoad--),y.internal.loadingState===1?r.queued--:y.internal.loadingState===2?r.downloading--:y.internal.loadingState===3?r.parsing--:y.internal.loadingState===4&&r.loaded--,y.internal.loadingState=0,o.remove(y),a.remove(y),l.delete(y)}))return;this.isLoading||(this.isLoading=!0,this.dispatchEvent({type:"tiles-load-start"}));let{resourceTracker:d}=this,f={},m=i.internal.bytesUsed;return m>0&&d.track(i,f,{label:"reserved",bytes:m}),this.cachedSinceLoadComplete.add(i),r.inCacheSinceLoad++,r.inCache++,r.queued++,i.internal.loadingState=1,l.add(i),a.add(n,i,y=>{if(u.aborted)return Promise.resolve();i.internal.loadingState=2,r.downloading++,r.queued--;let p=this.invokeOnePlugin(g=>g.fetchData&&g.fetchData(n,{...this.fetchOptions,signal:u}));return this.dispatchEvent({type:"tile-download-start",tile:i,url:n,get uri(){return console.warn('tile-download-start event: "uri" has been renamed to "url".'),this.url}}),p}).then(y=>{if(!u.aborted){if(!(y instanceof Response))return y;if(y.ok)return c==="json"?y.json():y.arrayBuffer();throw Error(`Failed to load model with error code ${y.status}`)}}).then(y=>{if(!u.aborted)return r.downloading--,r.parsing++,i.internal.loadingState=3,o.add(i,p=>u.aborted?Promise.resolve():c==="json"&&y.root?this.preprocessTileset(y,n,i).then(()=>{u.aborted||(i.children.push(y.root),t=y,e=!0)}):this.invokeOnePlugin(g=>g.parseTile&&g.parseTile(y,p,c,n,u)))}).then(()=>{u.aborted||(r.parsing--,r.loaded++,i.internal.loadingState=4,l.delete(i),s.setLoaded(i,!0),d.release(i,f),m===0&&d.getBytes(i)>0&&s.isFull()?s.remove(i):(this.dispatchEvent({type:"needs-update"}),e&&this.dispatchEvent({type:"load-tileset",tileset:t,url:n}),i.engineData.scene&&this.dispatchEvent({type:"load-model",scene:i.engineData.scene,tile:i,url:n})))}).catch(y=>{u.aborted||(y.name==="AbortError"?s.remove(i):(o.remove(i),a.remove(i),i.internal.loadingState===1?r.queued--:i.internal.loadingState===2?r.downloading--:i.internal.loadingState===3?r.parsing--:i.internal.loadingState===4&&r.loaded--,r.failed++,console.error(`TilesRenderer : Failed to load tile at url "${i.content.uri}".`),console.error(y),i.internal.loadingState=-1,l.delete(i),s.setLoaded(i,!0),d.release(i,f),this.dispatchEvent({type:"load-error",tile:i,error:y,url:n})))})}};function pr(i){if(i===null||i.byteLength<4)return"";let e;if(e=i instanceof DataView?i:new DataView(i),String.fromCharCode(e.getUint8(0))==="{")return null;let t="";for(let n=0;n<4;n++)t+=String.fromCharCode(e.getUint8(n));return t}var _S=new TextDecoder;function Rd(i){return _S.decode(i)}function gc(i){return i.replace(/[\\/][^\\/]+$/,"")+"/"}var $r=class{constructor(){this.fetchOptions={},this.workingPath=""}loadAsync(i){return fetch(i,this.fetchOptions).then(e=>{if(!e.ok)throw Error(`Failed to load file "${i}" with status ${e.status} : ${e.statusText}`);return e.arrayBuffer()}).then(e=>(this.workingPath===""&&(this.workingPath=gc(i)),this.parse(e)))}resolveExternalURL(i){return new URL(i,this.workingPath).href}parse(i){throw Error("LoaderBase: Parse not implemented.")}};function Lg(i,e,t,n,r,s){let a;switch(n){case"SCALAR":a=1;break;case"VEC2":a=2;break;case"VEC3":a=3;break;case"VEC4":a=4;break;default:throw Error(`FeatureTable : Feature type not provided for "${s}".`)}let o,l=t*a;switch(r){case"BYTE":o=new Int8Array(i,e,l);break;case"UNSIGNED_BYTE":o=new Uint8Array(i,e,l);break;case"SHORT":o=new Int16Array(i,e,l);break;case"UNSIGNED_SHORT":o=new Uint16Array(i,e,l);break;case"INT":o=new Int32Array(i,e,l);break;case"UNSIGNED_INT":o=new Uint32Array(i,e,l);break;case"FLOAT":o=new Float32Array(i,e,l);break;case"DOUBLE":o=new Float64Array(i,e,l);break;default:throw Error(`FeatureTable : Feature component type not provided for "${s}".`)}return o}var yc=class{constructor(i,e,t,n){this.buffer=i,this.binOffset=e+t,this.binLength=n;let r=null;if(t!==0){let s=new Uint8Array(i,e,t);r=JSON.parse(Rd(s))}else r={};this.header=r}getKeys(){return Object.keys(this.header).filter(i=>i!=="extensions")}getData(i,e,t=null,n=null){let r=this.header;if(!(i in r))return null;let s=r[i];if(!(s instanceof Object)||Array.isArray(s))return s;{let{buffer:a,binOffset:o,binLength:l}=this,c=s.byteOffset||0,h=s.type||n,u=s.componentType||t;if("type"in s&&n&&s.type!==n)throw Error("FeatureTable: Specified type does not match expected type.");let d=o+c,f=Lg(a,d,e,h,u,i);if(d+f.byteLength>o+l)throw Error("FeatureTable: Feature data read outside binary body length.");return f}}getBuffer(i,e){let{buffer:t,binOffset:n}=this;return t.slice(n+i,n+i+e)}},vS=class{constructor(i){this.batchTable=i;let e=i.header.extensions["3DTILES_batch_table_hierarchy"];this.classes=e.classes;for(let n of this.classes){let r=n.instances;for(let s in r)n.instances[s]=this._parseProperty(r[s],n.length,s)}if(this.instancesLength=e.instancesLength,this.classIds=this._parseProperty(e.classIds,this.instancesLength,"classIds"),this.parentCounts=e.parentCounts?this._parseProperty(e.parentCounts,this.instancesLength,"parentCounts"):Array(this.instancesLength).fill(1),e.parentIds){let n=this.parentCounts.reduce((r,s)=>r+s,0);this.parentIds=this._parseProperty(e.parentIds,n,"parentIds")}else this.parentIds=null;this.instancesIds=[];let t={};for(let n of this.classIds)t[n]=t[n]??0,this.instancesIds.push(t[n]),t[n]++}_parseProperty(i,e,t){if(Array.isArray(i))return i;{let{buffer:n,binOffset:r}=this.batchTable,s=i.byteOffset,a=i.componentType||"UNSIGNED_SHORT";return Lg(n,r+s,e,"SCALAR",a,t)}}getDataFromId(i,e=Object.create(null)){let t=this.parentCounts[i];if(this.parentIds&&t>0){let o=0;for(let l=0;l<i;l++)o+=this.parentCounts[l];for(let l=0;l<t;l++){let c=this.parentIds[o+l];c!==i&&this.getDataFromId(c,e)}}let n=this.classIds[i],r=this.classes[n].instances,s=this.classes[n].name,a=this.instancesIds[i];for(let o in r)e[s]=e[s]||Object.create(null),e[s][o]=r[o][a];return e}},Cd=class extends yc{constructor(i,e,t,n,r){super(i,t,n,r),this.count=e,this.extensions={};let s=this.header.extensions;s&&s["3DTILES_batch_table_hierarchy"]&&(this.extensions["3DTILES_batch_table_hierarchy"]=new vS(this))}getDataFromId(i,e=Object.create(null)){if(i<0||i>=this.count)throw Error(`BatchTable: id value "${i}" out of bounds for "${this.count}" features number.`);for(let t of this.getKeys()){let n=super.getData(t,this.count),r=ArrayBuffer.isView(n)?n.length/this.count:1;if(r===1)e[t]=n[i];else{let s=i*r;e[t]=Array.from(n.subarray(s,s+r))}}for(let t in this.extensions){let n=this.extensions[t];n.getDataFromId instanceof Function&&(e[t]=e[t]||Object.create(null),n.getDataFromId(i,e[t]))}return e}getPropertyArray(i){return super.getData(i,this.count)}},Dg=class extends $r{parse(i){let e=new DataView(i),t=pr(e);console.assert(t==="b3dm");let n=e.getUint32(4,!0);console.assert(n===1);let r=e.getUint32(8,!0);console.assert(r===i.byteLength);let s=e.getUint32(12,!0),a=e.getUint32(16,!0),o=e.getUint32(20,!0),l=e.getUint32(24,!0),c=new yc(i.slice(28,28+s+a),0,s,a),h=28+s+a,u=new Cd(i.slice(h,h+o+l),c.getData("BATCH_LENGTH"),0,o,l),d=h+o+l;return{version:n,featureTable:c,batchTable:u,glbBytes:new Uint8Array(i,d,r-d)}}},Ug=class extends $r{parse(i){let e=new DataView(i),t=pr(e);console.assert(t==="i3dm");let n=e.getUint32(4,!0);console.assert(n===1);let r=e.getUint32(8,!0);console.assert(r===i.byteLength);let s=e.getUint32(12,!0),a=e.getUint32(16,!0),o=e.getUint32(20,!0),l=e.getUint32(24,!0),c=e.getUint32(28,!0),h=new yc(i.slice(32,32+s+a),0,s,a),u=32+s+a,d=new Cd(i.slice(u,u+o+l),h.getData("INSTANCES_LENGTH"),0,o,l),f=u+o+l,m=new Uint8Array(i,f,r-f),y=null,p=null,g=null;if(c)y=m,p=Promise.resolve();else{let x=this.resolveExternalURL(Rd(m));g=gc(x),p=fetch(x,this.fetchOptions).then(_=>{if(!_.ok)throw Error(`I3DMLoaderBase : Failed to load file "${x}" with status ${_.status} : ${_.statusText}`);return _.arrayBuffer()}).then(_=>{y=new Uint8Array(_)})}return p.then(()=>({version:n,featureTable:h,batchTable:d,glbBytes:y,gltfWorkingPath:g}))}},Ng=class extends $r{parse(i){let e=new DataView(i),t=pr(e);console.assert(t==="pnts");let n=e.getUint32(4,!0);console.assert(n===1);let r=e.getUint32(8,!0);console.assert(r===i.byteLength);let s=e.getUint32(12,!0),a=e.getUint32(16,!0),o=e.getUint32(20,!0),l=e.getUint32(24,!0),c=new yc(i.slice(28,28+s+a),0,s,a),h=28+s+a,u=new Cd(i.slice(h,h+o+l),c.getData("BATCH_LENGTH")||c.getData("POINTS_LENGTH"),0,o,l);return Promise.resolve({version:n,featureTable:c,batchTable:u})}},Fg=class extends $r{parse(i){let e=new DataView(i),t=pr(e);console.assert(t==="cmpt",'CMPTLoader: The magic bytes equal "cmpt".');let n=e.getUint32(4,!0);console.assert(n===1,'CMPTLoader: The version listed in the header is "1".');let r=e.getUint32(8,!0);console.assert(r===i.byteLength,"CMPTLoader: The contents buffer length listed in the header matches the file.");let s=e.getUint32(12,!0),a=[],o=16;for(let l=0;l<s;l++){let c=new DataView(i,o,12),h=pr(c),u=c.getUint32(4,!0),d=c.getUint32(8,!0),f=new Uint8Array(i,o,d);a.push({type:h,buffer:f,version:u}),o+=d}return{version:n,tiles:a}}};var bS=Math.PI,hE=bS/2;function Og(i){let e=0;for(let n in i.attributes){let r=i.getAttribute(n);e+=r.count*r.itemSize*r.array.BYTES_PER_ELEMENT}let t=i.getIndex();return e+=t?t.count*t.itemSize*t.array.BYTES_PER_ELEMENT:0,e}function Pd(i,e){if(e===Om)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===qa||e===Zl){let t=i.getIndex();if(t===null){let a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===qa)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var xn=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Od(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Kd(t)})}load(e,t,n,r){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=gn.extractUrlBase(e);a=gn.resolveURL(c,this.path)}else a=gn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new mn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Hg){try{a[st.KHR_BINARY_GLTF]=new Jd(e)}catch(u){r&&r(u);return}s=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new af(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new Nd;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new Qd(s,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new ef;break;case st.KHR_MESH_QUANTIZATION:a[u]=new tf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function MS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ud=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new We(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Li(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gl(h),c.distance=u;break;case"spot":c=new Hl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Nd=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Gi}extendParams(e,t,n){let r=[];e.color=new We(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,pt))}return Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(o,o)}return Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Bd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Gt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,pt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(o[0],o[1],o[2],Gt),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(o[0],o[1],o[2],Gt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,pt)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Pi}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Yd=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},jd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Zd=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=r.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},$d=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,r.mode,r.filter),f})})}else return null}},Kd=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Yi.TRIANGLES&&c.mode!==Yi.TRIANGLE_STRIP&&c.mode!==Yi.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let y=new De,p=new D,g=new yt,x=new D(1,1,1),_=new Fs(m.geometry,m.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,y.compose(p,g,x));for(let M in l)if(M==="_COLOR_0"){let b=l[M];_.instanceColor=new zr(b.array,b.itemSize,b.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,l[M]);Rt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Hg="glTF",ro=12,kg={JSON:1313821514,BIN:5130562},Jd=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ro),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ro,s=new DataView(e,ro),a=0;for(;a<r;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===kg.JSON){let c=new Uint8Array(e,ro+a,o);this.content=n.decode(c)}else if(l===kg.BIN){let c=ro+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Qd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=rf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=rf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Js[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(f){for(let m in f.attributes){let y=f.attributes[m],p=l[m];p!==void 0&&(y.normalized=p)}u(f)},o,c,Gt,d)})})}},ef=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},tf=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},xc=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=r-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,y=m-c,p=-2*f+3*d,g=f-d,x=1-p,_=g-d+u;for(let M=0;M!==o;M++){let b=a[y+M+o],S=a[y+M+l]*h,E=a[m+M+o],R=a[m+M]*h;s[M]=x*b+_*S+p*E+g*R}return s}},SS=new yt,nf=class extends xc{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return SS.fromArray(s).normalize().toArray(s),s}},Yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Bg={9728:ii,9729:Vt,9984:nd,9985:Ra,9986:vs,9987:fn},zg={33071:an,33648:kr,10497:In},Id={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},TS={CUBICSPLINE:void 0,LINEAR:Is,STEP:Ps},Ld={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new sr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pn})),i.DefaultMaterial}function Kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ES(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function AS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RS(i){let e,t=i.extensions&&i.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Dd(t.attributes):e=i.indices+":"+Dd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Dd(i.targets[n]);return e}function Dd(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function sf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var PS=new De,af=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new cr(this.options.manager):this.textureLoader=new zs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Kr(s,o,r),zn(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,a){n.load(gn.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let a=Id[r.type],o=Js[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new it(c,a,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Id[r.type],c=Js[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,f=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,y,p;if(f&&f!==u){let g=Math.floor(d/f),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+g+":"+r.count,_=t.cache.get(x);_||(y=new c(o,g*f,r.count*f/h),_=new Oa(y,f/h),t.cache.add(x,_)),p=new ka(_,l,d%f/h,m)}else o===null?y=new c(r.count*l):y=new c(o,d,r.count*l),p=new it(y,l,m);if(r.sparse!==void 0){let g=Id.SCALAR,x=Js[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,b=new x(a[1],_,r.sparse.count*g),S=new c(a[2],M,r.sparse.count*l);o!==null&&(p=new it(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let E=0,R=b.length;E<R;E++){let L=b[E];if(p.setX(L,S[E*l]),l>=2&&p.setY(L,S[E*l+1]),l>=3&&p.setZ(L,S[E*l+2]),l>=4&&p.setW(L,S[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Bg[d.magFilter]||Vt,h.minFilter=Bg[d.minFilter]||fn,h.wrapS=zg[d.wrapS]||In,h.wrapT=zg[d.wrapT]||In,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=r.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(y){let p=new Ut(y);p.needsUpdate=!0,d(p)}),t.load(gn.resolveURL(u,s.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),zn(u,a),u.userData.mimeType=a.mimeType||CS(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new rr,Ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Os,Ci.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return sr}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[st.KHR_MATERIALS_UNLIT]){let u=r[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new We(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Gt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,pt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=ki);let h=s.alphaMode||Ld.OPAQUE;if(h===Ld.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ld.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==Gi&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new He(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==Gi&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==Gi){let u=s.emissiveFactor;o.emissive=new We().setRGB(u[0],u[1],u[2],Gt)}return s.emissiveTexture!==void 0&&a!==Gi&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,pt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),zn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Kr(r,u,s),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Vg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=RS(c),u=r[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[st.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Vg(new Tt,c,t),r[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?wS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let y=h[f],p=a[f],g,x=c[f];if(p.mode===Yi.TRIANGLES||p.mode===Yi.TRIANGLE_STRIP||p.mode===Yi.TRIANGLE_FAN||p.mode===void 0)g=s.isSkinnedMesh===!0?new Ul(y,x):new St(y,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),p.mode===Yi.TRIANGLE_STRIP?g.geometry=Pd(g.geometry,Zl):p.mode===Yi.TRIANGLE_FAN&&(g.geometry=Pd(g.geometry,qa));else if(p.mode===Yi.LINES)g=new za(y,x);else if(p.mode===Yi.LINE_STRIP)g=new ks(y,x);else if(p.mode===Yi.LINE_LOOP)g=new kl(y,x);else if(p.mode===Yi.POINTS)g=new Vr(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&AS(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),zn(g,s),p.extensions&&Kr(r,g,p),t.assignFinalMaterial(g),u.push(g)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&Kr(r,u[0],s),u[0];let d=new Et;s.extensions&&Kr(r,d,s),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new wt(Xe.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ln(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),a=r,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new De;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Nl(o,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let f=r.channels[u],m=r.samplers[f.sampler],y=f.target,p=y.node,g=r.parameters!==void 0?r.parameters[m.input]:m.input,x=r.parameters!==void 0?r.parameters[m.output]:m.output;y.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(m),h.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],y=u[3],p=u[4],g=[];for(let x=0,_=d.length;x<_;x++){let M=d[x],b=f[x],S=m[x],E=y[x],R=p[x];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let L=n._createAnimationTracks(M,b,S,E,R);if(L)for(let v=0;v<L.length;v++)g.push(L[v])}return new Vl(s,void 0,g)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,PS)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new Ba:c.length>1?h=new Et:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),zn(h,s),s.extensions&&Kr(n,h,s),s.matrix!==void 0){let u=new De;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new Et;n.name&&(s.name=r.createUniqueName(n.name)),zn(s,n),n.extensions&&Kr(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of r.associations)(d instanceof Ci||d instanceof Ut)&&u.set(d,f);return h.traverse(d=>{let f=r.associations.get(d);f!=null&&u.set(d,f)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let a=[],o=e.name?e.name:e.uuid,l=[];mr[s.path]===mr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(mr[s.path]){case mr.weights:c=Un;break;case mr.rotation:c=Nn;break;case mr.position:case mr.scale:c=Fn;break;default:n.itemSize===1?c=Un:c=Fn;break}let h=r.interpolation!==void 0?TS[r.interpolation]:Is,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+mr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=sf(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Nn?nf:xc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function IS(i,e,t){let n=e.attributes,r=new At;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){let h=sf(Js[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new D,l=new D;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let y=sf(Js[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;let a=new Zt;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function Vg(i,e,t){let n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=rf[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return lt.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),zn(i,e),IS(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?ES(i,e.targets,t):i})}var mf=class extends Dg{constructor(i=ur){super(),this.manager=i,this.adjustmentTransform=new De}parse(i){let e=super.parse(i),t=e.glbBytes.slice().buffer;return new Promise((n,r)=>{let s=this.manager,a=this.fetchOptions,o=s.getHandler("path.gltf")||new xn(s);a.credentials==="include"&&a.mode==="cors"&&o.setCrossOrigin("use-credentials"),"credentials"in a&&o.setWithCredentials(a.credentials==="include"),a.headers&&o.setRequestHeader(a.headers);let l=this.workingPath;!/[\\/]$/.test(l)&&l.length&&(l+="/");let c=this.adjustmentTransform;o.parse(t,l,h=>{let{batchTable:u,featureTable:d}=e,{scene:f}=h,m=d.getData("RTC_CENTER",1,"FLOAT","VEC3");m&&(f.position.x+=m[0],f.position.y+=m[1],f.position.z+=m[2]),h.scene.updateMatrix(),h.scene.matrix.multiply(c),h.scene.matrix.decompose(h.scene.position,h.scene.quaternion,h.scene.scale),h.batchTable=u,h.featureTable=d,f.batchTable=u,f.featureTable=d,n(h)},r)})}};function LS(i){let e=i>>11,t=i>>5&63,n=i&31;return[Math.round(e/31*255),Math.round(t/63*255),Math.round(n/31*255)]}var so=new He;function DS(i,e,t=new D){so.set(i,e).divideScalar(255).multiplyScalar(2).subScalar(1),t.set(so.x,so.y,1-Math.abs(so.x)-Math.abs(so.y));let n=Xe.clamp(-t.z,0,1);return t.x>=0?t.setX(t.x-n):t.setX(t.x+n),t.y>=0?t.setY(t.y-n):t.setY(t.y+n),t.normalize(),t}var Gg={RGB:"color",POSITION:"position"},gf=class extends Ng{constructor(i=ur){super(),this.manager=i}parse(i){return super.parse(i).then(async e=>{let{featureTable:t,batchTable:n}=e,r=new rr,s=t.header.extensions,a=new D,o;if(s&&s["3DTILES_draco_point_compression"]){let{byteOffset:h,byteLength:u,properties:d}=s["3DTILES_draco_point_compression"],f=this.manager.getHandler("draco.drc");if(f==null)throw Error("PNTSLoader: dracoLoader not available.");let m={};for(let g in d)if(g in Gg&&g in d){let x=Gg[g];m[x]=d[g]}let y={attributeIDs:m,attributeTypes:{position:"Float32Array",color:"Uint8Array"},useUniqueIDs:!0},p=t.getBuffer(h,u);o=await f.decodeGeometry(p,y),o.attributes.color&&(r.vertexColors=!0)}else{let h=t.getData("POINTS_LENGTH"),u=t.getData("POSITION",h,"FLOAT","VEC3"),d=t.getData("NORMAL",h,"FLOAT","VEC3"),f=t.getData("NORMAL_OCT16P",h,"UNSIGNED_BYTE","VEC2"),m=t.getData("RGB",h,"UNSIGNED_BYTE","VEC3"),y=t.getData("RGBA",h,"UNSIGNED_BYTE","VEC4"),p=t.getData("RGB565",h,"UNSIGNED_SHORT","SCALAR"),g=t.getData("CONSTANT_RGBA",h,"UNSIGNED_BYTE","VEC4"),x=t.getData("POSITION_QUANTIZED",h,"UNSIGNED_SHORT","VEC3"),_=t.getData("QUANTIZED_VOLUME_SCALE",h,"FLOAT","VEC3"),M=t.getData("QUANTIZED_VOLUME_OFFSET",h,"FLOAT","VEC3");if(o=new Tt,x){let b=new Float32Array(h*3);for(let S=0;S<h;S++)for(let E=0;E<3;E++){let R=3*S+E;b[R]=x[R]/65535*_[E]}a.x=M[0],a.y=M[1],a.z=M[2],o.setAttribute("position",new it(b,3,!1))}else o.setAttribute("position",new it(u,3,!1));if(d!==null)o.setAttribute("normal",new it(d,3,!1));else if(f!==null){let b=new Float32Array(h*3),S=new D;for(let E=0;E<h;E++){let R=DS(f[E*2],f[E*2+1],S);b[E*3]=R.x,b[E*3+1]=R.y,b[E*3+2]=R.z}o.setAttribute("normal",new it(b,3,!1))}if(y!==null)o.setAttribute("color",new it(y,4,!0)),r.vertexColors=!0,r.transparent=!0,r.depthWrite=!1;else if(m!==null)o.setAttribute("color",new it(m,3,!0)),r.vertexColors=!0;else if(p!==null){let b=new Uint8Array(h*3);for(let S=0;S<h;S++){let E=LS(p[S]);for(let R=0;R<3;R++){let L=3*S+R;b[L]=E[R]}}o.setAttribute("color",new it(b,3,!0)),r.vertexColors=!0}else if(g!==null){r.color=new We(g[0],g[1],g[2]);let b=g[3]/255;b<1&&(r.opacity=b,r.transparent=!0,r.depthWrite=!1)}}let l=new Vr(o,r);l.position.copy(a),e.scene=l,e.scene.featureTable=t,e.scene.batchTable=n;let c=t.getData("RTC_CENTER",1,"FLOAT","VEC3");return c&&(e.scene.position.x+=c[0],e.scene.position.y+=c[1],e.scene.position.z+=c[2]),e})}};function US(i){let{x:e,y:t,z:n}=i;i.x=n,i.y=e,i.z=t}function NS(i){return-i+Math.PI/2}var Wg=new Wl,gr=new D,mi=new D,of=new D,ji=new De,_n=new De,lf=new Zt,bi=new _i,Xg=new D,qg=new D,Yg=new D,ao=new D,_c=new Hi,FS=1e-12,OS=.1;var ia=class{constructor(i=1,e=1,t=1){this.isEllipsoid=!0,this.name="",this.radius=new D(i,e,t)}intersectRay(i,e){return ji.makeScale(...this.radius).invert(),lf.center.set(0,0,0),lf.radius=1,_c.copy(i).applyMatrix4(ji),_c.intersectSphere(lf,e)?(ji.makeScale(...this.radius),e.applyMatrix4(ji),e):null}getEastNorthUpFrame(i,e,t,n){return t.isMatrix4&&(n=t,t=0,console.warn('Ellipsoid: The signature for "getEastNorthUpFrame" has changed.')),this.getEastNorthUpAxes(i,e,Xg,qg,Yg),this.getCartographicToPosition(i,e,t,ao),n.makeBasis(Xg,qg,Yg).setPosition(ao)}getOrientedEastNorthUpFrame(i,e,t,n,r,s,a){return this.getObjectFrame(i,e,t,n,r,s,a,0)}getObjectFrame(i,e,t,n,r,s,a,o=2){return this.getEastNorthUpFrame(i,e,t,ji),bi.set(r,s,-n,"ZXY"),a.makeRotationFromEuler(bi).premultiply(ji),o===1?(bi.set(Math.PI/2,0,0,"XYZ"),_n.makeRotationFromEuler(bi),a.multiply(_n)):o===2&&(bi.set(-Math.PI/2,0,Math.PI,"XYZ"),_n.makeRotationFromEuler(bi),a.multiply(_n)),a}getCartographicFromObjectFrame(i,e,t=2){return t===1?(bi.set(-Math.PI/2,0,0,"XYZ"),_n.makeRotationFromEuler(bi).premultiply(i)):t===2?(bi.set(-Math.PI/2,0,Math.PI,"XYZ"),_n.makeRotationFromEuler(bi).premultiply(i)):_n.copy(i),ao.setFromMatrixPosition(_n),this.getPositionToCartographic(ao,e),this.getEastNorthUpFrame(e.lat,e.lon,0,ji).invert(),_n.premultiply(ji),bi.setFromRotationMatrix(_n,"ZXY"),e.azimuth=-bi.z,e.elevation=bi.x,e.roll=bi.y,e}getEastNorthUpAxes(i,e,t,n,r,s=ao){this.getCartographicToPosition(i,e,0,s),this.getCartographicToNormal(i,e,r),t.set(-s.y,s.x,0).normalize(),n.crossVectors(r,t).normalize()}getCartographicToPosition(i,e,t,n){this.getCartographicToNormal(i,e,gr);let r=this.radius;mi.copy(gr),mi.x*=r.x**2,mi.y*=r.y**2,mi.z*=r.z**2;let s=Math.sqrt(gr.dot(mi));return mi.divideScalar(s),n.copy(mi).addScaledVector(gr,t)}getPositionToCartographic(i,e){this.getPositionToSurfacePoint(i,mi),this.getPositionToNormal(mi,gr);let t=of.subVectors(i,mi);return e.lon=Math.atan2(gr.y,gr.x),e.lat=Math.asin(gr.z),e.height=Math.sign(t.dot(i))*t.length(),e}getCartographicToNormal(i,e,t){return Wg.set(1,NS(i),e),t.setFromSpherical(Wg).normalize(),US(t),t}getPositionToNormal(i,e){let t=this.radius;return e.copy(i),e.x/=t.x**2,e.y/=t.y**2,e.z/=t.z**2,e.normalize(),e}getPositionToSurfacePoint(i,e){let t=this.radius,n=1/t.x**2,r=1/t.y**2,s=1/t.z**2,a=i.x*i.x*n,o=i.y*i.y*r,l=i.z*i.z*s,c=a+o+l,h=Math.sqrt(1/c),u=mi.copy(i).multiplyScalar(h);if(c<OS)return isFinite(h)?e.copy(u):null;let d=of.set(u.x*n*2,u.y*r*2,u.z*s*2),f=(1-h)*i.length()/(.5*d.length()),m=0,y,p,g,x,_,M,b,S,E,R,L;do{f-=m,g=1/(1+f*n),x=1/(1+f*r),_=1/(1+f*s),M=g*g,b=x*x,S=_*_,E=M*g,R=b*x,L=S*_,y=a*M+o*b+l*S-1,p=a*E*n+o*R*r+l*L*s;let v=-2*p;m=y/v}while(Math.abs(y)>FS);return e.set(i.x*g,i.y*x,i.z*_)}calculateHorizonDistance(i,e){let t=this.calculateEffectiveRadius(i);return Math.sqrt(2*t*e+e**2)}calculateEffectiveRadius(i){let e=this.radius.x,t=1-this.radius.z**2/e**2,n=i*Xe.DEG2RAD,r=Math.sin(n)**2;return e/Math.sqrt(1-t*r)}getPositionElevation(i){this.getPositionToSurfacePoint(i,mi);let e=of.subVectors(i,mi);return Math.sign(e.dot(i))*e.length()}closestPointToRayEstimate(i,e){return this.intersectRay(i,e)?e:(ji.makeScale(...this.radius).invert(),_c.copy(i).applyMatrix4(ji),mi.set(0,0,0),_c.closestPointToPoint(mi,e).normalize(),ji.makeScale(...this.radius),e.applyMatrix4(ji))}copy(i){return this.radius.copy(i.radius),this}clone(){return new this.constructor().copy(this)}},na=new ia(...Mg);na.name="WGS84 Earth";var vc=new D,Qs=new D,ea=new D,cf=new D,bc=new yt,Mc=new D,ta=new De,jg=new De,Zg=new D,$g=new De,hf=new yt,uf={};function Kg(i,e,t,n){if(i=i/t*2-1,e=e/t*2-1,n.x=i,n.y=e,n.z=1-Math.abs(i)-Math.abs(e),n.z<0){let r=n.x;n.x=(1-Math.abs(n.y))*(r>=0?1:-1),n.y=(1-Math.abs(r))*(n.y>=0?1:-1)}return n.normalize(),n}var yf=class extends Ug{constructor(i=ur){super(),this.manager=i,this.adjustmentTransform=new De,this.ellipsoid=na.clone()}resolveExternalURL(i){return this.manager.resolveURL(super.resolveExternalURL(i))}parse(i){return super.parse(i).then(e=>{let{featureTable:t,batchTable:n}=e,r=e.glbBytes.slice().buffer;return new Promise((s,a)=>{let o=this.fetchOptions,l=this.manager,c=l.getHandler("path.gltf")||new xn(l);o.credentials==="include"&&o.mode==="cors"&&c.setCrossOrigin("use-credentials"),"credentials"in o&&c.setWithCredentials(o.credentials==="include"),o.headers&&c.setRequestHeader(o.headers);let h=e.gltfWorkingPath??this.workingPath;/[\\/]$/.test(h)||(h+="/");let u=this.adjustmentTransform;c.parse(r,h,d=>{let f=t.getData("INSTANCES_LENGTH"),m=t.getData("POSITION",f,"FLOAT","VEC3"),y=t.getData("POSITION_QUANTIZED",f,"UNSIGNED_SHORT","VEC3"),p=t.getData("QUANTIZED_VOLUME_OFFSET",1,"FLOAT","VEC3"),g=t.getData("QUANTIZED_VOLUME_SCALE",1,"FLOAT","VEC3"),x=t.getData("NORMAL_UP",f,"FLOAT","VEC3"),_=t.getData("NORMAL_RIGHT",f,"FLOAT","VEC3"),M=t.getData("NORMAL_UP_OCT32P",f,"UNSIGNED_SHORT","VEC2"),b=t.getData("NORMAL_RIGHT_OCT32P",f,"UNSIGNED_SHORT","VEC2"),S=t.getData("SCALE_NON_UNIFORM",f,"FLOAT","VEC3"),E=t.getData("SCALE",f,"FLOAT","SCALAR"),R=t.getData("RTC_CENTER",1,"FLOAT","VEC3"),L=t.getData("EAST_NORTH_UP");if(!m&&y){m=new Float32Array(f*3);for(let P=0;P<f;P++)m[P*3+0]=p[0]+y[P*3+0]/65535*g[0],m[P*3+1]=p[1]+y[P*3+1]/65535*g[1],m[P*3+2]=p[2]+y[P*3+2]/65535*g[2]}let v=new D;for(let P=0;P<f;P++)v.x+=m[P*3+0]/f,v.y+=m[P*3+1]/f,v.z+=m[P*3+2]/f;let w=[],O=[];d.scene.updateMatrixWorld(),d.scene.traverse(P=>{if(P.isMesh){O.push(P);let{geometry:U,material:F}=P,N=new Fs(U,F,f);N.position.copy(v),R&&(N.position.x+=R[0],N.position.y+=R[1],N.position.z+=R[2]),w.push(N)}});for(let P=0;P<f;P++){cf.set(m[P*3+0]-v.x,m[P*3+1]-v.y,m[P*3+2]-v.z),bc.identity(),x&&_?(Qs.set(x[P*3+0],x[P*3+1],x[P*3+2]),ea.set(_[P*3+0],_[P*3+1],_[P*3+2]),vc.crossVectors(ea,Qs).normalize(),ta.makeBasis(ea,Qs,vc),bc.setFromRotationMatrix(ta)):M&&b&&(Kg(M[P*2+0],M[P*2+1],65535,Qs),Kg(b[P*2+0],b[P*2+1],65535,ea),vc.crossVectors(ea,Qs).normalize(),ta.makeBasis(ea,Qs,vc),bc.setFromRotationMatrix(ta)),Mc.set(1,1,1),S&&Mc.set(S[P*3+0],S[P*3+1],S[P*3+2]),E&&Mc.multiplyScalar(E[P]);for(let U=0,F=w.length;U<F;U++){let N=w[U];hf.copy(bc),L&&(N.updateMatrixWorld(),Zg.copy(cf).applyMatrix4(N.matrixWorld),this.ellipsoid.getPositionToCartographic(Zg,uf),this.ellipsoid.getEastNorthUpFrame(uf.lat,uf.lon,$g),hf.setFromRotationMatrix($g)),ta.compose(cf,hf,Mc).multiply(u);let q=O[U];jg.multiplyMatrices(ta,q.matrixWorld),N.setMatrixAt(P,jg)}}d.scene.clear(),d.scene.add(...w),d.batchTable=n,d.featureTable=t,d.scene.batchTable=n,d.scene.featureTable=t,s(d)},a)})})}},s0=class extends Fg{constructor(i=ur){super(),this.manager=i,this.adjustmentTransform=new De,this.ellipsoid=na.clone()}parse(i){let e=super.parse(i),{manager:t,ellipsoid:n,adjustmentTransform:r}=this,s=[];for(let a in e.tiles){let{type:o,buffer:l}=e.tiles[a];switch(o){case"b3dm":{let c=l.slice(),h=new mf(t);h.workingPath=this.workingPath,h.fetchOptions=this.fetchOptions,h.adjustmentTransform.copy(r);let u=h.parse(c.buffer);s.push(u);break}case"pnts":{let c=l.slice(),h=new gf(t);h.workingPath=this.workingPath,h.fetchOptions=this.fetchOptions;let u=h.parse(c.buffer);s.push(u);break}case"i3dm":{let c=l.slice(),h=new yf(t);h.workingPath=this.workingPath,h.fetchOptions=this.fetchOptions,h.ellipsoid.copy(n),h.adjustmentTransform.copy(r);let u=h.parse(c.buffer);s.push(u);break}}}return Promise.all(s).then(a=>{let o=new Et;return a.forEach(l=>{o.add(l.scene)}),{tiles:a,scene:o}})}},oo=new De,kS=class extends Et{constructor(i){super(),this.isTilesGroup=!0,this.name="TilesRenderer.TilesGroup",this.tilesRenderer=i,this.matrixWorldInverse=new De}raycast(i,e){return this.tilesRenderer.raycast(i,e),!1}updateMatrixWorld(i){if(this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldNeedsUpdate||i){this.parent===null?oo.copy(this.matrix):oo.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1;let e=oo.elements,t=this.matrixWorld.elements,n=!1;for(let r=0;r<16;r++){let s=e[r],a=t[r];if(Math.abs(s-a)>2**-52){n=!0;break}}if(n){this.matrixWorld.copy(oo),this.matrixWorldInverse.copy(oo).invert();let r=this.children;for(let l=0,c=r.length;l<c;l++)r[l].updateMatrixWorld(!0);let{tilesRenderer:s}=this,{activeTiles:a,visibleTiles:o}=s;a.forEach(l=>{o.has(l)||l.engineData.scene.updateMatrixWorld(!0)})}}}updateWorldMatrix(i,e){this.parent&&i&&this.parent.updateWorldMatrix(i,!1),this.updateMatrixWorld(!0)}},BS=new Hi;function zS(i,e,t,n){let{scene:r}=i.engineData;t.invokeOnePlugin(s=>s.raycastTile&&s.raycastTile(i,r,e,n))||e.intersectObject(r,!0,n)}function VS(i){return"traversal"in i}function a0(i,e,t,n,r=null){if(!VS(e))return;let{group:s,activeTiles:a}=i,{boundingVolume:o}=e.engineData;if(r===null&&(r=BS,r.copy(t.ray).applyMatrix4(s.matrixWorldInverse)),!e.traversal.used||!o.intersectsRay(r))return;a.has(e)&&zS(e,t,i,n);let l=e.children;for(let c=0,h=l.length;c<h;c++)a0(i,l[c],t,n,r)}var Sc=new D,Tc=new D,Mi=new D,wc=new Hi,Ac=class{constructor(i=new At,e=new De){this.box=i.clone(),this.transform=e.clone(),this.inverseTransform=new De,this.points=Array(8).fill().map(()=>new D),this.planes=[,,,,,,].fill().map(()=>new nn)}copy(i){return this.box.copy(i.box),this.transform.copy(i.transform),this.update(),this}clone(){return new this.constructor().copy(this)}clampPoint(i,e){return e.copy(i).applyMatrix4(this.inverseTransform).clamp(this.box.min,this.box.max).applyMatrix4(this.transform)}distanceToPoint(i){return this.clampPoint(i,Mi).distanceTo(i)}containsPoint(i){return Mi.copy(i).applyMatrix4(this.inverseTransform),this.box.containsPoint(Mi)}intersectsRay(i){return wc.copy(i).applyMatrix4(this.inverseTransform),wc.intersectsBox(this.box)}intersectRay(i,e){return wc.copy(i).applyMatrix4(this.inverseTransform),wc.intersectBox(this.box,e)?(e.applyMatrix4(this.transform),e):null}update(){let{points:i,inverseTransform:e,transform:t,box:n}=this;e.copy(t).invert();let{min:r,max:s}=n,a=0;for(let o=-1;o<=1;o+=2)for(let l=-1;l<=1;l+=2)for(let c=-1;c<=1;c+=2)i[a].set(o<0?r.x:s.x,l<0?r.y:s.y,c<0?r.z:s.z).applyMatrix4(t),a++;this.updatePlanes()}updatePlanes(){Sc.copy(this.box.min).applyMatrix4(this.transform),Tc.copy(this.box.max).applyMatrix4(this.transform),Mi.set(0,0,1).transformDirection(this.transform),this.planes[0].setFromNormalAndCoplanarPoint(Mi,Sc),this.planes[1].setFromNormalAndCoplanarPoint(Mi,Tc).negate(),Mi.set(0,1,0).transformDirection(this.transform),this.planes[2].setFromNormalAndCoplanarPoint(Mi,Sc),this.planes[3].setFromNormalAndCoplanarPoint(Mi,Tc).negate(),Mi.set(1,0,0).transformDirection(this.transform),this.planes[4].setFromNormalAndCoplanarPoint(Mi,Sc),this.planes[5].setFromNormalAndCoplanarPoint(Mi,Tc).negate()}intersectsSphere(i){return this.clampPoint(i.center,Mi),Mi.distanceToSquared(i.center)<=i.radius*i.radius}intersectsFrustum(i){return this._intersectsPlaneShape(i.planes,i.points)}intersectsOBB(i){return this._intersectsPlaneShape(i.planes,i.points)}_intersectsPlaneShape(i,e){let t=this.points,n=this.planes;for(let r=0;r<6;r++){let s=i[r],a=-1/0;for(let o=0;o<8;o++){let l=t[o],c=s.distanceToPoint(l);a=a<c?c:a}if(a<0)return!1}for(let r=0;r<6;r++){let s=n[r],a=-1/0;for(let o=0;o<8;o++){let l=e[o],c=s.distanceToPoint(l);a=a<c?c:a}if(a<0)return!1}return!0}},ho=Math.PI,df=ho/2,lo=new D,Jr=new D,hn=new D,Ze=new D,gi=new De,HS=new At,Jg=new De;function yr(i,e){e.radius=Math.max(e.radius,i.distanceToSquared(e.center))}function Qg(i){return i.x!==i.y}var xf=class extends ia{constructor(i=1,e=1,t=1,n=-df,r=df,s=0,a=2*ho,o=0,l=0){super(i,e,t),this.latStart=n,this.latEnd=r,this.lonStart=s,this.lonEnd=a,this.heightStart=o,this.heightEnd=l}getBoundingBox(i,e){Qg(this.radius)&&console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported.");let{latStart:t,latEnd:n,lonStart:r,lonEnd:s,heightStart:a,heightEnd:o}=this,l=(t+n)*.5,c=(r+s)*.5,h=t>0,u=n<0,d;d=h?t:u?n:0;let{min:f,max:m}=i;f.setScalar(1/0),m.setScalar(-1/0),s-r<=ho?(this.getCartographicToNormal(l,c,hn),Jr.set(0,0,1),lo.crossVectors(Jr,hn).normalize(),Jr.crossVectors(hn,lo).normalize(),e.makeBasis(lo,Jr,hn),gi.copy(e).invert(),this.getCartographicToPosition(d,r,o,Ze).applyMatrix4(gi),m.x=Math.abs(Ze.x),f.x=-m.x,this.getCartographicToPosition(n,r,o,Ze).applyMatrix4(gi),m.y=Ze.y,this.getCartographicToPosition(n,c,o,Ze).applyMatrix4(gi),m.y=Math.max(Ze.y,m.y),this.getCartographicToPosition(t,r,o,Ze).applyMatrix4(gi),f.y=Ze.y,this.getCartographicToPosition(t,c,o,Ze).applyMatrix4(gi),f.y=Math.min(Ze.y,f.y),this.getCartographicToPosition(l,c,o,Ze).applyMatrix4(gi),m.z=Ze.z,this.getCartographicToPosition(t,r,a,Ze).applyMatrix4(gi),f.z=Ze.z,this.getCartographicToPosition(n,r,a,Ze).applyMatrix4(gi),f.z=Math.min(Ze.z,f.z)):(this.getCartographicToPosition(d,c,o,hn),hn.z=0,hn.length()<1e-10?hn.set(1,0,0):hn.normalize(),Jr.set(0,0,1),lo.crossVectors(hn,Jr).normalize(),e.makeBasis(lo,Jr,hn),gi.copy(e).invert(),this.getCartographicToPosition(d,c+df,o,Ze).applyMatrix4(gi),m.x=Math.abs(Ze.x),f.x=-m.x,this.getCartographicToPosition(n,0,u?a:o,Ze).applyMatrix4(gi),m.y=Ze.y,this.getCartographicToPosition(t,0,h?a:o,Ze).applyMatrix4(gi),f.y=Ze.y,this.getCartographicToPosition(d,c,o,Ze).applyMatrix4(gi),m.z=Ze.z,this.getCartographicToPosition(d,s,o,Ze).applyMatrix4(gi),f.z=Ze.z),i.getCenter(Ze),i.min.sub(Ze).multiplyScalar(1.0000000000001),i.max.sub(Ze).multiplyScalar(1.0000000000001),Ze.applyMatrix4(e),e.setPosition(Ze)}getBoundingSphere(i){Qg(this.radius)&&console.warn("EllipsoidRegion: Triaxial ellipsoids are not supported."),this.getBoundingBox(HS,Jg),i.center.setFromMatrixPosition(Jg),i.radius=0;let{latStart:e,latEnd:t,lonStart:n,lonEnd:r,heightStart:s,heightEnd:a}=this,o=(e+t)*.5,l=(n+r)*.5,c=e>0,h=t<0,u;u=c?e:h?t:0,this.getCartographicToPosition(u,n,a,Ze),yr(Ze,i),this.getCartographicToPosition(t,n,a,Ze),yr(Ze,i),this.getCartographicToPosition(t,l,a,Ze),yr(Ze,i),this.getCartographicToPosition(e,n,a,Ze),yr(Ze,i),this.getCartographicToPosition(e,l,a,Ze),yr(Ze,i),this.getCartographicToPosition(o,l,a,Ze),yr(Ze,i),this.getCartographicToPosition(e,n,s,Ze),yr(Ze,i),r-n>ho&&(this.getCartographicToPosition(u,l+ho,a,Ze),yr(Ze,i)),i.radius=Math.sqrt(i.radius)*1.0000000000001}},Vn=new D,Hn=new D,Gn=new D,e0=new D,t0=new D,GS=class{constructor(){this.sphere=null,this.obb=null,this.region=null,this.regionObb=null}intersectsRay(i){let e=this.sphere,t=this.obb||this.regionObb;return!(e&&!i.intersectsSphere(e)||t&&!t.intersectsRay(i))}intersectRay(i,e=null){let t=this.sphere,n=this.obb||this.regionObb,r=-1/0,s=-1/0;t&&i.intersectSphere(t,e0)&&(r=t.containsPoint(i.origin)?0:i.origin.distanceToSquared(e0)),n&&n.intersectRay(i,t0)&&(s=n.containsPoint(i.origin)?0:i.origin.distanceToSquared(t0));let a=Math.max(r,s);return a===-1/0?null:(i.at(Math.sqrt(a),e),e)}distanceToPoint(i){let e=this.sphere,t=this.obb||this.regionObb,n=-1/0,r=-1/0;return e&&(n=Math.max(e.distanceToPoint(i),0)),t&&(r=t.distanceToPoint(i)),n>r?n:r}intersectsFrustum(i){let e=this.obb||this.regionObb,t=this.sphere;return t&&!i.intersectsSphere(t)||e&&!e.intersectsFrustum(i)?!1:!!(t||e)}intersectsSphere(i){let e=this.obb||this.regionObb,t=this.sphere;return t&&!t.intersectsSphere(i)||e&&!e.intersectsSphere(i)?!1:!!(t||e)}intersectsOBB(i){let e=this.obb||this.regionObb,t=this.sphere;return t&&!i.intersectsSphere(t)||e&&!e.intersectsOBB(i)?!1:!!(t||e)}getOBB(i,e){let t=this.obb||this.regionObb;t?(i.copy(t.box),e.copy(t.transform)):(this.getAABB(i),e.identity())}getAABB(i){if(this.sphere)this.sphere.getBoundingBox(i);else{let e=this.obb||this.regionObb;i.copy(e.box).applyMatrix4(e.transform)}}getSphere(i){if(this.sphere)i.copy(this.sphere);else if(this.region)this.region.getBoundingSphere(i);else{let e=this.obb||this.regionObb;e.box.getBoundingSphere(i),i.applyMatrix4(e.transform)}}setObbData(i,e){let t=new Ac;Vn.set(i[3],i[4],i[5]),Hn.set(i[6],i[7],i[8]),Gn.set(i[9],i[10],i[11]);let n=Vn.length(),r=Hn.length(),s=Gn.length();Vn.normalize(),Hn.normalize(),Gn.normalize(),n===0&&Vn.crossVectors(Hn,Gn),r===0&&Hn.crossVectors(Vn,Gn),s===0&&Gn.crossVectors(Vn,Hn),t.transform.set(Vn.x,Hn.x,Gn.x,i[0],Vn.y,Hn.y,Gn.y,i[1],Vn.z,Hn.z,Gn.z,i[2],0,0,0,1).premultiply(e),t.box.min.set(-n,-r,-s),t.box.max.set(n,r,s),t.update(),this.obb=t}setSphereData(i,e,t,n,r){let s=new Zt;s.center.set(i,e,t),s.radius=n,s.applyMatrix4(r),this.sphere=s}setRegionData(i,e,t,n,r,s,a){let o=new xf(...i.radius,t,r,e,n,s,a),l=new Ac;o.getBoundingBox(l.box,l.transform),l.update(),this.region=o,this.regionObb=l}},WS=new Ke;function XS(i,e,t,n){let r=WS.set(i.normal.x,i.normal.y,i.normal.z,e.normal.x,e.normal.y,e.normal.z,t.normal.x,t.normal.y,t.normal.z);return n.set(-i.constant,-e.constant,-t.constant),n.applyMatrix3(r.invert()),n}var qS=class extends ir{constructor(){super(),this.points=Array(8).fill().map(()=>new D)}setFromProjectionMatrix(...i){return super.setFromProjectionMatrix(...i),this.calculateFrustumPoints(),this}calculateFrustumPoints(){let{planes:i,points:e}=this;[[i[0],i[3],i[4]],[i[1],i[3],i[4]],[i[0],i[2],i[4]],[i[1],i[2],i[4]],[i[0],i[3],i[5]],[i[1],i[3],i[5]],[i[0],i[2],i[5]],[i[1],i[2],i[5]]].forEach((t,n)=>{XS(t[0],t[1],t[2],e[n])})}};var pf=0;function i0(i,e,t,n){try{return Jl.getByteLength(i,e,t,n)}catch{return pf}}function _f(i){if(!i)return 0;if(i.isExternalTexture)return i.userData?.byteLength??pf;let{format:e,type:t,image:n,mipmaps:r}=i;if(i.isCompressedTexture&&Array.isArray(r)&&r.length>0){let a=0;for(let o of r)o?.data?.byteLength?a+=o.data.byteLength:a+=i0(o.width,o.height,e,t);return a}if(!n)return pf;let s=i0(n.width,n.height,e,t);return s*=i.generateMipmaps?4/3:1,s}var YS=/^(?!data:|blob:).*\.(png|jpe?g|webp|avif|gif|bmp)([?#].*)?$/i;function jS(i){try{let e=typeof location<"u"?location.href:void 0;return new URL(i,e).href}catch{return i}}function ZS(){if(typeof createImageBitmap>"u")return!1;if(typeof navigator<"u"){let{userAgent:i}=navigator,e=i.match(/Version\/(\d+)/);if(/^((?!chrome|android).)*safari/i.test(i)&&e&&parseInt(e[1],10)<17)return!1;let t=i.match(/Firefox\/([0-9]+)\./);if(t&&parseInt(t[1],10)<98)return!1}return!0}var $S=class extends Ii{constructor(i,e){super(i),this.cache=e,this.imageLoader=ZS()?new zs(i):new cr(i)}load(i,e,t,n){let{imageLoader:r}=this;r.setRequestHeader(this.requestHeader),r.setCrossOrigin(this.crossOrigin),this.cache.load(i,r,e,n)}},KS=class{constructor(){this.cache=new Map,this.sources=new WeakMap,this.activeParses=0,this.unused=new Set}beginParse(){this.activeParses++}endParse(){this.activeParses--,this.disposeUnused()}load(i,e,t,n){i=jS(i);let r=this.cache.get(i);r||(r={url:i,locked:new Set,promise:null},r.promise=e.loadAsync(i).then(s=>{let a=s.isTexture?s:new Ut(s);return this.sources.set(a.source,r),a}),this.cache.set(i,r),this.unused.add(r)),r.promise.then(s=>t(s.clone())).catch(s=>{this.cache.get(i)===r&&(this.cache.delete(i),this.unused.delete(r)),n(s)})}lockTexture(i){let e=this.sources.get(i.source);e&&(e.locked.add(i),this.unused.delete(e))}releaseTexture(i){let e=this.sources.get(i.source);return!e||(e.locked.delete(i),e.locked.size===0&&(this.unused.add(e),this.disposeUnused()),!1)}disposeUnused(){this.activeParses===0&&(this.unused.forEach(i=>{this.cache.get(i.url)===i&&this.cache.delete(i.url),i.promise.then(e=>{e.image instanceof ImageBitmap&&e.image.close(),e.dispose()}).catch(()=>{})}),this.unused.clear())}},o0=Symbol("INITIAL_FRUSTUM_CULLED"),Ec=new De,co=new D,ff=new He,JS=new D(1,0,0),QS=new D(0,1,0),eT=()=>null,uo=new KS,n0=i=>{i.dispose()},tT=i=>{uo.releaseTexture(i)&&i.image instanceof ImageBitmap&&i.image.close(),i.dispose()};function r0(i,e){i.traverse(t=>{t.frustumCulled=t[o0]&&e})}var Rc=class extends Ig{get autoDisableRendererCulling(){return this._autoDisableRendererCulling}set autoDisableRendererCulling(i){this._autoDisableRendererCulling!==i&&(super._autoDisableRendererCulling=i,this.forEachLoadedModel(e=>{r0(e,!i)}))}constructor(...i){super(...i),this.accelerateRaycast=!0,this.group=new kS(this),this.ellipsoid=na.clone(),this.surface=this.ellipsoid,this.cameras=[],this.cameraMap=new Map,this.cameraInfo=[],this._upRotationMatrix=new De,this._autoDisableRendererCulling=!0,this.manager=new Ga,this._sharedImageLoader=new $S(this.manager,uo),this.manager.addHandler(YS,this._sharedImageLoader),this._listeners={}}addEventListener(i,e){xi.prototype.addEventListener.call(this,i,e)}hasEventListener(i,e){return xi.prototype.hasEventListener.call(this,i,e)}removeEventListener(i,e){xi.prototype.removeEventListener.call(this,i,e)}dispatchEvent(i){xi.prototype.dispatchEvent.call(this,i)}getBoundingBox(i){if(!this.root)return!1;let e=this.root.engineData.boundingVolume;return e?(e.getAABB(i),!0):!1}getOrientedBoundingBox(i,e){if(!this.root)return!1;let t=this.root.engineData.boundingVolume;return t?(t.getOBB(i,e),!0):!1}getBoundingSphere(i){if(!this.root)return!1;let e=this.root.engineData.boundingVolume;return e?(e.getSphere(i),!0):!1}forEachLoadedModel(i){this.traverse(e=>{let t=e.engineData&&e.engineData.scene;t&&i(t,e)},null,!1)}raycast(i,e){if(this.root){if(this.accelerateRaycast)a0(this,this.root,i,e);else{let t=i.firstHitOnly?[]:e;for(let n of this.activeTiles){let{scene:r}=n.engineData;this.invokeOnePlugin(s=>s.raycastTile&&s.raycastTile(n,r,i,t))||i.intersectObject(r,!0,t)}i.firstHitOnly&&t.length>0&&(t.sort((n,r)=>n.distance-r.distance),e.push(t[0]))}this.invokeAllPlugins(t=>t!==this&&t.raycast&&t.raycast(i,e))}}hasCamera(i){return this.cameraMap.has(i)}setCamera(i){let e=this.cameras,t=this.cameraMap;return!t.has(i)&&(t.set(i,new He),e.push(i),this.dispatchEvent({type:"add-camera",camera:i}),!0)}setResolution(i,e,t){let n=this.cameraMap;if(!n.has(i))return!1;let r=e.isVector2?e.x:e,s=e.isVector2?e.y:t,a=n.get(i);return(a.width!==r||a.height!==s)&&(a.set(r,s),this.dispatchEvent({type:"camera-resolution-change"})),!0}getResolution(i,e){let t=this.cameraMap.get(i);return t?e.copy(t):null}setResolutionFromRenderer(i,e){return e.getSize(ff),this.setResolution(i,ff.x,ff.y)}deleteCamera(i){let e=this.cameras,t=this.cameraMap;if(t.has(i)){let n=e.indexOf(i);return e.splice(n,1),t.delete(i),this.dispatchEvent({type:"delete-camera",camera:i}),!0}return!1}loadRootTileset(...i){return super.loadRootTileset(...i).then(e=>{let{asset:t,extensions:n={}}=e;switch((t&&t.gltfUpAxis||"y").toLowerCase()){case"x":this._upRotationMatrix.makeRotationAxis(QS,-Math.PI/2);break;case"y":this._upRotationMatrix.makeRotationAxis(JS,Math.PI/2)}if("3DTILES_ellipsoid"in n){let r=n["3DTILES_ellipsoid"],{ellipsoid:s}=this;s.name=r.body,r.radii?s.radius.set(...r.radii):s.radius.set(1,1,1)}return e})}prepareForTraversal(){let i=this.group,e=this.cameras,t=this.cameraMap,n=this.cameraInfo;for(;n.length>e.length;)n.pop();for(;n.length<e.length;)n.push({frustum:new qS,isOrthographic:!1,sseDenominator:-1,position:new D,invScale:-1,pixelSize:0});co.setFromMatrixScale(i.matrixWorldInverse),Math.abs(Math.max(co.x-co.y,co.x-co.z))>1e-6&&console.warn("ThreeTilesRenderer : Non uniform scale used for tile which may cause issues when calculating screen space error.");for(let r=0,s=n.length;r<s;r++){let a=e[r],o=n[r],l=o.frustum,c=o.position,h=t.get(a);(h.width===0||h.height===0)&&console.warn("TilesRenderer: resolution for camera error calculation is not set.");let u=a.projectionMatrix.elements;if(o.isOrthographic=u[15]===1,o.isOrthographic){let d=2/u[0],f=2/u[5];o.pixelSize=Math.max(f/h.height,d/h.width)}else o.sseDenominator=2/u[5]/h.height;Ec.copy(i.matrixWorld),Ec.premultiply(a.matrixWorldInverse),Ec.premultiply(a.projectionMatrix),l.setFromProjectionMatrix(Ec,a.coordinateSystem,a.reversedDepth),c.set(0,0,0),c.applyMatrix4(a.matrixWorld),c.applyMatrix4(i.matrixWorldInverse)}}update(){if(super.update(),this.cameras.length===0&&this.root){let i=!1;this.invokeAllPlugins(e=>i||=!!(e!==this&&e.calculateTileViewError)),i===!1&&console.warn("TilesRenderer: no cameras defined. Cannot update 3d tiles.")}}preprocessNode(i,e,t=null){super.preprocessNode(i,e,t);let n=new De;if(i.transform){let a=i.transform;for(let o=0;o<16;o++)n.elements[o]=a[o]}t&&n.premultiply(t.engineData.transform);let r=new De().copy(n).invert(),s=new GS;"sphere"in i.boundingVolume&&s.setSphereData(...i.boundingVolume.sphere,n),"box"in i.boundingVolume&&s.setObbData(i.boundingVolume.box,n),"region"in i.boundingVolume&&s.setRegionData(this.ellipsoid,...i.boundingVolume.region),i.engineData.transform=n,i.engineData.transformInverse=r,i.engineData.boundingVolume=s,i.toJSON=eT}async parseTile(i,e,t,n,r){uo.beginParse();try{await this._parseTile(i,e,t,n,r)}finally{uo.endParse()}}async _parseTile(i,e,t,n,r){let s=e.engineData,a=gc(n),o=this.fetchOptions,l=o.credentials==="include"&&o.mode==="cors"?"use-credentials":"anonymous",c=this._sharedImageLoader;c.setRequestHeader(o.headers||{}),c.setCrossOrigin(l);let h=this.manager,u=null,d=s.transform,f=this._upRotationMatrix,m=(pr(i)||t).toLowerCase();switch(m){case"b3dm":{let b=new mf(h);b.workingPath=a,b.fetchOptions=o,b.adjustmentTransform.copy(f),u=b.parse(i);break}case"pnts":{let b=new gf(h);b.workingPath=a,b.fetchOptions=o,u=b.parse(i);break}case"i3dm":{let b=new yf(h);b.workingPath=a,b.fetchOptions=o,b.adjustmentTransform.copy(f),b.ellipsoid.copy(this.ellipsoid),u=b.parse(i);break}case"cmpt":{let b=new s0(h);b.workingPath=a,b.fetchOptions=o,b.adjustmentTransform.copy(f),b.ellipsoid.copy(this.ellipsoid),u=b.parse(i).then(S=>S.scene);break}case"gltf":case"glb":{let b=h.getHandler("path.gltf")||h.getHandler("path.glb")||new xn(h);b.setWithCredentials(o.credentials==="include"),b.setRequestHeader(o.headers||{}),b.setCrossOrigin(l);let S=b.resourcePath||b.path||a;!/[\\/]$/.test(S)&&S.length&&(S+="/"),u=b.parseAsync(i,S).then(E=>{E.scene=E.scene||new Et;let{scene:R}=E;return R.updateMatrix(),R.matrix.multiply(f).decompose(R.position,R.quaternion,R.scale),R.matrixAutoUpdate=!1,E});break}default:u=this.invokeOnePlugin(b=>b.parseToMesh&&b.parseToMesh(i,e,t,n,r))}let y=await u;if(y===null)throw Error(`TilesRenderer: Content type "${m}" not supported.`);let p,g;y.isObject3D?(p=y,g=null):(p=y.scene,g=y),p.matrixAutoUpdate&&p.updateMatrix(),p.matrix.premultiply(d),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixAutoUpdate=!1,p.matrixWorldNeedsUpdate=!0,await this.invokeAllPlugins(b=>b.processTileModel&&b.processTileModel(p,e)),p.traverse(b=>{b[o0]=b.frustumCulled,b.userData.tile=e}),r0(p,!this.autoDisableRendererCulling);let{resourceTracker:x}=this,_=r.aborted?{}:e,M=[];p.traverse(b=>{if(b.geometry&&x.track(_,b.geometry,{label:"geometry",bytes:Og(b.geometry),dispose:n0}),b.material){let R=b.material;x.track(_,R,{label:"material",dispose:n0});for(let L in R){let v=R[L];v&&v.isTexture&&M.push(v)}}let{meshFeatures:S,structuralMetadata:E}=b.userData;S&&M.push(...S.textures.filter(R=>R)),E&&M.push(...E.textures.filter(R=>R))});for(let b=0,S=M.length;b<S;b++){let E=M[b];uo.lockTexture(E),x.track(_,E,{label:"texture",dispose:tT}),x.track(_,E.source,{label:"texture",bytes:_f(E)})}r.aborted?x.releaseAll(_):(s.scene=p,s.metadata=g)}disposeTile(i){super.disposeTile(i);let e=i.engineData;if(e.scene){let t=e.scene.parent;t&&t.remove(e.scene),e.scene=null,e.metadata=null}}setTileActive(i,e){super.setTileActive(i,e);let t=i.engineData.scene;t&&(e?(t.parent=this.group,t.updateMatrixWorld(!0)):this.visibleTiles.has(i)||(t.parent=null))}setTileVisible(i,e){let t=i.engineData.scene,{activeTiles:n,group:r}=this;t&&(e?r.add(t):(r.remove(t),n.has(i)&&(t.parent=r))),super.setTileVisible(i,e)}calculateTileViewError(i,e){let t=i.engineData,n=this.cameras,r=this.cameraInfo,s=t.boundingVolume,a=!1,o=0,l=1/0,c=0,h=1/0;for(let u=0,d=n.length;u<d;u++){let f=r[u],m,y;if(f.isOrthographic){let g=f.pixelSize;m=i.geometricError/g,y=1/0}else{let g=f.sseDenominator;y=s.distanceToPoint(f.position),m=y===0?1/0:i.geometricError/(y*g)}let p=r[u].frustum;s.intersectsFrustum(p)&&(a=!0,o=Math.max(o,m),l=Math.min(l,y)),c=Math.max(c,m),h=Math.min(h,y)}a?(e.inView=!0,e.error=o,e.distanceFromCamera=l):(e.inView=!1,e.error=c,e.distanceFromCamera=h)}dispose(){super.dispose(),this.group.removeFromParent()}};function vf(i){return i>>1^-(i&1)}var Cc=class bf extends $r{static getAcceptHeader(e=[]){return`application/vnd.quantized-mesh${e.length>0?`;extensions=${e.join("-")}`:""},application/octet-stream;q=0.9`}constructor(...e){super(...e),this.fetchOptions.headers={Accept:bf.getAcceptHeader()}}loadAsync(...e){let{fetchOptions:t}=this;return t.headers=t.headers||{},t.headers.Accept=bf.getAcceptHeader(["octvertexnormals","watermask","metadata"]),super.loadAsync(...e)}parse(e){let t=0,n=new DataView(e),r=()=>{let j=n.getFloat64(t,!0);return t+=8,j},s=()=>{let j=n.getFloat32(t,!0);return t+=4,j},a=()=>{let j=n.getUint32(t,!0);return t+=4,j},o=()=>{let j=n.getUint8(t);return t+=1,j},l=(j,he)=>{let ae=new he(e,t,j);return t+=j*he.BYTES_PER_ELEMENT,ae},c={center:[r(),r(),r()],minHeight:s(),maxHeight:s(),sphereCenter:[r(),r(),r()],sphereRadius:r(),horizonOcclusionPoint:[r(),r(),r()]},h=a(),u=l(h,Uint16Array),d=l(h,Uint16Array),f=l(h,Uint16Array),m=new Float32Array(h),y=new Float32Array(h),p=new Float32Array(h),g=0,x=0,_=0,M=32767;for(let j=0;j<h;++j)g+=vf(u[j]),x+=vf(d[j]),_+=vf(f[j]),m[j]=g/M,y[j]=x/M,p[j]=_/M;let b=h>65536,S=b?Uint32Array:Uint16Array;t=b?Math.ceil(t/4)*4:Math.ceil(t/2)*2;let E=l(a()*3,S),R=0;for(var L=0;L<E.length;++L){let j=E[L];E[L]=R-j,j===0&&++R}let v=(j,he)=>y[he]-y[j],w=(j,he)=>-v(j,he),O=(j,he)=>m[j]-m[he],P=(j,he)=>-O(j,he),U=l(a(),S);U.sort(v);let F=l(a(),S);F.sort(O);let N=l(a(),S);N.sort(w);let q=l(a(),S);q.sort(P);let z={westIndices:U,southIndices:F,eastIndices:N,northIndices:q},Z={};for(;t<n.byteLength;){let j=o(),he=a();if(j===1){let ae=l(h*2,Uint8Array),se=new Float32Array(h*3);for(let k=0;k<h;k++){let X=ae[2*k+0]/255*2-1,ie=ae[2*k+1]/255*2-1,le=1-(Math.abs(X)+Math.abs(ie));if(le<0){let be=X;X=(1-Math.abs(ie))*l0(be),ie=(1-Math.abs(be))*l0(ie)}let we=Math.sqrt(X*X+ie*ie+le*le);se[3*k+0]=X/we,se[3*k+1]=ie/we,se[3*k+2]=le/we}Z.octvertexnormals={extensionId:j,normals:se}}else if(j===2){let ae=he===1?1:256;Z.watermask={extensionId:j,mask:l(ae*ae,Uint8Array),size:ae}}else if(j===4){let ae=l(a(),Uint8Array),se=new TextDecoder().decode(ae);Z.metadata={extensionId:j,json:JSON.parse(se)}}}return{header:c,indices:E,vertexData:{u:m,v:y,height:p},edgeIndices:z,extensions:Z}}};function l0(i){return i<0?-1:1}var iT=new Ln(-1,1,1,-1,0,1),Mf=class extends Tt{constructor(){super(),this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}},nT=new Mf,fo=class{constructor(e){this._mesh=new St(nT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Pc=1e-5,So=1.340264,To=-.081106,wo=893e-6,Eo=.003796,kc=Math.sqrt(3)/2,rT=1e-12,sT=12;function Ff(i,e,t){let n=Math.asin(kc*Math.sin(e)),r=n*n,s=r*r*r;return t[0]=i*Math.cos(n)/(kc*(So+3*To*r+s*(7*wo+9*Eo*r))),t[1]=n*(So+To*r+s*(wo+Eo*r)),t}function aT(i,e,t){let n=e,r=n*n,s=r*r*r;for(let a=0;a<sT;a++){let o=(n*(So+To*r+s*(wo+Eo*r))-e)/(So+3*To*r+s*(7*wo+9*Eo*r));if(n-=o,r=n*n,s=r*r*r,Math.abs(o)<rT)break}return t[0]=kc*i*(So+3*To*r+s*(7*wo+9*Eo*r))/Math.cos(n),t[1]=Math.asin(Math.sin(n)/kc),t}var po=Ff(Math.PI,0,[0,0])[0],mo=Ff(0,Math.PI/2,[0,0])[1],Ic=[0,0],Lc=[0,0],Of=class{get isMercator(){return this.scheme==="EPSG:3857"}get isCartographic(){return this.scheme!=="none"}constructor(i="EPSG:4326"){this.scheme=i,this.tileCountX=1,this.tileCountY=1,this.setScheme(i)}setScheme(i){switch(this.scheme=i,i){case"CRS:84":case"EPSG:4326":this.tileCountX=2,this.tileCountY=1;break;case"EPSG:3857":case"EPSG:8857":case"none":this.tileCountX=1,this.tileCountY=1;break;default:throw Error(`ProjectionScheme: Unknown projection scheme "${i}"`)}}getDerivativeAtNormalizedPoint(i,e,t=[0,0]){let n=Math.max(i-Pc,0),r=Math.min(i+Pc,1),s=Math.max(e-Pc,0),a=Math.min(e+Pc,1),o=this.fromNormalizedToCartographic(n,e,Lc)[0],l=this.fromNormalizedToCartographic(r,e,Lc)[0];t[0]=Math.abs(l-o)/(r-n);let c=this.fromNormalizedToCartographic(i,s,Lc)[1],h=this.fromNormalizedToCartographic(i,a,Lc)[1];return t[1]=Math.abs(h-c)/(a-s),t}getBounds(){return this.scheme==="none"?[0,0,1,1]:[this.fromNormalizedToCartographic(0,.5,Ic)[0],this.fromNormalizedToCartographic(.5,0,Ic)[1],this.fromNormalizedToCartographic(1,.5,Ic)[0],this.fromNormalizedToCartographic(.5,1,Ic)[1]]}fromCartographicToNormalized(i,e,t=[0,0]){switch(this.scheme){case"none":t[0]=i,t[1]=e;break;case"EPSG:3857":{let n=Math.log(Math.tan(Math.PI/4+e/2));t[0]=(i+Math.PI)/(2*Math.PI),t[1]=.5+1*n/(2*Math.PI);break}case"EPSG:8857":Ff(i,e,t),t[0]=Xe.mapLinear(t[0],-po,po,0,1),t[1]=Xe.mapLinear(t[1],-mo,mo,0,1);break;default:t[0]=(i+Math.PI)/(2*Math.PI),t[1]=Xe.mapLinear(e,-Math.PI/2,Math.PI/2,0,1)}return t}fromCartographicToNormalizedRange(i){return[...this.fromCartographicToNormalized(i[0],i[1]),...this.fromCartographicToNormalized(i[2],i[3])]}fromNormalizedToCartographic(i,e,t=[0,0]){switch(this.scheme){case"none":t[0]=i,t[1]=e;break;case"EPSG:3857":{let n=Xe.mapLinear(e,0,1,-1,1);t[0]=Xe.mapLinear(i,0,1,-Math.PI,Math.PI),t[1]=2*Math.atan(Math.exp(n*Math.PI))-Math.PI/2;break}case"EPSG:8857":aT(Xe.mapLinear(i,0,1,-po,po),Xe.mapLinear(e,0,1,-mo,mo),t);break;default:t[0]=Xe.mapLinear(i,0,1,-Math.PI,Math.PI),t[1]=Xe.mapLinear(e,0,1,-Math.PI/2,Math.PI/2)}return t}fromNormalizedToCartographicRange(i){return[...this.fromNormalizedToCartographic(i[0],i[1]),...this.fromNormalizedToCartographic(i[2],i[3])]}getProjectedExtents(){switch(this.scheme){case"EPSG:3857":return[2*Math.PI,2*Math.PI];case"EPSG:8857":return[2*po,2*mo];case"none":return[1,1];default:return[2*Math.PI,Math.PI]}}clampToBounds(i,e=!1){let t=[...i],n;n=e?[0,0,1,1]:this.getBounds();let[r,s,a,o]=n;return t[0]=Xe.clamp(t[0],r,a),t[2]=Xe.clamp(t[2],r,a),t[1]=Xe.clamp(t[1],s,o),t[3]=Xe.clamp(t[3],s,o),t}},oT=[0,0];function Sf(i,e){let[t,n,r,s]=i,[a,o,l,c]=e;return!(t>=l||r<=a||n>=c||s<=o)}var k0=class{get levelCount(){return this._levels.length}get maxLevel(){return this.levelCount-1}get minLevel(){let i=this._levels;for(let e=0;e<i.length;e++)if(i[e]!==null)return e;return-1}get contentBounds(){return this._contentBounds??this.projection.getBounds()}get aspectRatio(){let{pixelWidth:i,pixelHeight:e}=this.getLevel(this.maxLevel);return i/e}constructor(){this.flipY=!1,this.pixelOverlap=0,this._contentBounds=null,this.projection=new Of("none"),this._levels=[]}setLevel(i,e={}){let t=this._levels;for(;t.length<i;)t.push(null);let{tileSplitX:n=2,tileSplitY:r=2}=e,{tilePixelWidth:s=256,tilePixelHeight:a=256,tileCountX:o=n**i,tileCountY:l=r**i,tileBounds:c=null}=e,{pixelWidth:h=s*o,pixelHeight:u=a*l}=e;t[i]={tilePixelWidth:s,tilePixelHeight:a,pixelWidth:h,pixelHeight:u,tileCountX:o,tileCountY:l,tileSplitX:n,tileSplitY:r,tileBounds:c}}generateLevels(i,e,t,n={}){let{minLevel:r=0,tilePixelWidth:s=256,tilePixelHeight:a=256}=n,o=i-1,{pixelWidth:l=s*e*2**o,pixelHeight:c=a*t*2**o}=n;for(let h=r;h<i;h++){let u=i-h-1,d=Math.ceil(l*2**-u),f=Math.ceil(c*2**-u),m=Math.ceil(d/s),y=Math.ceil(f/a);this.setLevel(h,{tilePixelWidth:s,tilePixelHeight:a,pixelWidth:d,pixelHeight:f,tileCountX:m,tileCountY:y})}}getLevel(i){return this._levels[i]}setContentBounds(i,e,t,n){this._contentBounds=[i,e,t,n]}setProjection(i){this.projection=i}getTileAtPoint(i,e,t,n=!1){let{flipY:r}=this,{tileCountY:s,tileBounds:a,pixelHeight:o,pixelWidth:l,tilePixelHeight:c,tilePixelWidth:h}=this.getLevel(t),u=h/l,d=c/o;if(n||([i,e]=this.fromCartographicToNormalized(i,e,oT)),a){let y=this.fromCartographicToNormalizedRange(a);i=Xe.mapLinear(i,y[0],y[2],0,1),e=Xe.mapLinear(e,y[1],y[3],0,1)}let f=Math.floor(i/u),m=Math.floor(e/d);return r&&(m=s-1-m),[f,m]}getTilesInRange(i,e,t,n,r,s=!1){let a=[i,e,t,n],o=this.getContentBounds(s),l=this.getLevel(r).tileBounds;if(!Sf(a,o)||l&&(s&&(l=this.fromCartographicToNormalizedRange(l)),!Sf(a,l)))return[0,0,-1,-1];let[c,h,u,d]=this.clampToContentBounds(a,s),f=this.getTileAtPoint(c,h,r,s),m=this.getTileAtPoint(u,d,r,s);this.flipY&&([f[1],m[1]]=[m[1],f[1]]);let{tileCountX:y,tileCountY:p}=this.getLevel(r),[g,x]=f,[_,M]=m;return _<0||M<0||g>=y||x>=p?[0,0,-1,-1]:[Xe.clamp(g,0,y-1),Xe.clamp(x,0,p-1),Xe.clamp(_,0,y-1),Xe.clamp(M,0,p-1)]}getTileExists(i,e,t){let n=this.getTileBounds(i,e,t),[r,s,a,o]=n;return!(r>=a||s>=o)&&Sf(n,this.contentBounds)}getContentBounds(i=!1){return i?this.fromCartographicToNormalizedRange(this.contentBounds):[...this.contentBounds]}getTileContentUVBounds(i,e,t){let[n,r,s,a]=this.getTileBounds(i,e,t,!0,!0),[o,l,c,h]=this.getTileBounds(i,e,t,!0,!1);return[Xe.mapLinear(n,o,c,0,1),Xe.mapLinear(r,l,h,0,1),Xe.mapLinear(s,o,c,0,1),Xe.mapLinear(a,l,h,0,1)]}getTileBounds(i,e,t,n=!1,r=!0){let{flipY:s,pixelOverlap:a}=this,{tilePixelWidth:o,tilePixelHeight:l,pixelWidth:c,pixelHeight:h,tileBounds:u}=this.getLevel(t),d=o*i-a,f=l*e-a,m=d+o+a*2,y=f+l+a*2;if(d=Math.max(d,0),f=Math.max(f,0),m=Math.min(m,c),y=Math.min(y,h),d/=c,m/=c,f/=h,y/=h,s){let g=(y-f)/2,x=1-(f+y)/2;f=x-g,y=x+g}let p=[d,f,m,y];if(u){let g=this.fromCartographicToNormalizedRange(u);p[0]=Xe.mapLinear(p[0],0,1,g[0],g[2]),p[2]=Xe.mapLinear(p[2],0,1,g[0],g[2]),p[1]=Xe.mapLinear(p[1],0,1,g[1],g[3]),p[3]=Xe.mapLinear(p[3],0,1,g[1],g[3])}return r&&(p=this.clampToBounds(p,!0)),n||(p=this.fromNormalizedToCartographicRange(p)),p}fromCartographicToNormalized(i,e,t){return this.projection.fromCartographicToNormalized(i,e,t)}fromCartographicToNormalizedRange(i){return this.projection.fromCartographicToNormalizedRange(i)}fromNormalizedToCartographic(i,e,t){return this.projection.fromNormalizedToCartographic(i,e,t)}fromNormalizedToCartographicRange(i){return this.projection.fromNormalizedToCartographicRange(i)}clampToContentBounds(i,e=!1){let t=[...i],[n,r,s,a]=this.getContentBounds(e);return t[0]=Xe.clamp(t[0],n,s),t[1]=Xe.clamp(t[1],r,a),t[2]=Xe.clamp(t[2],n,s),t[3]=Xe.clamp(t[3],r,a),t}clampToBounds(i,e=!1){return this.projection.clampToBounds(i,e)}};var c0=class extends DOMException{constructor(){super("DataCache: Item removed","AbortError")}};function go(...i){return i.join("_")}var B0=class{constructor(){this.cache={},this.count=0,this.cachedBytes=0,this.active=0}fetchItem(i,e){}disposeItem(i,e){}getMemoryUsage(i){return 0}setData(...i){let{cache:e}=this,t=i.pop(),n=go(...i);if(n in e)throw Error(`DataCache: "${n}" is already present.`);return this.cache[n]={abortController:new AbortController,result:t,count:1,bytes:this.getMemoryUsage(t)},this.count++,this.cachedBytes+=this.cache[n].bytes,t}lock(...i){let{cache:e}=this,t=go(...i);if(t in e)e[t].count++;else{let n=new AbortController,r={abortController:n,result:null,count:1,bytes:0,args:i};this.active++,r.result=this.fetchItem(i,n.signal),r.result instanceof Promise?r.result=r.result.then(s=>(n.signal.throwIfAborted(),r.result=s,r.bytes=this.getMemoryUsage(s),this.cachedBytes+=r.bytes,s)).finally(()=>{this.active--}):(this.active--,r.bytes=this.getMemoryUsage(r.result),this.cachedBytes+=r.bytes),this.cache[t]=r,this.count++}return e[t].result}release(...i){let e=go(...i);this.releaseViaFullKey(e)}get(...i){let{cache:e}=this,t=go(...i);return t in e&&e[t].count>0?e[t].result:null}has(...i){let{cache:e}=this;return go(...i)in e}forEachItem(i){let{cache:e}=this;for(let t in e){let n=e[t];n.result instanceof Promise||i(n.result,n.args)}}dispose(){let{cache:i}=this;for(let e in i){let{abortController:t}=i[e];t.abort(new c0),this.releaseViaFullKey(e,!0)}this.cache={}}releaseViaFullKey(i,e=!1){let{cache:t}=this;if(i in t&&t[i].count>0){let n=t[i];if(n.count--,n.count===0||e){let r=()=>{if(t[i]!==n)return;let{result:s,abortController:a}=n;a.abort(new c0),s instanceof Promise?s.then(o=>{this.disposeItem(o,n.args)}).catch(()=>{this.disposeItem(null,n.args)}).finally(()=>{this.count--,this.cachedBytes-=n.bytes}):(this.disposeItem(s,n.args),this.count--,this.cachedBytes-=n.bytes),delete t[i]};e?r():queueMicrotask(()=>{n.count===0&&r()})}return!0}throw Error("DataCache: Attempting to release key that does not exist")}},lT=class extends B0{constructor(i={}){super();let{fetchOptions:e={}}=i;this.tiling=new k0,this.fetchOptions=e,this.fetchData=(...t)=>fetch(...t)}init(){}async processBufferToTexture(i){let e=new Blob([i]),t=await createImageBitmap(e,{premultiplyAlpha:"none",colorSpaceConversion:"none",imageOrientation:"flipY"}),n=new Ut(t);return n.generateMipmaps=!1,n.colorSpace=pt,n.needsUpdate=!0,n}getMemoryUsage(i){let{format:e,type:t,image:n,generateMipmaps:r}=i,{width:s,height:a}=n,o=Jl.getByteLength(s,a,e,t);return r?o*4/3:o}fetchItem(i,e){let t={...this.fetchOptions,signal:e},n=this.getUrl(...i);return this.fetchData(n,t).then(r=>r.arrayBuffer()).then(r=>this.processBufferToTexture(r))}disposeItem(i){i&&(i.dispose(),i.image instanceof ImageBitmap&&i.image.close())}getUrl(...i){}},cT=class extends lT{constructor(i={}){let{levels:e=20,tileDimension:t=256,projection:n="EPSG:3857",url:r=null,...s}=i;super(s),this.tileDimension=t,this.levels=e,this.projection=n,this.url=r}getUrl(i,e,t){return this.url.replace(/{\s*z\s*}/gi,t).replace(/{\s*x\s*}/gi,i).replace(/{\s*(y|reverseY|-\s*y)\s*}/gi,e)}init(){let{tiling:i,tileDimension:e,levels:t,url:n,projection:r}=this;return i.flipY=!/{\s*reverseY|-\s*y\s*}/g.test(n),i.setProjection(new Of(r)),i.setContentBounds(...i.projection.getBounds()),Array.isArray(t)?t.forEach((s,a)=>{s!==null&&i.setLevel(a,{tilePixelWidth:e,tilePixelHeight:e,...s})}):i.generateLevels(t,i.projection.tileCountX,i.projection.tileCountY,{tilePixelWidth:e,tilePixelHeight:e}),this.url=n,Promise.resolve()}};function Dc(i,e,t,n){let[r,s,a,o]=i,l=(a-r)*1e-4,c=(o-s)*1e-4;s+=c,r+=l,o-=c,a-=l;let h=Math.max(Math.min(e,t.maxLevel),t.minLevel),[u,d,f,m]=t.getTilesInRange(r,s,a,o,h,!0);for(let y=u;y<=f;y++)for(let p=d;p<=m;p++)n(y,p,h)}function hT(i,e,t){let n=new D,r={},s=[],a=i.getAttribute("position");i.computeBoundingBox(),i.boundingBox.getCenter(n).applyMatrix4(e),t.getPositionToCartographic(n,r);let o=r.lat||0,l=r.lon||0,c=1/0,h=1/0,u=1/0,d=-1/0,f=-1/0,m=-1/0;for(let p=0;p<a.count;p++)n.fromBufferAttribute(a,p).applyMatrix4(e),t.getPositionToCartographic(n,r),Math.abs(Math.abs(r.lat)-Math.PI/2)<1e-5&&(r.lon=l),Math.abs(l-r.lon)>Math.PI&&(r.lon+=Math.sign(l-r.lon)*Math.PI*2),Math.abs(o-r.lat)>Math.PI&&(r.lat+=Math.sign(o-r.lat)*Math.PI*2),s.push(r.lon,r.lat,r.height),c=Math.min(c,r.lat),d=Math.max(d,r.lat),h=Math.min(h,r.lon),f=Math.max(f,r.lon),u=Math.min(u,r.height),m=Math.max(m,r.height);let y=[h,c,f,d];return{uv:s,range:y,region:[...y,u,m]}}function h0(i,e,t=null,n=null,r=null){let s=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0,u=[],d=new De;if(i.forEach(f=>{d.copy(f.matrixWorld),t&&d.premultiply(t);let{uv:m,region:y}=hT(f.geometry,d,e);u.push(m),s=Math.min(s,y[1]),l=Math.max(l,y[3]),a=Math.min(a,y[0]),c=Math.max(c,y[2]),o=Math.min(o,y[4]),h=Math.max(h,y[5])}),n!==null){r===null&&(r=n.clampToBounds([a,s,c,l]),r=n.fromCartographicToNormalizedRange(r));let[f,m,y,p]=r,g=h-o;u.forEach(x=>{for(let _=0,M=x.length;_<M;_+=3){let b=x[_+0],S=x[_+1],E=x[_+2],[R,L]=n.fromCartographicToNormalized(b,S);R=Xe.clamp(R,0,1),L=Xe.clamp(L,0,1),x[_+0]=Xe.mapLinear(R,f,y,0,1),x[_+1]=Xe.mapLinear(L,m,p,0,1),x[_+2]=g===0?.5:Xe.mapLinear(E,o,h,0,1)}})}return{uvs:u,range:r,region:[a,s,c,l,o,h]}}function uT(i,e){let t=new D,n=[],r=i.getAttribute("position"),s=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=0;u<r.count;u++)t.fromBufferAttribute(r,u).applyMatrix4(e),n.push(t.x,t.y,t.z),s=Math.min(s,t.x),l=Math.max(l,t.x),a=Math.min(a,t.y),c=Math.max(c,t.y),o=Math.min(o,t.z),h=Math.max(h,t.z);return{uv:n,range:[s,a,l,c],heightRange:[o,h]}}function dT(i,e){let t=1/0,n=1/0,r=1/0,s=-1/0,a=-1/0,o=-1/0,l=[],c=new De;return i.forEach(h=>{c.copy(h.matrixWorld),e&&c.premultiply(e);let{uv:u,range:d,heightRange:f}=uT(h.geometry,c);l.push(u),t=Math.min(t,d[0]),s=Math.max(s,d[2]),n=Math.min(n,d[1]),a=Math.max(a,d[3]),r=Math.min(r,f[0]),o=Math.max(o,f[1])}),l.forEach(h=>{for(let u=0,d=h.length;u<d;u+=3){let f=h[u+0],m=h[u+1];h[u+0]=Xe.mapLinear(f,t,s,0,1),h[u+1]=Xe.mapLinear(m,n,a,0,1)}}),{uvs:l,range:[t,n,s,a],heightRange:[r,o]}}var Tf=Symbol("OVERLAY_PARAMS");function fT(i,e){if(i[Tf])return i[Tf];let t={layerMaps:{value:[]},layerInfo:{value:[]}};return i[Tf]=t,i.defines={...i.defines||{},LAYER_COUNT:0},i.onBeforeCompile=n=>{e&&e(n),n.uniforms={...n.uniforms,...t},n.vertexShader=n.vertexShader.replace(/void main\(\s*\)\s*{/,r=>`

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
			`)},t}var Yt=0,br=["a","b","c"],ut=new Qe,u0=new Qe,d0=new Qe,f0=new Qe,z0=class{constructor(){this.attributeList=null,this.splitOperations=[],this.trianglePool=new pT}forEachSplitPermutation(i){let{splitOperations:e}=this,t=(n=0)=>{n>=e.length?i():(e[n].keepPositive=!0,t(n+1),e[n].keepPositive=!1,t(n+1))};t()}addSplitOperation(i,e=!0){this.splitOperations.push({callback:i,keepPositive:e})}clearSplitOperations(){this.splitOperations.length=0}clipObject(i){let e=i.clone(),t=[];return e.traverse(n=>{n.isMesh&&(n.geometry=this.clip(n).geometry,(n.geometry.index?n.geometry.index.count/3:n.attributes.position.count/3)==0&&t.push(n))}),t.forEach(n=>{n.removeFromParent()}),e}clip(i,e=null){let t=this.getClippedData(i,e);return this.constructMesh(t.attributes,t.index,i)}getClippedData(i,e=null,t={}){let{trianglePool:n,splitOperations:r,attributeList:s}=this,a=i.geometry,o=a.attributes.position,l=a.index,c=0,h={};t.index=t.index||[],t.vertexIsClipped=t.vertexIsClipped||[],t.attributes=t.attributes||{};for(let m in a.attributes)s!==null&&(s instanceof Function&&!s(m)||Array.isArray(s)&&!s.includes(m))||(t.attributes[m]=[]);let u=0,d=l?l.count:o.count;e!==null&&(u=e.start,d=e.count);for(let m=u,y=u+d;m<y;m+=3){let p=m+0,g=m+1,x=m+2;l&&(p=l.getX(p),g=l.getX(g),x=l.getX(x));let _=n.get();_.initFromIndices(p,g,x);let M=[_];for(let b=0;b<r.length;b++){let{keepPositive:S,callback:E}=r[b],R=[];for(let L=0;L<M.length;L++){let v=M[L],{indices:w,barycoord:O}=v;v.clipValues.a=E(a,w.a,w.b,w.c,O.a,i.matrixWorld),v.clipValues.b=E(a,w.a,w.b,w.c,O.b,i.matrixWorld),v.clipValues.c=E(a,w.a,w.b,w.c,O.c,i.matrixWorld),this.splitTriangle(v,!S,R)}M=R}for(let b=0,S=M.length;b<S;b++)f(M[b],a);n.reset()}return t;function f(m,y){for(let p=0;p<3;p++){let g=m.getVertexHash(p,y);g in h||(h[g]=c,c++,m.getVertexData(p,y,t.attributes),t.vertexIsClipped.push(m.clipValues[br[p]]===Yt));let x=h[g];t.index.push(x)}}}constructMesh(i,e,t){let n=t.geometry,r=new Tt,s=i.position.length/3>65535?new Uint32Array(e):new Uint16Array(e);r.setIndex(new it(s,1,!1));for(let o in i){let l=n.getAttribute(o),c=new l.array.constructor(i[o]),h=new it(c,l.itemSize,l.normalized);h.gpuType=l.gpuType,r.setAttribute(o,h)}let a=new St(r,t.material.clone());return a.position.copy(t.position),a.quaternion.copy(t.quaternion),a.scale.copy(t.scale),a}splitTriangle(i,e,t){let{trianglePool:n}=this,r=[],s=[],a=[];for(let o=0;o<3;o++){let l=br[o],c=br[(o+1)%3],h=i.clipValues[l],u=i.clipValues[c];(h<Yt!=u<Yt||h===Yt)&&(r.push(o),s.push([l,c]),h===u?a.push(0):a.push(Xe.mapLinear(Yt,h,u,0,1)))}if(r.length!==2)Math.min(i.clipValues.a,i.clipValues.b,i.clipValues.c)<Yt===e&&t.push(i);else if(r.length===2){let o=n.get().initFromTriangle(i),l=n.get().initFromTriangle(i),c=n.get().initFromTriangle(i);(r[0]+1)%3===r[1]?(o.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),o.copyVertex(i,s[0][1],"b"),o.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"c"),o.clipValues.a=Yt,o.clipValues.c=Yt,l.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),l.copyVertex(i,s[1][1],"b"),l.copyVertex(i,s[0][0],"c"),l.clipValues.a=Yt,c.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),c.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"b"),c.copyVertex(i,s[1][1],"c"),c.clipValues.a=Yt,c.clipValues.b=Yt):(o.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),o.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"b"),o.copyVertex(i,s[0][0],"c"),o.clipValues.a=Yt,o.clipValues.b=Yt,l.lerpVertexFromEdge(i,s[0][0],s[0][1],a[0],"a"),l.copyVertex(i,s[0][1],"b"),l.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"c"),l.clipValues.a=Yt,l.clipValues.c=Yt,c.copyVertex(i,s[0][1],"a"),c.copyVertex(i,s[1][0],"b"),c.lerpVertexFromEdge(i,s[1][0],s[1][1],a[1],"c"),c.clipValues.c=Yt);let h,u;h=Math.min(o.clipValues.a,o.clipValues.b,o.clipValues.c),u=h<Yt,u===e&&t.push(o),h=Math.min(l.clipValues.a,l.clipValues.b,l.clipValues.c),u=h<Yt,u===e&&t.push(l),h=Math.min(c.clipValues.a,c.clipValues.b,c.clipValues.c),u=h<Yt,u===e&&t.push(c)}}},pT=class{constructor(){this.pool=[],this.index=0}get(){if(this.index>=this.pool.length){let e=new mT;this.pool.push(e)}let i=this.pool[this.index];return this.index++,i}reset(){this.index=0}},mT=class{constructor(){this.indices={a:-1,b:-1,c:-1},this.clipValues={a:-1,b:-1,c:-1},this.barycoord=new sn}getVertexHash(i,e){let{barycoord:t,indices:n}=this,r=t[br[i]];if(r.x===1)return n[br[0]];if(r.y===1)return n[br[1]];if(r.z===1)return n[br[2]];{let{attributes:s}=e,a="";for(let o in s){let l=s[o];switch(p0(l,n.a,n.b,n.c,r,ut),(o==="normal"||o==="tangent"||o==="bitangent")&&ut.normalize(),l.itemSize){case 4:a+=bo(ut.x,ut.y,ut.z,ut.w);break;case 3:a+=bo(ut.x,ut.y,ut.z);break;case 2:a+=bo(ut.x,ut.y);break;case 1:a+=bo(ut.x)}a+="|"}return a}}getVertexData(i,e,t){let{barycoord:n,indices:r}=this,s=n[br[i]],{attributes:a}=e;for(let o in a){if(!t[o])continue;let l=a[o],c=t[o];switch(p0(l,r.a,r.b,r.c,s,ut),(o==="normal"||o==="tangent"||o==="bitangent")&&ut.normalize(),l.itemSize){case 4:c.push(ut.x,ut.y,ut.z,ut.w);break;case 3:c.push(ut.x,ut.y,ut.z);break;case 2:c.push(ut.x,ut.y);break;case 1:c.push(ut.x)}}}initFromTriangle(i){return this.initFromIndices(i.indices.a,i.indices.b,i.indices.c)}initFromIndices(i,e,t){return this.indices.a=i,this.indices.b=e,this.indices.c=t,this.clipValues.a=-1,this.clipValues.b=-1,this.clipValues.c=-1,this.barycoord.a.set(1,0,0),this.barycoord.b.set(0,1,0),this.barycoord.c.set(0,0,1),this}lerpVertexFromEdge(i,e,t,n,r){this.clipValues[r]=Xe.lerp(i.clipValues[e],i.clipValues[t],n),this.barycoord[r].lerpVectors(i.barycoord[e],i.barycoord[t],n)}copyVertex(i,e,t){this.clipValues[t]=i.clipValues[e],this.barycoord[t].copy(i.barycoord[e])}};function p0(i,e,t,n,r,s){switch(u0.fromBufferAttribute(i,e),d0.fromBufferAttribute(i,t),f0.fromBufferAttribute(i,n),s.set(0,0,0,0).addScaledVector(u0,r.x).addScaledVector(d0,r.y).addScaledVector(f0,r.z),i.itemSize){case 3:ut.w=0;break;case 2:ut.w=0,ut.z=0;break;case 1:ut.w=0,ut.z=0,ut.y=0}return s}function bo(...i){let e="";for(let t=0,n=i.length;t<n;t++)e+=~~(i[t]*1e5+.5),t!==n-1&&(e+="_");return e}var V0=class{constructor(){this.canvas=null,this.context=null,this.range=[0,0,1,1]}setTarget(i,e){this.canvas=i.image,this.context=i.image.getContext("2d"),this.range=[...e]}draw(i,e){let{canvas:t,range:n,context:r}=this,{width:s,height:a}=t,{image:o}=i,l=Math.round(Xe.mapLinear(e[0],n[0],n[2],0,s)),c=Math.round(Xe.mapLinear(e[1],n[1],n[3],0,a)),h=Math.round(Xe.mapLinear(e[2],n[0],n[2],0,s)),u=Math.round(Xe.mapLinear(e[3],n[1],n[3],0,a)),d=h-l,f=u-c;o instanceof ImageBitmap?(r.save(),r.translate(l,a-c),r.scale(1,-1),r.drawImage(o,0,0,d,f),r.restore()):r.drawImage(o,l,a-c,d,-f)}clear(){let{context:i,canvas:e}=this;i.clearRect(0,0,e.width,e.height)}},gT=1e-10;function yT(i,e,t=0){if(i.length!==e.length)return!1;for(let n=0,r=i.length;n<r;n++)if(Math.abs(i[n]-e[n])>t)return!1;return!0}var xT=class extends B0{hasContent(...i){return!0}},_T=class extends xT{constructor(i){super(),this.tiledImageSource=i,this.tileComposer=new V0,this.resolution=256}hasContent(i,e,t,n,r){let s=this.tiledImageSource.tiling,a=0;return Dc([i,e,t,n],r,s,()=>{a++}),a!==0}async fetchItem([i,e,t,n,r],s){let{tiledImageSource:a,tileComposer:o}=this,l=[i,e,t,n],c=a.tiling;await this._markImages(l,r,!1),s?.throwIfAborted();let h=null;if(Dc(l,r,c,(f,m,y)=>{yT(c.getTileBounds(f,m,y,!0,!1),l,gT)&&(h=[f,m,y])}),h!==null){let[f,m,y]=h;return a.get(f,m,y).clone()}let u=document.createElement("canvas");u.width=this.resolution,u.height=this.resolution;let d=new Va(u);return d.colorSpace=pt,d.generateMipmaps=!1,o.setTarget(d,l),o.clear(16777215,0),Dc(l,r,c,(f,m,y)=>{let p=c.getTileBounds(f,m,y,!0,!1),g=a.get(f,m,y);o.draw(g,p)}),d}disposeItem(i,[e,t,n,r,s]){i&&i.dispose(),this._markImages([e,t,n,r],s,!0)}dispose(){super.dispose(),this.tiledImageSource.dispose()}_markImages(i,e,t=!1){let n=this.tiledImageSource,r=n.tiling,s=[];Dc(i,e,r,(o,l,c)=>{t?n.release(o,l,c):s.push(n.lock(o,l,c))});let a=s.filter(o=>o instanceof Promise);return a.length===0?null:Promise.all(a)}},DA=Object.freeze({fill:"#cccccc",stroke:"transparent",strokeWidth:1,radius:2,order:0,visible:!0});var ra=new De,yo=new D,wf=new D,Ef=new D,vn=new D,m0=new At,g0=Symbol("SPLIT_TILE_DATA"),Uc=Symbol("SPLIT_HASH"),Nc=Symbol("ORIGINAL_REFINE"),xo=Symbol("ORIGINAL_GEOMETRIC_ERROR"),Lf=new Zr;Lf.maxJobs=10,Lf.priorityCallback=(i,e)=>{let t=i.tile,n=e.tile,r=t.internal.renderer,s=n.internal.renderer,a=r.visibleTiles.has(t);return a===s.visibleTiles.has(n)?no(t,n):a?1:-1};var kf=class{get enableTileSplitting(){return this._enableTileSplitting}set enableTileSplitting(i){this._enableTileSplitting!==i&&(this._enableTileSplitting=i,this._markNeedsUpdate())}constructor(i={}){let{overlays:e=[],resolution:t=256,enableTileSplitting:n=!0}=i;this.name="IMAGE_OVERLAY_PLUGIN",this.priority=-15,this.resolution=t,this._enableTileSplitting=n,this.overlays=[],this.needsUpdate=!1,this.tiles=null,this.tileComposer=null,this.tileControllers=new Map,this.overlayInfo=new Map,this.meshParams=new WeakMap,this.tileScenes=new Map,this.processedTiles=new Set,this.processQueue=null,this._onUpdateAfter=null,this._onTileDownloadStart=null,this._onTileVisibilityChange=null,this._virtualChildResetId=0,e.forEach(r=>{this.addOverlay(r)})}init(i){let e=new V0;this.tiles=i,this.tileComposer=e,this.processQueue=Lf,i.forEachLoadedModel((t,n)=>{this._processTileModel(t,n)}),this._onUpdateAfter=async()=>{let t=!1;if(this.overlayInfo.forEach((n,r)=>{if(!!r.frame!=!!n.frame||r.frame&&n.frame&&!n.frame.equals(r.frame)){let s=n.order;this.deleteOverlay(r),this.addOverlay(r,s),t=!0}}),t){let{processQueue:n}=this,r=n.maxJobs,s=0;n.items.forEach(a=>{i.visibleTiles.has(a.tile)&&s++}),n.maxJobs=s+n.currJobs,n.tryRunJobs(),n.maxJobs=r,this.needsUpdate=!0}if(this.needsUpdate){this.needsUpdate=!1;let{overlays:n,overlayInfo:r}=this;n.sort((s,a)=>r.get(s).order-r.get(a).order),this.processedTiles.forEach(s=>{this._updateLayers(s)}),this.resetVirtualChildren(!this.enableTileSplitting),i.dispatchEvent({type:"needs-render"})}},this._onTileDownloadStart=({tile:t,url:n})=>{!/\.json$/i.test(n)&&!/\.subtree/i.test(n)&&(this.processedTiles.add(t),this._initTileOverlayInfo(t))},this._onTileVisibilityChange=({tile:t,visible:n})=>{this.overlayInfo.forEach(({tileInfo:r},s)=>{let a=r.get(t);a&&a.range!==null&&s.setRegionVisible(a.range,n,t)})},i.addEventListener("update-after",this._onUpdateAfter),i.addEventListener("tile-download-start",this._onTileDownloadStart),i.addEventListener("tile-visibility-change",this._onTileVisibilityChange),this.overlays.forEach(t=>{this._initOverlay(t)})}_removeVirtualChildren(i){if(!(Nc in i))return;let{tiles:e}=this,{virtualChildCount:t}=i.internal,n=i.children.length,r=n-t;for(let s=r;s<n;s++){let a=i.children[s];e.processNodeQueue.remove(a),e.lruCache.remove(a),a.parent=null}i.children.length-=t,i.internal.virtualChildCount=0,i.refine=i[Nc],delete i[Nc],delete i[Uc],xo in i&&(i.geometricError=i[xo],delete i[xo])}disposeTile(i){let{overlayInfo:e,tileControllers:t,processQueue:n,tileScenes:r,processedTiles:s}=this;s.delete(i),r.delete(i),this._removeVirtualChildren(i),t.has(i)&&(t.get(i).abort(),t.delete(i)),e.forEach((({tileInfo:a},o)=>{if(a.has(i)){let{meshInfo:l,range:c}=a.get(i);c!==null&&o.releaseTexture(c),a.delete(i),l.clear()}})),n.removeByFilter(a=>a.tile===i)}processTileModel(i,e){return this._processTileModel(i,e)}async _processTileModel(i,e){let{tileControllers:t,processedTiles:n,tileScenes:r}=this;t.set(e,new AbortController),r.set(e,i),n.add(e),this._wrapMaterials(i),this._initTileOverlayInfo(e),await this._initTileSceneOverlayInfo(i,e),this.expandVirtualChildren(i,e),this._updateLayers(e)}dispose(){let{tiles:i}=this;[...this.overlays].forEach(e=>{this.deleteOverlay(e)}),this.processedTiles.forEach(e=>{this._updateLayers(e),this.disposeTile(e)}),i.removeEventListener("update-after",this._onUpdateAfter),i.removeEventListener("tile-download-start",this._onTileDownloadStart),i.removeEventListener("tile-visibility-change",this._onTileVisibilityChange),this.resetVirtualChildren(!0)}getAttributions(i){this.overlays.forEach(e=>{e.opacity>0&&e.getAttributions(i)})}parseToMesh(i,e,t,n){if(t==="image_overlay_tile_split")return e[g0]}async resetVirtualChildren(i=!1){this._virtualChildResetId++;let e=this._virtualChildResetId;if(await Promise.all(this.overlays.map(r=>r.whenReady())),e!==this._virtualChildResetId)return;let{tiles:t}=this,n=[];this.processedTiles.forEach(r=>{Uc in r&&n.push(r)}),n.sort((r,s)=>s.internal.depth-r.internal.depth),n.forEach(r=>{let s=this.tileScenes.get(r).clone();s.updateMatrixWorld(!0),(i||r[Uc]!==this._getSplitVectors(s,r).hash)&&this._removeVirtualChildren(r)}),i||t.forEachLoadedModel((r,s)=>{this.expandVirtualChildren(r,s)})}_getSplitVectors(i,e,t=wf){let{tiles:n,overlayInfo:r}=this,s=new At;s.setFromObject(i),s.getCenter(t);let a=[],o=[];r.forEach(({tileInfo:c},h)=>{let u=c.get(e);if(u&&u.target&&h.shouldSplit(u.range)){h.frame?vn.set(0,0,1).transformDirection(h.frame):(n.surface.getPositionToNormal(t,vn),vn.length()<1e-6&&vn.set(1,0,0));let d=`${vn.x.toFixed(3)},${vn.y.toFixed(3)},${vn.z.toFixed(3)}_`;o.includes(d)||o.push(d);let f=yo.set(0,0,1);Math.abs(vn.dot(f))>.9999&&f.set(1,0,0);let m=new D().crossVectors(vn,f).normalize(),y=new D().crossVectors(vn,m).normalize();a.push(m,y)}});let l=[];for(;a.length!==0;){let c=a.pop().clone(),h=c.clone();for(let u=0;u<a.length;u++){let d=a[u],f=c.dot(d);Math.abs(f)>Math.cos(Math.PI/8)&&(h.addScaledVector(d,Math.sign(f)),c.copy(h).normalize(),a.splice(u,1),u--)}l.push(h.normalize())}return{directions:l,hash:o.join("")}}async expandVirtualChildren(i,e){let{refine:t}=e,n=t==="REPLACE"&&e.children.length===0||t==="ADD",r=e.internal.virtualChildCount!==0;if(this.enableTileSplitting===!1||!n||r)return;let s=i.clone();s.updateMatrixWorld(!0);let{directions:a,hash:o}=this._getSplitVectors(s,e,wf);if(a.length===0)return;e[Uc]=o;let l=new z0;if(l.attributeList=h=>!/^layer_uv_\d+/.test(h),a.map(h=>{l.addSplitOperation((u,d,f,m,y,p)=>(sn.getInterpolatedAttribute(u.attributes.position,d,f,m,y,yo),yo.applyMatrix4(p).sub(wf).dot(h)))}),e.refine!=="ADD"&&!(xo in e)){let h=m0.setFromObject(s).getSize(yo).length()/this.resolution;e[xo]=e.geometricError,e.geometricError=Math.max(e.geometricError,h)}let c=[];l.forEachSplitPermutation(()=>{let h=l.clipObject(s);h.matrix.premultiply(e.engineData.transformInverse).decompose(h.position,h.quaternion,h.scale);let u=[];if(h.traverse(f=>{if(f.isMesh){let m=f.material.clone();f.material=m;for(let y in m){let p=m[y];if(p&&p.isTexture&&p.source.data instanceof ImageBitmap){let g=document.createElement("canvas");g.width=p.image.width,g.height=p.image.height;let x=g.getContext("2d");x.scale(1,-1),x.drawImage(p.source.data,0,0,g.width,-g.height);let _=new Va(g);_.mapping=p.mapping,_.wrapS=p.wrapS,_.wrapT=p.wrapT,_.minFilter=p.minFilter,_.magFilter=p.magFilter,_.format=p.format,_.type=p.type,_.anisotropy=p.anisotropy,_.colorSpace=p.colorSpace,_.generateMipmaps=p.generateMipmaps,m[y]=_}}u.push(f)}}),u.length===0)return;let d={};if(e.boundingVolume.region&&(d.region=h0(u,this.tiles.surface).region),e.boundingVolume.box||e.boundingVolume.sphere){m0.setFromObject(h,!0).getCenter(Ef);let f=0;h.traverse(m=>{let y=m.geometry;if(y){let p=y.attributes.position;for(let g=0,x=p.count;g<x;g++){let _=yo.fromBufferAttribute(p,g).applyMatrix4(m.matrixWorld).distanceToSquared(Ef);f=Math.max(f,_)}}}),d.sphere=[...Ef,Math.sqrt(f)]}c.push({internal:{isVirtual:!0},refine:"REPLACE",geometricError:e.geometricError*.5,boundingVolume:d,content:{uri:"./child.image_overlay_tile_split"},children:[],[g0]:h})}),e[Nc]=e.refine,e.refine="REPLACE",e.children.push(...c),e.internal.virtualChildCount+=c.length}fetchData(i,e){if(/image_overlay_tile_split/.test(i))return new ArrayBuffer}addOverlay(i,e=null){let{tiles:t,overlays:n,overlayInfo:r}=this;e===null&&(e=n.reduce((a,o)=>Math.max(a,r.get(o).order+1),0));let s=new AbortController;n.push(i),r.set(i,{order:e,uniforms:{},tileInfo:new Map,controller:s,frame:i.frame?i.frame.clone():null}),t!==null&&this._initOverlay(i)}setOverlayOrder(i,e){this.overlays.indexOf(i)!==-1&&(this.overlayInfo.get(i).order=e,this._markNeedsUpdate())}deleteOverlay(i){let{overlays:e,overlayInfo:t,processQueue:n,processedTiles:r,tiles:s}=this,a=e.indexOf(i);if(a!==-1){let{tileInfo:o,controller:l}=t.get(i);r.forEach(c=>{if(!o.has(c))return;let{meshInfo:h,range:u,target:d}=o.get(c);u!==null&&(s.visibleTiles.has(c)&&i.setRegionVisible(u,!1),i.releaseTexture(u)),d&&s.resourceTracker.release(c,d),o.delete(c),h.clear()}),o.clear(),t.delete(i),l.abort(),n.removeByFilter(c=>c.overlay===i&&r.has(c.tile)),e.splice(a,1),r.forEach(c=>{this._updateLayers(c)}),this._markNeedsUpdate()}}_initOverlay(i){let{processedTiles:e,tileScenes:t}=this;i.init().then(()=>{i.setResolution(this.resolution)});let n=[];e.forEach(async r=>{let s=t.get(r);if(this._initTileOverlayInfo(r,i),!s)return;let a=this._initTileSceneOverlayInfo(s,r,i);n.push(a),await a,this._updateLayers(r)}),Promise.all(n).then(()=>{this._markNeedsUpdate()})}_wrapMaterials(i){i.traverse(e=>{if(e.material){let t=fT(e.material,e.material.onBeforeCompile);this.meshParams.set(e,t)}})}_initTileOverlayInfo(i,e=this.overlays){if(Array.isArray(e)){e.forEach(r=>this._initTileOverlayInfo(i,r));return}let{overlayInfo:t}=this;if(t.get(e).tileInfo.has(i))return;let n={range:null,target:null,meshInfo:new Map,failed:!1};if(t.get(e).tileInfo.set(i,n),e.isReady&&!e.isPlanarProjection){let r=i.boundingVolume.region??i.boundingVolume.cartographicRange;if(r){let[s,a,o,l]=r,c=[s,a,o,l];c=e.projection.clampToBounds(c),c=e.projection.fromCartographicToNormalizedRange(c),n.range=c,e.lockTextureSafe(c)}}}async _initTileSceneOverlayInfo(i,e,t=this.overlays){if(Array.isArray(t))return Promise.all(t.map(g=>this._initTileSceneOverlayInfo(i,e,g)));let{tiles:n,overlayInfo:r,tileControllers:s}=this,{surface:a}=n,{controller:o,tileInfo:l}=r.get(t),c=s.get(e);if(t.isReady||await t.whenReady(),o.signal.aborted||c.signal.aborted)return;let h=[];i.updateMatrixWorld(!0),i.traverse(g=>{g.isMesh&&h.push(g)});let{aspectRatio:u,projection:d}=t,f=l.get(e),m,y,p;if(t.isPlanarProjection){ra.makeScale(1/u,1,1).multiply(t.frame),i.parent!==null&&ra.multiply(n.group.matrixWorldInverse);let g;({range:m,uvs:y,heightRange:g}=dT(h,ra)),p=!(g[0]>1||g[1]<0)}else ra.identity(),i.parent!==null&&ra.copy(n.group.matrixWorldInverse),{range:m,uvs:y}=h0(h,a,ra,d,f.range),p=!0;f.range===null&&(f.range=m,t.lockTextureSafe(m)),n.visibleTiles.has(e)&&t.setRegionVisible(f.range,!0),p&&t.hasContent(m)&&await this._fetchTileOverlayTexture(e,t,f),h.forEach((g,x)=>{let _=new Float32Array(y[x]),M=new it(_,3);f.meshInfo.set(g,{attribute:M})})}async _fetchTileOverlayTexture(i,e,t){let{tiles:n,overlayInfo:r,tileControllers:s,processQueue:a}=this,{controller:o}=r.get(e),l=s.get(i),{range:c}=t;t.target=await a.add({tile:i,overlay:e},async()=>{if(o.signal.aborted||l.signal.aborted)return null;let h=await e.getTexture(c);return o.signal.aborted||l.signal.aborted?null:h}).catch(h=>(h.name==="AbortError"||(t.failed=!0,n.dispatchEvent({type:"load-error",tile:i,overlay:e,error:h,url:null})),null)),t.target&&!o.signal.aborted&&!l.signal.aborted&&n.resourceTracker.track(i,t.target,{label:"ImageOverlayPlugin",bytes:_f(t.target)})}resetFailedOverlays(){let{processedTiles:i,overlayInfo:e,overlays:t}=this,n=[];i.forEach(r=>{t.forEach(s=>{let{tileInfo:a}=e.get(s),o=a.get(r);o.failed&&(o.failed=!1,s.releaseTexture(o.range),n.push({tile:r,overlay:s,info:o}))})}),requestAnimationFrame(()=>{n.forEach(({tile:r,overlay:s,info:a})=>{s.lockTextureSafe(a.range),this._fetchTileOverlayTexture(r,s,a).then(()=>{this._updateLayers(r)}).catch(o=>{if(o.name!=="AbortError")throw o})})})}_updateLayers(i){let{overlayInfo:e,overlays:t,tileControllers:n,tileScenes:r,meshParams:s}=this,a=n.get(i);a&&!a.signal.aborted&&r.get(i).traverse(o=>{if(!o.isMesh||!s.has(o))return;let{geometry:l,material:c}=o,{layerMaps:h,layerInfo:u}=s.get(o);h.value.length=t.length,u.value.length=t.length,t.forEach((d,f)=>{let{meshInfo:m,target:y}=e.get(d).tileInfo.get(i),p=m.get(o),g=`layer_uv_${f}`;p&&l.getAttribute(g)!==p.attribute&&(l.setAttribute(g,p.attribute),l.dispose()),h.value[f]=p?y:null,u.value[f]=d,c.defines[`LAYER_${f}_EXISTS`]=+(!!p&&y!==null),c.defines[`LAYER_${f}_ALPHA_INVERT`]=Number(d.alphaInvert),c.defines[`LAYER_${f}_ALPHA_MASK`]=Number(d.alphaMask)}),c.defines.LAYER_COUNT=t.length,c.needsUpdate=!0})}_markNeedsUpdate(){this.needsUpdate===!1&&(this.needsUpdate=!0,this.tiles!==null&&this.tiles.dispatchEvent({type:"needs-update"}))}},H0=class{get isPlanarProjection(){return!!this.frame}get downloadQueue(){return this._downloadQueue}set downloadQueue(i){i instanceof Zr?console.warn('ImageOverlay: "downloadQueue" is no longer valid as a PriorityQueue. Use a DownloadPriorityQueue, instead.'):this._downloadQueue=i}constructor(i={}){let{opacity:e=1,color:t=16777215,frame:n=null,preprocessURL:r=null,alphaMask:s=!1,alphaInvert:a=!1}=i;this.preprocessURL=r,this.opacity=e,this.color=new We(t),this.frame=n===null?null:n.clone(),this.alphaMask=s,this.alphaInvert=a,this.downloadQueue=to,this._whenReady=null,this.isReady=!1,this.isInitialized=!1,this._visibleRegionCounts=new Map}init(){return this.isInitialized||(this.isInitialized=!0,this._whenReady=this._init().then(()=>this.isReady=!0)),this._whenReady}whenReady(){return this._whenReady}_init(){return Promise.resolve()}fetch(i,e={}){this.preprocessURL&&(i=this.preprocessURL(i));let t={priority:-performance.now()};return this.downloadQueue.add(i,t,()=>fetch(i,e),e.signal)}getAttributions(i){}hasContent(i,e=null){return!1}async getTexture(i,e=null){return null}async lockTexture(i,e=null){return null}lockTextureSafe(i){let e=this.lockTexture(i);return e instanceof Promise&&e.catch(t=>{if(t.name!=="AbortError")throw t}),e}releaseTexture(i,e=null){}shouldSplit(i,e=null){return!1}setResolution(i){}setRegionVisible(i,e){let{_visibleRegionCounts:t}=this,n=i.join("_"),r=t.get(n);if(r||(r={range:[...i],count:0},t.set(n,r)),r.count+=e?1:-1,r.count<0)throw Error();r.count===0&&t.delete(n)}},G0=class extends H0{get tiling(){return this.imageSource.tiling}get projection(){return this.tiling.projection}get aspectRatio(){return this.tiling&&this.isReady?this.tiling.aspectRatio:1}get fetchOptions(){return this.imageSource.fetchOptions}set fetchOptions(i){this.imageSource.fetchOptions=i}constructor(i={}){let{imageSource:e=null,...t}=i;super(t),this.imageSource=e,this.regionImageSource=null}_init(){return this._initImageSource().then(()=>{this.imageSource.fetchData=(...i)=>this.fetch(...i),this.regionImageSource=new _T(this.imageSource)})}_initImageSource(){return this.imageSource.init()}calculateLevel(i,e=null){let[t,n,r,s]=i,a=r-t,o=s-n;e===null&&(e=this.regionImageSource.resolution);let l=0,c=this.tiling.maxLevel;for(;l<c;l++){let h=e/a,u=e/o,d=this.tiling.getLevel(l);if(d==null)continue;let{pixelWidth:f,pixelHeight:m}=d;if(f>=h||m>=u)break}return l}hasContent(i,e=this.calculateLevel(i)){return this.regionImageSource.hasContent(...i,e)}getTexture(i,e=this.calculateLevel(i)){return this.regionImageSource.get(...i,e)}lockTexture(i,e=this.calculateLevel(i)){return this.regionImageSource.lock(...i,e)}releaseTexture(i,e=this.calculateLevel(i)){this.regionImageSource.release(...i,e)}shouldSplit(i,e=this.calculateLevel(i)){return this.tiling.maxLevel>e}setResolution(i){this.regionImageSource.resolution=i}},Bf=class extends G0{constructor(i={}){super(i),this.imageSource=new cT(i)}};var y0=new D,Fc=new sn,Lt=new D,xr=new D,vT=class extends Cc{constructor(i=ur){super(),this.manager=i,this.ellipsoid=new ia,this.skirtLength=1e3,this.smoothSkirtNormals=!0,this.generateNormals=!0,this.solid=!1,this.minLat=-Math.PI/2,this.maxLat=Math.PI/2,this.minLon=-Math.PI,this.maxLon=Math.PI}parse(i){let{ellipsoid:e,solid:t,skirtLength:n,smoothSkirtNormals:r,generateNormals:s,minLat:a,maxLat:o,minLon:l,maxLon:c}=this,{header:h,indices:u,vertexData:d,edgeIndices:f,extensions:m}=super.parse(i),y=new Tt,p=new sr,g=new St(y,p);g.position.set(...h.center);let x="octvertexnormals"in m,_=x||s,M=d.u.length,b=[],S=[],E=[],R=[],L=0,v=0;for(let F=0;F<M;F++)O(F,Lt),P(Lt.x,Lt.y,Lt.z,xr),S.push(Lt.x,Lt.y),b.push(...xr);for(let F=0,N=u.length;F<N;F++)E.push(u[F]);if(_)if(x){let F=m.octvertexnormals.normals;for(let N=0,q=F.length;N<q;N++)R.push(F[N])}else{let F=new Tt,N=u.length>21845?new Uint32Array(u):new Uint16Array(u);F.setIndex(new it(N,1,!1)),F.setAttribute("position",new it(new Float32Array(b),3,!1)),F.computeVertexNormals();let q=F.getAttribute("normal").array;m.octvertexnormals={normals:q};for(let z=0,Z=q.length;z<Z;z++)R.push(q[z])}if(y.addGroup(L,u.length,v),L+=u.length,v++,t){let F=b.length/3;for(let N=0;N<M;N++)O(N,Lt),P(Lt.x,Lt.y,Lt.z,xr,-n),S.push(Lt.x,Lt.y),b.push(...xr);for(let N=u.length-1;N>=0;N--)E.push(u[N]+F);if(_){let N=m.octvertexnormals.normals;for(let q=0,z=N.length;q<z;q++)R.push(-N[q])}y.addGroup(L,u.length,v),L+=u.length,v++}if(n>0){let{westIndices:F,eastIndices:N,southIndices:q,northIndices:z}=f,Z,j=U(F);Z=b.length/3,S.push(...j.uv),b.push(...j.positions);for(let k=0,X=j.indices.length;k<X;k++)E.push(j.indices[k]+Z);let he=U(N);Z=b.length/3,S.push(...he.uv),b.push(...he.positions);for(let k=0,X=he.indices.length;k<X;k++)E.push(he.indices[k]+Z);let ae=U(q);Z=b.length/3,S.push(...ae.uv),b.push(...ae.positions);for(let k=0,X=ae.indices.length;k<X;k++)E.push(ae.indices[k]+Z);let se=U(z);Z=b.length/3,S.push(...se.uv),b.push(...se.positions);for(let k=0,X=se.indices.length;k<X;k++)E.push(se.indices[k]+Z);_&&(R.push(...j.normals),R.push(...he.normals),R.push(...ae.normals),R.push(...se.normals)),y.addGroup(L,u.length,v),L+=u.length,v++}for(let F=0,N=b.length;F<N;F+=3)b[F+0]-=h.center[0],b[F+1]-=h.center[1],b[F+2]-=h.center[2];let w=b.length/3>65535?new Uint32Array(E):new Uint16Array(E);if(y.setIndex(new it(w,1,!1)),y.setAttribute("position",new it(new Float32Array(b),3,!1)),y.setAttribute("uv",new it(new Float32Array(S),2,!1)),_&&y.setAttribute("normal",new it(new Float32Array(R),3,!1)),"watermask"in m){let{mask:F,size:N}=m.watermask,q=new Uint8Array(2*N*N);for(let Z=0,j=F.length;Z<j;Z++){let he=F[Z]===255?0:255;q[2*Z+0]=he,q[2*Z+1]=he}let z=new Dn(q,N,N,Gs,Ri);z.flipY=!0,z.minFilter=Rm,z.magFilter=Vt,z.needsUpdate=!0,p.roughnessMap=z}return g.userData.minHeight=h.minHeight,g.userData.maxHeight=h.maxHeight,"metadata"in m&&(g.userData.metadata=m.metadata.json),g;function O(F,N){return N.x=d.u[F],N.y=d.v[F],N.z=d.height[F],N}function P(F,N,q,z,Z=0){let j=Xe.lerp(h.minHeight,h.maxHeight,q),he=Xe.lerp(l,c,F),ae=Xe.lerp(a,o,N);return e.getCartographicToPosition(ae,he,j+Z,z),z}function U(F){let N=[],q=[],z=[],Z=[],j=[];for(let se=0,k=F.length;se<k;se++)O(F[se],Lt),N.push(Lt.x,Lt.y),z.push(Lt.x,Lt.y),P(Lt.x,Lt.y,Lt.z,xr),q.push(...xr),P(Lt.x,Lt.y,Lt.z,xr,-n),Z.push(...xr);let he=F.length-1;for(let se=0;se<he;se++){let k=se,X=se+1,ie=se+F.length,le=se+F.length+1;j.push(k,ie,X),j.push(X,ie,le)}let ae=null;if(_){let se=(q.length+Z.length)/3;if(r){ae=Array(se*3);let k=m.octvertexnormals.normals,X=ae.length/2;for(let ie=0,le=se/2;ie<le;ie++){let we=F[ie],be=3*ie,G=k[3*we+0],xe=k[3*we+1],re=k[3*we+2];ae[be+0]=G,ae[be+1]=xe,ae[be+2]=re,ae[X+be+0]=G,ae[X+be+1]=xe,ae[X+be+2]=re}}else{ae=[],Fc.a.fromArray(q,0),Fc.b.fromArray(Z,0),Fc.c.fromArray(q,3),Fc.getNormal(y0);for(let k=0;k<se;k++)ae.push(...y0)}}return{uv:[...N,...z],positions:[...q,...Z],indices:j,normals:ae}}}},x0={},bT=new D,Af=new D,Rf=new D,MT=new D,ST=new D,yi=new D,sa=new D,hi=new He,vr=new He,_0=new He,TT=class extends z0{constructor(){super(),this.ellipsoid=new ia,this.skirtLength=1e3,this.smoothSkirtNormals=!0,this.solid=!1,this.minLat=-Math.PI/2,this.maxLat=Math.PI/2,this.minLon=-Math.PI,this.maxLon=Math.PI,this.attributeList=["position","normal","uv"]}clipToQuadrant(i,e,t){let{solid:n,skirtLength:r,ellipsoid:s,smoothSkirtNormals:a}=this;this.clearSplitOperations(),this.addSplitOperation(v0("x"),!e),this.addSplitOperation(v0("y"),!t);let o,l,c=i.geometry.groups[0],h=this.getClippedData(i,c);if(this.adjustVertices(h,i.position,0),n){o={index:h.index.slice().reverse(),attributes:{}};for(let M in h.attributes)o.attributes[M]=h.attributes[M].slice();let _=o.attributes.normal;if(_)for(let M=0;M<_.length;M+=3)_[M+0]*=-1,_[M+1]*=-1,_[M+2]*=-1;this.adjustVertices(o,i.position,-r)}if(r>0){l={index:[],attributes:{position:[],normal:[],uv:[]}};let _=0,M={},b=(w,O,P)=>{let U=bo(...w,...P,...O);U in M||(M[U]=_,_++,l.attributes.position.push(...w),l.attributes.normal.push(...P),l.attributes.uv.push(...O)),l.index.push(M[U])},S=h.index,E=h.attributes.uv,R=h.attributes.position,L=h.attributes.normal,v=h.index.length/3;for(let w=0;w<v;w++){let O=3*w;for(let P=0;P<3;P++){let U=(P+1)%3,F=S[O+P],N=S[O+U];if(hi.fromArray(E,F*2),vr.fromArray(E,N*2),hi.x===vr.x&&(hi.x===0||hi.x===.5||hi.x===1)||hi.y===vr.y&&(hi.y===0||hi.y===.5||hi.y===1)){Af.fromArray(R,F*3),Rf.fromArray(R,N*3);let q=Af,z=Rf,Z=MT.copy(Af),j=ST.copy(Rf);yi.copy(Z).add(i.position),s.getPositionToNormal(yi,yi),Z.addScaledVector(yi,-r),yi.copy(j).add(i.position),s.getPositionToNormal(yi,yi),j.addScaledVector(yi,-r),a&&L?(yi.fromArray(L,F*3),sa.fromArray(L,N*3)):(yi.subVectors(q,z),sa.subVectors(q,Z).cross(yi).normalize(),yi.copy(sa)),b(z,vr,sa),b(q,hi,yi),b(Z,hi,yi),b(z,vr,sa),b(Z,hi,yi),b(j,vr,sa)}}}}let u=h.index.length,d=h;if(o){let{index:_,attributes:M}=o,b=d.attributes.position.length/3;for(let S=0,E=_.length;S<E;S++)d.index.push(_[S]+b);for(let S in h.attributes)d.attributes[S].push(...M[S])}if(l){let{index:_,attributes:M}=l,b=d.attributes.position.length/3;for(let S=0,E=_.length;S<E;S++)d.index.push(_[S]+b);for(let S in h.attributes)d.attributes[S].push(...M[S])}let f=e?0:-.5,m=t?0:-.5,y=d.attributes.uv;for(let _=0,M=y.length;_<M;_+=2)y[_]=(y[_]+f)*2,y[_+1]=(y[_+1]+m)*2;let p=this.constructMesh(d.attributes,d.index,i);p.userData.minHeight=i.userData.minHeight,p.userData.maxHeight=i.userData.maxHeight;let g=0,x=0;return p.geometry.addGroup(x,u,g),x+=u,g++,o&&(p.geometry.addGroup(x,o.index.length,g),x+=o.index.length,g++),l&&(p.geometry.addGroup(x,l.index.length,g),x+=l.index.length,g++),p}adjustVertices(i,e,t){let{ellipsoid:n,minLat:r,maxLat:s,minLon:a,maxLon:o}=this,{attributes:l,vertexIsClipped:c}=i,h=l.position,u=l.uv,d=h.length/3;for(let f=0;f<d;f++){let m=hi.fromArray(u,f*2);c&&c[f]&&(Math.abs(m.x-.5)<1e-10&&(m.x=.5),Math.abs(m.y-.5)<1e-10&&(m.y=.5),hi.toArray(u,f*2));let y=Xe.lerp(r,s,m.y),p=Xe.lerp(a,o,m.x),g=bT.fromArray(h,f*3).add(e);n.getPositionToCartographic(g,x0),n.getCartographicToPosition(y,p,x0.height+t,g),g.sub(e),g.toArray(h,f*3)}}};function v0(i){return(e,t,n,r,s)=>{let a=e.attributes.uv;return hi.fromBufferAttribute(a,t),vr.fromBufferAttribute(a,n),_0.fromBufferAttribute(a,r),hi[i]*s.x+vr[i]*s.y+_0[i]*s.z-.5}}var b0=Symbol("TILE_X"),M0=Symbol("TILE_Y"),Mo=Symbol("TILE_LEVEL"),Qr=Symbol("TILE_AVAILABLE"),Cf=Symbol("TILE_SPLIT_SOURCE_SCENE"),S0=1e4,T0=new D;function wT(i,e,t,n){if(i&&e<i.length){let r=i[e];for(let s=0,a=r.length;s<a;s++){let{startX:o,startY:l,endX:c,endY:h}=r[s];if(t>=o&&t<=c&&n>=l&&n<=h)return!0}}return!1}function W0(i){let{available:e=null,maxzoom:t=null}=i;return t===null?e.length-1:t}function ET(i){let{metadataAvailability:e=-1}=i;return e}function Pf(i,e){let t=i[Mo],n=ET(e);return t<W0(e)&&n!==-1&&t%n===0}function AT(i,e,t,n,r){return r.tiles[0].replace(/{\s*z\s*}/g,t).replace(/{\s*x\s*}/g,i).replace(/{\s*y\s*}/g,e).replace(/{\s*version\s*}/g,n)}var zf=class{constructor(i={}){let{useRecommendedSettings:e=!0,skirtLength:t=null,smoothSkirtNormals:n=!0,generateNormals:r=!0,solid:s=!1}=i;this.name="QUANTIZED_MESH_PLUGIN",this.priority=-1e3,this.tiles=null,this.layer=null,this.useRecommendedSettings=e,this.skirtLength=t,this.smoothSkirtNormals=n,this.solid=s,this.generateNormals=r,this.attribution=null,this.tiling=new k0,this.projection=new Of}init(i){i.fetchOptions.headers=i.fetchOptions.headers||{},i.fetchOptions.headers.Accept=Cc.getAcceptHeader(),this.useRecommendedSettings&&(i.errorTarget=2),this.tiles=i}loadRootTileset(){let{tiles:i}=this,e=new URL("layer.json",new URL(i.rootURL,location.href));return i.invokeAllPlugins(t=>e=t.preprocessURL?t.preprocessURL(e,null):e),i.invokeOnePlugin(t=>t.fetchData&&t.fetchData(e,this.tiles.fetchOptions)).then(t=>t.json()).then(t=>{this.layer=t;let{projection:n="EPSG:4326",extensions:r=[],attribution:s="",available:a=null}=t,{tiling:o,tiles:l,projection:c}=this;s&&(this.attribution={value:s,type:"string",collapsible:!0}),l.fetchOptions.headers.Accept=Cc.getAcceptHeader(r),c.setScheme(n);let{tileCountX:h,tileCountY:u}=c;o.setProjection(c),o.generateLevels(W0(t)+1,h,u);let d=[];for(let y=0;y<h;y++){let p=this.createChild(0,y,0,a);p&&d.push(p)}let f={asset:{version:"1.1"},geometricError:1/0,root:{refine:"REPLACE",geometricError:1/0,boundingVolume:{region:[...this.tiling.getContentBounds(),-1e4,S0]},children:d,[Qr]:a,[Mo]:-1}},m=l.rootURL;return l.invokeAllPlugins(y=>m=y.preprocessURL?y.preprocessURL(m,null):m),l.preprocessTileset(f,m).then(()=>f)})}parseToMesh(i,e,t,n){let{skirtLength:r,solid:s,smoothSkirtNormals:a,generateNormals:o,tiles:l}=this,c=l.ellipsoid,h;if(t==="quantized_tile_split"){let m=new URL(n).searchParams,y=m.get("left")==="true",p=m.get("bottom")==="true",g=new TT;g.ellipsoid.copy(c),g.solid=s,g.smoothSkirtNormals=a,g.skirtLength=r===null?e.geometricError:r;let[x,_,M,b]=e.parent.boundingVolume.region;g.minLat=_,g.maxLat=b,g.minLon=x,g.maxLon=M;let S=e.parent.engineData.scene||e.parent[Cf];h=g.clipToQuadrant(S,y,p)}else if(t==="terrain"){let m=new vT(l.manager);m.ellipsoid.copy(c),m.solid=s,m.smoothSkirtNormals=a,m.generateNormals=o,m.skirtLength=r===null?e.geometricError:r;let[y,p,g,x]=e.boundingVolume.region;m.minLat=p,m.maxLat=x,m.minLon=y,m.maxLon=g,h=m.parse(i)}else return;let{minHeight:u,maxHeight:d,metadata:f}=h.userData;return e.boundingVolume.region[4]=u,e.boundingVolume.region[5]=d,e.engineData.boundingVolume.setRegionData(c,...e.boundingVolume.region),f&&("geometricerror"in f&&(e.geometricError=f.geometricerror),Pf(e,this.layer)&&"available"in f&&e.children.length===0&&(e[Qr]=[...Array(e[Mo]+1).fill(null),...f.available])),e[Cf]=h,this.expandChildren(e),h}getAttributions(i){this.attribution&&i.push(this.attribution)}createChild(i,e,t,n){let{tiles:r,layer:s,tiling:a,projection:o}=this,l=r.ellipsoid,c=n===null&&i===0||wT(n,i,e,t),h=AT(e,t,i,1,s),u=[...a.getTileBounds(e,t,i),-1e4,S0],[,d,,f,,m]=u,y=d>0==f>0?Math.min(Math.abs(d),Math.abs(f)):0;l.getCartographicToPosition(y,0,m,T0),T0.z=0;let p=o.tileCountX,g=Math.max(...l.radius)*2*Math.PI*.25/(65*p)/2**i,x={[Qr]:null,[Mo]:i,[b0]:e,[M0]:t,refine:"REPLACE",geometricError:g,boundingVolume:{region:u},content:c?{uri:h}:null,children:[]};return Pf(x,s)||(x[Qr]=n),x}expandChildren(i){let e=i[Mo],t=i[b0],n=i[M0],r=i[Qr];if(e>=this.tiling.maxLevel)return;let s=!1;for(let a=0;a<2;a++)for(let o=0;o<2;o++){let l=this.createChild(e+1,2*t+a,2*n+o,r);l.content===null?(l.content={uri:`tile.quantized_tile_split?bottom=${o===0}&left=${a===0}`},l.internal={isVirtual:!0},i.internal.virtualChildCount++,i.children.push(l)):(i.children.push(l),s=!0)}s||(i.children.length-=i.internal.virtualChildCount,i.internal.virtualChildCount=0)}fetchData(i,e){if(/quantized_tile_split/.test(i))return new ArrayBuffer}disposeTile(i){let{tiles:e,layer:t}=this;if(delete i[Cf],Pf(i,t)&&(i[Qr]=null),Qr in i){let{virtualChildCount:n}=i.internal,r=i.children.length,s=r-n;for(let a=s;a<r;a++)e.processNodeQueue.remove(i.children[a]);i.children.length=0,i.internal.virtualChildCount=0}}};function Jt(i,e,t){return i&&e in i?i[e]:t}function aa(i,e){return Array.isArray(i)?i[e]:i}function X0(i){return i!=="BOOLEAN"&&i!=="STRING"&&i!=="ENUM"}function RT(i){return/^FLOAT/.test(i)}function Ro(i){return/^VEC/.test(i)}function Co(i){return/^MAT/.test(i)}function q0(i,e,t,n=null){return Co(t)||Ro(t)?n.fromArray(i,e):i[e]}function Df(i){let{type:e,componentType:t}=i;switch(e){case"SCALAR":return t==="INT64"?0n:0;case"VEC2":return new He;case"VEC3":return new D;case"VEC4":return new Qe;case"MAT2":return new Xl;case"MAT3":return new Ke;case"MAT4":return new De;case"BOOLEAN":return!1;case"STRING":return"";case"ENUM":return 0}}function w0(i,e){if(e==null)return!1;switch(i){case"SCALAR":return typeof e=="number"||typeof e=="bigint";case"VEC2":return e.isVector2;case"VEC3":return e.isVector3;case"VEC4":return e.isVector4;case"MAT2":return e.isMatrix2;case"MAT3":return e.isMatrix3;case"MAT4":return e.isMatrix4;case"BOOLEAN":return typeof e=="boolean";case"STRING":return typeof e=="string";case"ENUM":return typeof e=="number"||typeof e=="bigint"}throw Error("ClassProperty: invalid type.")}function Ao(i,e=null){switch(i){case"INT8":return Int8Array;case"INT16":return Int16Array;case"INT32":return Int32Array;case"INT64":return BigInt64Array;case"UINT8":return Uint8Array;case"UINT16":return Uint16Array;case"UINT32":return Uint32Array;case"UINT64":return BigUint64Array;case"FLOAT32":return Float32Array;case"FLOAT64":return Float64Array}switch(e){case"BOOLEAN":case"STRING":return Uint8Array}throw Error("ClassProperty: invalid type.")}function CT(i,e=null){if(i.array){let t=i.default;e=e&&Array.isArray(e)?e:[],e.length=t===null?i.count:t.length;for(let n=0,r=e.length;n<r;n++)e[n]=Uf(i,e[n],t===null?null:t[n])}else e=Uf(i,e);return e}function Uf(i,e=null,t=i.default){let n=i.type;if(e||=Df(i),t===null){switch(n){case"SCALAR":return 0;case"VEC2":return e.set(0,0);case"VEC3":return e.set(0,0,0);case"VEC4":return e.set(0,0,0,0);case"MAT2":case"MAT3":case"MAT4":return e.identity();case"BOOLEAN":return!1;case"STRING":case"ENUM":return""}throw Error("ClassProperty: invalid type.")}return Co(n)||Ro(n)?e.fromArray(t):t}function PT(i,e){let{noData:t,type:n}=i;if(t===null)return!1;if(i.array){if(e.length!==t.length)return!1;for(let s=0,a=e.length;s<a;s++)if(!r(e[s],t[s]))return!1;return!0}return r(e,t);function r(s,a){if(Co(n)){let o=s.elements;for(let l=0,c=a.length;l<c;l++)if(a[l]!==o[l])return!1;return!0}if(Ro(n)){for(let o=0,l=a.length;o<l;o++)if(a[o]!==s.getComponent(o))return!1;return!0}return a===s}}function IT(i,e){switch(i){case"INT8":return Math.max(e/127,-1);case"INT16":return Math.max(e/32767,-1);case"INT32":return Math.max(e/2147483647,-1);case"INT64":return Math.max(Number(e)/9223372036854776e3,-1);case"UINT8":return e/255;case"UINT16":return e/65535;case"UINT32":return e/4294967295;case"UINT64":return Number(e)/18446744073709552e3}}function LT(i,e){let{type:t,componentType:n,scale:r,offset:s,normalized:a}=i;if(Array.isArray(e))for(let u=0,d=e.length;u<d;u++)e[u]=o(e[u],aa(s,u),aa(r,u));else e=o(e,s,r);return e;function o(u,d,f){return u=Co(t)?c(u,d,f):Ro(t)?l(u,d,f):h(u,d,f),u}function l(u,d,f){for(let m=0,y=Vc(t);m<y;m++)u.setComponent(m,h(u.getComponent(m),aa(d,m),aa(f,m)));return u}function c(u,d,f){let m=u.elements;for(let y=0,p=m.length;y<p;y++)m[y]=h(m[y],aa(d,y),aa(f,y));return u}function h(u,d,f){return a&&(u=IT(n,u)),(a||RT(n))&&(u=u*f+d),u}}function Vf(i,e,t=null){if(i.array){Array.isArray(e)||(e=Array(i.count||0)),e.length=t===null?i.count:t;for(let n=0,r=e.length;n<r;n++)w0(i.type,e[n])||(e[n]=Df(i))}else w0(i.type,e)||(e=Df(i));return e}function Bc(i,e){for(let t in e)t in i||delete e[t];for(let t in i)e[t]=Vf(i[t],e[t])}function Vc(i){switch(i){case"ENUM":case"SCALAR":return 1;case"VEC2":return 2;case"VEC3":return 3;case"VEC4":case"MAT2":return 4;case"MAT3":return 9;case"MAT4":return 16;default:return-1}}var Hc=class{constructor(i,e,t=null){this.name=e.name||null,this.description=e.description||null,this.type=e.type,this.componentType=e.componentType||null,this.enumType=e.enumType||null,this.array=e.array||!1,this.count=e.count||0,this.normalized=e.normalized||!1,this.offset=e.offset||0,this.scale=Jt(e,"scale",1),this.max=Jt(e,"max",1/0),this.min=Jt(e,"min",-1/0),this.required=e.required||!1,this.noData=Jt(e,"noData",null),this.default=Jt(e,"default",null),this.semantic=Jt(e,"semantic",null),this.enumSet=null,this.accessorProperty=t,t&&(this.offset=Jt(t,"offset",this.offset),this.scale=Jt(t,"scale",this.scale),this.max=Jt(t,"max",this.max),this.min=Jt(t,"min",this.min)),e.type==="ENUM"&&(this.enumSet=i[this.enumType],this.componentType===null&&(this.componentType=Jt(this.enumSet,"valueType","UINT16")))}shapeToProperty(i,e=null){return Vf(this,i,e)}resolveDefaultElement(i){return Uf(this,i)}resolveDefault(i){return CT(this,i)}isNoData(i){return PT(this,i)}resolveEnumsToStrings(i){let e=this.enumSet;if(this.type==="ENUM")if(Array.isArray(i))for(let n=0,r=i.length;n<r;n++)i[n]=t(i[n]);else i=t(i);return i;function t(n){let r=e.values.find(s=>s.value===n);return r?r.name:""}}adjustValueScaleOffset(i){return X0(this.type)?LT(this,i):i}},Hf=class{constructor(i,e={},t={},n=null){this.definition=i,this.class=e[i.class],this.className=i.class,this.enums=t,this.data=n,this.name="name"in i?i.name:null,this.properties=null}getPropertyNames(){return Object.keys(this.class.properties)}includesData(i){return i in this.definition.properties}dispose(){}_initProperties(i=Hc){let e={};for(let t in this.class.properties)e[t]=new i(this.enums,this.class.properties[t],this.definition.properties[t]);this.properties=e}};function If(i,e,t){if(i.isInterleavedBufferAttribute){let{data:n,offset:r}=i;return n.array[e*n.stride+r+t]}return i.array[e*i.itemSize+t]}var DT=class extends Hc{constructor(i,e,t=null){super(i,e,t),this.attribute=t?.attribute??null}},UT=class extends Hf{constructor(...i){super(...i),this.isPropertyAttributeAccessor=!0,this._initProperties(DT)}getData(i,e,t={}){let n=this.properties;Bc(n,t);for(let r in n)t[r]=this.getPropertyValue(r,i,e,t[r]);return t}getPropertyValue(i,e,t,n=null){let r=this.properties[i];if(!r)throw Error("PropertyAttributeAccessor: Requested class property does not exist.");if(!this.definition.properties[i])return r.resolveDefault(n);let s=r.type,a=t.getAttribute(r.attribute.toLowerCase());if(e>=a.count)throw Error("PropertyAttributeAccessor: Requested index is outside the range of the buffer.");if(n=r.shapeToProperty(n),Co(s)){let o=n.elements;for(let l=0,c=o.length;l<c;l++)o[l]=If(a,e,l)}else if(Ro(s))for(let o=0,l=Vc(s);o<l;o++)n.setComponent(o,If(a,e,o));else if(s==="SCALAR"||s==="ENUM")n=If(a,e,0);else throw Error("StructuredMetadata.PropertyAttributeAccessor: BOOLEAN and STRING types are not supported by property attributes.");return n=r.resolveEnumsToStrings(n),n=r.isNoData(n)?r.resolveDefault(n):r.adjustValueScaleOffset(n),n}},NT=class extends Hc{constructor(i,e,t=null){super(i,e,t),this.values=t?.values??null,this.valueLength=Vc(this.type),this.arrayOffsets=Jt(t,"arrayOffsets",null),this.stringOffsets=Jt(t,"stringOffsets",null),this.arrayOffsetType=Jt(t,"arrayOffsetType","UINT32"),this.stringOffsetType=Jt(t,"stringOffsetType","UINT32")}getArrayLengthFromId(i,e){let t=this.count;if(this.arrayOffsets!==null){let{arrayOffsets:n,arrayOffsetType:r}=this,s=new(Ao(r))(i[n]);t=s[e+1]-s[e]}return t}getIndexOffsetFromId(i,e){let t=e;if(this.arrayOffsets){let{arrayOffsets:n,arrayOffsetType:r}=this;t=new(Ao(r))(i[n])[t]}else this.array&&(t*=this.count);return t}},FT=class extends Hf{constructor(...i){super(...i),this.isPropertyTableAccessor=!0,this.count=this.definition.count,this._initProperties(NT)}getData(i,e={}){let t=this.properties;Bc(t,e);for(let n in t)e[n]=this.getPropertyValue(n,i,e[n]);return e}_readValueAtIndex(i,e,t,n=null){let r=this.properties[i],{componentType:s,type:a}=r,o=this.data,l=o[r.values],c=new(Ao(s,a))(l),h=r.getIndexOffsetFromId(o,e);if(X0(a)||a==="ENUM")return q0(c,(h+t)*r.valueLength,a,n);if(a==="STRING"){let u=h+t,d=0;if(r.stringOffsets!==null){let{stringOffsets:m,stringOffsetType:y}=r,p=new(Ao(y))(o[m]);d=p[u+1]-p[u],u=p[u]}let f=new Uint8Array(c.buffer,u,d);n=new TextDecoder().decode(f)}else if(a==="BOOLEAN"){let u=h+t,d=Math.floor(u/8),f=u%8;n=(c[d]>>f&1)==1}return n}getPropertyValue(i,e,t=null){if(e>=this.count)throw Error("PropertyTableAccessor: Requested index is outside the range of the table.");let n=this.properties[i];if(!n)throw Error("PropertyTableAccessor: Requested property does not exist.");if(!this.definition.properties[i])return n.resolveDefault(t);let r=n.array,s=this.data,a=n.getArrayLengthFromId(s,e);if(t=n.shapeToProperty(t,a),r)for(let o=0,l=t.length;o<l;o++)t[o]=this._readValueAtIndex(i,e,o,t[o]);else t=this._readValueAtIndex(i,e,0,t);return t=n.resolveEnumsToStrings(t),t=n.isNoData(t)?n.resolveDefault(t):n.adjustValueScaleOffset(t),t}},_o=new ql,E0=class{constructor(){this._renderer=new ln,this._target=new Vi(1,1),this._texTarget=new Vi,this._quad=new fo(new li({blending:ed,blendDst:td,blendSrc:id,uniforms:{map:{value:null},pixel:{value:new He}},vertexShader:`
				void main() {

					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}
			`,fragmentShader:`
				uniform sampler2D map;
				uniform ivec2 pixel;

				void main() {

					gl_FragColor = texelFetch( map, pixel, 0 );

				}
			`}))}increaseSizeTo(i){this._target.setSize(Math.max(this._target.width,i),1)}readDataAsync(i){let{_renderer:e,_target:t}=this;return e.readRenderTargetPixelsAsync(t,0,0,i.length/4,1,i)}readData(i){let{_renderer:e,_target:t}=this;e.readRenderTargetPixels(t,0,0,i.length/4,1,i)}renderPixelToTarget(i,e,t){let{_renderer:n,_target:r}=this;_o.min.copy(e),_o.max.copy(e),_o.max.x+=1,_o.max.y+=1,n.initRenderTarget(r),n.copyTextureToTexture(i,r.texture,_o,t,0)}},Mr=new class{constructor(){let i=null;Object.getOwnPropertyNames(E0.prototype).forEach(e=>{e!=="constructor"&&(this[e]=(...t)=>(i||=new E0,i[e](...t)))})}},A0=new He,R0=new He,C0=new He;function OT(i,e){return e===0?i.getAttribute("uv"):i.getAttribute(`uv${e}`)}function Y0(i,e,t=[,,,]){let n=3*e,r=3*e+1,s=3*e+2;return i.index&&(n=i.index.getX(n),r=i.index.getX(r),s=i.index.getX(s)),t[0]=n,t[1]=r,t[2]=s,t}function j0(i,e,t,n,r){let[s,a,o]=n,l=OT(i,e);A0.fromBufferAttribute(l,s),R0.fromBufferAttribute(l,a),C0.fromBufferAttribute(l,o),r.set(0,0,0).addScaledVector(A0,t.x).addScaledVector(R0,t.y).addScaledVector(C0,t.z)}function P0(i,e){if(e===In)return i-Math.floor(i);if(e===kr){let t=i-2*Math.floor(i/2);return t>1?2-t:t}return Xe.clamp(i,0,1)}function Z0(i,e,t){let{width:n,height:r}=e.image,s=Math.min(Math.floor(P0(i.x,e.wrapS)*n),n-1),a=Math.min(Math.floor(P0(i.y,e.wrapT)*r),r-1);return t.set(s,a),t}var I0=new He,L0=new He,D0=new He,kT=class extends Hc{constructor(i,e,t=null){super(i,e,t),this.channels=Jt(t,"channels",[0]),this.index=Jt(t,"index",null),this.texCoord=Jt(t,"texCoord",0),this.valueLength=Math.max(Vc(this.type),1)}readDataFromBuffer(i,e,t=null){let n=this.type;if(n==="BOOLEAN"||n==="STRING")throw Error("PropertyTextureAccessor: BOOLEAN and STRING types not supported.");return q0(i,e*this.valueLength,n,t)}},BT=class extends Hf{constructor(...i){super(...i),this.isPropertyTextureAccessor=!0,this._asyncRead=!1,this._initProperties(kT)}getData(i,e,t,n={}){let r=this.properties;Bc(r,n);let s=Object.keys(r),a=s.map(o=>n[o]);return this.getPropertyValuesAtTexel(s,i,e,t,a),s.forEach((o,l)=>n[o]=a[l]),n}async getDataAsync(i,e,t,n={}){let r=this.properties;Bc(r,n);let s=Object.keys(r),a=s.map(o=>n[o]);return await this.getPropertyValuesAtTexelAsync(s,i,e,t,a),s.forEach((o,l)=>n[o]=a[l]),n}getPropertyValuesAtTexelAsync(...i){this._asyncRead=!0;let e=this.getPropertyValuesAtTexel(...i);return this._asyncRead=!1,e}getPropertyValuesAtTexel(i,e,t,n,r=[]){for(;r.length<i.length;)r.push(null);r.length=i.length,Mr.increaseSizeTo(r.length);let s=this.data,a=this.definition.properties,o=this.properties,l=Y0(n,e);for(let u=0,d=i.length;u<d;u++){let f=i[u];if(!a[f])continue;let m=o[f],y=s[m.index];j0(n,m.texCoord,t,l,I0),Z0(I0,y,L0),D0.set(u,0),Mr.renderPixelToTarget(y,L0,D0)}let c=new Uint8Array(i.length*4);return this._asyncRead?Mr.readDataAsync(c).then(()=>(h.call(this),r)):(Mr.readData(c),h.call(this),r);function h(){for(let u=0,d=i.length;u<d;u++){let f=i[u],m=o[f];if(!m)throw Error("PropertyTextureAccessor: Requested property does not exist.");if(!a[f]){r[u]=m.resolveDefault(r[u]);continue}let y=m.type;r[u]=Vf(m,r[u]);let p=m.valueLength*(m.count||1),g=m.channels.map(_=>c[4*u+_]),x=new(Ao(m.componentType,y))(p);if(new Uint8Array(x.buffer).set(g),m.array){let _=r[u];for(let M=0,b=_.length;M<b;M++)_[M]=m.readDataFromBuffer(x,M,_[M])}else r[u]=m.readDataFromBuffer(x,0,r[u]);r[u]=m.resolveEnumsToStrings(r[u]),m.isNoData(r[u])?r[u]=m.resolveDefault(r[u]):r[u]=m.adjustValueScaleOffset(r[u])}}}dispose(){this.data.forEach(i=>{i&&(i.dispose(),i.image instanceof ImageBitmap&&i.image.close())})}},Nf=class{constructor(i,e,t,n=null,r=null){let{schema:s,propertyTables:a=[],propertyTextures:o=[],propertyAttributes:l=[]}=i,{enums:c,classes:h}=s,u=a.map(m=>new FT(m,h,c,t)),d=[],f=[];n&&(n.propertyTextures&&(d=n.propertyTextures.map(m=>new BT(o[m],h,c,e))),n.propertyAttributes&&(f=n.propertyAttributes.map(m=>new UT(l[m],h,c)))),this.schema=s,this.tableAccessors=u,this.textureAccessors=d,this.attributeAccessors=f,this.object=r,this.textures=e,this.nodeMetadata=n}getPropertyTableData(i,e,t=null){if(Array.isArray(i)!==Array.isArray(e)||t!==null&&Array.isArray(i)!==Array.isArray(t))throw Error("StructuralMetadata: Scalar and array inputs cannot be mixed.");if(!Array.isArray(i))t||={},t=this.tableAccessors[i].getData(e,t);else{t||=[];let n=Math.min(i.length,e.length);t.length=n;for(let r=0;r<n;r++){let s=this.tableAccessors[i[r]];t[r]=s.getData(e[r],t[r])}}return t}getPropertyTableInfo(i=null){if(i===null&&(i=this.tableAccessors.map((e,t)=>t)),Array.isArray(i))return i.map(e=>{let t=this.tableAccessors[e];return{name:t.name,className:t.definition.class}});{let e=this.tableAccessors[i];return{name:e.name,className:e.definition.class}}}getPropertyTextureData(i,e,t=[]){let n=this.textureAccessors;t.length=n.length;for(let r=0;r<n.length;r++){let s=n[r];t[r]=s.getData(i,e,this.object.geometry,t[r])}return t}async getPropertyTextureDataAsync(i,e,t=[]){let n=this.textureAccessors;t.length=n.length;let r=[];for(let s=0;s<n.length;s++){let a=n[s].getDataAsync(i,e,this.object.geometry,t[s]).then(o=>{t[s]=o});r.push(a)}return await Promise.all(r),t}getPropertyTextureInfo(){return this.textureAccessors}getPropertyAttributeData(i,e=[]){let t=this.attributeAccessors;e.length=t.length;for(let n=0;n<t.length;n++){let r=t[n];e[n]=r.getData(i,this.object.geometry,e[n])}return e}getPropertyAttributeInfo(){return this.attributeAccessors.map(i=>({name:i.name,className:i.definition.class}))}dispose(){this.textureAccessors.forEach(i=>i.dispose()),this.tableAccessors.forEach(i=>i.dispose()),this.attributeAccessors.forEach(i=>i.dispose())}},vo="EXT_structural_metadata";function zT(i,e=[]){let t=i.json.textures?.length||0,n=Array(t).fill(null);return e.forEach(({properties:r})=>{for(let s in r){let{index:a}=r[s];n[a]===null&&(n[a]=i.loadTexture(a))}}),Promise.all(n)}function VT(i,e=[]){let t=i.json.bufferViews?.length||0,n=Array(t).fill(null);return e.forEach(({properties:r})=>{for(let s in r){let{values:a,arrayOffsets:o,stringOffsets:l}=r[s];n[a]===null&&(n[a]=i.getDependency("bufferView",a)),n[o]===null&&(n[o]=i.getDependency("bufferView",o)),n[l]===null&&(n[l]=i.getDependency("bufferView",l))}}),Promise.all(n)}var $0=class{constructor(i){this.parser=i,this.name=vo}async afterRoot({scene:i,parser:e}){let t=e.json.extensionsUsed;if(!t||!t.includes(vo))return;let n=null,r=e.json.extensions[vo];if(r.schemaUri){let{manager:l,path:c,requestHeader:h,crossOrigin:u}=e.options,d=gn.resolveURL(r.schemaUri,c),f=new mn(l);f.setCrossOrigin(u),f.setWithCredentials(u==="use-credentials"),f.setResponseType("json"),f.setRequestHeader(h),n=f.loadAsync(d).then(m=>{r={...r,schema:m}})}let[s,a]=await Promise.all([zT(e,r.propertyTextures),VT(e,r.propertyTables),n]),o=new Nf(r,s,a);i.userData.structuralMetadata=o,i.traverse(l=>{if(e.associations.has(l)){let{meshes:c,primitives:h}=e.associations.get(l),u=e.json.meshes[c]?.primitives[h];if(u&&u.extensions&&u.extensions[vo]){let d=u.extensions[vo];l.userData.structuralMetadata=new Nf(r,s,a,d,l)}else l.userData.structuralMetadata=o}})}},U0=new He,N0=new He,F0=new He;function HT(i){return i.x>i.y&&i.x>i.z?0:i.y>i.z?1:2}var K0=class{constructor(i,e,t){this.geometry=i,this.textures=e,this.data=t,this._asyncRead=!1,this.featureIds=t.featureIds.map(n=>{let{texture:r,...s}=n,a={label:null,propertyTable:null,nullFeatureId:null,...s};return r&&(a.texture={texCoord:0,channels:[0],...r}),a})}getTextures(){return this.textures}getFeatureInfo(){return this.featureIds}getFeaturesAsync(...i){this._asyncRead=!0;let e=this.getFeatures(...i);return this._asyncRead=!1,e}getFeatures(i,e){let{geometry:t,textures:n,featureIds:r}=this,s=Array(r.length).fill(null),a=r.length;Mr.increaseSizeTo(a);let o=Y0(t,i),l=o[HT(e)];for(let u=0,d=r.length;u<d;u++){let f=r[u],m="nullFeatureId"in f?f.nullFeatureId:null;if("texture"in f){let y=n[f.texture.index];j0(t,f.texture.texCoord,e,o,U0),Z0(U0,y,N0),F0.set(u,0),Mr.renderPixelToTarget(n[f.texture.index],N0,F0)}else if("attribute"in f){let y=t.getAttribute(`_feature_id_${f.attribute}`).getX(l);y!==m&&(s[u]=y)}else{let y=l;y!==m&&(s[u]=y)}}let c=new Uint8Array(a*4);return this._asyncRead?Mr.readDataAsync(c).then(()=>(h(),s)):(Mr.readData(c),h(),s);function h(){let u=new Uint32Array(1);for(let d=0,f=r.length;d<f;d++){let m=r[d],y="nullFeatureId"in m?m.nullFeatureId:null;if("texture"in m){let{channels:p}=m.texture,g=p.map(_=>c[4*d+_]);u[0]=0,new Uint8Array(u.buffer).set(g);let x=u[0];x!==y&&(s[d]=x)}}}}dispose(){this.textures.forEach(i=>{i&&(i.dispose(),i.image instanceof ImageBitmap&&i.image.close())})}},zc="EXT_mesh_features";function O0(i,e,t){i.traverse(n=>{if(e.associations.has(n)){let{meshes:r,primitives:s}=e.associations.get(n),a=e.json.meshes[r]?.primitives[s];a&&a.extensions&&a.extensions[zc]&&t(n,a.extensions[zc])}})}var J0=class{constructor(i){this.parser=i,this.name=zc}async afterRoot({scene:i,parser:e}){let t=e.json.extensionsUsed;if(!t||!t.includes(zc))return;let n=e.json.textures?.length||0,r=Array(n).fill(null);O0(i,e,(a,{featureIds:o})=>{o.forEach(l=>{if(l.texture&&r[l.texture.index]===null){let c=l.texture.index;r[c]=e.loadTexture(c)}})});let s=await Promise.all(r);O0(i,e,(a,o)=>{a.userData.meshFeatures=new K0(a.geometry,s,o)})}},Q0=class{constructor(){this.name="CESIUM_RTC"}afterRoot(i){if(i.parser.json.extensions&&i.parser.json.extensions.CESIUM_RTC){let{center:e}=i.parser.json.extensions.CESIUM_RTC;e&&(i.scene.position.x+=e[0],i.scene.position.y+=e[1],i.scene.position.z+=e[2])}}},Gf=class{constructor(i){i={metadata:!0,rtc:!0,plugins:[],dracoLoader:null,ktxLoader:null,meshoptDecoder:null,autoDispose:!0,...i},this.tiles=null,this.metadata=i.metadata,this.rtc=i.rtc,this.plugins=i.plugins,this.dracoLoader=i.dracoLoader,this.ktxLoader=i.ktxLoader,this.meshoptDecoder=i.meshoptDecoder,this._gltfRegex=/\.(gltf|glb)$/g,this._dracoRegex=/\.drc$/g,this._loader=null}init(i){let e=new xn(i.manager);this.dracoLoader&&(e.setDRACOLoader(this.dracoLoader),i.manager.addHandler(this._dracoRegex,this.dracoLoader)),this.ktxLoader&&e.setKTX2Loader(this.ktxLoader),this.meshoptDecoder&&e.setMeshoptDecoder(this.meshoptDecoder),this.rtc&&e.register(()=>new Q0),this.metadata&&(e.register(()=>new $0),e.register(()=>new J0)),this.plugins.forEach(t=>e.register(t)),i.manager.addHandler(this._gltfRegex,e),this.tiles=i,this._loader=e}dispose(){this.tiles.manager.removeHandler(this._gltfRegex),this.tiles.manager.removeHandler(this._dracoRegex),this.autoDispose&&(this.ktxLoader.dispose(),this.dracoLoader.dispose())}},Oc=new Zt,Wf=class{constructor(i){i={up:"+z",recenter:!0,lat:null,lon:null,height:0,azimuth:0,elevation:0,roll:0,...i},this.tiles=null,this.up=i.up.toLowerCase().replace(/\s+/,""),this.lat=i.lat,this.lon=i.lon,this.height=i.height,this.azimuth=i.azimuth,this.elevation=i.elevation,this.roll=i.roll,this.recenter=i.recenter,this._callback=null}init(i){this.tiles=i,this._callback=()=>{let{up:e,lat:t,lon:n,height:r,azimuth:s,elevation:a,roll:o,recenter:l}=this;if(t!==null&&n!==null)this.transformLatLonHeightToOrigin(t,n,r,s,a,o);else{let{ellipsoid:c}=i,h=Math.min(...c.radius);if(i.getBoundingSphere(Oc),Oc.center.length()>h*.5){let u={};c.getPositionToCartographic(Oc.center,u),this.transformLatLonHeightToOrigin(u.lat,u.lon,u.height)}else{let u=i.group;switch(u.rotation.set(0,0,0),e){case"x":case"+x":u.rotation.z=Math.PI/2;break;case"-x":u.rotation.z=-Math.PI/2;break;case"y":case"+y":break;case"-y":u.rotation.z=Math.PI;break;case"z":case"+z":u.rotation.x=-Math.PI/2;break;case"-z":u.rotation.x=Math.PI/2}i.group.position.copy(Oc.center).applyEuler(u.rotation).multiplyScalar(-1)}}l||i.group.position.setScalar(0),i.removeEventListener("load-root-tileset",this._callback)},i.addEventListener("load-root-tileset",this._callback),i.root&&this._callback()}transformLatLonHeightToOrigin(i,e,t=0,n=0,r=0,s=0){let{group:a,ellipsoid:o}=this.tiles;o.getObjectFrame(i,e,t,n,r,s,a.matrix,2),a.matrix.invert().decompose(a.position,a.quaternion,a.scale),a.updateMatrixWorld()}dispose(){let{group:i}=this.tiles;i.position.setScalar(0),i.quaternion.identity(),i.scale.set(1,1,1),this.tiles.removeEventListener("load-root-tileset",this._callback)}},Xf=class{set delay(i){this.deferCallbacks.delay=i}get delay(){return this.deferCallbacks.delay}set bytesTarget(i){this.lruCache.minBytesSize=i}get bytesTarget(){return this.lruCache.minBytesSize}get estimatedGpuBytes(){return this.lruCache.cachedBytes}constructor(i={}){let{delay:e=0,bytesTarget:t=0}=i;this.name="UNLOAD_TILES_PLUGIN",this.tiles=null,this.lruCache=new Ad,this.deferCallbacks=new GT,this.delay=e,this.bytesTarget=t}init(i){this.tiles=i;let{lruCache:e,deferCallbacks:t}=this,n=r=>{e.resourceTracker.releaseAll(r);let s=r.engineData.scene;i.visibleTiles.has(r)||i.invokeOnePlugin(a=>a.unloadTileFromGPU&&a.unloadTileFromGPU(s,r))};this._onUpdateBefore=()=>{e.unloadPriorityCallback=i.lruCache.unloadPriorityCallback,e.minSize=1/0,e.maxSize=1/0,e.maxBytesSize=1/0,e.unloadPercent=1,e.autoMarkUnused=!1},this._onVisibilityChangeCallback=({tile:r,visible:s})=>{if(s){let a=i.resourceTracker.getBytes(r,"geometry")+i.resourceTracker.getBytes(r,"texture");e.add(r,n),e.resourceTracker.track(r,r,{label:"gpu",bytes:a||1}),e.markUsed(r),i.markTileUsed(r),t.cancel(r)}else t.run(r)},this._onDisposeModel=({tile:r})=>{e.remove(r),t.cancel(r)},t.callback=r=>{e.markUnused(r),e.scheduleUnload()},i.forEachLoadedModel((r,s)=>{let a=i.visibleTiles.has(s);this._onVisibilityChangeCallback({tile:s,visible:a})}),i.addEventListener("tile-visibility-change",this._onVisibilityChangeCallback),i.addEventListener("update-before",this._onUpdateBefore),i.addEventListener("dispose-model",this._onDisposeModel)}unloadTileFromGPU(i,e){i&&i.traverse(t=>{if(t.material){let n=t.material;n.dispose();for(let r in n){let s=n[r];s&&s.isTexture&&s.dispose()}}t.geometry&&t.geometry.dispose()})}dispose(){let{lruCache:i,tiles:e,deferCallbacks:t}=this;e.removeEventListener("tile-visibility-change",this._onVisibilityChangeCallback),e.removeEventListener("update-before",this._onUpdateBefore),e.removeEventListener("dispose-model",this._onDisposeModel),t.cancelAll(),i.minBytesSize=0,i.minSize=0,i.maxSize=0,i.markAllUnused(),i.scheduleUnload()}},GT=class{constructor(i=()=>{}){this.map=new Map,this.callback=i,this.delay=0}run(i){let{map:e,delay:t}=this;if(e.has(i))throw Error("DeferCallbackManager: Callback already initialized.");t===0?this.callback(i):e.set(i,setTimeout(()=>{this.callback(i),e.delete(i)},t))}cancel(i){let{map:e}=this;e.has(i)&&(clearTimeout(e.get(i)),e.delete(i))}cancelAll(){this.map.forEach((i,e)=>{this.cancel(e)})}};var UA=new fo(new Gi),WT=new Dn(new Uint8Array([255,255,255,255]),1,1);WT.needsUpdate=!0;var XT=0,qT=1,YT=2,jT=3,ZT=4,$T=5,KT=6,JT=7,QT=8,ew=9,tw=10,iw=11,NA=Object.freeze({NONE:XT,SCREEN_ERROR:qT,GEOMETRIC_ERROR:YT,DISTANCE:jT,DEPTH:ZT,RELATIVE_DEPTH:$T,IS_LEAF:KT,RANDOM_COLOR:JT,RANDOM_NODE_COLOR:QT,CUSTOM_COLOR:ew,LOAD_ORDER:tw,INDEXED_COLOR:iw});var FA=Object.freeze({height:10,minHeight:0,fill:"#ffffff",baseFill:"#ffffff"});var OA=Math.PI/4;var _r={NONE:0,NOT_READY:1,NO_FIT:2,DEPTH:3,OCCUPANCY:4,SPACING:5,ANGLE:6,FACING:7};var kA=new class{constructor(){this._cache={}}getColor(...i){let e=i.pop(),t=i.join("_"),{_cache:n}=this;return t in n||(e.setHSL(Math.random(),1,.5),n[t]=e.getHex()),e.set(n[t])}};var BA={[_r.NONE]:16777215,[_r.NOT_READY]:7829367,[_r.NO_FIT]:2250239,[_r.DEPTH]:4473924,[_r.OCCUPANCY]:65535,[_r.SPACING]:16776960,[_r.ANGLE]:16711680,[_r.FACING]:16711935};var nw=64,rw=2,zA=nw/rw;var VA=Math.PI/180;var HA=Qa*Math.PI*2;var GA=Qa*Math.PI*2;var sw="https://3d.geo.admin.ch/ch.swisstopo.terrain.3d/v1/",aw="https://3d.geo.admin.ch/ch.swisstopo.swissbuildings3d.3d/v1/tileset.json",ow="https://3d.geo.admin.ch/ch.swisstopo.vegetation.3d/v1/tileset.json",lw="https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg",qf=class extends zf{fetchData(e,t){return new URL(e,location.href).pathname.endsWith("/layer.json")?this.loadLayer(e,t):super.fetchData(e,t)}async loadLayer(e,t){let n=await fetch(e,t);if(!n.ok)return n;let r=await n.clone().json();if(!Array.isArray(r.available)){let s=Number.isInteger(r.maxzoom)?r.maxzoom:15,a=5.7,o=10.7,l=45.7,c=47.9;return r.maxzoom=s,r.available=Array.from({length:s+1},(h,u)=>{let d=2**(u+1),f=2**u,m=p=>Math.max(0,Math.min(d-1,Math.floor((p+180)/360*d))),y=p=>Math.max(0,Math.min(f-1,Math.floor((p+90)/180*f)));return[{startX:m(a),endX:m(o),startY:y(l),endY:y(c)}]}),new Response(JSON.stringify(r),{status:n.status,statusText:n.statusText,headers:n.headers})}return n}},Yf=class extends Bf{async fetch(e,t={}){let[n,r,s]=e.split("/").slice(-3).map(l=>parseInt(l,10)),a=2**n,o=l=>a*(1-Math.asinh(Math.tan(l*Ct))/Math.PI)/2;if(r+1>=a*185.9/360&&r<=a*190.5/360&&s+1>=o(47.82)&&s<=o(45.8))try{let l=await super.fetch(e,t);if(l.ok&&l.headers.get("content-type")?.startsWith("image/"))return l}catch(l){if(t.signal?.aborted)throw l}if(!this.neutralTile){let l=document.createElement("canvas");l.width=l.height=8;let c=l.getContext("2d");c.fillStyle="#64806a",c.fillRect(0,0,8,8),this.neutralTile=new Promise(h=>l.toBlob(h))}return new Response(await this.neutralTile)}};function ey(i){Object.assign(i.lruCache,{minSize:100,maxSize:500,minBytesSize:48*2**20,maxBytesSize:120*2**20}),i.registerPlugin(new Wf({lat:Gr.lat*Math.PI/180,lon:Gr.lon*Math.PI/180,recenter:!0})),i.registerPlugin(new Xf)}function ty(i,e=null,t=null){let n=e?.renderer||null;if(!n&&!t?.gpu)throw new Error("WebGL 2 is unavailable");let r=!n&&!!t?.gpu,s=n||(r?new ln({canvas:t.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!0}):null),a=s?.domElement||document.createElement("canvas"),o=n?a.parentElement:null,l=a.parentElement,c="";a.className="switzerland-world-layer";let h=s||new ln({canvas:a,antialias:!0,alpha:!1,powerPreference:"high-performance",logarithmicDepthBuffer:!0});h.outputColorSpace=pt,h.toneMapping=Hr,h.toneMappingExposure=1.16,h.setClearColor(3311823,1),h.setPixelRatio(Math.min(devicePixelRatio||1,1.5));let u=document.createElement("div"),d=()=>{u.hidden=!1,a.parentElement!==i&&i.append(a),a.className="switzerland-world-layer",h.toneMappingExposure=1.16,a.hidden=!1},f=()=>{u.hidden=!0,o&&a.parentElement!==o?o.append(a):r&&a.parentElement!==l&&l?.append(a),a.className=c,n&&h.setPixelRatio(1),a.hidden=!o&&!r,n&&(h.setClearColor(0,0),h.toneMappingExposure=1.22)};d();let m=new nr;m.background=new We(3311823),m.fog=new Dl(10471912,42e3,22e4);let y=yg(m,h);m.add(new hr(13560575,3755354,1.28));let p=new Li(16773071,3);p.position.copy(y.sunDirection).multiplyScalar(6e4),m.add(p);let g=new Li(6074111,.7);g.position.set(37e3,1e4,-28e3),m.add(g);let x=new wt(82,1,1,25e4);x.position.set(0,1500,0);let _=new Vs;_.firstHitOnly=!0;let M=new D(0,-1,0),b=new D,S=new Map,E=0,R=!1,L=new Rc(sw);L.errorTarget=4,L.maxDepth=17,L.fetchOptions={...L.fetchOptions,mode:"cors",cache:"force-cache"},L.registerPlugin(new qf({useRecommendedSettings:!1,generateNormals:!0,smoothSkirtNormals:!0})),ey(L);let v=new Yf({url:lw,projection:"EPSG:3857",levels:19,tileDimension:256,attribution:"\xA9 swisstopo"});L.registerPlugin(new kf({renderer:h,overlays:[v],resolution:256})),m.add(L.group),L.addEventListener("load-model",se=>{y.shadeModel(se.scene),E++,R=!1,S.clear()}),L.addEventListener("dispose-model",()=>S.clear()),L.addEventListener("load-error",()=>{R=!0});let w=matchMedia("(max-width: 700px), (pointer: coarse)").matches?"mobile":"desktop",O=null,P=null,U=(se,k,X)=>{let ie=new Rc(se);ie.errorTarget=k,ie.maxDepth=X,ie.fetchOptions={...ie.fetchOptions,mode:"cors",cache:"force-cache"};let le=new hc;return le.setDecoderPath("draco/"),le.setDecoderConfig({type:"wasm"}),le.preload(),ie.registerPlugin(new Gf({dracoLoader:le})),ey(ie),m.add(ie.group),ie};O=U(aw,w==="mobile"?16:8,w==="mobile"?12:16),w==="desktop"&&(P=U(ow,12,14));let F=Object.values(vi).map(se=>({...se,local:Wr(se.lat,se.lon,se.elevation+50)})),N=(se,k)=>{let X=F[0],ie=1/0;for(let le of F){let we=(le.local.x-se)**2+(le.local.z-k)**2;we<ie&&(X=le,ie=we)}return X.local.y},q=(se,k)=>{let X=Math.round(se/90),ie=Math.round(k/90),le=`${X}:${ie}`;if(S.has(le))return S.get(le);b.set(X*90,4e4,ie*90),_.set(b,M);let we=_.intersectObject(L.group,!0)[0],be=N(se,k),G=F.find(re=>{let I=se-re.local.x,pe=k-re.local.z,Y=re.heading*Ct;return Math.abs(I*Math.cos(Y)+pe*Math.sin(Y))<135&&Math.abs(-I*Math.sin(Y)+pe*Math.cos(Y))<re.length*.5+170}),xe=G?G.local.y:we?.point?.y??be;return S.size>12e3&&S.clear(),S.set(le,xe),xe},z=se=>{let k=se.clone().sub(x.position).applyQuaternion(x.quaternion.clone().invert()),X=x.aspect,ie=Math.tan(x.fov*Ct*.5),le=-k.z||1e-4,we=1/(2*ie*X);return{x:.5+k.x/(2*le*ie*X),y:.5-k.y/(2*le*ie),d:le,f:we}},Z=se=>{se&&(se.setCamera(x),se.setResolutionFromRenderer(x,h),se.update())},j=(se,k,X,ie,le,we=1)=>{let be=Math.min((devicePixelRatio||1)*we,w==="mobile"?1.1:1.65);h.getPixelRatio()!==be&&h.setPixelRatio(be),(a.width!==Math.floor(ie*be)||a.height!==Math.floor(le*be))&&h.setSize(ie,le,!1),x.aspect=ie/Math.max(1,le);let G=se.a,xe=k.chase||G.dead,re,I;if(!xe)re=G.q.clone().multiply(k.heading).multiply(Pt((X.pitch||0)*Ct,-(X.yaw||0)*Ct,(X.tilt||0)*Ct)),I=Ue(0,1.37,-5.84).add(Ue((X.x||0)*.01,(X.y||0)*.01,(X.z||0)*.01)).applyQuaternion(G.q).add(G.p),x.fov=X.fov||90;else{let Y=G.q.clone(),ee=Ue(1,0,0).applyQuaternion(Y).y,$=Ue(0,1,0).applyQuaternion(Y).y;Y.multiply(Pt(0,0,-Math.atan2(ee,$)*(1-X.roll)));let _e=(X.distance||36)*Math.max(1,.82/(ie/Math.max(1,le)));re=Y.multiply(Pt(-Math.atan2(X.height??7,_e)-k.orbitY,-k.orbitX,0)),I=Ue(X.offset||0,0,_e).applyQuaternion(re).add(G.p),I.y=Math.max(I.y,q(I.x,I.z)+2),re.multiply(Pt(.135/k.zoom,0,0)),x.fov=X.lens||68}if(x.fov=2*Math.atan(Math.tan(x.fov*Ct/2)/k.zoom)/Ct,x.position.copy(I),x.quaternion.copy(re),x.updateProjectionMatrix(),x.updateMatrixWorld(!0),L.setCamera(x),L.setResolutionFromRenderer(x,h),L.update(),Z(O),Z(P),se.time===0&&se.runway){b.set(G.p.x,4e4,G.p.z),_.set(b,M);let Y=_.intersectObject(L.group,!0)[0];Y&&Math.abs(Y.point.y-se.recovery.y+14)<32&&(G.p.y=Math.max(G.p.y,Y.point.y+14),se.runwayReady=!0)}return y.update(x,se.time||0,we),{project:z,cam:I,rot:re,external:xe,cockpit:(Y,ee)=>({x:Y,y:ee,d:18}),haze:nt((I.y-9e3)/5e4),front:_t(re),ground:q,renderer:"swisstopo",scene:m,camera:x,sharedRenderer:h}},he=(se,k)=>{x.aspect=se/Math.max(1,k),x.updateProjectionMatrix()};u.className="switzerland-credit",u.textContent="\xA9 swisstopo \xB7 SWITZERLAND",(document.getElementById("terrainAttribution")||i).append(u);let ae=()=>{u.textContent=R?"\xA9 swisstopo \xB7 terrain connection unavailable":E?"\xA9 swisstopo":"\xA9 swisstopo \xB7 streaming terrain"};return L.addEventListener("load-model",ae),L.addEventListener("load-error",ae),{render:j,ground:q,resize:he,scene:m,camera:x,renderer:h,activate:d,deactivate:f,get canvas(){return a},get gpu(){return!0},get terrainReady(){return E>0},get terrainFailed(){return R},dispose(){y.dispose(),L.dispose(),O?.dispose(),P?.dispose(),s||h.dispose(),u.remove(),o||r?f():a.remove()}}}function cw(i,e=.12){return Math.sign(i)*Math.pow(Math.max(0,(Math.abs(i)-e)/(1-e)),1.28)}var Gc=class{constructor(){this.before=[],this.held=!1,this.pressAt=0,this.lastTap=-1e3,this.block=!1}poll(e,t,n=!1){let r={events:[]};if(!e)return this.before=[],this.held=this.block=!1,this.dir="",r;let s=e.buttons.map(d=>d.pressed),a=d=>s[d]&&!this.before[d],o=(d,f)=>{a(d)&&r.events.push(f)},[l,c,h,u]=e.axes.map(d=>cw(d));if(n){this.held=!1,this.block=!1,o(0,"enter"),o(1,"back"),o(9,"continue"),o(12,"prev"),o(13,"next"),o(14,"minus"),o(15,"plus");let d=Math.abs(c)>.45?c>0?"next":"prev":Math.abs(l)>.45?l>0?"plus":"minus":"";d&&d!==this.dir&&r.events.push(d),this.dir=d}else{if(r.fire=!!s[0],r.throttle=(e.buttons[7]?.value||0)-(e.buttons[6]?.value||0),r.pitch=c,r.roll=l,r.yaw=+!!s[15]-+!!s[14],o(1,"missile"),o(2,"lock"),o(3,"cam"),o(4,"flare"),o(5,"eye"),o(8,"view"),o(9,"pause"),o(12,"bomb"),o(13,"gear"),o(10,"nextTarget"),a(11)&&(this.held=!0,this.pressAt=t,this.used=!1),this.held&&s[11]&&(r.zoom=-u,Math.abs(u)>.015&&(this.used=!0)),this.held&&!s[11]){if(!this.used&&t-this.pressAt<330){let d=t-this.lastTap<360;r.events.push(d?"reset":"center"),this.lastTap=d?-1e5:t}this.held=!1,this.block=!0}!h&&!u&&(this.block=!1),!this.held&&!this.block&&(r.lookX=h,r.lookY=u)}return this.before=s,r}};var Wc=class{start(){if(this.ctx){this.ctx.resume().catch(()=>{});return}let e=this.ctx=new AudioContext,t=this.out=e.createGain();t.gain.value=0,t.connect(e.destination);let n=this.buf=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=n.getChannelData(0);for(let s=0;s<r.length;s++)r[s]=Math.random()*2-1;this.nodes=[];for(let s=0;s<5;s++){let a=e.createGain(),o=e.createBiquadFilter(),l=s>1?e.createOscillator():e.createBufferSource();a.gain.value=0,o.type="lowpass",o.frequency.value=180,s<2?(l.buffer=n,l.loop=!0):l.type=s===2?"triangle":"sine",l.connect(o),o.connect(a),a.connect(t),l.start(),this.nodes.push({f:o,g:a,o:l})}}event(e,t){if(!this.ctx)return;let n=this.ctx,r=n.currentTime,s=n.createGain(),a={lock:[780,.09,.13],ready:[1210,.22,.11],warn:[945,.14,.23],hit:[110,.45,.8],gun:[350,.09,1.3],boom:[210,1.8,1.6],launch:[730,.87,.79],flare:[1800,.25,.44]}[e];if(!a)return;let[o,l,c]=a,h;if(["ready","lock","warn"].includes(e))h=n.createOscillator(),h.frequency.value=o,h.connect(s);else{h=n.createBufferSource(),h.buffer=this.buf;let u=n.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(o,r),u.frequency.exponentialRampToValueAtTime(70,r+l),h.connect(u),u.connect(s)}s.gain.setValueAtTime(1e-4,r),s.gain.linearRampToValueAtTime(c*(t?.35:1),r+.009),s.gain.exponentialRampToValueAtTime(1e-4,r+l),s.connect(this.out),h.start(r),h.stop(r+l+.02)}run(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime;if(this.out.gain.setTargetAtTime(n?.54:0,r,.045),!n)return;let s=e.a.rpm,a=e.a.speed/265;this.nodes.forEach(({f:o,g:l,o:c},h)=>{o.frequency.setTargetAtTime([100+s*(t?475:216),450+1650*a,230,2200,2400][h],r,.22),l.gain.setTargetAtTime([.49+s*.41,a*.096,.049+s*.038,.017,.01][h],r,.15),h>=2&&c.frequency.setTargetAtTime([0,0,45+49*s,361+446*s,378+450*s][h],r,.18)}),e.shots.some(o=>o.a!==e.a&&o.rocket&&!o.groundStrike&&!o.decoy)&&(!this.warn||r>this.warn)&&(this.event("warn"),this.warn=r+.46)}};function iy(i){let t=Object.fromEntries(["hudSpeed","hudAlt","hudPower","hudHeading","hudLoad","hudState","hudZoom","hudPerformance","sessionText"].map(s=>[s,i.getElementById(s)])),n={};function r(s,a,o=!1){!t[s]||n[s]===a||(n[s]=a,t[s].textContent=a,o&&(t[s].hidden=!a))}return({speed:s,alt:a,power:o,heading:l,load:c,session:h,perf:u,zoom:d,state:f})=>{r("hudSpeed",String(s)),r("hudAlt",String(a)),r("hudPower",String(o)),r("hudHeading",String(l).padStart(3,"0")+"\xB0"),r("hudLoad",c.toFixed(1)),r("sessionText",h),r("hudState",f),r("hudZoom",d>1.02?d.toFixed(1)+"\xD7":"",!0),r("hudPerformance",u,!0)}}var kt="#83ffab",jf="#ffd45c";var ny="#ff4b3b";function ry(i){let e=i.getContext("2d"),t=iy(i.ownerDocument);function n(l,c,h,u,d,f=1.5){e.beginPath(),e.moveTo(l,c),e.lineTo(h,u),e.strokeStyle=d,e.lineWidth=f,e.stroke()}function r(l,c,h,u,d=1.5){e.beginPath(),e.arc(l,c,h,0,2*vt),d?(e.lineWidth=d,e.strokeStyle=u,e.stroke()):(e.fillStyle=u,e.fill())}function s(l,c,h,u="#fff",d=16,f="center",m="Fly"){e.font=d+"px "+m,e.fillStyle=u,e.textAlign=f,e.textBaseline="middle",e.fillText(l,c,h)}function a(l,c,h,u){e.fillStyle="#021729b8",e.beginPath(),e.roundRect(l,c,h,u,4),e.fill()}function o(l,c,h){let u=e.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"#ffffe9"),u.addColorStop(.24,"#ffb32ead"),u.addColorStop(1,"#ff520000"),e.fillStyle=u,e.fillRect(l-h,c-h,h*2,h*2)}return(l,c,h,u,d,f,m)=>{let y=innerWidth,p=innerHeight,g=Math.min(1.7,devicePixelRatio||1);(i.width!==Math.round(y*g)||i.height!==Math.round(p*g))&&(i.width=Math.round(y*g),i.height=Math.round(p*g)),e.setTransform(g,0,0,g,0,0),e.clearRect(0,0,y,p);let x=l.a,_=l.b,M=y<650,b=y/2,S=M?14:16,{project:E,cockpit:R,external:L,haze:v,cam:w,rot:O}=u;function P(pe){return{x:pe.x*y,y:pe.y*p,d:pe.d}}let U=pe=>P(E(pe)),F=(pe,Y)=>P(R(pe,Y)),N=U(_.p),q=U(x.p.clone().addScaledVector(_t(x.q),Math.max(300,l.dist))),z=q.y,Z=q.x,j=pe=>pe.d>0&&pe.x>=0&&pe.x<y&&pe.y>=0&&pe.y<p,he=Math.round(x.speed*1.944),ae=Math.round((l.cfg.switzerland?Jm(x.p):x.p.y)*3.28084),se=_t(x.q),k=(Math.atan2(se.x,-se.z)/Ct+(l.cfg.switzerland?540:360))%360,X=Math.atan2(Ue(1,0,0).applyQuaternion(x.q).y,Ue(0,1,0).applyQuaternion(x.q).y);v>.01&&(e.fillStyle="rgba(232,244,249,"+v*.91+")",e.fillRect(0,0,y,p));let ie=U(w.clone().addScaledVector(Ue(.754,.592,-.283),1e4));ie.d>0&&Math.abs(ie.x-b)<y&&(e.save(),e.globalAlpha=.22,o(ie.x,ie.y,y*.45),e.restore());for(let pe of l.shots)if(pe.rocket||pe.tracer){let Y=U(pe.p),ee=U(pe.p.clone().addScaledVector(pe.v,pe.rocket?-.028:-.012));if(j(Y)&&ee.d>0){if(!L&&pe.a===x&&Y.d<28)continue;n(Y.x,Y.y,ee.x,ee.y,pe.rocket?"#fff9eeaa":"#fe6604aa",pe.rocket?3:2.6),n(Y.x,Y.y,ee.x,ee.y,"#fffed8",1.25),pe.rocket&&o(Y.x,Y.y,5)}}for(let pe of l.effects)if(pe.kind==="flare"){let Y=U(pe.p);j(Y)&&o(Y.x,Y.y,Je(3800/Y.d,2,14)*nt(pe.life*1.7))}if(u.usesPanelAtlas&&!L){let pe=function(ee,$,_e,ye){let C=F(ee,$),T=F(ee+_e,$),V=F(ee,$+_e*1.777);!j(C)||T.d<=0||V.d<=0||(e.save(),e.transform((T.x-C.x)/100,(T.y-C.y)/100,(V.x-C.x)/100,(V.y-C.y)/100,C.x,C.y),e.beginPath(),e.rect(-48,-48,96,96),e.clip(),e.shadowColor="#69ff93",e.shadowBlur=2,ye(),e.restore())},Y=function(){r(0,0,41,kt,1),r(0,0,21,kt,.6);for(let $=0;$<8;$++)e.rotate(vt/4),n(0,37,0,42,kt,1);let ee=38/Math.max(1500,l.dist);for(let $ of l.bogeys||[_])if(!$.dead){let _e=Zs(x,$.p),ye=38/Math.max(1500,x.p.distanceTo($.p));$===_?r(_e.x*ye,_e.z*ye,3,kt,0):r(_e.x*ye,_e.z*ye,2,"#ffd45c",0)}e.rotate(l.time*1.8),n(0,0,0,40,kt,1)};if(!x.type){let ee=F(.5,.419),$=F(.428,.419),_e=F(.5,.282),ye=F(.5,.574);if(j(ee)&&$.d>0&&_e.d>0&&ye.d>0){e.save(),e.transform(ee.x-$.x,ee.y-$.y,(ye.x-_e.x)*.5,(ye.y-_e.y)*.5,ee.x,ee.y);let C=e.createLinearGradient(0,-1,0,1);C.addColorStop(0,"#1cd68e0b"),C.addColorStop(.9,"#16e75a37"),e.fillStyle=C,e.beginPath(),e.ellipse(0,0,.98,1.01,0,0,2*vt),e.fill(),e.restore()}}if(pe(x.type?.328:.499,x.type?.81:.846,x.type?.099:.09,()=>{e.save(),e.rotate(-X);for(let ee=-5;ee<=5;ee++){let $=ee*13+se.y*65;n(-29,$,29,$,kt,ee===0?2:.65)}e.restore(),n(-16,0,-4,0,kt),n(4,0,16,0,kt),r(0,0,2,kt),s(he,-27,-34,kt,12),s(ae,24,-34,kt,12),s(Math.round(k)+"\xB0",0,36,kt,12)}),pe(x.type?.669:.681,x.type?.81:.881,x.type?.098:.048,Y),!x.type)for(let[ee,$,_e]of[[.301,.884,he*.012],[.368,.878,ae*48e-5],[.371,.765,x.g*.51],[.617,.878,x.rpm*4.8]])pe(ee,$,.049,()=>{let ye=_e-2.2;n(0,0,Math.sin(ye)*31,-Math.cos(ye)*31,"#f3ebc8",2)})}if(h.clean)return;e.save(),e.shadowColor="#00151eee",e.shadowBlur=3;let le=N.d<0,we=l.dist>999?(l.dist/1e3).toFixed(1)+" KM":Math.round(l.dist)+" M";if(!_.dead&&x.los&&h.mark&&!f){let pe=x.lock?x.ready>=1?kt:jf:"#fff";if(j(N)&&N.y>26&&N.y<p-24&&N.x>17&&N.x<y-17){let Y=N.x,ee=N.y,$=Je(8.5*y/l.dist,M?9:10,43);if(x.lock)e.save(),e.translate(Y,ee),e.rotate(vt/4),e.lineWidth=1.5,e.strokeStyle=pe,e.strokeRect(-$*.74,-$*.74,1.48*$,1.48*$),e.restore(),x.ready&&(e.strokeStyle=kt,e.lineWidth=2,e.beginPath(),e.arc(Y,ee,$+4,-vt/2,-vt/2+x.ready*vt*2),e.stroke());else for(let _e of[-1,1])n(Y+_e*$,ee-5,Y+_e*$,ee+5,pe),n(Y+_e*$,ee-5,Y+_e*($-4),ee-5,pe),n(Y+_e*$,ee+5,Y+_e*($-4),ee+5,pe);s(we,Y,ee-$-13,pe,13)}else{let Y=le?-1:1,ee=Math.atan2((N.y-p/2)*Y,(N.x-b)*Y),$=Math.min((p*.4-18)/Math.abs(Math.sin(ee)),(y*.46-18)/Math.abs(Math.cos(ee))),_e=b+Math.cos(ee)*$,ye=p*.5+Math.sin(ee)*$;e.save(),e.translate(_e,ye),e.rotate(ee),n(-8,-7,4,0,pe,3),n(4,0,-8,7,pe,3),e.restore(),s(we,Je(_e,35,y-35),ye+16,pe,14)}}if(j(q)&&!x.dead){e.save(),e.translate(Z,z);let pe=Je(Math.min(y,p)*.019,8,21);e.shadowColor="#143410",e.shadowBlur=1.6,r(0,0,pe,kt,1.3),r(0,0,1.6,kt,0);for(let Y=0;Y<4;Y++)e.rotate(vt*.5),n(pe-2,0,pe+6,0,kt,1);if(!L&&Math.abs(c.yaw)<.6){let Y=Math.min(p*.074,y*.054)*c.zoom;e.globalAlpha=.86,s(he,-Y,0,kt,12),s(ae,Y,0,kt,12),e.rotate(-X);for(let ee of[-1,1])n(16*ee,0,Y*.7*ee,0,kt,.9)}if(e.restore(),x.lock&&x.los&&l.dist<1200&&h.lead&&N.d>0){let Y=_.p.clone().addScaledVector(_.v.clone().sub(x.v),l.dist/990);Y.y+=4.905*(l.dist/990)**2;let ee=U(Y);j(ee)&&(n(N.x,N.y,ee.x,ee.y,"#92ffcf69",1),r(ee.x,ee.y,5,kt,1.4))}}if(l.cfg.missionId&&l.objective){let pe=l.phase==="recovery"?l.recovery:l.objective.p,Y=U(pe),ee=j(Y);if(e.save(),e.strokeStyle=l.phase==="recovery"?"#70eaff":"#ffb84b",e.fillStyle=e.strokeStyle,e.lineWidth=2,ee)e.beginPath(),e.moveTo(Y.x,Y.y-9),e.lineTo(Y.x+8,Y.y),e.lineTo(Y.x,Y.y+9),e.lineTo(Y.x-8,Y.y),e.closePath(),e.stroke(),n(Y.x-13,Y.y,Y.x-7,Y.y,e.strokeStyle,2),n(Y.x+7,Y.y,Y.x+13,Y.y,e.strokeStyle,2),s(l.phase==="recovery"?"RTB":"OBJ",Y.x,Y.y-20,e.strokeStyle,13);else{let V=Y.d<0?-1:1,ne=(Y.x-b)*V,ce=(Y.y-p/2)*V,K=Math.atan2(ce,ne),Ee=Math.min(y,p)*.34,de=b+Math.cos(K)*Ee,Ae=p/2+Math.sin(K)*Ee;e.translate(de,Ae),e.rotate(K),n(-8,-6,4,0,e.strokeStyle,3),n(4,0,-8,6,e.strokeStyle,3)}e.restore();let $=l.phase==="recovery",_e=x.p.distanceTo(pe),ye=$?l.runway?"RWY "+l.runway.runway:l.mission.recovery.toUpperCase():l.escort?"ESCORT":l.objective.defend?"DEFEND":"STRIKE",C=$?x.gear?"GEAR DOWN":"LOWER GEAR":l.missionRemaining+" HOSTILE"+(l.missionRemaining===1?"":"S"),T=M?108:m?99:74;if(s(ye+"  "+(_e/1e3).toFixed(1)+" KM   /   "+C,b,T,"#a8eeff",14),!$&&!l.objective.defend&&x.bombs){let V=x.groundWeaponRole==="stand-off",ne=V?12e3:Math.max(200,x.speed*Math.sqrt(2*Math.max(0,x.p.y-l.ground(pe.x,pe.z))/9.81)),K=_t(x.q).angleTo(pe.clone().sub(x.p))<1.2&&_e<ne*1.1&&(V||_e>ne*.6);s(K?"RELEASE   /   G":(V?"STAND-OFF":"GUIDED BOMB")+"   \xD7 "+x.bombs,b,T+17,K?kt:jf,13)}$&&s("APPROACH   "+(l.mission.recovery==="carrier"?"140\u2013180":"145\u2013215")+" KT",b,T+17,"#a8eeff",13)}x.flash>0&&j(q)&&(e.save(),e.globalAlpha=.47,o(Z-p*.049,z+p*.065,p*.095),e.restore());let be=l.mission?Math.floor(l.time):Math.max(0,360-Math.floor(l.time)),G=l.cfg.mode===yn?"FREE":l.cfg.mode===ni?"SWISS FREE":l.cfg.mode===Xr?l.wins+" \u2013 "+l.losses:Math.floor(be/60)+":"+String(be%60).padStart(2,"0"),xe=l.cfg.rules?"GUNS":x.msl?l.armed?x.ready>=1?"READY":x.ready?"ACQ":"SEARCH":"HOLD":"EMPTY";t({speed:he,alt:ae,power:Math.round(x.power*100),heading:Math.round(k)%360,load:x.g,session:G,perf:h.fps?d+" FPS \xB7 "+u.renderer:"",zoom:c.zoom,state:["G "+x.rounds,...l.cfg.rules?[]:["M "+x.msl,"F "+x.flares,xe],...x.bombs?["B "+x.bombs]:[]].join("   \xB7   ")});let re=l.shots.find(pe=>pe.rocket&&pe.a!==x&&!pe.groundStrike&&!pe.decoy),I=x.dead&&l.continuous?"RESPAWNING":re?"\u26A0  MISSILE   /   FLARE":x.p.y-l.ground(x.p.x,x.p.z)<96&&!(x.gear&&l.mission&&(l.time<6||l.phase==="recovery"&&x.p.distanceTo(l.recovery)<1600))?"PULL UP":x.speed<(x.performance?.stall||50)*1.15?"STALL":x.reload?"RELOADING   /   "+x.reload.toFixed(1)+" S":l.time<l.until?l.message:"";if(f&&(I="REPLAY    /    "+f),I){let pe=Math.max(l.mission?M?152:m?141:118:98,p*.177);a(b-110,pe-14,220,28),s(I,b,pe,re?ny:jf,16)}x.damage&&!x.dead&&s(x.engine?"ENGINE FIRE":x.wing?"WING DAMAGE":"TAIL DAMAGE",b,p*.76,ny,17),e.restore()}}var $f=typeof document>"u"?null:new URL("models/",document.baseURI),Zf,Xc=new Map,oa=new Map,hw=3,uw=i=>[...new Uint8Array(i)].map(e=>e.toString(16).padStart(2,"0")).join("");async function dw(){return Zf||(Zf=fetch(new URL("manifest.json",$f)).then(i=>{if(!i.ok)throw new Error(`Aircraft manifest request failed (${i.status})`);return i.json()})),Zf}async function la(i){if(!$f)throw new Error("Original model loading requires a browser page");if(oa.has(i)){let t=oa.get(i);return t.used=performance.now(),t.gltf}if(Xc.has(i))return Xc.get(i);let e=(async()=>{let n=(await dw()).assets.find(c=>c.fileName===i);if(!n)throw new Error(`No supplied GLB is registered for ${i}`);let r=await Promise.all(n.parts.map(async c=>{let h=await fetch(new URL(`chunks/${c}`,$f));if(!h.ok)throw new Error(`Model chunk ${c} failed (${h.status})`);return new Uint8Array(await h.arrayBuffer())})),s=r.reduce((c,h)=>c+h.byteLength,0);if(s!==n.bytes)throw new Error(`Model byte count mismatch for ${i}`);let a=new Uint8Array(s),o=0;for(let c of r)a.set(c,o),o+=c.byteLength;if(globalThis.crypto?.subtle&&uw(await globalThis.crypto.subtle.digest("SHA-256",a))!==n.sha256)throw new Error(`Model integrity check failed for ${i}`);let l=await new xn().parseAsync(a.buffer,"");for(oa.set(i,{gltf:l,used:performance.now()});oa.size>hw;){let[c,h]=[...oa.entries()].sort((u,d)=>u[1].used-d[1].used)[0];if(c===i)break;oa.delete(c)}return l})().finally(()=>Xc.delete(i));return Xc.set(i,e),e}var fw=/cockpit|hud|instrument|instrglass|seat|panel|interior/i;function pw(i){return i.includes("f-15_eagle")?new yt:i.includes("missile__bomb_collection")?i.includes("missile__bomb_collection")?new yt().setFromAxisAngle(new D(1,0,0),Math.PI/2):new yt:new yt().setFromAxisAngle(new D(0,1,0),Math.PI/2)}function ca(i,e,t=22,n=!1){let r=i.scene.clone(!0);r.updateMatrixWorld(!0);let s=new At().setFromObject(r),a=s.getSize(new D),o=s.getCenter(new D),l=t/Math.max(a.x,a.y,a.z);if(n){let h=!1,u=(d,f)=>{let m=f||fw.test(d.name||""),y=m&&!!d.isMesh;y&&(h=!0);for(let p of d.children)u(p,m)&&(y=!0);return d.visible=y,y};if(u(r,!1),!h)return null}r.scale.setScalar(l),r.position.set(-o.x*l,-o.y*l,-o.z*l);let c=new Et;return c.quaternion.copy(pw(e)),c.add(r),{group:c,source:r,size:a,scale:l}}var qc=class{constructor(e){this.canvas=e,this.renderer=null;try{this.renderer=new ln({canvas:e,alpha:!0,antialias:!0,powerPreference:"low-power"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Hr,this.renderer.toneMappingExposure=1.22}catch(r){this.unavailable=!0,e.classList.remove("ready"),console.warn("3D hangar preview is unavailable; retaining the original hero image.",r)}this.scene=new nr,this.camera=new wt(38,1,.05,3e3),this.camera.position.set(22,10,25),this.camera.lookAt(0,0,0),this.scene.add(new hr(12314111,1648701,2.1));let t=new Li(16773333,3.2);t.position.set(-8,18,15),this.scene.add(t);let n=new Li(5094143,1.8);n.position.set(18,4,-12),this.scene.add(n),this.model=null,this.modelName="",this.requestedName="",this.generation=0,this.visible=!1,this.onStatus=()=>{},this.render=this.render.bind(this),requestAnimationFrame(this.render)}async show(e){if(this.unavailable)return;if(this.modelName===e&&this.model){this.visible=!0,this.canvas.classList.add("ready");return}if(this.requestedName===e){this.visible=!0;return}this.requestedName=e;let t=++this.generation;this.onStatus("Loading original aircraft model\u2026"),this.canvas.classList.remove("ready");try{let n=await la(e);if(t!==this.generation)return;this.clear();let r=new Et;r.add(ca(n,e).group),this.scene.add(r),this.model=r,this.modelName=e,this.visible=!0,this.canvas.classList.add("ready"),this.onStatus("ORIGINAL MODEL LOADED")}catch(n){t===this.generation&&(this.requestedName="",this.onStatus(`MODEL LOAD ERROR \xB7 ${n.message}`))}}hide(){this.requestedName&&(this.generation++,this.requestedName=""),this.visible=!1,this.canvas.classList.remove("ready")}clear(){this.model&&this.scene.remove(this.model),this.model=null,this.modelName="",this.requestedName=""}render(){if(requestAnimationFrame(this.render),!this.renderer||!this.visible||!this.model||this.canvas.hidden||!this.canvas.isConnected)return;let e=Math.max(1,Math.round(this.canvas.clientWidth*Math.min(devicePixelRatio||1,1.5))),t=Math.max(1,Math.round(this.canvas.clientHeight*Math.min(devicePixelRatio||1,1.5)));(this.canvas.width!==e||this.canvas.height!==t)&&this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.model.rotation.y+=.0024,this.model.rotation.x=-.04,this.renderer.render(this.scene,this.camera)}};function sy(i,e=1){let{mode:t,airframeId:n,entry:r,rules:s,level:a,auto:o,open:l,expert:c}=i,h=t===cn?pi(i.missionId):null,u=t===ni||!!h?.switzerland,d={mode:t,round:e,airframeId:n,air:$t[n].visualType,switzerland:u,entry:h||u?0:t===1?(r+e-1)%4:r,rules:s,level:a,auto:o,open:l,expert:c,opponentModelId:n==="f-22"?"su-35":"f-22"};if(t===ni&&(d.fieldId=Object.hasOwn(vi,i.fieldId)?i.fieldId:"payerne"),!h)return d;let f=Ql(h.id,n);if(!f.valid)throw new Error("Incompatible mission loadout");let m=ec(h.id,i.missionDifficulty);return{...d,...m,missionId:h.id,rules:0,level:m.level-1,missionLevel:m.level,loadout:f.selected}}var ay=22;function mw(i,e,t){i.position.copy(t.p),i.quaternion.copy(t.q).multiply(e.quaternion),i.visible=!0}function gw(i,e){i.traverse(t=>{/landing.*off/i.test(t.name)?t.visible=!e:/landing.*on/i.test(t.name)&&(t.visible=e)})}var Yc=class{constructor(e){this.parent=e,this.renderer=null,this.scene=new nr,this.camera=new wt(70,1,.08,5e4),this.scene.add(new hr(12314111,3358794,2.3));let t=new Li(16773337,3.5);t.position.set(-8e3,12e3,-5e3),this.scene.add(t);let n=new Li(6146047,1.35);n.position.set(7e3,2e3,7e3),this.scene.add(n),this.airframes=new Map,this.stores=new Map,this.pending=new Set,this.instances=new Map,this.errors=new Map,this.pixelRatio=0,this.visible=!1,this.unavailable=!1}ensureRenderer(){if(this.unavailable)return!1;if(this.renderer)return!0;try{let e=document.createElement("canvas");return e.className="flight-model-layer",this.renderer=new ln({canvas:e,alpha:!0,antialias:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Hr,this.renderer.toneMappingExposure=1.13,this.parent.append(e),e.addEventListener("webglcontextlost",t=>{t.preventDefault(),this.unavailable=!0,this.renderer=null,this.airframes.clear(),this.stores.clear(),this.instances.clear(),e.hidden=!0},{once:!0}),!0}catch(e){return this.unavailable=!0,console.warn("Supplied 3D models are unavailable in this browser; using the built-in flight renderer.",e),!1}}ensureAirframe(e){let t=$t[e];!t||this.airframes.has(e)||this.pending.has(e)||this.errors.has(e)||(this.pending.add(e),la(t.asset).then(n=>{let r=ca(n,t.asset,ay),s=ca(n,t.asset,ay,!0);this.airframes.set(e,{template:r.group,cockpit:s?.group||null})}).catch(n=>{this.errors.set(e,n),console.error(`Could not load supplied aircraft model ${e}`,n)}).finally(()=>this.pending.delete(e)))}hasAirframe(e){return this.airframes.has(e)}hasCockpit(e){return!!this.airframes.get(e)?.cockpit}hasStore(e){return this.stores.has(e)}ensureStore(e){let t=md.find(r=>r.id===e);if(!t||this.stores.has(e)||this.pending.has(`store:${e}`)||this.errors.has(`store:${e}`))return;let n=`store:${e}`;this.pending.add(n),la(t.model).then(r=>{r.scene.updateMatrixWorld(!0);let s=r.scene.getObjectByName(gt.sanitizeNodeName(t.node));if(!s)throw new Error(`Supplied weapon node ${t.node} is missing`);let a=s.clone(!0);s.matrixWorld.decompose(a.position,a.quaternion,a.scale);let o=new Et;o.add(a),o.updateMatrixWorld(!0);let l=new At().setFromObject(o),c=l.getSize(new D),h=c.x>=c.y&&c.x>=c.z?new D(1,0,0):c.y>=c.z?new D(0,1,0):new D(0,0,1),u=new Et;u.quaternion.setFromUnitVectors(h,new D(0,0,-1)),u.add(o),u.updateMatrixWorld(!0);let d=new At().setFromObject(u),f=d.getCenter(new D),m=d.getSize(new D),y=3.35/Math.max(m.x,m.y,m.z);u.scale.setScalar(y),u.position.copy(f).multiplyScalar(-y);let p=new Et;p.add(u),this.stores.set(e,p)}).catch(r=>{this.errors.set(n,r),console.error(`Could not load supplied weapon model ${e}`,r)}).finally(()=>this.pending.delete(n))}instance(e,t){let n=this.instances.get(e);if(n?.template===t)return n.object;n&&this.scene.remove(n.object);let r=t.clone(!0);return r.visible=!1,this.scene.add(r),this.instances.set(e,{template:t,object:r}),r}setActor(e,t,n,r=!1){let s=this.airframes.get(t.modelId),a=r?s?.cockpit:s?.template;if(!a)return!1;let o=this.instance(e,a);return mw(o,a,t),r||gw(o,!!t.gear),o.visible=n,!0}renderStores(e,t,n,r){let s=e.cfg.loadout||[];for(let l of s)l.store?.id&&this.ensureStore(l.store.id);let a=[[-2.8,-.16,.35],[2.8,-.16,.35],[-3.45,-.16,1.45],[3.45,-.16,1.45],[-2.35,-.16,2.45],[2.35,-.16,2.45],[-4.1,-.16,.68],[4.1,-.16,.68]],o=e.a;if(n&&!o.dead){let l=0;for(let c of s){if(!c.store?.id)continue;let h=o.stores?.[c.store.id]??c.count;for(let u=0;u<h&&l<a.length;u++,l++){let d=this.stores.get(c.store.id);if(!d)continue;let f=`pylon:${l}`,m=this.instance(f,d),[y,p,g]=a[l],x=new D(y,p,g).applyQuaternion(o.q);m.position.copy(o.p).add(x),m.quaternion.copy(o.q).multiply(d.quaternion),m.visible=!0,r.add(f)}}}for(let l=0;l<e.shots.length;l++){let c=e.shots[l];if(!c.storeId||!(c.rocket||c.bomb||c.groundStrike))continue;this.ensureStore(c.storeId);let h=this.stores.get(c.storeId);if(!h)continue;let u=`shot:${l}`,d=this.instance(u,h);d.position.copy(c.p);let f=c.v.clone().normalize();d.quaternion.setFromUnitVectors(new D(0,0,-1),f).multiply(h.quaternion),d.visible=!0,r.add(u)}}removeUnused(e){for(let[t,n]of this.instances)e.has(t)||(n.object.visible=!1,this.scene.remove(n.object),this.instances.delete(t))}render(e,t,n,r,s){if(!e?.a?.modelId||!n){this.renderer&&(this.renderer.domElement.hidden=!0),this.visible=!1;return}let a=!!n.sharedRenderer;if(!a&&!this.ensureRenderer())return;a?(this.renderer&&(this.renderer.domElement.hidden=!0),this.scene.parent!==n.scene&&n.scene.add(this.scene),this.sharedScene=n.scene):(this.sharedScene&&this.scene.parent===this.sharedScene&&this.sharedScene.remove(this.scene),this.sharedScene=null);let o=a?n.sharedRenderer:this.renderer,l=a?n.camera:this.camera,c=[e.a,...e.bogeys||[e.b]];e.escort&&c.push(e.escort);for(let p of c)this.ensureAirframe(p.modelId);for(let p of this.airframes.keys()){if(this.airframes.size<=4)break;c.some(g=>g.modelId===p)||this.airframes.delete(p)}let h=Math.min(devicePixelRatio||1,1.5),u=o.domElement;u.hidden=!1,!a&&(u.width!==Math.round(r*h)||u.height!==Math.round(s*h))&&(o.setPixelRatio(h),o.setSize(r,s,!1),this.pixelRatio=h),l.aspect=r/Math.max(1,s);let d=n.project(n.cam.clone().add(_t(n.rot)));Number.isFinite(d.f)&&d.f>0&&(l.fov=2*Math.atan(1/(2*d.f*l.aspect))*180/Math.PI),l.position.copy(n.cam),l.quaternion.copy(n.rot),l.updateProjectionMatrix();let f=new Set,m=(p,g)=>js(p,g,(x,_)=>n.ground?n.ground(x,_):0),y=t.chase||e.a.dead;for(let p=0;p<c.length;p++){let g=c[p],x=`airframe:${p}`;if(!this.airframes.has(g.modelId))continue;if(g===e.a?y:!g.dead){f.add(x);let b=m(n.cam,g.p);this.setActor(x,g,b)}}if(this.renderStores(e,c,y,f),!y&&!e.a.dead&&this.hasCockpit(e.a.modelId)&&(f.add("cockpit:player"),this.setActor("cockpit:player",e.a,!0,!0)),e.mission?.recovery==="carrier"){let p="uss_enterprise_cvn-65_aircraft_carrier.glb",g="carrier";if(!this.carrierTemplate&&!this.errors.has("carrier"))this.carrierPending||(this.carrierPending=!0,la(p).then(x=>{this.carrierTemplate=ca(x,p,365).group}).catch(x=>{this.errors.set("carrier",x),console.error("Could not load supplied carrier model",x)}).finally(()=>{this.carrierPending=!1}));else if(this.carrierTemplate){let x=this.instance(g,this.carrierTemplate);x.position.copy(e.recovery),x.position.y+=13,x.quaternion.copy(this.carrierTemplate.quaternion);let _=n.cam.distanceTo(e.recovery)<18e3&&m(n.cam,e.recovery);x.visible=_,f.add(g)}}this.removeUnused(f),o.render(a?n.scene:this.scene,l),this.visible=!0}};var Te=i=>document.getElementById(i),yw=ry(Te("hud")),xw=new Gc,Kc=new Wc,_w={air:1,fieldId:"payerne",airframeId:"fa-18f",missionId:"deck-shield",missionDifficulty:1,mode:Xr,entry:0,rules:0,level:1,auto:!1,open:!1,expert:!1,sound:!0,chase:!1,clean:!1,touch:"Auto",look:1,follow:10,mark:!0,lead:!0,invert:!1,returnOrbit:!0,fps:!1,motion:.65,quality:0,canopyRain:!1,profiles:{}},Io={x:0,y:0,z:0,pitch:0,yaw:0,tilt:0,fov:90,distance:36,height:7,offset:0,lens:68,roll:1},hy={};try{hy=JSON.parse(localStorage.topGunfight||"{}")}catch{}var ge={..._w,...ig(hy)},Lo=()=>{let i=oe?.cfg.entry===2,e=ge.airframeId+"_"+(innerWidth<innerHeight?"v":"h")+(i?"_high":""),t=ge.air+e.slice(ge.airframeId.length);return ge.profiles[e]??(ge.profiles[e]={...Io,...i?{height:42,distance:82,roll:.1,lens:76}:{},...ge.profiles[t]})};function np(){try{localStorage.topGunfight=JSON.stringify(ge)}catch{}}var Ye="menu",Mn="",oe,ve,Er,wr,jc,Jc,rp=!1,Kf=!1,Po=60,Jf=1,Zc=0,Ui=[],ha=0,fa=1,Qf=[0,0],ep=0,tp=0,ih="";var ts=!1,da=!1,pa={},Do={},is={},es=null,Qc=!1,ui=null,bn=()=>performance.now();function uy(){document.fullscreenElement||document.documentElement.requestFullscreen?.().catch(()=>{})}var nh=Object.keys($t),Sr={air:nh.map(i=>$t[i].name),mode:["Quick duel","Three rounds","Free flight","Continuous","Missions","Swiss Free Flight"],rules:["Guns + missiles","Guns only"],entry:["Coastal merge","Hotel pass","Above clouds","Pursuit"]},ip=new qc(Te("modelPreview")),ua=new Yc(Te("world"));function vw(){return Qm(pi(ge.missionId))}function Uo(){nh.includes(ge.airframeId)||(ge.airframeId="fa-18f"),Object.hasOwn(vi,ge.fieldId)||(ge.fieldId="payerne"),ge.missionId=pi(ge.missionId).id,ge.mode===cn&&!pi(ge.missionId).aircraft.includes(ge.airframeId)&&(ge.airframeId=pi(ge.missionId).aircraft[0]),ge.air=$t[ge.airframeId].visualType}function bw(){ge.mode===cn&&Ye==="menu"?(Uo(),ip.show($t[ge.airframeId].asset)):ip.hide()}function Si(){Uo(),Te("air").querySelector("span").textContent=$t[ge.airframeId]?.name||Sr.air[ge.air],Te("mode").querySelector("span").textContent=Sr.mode[ge.mode]||Sr.mode[3];let i=ge.mode===cn;Te("rules").querySelector("small").textContent=i?"THREAT LEVEL":"LOADOUT",Te("rules").querySelector("span").textContent=i?dy[ge.missionDifficulty-1]:Sr.rules[ge.rules],Te("entry").querySelector("small").textContent="START",ge.mode===cn?(Te("entry").querySelector("small").textContent="SORTIE",Te("entry").querySelector("span").textContent=pi(ge.missionId).title):ge.mode===ni?(Te("entry").querySelector("small").textContent="START ABOVE",Te("entry").querySelector("span").textContent=vi[ge.fieldId].name):(Te("entry").querySelector("small").textContent="START",Te("entry").querySelector("span").textContent=Sr.entry[ge.entry]),Te("sound").textContent="Sound "+(ge.sound?"on":"off"),Te("load").textContent=ts?"Loading\u2026":rp?"READY":"Preparing flight\u2026",Kf=ge.touch==="On"||ge.touch==="Auto"&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0),Te("touch").hidden=!Kf||Ye!=="fly"||ge.clean,Te("bar").hidden=(Ye!=="fly"||ge.clean)&&Ye!=="replay",Te("bar").classList.toggle("replaying",Ye==="replay"),Te("flare").hidden=Te("missile").hidden=!!(oe?.cfg.rules??ge.rules),Te("bomb").hidden=Ye!=="fly"||!oe?.cfg.missionId||!oe.a.bombs,Te("gear").hidden=Ye!=="fly"||!oe?.cfg.missionId,Te("gear").classList.toggle("on",!!oe?.a.gear),Te("nextTarget").hidden=Ye!=="fly"||!oe?.cfg.missionId||(oe?.missionTotal||0)<2,Te("menu").inert=Ye!=="menu",Te("menu").hidden=Ye!=="menu"&&!(Ye==="modal"&&ih==="menu"),Te("modal").hidden=!["modal","end"].includes(Ye),Te("world").hidden=Te("hud").hidden=!Te("menu").hidden;let e=Te("flightChrome"),t=ge.clean||!["fly","replay"].includes(Ye);e.hidden=!oe||!Te("menu").hidden||Ye==="end",e.classList.toggle("quiet",t),document.body.classList.toggle("flight-touch",!Te("touch").hidden);let n=!!oe?.cfg?.switzerland&&Ye!=="menu"&&Ye!=="end";Er?.canvas&&(Er.canvas.hidden=n),wr&&(n?wr.activate():wr.deactivate()),ua.renderer?.domElement&&(ua.renderer.domElement.hidden=n||!oe),ve&&(Te("cam").textContent=ve.chase?"PILOT":"CHASE"),bw(),np()}var dy=["Rookie","Veteran","Ace"],ma=null;function Mw(i){let e=ge.mode===cn,t=ge.mode===ni,n=i==="air"?"airframeId":i==="entry"?e?"missionId":t?"fieldId":"entry":i==="rules"&&e?"missionDifficulty":i,r;n==="airframeId"?r=(e?pi(ge.missionId).aircraft:nh).map(s=>[s,$t[s].name]):n==="missionId"?r=Ys.map(s=>[s.id,s.title,s.switzerland?"Switzerland":"Island and carrier"]):n==="fieldId"?r=Object.entries(vi).map(([s,a])=>[s,a.name+" \xB7 "+a.id]).sort((s,a)=>s[1].localeCompare(a[1])):n==="missionDifficulty"?r=dy.map((s,a)=>[a+1,s]):r=Sr[n].map((s,a)=>[a,s]),ma={key:i,field:n,rows:r},$i("choose"),ui=Te("card").querySelector('[aria-pressed="true"]'),ui?.focus({preventScroll:!0}),ui?.scrollIntoView({block:"nearest"})}for(let i of Object.keys(Sr))Te(i).setAttribute("aria-haspopup","dialog"),Te(i).onclick=()=>Mw(i);Te("sound").onclick=()=>{ge.sound=!ge.sound,Si()};function ga(){pa={},Do={},is={},es=null,Qc=!1;for(let i of["left","right"])Te(i).querySelector("i").style.transform="";Te("gun").classList.remove("down")}function Tr(i=!0){if(ge.mode===cn&&!da){Ye==="end"&&sh(),$i("mission");return}if(uy(),ge.sound)try{Kc.start()}catch{}if(!rp){ts=!0,Si();return}let e=ge.mode===cn?pi(ge.missionId):null,t=ge.mode===ni||!!e?.switzerland;if(t&&!wr){ts=!0,Si(),jc||(jc=Promise.resolve().then(()=>ty(Te("world"),ip,Er)).then(r=>{wr=r,jc=null,ts=!1,Tr(i)}).catch(r=>{jc=null,ts=!1,da=!1,Te("load").textContent=r?.message==="WebGL 2 is unavailable"?"Swiss flight needs WebGL 2":"Swiss terrain unavailable",console.error("Could not initialize Swiss terrain",r)}));return}ts=!1,i&&(Qf=[0,0],fa=1),Ui=[],tp=-1,Zc=0,ve=new Ja,ve.chase=ge.chase;let n=sy(ge,fa);oe=new ic(n,(t?wr:Er).ground),da=!1,oe.runway&&(oe.waitUntil=bn()+1e4),oe.cfg.entry===2&&(ve.chase=!0),oe.cfg.entry===1&&!ge.auto&&!ve.chase&&(ve.yaw=.41,ve.pitch=.48,ve.heading=Pt(ve.pitch,-ve.yaw,0),ve.override=.35,ve.zy=ve.yaw,ve.zp=ve.pitch,ve.entryLook=!0),Ye="fly",Mn="",ui=null,ga(),Si(),Jc=bn(),document.activeElement?.blur(),Wn()}Te("fly").onclick=()=>Tr();function rh(i){if(Ye==="replay"){i==="pause"?(oe=Oo,ve=Fo,Wn(),th(!1)):i==="cam"&&(ve.swap(),Te("cam").textContent=ve.chase?"PILOT":"CHASE");return}if(Ye==="fly"){if(i==="pause"){$i("pause");return}if(i==="view"){$i("view");return}(i==="lock"||i==="center"||i==="reset"||i==="eye")&&(ve.entryLook=!1),i==="lock"&&(oe.toggle(),ve.track=!0,ve.override=0,oe.a.lock||ve.center()),i==="missile"&&oe.launch(oe.a),i==="bomb"&&oe.mission&&oe.dropBomb(oe.a),i==="gear"&&oe.mission&&oe.toggleGear(oe.a),i==="nextTarget"&&oe.mission&&(oe.nextTarget(),ve.track=!0,ve.override=0,ve.entryLook=!1),i==="flare"&&oe.flare(oe.a),i==="eye"&&(oe.a.lock?ve.track?ve.center():(ve.track=!0,ve.override=0):(oe.toggle(),ve.track=!0)),(i==="center"||i==="reset")&&ve.center(i==="reset"),i==="cam"&&(ve.swap(),ge.chase=ve.chase,Si()),i==="clean"&&(ge.clean=!ge.clean,Si())}}for(let i of["lock","cam","eye","pause","missile","flare","bomb","gear","nextTarget"])Te(i).onclick=()=>rh(i);Te("fs").onclick=()=>{document.fullscreenElement?document.exitFullscreen():uy()};Te("manual").onclick=()=>$i("help");Te("prefs").onclick=()=>$i("prefs");function $c(i,e,t=!1){return'<button data-do="'+e+'" class="'+(t?"hot":"")+'">'+i+"</button>"}function Sw(i,e,t){let n=ge[e];return"<label>"+i+(t?'<select data-key="'+e+'">'+t.map((r,s)=>"<option "+(s===n||r===n?"selected":"")+">"+r+"</option>").join("")+"</select>":'<input type="checkbox" data-key="'+e+'" '+(n?"checked":"")+">")+"</label>"}function Tw(i,e,t,n,r=1){let s=e in Io?Lo()[e]:ge[e];return"<label>"+i+" <output>"+s+'</output><input type="range" min="'+t+'" max="'+n+'" step="'+r+'" value="'+s+'" data-key="'+e+'"></label>'}function eh(){if(Ye==="end"){sh();return}Ye=ih||"menu",Mn="",ui=null,ga(),Si(),Jc=bn(),document.activeElement?.blur()}function sh(){Ye="menu",Mn="",da=!1,ui=null,oe=null,ve=null,Ui=[],Fo=Oo=null,ge.clean=!1,ga(),Si()}function th(i=!0){i&&ge.mode===1&&oe.outcome!=="Draw"&&Qf[oe.outcome==="Victory"?0:1]++,Ye="end",Mn="end",ga(),Te("modal").classList.remove("view");let e=ge.mode===1;Te("card").innerHTML="<h1>"+oe.outcome+"</h1><p>"+(oe.cause||"Time limit")+" \xB7 "+Math.floor(oe.time)+" seconds \xB7 "+oe.hits+" hits"+(e?"<br>Round "+fa+" of 3 &nbsp; "+Qf.join(" \u2013 "):"")+"</p>"+$c(e&&fa<3?"Next round":"Fly again","again",1)+(Ui.length?$c("Replay last "+Math.min(20,Math.ceil(oe.time))+" seconds","replay"):"")+$c("Flight setup","home"),Si(),ui=null}function $i(i){Ye!=="modal"&&(ih=Ye),Ye="modal",Mn=i,ga(),ui=null;let e=Sw,t=Tw,n=$c,r="";if(i==="choose"){let{key:s,rows:a,field:o}=ma;r="<h1>Choose "+Te(s).querySelector("small").textContent.toLowerCase()+"</h1>",a.forEach(([l,c,h],u)=>{h&&a[u-1]?.[2]!==h&&(r+="<h2>"+h+"</h2>"),r+='<button data-choice="'+u+'" aria-pressed="'+(ge[o]===l)+'">'+c+"</button>"}),r+=n("Cancel","back")}if(i==="pause"&&(r="<h1>Paused</h1><p>"+$t[oe.a.modelId].name+" \xB7 "+Sr.mode[ge.mode]+"</p>"+n("Resume","resume",1)+n("Adjust view","view")+n("Controls","help")+n("Settings","prefs")+n("Restart flight","restart")+(oe.continuous?n("End flight","endflight"):"")+n("Flight setup","home")),i==="help"&&(r="<h1>Flight controls</h1><table><tr><th>Action</th><th>Controller</th><th>Keyboard</th></tr>"+[["Pitch / roll","Left stick","W S / A D"],["Throttle + / \u2013","RT / LT","R / F"],["Rudder","D-pad L / R","Q / E"],["Cannon","A","Space"],["Air-to-air missile","B","M"],["Ground store","D-pad up","G"],["Landing gear","D-pad down","L"],["Next bogey","L3","N"],["Flares","LB","X"],["Lock target","X","T"],["Follow / hold view","RB","H"],["Camera","Y","C"],["Look","Right stick","Drag"],["Zoom","Hold R3 + \u2191 \u2193","Wheel"],["Recenter","Tap R3","V"],["Reset zoom","Double R3","Z"],["View setup","View","Tab"],["Pause","Menu","P / Esc"]].map(s=>"<tr>"+s.map(a=>"<td>"+a+"</td>").join("")+"</tr>").join("")+"</table><p>Continuous keeps you flying after a loss and brings in new opponents. The score shows kills and losses. Pause and choose End flight to see your replay. Quick duel ends after one encounter.</p><p>Pull back to climb. Bank and pull to turn. A visual lock follows the opponent with your head. Point the jet at the target until READY appears to fire a missile.</p><p>Touch: drag the left stick to fly and the right to look. Hold the right center, then slide up or down to zoom. Tap twice to reset. Slide THR for power.</p>"+n("Done","back",1)),i==="prefs"&&(r="<h1>Settings</h1>"+e("Sound","sound")+e("Touch controls","touch",["Auto","On","Off"])+e("Opponent","level",["Rookie","Veteran","Ace"])+e("Start locked","auto")+e("Missiles before merge","open")+e("Expert flight","expert")+e("Invert pitch","invert")+e("Target marker","mark")+e("Cannon lead cue","lead")+e("Show FPS","fps")+e("Rendering","quality",["Adaptive","Performance","High detail"])+e("Canopy rain (visual)","canopyRain")+t("Look sensitivity","look",.4,2.4,.1)+t("Tracking speed","follow",4,18)+t("Head motion","motion",0,1,.05)+n("Done","back",1)),i==="mission"){let s=pi(ge.missionId),a=vw(),o=Ql(s.id,ge.airframeId),l=ec(s.id,ge.missionDifficulty),c=Ys.filter(d=>!d.switzerland),h=Ys.filter(d=>d.switzerland),u=s.switzerland?s.airfield.name+" \xB7 RWY "+s.runway:null;r="<h1>"+s.title+"</h1><p>"+s.brief+'</p><label>Mission <select data-mission="mission"><optgroup label="Top Gunfight sorties">'+c.map(d=>'<option value="'+d.id+'" '+(d.id===s.id?"selected":"")+">"+d.title+"</option>").join("")+'</optgroup><optgroup label="Switzerland operations">'+h.map(d=>'<option value="'+d.id+'" '+(d.id===s.id?"selected":"")+">"+d.title+"</option>").join("")+'</optgroup></select></label><label>Aircraft <select data-mission="aircraft">'+a.map(d=>'<option value="'+nh.find(f=>$t[f]===d)+'" '+(d===$t[ge.airframeId]?"selected":"")+">"+d.name+"</option>").join("")+'</select></label><label>Threat level <select data-mission="difficulty">'+["Rookie","Veteran","Ace"].map((d,f)=>"<option "+(ge.missionDifficulty===f+1?"selected":"")+">"+d+"</option>").join("")+"</select></label><p><strong>"+l.bogeys+" bogeys</strong> \xB7 launch: "+(u||s.launch)+" \xB7 recovery: "+(u||s.recovery)+"</p><p><strong>Automatic loadout</strong><br>"+o.selected.map(d=>(d.store?.name||d.role)+" \xD7 "+(d.count||d.rounds||1)).join("<br>")+"</p>"+n("Launch sortie","launchMission",1)+n("Back to hangar","back")}i==="view"&&(r="<h1>"+(ve.chase?"Chase view":"Pilot view")+"</h1>"+n(ve.chase?"Switch to cockpit":"Switch to chase","swap")+(ve.chase?t("Distance","distance",18,90)+t("Height","height",0,50)+t("Offset","offset",-9,9)+t("Field of view","lens",40,100)+t("Roll follow","roll",0,1,.05)+e("Return orbit","returnOrbit"):t("Field of view","fov",55,115)+t("Seat height","y",-10,11)+t("Fore / aft","z",-13,13)+t("Lean","x",-11,11)+t("Pitch","pitch",-24,24)+t("Yaw","yaw",-45,45)+t("Head tilt","tilt",-25,25))+n("Save preset","save")+n("Recall preset","recall")+n("Reset view","reset")+n("Resume","resume",1)),Te("card").innerHTML=r,Te("card").scrollTop=0,Si(),Te("modal").classList.toggle("view",i==="view"),oe&&i==="view"&&Wn()}Te("card").oninput=i=>{let e=i.target,t=e.dataset.key;if(e.dataset.mission){let r=e.dataset.mission;r==="mission"?(ge.missionId=e.value,Uo()):r==="aircraft"?(ge.airframeId=e.value,Uo()):r==="difficulty"&&(ge.missionDifficulty=e.selectedIndex+1),$i("mission"),ui=Te("card").querySelector("[data-mission="+r+"]"),ui?.focus();return}if(!t)return;let n=e.type==="checkbox"?e.checked:e.type==="select-one"?t==="touch"?e.value:e.selectedIndex:+e.value;if(t in Io?Lo()[t]=n:ge[t]=n,e.type==="range"&&(e.previousElementSibling.textContent=n),t==="sound"&&ge.sound)try{Kc.start()}catch{}oe&&(oe.mission||(oe.cfg.level=ge.level),oe.cfg.expert=ge.expert,Wn()),np()};function No(){if(Mn==="choose"){let i=ma.key;ma=null,eh(),ui=Te(i),ui.focus();return}Ye==="end"?sh():ih==="fly"&&Mn!=="pause"?$i("pause"):eh()}Te("card").onclick=i=>{if(Mn==="choose"&&i.target.hasAttribute("data-choice")){ge[ma.field]=ma.rows[Number(i.target.dataset.choice)][0],Uo(),No();return}let e=i.target.dataset.do;if(e)if(e==="back")No();else if(e==="launchMission")da=!0,Ye="menu",Tr();else if(e==="resume")eh();else if(e==="home")sh();else if(e==="restart")da=ge.mode===cn,Tr();else if(e==="endflight")oe.outcome="Flight complete",oe.cause=ge.mode===yn?"Free flight":ge.mode===ni?"Switzerland free flight":oe.wins+" kills \xB7 "+oe.losses+" losses",Oo=oe,Fo=ve,th(!1);else if(e==="again")ge.mode===1&&fa<3?(fa++,Tr(!1)):Tr();else if(e==="swap")ve.swap(),ge.chase=ve.chase,$i("view");else if(["reset","save","recall"].includes(e)){let t="saved"+ge.airframeId+ve.chase+(innerWidth<innerHeight?"v":"h");e==="save"?(ge[t]={...Lo()},i.target.textContent="Preset saved",np()):(Object.assign(Lo(),e==="reset"?Io:ge[t]||ge["saved"+ge.air+ve.chase+(innerWidth<innerHeight?"v":"h")]||Io),ve.center(!0),$i("view"))}else e==="replay"?(Ye="replay",ep=0,ha=0,Si(),Te("bar").hidden=!1,Te("bar").classList.add("replaying")):$i(e)};function fy(i){let e=Array.from(document.querySelectorAll((Ye==="menu"?"#hangar":"#card")+" :is(button,input,select)")).filter(n=>!n.disabled);if(i==="back"){Ye!=="menu"&&No();return}if(i==="continue"){if(Mn==="choose"){No();return}Ye==="menu"?Tr():Ye==="modal"&&eh();return}let t=e.indexOf(ui);if(t===-1&&(t=Ye==="menu"?e.indexOf(Te("fly")):0),i==="enter"){e[t]?.click();return}if(["plus","minus"].includes(i)&&["range","select-one"].includes(e[t]?.type)){let n=e[t];n.type==="range"?i==="plus"?n.stepUp():n.stepDown():n.selectedIndex=Je(n.selectedIndex+(i==="plus"?1:-1),0,n.length-1),n.dispatchEvent(new Event("input",{bubbles:!0}));return}["prev","next","minus","plus"].includes(i)&&(ui=e[(t+(["next","plus"].includes(i)?1:-1)+e.length)%e.length],ui.focus())}var oy={KeyC:"cam",KeyT:"lock",KeyH:"eye",KeyM:"missile",KeyG:"bomb",KeyL:"gear",KeyN:"nextTarget",KeyX:"flare",KeyV:"center",KeyZ:"reset",KeyP:"pause",Escape:"pause",Tab:"view",KeyU:"clean"};addEventListener("keydown",i=>{if(Ye==="menu"||Ye==="modal"||Ye==="end"){if(Mn==="choose"&&["ArrowUp","ArrowDown"].includes(i.code)){i.preventDefault(),ui=document.activeElement,fy(i.code==="ArrowUp"?"prev":"next");return}i.code==="Escape"&&Ye!=="menu"&&No();return}i.preventDefault(),pa[i.code]=!0,!i.repeat&&oy[i.code]&&rh(oy[i.code])});addEventListener("keyup",i=>pa[i.code]=!1);function ah(i,e,t,n){let r=null;i.onpointerdown=s=>{r===null&&(r=s.pointerId,i.setPointerCapture(r),e(s))},i.onpointermove=s=>{s.pointerId===r&&t(s)},i.onlostpointercapture=i.onpointercancel=i.onpointerup=s=>{r===s.pointerId&&(r=null,n(s))}}for(let i of["left","right"]){let a=function(o){let l=2*(o.clientX-r.left)/r.width-1,c=2*(o.clientY-r.top)/r.height-1,h=Math.max(1,Math.hypot(l,c));l/=h,c/=h,!n&&(Math.abs(l)+Math.abs(c)>.14||bn()-t>250)&&(n=bn()-t>250?"zoom":"look"),i==="left"?Do={x:l,y:c}:is=n==="zoom"?{z:-c}:n?{x:l,y:c}:{},e.querySelector("i").style.transform="translate("+l*87+"%,"+c*87+"%)"},e=Te(i),t,n,r,s=-1e4;ah(e,o=>{r=e.getBoundingClientRect(),t=bn(),n=null,a(o)},a,()=>{e.querySelector("i").style.transform="",i==="left"?Do={}:(!n&&bn()-t<250&&(rh(bn()-s<380?"reset":"center"),s=bn()),is={},e.querySelector("span").textContent="LOOK")}),i==="right"&&setInterval(()=>{is.z!=null&&(e.querySelector("span").textContent="ZOOM")},100)}ah(Te("gun"),()=>{Qc=!0,Te("gun").classList.add("down")},()=>{},()=>{Qc=!1,Te("gun").classList.remove("down")});function ly(i){let e=Te("power").getBoundingClientRect();oe.a.power=nt(1-(i.clientY-e.top)/e.height)*1.15}ah(Te("power"),ly,ly,()=>{});ah(Te("world"),i=>es=[i.clientX,i.clientY],i=>{if(!es||!ve||Ye!=="fly")return;ve.entryLook=!1;let e=(i.clientX-es[0])*.004*ge.look/ve.zoom,t=(i.clientY-es[1])*.004*ge.look/ve.zoom;ve.chase?(ve.orbitX+=e,ve.orbitY=Je(ve.orbitY+t,-1.4,1.4)):(ve.override||(ve.zy=ve.yaw,ve.zp=ve.pitch),ve.zy+=e,ve.zp=Je(ve.zp-t,-1.55,1.55)),ve.override=1,es=[i.clientX,i.clientY]},()=>es=null);addEventListener("wheel",i=>{ve&&Ye==="fly"&&(ve.desired=Je(ve.desired*Math.exp(-i.deltaY*.0019),1,4))},{passive:!0});function py(){ga(),Ye==="fly"&&$i("pause")}addEventListener("blur",py);document.addEventListener("visibilitychange",()=>{document.hidden&&py()});addEventListener("resize",()=>{Si(),oe&&Wn()});function Wn(){if(!Er||!oe)return;let i=oe.cfg?.switzerland?wr:Er;if(!i)return;let e=ge.quality===1?.59:ge.quality===2?1.27:Jf;!i.gpu&&!ge.quality&&(e=Math.min(e,Math.sqrt(525e3/(innerWidth*innerHeight))));let t=[oe.a,...oe.bogeys||[oe.b],...oe.escort?[oe.escort]:[]],n=new Set(t.filter(a=>ua.hasAirframe(a.modelId)).map(a=>a.modelId)),r=new Set((oe.cfg.loadout||[]).filter(a=>a.store&&ua.hasStore(a.store.id)).map(a=>a.store.id)),s=i.render(oe,ve,{...ge,...Lo(),originalAirframes:n,originalStores:r,originalCockpit:ua.hasCockpit(oe.a.modelId)},innerWidth,innerHeight,e);ua.render(oe,ve,s,innerWidth,innerHeight),yw(oe,ve,ge,s,Math.round(Po),Ye==="replay"?Math.max(1,Math.round(Ui.at(-1)[0].time-oe.time))+" S":null,Kf),Te("lock").classList.toggle("on",oe.a.lock),Te("lock").textContent=oe.a.lock?"UNLOCK":"LOCK",Te("eye").classList.toggle("on",oe.a.lock&&ve.track),Te("missile").classList.toggle("ready",oe.a.ready>=1),Te("power").querySelector("i").style.height=100*oe.a.power/1.15+"%",Te("bomb").hidden=Ye!=="fly"||!oe.cfg.missionId||!oe.a.bombs||oe.phase==="recovery",Te("bomb").textContent=oe.a.groundWeaponRole==="stand-off"?"AGM":"BOMB",Te("gear").hidden=Ye!=="fly"||!oe.cfg.missionId,Te("gear").classList.toggle("on",!!oe.a.gear),Te("gear").textContent=oe.a.gear?"GEAR DOWN":"GEAR",Te("nextTarget").hidden=Ye!=="fly"||!oe.cfg.missionId||oe.missionRemaining<2}function cy(i){return{...i,stores:{...i.stores},p:i.p.clone(),q:i.q.clone(),v:i.v.clone()}}function ww(){if(oe.time-tp<1/24-1e-6)return;tp=oe.time;let i=[oe.a,...oe.bogeys||[oe.b]],e=i.map(cy),t=new Map(i.map((l,c)=>[l,e[c]])),n=t.get(oe.a),r=t.get(oe.b),s=(oe.bogeys||[oe.b]).map(l=>t.get(l)),a=oe.shots.filter(l=>l.rocket||l.tracer||l.bomb||l.groundStrike).map(l=>({rocket:l.rocket,tracer:l.tracer,bomb:l.bomb,groundStrike:l.groundStrike,storeId:l.storeId,p:l.p.clone(),v:l.v.clone(),a:t.get(l.a)||r,decoy:!!l.decoy})),o=oe.effects.map(({kind:l,life:c,max:h,size:u,p:d})=>({kind:l,life:c,max:h,size:u,p:d.clone()}));for(Ui.push([{...oe,a:n,b:r,bogeys:s,shots:a,effects:o,escort:oe.escort?cy(oe.escort):null,objective:oe.objective?{...oe.objective,p:oe.objective.p.clone()}:null},{...ve,heading:ve.heading.clone()}]);Ui.length>480||Ui[0][0].time<oe.time-20;)Ui.shift()}var Fo,Oo,Ew=0,Zi=i=>pa[i]?1:0;function my(i){requestAnimationFrame(my);let e=(i-Jc)*.001||.016,t=Je(e,0,.17);Jc=i;let n;try{n=Array.from(navigator.getGamepads?.()||[]).find(Boolean)}catch{}let r=Ye==="fly"||Ye==="replay",s=xw.poll(n,i,!r);Ye==="menu"&&(Te("padState").textContent=n?"CONTROLLER CONNECTED":"SOLO");for(let a of s.events)r?rh(a):fy(a);if(Ye==="fly"){if(oe.runway&&!oe.runwayReady&&i<oe.waitUntil){oe.tip("LOADING   /   "+oe.runway.id,.25),Wn(),(oe.runwayReady||bn()>=oe.waitUntil)&&oe.tip("LAUNCH   /   "+oe.mission.title.toUpperCase(),2.4);return}let a={roll:Je((Do.x||0)+(s.roll||0)+Zi("KeyD")-Zi("KeyA")+Zi("ArrowRight")-Zi("ArrowLeft")),pitch:Je((Do.y||0)+(s.pitch||0)+Zi("KeyS")-Zi("KeyW")+Zi("ArrowDown")-Zi("ArrowUp"))*(ge.invert?-1:1),yaw:Je((s.yaw||0)+Zi("KeyE")-Zi("KeyQ")),throttle:(s.throttle||0)+Zi("KeyR")-Zi("KeyF"),fire:Qc||r&&s.fire||pa.Space,lookX:(s.lookX||0)+(is.x||0),lookY:(s.lookY||0)+(is.y||0),zoom:(s.zoom||0)+(is.z||0)};pa.ShiftLeft&&(oe.a.power=1.15);let o=oe.life;for(Zc+=t;Zc>=1/120;)oe.step(1/120,a),Zc-=1/120;if(oe.life!==o&&(ve.center(!0),ve.yaw=ve.pitch=0,ve.track=!0,ve.entryLook=!1,ve.wasLocked=!1),ve.entryLook){if(oe.a.lock||ve.chase||a.lookX||a.lookY||a.zoom||a.roll||a.pitch||a.fire)ve.entryLook=!1,!oe.a.lock&&!a.lookX&&!a.lookY&&ve.center();else if(oe.time>.37){let l=nt(1-(oe.time-.37)/1.16);l=l*l*(3-2*l),ve.zy=.41*l,ve.zp=.48*l,l||(ve.entryLook=!1)}}ve.step(oe,a,ge,t);for(let[l,c]of oe.events)ge.sound&&Kc.event(l,c);if(oe.events.length=0,ww(),Wn(),Po=Po*.94+.06/Math.max(.004,e),++Ew%16===0){let c=!!(oe.cfg?.switzerland?wr:Er)?.gpu;Jf=Je(Jf+(Po<44?-.085:Po>56?.04:0),c?.68:.49,Math.min(c?2:1.36,devicePixelRatio))}oe.outcome&&(Oo=oe,Fo=ve,th())}else if(Ye==="replay"){for(ep+=t;ha<Ui.length&&Ui[ha][0].time-Ui[0][0].time<ep-.03;)ha++;if(ha>=Ui.length)oe=Oo,ve=Fo,Wn(),th(!1);else{let a=Ui[ha];oe=a[0];let o=ve.chase;ve=Object.assign(new Ja,a[1]),ve.chase=o,Wn()}}Kc.run(oe,ve?.chase,Ye==="fly"&&ge.sound)}Si();requestAnimationFrame(my);gg(Te("world")).then(i=>{Er=i,rp=!0,Si(),ts&&Tr()}).catch(i=>{throw Te("load").textContent="Flight unavailable \xB7 reload",i});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
